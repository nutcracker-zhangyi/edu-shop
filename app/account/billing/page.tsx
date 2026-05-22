"use client";

import { useStore } from "@/lib/store";
import { useMemo, useState } from "react";

type Filter = "all" | "recharge" | "consume" | "proxy_in" | "refund";

const typeLabel: Record<string, string> = {
  recharge: "充值",
  consume: "消费",
  proxy_in: "代付到账",
  refund: "退款"
};

export default function BillingPage() {
  const { currentUser, state, recharge } = useStore();
  const [filter, setFilter] = useState<Filter>("all");
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const [amount, setAmount] = useState(100);
  const [channel, setChannel] = useState("微信");

  if (!currentUser) return null;

  const bills = useMemo(
    () =>
      state.bills
        .filter((b) => b.userId === currentUser.id)
        .filter((b) => filter === "all" || b.type === filter)
        .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),
    [state.bills, currentUser.id, filter]
  );

  const sumIn = bills.filter((b) => b.amount > 0).reduce((a, b) => a + b.amount, 0);
  const sumOut = bills.filter((b) => b.amount < 0).reduce((a, b) => a + Math.abs(b.amount), 0);

  const onRecharge = () => {
    if (amount <= 0) return;
    recharge(amount, channel);
    setRechargeOpen(false);
    setAmount(100);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">消费清单</h1>
        <button
          onClick={() => setRechargeOpen(true)}
          className="bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-dark"
        >
          + 充值
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border rounded-xl p-5">
          <div className="text-sm text-slate-500">当前余额</div>
          <div className="text-2xl font-bold text-brand mt-1">¥ {currentUser.balance}</div>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <div className="text-sm text-slate-500">筛选后 · 收入</div>
          <div className="text-2xl font-bold text-emerald-600 mt-1">+¥ {sumIn}</div>
        </div>
        <div className="bg-white border rounded-xl p-5">
          <div className="text-sm text-slate-500">筛选后 · 支出</div>
          <div className="text-2xl font-bold text-rose-600 mt-1">-¥ {sumOut}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {(["all", "recharge", "consume", "proxy_in", "refund"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-full text-sm border ${
              filter === f ? "bg-brand text-white border-brand" : "bg-white hover:border-brand"
            }`}
          >
            {f === "all" ? "全部" : typeLabel[f]}
          </button>
        ))}
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="text-left p-3">时间</th>
              <th className="text-left p-3">类型</th>
              <th className="text-left p-3">描述</th>
              <th className="text-right p-3">金额</th>
              <th className="text-right p-3">余额</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bills.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50">
                <td className="p-3 text-slate-500">{new Date(b.createdAt).toLocaleString("zh-CN")}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-xs">{typeLabel[b.type]}</span>
                </td>
                <td className="p-3">{b.description}</td>
                <td className={`p-3 text-right font-semibold ${b.amount >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                  {b.amount >= 0 ? "+" : ""}¥{b.amount}
                </td>
                <td className="p-3 text-right text-slate-500">¥{b.balanceAfter}</td>
              </tr>
            ))}
            {bills.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-10 text-slate-400">暂无记录</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {rechargeOpen && (
        <div className="fixed inset-0 bg-black/40 grid place-items-center z-50 px-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">账户充值</h3>
            <label className="text-sm">充值金额</label>
            <div className="grid grid-cols-4 gap-2 mt-2 mb-3">
              {[50, 100, 200, 500].map((v) => (
                <button
                  key={v}
                  onClick={() => setAmount(v)}
                  className={`py-2 rounded-lg border ${
                    amount === v ? "border-brand text-brand bg-brand-light" : ""
                  }`}
                >
                  ¥{v}
                </button>
              ))}
            </div>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full p-2 border rounded-lg"
              min={1}
            />
            <label className="text-sm mt-4 block">支付方式</label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {["微信", "支付宝", "银行卡"].map((c) => (
                <button
                  key={c}
                  onClick={() => setChannel(c)}
                  className={`py-2 rounded-lg border ${
                    channel === c ? "border-brand text-brand bg-brand-light" : ""
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={() => setRechargeOpen(false)} className="flex-1 py-2 border rounded-lg">取消</button>
              <button onClick={onRecharge} className="flex-1 py-2 bg-brand text-white rounded-lg">
                确认充值
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-3 text-center">* 演示用，不会真实扣款</p>
          </div>
        </div>
      )}
    </div>
  );
}
