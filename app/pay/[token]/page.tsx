"use client";

import { useStore } from "@/lib/store";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function PayProxyPage() {
  const { token } = useParams<{ token: string }>();
  const { state, payProxyLink } = useStore();
  const [payerName, setPayerName] = useState("");
  const [payerMsg, setPayerMsg] = useState("");
  const [channel, setChannel] = useState("微信");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  const link = state.proxyLinks.find((l) => l.token === token);
  const order = link ? state.orders.find((o) => o.id === link.orderId) : null;
  const requester = link ? state.users.find((u) => u.id === link.userId) : null;

  if (!link) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-100 p-6">
        <div className="bg-white rounded-2xl p-8 text-center max-w-sm shadow-lg">
          <div className="text-5xl mb-3">🔍</div>
          <div className="text-lg font-bold mb-2">链接无效</div>
          <p className="text-sm text-slate-500">代付链接不存在或已删除</p>
        </div>
      </div>
    );
  }

  if (link.status === "paid" || done) {
    return (
      <div className="min-h-screen grid place-items-center bg-gradient-to-br from-emerald-50 to-white p-6">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center text-3xl mx-auto mb-3">
              ✓
            </div>
            <div className="text-xl font-bold mb-1">代付成功</div>
            <p className="text-sm text-slate-500 mb-6">
              {requester?.username} 的课程已开通，感谢你的帮助！
            </p>
          </div>
          <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">支付金额</span>
              <span className="font-bold text-rose-600">¥{link.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">收款人</span>
              <span>{requester?.username}</span>
            </div>
            {link.payerName && (
              <div className="flex justify-between">
                <span className="text-slate-500">代付人</span>
                <span>{link.payerName}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-500">支付时间</span>
              <span>{new Date(link.paidAt ?? new Date()).toLocaleString("zh-CN")}</span>
            </div>
          </div>
          <Link
            href="/"
            className="mt-6 block text-center text-sm text-brand hover:underline"
          >
            去课栈逛逛 →
          </Link>
        </div>
      </div>
    );
  }

  const onPay = () => {
    if (!payerName.trim()) {
      setErr("请填写你的称呼");
      return;
    }
    setBusy(true);
    setErr("");
    setTimeout(() => {
      const r = payProxyLink(token, payerName.trim(), payerMsg.trim());
      setBusy(false);
      if (r.ok) setDone(true);
      else setErr(r.msg);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50 py-10 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 text-sm text-slate-500">
            <div className="w-8 h-8 rounded-lg bg-brand text-white grid place-items-center font-bold">课</div>
            <span>课栈 KeZhan · 好友代付</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-brand to-brand-dark text-white p-5">
            <div className="flex items-center gap-3">
              <img src={requester?.avatar} alt="" className="w-12 h-12 rounded-full border-2 border-white/50" />
              <div>
                <div className="text-sm opacity-90">来自</div>
                <div className="font-bold">{requester?.username} 的代付请求</div>
              </div>
            </div>
            {link.note && (
              <div className="mt-3 bg-white/20 rounded-lg p-3 text-sm">💬 {link.note}</div>
            )}
          </div>

          <div className="p-5">
            <div className="text-xs text-slate-500 mb-2">TA 想买</div>
            <div className="space-y-2 mb-5">
              {order?.items.map((it) => (
                <div key={it.courseId} className="flex gap-3 items-center border rounded-lg p-2">
                  <div className="w-16 aspect-video rounded bg-slate-100 overflow-hidden shrink-0">
                    <img src={it.cover} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 text-sm line-clamp-2">{it.title}</div>
                  <div className="text-sm font-semibold text-rose-600">¥{it.price}</div>
                </div>
              ))}
            </div>

            <div className="flex items-baseline justify-between py-3 border-t border-dashed">
              <span className="text-sm text-slate-500">代付金额</span>
              <span className="text-3xl font-bold text-rose-600">¥{link.amount}</span>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-sm">你的称呼 *</label>
                <input
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="例：老王"
                  className="w-full mt-1 p-2 border rounded-lg focus:outline-brand"
                />
              </div>
              <div>
                <label className="text-sm">留言（可选）</label>
                <textarea
                  value={payerMsg}
                  onChange={(e) => setPayerMsg(e.target.value)}
                  rows={2}
                  placeholder="给 TA 留句话～"
                  className="w-full mt-1 p-2 border rounded-lg focus:outline-brand"
                />
              </div>
              <div>
                <label className="text-sm">支付方式</label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {["微信", "支付宝", "银行卡"].map((c) => (
                    <button
                      key={c}
                      onClick={() => setChannel(c)}
                      className={`py-2 rounded-lg border text-sm ${
                        channel === c ? "border-brand text-brand bg-brand-light" : ""
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {err && <div className="text-rose-500 text-sm mt-3">{err}</div>}

            <button
              disabled={busy}
              onClick={onPay}
              className="w-full mt-5 py-3 bg-gradient-to-r from-brand to-brand-dark text-white rounded-xl font-semibold disabled:opacity-60"
            >
              {busy ? "处理中..." : `确认代付 ¥${link.amount}`}
            </button>
            <p className="text-xs text-center text-slate-400 mt-3">
              * 本页为演示，不会真实扣款
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
