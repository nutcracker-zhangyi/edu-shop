"use client";

import { useStore } from "@/lib/store";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const { state, addToCart, currentUser } = useStore();
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const c = state.courses.find((x) => x.id === id);

  if (!c) return <div className="max-w-3xl mx-auto p-10 text-center text-slate-500">课程不存在</div>;

  const inCart = state.cart.some((x) => x.courseId === c.id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <div className="aspect-video rounded-xl overflow-hidden bg-slate-200">
            <img src={c.cover} alt={c.title} className="w-full h-full object-cover" />
          </div>
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-brand-light text-brand text-xs rounded">{c.category}</span>
              <span className="text-xs text-slate-500">{c.level}</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">{c.title}</h1>
            <div className="text-slate-500 text-sm">
              讲师：{c.instructor} · ⭐ {c.rating} · {c.students.toLocaleString()} 人学习
            </div>
            <p className="text-slate-700 mt-4 leading-relaxed">{c.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">课程大纲</h2>
            <div className="space-y-3">
              {c.outline.map((ch, i) => (
                <div key={i} className="bg-white border rounded-lg p-4">
                  <div className="font-semibold mb-2">{ch.chapter}</div>
                  <ul className="text-sm text-slate-600 space-y-1">
                    {ch.items.map((it, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <span className="text-brand">▸</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="md:sticky md:top-24 h-fit">
          <div className="bg-white border rounded-xl p-6">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-rose-600">¥{c.price}</span>
              {c.originalPrice && <span className="text-slate-400 line-through">¥{c.originalPrice}</span>}
            </div>
            <div className="text-xs text-slate-500 mt-1">限时优惠 · 永久观看</div>

            <div className="mt-5 space-y-2 text-sm text-slate-600">
              <div>📘 {c.lessons} 课时</div>
              <div>⏱ 总时长 {c.hours} 小时</div>
              <div>🎓 完课颁发证书</div>
              <div>💬 讲师答疑群</div>
            </div>

            <div className="mt-6 space-y-2">
              <button
                disabled={inCart}
                onClick={() => {
                  if (!currentUser) {
                    router.push("/login");
                    return;
                  }
                  addToCart(c.id);
                  setMsg("已加入购物车");
                  setTimeout(() => setMsg(""), 1500);
                }}
                className={`w-full py-3 rounded-lg font-semibold ${
                  inCart ? "bg-slate-200 text-slate-500" : "bg-brand text-white hover:bg-brand-dark"
                }`}
              >
                {inCart ? "已在购物车" : "加入购物车"}
              </button>
              <Link
                href="/cart"
                className="block text-center w-full py-3 rounded-lg border border-brand text-brand font-semibold hover:bg-brand-light"
              >
                去结算
              </Link>
              {msg && <div className="text-center text-emerald-600 text-sm">{msg}</div>}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
