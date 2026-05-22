"use client";

import { useStore } from "@/lib/store";
import { useState } from "react";

export default function ProxyPage() {
  const { currentUser, state } = useStore();
  const [toast, setToast] = useState("");
  if (!currentUser) return null;

  const links = state.proxyLinks
    .filter((l) => l.userId === currentUser.id)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

  const copy = async (token: string) => {
    const url = `${window.location.origin}/pay/${token}`;
    await navigator.clipboard?.writeText(url);
    setToast("已复制链接");
    setTimeout(() => setToast(""), 1500);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">代付链接</h1>
        <div className="text-sm text-slate-500">
          已生成 {links.length} 个，已支付 {links.filter((l) => l.status === "paid").length} 个
        </div>
      </div>

      {links.length === 0 ? (
        <div className="bg-white border rounded-xl p-10 text-center text-slate-500">
          暂无代付链接。在购物车中可以生成。
        </div>
      ) : (
        <div className="space-y-3">
          {links.map((l) => {
            const order = state.orders.find((o) => o.id === l.orderId);
            return (
              <div key={l.token} className="bg-white border rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm">
                    订单：<span className="font-mono text-slate-500">{l.orderId}</span>
                  </div>
                  <StatusBadge status={l.status} />
                </div>
                <div className="text-sm text-slate-600 mb-2 line-clamp-1">
                  {order?.items.map((i) => i.title).join("、")}
                </div>
                {l.note && (
                  <div className="bg-slate-50 rounded-lg p-2 text-xs text-slate-600 mb-3">留言：{l.note}</div>
                )}
                {l.status === "paid" && l.payerName && (
                  <div className="text-xs text-emerald-600 mb-3">
                    ✓ {l.payerName} 于 {new Date(l.paidAt!).toLocaleString("zh-CN")} 完成代付
                    {l.payerMsg && <span className="text-slate-500"> · "{l.payerMsg}"</span>}
                  </div>
                )}
                <div className="flex items-center justify-between pt-3 border-t">
                  <div>
                    <span className="text-xs text-slate-500 mr-2">金额</span>
                    <span className="text-rose-600 font-bold">¥{l.amount}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => copy(l.token)} className="text-sm px-3 py-1.5 border rounded-lg hover:border-brand">
                      复制链接
                    </button>
                    <a
                      href={`/pay/${l.token}`}
                      target="_blank"
                      className="text-sm px-3 py-1.5 bg-brand text-white rounded-lg"
                    >
                      查看页面
                    </a>
                  </div>
                </div>
                <div className="text-xs text-slate-400 mt-2">
                  创建：{new Date(l.createdAt).toLocaleString("zh-CN")} · 到期：
                  {new Date(l.expiresAt).toLocaleString("zh-CN")}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-sm px-4 py-2 rounded-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { c: string; t: string }> = {
    pending: { c: "bg-amber-100 text-amber-700", t: "等待支付" },
    paid: { c: "bg-emerald-100 text-emerald-700", t: "已完成" },
    expired: { c: "bg-slate-100 text-slate-500", t: "已过期" }
  };
  const v = map[status] ?? { c: "bg-slate-100", t: status };
  return <span className={`text-xs px-2 py-0.5 rounded ${v.c}`}>{v.t}</span>;
}
