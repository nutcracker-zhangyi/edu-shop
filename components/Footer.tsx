"use client";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  if (pathname?.startsWith("/pay/")) return null;
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="text-lg font-bold text-white mb-2">课栈 KeZhan</div>
          <p className="text-slate-400">让每一次学习都物超所值</p>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">关于</div>
          <ul className="space-y-1 text-slate-400">
            <li>公司介绍</li>
            <li>师资团队</li>
            <li>加入我们</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">帮助</div>
          <ul className="space-y-1 text-slate-400">
            <li>新手指南</li>
            <li>支付帮助</li>
            <li>代付说明</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">联系</div>
          <ul className="space-y-1 text-slate-400">
            <li>客服电话：400-123-4567</li>
            <li>商务合作：biz@kezhan.com</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 py-4 border-t border-slate-800">
        © 2026 课栈 KeZhan. 仅用于演示。
      </div>
    </footer>
  );
}
