/* ============================================================
   CONFIG —— 改这一个文件就能更新全站内容
   结构沿用 timeline-resume 模板的 CONFIG，内容基于 Jerry Li 的真实背景与开源项目润色
   支持中英双语：可翻译字段写成 { zh: '…', en: '…' }，语言无关字段直接写字符串
   ============================================================ */
const CONFIG = {
    // ---------- 基本信息 ----------
    name: 'Jerry Li',
    role: {
        zh: '集成电路工程 · 华中科技大学（HUST）',
        en: 'Integrated Circuits · Huazhong University of Science and Technology'
    },
    location: { zh: '中国 · 武汉', en: 'Wuhan, China' },
    email: 'jerrylitt2022@outlook.com',
    github: 'https://github.com/JerryLiTT',
    summary: {
        zh: '就读于华中科技大学集成电路相关专业。游走于硬件逻辑与上层软件之间——既在 FPGA 上打磨实时视觉与加速流水线，也热衷于用 C++ / WebAssembly、Android 与现代 Web 打造顺手、克制、解决真实痛点的效率工具。',
        en: 'Integrated Circuits student at Huazhong University of Science and Technology (HUST). Bridging hardware logic and user-facing software — building real-time FPGA vision pipelines while crafting crisp, pragmatic tools across C++/WebAssembly, Android, and the modern Web.'
    },
    heroImage: 'static/images/hero-bg.jpg',
    heroGreeting: { zh: '你好，我是', en: "Hi, I'm" },
    heroTyping: [
        { zh: 'Jerry Li', en: 'Jerry Li' },
        { zh: 'HUST 集成电路在读', en: 'IC Student at HUST' },
        { zh: 'FPGA 与边缘智能探索者', en: 'FPGA & Edge AI Builder' },
        { zh: '跨端工具与模拟器开发者', en: 'Cross-Platform & Emulator Dev' }
    ],
    cvUrl: '',   // 如需展示简历下载按钮，可填入 PDF 路径（例如 'static/files/cv.pdf'）

    // ---------- 社交链接 ----------
    social: [
        { name: 'GitHub', url: 'https://github.com/JerryLiTT', icon: 'fab fa-github' },
        { name: 'Email', url: 'mailto:jerrylitt2022@outlook.com', icon: 'fas fa-envelope' }
    ],

    // ---------- 技能（按分类，循环滚动展示） ----------
    skills: [
        {
            category: { zh: '编程语言', en: 'Languages' },
            items: [
                'Verilog / RTL',
                'C / C++',
                'Python',
                'Java',
                'TypeScript',
                'JavaScript',
                'Shell'
            ]
        },
        {
            category: { zh: '集成电路与 FPGA', en: 'IC & FPGA' },
            items: [
                { zh: '数字集成电路设计', en: 'Digital IC Design' },
                { zh: 'FPGA 系统原型验证', en: 'FPGA Prototyping' },
                { zh: '嵌入式软硬件协同', en: 'Hardware-Software Co-design' },
                { zh: '边缘 AI 加速部署', en: 'Edge AI Deployment' },
                { zh: '实时图像/视频流水线', en: 'Real-time Video Pipelines' }
            ]
        },
        {
            category: { zh: '跨端与系统工具', en: 'Systems & Cross-Platform' },
            items: [
                'Emscripten / WebAssembly',
                'Android Accessibility',
                'SQLite',
                'Git / Git LFS',
                'Linux & Shell'
            ]
        },
        {
            category: { zh: 'Web 与全栈实践', en: 'Web & Full-Stack' },
            items: [
                'HTML5 / CSS3',
                { zh: '原生 JavaScript', en: 'Vanilla JavaScript' },
                'Vue',
                { zh: '响应式界面设计', en: 'Responsive UI Design' },
                'GitHub Pages'
            ]
        }
    ],

    // ---------- 时间轴（教育 + 实践经历） ----------
    timeline: [
        {
            type: 'education',
            title: { zh: '集成电路相关专业 · 本科在读', en: 'B.Eng. in Integrated Circuits (In Progress)' },
            organization: {
                zh: '华中科技大学（Huazhong University of Science and Technology, HUST）',
                en: 'Huazhong University of Science and Technology (HUST)'
            },
            date: { zh: '在读 · 武汉', en: 'Present · Wuhan' },
            location: { zh: '中国 · 武汉', en: 'Wuhan, China' },
            description: [
                {
                    zh: '系统修读数字电路、微机原理、半导体物理与集成电路设计等核心课程，夯实从器件到系统架构的底层功底。',
                    en: 'Building a solid foundation across digital logic, computer organization, semiconductor physics, and IC design.'
                },
                {
                    zh: '坚持以工程实践驱动学习，围绕 FPGA 加速、边缘视觉与软硬件协同完成多项完整原型系统。',
                    en: 'Driven by hands-on engineering — translating coursework into working FPGA acceleration and co-design prototypes.'
                }
            ],
            tags: ['HUST', 'Integrated Circuits', 'Digital Design', 'FPGA']
        },
        {
            type: 'experience',
            title: { zh: 'FPGA 实时边缘视觉系统研发（EdgeStyle）', en: 'FPGA Real-time Edge Vision System (EdgeStyle)' },
            organization: { zh: '核心硬件与系统开发者 · Ti60 平台', en: 'Core Hardware & System Developer · Ti60 Platform' },
            date: { zh: '2026', en: '2026' },
            location: { zh: '华中科技大学', en: 'HUST, Wuhan' },
            description: [
                {
                    zh: '面向低功耗边缘端场景，探索在 Ti60 FPGA 上实现 AI 风格化视频实时渲染，打通模型轻量化、量化部署与板级视频流水线全链路。',
                    en: 'Engineered a real-time AI video stylization pipeline on Ti60 FPGA, spanning model quantization, firmware integration, and board-level streaming.'
                },
                {
                    zh: '建立完整的工程版本基线与自动化归档流程，累计迭代数十个硬件与固件里程碑，显著提升联调复现效率。',
                    en: 'Maintained disciplined engineering baselines across dozens of hardware and firmware milestones for reproducible bring-up.'
                }
            ],
            tags: ['Ti60 FPGA', 'Verilog', 'Edge AI', 'Video Pipeline']
        },
        {
            type: 'experience',
            title: { zh: '开源跨端工具与底层模拟器独立开发', en: 'Independent Open-Source & Cross-Platform Tooling' },
            organization: { zh: 'GitHub · @JerryLiTT', en: 'GitHub · @JerryLiTT' },
            date: { zh: '2025 - 至今', en: '2025 - Present' },
            location: { zh: '开源社区', en: 'Open Source' },
            description: [
                {
                    zh: '从日常高频痛点出发，独立设计并开源 KeyBridge、点阵科学计算器模拟器等项目，覆盖 Android 系统无障碍、C++/WebAssembly 跨端编译与 Web 前后端。',
                    en: 'Designed and open-sourced pragmatic tools including KeyBridge and a dot-matrix scientific calculator emulator across Android, C++/WASM, and the Web.'
                },
                {
                    zh: '注重零依赖体验、本地隐私安全与工程可维护性，把「能跑通」打磨到「每天都愿意用」。',
                    en: 'Focused on zero-bloat ergonomics, local-first privacy, and clean cross-platform architecture built for daily use.'
                }
            ],
            tags: ['C++ / WASM', 'Android', 'Python', 'Open Source']
        }
    ],

    // ---------- 项目 ----------
    projects: [
        {
            title: 'EdgeStyle',
            category: 'fpga',
            description: {
                zh: '基于国产 Ti60 FPGA 的 AI 实时风格化视频渲染系统。将轻量化神经网络推理与板级视频采集/显示流水线深度融合，在资源受限的边缘硬件上实现低延迟、高吞吐的实时艺术滤镜渲染。',
                en: 'A real-time AI video stylization system running on Ti60 FPGA. Tightly integrates quantized neural inference with hardware video I/O pipelines for low-latency artistic rendering at the edge.'
            },
            tech: ['Ti60 FPGA', 'Verilog', 'Edge AI', 'Video Processing'],
            updated: '2026-12-03',
            links: [
                { label: 'GitHub', url: '' }
            ]
        },
        {
            title: 'KeyBridge',
            category: 'android',
            description: {
                zh: '专治平板外接键盘远程办公痛点的 Android 无障碍工具：当远程桌面应用接管输入连接时，精准拦截并透传 Alt+Tab、Win 等实体组合键，彻底告别平板系统热键抢占。',
                en: 'An Android accessibility utility built for tablet remote-desktop workflows: selectively intercepts and forwards physical shortcuts like Alt+Tab and Meta/Win to the remote host instead of letting the tablet OS hijack them.'
            },
            tech: ['Java', 'Android', 'AccessibilityService', 'HID Input'],
            updated: '2026-12-06',
            links: [
                { label: 'GitHub', url: 'https://github.com/JerryLiTT/KeyBridge' }
            ]
        },
        {
            title: 'dot-matrix-calculator',
            category: 'cpp',
            description: {
                zh: '一次编写、三端畅跑的点阵科学计算器模拟器，兼容验证版 fx-991CN X 固件。C++ 核心经 Emscripten 编译为 WebAssembly，无缝挂载至 Android、Windows 与现代浏览器；全流程本地离线校验与记忆，绝不上传固件。',
                en: 'A standalone dot-matrix scientific calculator emulator compatible with verified fx-991CN X firmware. Its C++ core compiles to WebAssembly via Emscripten and powers native shells on Android, Windows, and browsers — 100% local and offline.'
            },
            tech: ['C++', 'Emscripten', 'WebAssembly', 'Android / Windows'],
            updated: '2026-12-04',
            links: [
                { label: 'GitHub', url: 'https://github.com/JerryLiTT/dot-matrix-calculator' }
            ]
        },
        {
            title: 'student_interview_system',
            category: 'web',
            description: {
                zh: '前后端分离架构的学生面试管理系统，围绕校园组织纳新与面试流转场景设计，将报名信息管理、面试排期、评价记录与状态追踪收敛到一套清晰的 Web 工作流中。',
                en: 'A decoupled full-stack student interview management platform designed for campus recruitment — streamlining applicant intake, interview scheduling, evaluation notes, and status tracking in one cohesive web workflow.'
            },
            tech: ['JavaScript', 'Python', 'REST API', 'Full-Stack'],
            updated: '2025-11-21',
            links: [
                { label: 'GitHub', url: 'https://github.com/JerryLiTT/student_interview_system' }
            ]
        },
        {
            title: { zh: '个人主页（本站）', en: 'Personal Website (This Site)' },
            category: 'web',
            description: {
                zh: '拒绝过度工程化的轻量级双语个人主页：纯静态架构直出，支持中英无缝切换、项目标签筛选、响应式排版与零构建部署，用最干净的代码承载个人技术名片。',
                en: 'A lean, zero-build bilingual personal showcase crafted without heavy frameworks — featuring instant ZH/EN switching, project filtering, responsive layout, and effortless GitHub Pages deployment.'
            },
            tech: ['HTML5', 'CSS3', 'Vanilla JS', 'GitHub Pages'],
            updated: '2026-12-21',
            links: [
                { label: 'GitHub', url: 'https://github.com/JerryLiTT/JerryLiTT.github.io' }
            ]
        }
    ]
};
