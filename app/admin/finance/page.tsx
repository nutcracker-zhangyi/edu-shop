"use client";

import { useStore } from "@/lib/store";
import { useMemo, useState } from "react";

const typeLabel: Record<string, string> = {
  recharge: "充值",
  consume: "消费",
  proxy_in: "代付到账",
  refund: "退款"
};

export default function AdminFinance() {
  const { state } = useStore();
  const [type, setType] = useState<string>("all");
  const [userId, setUserId] = useState<string>("all");

  const bills = useMemo(
    () =>
      state.bills
        .filter((b) => type === "all" || b.type === type)
        .filter((b) => userId === "all" || b.userId === userId)
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [state.bills, type, userId]
  );

  const totalRecharge = state.bills.filter((b) => b.type === "recharge").reduce((a, b) => a + b.amount, 0);
  const totalConsume = state.bills.filter((b) => b.type === "consume").reduce((a, b) => a + Math.abs(b.amount), 0);
  const totalProxy = state.bills.filter((b) => b.type === "proxy_in").reduce((a, b) => a + b.amount, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">财务中心</h1>

      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <Card label="平台总充值" value={`¥ ${totalRecharge}`} color="text-emerald-600" />
        <Card label="平台总消费" value={`¥ ${totalConsume}`} color="text-rose-600" />
        <Card label="代付流入" value={`¥ ${totalProxy}`} color="text-sky-600" />
        <Card label="账单笔数" value={`${state.bills.length}`} />
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-3 py-1.5 border rounded-lg bg-white text-sm"
        >
          <option value="all">全部类型</option>
          <option value="recharge">充值</option>
          <option value="consume">消费</option>
          <option value="proxy_in">代付到账</option>
          <option value="refund">退款</option>
        </select>
        <select
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="px-3 py-1.5 border rounded-lg bg-white text-sm"
        >
          <option value="all">全部用户</option>
          {state.users.map((u) => (
            <option key={u.id} value={u.id}>{u.username}</option>
          ))}
        </select>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="text-left p-3">时间</th>
              <th className="text-left p-3">用户</th>
              <th className="text-left p-3">类型</th>
              <th className="text-left p-3">描述</th>
              <th className="text-right p-3">金额</th>
              <th className="text-right p-3">余额</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bills.map((b) => {
              const u = state.users.find((x) => x.id === b.userId);
              return (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="p-3 text-slate-500 text-xs">
                    {new Date(b.createdAt).toLocaleString("zh-CN")}
                  </td>
                  <td className="p-3">{u?.username ?? b.userId}</td>
                  <td className="p-3">
                    <span className="text-xs px-2 py-0.5 bg-slate-100 rounded">{typeLabel[b.type]}</span>
                  </td>
                  <td className="p-3">{b.description}</td>
                  <td className={`p-3 text-right font-semibold ${b.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                    {b.amount >= 0 ? "+" : ""}¥{b.amount}
                  </td>
                  <td className="p-3 text-right text-slate-500">¥{b.balanceAfter}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Card({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="bg-white border rounded-xl p-5">
      <div className="text-sm text-slate-500">{label}</div>
      <div className={`text-2xl font-bold mt-1 ${color ?? ""}`}>{value}</div>
    </div>
  );
}
