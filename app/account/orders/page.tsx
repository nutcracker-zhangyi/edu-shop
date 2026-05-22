"use client";

import { useStore } from "@/lib/store";
import Link from "next/link";

const statusMap: Record<string, { c: string; t: string }> = {
  paid: { c: "bg-emerald-100 text-emerald-700", t: "已支付" },
  pending: { c: "bg-amber-100 text-amber-700", t: "待支付" },
  cancelled: { c: "bg-slate-100 text-slate-500", t: "已取消" },
  proxy_pending: { c: "bg-sky-100 text-sky-700", t: "等待代付" }
};

export default function OrdersPage() {
  const { currentUser, state } = useStore();
  if (!currentUser) return null;
  const orders = state.orders
    .filter((o) => o.userId === currentUser.id)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">我的订单</h1>
      {orders.length === 0 ? (
        <div className="bg-white border rounded-xl p-10 text-center text-slate-500">
          还没有订单 <Link href="/" className="text-brand hover:underline">去选课</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => {
            const s = statusMap[o.status] ?? { c: "bg-slate-100", t: o.status };
            return (
              <div key={o.id} className="bg-white border rounded-xl p-5">
                <div className="flex items-center justify-between border-b pb-3 mb-3">
                  <div className="text-sm text-slate-500">
                    订单号 <span className="font-mono">{o.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded ${s.c}`}>{s.t}</span>
                    <span className="text-xs text-slate-400">
                      {new Date(o.createdAt).toLocaleString("zh-CN")}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  {o.items.map((it) => (
                    <Link
                      key={it.courseId}
                      href={`/courses/${it.courseId}`}
                      className="flex gap-3 items-center hover:bg-slate-50 rounded-lg p-1"
                    >
                      <div className="w-20 aspect-video rounded bg-slate-100 overflow-hidden">
                        <img src={it.cover} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 text-sm">{it.title}</div>
                      <div className="text-rose-600 font-semibold">¥{it.price}</div>
                    </Link>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 mt-3 border-t">
                  <div className="text-xs text-slate-500">
                    支付方式：{o.payMethod === "proxy" ? "好友代付" : o.payMethod === "balance" ? "余额支付" : "—"}
                  </div>
                  <div>
                    合计：<span className="text-xl font-bold text-rose-600">¥{o.total}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
