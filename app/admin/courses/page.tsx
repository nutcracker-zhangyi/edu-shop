"use client";

import { useStore } from "@/lib/store";
import { Course } from "@/lib/types";
import { useState } from "react";

type FormState = {
  title: string;
  instructor: string;
  category: string;
  price: number;
  originalPrice?: number;
  cover: string;
  lessons: number;
  hours: number;
  level: Course["level"];
  description: string;
};

const emptyForm: FormState = {
  title: "",
  instructor: "",
  category: "前端开发",
  price: 199,
  originalPrice: undefined,
  cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format",
  lessons: 30,
  hours: 12,
  level: "入门",
  description: ""
};

export default function AdminCourses() {
  const { state, addCourse, updateCourse, removeCourse } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);

  const openCreate = () => {
    setForm(emptyForm);
    setCreating(true);
    setEditing(null);
  };
  const openEdit = (c: Course) => {
    setForm({
      title: c.title,
      instructor: c.instructor,
      category: c.category,
      price: c.price,
      originalPrice: c.originalPrice,
      cover: c.cover,
      lessons: c.lessons,
      hours: c.hours,
      level: c.level,
      description: c.description
    });
    setEditing(c.id);
    setCreating(false);
  };
  const close = () => {
    setEditing(null);
    setCreating(false);
  };

  const submit = () => {
    if (creating) {
      addCourse({ ...form, outline: [{ chapter: "第1章 简介", items: ["课程介绍"] }] });
    } else if (editing) {
      updateCourse(editing, form);
    }
    close();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">课程管理</h1>
        <button onClick={openCreate} className="bg-brand text-white px-4 py-2 rounded-lg hover:bg-brand-dark">
          + 新建课程
        </button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="text-left p-3">课程</th>
              <th className="text-left p-3">分类</th>
              <th className="text-left p-3">讲师</th>
              <th className="text-right p-3">价格</th>
              <th className="text-right p-3">学员</th>
              <th className="text-right p-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {state.courses.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-10 rounded bg-slate-100 overflow-hidden shrink-0">
                      <img src={c.cover} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium truncate">{c.title}</div>
                      <div className="text-xs text-slate-400">ID: {c.id}</div>
                    </div>
                  </div>
                </td>
                <td className="p-3 text-slate-600">{c.category}</td>
                <td className="p-3 text-slate-600">{c.instructor}</td>
                <td className="p-3 text-right font-semibold text-rose-600">¥{c.price}</td>
                <td className="p-3 text-right text-slate-500">{c.students.toLocaleString()}</td>
                <td className="p-3 text-right">
                  <button onClick={() => openEdit(c)} className="text-brand hover:underline mr-3">编辑</button>
                  <button
                    onClick={() => {
                      if (confirm(`确认删除 "${c.title}" ？`)) removeCourse(c.id);
                    }}
                    className="text-rose-500 hover:underline"
                  >
                    删除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(creating || editing) && (
        <div className="fixed inset-0 bg-black/40 grid place-items-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-auto">
            <h3 className="text-lg font-bold mb-4">{creating ? "新建课程" : "编辑课程"}</h3>
            <div className="grid md:grid-cols-2 gap-3">
              <Field label="课程标题" col={2}>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="讲师">
                <input
                  value={form.instructor}
                  onChange={(e) => setForm({ ...form, instructor: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="分类">
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="价格 ¥">
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="原价 ¥（可选）">
                <input
                  type="number"
                  value={form.originalPrice ?? ""}
                  onChange={(e) =>
                    setForm({ ...form, originalPrice: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="课时数">
                <input
                  type="number"
                  value={form.lessons}
                  onChange={(e) => setForm({ ...form, lessons: Number(e.target.value) })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="总时长 (h)">
                <input
                  type="number"
                  value={form.hours}
                  onChange={(e) => setForm({ ...form, hours: Number(e.target.value) })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="难度">
                <select
                  value={form.level}
                  onChange={(e) => setForm({ ...form, level: e.target.value as Course["level"] })}
                  className="w-full p-2 border rounded-lg"
                >
                  <option>入门</option>
                  <option>进阶</option>
                  <option>高级</option>
                </select>
              </Field>
              <Field label="封面 URL" col={2}>
                <input
                  value={form.cover}
                  onChange={(e) => setForm({ ...form, cover: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
              <Field label="课程描述" col={2}>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full p-2 border rounded-lg"
                />
              </Field>
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <button onClick={close} className="px-4 py-2 border rounded-lg">取消</button>
              <button onClick={submit} className="px-4 py-2 bg-brand text-white rounded-lg">
                {creating ? "创建" : "保存"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, col = 1, children }: { label: string; col?: 1 | 2; children: React.ReactNode }) {
  return (
    <label className={`block text-sm ${col === 2 ? "md:col-span-2" : ""}`}>
      <div className="mb-1 text-slate-600">{label}</div>
      {children}
    </label>
  );
}
