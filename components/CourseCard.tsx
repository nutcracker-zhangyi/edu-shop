"use client";
import Link from "next/link";
import { Course } from "@/lib/types";

export default function CourseCard({ c }: { c: Course }) {
  return (
    <Link
      href={`/courses/${c.id}`}
      className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition"
    >
      <div className="aspect-video overflow-hidden bg-slate-100">
        <img src={c.cover} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
          <span className="px-2 py-0.5 bg-brand-light text-brand rounded">{c.category}</span>
          <span>{c.level}</span>
        </div>
        <h3 className="font-semibold line-clamp-2 min-h-[3em] group-hover:text-brand">{c.title}</h3>
        <div className="text-xs text-slate-500 mt-1">{c.instructor} · {c.lessons}课时 · {c.hours}h</div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-baseline gap-1">
            <span className="text-rose-600 font-bold text-lg">¥{c.price}</span>
            {c.originalPrice && <span className="text-xs text-slate-400 line-through">¥{c.originalPrice}</span>}
          </div>
          <div className="text-xs text-slate-500">
            ⭐ {c.rating} · {c.students.toLocaleString()}人
          </div>
        </div>
      </div>
    </Link>
  );
}
