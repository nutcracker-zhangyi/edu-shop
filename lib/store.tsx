"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { Course, User, BillEntry, Order, ProxyPayLink } from "./types";
import { seedCourses, seedUsers, seedBills, seedOrders, seedProxyPay } from "./seed";

type StoreState = {
  courses: Course[];
  users: User[];
  bills: BillEntry[];
  orders: Order[];
  proxyLinks: ProxyPayLink[];
  currentUserId: string | null;
  cart: { courseId: string; qty: number }[];
};

type StoreCtx = {
  state: StoreState;
  currentUser: User | null;
  login: (username: string, password: string) => { ok: boolean; msg: string; user?: User };
  register: (username: string, password: string, email: string) => { ok: boolean; msg: string };
  logout: () => void;
  addToCart: (courseId: string) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  recharge: (amount: number, channel: string) => void;
  checkoutWithBalance: () => { ok: boolean; msg: string; orderId?: string };
  createProxyPay: (note: string) => { ok: boolean; msg: string; token?: string; orderId?: string };
  payProxyLink: (token: string, payerName: string, payerMsg: string) => { ok: boolean; msg: string };
  addCourse: (c: Omit<Course, "id" | "students" | "rating">) => void;
  updateCourse: (id: string, patch: Partial<Course>) => void;
  removeCourse: (id: string) => void;
};

const STORAGE_KEY = "edu-shop-state-v1";

const initial: StoreState = {
  courses: seedCourses,
  users: seedUsers,
  bills: seedBills,
  orders: seedOrders,
  proxyLinks: seedProxyPay,
  currentUserId: null,
  cart: []
};

const Ctx = createContext<StoreCtx | null>(null);

function loadState(): StoreState {
  if (typeof window === "undefined") return initial;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw);
    return { ...initial, ...parsed };
  } catch {
    return initial;
  }
}

