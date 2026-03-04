/**
 * NovaSaaS — fin.ai-style Landing Page
 * script.js — All interactivity
 */

/* =============================================
   ANNOUNCEMENT BAR CLOSE
   ============================================= */
const announcementBar = document.getElementById('announcement-bar');
const closeBtn = document.getElementById('close-announcement');

if (closeBtn && announcementBar) {
    closeBtn.addEventListener('click', () => {
        announcementBar.style.maxHeight = announcementBar.offsetHeight + 'px';
        announcementBar.style.transition = 'max-height 0.35s ease, opacity 0.35s ease, padding 0.35s ease';
        requestAnimationFrame(() => {
            announcementBar.style.maxHeight = '0';
            announcementBar.style.opacity = '0';
            announcementBar.style.padding = '0';
            announcementBar.style.overflow = 'hidden';
        });
    });
}

/* =============================================
   MOBILE MENU
   ============================================= */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileCloseBtn = document.getElementById('mobile-close-btn');

function openMobileMenu() {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);

// Allow closeMobileMenu to be called from onclick attrs in HTML
window.closeMobileMenu = closeMobileMenu;

/* =============================================
   HERO CHAT PILL — typing demo animation
   ============================================= */
const chatInput = document.getElementById('chat-demo-input');
const demoPrompts = [
    'Can NovaSaaS integrate with my helpdesk?',
    'How long does setup take?',
    'What\'s the average resolution rate?',
    'Does it work with Zendesk?',
    'Can I customise the AI\'s tone and voice?',
];
let promptIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimer;

function typeDemo() {
    if (!chatInput) return;
    const current = demoPrompts[promptIndex];

    if (!isDeleting) {
        chatInput.placeholder = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
            isDeleting = true;
            typingTimer = setTimeout(typeDemo, 2400);
            return;
        }
    } else {
        chatInput.placeholder = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            promptIndex = (promptIndex + 1) % demoPrompts.length;
            typingTimer = setTimeout(typeDemo, 300);
            return;
        }
    }
    typingTimer = setTimeout(typeDemo, isDeleting ? 30 : 60);
}

// Start typing after a short delay
setTimeout(typeDemo, 1200);

/* =============================================
   SCROLL REVEAL — IntersectionObserver
   ============================================= */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =============================================
   PERFORMANCE BARS — animated on scroll
   ============================================= */
const perfBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.perf-bar');
            bars.forEach(bar => {
                const target = bar.dataset.width;
                bar.style.width = target + '%';
            });
            perfBarObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const perfSection = document.getElementById('performance');
if (perfSection) perfBarObserver.observe(perfSection);

/* =============================================
   SIDEBAR — active state on scroll
   ============================================= */
const sectionIds = ['capabilities', 'performance', 'integrations', 'technology', 'team', 'pricing'];
const sidebarItems = document.querySelectorAll('.sidebar-item');

const sidebarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            const idx = sectionIds.indexOf(id);
            if (idx === -1) return;

            sidebarItems.forEach(item => item.classList.remove('active'));
            const activeItem = document.getElementById('sidebar-0' + (idx + 1));
            if (activeItem) activeItem.classList.add('active');
        }
    });
}, {
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
});

sectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) sidebarObserver.observe(el);
});

// Sidebar click scrolling
sidebarItems.forEach(item => {
    item.addEventListener('click', () => {
        const targetId = item.dataset.section;
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* =============================================
   SMOOTH NUMBER COUNTER — stats section
   ============================================= */
function animateCounter(el, target, suffix, duration = 1500) {
    const start = performance.now();
    const isFloat = target % 1 !== 0;

    function update(timestamp) {
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = isFloat
            ? (eased * target).toFixed(1)
            : Math.floor(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

const statsSection = document.querySelector('.stats-section');
let statsAnimated = false;

if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
            statsAnimated = true;
            const statNumbers = statsSection.querySelectorAll('.stat-number');
            const configs = [
                { value: 94, suffix: '%' },
                { value: 50, suffix: 'k+' },
                { value: 38, suffix: 's' },
                { value: 99, suffix: '%' },
            ];
            statNumbers.forEach((el, i) => {
                if (configs[i]) {
                    animateCounter(el, configs[i].value, configs[i].suffix);
                }
            });
        }
    }, { threshold: 0.4 });
    statsObserver.observe(statsSection);
}

/* =============================================
   CTA EMAIL FORM
   ============================================= */
const ctaForm = document.querySelector('.cta-form');
if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => e.preventDefault());

    const ctaBtn = ctaForm.querySelector('.cta-form-btn');
    const ctaInput = ctaForm.querySelector('.cta-form-input');

    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            const email = ctaInput ? ctaInput.value.trim() : '';
            if (!email || !email.includes('@')) {
                ctaInput.style.borderLeft = '3px solid #ef4444';
                ctaInput.focus();
                return;
            }
            ctaInput.style.borderLeft = '';
            ctaBtn.textContent = '✓ You\'re on the list!';
            ctaBtn.style.background = '#16a34a';
            ctaInput.value = '';
            setTimeout(() => {
                ctaBtn.textContent = 'Start free trial';
                ctaBtn.style.background = '';
            }, 3000);
        });
    }
}

