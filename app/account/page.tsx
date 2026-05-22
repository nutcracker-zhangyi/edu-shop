"use client";

import { useStore } from "@/lib/store";
import Link from "next/link";

export default function AccountPage() {
  const { currentUser, state } = useStore();
  if (!currentUser) return null;

  const myBills = state.bills.filter((b) => b.userId === currentUser.id);
  const myOrders = state.orders.filter((o) => o.userId === currentUser.id);
  const myProxy = state.proxyLinks.filter((p) => p.userId === currentUser.id);

  const totalIn = myBills.filter((b) => b.amount > 0).reduce((a, b) => a + b.amount, 0);
  const totalOut = myBills.filter((b) => b.amount < 0).reduce((a, b) => a + Math.abs(b.amount), 0);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-brand to-brand-dark text-white rounded-xl p-5">
          <div className="text-sm text-blue-100">账户余额</div>
          <div className="text-3xl font-bold mt-1">¥ {currentUser.balance}</div>
          <Link href="/account/billing" className="text-xs text-blue-100 hover:underline mt-3 inline-block">
            去充值 / 查看明细 →
          </Link>
        </div>
        <Card title="累计收入" value={`¥ ${totalIn}`} hint="含充值和代付" />
        <Card title="累计消费" value={`¥ ${totalOut}`} hint="含所有扣费" />
        <Card title="订单数" value={`${myOrders.length}`} hint={`${myProxy.length} 个代付链接`} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">最近消费</h3>
            <Link href="/account/billing" className="text-sm text-brand">查看全部</Link>
          </div>
          <ul className="text-sm divide-y">
            {myBills.slice(0, 5).map((b) => (
              <li key={b.id} className="py-2 flex items-center justify-between">
                <div>
                  <div>{b.description}</div>
                  <div className="text-xs text-slate-400">{new Date(b.createdAt).toLocaleString("zh-CN")}</div>
                </div>
                <div className={b.amount >= 0 ? "text-emerald-600" : "text-rose-600"}>
                  {b.amount >= 0 ? "+" : ""}¥{b.amount}
                </div>
              </li>
            ))}
            {myBills.length === 0 && <li className="text-center text-slate-400 py-4">暂无记录</li>}
          </ul>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">最近订单</h3>
            <Link href="/account/orders" className="text-sm text-brand">查看全部</Link>
          </div>
          <ul className="text-sm divide-y">
            {myOrders.slice(0, 5).map((o) => (
              <li key={o.id} className="py-2 flex items-center justify-between">
                <div className="min-w-0">
                  <div className="truncate">{o.items.map((i) => i.title).join("、")}</div>
                  <div className="text-xs text-slate-400">{new Date(o.createdAt).toLocaleString("zh-CN")}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">¥{o.total}</div>
                  <StatusBadge s={o.status} />
                </div>
              </li>
            ))}
            {myOrders.length === 0 && <li className="text-center text-slate-400 py-4">暂无订单</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value, hint }: { title: string; value: string; hint?: string }) {
  return (
    <div className="bg-white border rounded-xl p-5">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      {hint && <div className="text-xs text-slate-400 mt-2">{hint}</div>}
    </div>
  );
}

function StatusBadge({ s }: { s: string }) {
  const map: Record<string, { c: string; t: string }> = {
    paid: { c: "bg-emerald-100 text-emerald-700", t: "已支付" },
    pending: { c: "bg-amber-100 text-amber-700", t: "待支付" },
    cancelled: { c: "bg-slate-100 text-slate-500", t: "已取消" },
    proxy_pending: { c: "bg-sky-100 text-sky-700", t: "代付中" }
  };
  const v = map[s] ?? { c: "bg-slate-100 text-slate-500", t: s };
  return <span className={`text-xs px-2 py-0.5 rounded ${v.c}`}>{v.t}</span>;
}