function saveState(s: StoreState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

function uid(prefix: string) {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  const currentUser = state.currentUserId
    ? state.users.find((u) => u.id === state.currentUserId) ?? null
    : null;

  const login = useCallback((username: string, password: string) => {
    let result: { ok: boolean; msg: string; user?: User } = { ok: false, msg: "用户名或密码错误" };
    setState((s) => {
      const user = s.users.find((u) => u.username === username && u.password === password);
      if (!user) return s;
      result = { ok: true, msg: "登录成功", user };
      return { ...s, currentUserId: user.id };
    });
    return result;
  }, []);

  const register = useCallback((username: string, password: string, email: string) => {
    let result = { ok: false, msg: "" };
    setState((s) => {
      if (s.users.some((u) => u.username === username)) {
        result = { ok: false, msg: "用户名已存在" };
        return s;
      }
      const u: User = {
        id: uid("u"),
        username,
        password,
        email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
        role: "user",
        balance: 0,
        createdAt: new Date().toISOString()
      };
      result = { ok: true, msg: "注册成功" };
      return { ...s, users: [...s.users, u], currentUserId: u.id };
    });
    return result;
  }, []);

  const logout = useCallback(() => {
    setState((s) => ({ ...s, currentUserId: null, cart: [] }));
  }, []);

  const addToCart = useCallback((courseId: string) => {
    setState((s) => {
      if (s.cart.some((c) => c.courseId === courseId)) return s;
      return { ...s, cart: [...s.cart, { courseId, qty: 1 }] };
    });
  }, []);

  const removeFromCart = useCallback((courseId: string) => {
    setState((s) => ({ ...s, cart: s.cart.filter((c) => c.courseId !== courseId) }));
  }, []);

  const clearCart = useCallback(() => setState((s) => ({ ...s, cart: [] })), []);

  const recharge = useCallback((amount: number, channel: string) => {
    setState((s) => {
      if (!s.currentUserId) return s;
      const users = s.users.map((u) =>
        u.id === s.currentUserId ? { ...u, balance: u.balance + amount } : u
      );
      const user = users.find((u) => u.id === s.currentUserId)!;
      const bill: BillEntry = {
        id: uid("b"),
        userId: user.id,
        type: "recharge",
        amount,
        balanceAfter: user.balance,
        description: `${channel}充值`,
        createdAt: new Date().toISOString()
      };
      return { ...s, users, bills: [bill, ...s.bills] };
    });
  }, []);

  const checkoutWithBalance = useCallback(() => {
    let result: { ok: boolean; msg: string; orderId?: string } = { ok: false, msg: "" };
    setState((s) => {
      if (!s.currentUserId) {
        result = { ok: false, msg: "请先登录" };
        return s;
      }
      const user = s.users.find((u) => u.id === s.currentUserId)!;
      const items = s.cart.map((ci) => {
        const c = s.courses.find((co) => co.id === ci.courseId)!;
        return { courseId: c.id, title: c.title, price: c.price, cover: c.cover };
      });
      if (items.length === 0) {
        result = { ok: false, msg: "购物车为空" };
        return s;
      }
      const total = items.reduce((a, b) => a + b.price, 0);
      if (user.balance < total) {
        result = { ok: false, msg: "余额不足，请充值或使用代付" };
        return s;
      }
      const orderId = uid("o");
      const now = new Date().toISOString();
      const order: Order = {
        id: orderId,
        userId: user.id,
        items,
        total,
        status: "paid",
        payMethod: "balance",
        createdAt: now,
        paidAt: now
      };
      const users = s.users.map((u) =>
        u.id === user.id ? { ...u, balance: u.balance - total } : u
      );
      const bill: BillEntry = {
        id: uid("b"),
        userId: user.id,
        type: "consume",
        amount: -total,
        balanceAfter: user.balance - total,
        description: `购买：${items.map((i) => i.title).join("、").slice(0, 30)}`,
        ref: orderId,
        createdAt: now
      };
      result = { ok: true, msg: "支付成功", orderId };
      return { ...s, users, orders: [order, ...s.orders], bills: [bill, ...s.bills], cart: [] };
    });
    return result;
  }, []);

  const createProxyPay = useCallback((note: string) => {
    let result: { ok: boolean; msg: string; token?: string; orderId?: string } = { ok: false, msg: "" };
    setState((s) => {
      if (!s.currentUserId) {
        result = { ok: false, msg: "请先登录" };
        return s;
      }
      const items = s.cart.map((ci) => {
        const c = s.courses.find((co) => co.id === ci.courseId)!;
        return { courseId: c.id, title: c.title, price: c.price, cover: c.cover };
      });
      if (items.length === 0) {
        result = { ok: false, msg: "购物车为空" };
        return s;
      }
      const total = items.reduce((a, b) => a + b.price, 0);
      const orderId = uid("o");
      const token = uid("p");
      const now = new Date().toISOString();
      const order: Order = {
        id: orderId,
        userId: s.currentUserId,
        items,
        total,
        status: "proxy_pending",
        payMethod: "proxy",
        createdAt: now
      };
      const link: ProxyPayLink = {
        token,
        userId: s.currentUserId,
        orderId,
        amount: total,
        note,
        status: "pending",
        createdAt: now,
        expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString()
      };
      result = { ok: true, msg: "代付链接已生成", token, orderId };
      return { ...s, orders: [order, ...s.orders], proxyLinks: [link, ...s.proxyLinks], cart: [] };
    });
    return result;
  }, []);

  const payProxyLink = useCallback((token: string, payerName: string, payerMsg: string) => {
    let result = { ok: false, msg: "" };
    setState((s) => {
      const link = s.proxyLinks.find((l) => l.token === token);
      if (!link) {
        result = { ok: false, msg: "代付链接不存在" };
        return s;
      }
      if (link.status !== "pending") {
        result = { ok: false, msg: "该链接已不可支付" };
        return s;
      }
      const now = new Date().toISOString();
      const proxyLinks = s.proxyLinks.map((l) =>
        l.token === token ? { ...l, status: "paid" as const, payerName, payerMsg, paidAt: now } : l
      );
      const orders = s.orders.map((o) =>
        o.id === link.orderId ? { ...o, status: "paid" as const, paidAt: now } : o
      );
      const order = orders.find((o) => o.id === link.orderId)!;
      const user = s.users.find((u) => u.id === link.userId)!;
      const inBill: BillEntry = {
        id: uid("b"),
        userId: user.id,
        type: "proxy_in",
        amount: link.amount,
        balanceAfter: user.balance + link.amount,
        description: `好友代付（${payerName}）：${order.items.map((i) => i.title).join("、").slice(0, 24)}`,
        ref: token,
        createdAt: now
      };
      const outBill: BillEntry = {
        id: uid("b"),
        userId: user.id,
        type: "consume",
        amount: -link.amount,
        balanceAfter: user.balance,
        description: `核销代付订单`,
        ref: link.orderId,
        createdAt: now
      };
      result = { ok: true, msg: "代付成功" };
      return { ...s, proxyLinks, orders, bills: [outBill, inBill, ...s.bills] };
    });
    return result;
  }, []);

  const addCourse = useCallback((c: Omit<Course, "id" | "students" | "rating">) => {
    setState((s) => {
      const course: Course = {
        ...c,
        id: uid("c"),
        students: 0,
        rating: 5.0
      };
      return { ...s, courses: [course, ...s.courses] };
    });
  }, []);

  const updateCourse = useCallback((id: string, patch: Partial<Course>) => {
    setState((s) => ({
      ...s,
      courses: s.courses.map((c) => (c.id === id ? { ...c, ...patch } : c))
    }));
  }, []);

  const removeCourse = useCallback((id: string) => {
    setState((s) => ({ ...s, courses: s.courses.filter((c) => c.id !== id) }));
  }, []);

  const value: StoreCtx = {
    state,
    currentUser,
    login,
    register,
    logout,
    addToCart,
    removeFromCart,
    clearCart,
    recharge,
    checkoutWithBalance,
    createProxyPay,
    payProxyLink,
    addCourse,
    updateCourse,
    removeCourse
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be used within StoreProvider");
  return v;
}

export function resetDemoStore() {
  if (typeof window !== "undefined") localStorage.removeItem(STORAGE_KEY);
}