/* =============================================
   NAVBAR BACKGROUND + SCROLL PROGRESS BAR
   ============================================= */
const navbar = document.getElementById('navbar');
const scrollBar = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
    // Navbar glass
    if (navbar) {
        if (window.scrollY > 80) {
            navbar.style.background = 'rgba(0, 12, 25, 0.97)';
            navbar.style.borderBottomColor = 'rgba(255,255,255,0.1)';
        } else {
            navbar.style.background = 'rgba(0, 12, 25, 0.85)';
            navbar.style.borderBottomColor = 'rgba(255,255,255,0.08)';
        }
    }
    // Scroll progress bar
    if (scrollBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
        scrollBar.style.width = pct + '%';
    }
}, { passive: true });

// Initialize section-heading data-text (for future use, no glitch)
document.querySelectorAll('.section-heading').forEach(el => {
    el.setAttribute('data-text', el.textContent.trim());
});

/* =============================================
   KEYBOARD ACCESSIBILITY — close mobile menu on Escape
   ============================================= */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMobileMenu();
    }
});

/* =============================================
   CUSTOM CURSOR
   ============================================= */
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

let mouseX = -200, mouseY = -200;
let ringX = -200, ringY = -200;
let trailThrottle = 0;

// Show cursor on first move
let cursorVisible = false;

// Snap dot to exact position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    }

    // Reveal cursor on first move
    if (!cursorVisible) {
        cursorVisible = true;
        if (cursorDot) cursorDot.style.opacity = '1';
        if (cursorRing) cursorRing.style.opacity = '1';
    }

    // Throttle trail to every 50ms
    const now = Date.now();
    if (now - trailThrottle > 50) {
        trailThrottle = now;
        spawnTrail(mouseX, mouseY);
    }
}, { passive: true });

// Lag ring behind for elastic feel
function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    if (cursorRing) {
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
    }
    requestAnimationFrame(animateRing);
}
animateRing();

// Trail spark
function spawnTrail(x, y) {
    const dot = document.createElement('div');
    dot.className = 'cursor-trail';
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
    dot.style.width = (Math.random() * 3 + 2) + 'px';
    dot.style.height = dot.style.width;
    dot.style.opacity = (Math.random() * 0.4 + 0.2).toString();
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 620);
}

// Hover state — enlarge ring on interactive elements
const hoverTargets = 'a, button, .sidebar-item, .tcard, .stat-card, .logo-item, input';
document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// Click flash
document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));

// Hide when leaving window, restore when re-entering
document.addEventListener('mouseleave', () => {
    if (cursorDot) cursorDot.style.opacity = '0';
    if (cursorRing) cursorRing.style.opacity = '0';
});
document.addEventListener('mouseenter', (e) => {
    // Only restore if we've already seen a mousemove (cursor was initialised)
    if (cursorVisible) {
        if (cursorDot) cursorDot.style.opacity = '1';
        if (cursorRing) cursorRing.style.opacity = '1';
    }
});

/* =============================================
   MAGNETIC BUTTON GLOW
   ============================================= */
document.querySelectorAll('.btn-hero-primary, .btn-hero-outline, .btn-primary, .btn-dark, .btn-cream-outline').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width) * 100;
        const my = ((e.clientY - rect.top) / rect.height) * 100;
        btn.style.setProperty('--mx', mx + '%');
        btn.style.setProperty('--my', my + '%');
    });
});

/* =============================================
   SECTION HEADING — gentle shimmer on hover (replaces glitch)
   ============================================= */
document.querySelectorAll('.section-heading').forEach(el => {
    el.setAttribute('data-text', el.textContent);
    // No glitch effect — clean shimmer handled via CSS
});



