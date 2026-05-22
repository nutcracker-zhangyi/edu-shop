"use client";

import { useStore } from "@/lib/store";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const { register } = useStore();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = register(username.trim(), password, email.trim());
    if (!r.ok) setErr(r.msg);
    else router.push("/");
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <div className="bg-white border rounded-xl p-8">
        <h1 className="text-2xl font-bold mb-1">注册</h1>
        <p className="text-sm text-slate-500 mb-6">开启你的学习之旅</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="text-sm">用户名</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-1 p-2 border rounded-lg focus:outline-brand"
              required
              minLength={2}
            />
          </div>
          <div>
            <label className="text-sm">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 border rounded-lg focus:outline-brand"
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
              required
              minLength={6}
            />
          </div>
          {err && <div className="text-rose-500 text-sm">{err}</div>}
          <button className="w-full py-2.5 bg-brand text-white rounded-lg hover:bg-brand-dark">注册并登录</button>
        </form>
        <div className="mt-4 text-sm">
          <Link href="/login" className="text-slate-500 hover:text-brand">已有账号？去登录</Link>
        </div>
      </div>
    </div>
  );
}
