"use client";

import { useStore } from "@/lib/store";
import { useState } from "react";

export default function AdminOrders() {
  const { state } = useStore();
  const [filter, setFilter] = useState<string>("all");

  const list = state.orders
    .filter((o) => filter === "all" || o.status === filter)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  const statusMap: Record<string, { c: string; t: string }> = {
    paid: { c: "bg-emerald-100 text-emerald-700", t: "已支付" },
    pending: { c: "bg-amber-100 text-amber-700", t: "待支付" },
    cancelled: { c: "bg-slate-100 text-slate-500", t: "已取消" },
    proxy_pending: { c: "bg-sky-100 text-sky-700", t: "等待代付" }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">订单管理</h1>
      <div className="flex gap-2 mb-4">
        {[
          { v: "all", t: "全部" },
          { v: "paid", t: "已支付" },
          { v: "proxy_pending", t: "等待代付" },
          { v: "pending", t: "待支付" },
          { v: "cancelled", t: "已取消" }
        ].map((f) => (
          <button
            key={f.v}
            onClick={() => setFilter(f.v)}
            className={`px-3 py-1.5 rounded-full text-sm border ${
              filter === f.v ? "bg-brand text-white border-brand" : "bg-white"
            }`}
          >
            {f.t}
          </button>
        ))}
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="text-left p-3">订单号</th>
              <th className="text-left p-3">用户</th>
              <th className="text-left p-3">商品</th>
              <th className="text-left p-3">支付方式</th>
              <th className="text-right p-3">金额</th>
              <th className="text-left p-3">状态</th>
              <th className="text-right p-3">创建时间</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {list.map((o) => {
              const u = state.users.find((x) => x.id === o.userId);
              const s = statusMap[o.status] ?? { c: "bg-slate-100", t: o.status };
              return (
                <tr key={o.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono text-xs text-slate-500">{o.id}</td>
                  <td className="p-3">{u?.username ?? o.userId}</td>
                  <td className="p-3 max-w-[280px] truncate">{o.items.map((i) => i.title).join("、")}</td>
                  <td className="p-3 text-slate-600">
                    {o.payMethod === "proxy" ? "🔗 代付" : o.payMethod === "balance" ? "💳 余额" : "—"}
                  </td>
                  <td className="p-3 text-right font-semibold">¥{o.total}</td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${s.c}`}>{s.t}</span>
                  </td>
                  <td className="p-3 text-right text-xs text-slate-500">
                    {new Date(o.createdAt).toLocaleString("zh-CN")}
                  </td>
                </tr>
              );
            })}
            {list.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center p-10 text-slate-400">暂无订单</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
