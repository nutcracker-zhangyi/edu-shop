import { Course, User, BillEntry, Order, ProxyPayLink } from "./types";

export const seedCourses: Course[] = [
  {
    id: "c1",
    title: "Next.js 14 全栈实战：从零搭建电商平台",
    instructor: "林老师",
    category: "前端开发",
    price: 299,
    originalPrice: 499,
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format",
    rating: 4.8,
    students: 12480,
    lessons: 86,
    hours: 32,
    level: "进阶",
    description: "覆盖 App Router、Server Actions、数据层、鉴权、支付接入等电商核心场景，手把手带你上线一个完整项目。",
    outline: [
      { chapter: "第1章 项目架构", items: ["技术选型", "目录规划", "路由设计"] },
      { chapter: "第2章 前端页面", items: ["首页与课程列表", "详情页", "购物车"] },
      { chapter: "第3章 后端与数据", items: ["Server Actions", "数据库建模", "鉴权方案"] },
      { chapter: "第4章 支付与上线", items: ["支付网关对接", "Vercel 部署", "监控告警"] }
    ]
  },
  {
    id: "c2",
    title: "Python 数据分析 · Pandas 从入门到精通",
    instructor: "张老师",
    category: "数据科学",
    price: 199,
    originalPrice: 399,
    cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format",
    rating: 4.7,
    students: 23190,
    lessons: 62,
    hours: 24,
    level: "入门",
    description: "系统学习 Pandas 数据处理、清洗、聚合与可视化，附带真实业务案例。",
    outline: [
      { chapter: "第1章 环境与基础", items: ["Anaconda 安装", "Jupyter 使用", "NumPy 回顾"] },
      { chapter: "第2章 Pandas 核心", items: ["Series 与 DataFrame", "索引与筛选", "缺失值处理"] },
      { chapter: "第3章 实战案例", items: ["电商订单分析", "用户留存分析"] }
    ]
  },
  {
    id: "c3",
    title: "UI/UX 设计系统实战",
    instructor: "王老师",
    category: "设计",
    price: 259,
    cover: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&auto=format",
    rating: 4.9,
    students: 8760,
    lessons: 48,
    hours: 18,
    level: "进阶",
    description: "构建可复用的设计系统，打通设计与前端协作链路。",
    outline: [
      { chapter: "第1章 设计系统基础", items: ["什么是设计系统", "Token 体系"] },
      { chapter: "第2章 组件库", items: ["基础组件", "复合组件", "文档站"] }
    ]
  },
  {
    id: "c4",
    title: "机器学习入门 · 算法原理与 Sklearn 实战",
    instructor: "陈老师",
    category: "人工智能",
    price: 399,
    originalPrice: 699,
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format",
    rating: 4.8,
    students: 15620,
    lessons: 96,
    hours: 40,
    level: "进阶",
    description: "覆盖常见监督/无监督学习算法，理论讲解 + Sklearn 代码实战。",
    outline: [
      { chapter: "第1章 数学基础", items: ["线性代数回顾", "概率论"] },
      { chapter: "第2章 监督学习", items: ["线性回归", "决策树", "SVM"] },
      { chapter: "第3章 无监督学习", items: ["K-Means", "PCA"] }
    ]
  },
  {
    id: "c5",
    title: "Go 语言微服务架构",
    instructor: "赵老师",
    category: "后端开发",
    price: 349,
    cover: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format",
    rating: 4.6,
    students: 6320,
    lessons: 72,
    hours: 28,
    level: "高级",
    description: "基于 Go + gRPC + Kubernetes 搭建生产级微服务架构。",
    outline: [
      { chapter: "第1章 Go 并发模型", items: ["Goroutine", "Channel"] },
      { chapter: "第2章 微服务框架", items: ["gRPC", "服务发现"] }
    ]
  },
  {
    id: "c6",
    title: "产品经理 0→1 训练营",
    instructor: "李老师",
    category: "产品",
    price: 259,
    originalPrice: 459,
    cover: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format",
    rating: 4.7,
    students: 9840,
    lessons: 54,
    hours: 22,
    level: "入门",
    description: "从用户研究、需求分析到原型设计，建立完整的产品思维。",
    outline: [
      { chapter: "第1章 产品思维", items: ["用户研究", "竞品分析"] },
      { chapter: "第2章 需求管理", items: ["需求池", "优先级"] }
    ]
  },
  {
    id: "c7",
    title: "英语口语突破 · 商务场景实战",
    instructor: "Emma",
    category: "语言",
    price: 159,
    cover: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format",
    rating: 4.9,
    students: 34500,
    lessons: 40,
    hours: 15,
    level: "入门",
    description: "聚焦职场高频商务场景，外教陪练、即学即用。",
    outline: [
      { chapter: "第1章 自我介绍", items: ["电梯演讲", "破冰技巧"] },
      { chapter: "第2章 会议沟通", items: ["主持会议", "表达异议"] }
    ]
  },
  {
    id: "c8",
    title: "考研数学强化班 · 高数 + 线代",
    instructor: "周老师",
    category: "考研",
    price: 499,
    originalPrice: 899,
    cover: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format",
    rating: 4.8,
    students: 18230,
    lessons: 120,
    hours: 60,
    level: "进阶",
    description: "覆盖考研数学全部重难点，配套讲义 + 习题册。",
    outline: [
      { chapter: "第1章 高等数学", items: ["极限与连续", "微分学"] },
      { chapter: "第2章 线性代数", items: ["矩阵运算", "特征值"] }
    ]
  }
];

