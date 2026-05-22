"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const { currentUser, state, logout } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  if (pathname?.startsWith("/pay/")) return null;

  return (
    <header className="bg-white border-b sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand text-white grid place-items-center font-bold">课</div>
          <span className="text-lg font-bold tracking-wide">课栈 KeZhan</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          <Link href="/" className="hover:text-brand">全部课程</Link>
          <Link href="/?cat=前端开发" className="hover:text-brand">前端开发</Link>
          <Link href="/?cat=数据科学" className="hover:text-brand">数据科学</Link>
          <Link href="/?cat=人工智能" className="hover:text-brand">人工智能</Link>
          <Link href="/?cat=设计" className="hover:text-brand">设计</Link>
        </nav>
        <div className="flex-1" />
        <Link href="/cart" className="relative text-slate-700 hover:text-brand">
          <span>购物车</span>
          {state.cart.length > 0 && (
            <span className="absolute -top-2 -right-5 bg-rose-500 text-white text-xs rounded-full w-5 h-5 grid place-items-center">
              {state.cart.length}
            </span>
          )}
        </Link>
        {currentUser ? (
          <div className="flex items-center gap-3">
            <Link href="/account" className="flex items-center gap-2 text-sm">
              <img src={currentUser.avatar} alt="" className="w-8 h-8 rounded-full bg-slate-200" />
              <span>{currentUser.username}</span>
              <span className="text-xs text-emerald-600 font-semibold">余额 ¥{currentUser.balance}</span>
            </Link>
            {currentUser.role === "admin" && (
              <Link href="/admin" className="text-sm text-brand">后台</Link>
            )}
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="text-sm text-slate-500 hover:text-rose-500"
            >
              退出
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/login" className="text-sm text-slate-700 hover:text-brand">登录</Link>
            <Link href="/register" className="text-sm bg-brand text-white px-3 py-1.5 rounded-md hover:bg-brand-dark">
              注册
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
