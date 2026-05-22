"use client";

import { useStore } from "@/lib/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CartPage() {
  const { state, currentUser, removeFromCart, checkoutWithBalance, createProxyPay } = useStore();
  const router = useRouter();
  const [proxyOpen, setProxyOpen] = useState(false);
  const [note, setNote] = useState("");
  const [toast, setToast] = useState("");
  const [proxyResult, setProxyResult] = useState<{ token: string; amount: number } | null>(null);

  const items = state.cart.map((ci) => {
    const c = state.courses.find((co) => co.id === ci.courseId)!;
    return c;
  });
  const total = items.reduce((a, b) => a + b.price, 0);

  const onCheckout = () => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    const r = checkoutWithBalance();
    setToast(r.msg);
    if (r.ok) setTimeout(() => router.push(`/account/orders`), 800);
  };

  const onCreateProxy = () => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    const r = createProxyPay(note || "请朋友帮忙付一下～");
    if (r.ok && r.token) {
      setProxyResult({ token: r.token, amount: total });
      setProxyOpen(false);
    } else {
      setToast(r.msg);
    }
  };

  const shareUrl = proxyResult
    ? `${typeof window !== "undefined" ? window.location.origin : ""}/pay/${proxyResult.token}`
    : "";

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">购物车</h1>
      {items.length === 0 ? (
        <div className="bg-white border rounded-xl p-10 text-center">
          <div className="text-slate-500 mb-4">购物车是空的</div>
          <Link href="/" className="text-brand hover:underline">去挑选课程 →</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            {items.map((c) => (
              <div key={c.id} className="bg-white border rounded-xl p-4 flex gap-4">
                <div className="w-32 aspect-video rounded-lg overflow-hidden bg-slate-100 shrink-0">
                  <img src={c.cover} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <Link href={`/courses/${c.id}`} className="font-semibold hover:text-brand line-clamp-2">
                    {c.title}
                  </Link>
                  <div className="text-xs text-slate-500 mt-1">{c.instructor} · {c.category}</div>
                  <div className="flex items-end justify-between mt-3">
                    <span className="text-rose-600 font-bold">¥{c.price}</span>
                    <button onClick={() => removeFromCart(c.id)} className="text-sm text-slate-400 hover:text-rose-500">
                      移除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="bg-white border rounded-xl p-5 h-fit space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">商品数量</span>
              <span>{items.length} 项</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">合计</span>
              <span className="text-rose-600 text-xl font-bold">¥{total}</span>
            </div>
            {currentUser && (
              <div className="flex justify-between text-xs text-slate-500 pt-2 border-t">
                <span>当前余额</span>
                <span>¥{currentUser.balance}</span>
              </div>
            )}
            <button
              onClick={onCheckout}
              className="w-full py-3 bg-brand text-white rounded-lg font-semibold hover:bg-brand-dark"
            >
              使用余额支付
            </button>
            <button
              onClick={() => setProxyOpen(true)}
              className="w-full py-3 border border-brand text-brand rounded-lg font-semibold hover:bg-brand-light"
            >
              让朋友代付 →
            </button>
            <Link href="/account/billing" className="block text-center text-xs text-slate-500 hover:text-brand">
              余额不足？去充值
            </Link>
            {toast && <div className="text-center text-sm text-rose-500">{toast}</div>}
          </aside>
        </div>
      )}

      {proxyOpen && (
        <div className="fixed inset-0 bg-black/40 grid place-items-center z-50 px-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-2">生成代付链接</h3>
            <p className="text-sm text-slate-500 mb-4">
              系统会生成一个支付链接，你可以发给任何朋友帮你付款。对方无需登录即可完成。
            </p>
            <label className="text-sm font-medium">留言（可选）</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="例：哥们帮我付一下，请你吃饭🍚"
              className="w-full mt-1 p-2 border rounded-lg focus:outline-brand"
            />
            <div className="flex gap-2 mt-4">
              <button onClick={() => setProxyOpen(false)} className="flex-1 py-2 border rounded-lg">取消</button>
              <button onClick={onCreateProxy} className="flex-1 py-2 bg-brand text-white rounded-lg">生成链接</button>
            </div>
          </div>
        </div>
      )}

      {proxyResult && (
        <div className="fixed inset-0 bg-black/40 grid place-items-center z-50 px-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-2">代付链接已生成</h3>
            <p className="text-sm text-slate-500 mb-4">
              复制链接发给朋友即可。对方支付成功后，课程会自动开通。
            </p>
            <div className="bg-slate-50 border rounded-lg p-3 text-sm break-all font-mono">{shareUrl}</div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(shareUrl);
                  setToast("已复制链接");
                  setTimeout(() => setToast(""), 1500);
                }}
                className="flex-1 py-2 bg-brand text-white rounded-lg"
              >
                复制链接
              </button>
              <Link
                href={`/pay/${proxyResult.token}`}
                target="_blank"
                className="flex-1 py-2 border rounded-lg text-center"
              >
                预览页面
              </Link>
            </div>
            <button
              onClick={() => {
                setProxyResult(null);
                router.push("/account/proxy");
              }}
              className="w-full mt-2 text-sm text-slate-500 hover:text-brand"
            >
              完成，去"我的代付"查看 →
            </button>
            {toast && <div className="text-center text-emerald-600 text-sm mt-2">{toast}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