/* =============================================
   3D TILT — testimonial & stat cards
   ============================================= */
document.querySelectorAll('.tcard, .stat-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const tiltX = dy * -6;   // degrees
        const tiltY = dx * 6;
        card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

/* =============================================
   TEXT SCRAMBLE — stats eyebrow on scroll
   ============================================= */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$';
function scramble(el, finalText, duration = 800) {
    let frame = 0;
    const totalFrames = Math.round(duration / 16);
    const interval = setInterval(() => {
        el.textContent = finalText
            .split('')
            .map((ch, i) => {
                if (ch === ' ') return ' ';
                const progress = frame / totalFrames;
                // Reveal left-to-right
                if (i < Math.floor(progress * finalText.length)) return ch;
                return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join('');
        frame++;
        if (frame >= totalFrames) {
            el.textContent = finalText;
            clearInterval(interval);
        }
    }, 16);
}

const statsEyebrow = document.querySelector('.stats-eyebrow');
if (statsEyebrow) {
    const eyebrowText = statsEyebrow.textContent.trim();
    const eyebrowObs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            scramble(statsEyebrow, eyebrowText);
            eyebrowObs.disconnect();
        }
    }, { threshold: 0.8 });
    eyebrowObs.observe(statsEyebrow);
}

/* =============================================
   MEGA MENU — open/close on hover & click
   ============================================= */
(function () {
    const navGroups = document.querySelectorAll('.nav-group');
    const navbar = document.getElementById('navbar');

    // Create shared backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'mega-backdrop';
    document.body.appendChild(backdrop);

    let openGroup = null;
    let closeTimer = null;

    function getMenuTop() {
        // Account for announcement bar if still visible
        const bar = document.getElementById('announcement-bar');
        const barH = (bar && bar.offsetHeight > 0) ? bar.offsetHeight : 0;
        return (64 + barH) + 'px';
    }

    function openMega(group) {
        if (openGroup === group) return;
        closeMega(false);
        clearTimeout(closeTimer);

        openGroup = group;
        const menu = group.querySelector('.mega-menu');
        const btn = group.querySelector('.nav-item');

        if (menu) {
            menu.style.top = getMenuTop();
            menu.classList.add('mega-visible');
        }
        group.classList.add('mega-open');
        btn && btn.setAttribute('aria-expanded', 'true');
        backdrop.classList.add('active');
    }

    function closeMega(immediate = true) {
        if (!openGroup) return;
        const group = openGroup;
        const menu = group.querySelector('.mega-menu');
        const btn = group.querySelector('.nav-item');

        openGroup = null;
        if (menu) menu.classList.remove('mega-visible');
        group.classList.remove('mega-open');
        btn && btn.setAttribute('aria-expanded', 'false');
        backdrop.classList.remove('active');
    }

    navGroups.forEach(group => {
        const btn = group.querySelector('.nav-item.has-dropdown');
        const menu = group.querySelector('.mega-menu');

        if (!btn || !menu) return;

        // Toggle on click
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (group.classList.contains('mega-open')) {
                closeMega();
            } else {
                openMega(group);
            }
        });

        // Hover open with slight delay
        group.addEventListener('mouseenter', () => {
            clearTimeout(closeTimer);
            openMega(group);
        });

        group.addEventListener('mouseleave', () => {
            closeTimer = setTimeout(() => closeMega(), 120);
        });

        menu.addEventListener('mouseenter', () => {
            clearTimeout(closeTimer);
        });

        menu.addEventListener('mouseleave', () => {
            closeTimer = setTimeout(() => closeMega(), 120);
        });
    });

    // Close on backdrop click
    backdrop.addEventListener('click', () => closeMega());

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMega();
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (openGroup && !openGroup.contains(e.target)) {
            closeMega();
        }
    });

    // Update top on scroll (announcement bar may disappear)
    window.addEventListener('scroll', () => {
        if (openGroup) {
            const menu = openGroup.querySelector('.mega-menu');
            if (menu) menu.style.top = getMenuTop();
        }
    }, { passive: true });
})();


/* =============================================
   THEME SWITCHER
   ============================================= */
