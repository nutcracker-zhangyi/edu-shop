"use client";

import { useStore } from "@/lib/store";
import { useState } from "react";

export default function AdminProxy() {
  const { state } = useStore();
  const [filter, setFilter] = useState("all");

  const list = state.proxyLinks
    .filter((l) => filter === "all" || l.status === filter)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  const statusMap: Record<string, { c: string; t: string }> = {
    pending: { c: "bg-amber-100 text-amber-700", t: "等待支付" },
    paid: { c: "bg-emerald-100 text-emerald-700", t: "已完成" },
    expired: { c: "bg-slate-100 text-slate-500", t: "已过期" }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">代付监控</h1>
      <div className="flex gap-2 mb-4">
        {[
          { v: "all", t: "全部" },
          { v: "pending", t: "等待支付" },
          { v: "paid", t: "已完成" },
          { v: "expired", t: "已过期" }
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
              <th className="text-left p-3">Token</th>
              <th className="text-left p-3">发起人</th>
              <th className="text-left p-3">订单</th>
              <th className="text-right p-3">金额</th>
              <th className="text-left p-3">代付人</th>
              <th className="text-left p-3">状态</th>
              <th className="text-right p-3">时间</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {list.map((l) => {
              const u = state.users.find((x) => x.id === l.userId);
              const s = statusMap[l.status] ?? { c: "bg-slate-100", t: l.status };
              return (
                <tr key={l.token} className="hover:bg-slate-50">
                  <td className="p-3 font-mono text-xs text-slate-500">{l.token}</td>
                  <td className="p-3">{u?.username ?? l.userId}</td>
                  <td className="p-3 font-mono text-xs">{l.orderId}</td>
                  <td className="p-3 text-right font-semibold">¥{l.amount}</td>
                  <td className="p-3">{l.payerName ?? <span className="text-slate-300">—</span>}</td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${s.c}`}>{s.t}</span>
                  </td>
                  <td className="p-3 text-right text-xs text-slate-500">
                    {new Date(l.createdAt).toLocaleString("zh-CN")}
                  </td>
                </tr>
              );
            })}
            {list.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center p-10 text-slate-400">暂无代付记录</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
