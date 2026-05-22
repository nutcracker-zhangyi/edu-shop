"use client";

import { useStore } from "@/lib/store";

export default function AdminUsers() {
  const { state } = useStore();
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">用户管理</h1>
      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="text-left p-3">用户</th>
              <th className="text-left p-3">邮箱</th>
              <th className="text-left p-3">角色</th>
              <th className="text-right p-3">余额</th>
              <th className="text-right p-3">订单</th>
              <th className="text-right p-3">注册时间</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {state.users.map((u) => {
              const orderCount = state.orders.filter((o) => o.userId === u.id).length;
              return (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt="" className="w-10 h-10 rounded-full bg-slate-100" />
                      <div>
                        <div className="font-medium">{u.username}</div>
                        <div className="text-xs text-slate-400">{u.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-slate-600">{u.email}</td>
                  <td className="p-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {u.role === "admin" ? "管理员" : "普通用户"}
                    </span>
                  </td>
                  <td className="p-3 text-right font-semibold text-brand">¥{u.balance}</td>
                  <td className="p-3 text-right text-slate-500">{orderCount}</td>
                  <td className="p-3 text-right text-xs text-slate-500">
                    {new Date(u.createdAt).toLocaleDateString("zh-CN")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
