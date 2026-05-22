export type Course = {
  id: string;
  title: string;
  instructor: string;
  category: string;
  price: number;
  originalPrice?: number;
  cover: string;
  rating: number;
  students: number;
  lessons: number;
  hours: number;
  level: "入门" | "进阶" | "高级";
  description: string;
  outline: { chapter: string; items: string[] }[];
};

export type User = {
  id: string;
  username: string;
  password: string;
  email: string;
  avatar: string;
  role: "user" | "admin";
  balance: number;
  createdAt: string;
};

export type BillEntry = {
  id: string;
  userId: string;
  type: "recharge" | "consume" | "proxy_in" | "refund";
  amount: number;
  balanceAfter: number;
  description: string;
  ref?: string;
  createdAt: string;
};

export type Order = {
  id: string;
  userId: string;
  items: { courseId: string; title: string; price: number; cover: string }[];
  total: number;
  status: "pending" | "paid" | "cancelled" | "proxy_pending";
  payMethod?: "balance" | "proxy";
  createdAt: string;
  paidAt?: string;
};

export type ProxyPayLink = {
  token: string;
  userId: string;
  orderId: string;
  amount: number;
  note: string;
  status: "pending" | "paid" | "expired";
  payerName?: string;
  payerMsg?: string;
  createdAt: string;
  paidAt?: string;
  expiresAt: string;
};