export const seedUsers: User[] = [
  {
    id: "u1",
    username: "demo",
    password: "123456",
    email: "demo@edu.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
    role: "user",
    balance: 1200,
    createdAt: "2026-03-10T10:00:00Z"
  },
  {
    id: "u2",
    username: "admin",
    password: "admin123",
    email: "admin@edu.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
    role: "admin",
    balance: 0,
    createdAt: "2026-01-01T00:00:00Z"
  }
];

export const seedBills: BillEntry[] = [
  {
    id: "b1",
    userId: "u1",
    type: "recharge",
    amount: 500,
    balanceAfter: 500,
    description: "微信充值",
    createdAt: "2026-03-15T09:20:00Z"
  },
  {
    id: "b2",
    userId: "u1",
    type: "consume",
    amount: -199,
    balanceAfter: 301,
    description: "购买《Python 数据分析》",
    ref: "o1",
    createdAt: "2026-03-18T14:02:00Z"
  },
  {
    id: "b3",
    userId: "u1",
    type: "recharge",
    amount: 1000,
    balanceAfter: 1301,
    description: "支付宝充值",
    createdAt: "2026-04-02T11:45:00Z"
  },
  {
    id: "b4",
    userId: "u1",
    type: "proxy_in",
    amount: 299,
    balanceAfter: 1600,
    description: "好友代付：Next.js 14 全栈实战",
    ref: "p1",
    createdAt: "2026-04-10T16:30:00Z"
  },
  {
    id: "b5",
    userId: "u1",
    type: "consume",
    amount: -299,
    balanceAfter: 1301,
    description: "核销代付订单：Next.js 14 全栈实战",
    ref: "o2",
    createdAt: "2026-04-10T16:30:05Z"
  },
  {
    id: "b6",
    userId: "u1",
    type: "consume",
    amount: -101,
    balanceAfter: 1200,
    description: "购买周边资料",
    createdAt: "2026-04-15T18:10:00Z"
  }
];

export const seedOrders: Order[] = [
  {
    id: "o1",
    userId: "u1",
    items: [{ courseId: "c2", title: "Python 数据分析 · Pandas 从入门到精通", price: 199, cover: seedCourses[1].cover }],
    total: 199,
    status: "paid",
    payMethod: "balance",
    createdAt: "2026-03-18T14:01:50Z",
    paidAt: "2026-03-18T14:02:00Z"
  },
  {
    id: "o2",
    userId: "u1",
    items: [{ courseId: "c1", title: "Next.js 14 全栈实战：从零搭建电商平台", price: 299, cover: seedCourses[0].cover }],
    total: 299,
    status: "paid",
    payMethod: "proxy",
    createdAt: "2026-04-10T16:00:00Z",
    paidAt: "2026-04-10T16:30:00Z"
  }
];

export const seedProxyPay: ProxyPayLink[] = [
  {
    token: "p1",
    userId: "u1",
    orderId: "o2",
    amount: 299,
    note: "哥们帮我付一下，请你吃饭🍚",
    status: "paid",
    payerName: "老王",
    payerMsg: "加油冲！",
    createdAt: "2026-04-10T16:00:10Z",
    paidAt: "2026-04-10T16:30:00Z",
    expiresAt: "2026-04-17T16:00:10Z"
  }
];
