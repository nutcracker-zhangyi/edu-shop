"use client";

import { useStore } from "@/lib/store";
import Link from "next/link";

export default function AdminDashboard() {
  const { state } = useStore();

  const paidOrders = state.orders.filter((o) => o.status === "paid");
  const gmv = paidOrders.reduce((a, b) => a + b.total, 0);
  const proxyGmv = paidOrders.filter((o) => o.payMethod === "proxy").reduce((a, b) => a + b.total, 0);
  const pendingProxy = state.proxyLinks.filter((l) => l.status === "pending").length;
  const totalUsers = state.users.filter((u) => u.role === "user").length;
  const totalBalance = state.users.reduce((a, b) => a + b.balance, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">运营概览</h1>
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <Stat label="累计 GMV" value={`¥ ${gmv}`} sub={`${paidOrders.length} 笔成交`} />
        <Stat label="代付成交额" value={`¥ ${proxyGmv}`} sub={`${paidOrders.filter((o) => o.payMethod === "proxy").length} 单`} />
        <Stat label="用户数" value={`${totalUsers}`} sub={`在库余额 ¥${totalBalance}`} />
        <Stat label="代付待支付" value={`${pendingProxy}`} sub="个链接等待" highlight={pendingProxy > 0} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Panel title="最新订单" more="/admin/orders">
          <ul className="divide-y text-sm">
            {state.orders.slice(0, 6).map((o) => (
              <li key={o.id} className="py-2 flex items-center justify-between">
                <div className="min-w-0">
                  <div className="truncate">{o.items.map((i) => i.title).join("、")}</div>
                  <div className="text-xs text-slate-400">
                    {new Date(o.createdAt).toLocaleString("zh-CN")} · {o.userId}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">¥{o.total}</div>
                  <div className="text-xs text-slate-500">{o.status}</div>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="热门课程" more="/admin/courses">
          <ul className="divide-y text-sm">
            {[...state.courses].sort((a, b) => b.students - a.students).slice(0, 6).map((c) => (
              <li key={c.id} className="py-2 flex items-center gap-3">
                <div className="w-12 h-8 rounded bg-slate-100 overflow-hidden shrink-0">
                  <img src={c.cover} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 truncate">{c.title}</div>
                <div className="text-xs text-slate-500 shrink-0">
                  {c.students.toLocaleString()} 人 · ¥{c.price}
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, highlight }: { label: string; value: string; sub?: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl p-5 ${highlight ? "bg-amber-50 border border-amber-200" : "bg-white border"}`}>
      <div className="text-sm text-slate-500">{label}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      {sub && <div className="text-xs text-slate-400 mt-2">{sub}</div>}
    </div>
  );
}

function Panel({ title, more, children }: { title: string; more?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">{title}</h3>
        {more && <Link href={more} className="text-sm text-brand">全部 →</Link>}
      </div>
      {children}
    </div>
  );
}
