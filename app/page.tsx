"use client";

import { useStore } from "@/lib/store";
import CourseCard from "@/components/CourseCard";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState, Suspense } from "react";

function HomeInner() {
  const { state } = useStore();
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const cat = params.get("cat") ?? "";

  const categories = useMemo(() => {
    const s = new Set(state.courses.map((c) => c.category));
    return ["全部", ...Array.from(s)];
  }, [state.courses]);

  const list = state.courses.filter((c) => {
    if (cat && cat !== "全部" && c.category !== cat) return false;
    if (q && !c.title.includes(q) && !c.instructor.includes(q)) return false;
    return true;
  });

  return (
    <div>
      <section className="bg-gradient-to-br from-brand to-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              学习改变人生<br />
              让每一分钱都物超所值
            </h1>
            <p className="text-blue-100 mb-6 text-lg">
              精选名师课程 · 账单透明可查 · 支持好友代付
            </p>
            <div className="flex gap-3">
              <Link href="#courses" className="bg-white text-brand px-6 py-3 rounded-lg font-semibold hover:bg-blue-50">
                浏览课程
              </Link>
              <Link href="/account/billing" className="border border-white/50 px-6 py-3 rounded-lg hover:bg-white/10">
                查看账单
              </Link>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-3 gap-4">
            {state.courses.slice(0, 6).map((c) => (
              <div key={c.id} className="aspect-square rounded-lg overflow-hidden border-4 border-white/20">
                <img src={c.cover} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold mr-auto">全部课程</h2>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜索课程或讲师"
            className="px-4 py-2 border rounded-lg w-64 focus:outline-brand"
          />
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((c) => (
            <Link
              key={c}
              href={c === "全部" ? "/" : `/?cat=${encodeURIComponent(c)}`}
              className={`px-3 py-1.5 rounded-full text-sm border ${
                (cat === "" && c === "全部") || cat === c
                  ? "bg-brand text-white border-brand"
                  : "bg-white hover:border-brand"
              }`}
            >
              {c}
            </Link>
          ))}
        </div>
        {list.length === 0 ? (
          <div className="text-center text-slate-500 py-20">暂无匹配课程</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {list.map((c) => (
              <CourseCard key={c.id} c={c} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeInner />
    </Suspense>
  );
}