(function () {
    const THEMES = {
        default:  { name: 'Deep Space',  label: 'Deep Space' },
        emerald:  { name: 'Emerald Night', label: 'Emerald' },
        arctic:   { name: 'Arctic Frost', label: 'Arctic' },
        dusk:     { name: 'Crimson Dusk', label: 'Crimson' },
        amber:    { name: 'Amber Noir',   label: 'Amber' },
        ivory:    { name: 'Ivory Editorial', label: 'Ivory' },
    };

    const html = document.documentElement;
    const body = document.body;
    const toggleBtn = document.getElementById('theme-toggle-btn');
    const panel = document.getElementById('theme-panel');
    const closeBtn = document.getElementById('theme-panel-close');
    const themeLabel = document.getElementById('theme-label');
    const swatches = document.querySelectorAll('.theme-swatch');

    let isOpen = false;

    // Load saved theme
    const saved = localStorage.getItem('novasaas-theme') || 'default';
    applyTheme(saved, false);

    function applyTheme(id, animate = true) {
        if (animate) {
            body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        }

        // Set data-theme on html element
        if (id === 'default') {
            html.removeAttribute('data-theme');
        } else {
            html.setAttribute('data-theme', id);
        }

        // Update active swatch
        swatches.forEach(s => {
            s.classList.toggle('active', s.dataset.theme === id);
        });

        // Update label
        if (themeLabel) {
            themeLabel.textContent = THEMES[id]?.name || id;
        }

        // Update cursor trail color (JS-spawned elements)
        const accentMap = {
            default: '#ff4d00',
            emerald: '#00c97a',
            arctic:  '#0077ff',
            dusk:    '#e63059',
            amber:   '#f5a623',
            ivory:   '#111111',
        };
        window.__themeAccent = accentMap[id] || '#ff4d00';

        localStorage.setItem('novasaas-theme', id);
    }

    function openPanel() {
        isOpen = true;
        panel.classList.add('panel-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closePanel() {
        isOpen = false;
        panel.classList.remove('panel-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        isOpen ? closePanel() : openPanel();
    });

    closeBtn?.addEventListener('click', closePanel);

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            applyTheme(swatch.dataset.theme);
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        const switcher = document.getElementById('theme-switcher');
        if (isOpen && switcher && !switcher.contains(e.target)) {
            closePanel();
        }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen) closePanel();
    });

    // Patch spawnTrail to use theme accent
    const origSpawnTrail = window.spawnTrail;
    // Override cursor trail color dynamically
    const trailObserver = new MutationObserver(() => {
        document.querySelectorAll('.cursor-trail').forEach(el => {
            if (window.__themeAccent) el.style.background = window.__themeAccent;
        });
    });
    trailObserver.observe(document.body, { childList: true });
})();


/* =============================================
   AURORA CANVAS — animated background orbs
   ============================================= */
(function () {
    const canvas = document.getElementById('aurora-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H, orbs = [], raf;

    // Theme accent colours for aurora
    const THEME_COLOURS = {
        default: [
            { r: 100, g: 40,  b: 220 },
            { r: 220, g: 60,  b: 20  },
            { r: 30,  g: 80,  b: 200 },
        ],
        emerald: [
            { r: 0,   g: 180, b: 90  },
            { r: 0,   g: 100, b: 50  },
            { r: 20,  g: 200, b: 120 },
        ],
        arctic: [
            { r: 0,   g: 119, b: 255 },
            { r: 0,   g: 180, b: 255 },
            { r: 80,  g: 140, b: 255 },
        ],
        dusk: [
            { r: 220, g: 30,  b: 70  },
            { r: 150, g: 10,  b: 50  },
            { r: 200, g: 60,  b: 100 },
        ],
        amber: [
            { r: 200, g: 120, b: 0   },
            { r: 160, g: 80,  b: 0   },
            { r: 230, g: 150, b: 20  },
        ],
        ivory: [
            { r: 100, g: 90,  b: 60  },
            { r: 70,  g: 65,  b: 45  },
            { r: 120, g: 110, b: 80  },
        ],
    };

    function getTheme() {
        return document.documentElement.getAttribute('data-theme') || 'default';
    }

    function getColours() {
        return THEME_COLOURS[getTheme()] || THEME_COLOURS.default;
    }

    function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
        initOrbs();
    }

    function initOrbs() {
        const cols = getColours();
        orbs = cols.map((c, i) => ({
            x: W * (0.2 + i * 0.3),
            y: H * (0.3 + (i % 2) * 0.2),
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.25,
            r: Math.min(W, H) * (0.35 + i * 0.1),
            col: c,
            phase: i * Math.PI * 0.66,
        }));
    }

    function draw(t) {
        ctx.clearRect(0, 0, W, H);
        const cols = getColours();

        orbs.forEach((o, i) => {
            // Update colour to match current theme smoothly
            o.col = cols[i] || o.col;

            // Gentle drift
            o.x += o.vx;
            o.y += o.vy;
            // Bounce softly
            if (o.x < -o.r * 0.5) o.vx =  Math.abs(o.vx);
            if (o.x >  W + o.r * 0.5) o.vx = -Math.abs(o.vx);
            if (o.y < -o.r * 0.5) o.vy =  Math.abs(o.vy);
            if (o.y >  H + o.r * 0.5) o.vy = -Math.abs(o.vy);

            // Breathe scale
            const breathe = 1 + 0.12 * Math.sin(t * 0.0006 + o.phase);
            const rad = o.r * breathe;

            const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, rad);
            const { r, g, b } = o.col;
            grad.addColorStop(0,   `rgba(${r},${g},${b},0.30)`);
            grad.addColorStop(0.5, `rgba(${r},${g},${b},0.12)`);
            grad.addColorStop(1,   `rgba(${r},${g},${b},0)`);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(o.x, o.y, rad, rad * 0.65, t * 0.0001 + o.phase, 0, Math.PI * 2);
            ctx.fill();
        });

        raf = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    raf = requestAnimationFrame(draw);
})();

