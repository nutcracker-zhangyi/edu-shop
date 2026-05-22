"use client";

import { useStore } from "@/lib/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const { login } = useStore();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = login(username.trim(), password);
    if (!r.ok) setErr(r.msg);
    else {
      if (r.user?.role === "admin") router.push("/admin");
      else router.push("/");
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="bg-white border rounded-xl p-8">
        <h1 className="text-2xl font-bold mb-1">登录</h1>
        <p className="text-sm text-slate-500 mb-6">欢迎回到课栈</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm">用户名</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-1 p-2 border rounded-lg focus:outline-brand"
              placeholder="demo"
              required
            />
          </div>
          <div>
            <label className="text-sm">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-2 border rounded-lg focus:outline-brand"
              placeholder="123456"
              required
            />
          </div>
          {err && <div className="text-rose-500 text-sm">{err}</div>}
          <button className="w-full py-2.5 bg-brand text-white rounded-lg hover:bg-brand-dark">登录</button>
        </form>
        <div className="mt-4 text-sm text-slate-500 flex justify-between">
          <Link href="/register" className="hover:text-brand">去注册</Link>
          <span>
            演示账号：<b>demo</b> / 123456 · 管理员：<b>admin</b> / admin123
          </span>
        </div>
      </div>
    </div>
  );
}
