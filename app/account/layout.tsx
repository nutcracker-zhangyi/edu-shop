"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { useEffect } from "react";

const tabs = [
  { href: "/account", label: "账户概览" },
  { href: "/account/billing", label: "消费清单" },
  { href: "/account/orders", label: "我的订单" },
  { href: "/account/proxy", label: "代付链接" }
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = useStore();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (currentUser === null) router.push("/login");
  }, [currentUser, router]);

  if (!currentUser) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-[220px_1fr] gap-8">
      <aside className="bg-white border rounded-xl p-4 h-fit">
        <div className="flex items-center gap-3 mb-4 pb-4 border-b">
          <img src={currentUser.avatar} alt="" className="w-12 h-12 rounded-full bg-slate-200" />
          <div>
            <div className="font-semibold">{currentUser.username}</div>
            <div className="text-xs text-slate-500">{currentUser.email}</div>
          </div>
        </div>
        <nav className="space-y-1">
          {tabs.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className={`block px-3 py-2 rounded-lg text-sm ${
                pathname === t.href
                  ? "bg-brand text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="min-w-0">{children}</section>
    </div>
  );
}