/* =============================================
   FLOATING PARTICLES
   ============================================= */
(function () {
    const PARTICLE_COUNT = 22;

    function getAccent() {
        const theme = document.documentElement.getAttribute('data-theme') || 'default';
        const map = {
            default: ['255,77,0',   '168,85,247',  '59,130,246'],
            emerald: ['0,201,122',  '0,255,160',   '0,150,80'],
            arctic:  ['0,119,255',  '0,200,255',   '99,155,255'],
            dusk:    ['230,48,89',  '255,107,138', '200,30,70'],
            amber:   ['245,166,35', '255,200,80',  '200,120,0'],
            ivory:   ['80,70,50',   '100,90,60',   '120,110,80'],
        };
        return map[theme] || map.default;
    }

    function spawnParticle() {
        const el = document.createElement('div');
        el.className = 'particle';
        const size = Math.random() * 3 + 1;
        const colours = getAccent();
        const col = colours[Math.floor(Math.random() * colours.length)];
        const startX = Math.random() * 100;
        const drift = (Math.random() - 0.5) * 120;
        const duration = Math.random() * 14 + 10;
        const delay = Math.random() * 8;

        el.style.cssText = `
            left: ${startX}vw;
            bottom: -10px;
            width: ${size}px;
            height: ${size}px;
            background: rgba(${col}, 0.7);
            box-shadow: 0 0 ${size * 3}px rgba(${col}, 0.4);
            --drift: ${drift}px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;

        document.body.appendChild(el);
        setTimeout(() => el.remove(), (duration + delay) * 1000);
    }

    // Spawn particles continuously
    for (let i = 0; i < PARTICLE_COUNT; i++) spawnParticle();
    setInterval(spawnParticle, 1200);

    // Re-colour on theme change
    const themeObserver = new MutationObserver(() => {
        // New particles will pick up new colours automatically
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();

/* =============================================
   HERO SPOTLIGHT — follows mouse
   ============================================= */
(function () {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    // Insert spotlight layer
    const spotlight = document.createElement('div');
    spotlight.className = 'hero-spotlight';
    hero.appendChild(spotlight);

    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(2);
        const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(2);
        spotlight.style.setProperty('--mx', x + '%');
        spotlight.style.setProperty('--my', y + '%');
    });
})();

/* =============================================
   HERO TITLE — entrance animation (CSS-driven, no DOM splitting)
   ============================================= */
(function () {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    // Just trigger the CSS animation via class — no DOM manipulation
    heroTitle.classList.add('hero-title-animate');
})();

/* =============================================
   ANIMATED SECTION DIVIDERS
   ============================================= */
(function () {
    document.querySelectorAll('.section-divider').forEach(el => {
        el.classList.add('section-divider-glow');
    });
})();

/* =============================================
   STAT NUMBER — pop class on count
   ============================================= */
(function () {
    const origAnimate = window.animateCounter;
    // Re-add pop on first tick
    document.querySelectorAll('.stat-number').forEach(el => {
        const obs = new MutationObserver(() => {
            el.classList.remove('counting');
            void el.offsetWidth;
            el.classList.add('counting');
        });
        obs.observe(el, { childList: true, characterData: true, subtree: true });
    });
})();

