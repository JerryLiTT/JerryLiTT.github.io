/* ============================================================
   渲染脚本 —— 把 CONFIG 的数据渲染进 jerryli 的 Bootstrap 结构
   支持中英切换：?lang=en 深链接 / localStorage 记忆 / 导航按钮切换
   支持项目分类筛选、无障碍导航、更稳健的滚动高亮与复制交互
   ============================================================ */
(function ($) {
    'use strict';

    var TODO_PREFIX = 'TODO';
    var LANGS = ['zh', 'en'];
    var STORAGE_KEY = 'jerryli-lang';
    var DEFAULT_LANG = 'zh';

    // 界面固定文案（不在 CONFIG 里的部分）
    var UI = {
        title: { zh: 'Jerry Li | 个人网站', en: 'Jerry Li | Personal Website' },
        description: {
            zh: 'Jerry Li 的个人主页 —— 华中科技大学集成电路在读，专注 FPGA 边缘视觉、C++/WebAssembly、Android 与效率工具开发。',
            en: 'Jerry Li — HUST Integrated Circuits student building FPGA edge vision pipelines, C++/WASM emulators, Android tools, and clean web apps.'
        },
        typeEducation: { zh: '教育', en: 'Education' },
        typeExperience: { zh: '经历', en: 'Experience' },
        copied: { zh: '邮箱已复制：', en: 'Email copied: ' },
        copyFailed: { zh: '复制失败，请手动选择复制', en: 'Copy failed, please copy manually' },
        copyLabel: { zh: '复制邮箱', en: 'Copy email' },
        updated: { zh: '最近更新', en: 'Updated' },
        filterAll: { zh: '全部', en: 'All' },
        categories: {
            fpga: { zh: 'FPGA / AI', en: 'FPGA / AI' },
            android: { zh: 'Android', en: 'Android' },
            cpp: { zh: 'C++ / WASM', en: 'C++ / WASM' },
            web: { zh: 'Web', en: 'Web' },
            other: { zh: '其他', en: 'Other' }
        },
        moreTitle: { zh: '更多项目', en: 'More projects' },
        moreDesc: {
            zh: '更多开源实验、折腾记录与持续打磨的小工具都在 GitHub 上。',
            en: 'Explore more open-source experiments, hardware notes, and everyday utilities on GitHub.'
        },
        moreLink: { zh: '前往 GitHub', en: 'Open GitHub' }
    };

    var currentLang = DEFAULT_LANG;
    var currentCategory = 'all';

    /* ---------- 语言工具 ---------- */
    function normalizeLang(value) {
        return LANGS.indexOf(value) > -1 ? value : '';
    }

    function detectLang() {
        try {
            var params = new URLSearchParams(window.location.search);
            var fromQuery = normalizeLang(params.get('lang'));
            if (fromQuery) return fromQuery;
        } catch (e) { /* 旧浏览器忽略 */ }

        try {
            var saved = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
            if (saved) return saved;
        } catch (e) { /* 隐私模式下可能不可用 */ }

        return DEFAULT_LANG;
    }

    function t(value) {
        if (value === undefined || value === null) return '';
        if (typeof value === 'string') return value;
        if (typeof value === 'object') {
            return value[currentLang] !== undefined ? value[currentLang]
                : (value[DEFAULT_LANG] !== undefined ? value[DEFAULT_LANG] : '');
        }
        return String(value);
    }

    /* ---------- 文本工具 ---------- */
    function isTodo(text) {
        return typeof text === 'string' && text.trim().indexOf(TODO_PREFIX) === 0;
    }

    function esc(text) {
        return String(text === undefined || text === null ? '' : text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function textOrTodo(value) {
        var text = t(value);
        if (isTodo(text)) {
            return '<span class="todo-badge">TODO</span>' + esc(text.replace(TODO_PREFIX, '').replace(/^[:：\s]+/, ''));
        }
        return esc(text);
    }

    function categoryLabel(cat) {
        if (cat === 'all') return t(UI.filterAll);
        if (UI.categories[cat]) return t(UI.categories[cat]);
        return cat;
    }

    /* ---------- 静态文案切换 ---------- */
    function applyStaticI18n() {
        document.querySelectorAll('[data-i18n-zh]').forEach(function (el) {
            var text = el.getAttribute('data-i18n-' + currentLang);
            if (text !== null) el.textContent = text;
        });

        ['aria-label', 'title'].forEach(function (attr) {
            document.querySelectorAll('[data-i18n-' + attr + '-zh]').forEach(function (el) {
                var text = el.getAttribute('data-i18n-' + attr + '-' + currentLang);
                if (text !== null) el.setAttribute(attr, text);
            });
        });

        document.documentElement.setAttribute('lang', currentLang === 'zh' ? 'zh-CN' : 'en');
        document.title = t(UI.title);

        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', t(UI.description));

        document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
            var active = btn.getAttribute('data-set-lang') === currentLang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    /* ---------- Hero ---------- */
    function renderHero() {
        var role = document.getElementById('heroRole');
        var location = document.getElementById('heroLocation');
        var summary = document.getElementById('heroSummary');
        var greeting = document.getElementById('heroGreeting');
        var heroBg = document.getElementById('heroBackground');

        if (greeting) greeting.textContent = t(CONFIG.heroGreeting);
        if (role) role.innerHTML = textOrTodo(CONFIG.role);
        if (location) location.innerHTML = '<i class="fas fa-map-marker-alt mr-2" aria-hidden="true"></i>' + textOrTodo(CONFIG.location);
        if (summary) summary.innerHTML = textOrTodo(CONFIG.summary);

        if (heroBg && CONFIG.heroImage) {
            heroBg.style.backgroundImage = 'url(' + CONFIG.heroImage + ')';
        }

        // 打字机文案
        var strings = document.getElementById('typedStrings');
        if (strings && CONFIG.heroTyping) {
            strings.innerHTML = CONFIG.heroTyping.map(function (s) {
                return '<p>' + esc(t(s)) + '</p>';
            }).join('');
        }

        // 简历按钮：有链接才显示
        var cv = document.getElementById('downloadCV');
        if (cv) {
            if (CONFIG.cvUrl) {
                cv.href = CONFIG.cvUrl;
                cv.setAttribute('download', '');
                cv.hidden = false;
            } else {
                cv.hidden = true;
            }
        }

        // GitHub 按钮：有配置才显示
        var gh = document.getElementById('heroGithub');
        if (gh) {
            if (CONFIG.github) {
                gh.href = CONFIG.github;
                gh.hidden = false;
            } else {
                gh.hidden = true;
            }
        }

        var footerName = document.getElementById('footerName');
        if (footerName) footerName.textContent = CONFIG.name;
        var year = document.getElementById('currentYear');
        if (year) year.textContent = new Date().getFullYear();
    }

    // 重新初始化打字机（支持减少动态效果偏好）
    function initTyped() {
        var el = document.querySelector('.typed');
        var strings = document.getElementById('typedStrings');
        if (!el || !strings) return;

        if (window.utfTyped) {
            try { window.utfTyped.destroy(); } catch (e) { /* 忽略 */ }
            window.utfTyped = null;
        }

        if (typeof Typed === 'undefined') {
            var first = strings.querySelector('p');
            el.textContent = first ? first.textContent : CONFIG.name;
            return;
        }

        el.textContent = '';
        window.utfTyped = new Typed('.typed', {
            stringsElement: '.typed-strings',
            loop: true,
            typeSpeed: 85,
            backSpeed: 45,
            backDelay: 1700,
            showCursor: true,
            cursorChar: '|'
        });
    }

    /* ---------- 技能：左右按钮循环轮播 ---------- */
    var skillCarouselState = {
        index: 0,      // 真实卡片索引 [0, total - 1]
        trackPos: 0,   // 含前后克隆后的轨道位置
        visible: 3,    // 当前视口可见卡片数
        gap: 20,
        cardWidth: 310,
        animating: false,
        bound: false
    };

    function getSkillVisibleCount(viewportWidth) {
        if (viewportWidth >= 920) return Math.min(3, CONFIG.skills.length);
        if (viewportWidth >= 560) return Math.min(2, CONFIG.skills.length);
        return 1;
    }

    function buildSkillCard(group, isClone) {
        var tags = group.items.map(function (skill) {
            return '<span class="utf-skill-tag">' + textOrTodo(skill) + '</span>';
        }).join('');

        return '<div class="utf-skill-category"' + (isClone ? ' aria-hidden="true"' : '') + '>' +
                    '<h3 class="utf-skill-category-title">' + esc(t(group.category)) + '</h3>' +
                    '<div class="utf-skill-tags">' + tags + '</div>' +
                '</div>';
    }

    function updateSkillDots() {
        var dotsWrap = document.getElementById('skillsDots');
        if (!dotsWrap) return;
        var total = CONFIG.skills.length;
        var active = ((skillCarouselState.index % total) + total) % total;
        dotsWrap.querySelectorAll('.utf-skills-dot').forEach(function (dot, i) {
            var isAct = i === active;
            dot.classList.toggle('is-active', isAct);
            dot.setAttribute('aria-selected', isAct ? 'true' : 'false');
        });
    }

    function applySkillTransform(instant) {
        var track = document.getElementById('skillsTrack');
        if (!track) return;
        var step = skillCarouselState.cardWidth + skillCarouselState.gap;
        var x = -(skillCarouselState.trackPos * step);
        if (instant) {
            track.classList.add('is-instant');
            track.style.transform = 'translate3d(' + x + 'px, 0, 0)';
            void track.offsetWidth; // 强制回流，保证瞬间复位不带过渡
            track.classList.remove('is-instant');
        } else {
            track.style.transform = 'translate3d(' + x + 'px, 0, 0)';
        }
    }

    function layoutSkillsCarousel() {
        var viewport = document.getElementById('skillsViewport');
        var track = document.getElementById('skillsTrack');
        if (!viewport || !track || !CONFIG.skills.length) return;

        var total = CONFIG.skills.length;
        var vpWidth = Math.max(240, viewport.clientWidth - 4);
        var visible = getSkillVisibleCount(vpWidth);
        var gap = vpWidth < 560 ? 14 : 20;
        var cardWidth = Math.floor((vpWidth - gap * (visible - 1)) / visible);

        skillCarouselState.visible = visible;
        skillCarouselState.gap = gap;
        skillCarouselState.cardWidth = cardWidth;

        // 渲染三段：[克隆末尾 visible 张] + [原始卡片] + [克隆开头 visible 张]，支持任意方向无缝循环
        var headClones = [];
        for (var h = total - visible; h < total; h++) {
            var idxH = ((h % total) + total) % total;
            headClones.push(buildSkillCard(CONFIG.skills[idxH], true));
        }
        var originals = CONFIG.skills.map(function (g) { return buildSkillCard(g, false); });
        var tailClones = [];
        for (var j = 0; j < visible; j++) {
            tailClones.push(buildSkillCard(CONFIG.skills[j % total], true));
        }

        track.innerHTML = headClones.join('') + originals.join('') + tailClones.join('');
        track.querySelectorAll('.utf-skill-category').forEach(function (card) {
            card.style.width = cardWidth + 'px';
            card.style.marginRight = gap + 'px';
        });

        skillCarouselState.index = ((skillCarouselState.index % total) + total) % total;
        skillCarouselState.trackPos = visible + skillCarouselState.index;
        skillCarouselState.animating = false;
        applySkillTransform(true);
        updateSkillDots();
    }

    function moveSkillsCarousel(delta) {
        var total = CONFIG.skills.length;
        if (total <= 1 || skillCarouselState.animating) return;

        skillCarouselState.animating = true;
        skillCarouselState.trackPos += delta;
        skillCarouselState.index = ((skillCarouselState.index + delta) % total + total) % total;
        applySkillTransform(false);
        updateSkillDots();

        // 过渡完成后如越界到克隆区，则瞬间无缝拉回真实区对应位置
        clearTimeout(moveSkillsCarousel._fallback);
        moveSkillsCarousel._fallback = setTimeout(finalizeSkillLoop, 430);
    }

    function finalizeSkillLoop() {
        var total = CONFIG.skills.length;
        var visible = skillCarouselState.visible;
        clearTimeout(moveSkillsCarousel._fallback);

        if (skillCarouselState.trackPos >= visible + total) {
            skillCarouselState.trackPos -= total;
            applySkillTransform(true);
        } else if (skillCarouselState.trackPos < visible) {
            skillCarouselState.trackPos += total;
            applySkillTransform(true);
        }
        skillCarouselState.animating = false;
    }

    function jumpSkillsTo(targetIndex) {
        var total = CONFIG.skills.length;
        if (total <= 1 || skillCarouselState.animating) return;
        skillCarouselState.index = ((targetIndex % total) + total) % total;
        skillCarouselState.trackPos = skillCarouselState.visible + skillCarouselState.index;
        applySkillTransform(false);
        updateSkillDots();
    }

    function renderSkills() {
        var track = document.getElementById('skillsTrack');
        var dotsWrap = document.getElementById('skillsDots');
        if (!track || !CONFIG.skills.length) return;

        if (dotsWrap) {
            dotsWrap.innerHTML = CONFIG.skills.map(function (group, i) {
                var label = esc(t(group.category));
                return '<button type="button" class="utf-skills-dot" role="tab" ' +
                    'data-skill-dot="' + i + '" aria-label="' + label + '" title="' + label + '"></button>';
            }).join('');
        }

        layoutSkillsCarousel();
    }

    function initSkillsCarousel() {
        if (skillCarouselState.bound) return;
        skillCarouselState.bound = true;

        var prevBtn = document.getElementById('skillsPrev');
        var nextBtn = document.getElementById('skillsNext');
        var track = document.getElementById('skillsTrack');
        var dotsWrap = document.getElementById('skillsDots');
        var carousel = document.getElementById('skillsCarousel');

        if (prevBtn) {
            prevBtn.addEventListener('click', function () { moveSkillsCarousel(-1); });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function () { moveSkillsCarousel(1); });
        }
        if (track) {
            track.addEventListener('transitionend', function (e) {
                if (e.target === track && e.propertyName === 'transform') {
                    finalizeSkillLoop();
                }
            });
        }
        if (dotsWrap) {
            dotsWrap.addEventListener('click', function (e) {
                var dot = e.target.closest('[data-skill-dot]');
                if (!dot) return;
                jumpSkillsTo(parseInt(dot.getAttribute('data-skill-dot'), 10) || 0);
            });
        }
        if (carousel) {
            // 支持键盘左右方向键和移动端触摸滑动
            carousel.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowLeft') { e.preventDefault(); moveSkillsCarousel(-1); }
                if (e.key === 'ArrowRight') { e.preventDefault(); moveSkillsCarousel(1); }
            });
            var touchStartX = null;
            carousel.addEventListener('touchstart', function (e) {
                if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
            }, { passive: true });
            carousel.addEventListener('touchend', function (e) {
                if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
                var dx = e.changedTouches[0].clientX - touchStartX;
                touchStartX = null;
                if (Math.abs(dx) > 40) {
                    moveSkillsCarousel(dx < 0 ? 1 : -1);
                }
            }, { passive: true });
        }

        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(layoutSkillsCarousel, 120);
        }, { passive: true });
    }

    /* ---------- 时间轴 ---------- */
    function renderTimeline() {
        var $items = $('#timelineItems');
        if (!$items.length) return;
        $items.empty();

        CONFIG.timeline.forEach(function (item) {
            var isEdu = item.type === 'education';
            var desc = '';
            if (item.description && item.description.length) {
                desc = '<ul class="utf-timeline-desc">' +
                    item.description.map(function (d) {
                        return '<li>' + textOrTodo(d) + '</li>';
                    }).join('') +
                '</ul>';
            }

            var tags = '';
            if (item.tags && item.tags.length) {
                tags = '<div class="utf-timeline-tags">' +
                    item.tags.map(function (tag) {
                        return '<span class="utf-timeline-tag">' + textOrTodo(tag) + '</span>';
                    }).join('') +
                '</div>';
            }

            var location = item.location
                ? '<p class="utf-timeline-location"><i class="fas fa-map-marker-alt mr-2" aria-hidden="true"></i>' + textOrTodo(item.location) + '</p>'
                : '';

            $items.append(
                '<div class="utf-timeline-item ' + (isEdu ? 'is-education' : 'is-experience') + '">' +
                    '<div class="utf-timeline-marker" aria-hidden="true"><i class="fas ' + (isEdu ? 'fa-graduation-cap' : 'fa-briefcase') + '"></i></div>' +
                    '<div class="utf-timeline-card">' +
                        '<span class="utf-timeline-type">' + esc(t(isEdu ? UI.typeEducation : UI.typeExperience)) + '</span>' +
                        '<h3 class="utf-timeline-title">' + textOrTodo(item.title) + '</h3>' +
                        '<p class="utf-timeline-org">' + textOrTodo(item.organization) + '</p>' +
                        '<p class="utf-timeline-date"><i class="fas fa-calendar-alt mr-2" aria-hidden="true"></i>' + textOrTodo(item.date) + '</p>' +
                        location +
                        desc +
                        tags +
                    '</div>' +
                '</div>'
            );
        });
    }

    /* ---------- 项目分类筛选与卡片 ---------- */
    function renderProjectFilters() {
        var $filters = $('#projectFilters');
        if (!$filters.length) return;

        var cats = ['all'];
        CONFIG.projects.forEach(function (p) {
            var cat = p.category || 'other';
            if (cats.indexOf(cat) === -1) cats.push(cat);
        });

        if (cats.indexOf(currentCategory) === -1) {
            currentCategory = 'all';
        }

        $filters.empty();
        cats.forEach(function (cat) {
            var active = cat === currentCategory;
            var count = cat === 'all'
                ? CONFIG.projects.length
                : CONFIG.projects.filter(function (p) { return (p.category || 'other') === cat; }).length;
            $filters.append(
                '<button type="button" class="utf-filter-btn' + (active ? ' is-active' : '') + '" ' +
                'role="tab" aria-selected="' + (active ? 'true' : 'false') + '" ' +
                'data-filter-category="' + esc(cat) + '">' +
                    esc(categoryLabel(cat)) +
                    '<span class="utf-filter-count">' + count + '</span>' +
                '</button>'
            );
        });
    }

    function renderProjects() {
        renderProjectFilters();

        var $grid = $('#projectsGrid');
        if (!$grid.length) return;
        $grid.empty();

        var visibleProjects = currentCategory === 'all'
            ? CONFIG.projects
            : CONFIG.projects.filter(function (p) { return (p.category || 'other') === currentCategory; });

        visibleProjects.forEach(function (project) {
            var tech = '';
            if (project.tech && project.tech.length) {
                tech = '<div class="utf-project-tech">' +
                    project.tech.map(function (tag) {
                        return '<span class="utf-project-tech-tag">' + textOrTodo(tag) + '</span>';
                    }).join('') +
                '</div>';
            }

            var metaParts = [];
            if (project.category) {
                metaParts.push('<span class="utf-project-cat">' + esc(categoryLabel(project.category)) + '</span>');
            }
            if (project.updated) {
                metaParts.push('<span class="utf-project-updated"><i class="fas fa-clock mr-1" aria-hidden="true"></i>' + esc(t(UI.updated)) + ' ' + esc(project.updated) + '</span>');
            }
            var metaRow = metaParts.length ? '<div class="utf-project-meta">' + metaParts.join('') + '</div>' : '';

            var links = '';
            if (project.links && project.links.length) {
                var valid = project.links.filter(function (l) { return l.url; });
                if (valid.length) {
                    links = '<div class="utf-project-links">' +
                        valid.map(function (l) {
                            return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm rounded shadow-none">' +
                                esc(t(l.label)) + ' <i class="fas fa-external-link-alt ml-1" aria-hidden="true"></i></a>';
                        }).join('') +
                    '</div>';
                }
            }

            $grid.append(
                '<div class="col-md-6 utf-project-col" data-category="' + esc(project.category || 'other') + '">' +
                    '<div class="utf-project-card">' +
                        metaRow +
                        '<h3 class="utf-project-title">' + esc(t(project.title)) + '</h3>' +
                        '<p class="utf-project-desc">' + textOrTodo(project.description) + '</p>' +
                        tech +
                        links +
                    '</div>' +
                '</div>'
            );
        });

        // 全部视图下末尾补一张「更多项目」卡片，指向 GitHub 主页
        if (currentCategory === 'all' && CONFIG.github) {
            $grid.append(
                '<div class="col-md-6 utf-project-col">' +
                    '<a class="utf-project-card utf-project-card--more" href="' + esc(CONFIG.github) + '" target="_blank" rel="noopener noreferrer">' +
                        '<span class="utf-project-more-icon" aria-hidden="true"><i class="fab fa-github"></i></span>' +
                        '<h3 class="utf-project-title">' + esc(t(UI.moreTitle)) + '</h3>' +
                        '<p class="utf-project-desc">' + esc(t(UI.moreDesc)) + '</p>' +
                        '<span class="utf-project-more-link">' + esc(t(UI.moreLink)) + ' <i class="fas fa-external-link-alt ml-1" aria-hidden="true"></i></span>' +
                    '</a>' +
                '</div>'
            );
        }
    }

    function initProjectFilters() {
        $('#projectFilters').on('click', '[data-filter-category]', function () {
            var next = $(this).attr('data-filter-category') || 'all';
            if (next === currentCategory) return;
            currentCategory = next;
            renderProjects();
        });
    }

    /* ---------- 联系方式 ---------- */
    function renderContact() {
        var emailValue = document.getElementById('emailValue');
        var emailLink = document.getElementById('contactEmail');
        var copyBtn = document.getElementById('copyEmailBtn');
        var $social = $('#socialLinks');

        if (emailValue) emailValue.textContent = CONFIG.email;
        if (emailLink) emailLink.href = 'mailto:' + CONFIG.email;
        if (copyBtn) {
            copyBtn.setAttribute('aria-label', t(UI.copyLabel));
            copyBtn.setAttribute('title', t(UI.copyLabel));
        }

        if ($social.length) {
            $social.empty();
            CONFIG.social.forEach(function (s) {
                $social.append(
                    '<a class="utf-social-icons utf-social-icons-' + esc(s.name.toLowerCase()) + '" ' +
                    'href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" ' +
                    'aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '">' +
                        '<i class="' + esc(s.icon) + '" aria-hidden="true"></i>' +
                    '</a>'
                );
            });
        }
    }

    /* ---------- 复制邮箱 ---------- */
    function initCopyEmail() {
        var btn = document.getElementById('copyEmailBtn');
        if (!btn) return;

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            var done = function () {
                btn.classList.add('is-copied');
                var icon = btn.querySelector('i');
                if (icon) icon.className = 'fas fa-check';
                clearTimeout(btn._resetTimer);
                btn._resetTimer = setTimeout(function () {
                    btn.classList.remove('is-copied');
                    if (icon) icon.className = 'fas fa-copy';
                }, 1800);
                showToast(t(UI.copied) + CONFIG.email);
            };
            var fail = function () { showToast(t(UI.copyFailed)); };

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(CONFIG.email).then(done, fail);
            } else {
                var ta = document.createElement('textarea');
                ta.value = CONFIG.email;
                ta.setAttribute('readonly', '');
                ta.style.position = 'absolute';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy') ? done() : fail();
                } catch (err) {
                    fail();
                }
                document.body.removeChild(ta);
            }
        });
    }

    function showToast(message) {
        var toast = document.getElementById('toast');
        var msg = document.getElementById('toastMessage');
        if (!toast || !msg) return;

        msg.textContent = message;
        toast.classList.add('show');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(function () {
            toast.classList.remove('show');
        }, 2600);
    }

    /* ---------- 语言切换 ---------- */
    function renderAll() {
        applyStaticI18n();
        renderHero();
        renderSkills();
        renderTimeline();
        renderProjects();
        renderContact();
        initTyped();
    }

    function setLang(lang) {
        lang = normalizeLang(lang) || DEFAULT_LANG;
        if (lang === currentLang) return;
        currentLang = lang;

        try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* 忽略 */ }

        try {
            var url = new URL(window.location.href);
            url.searchParams.set('lang', lang);
            window.history.replaceState({}, '', url.toString());
        } catch (e) { /* 旧浏览器忽略 */ }

        renderAll();
    }

    function initLangSwitch() {
        document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setLang(btn.getAttribute('data-set-lang'));
            });
        });
    }

    /* ---------- 导航高亮（基于滚动位置计算，兼容滚到底部时的最后区块） ---------- */
    function initNavHighlight() {
        var links = Array.prototype.slice.call(document.querySelectorAll('.navbar-nav .nav-link'));
        var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
        if (!links.length || !sections.length) return;

        function setActive(id) {
            links.forEach(function (link) {
                var active = link.getAttribute('href') === '#' + id;
                link.classList.toggle('active', active);
                if (active) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        var ticking = false;
        function updateActiveSection() {
            ticking = false;
            var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
            var docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
            var winHeight = window.innerHeight || document.documentElement.clientHeight;

            if (scrollY + winHeight >= docHeight - 24) {
                setActive(sections[sections.length - 1].id);
                return;
            }

            var probe = scrollY + Math.min(180, winHeight * 0.28);
            var activeId = sections[0].id;
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].offsetTop <= probe) {
                    activeId = sections[i].id;
                }
            }
            setActive(activeId);
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateActiveSection);
            }
        }, { passive: true });
        window.addEventListener('resize', updateActiveSection, { passive: true });
        updateActiveSection();
    }

    /* ---------- 启动 ---------- */
    $(function () {
        currentLang = detectLang();
        renderAll();
        initSkillsCarousel();
        initCopyEmail();
        initLangSwitch();
        initProjectFilters();
        initNavHighlight();
    });

    window.utfSetLang = setLang;

})(jQuery);
