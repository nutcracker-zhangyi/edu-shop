"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const nav = [
  { href: "/admin", label: "仪表盘", icon: "📊" },
  { href: "/admin/courses", label: "课程管理", icon: "📚" },
  { href: "/admin/users", label: "用户管理", icon: "👤" },
  { href: "/admin/orders", label: "订单管理", icon: "📦" },
  { href: "/admin/finance", label: "财务中心", icon: "💰" },
  { href: "/admin/proxy", label: "代付监控", icon: "🔗" }
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useStore();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (currentUser === null) router.push("/login");
    else if (currentUser && currentUser.role !== "admin") router.push("/");
  }, [currentUser, router]);

  if (!currentUser || currentUser.role !== "admin") return null;

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="w-60 bg-slate-900 text-slate-200 p-4 flex flex-col">
        <Link href="/admin" className="flex items-center gap-2 mb-6 px-2">
          <div className="w-8 h-8 rounded-lg bg-brand text-white grid place-items-center font-bold">课</div>
          <div>
            <div className="font-bold text-white">课栈后台</div>
            <div className="text-xs text-slate-400">Admin Console</div>
          </div>
        </Link>
        <nav className="space-y-1 flex-1">
          {nav.map((n) => {
            const active = pathname === n.href || (n.href !== "/admin" && pathname?.startsWith(n.href));
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                  active ? "bg-brand text-white" : "hover:bg-slate-800"
                }`}
              >
                <span>{n.icon}</span>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="text-xs text-slate-400 space-y-1 mt-6 px-2">
          <div>{currentUser.username} · 管理员</div>
          <div className="flex gap-2">
            <Link href="/" className="hover:text-white">返回前台</Link>
            <span>·</span>
            <button onClick={() => { logout(); router.push("/"); }} className="hover:text-rose-400">退出</button>
          </div>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
