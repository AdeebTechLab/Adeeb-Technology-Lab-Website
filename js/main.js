/* =============================================
   ADEEB TECHNOLOGY LAB - MAIN JAVASCRIPT
   Home Page: Theme Toggle, Animations, Interactivity
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ========== THEME TOGGLE ==========
    // Dark is the default; the choice is saved as 'adeeb-theme'.
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const html = document.documentElement;

    let savedTheme = 'dark';
    try {
        if (localStorage.getItem('adeeb-theme') === 'light') savedTheme = 'light';
    } catch (e) { /* storage blocked: keep the default */ }
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        try { localStorage.setItem('adeeb-theme', next); } catch (e) { /* not saved */ }
    });

    function applyTheme(theme) {
        const next = theme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', theme);
        themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
        themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
        themeToggle.title = `Switch to ${next} theme`;
        if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#222d38' : '#f4f6f8');
    }

    // ========== NAVBAR SCROLL + PROGRESS BAR ==========
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const progressBar = document.querySelector('.scroll-progress span');

    function updateProgress() {
        if (!progressBar) return;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
    }

    function onScroll() {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 8);
        backToTop.classList.toggle('visible', scrollY > 500);
        updateProgress();
        updateActiveNavLink();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateProgress);

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== MOBILE MENU ==========
    // Below 1100px the links open as a panel under the header.
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    function setMenu(open) {
        hamburger.classList.toggle('active', open);
        navLinks.classList.toggle('active', open);
        navbar.classList.toggle('menu-open', open);
        hamburger.setAttribute('aria-expanded', String(open));
        hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    hamburger.addEventListener('click', () => {
        setMenu(!navLinks.classList.contains('active'));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            setMenu(false);
            hamburger.focus();
        }
    });

    // Close the menu if the window grows to desktop width
    window.matchMedia('(min-width: 1100px)').addEventListener('change', e => {
        if (e.matches) setMenu(false);
    });

    // ========== TYPED WORDS (hero) ==========
    // Types and deletes each word in data-words (separated by |).
    document.querySelectorAll('.typed[data-words]').forEach(el => {
        const words = el.dataset.words.split('|').map(w => w.trim()).filter(Boolean);
        if (!words.length) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            el.textContent = words.join(', ');
            return;
        }

        const srText = document.createElement('span');
        srText.className = 'sr-only';
        srText.textContent = words.join(', ');
        const shown = document.createElement('span');
        shown.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        const caret = document.createElement('span');
        caret.className = 'type-caret';
        shown.append(text, caret);
        el.replaceChildren(srText, shown);

        let index = 0;
        let length = 0;
        let deleting = false;

        const step = () => {
            const word = words[index];
            length += deleting ? -1 : 1;
            text.textContent = word.slice(0, length);

            if (!deleting && length === word.length) {
                deleting = true;
                setTimeout(step, 1600);
            } else if (deleting && length === 0) {
                deleting = false;
                index = (index + 1) % words.length;
                setTimeout(step, 250);
            } else {
                setTimeout(step, deleting ? 40 : 85);
            }
        };
        step();
    });

    // ========== ACTIVE NAV LINK ==========
    // Sections without their own menu item highlight the closest related one.
    const NAV_ALIASES = {
        'downloads': 'mobile-apps',      // Apps
        'free-services': 'mobile-apps',  // Apps (public store profiles)
        'portfolios': 'projects-made',   // Projects (portfolio websites)
        'logo': 'profile'                // About (company history)
    };

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                const navId = NAV_ALIASES[id] || id;
                const activeLink = document.querySelector(`.nav-link[href="#${navId}"]`);
                if (!activeLink) return;
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                activeLink.classList.add('active');
            }
        });
    }

    // ========== CONTACT FORM ==========
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Validation rules: returns an error message, or '' when the value is valid
        const NAME_RE = /^[\p{L}][\p{L} .'-]*$/u;
        const PK_MOBILE_RE = /^(?:\+?92|0)3\d{9}$/;   // 03XXXXXXXXX, +923XXXXXXXXX, 923XXXXXXXXX
        const INTL_RE = /^\+\d{8,15}$/;                // other countries, e.g. +971501234567
        const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        const validators = {
            name: (v) => {
                if (!v) return 'Please enter your full name.';
                if (v.length < 3) return 'Name must be at least 3 characters.';
                if (!NAME_RE.test(v)) return 'Name can only contain letters and spaces.';
                return '';
            },
            phone: (v) => {
                const digits = v.replace(/[\s()-]/g, '');
                if (!v) return 'Please enter your phone number.';
                if (!PK_MOBILE_RE.test(digits) && !INTL_RE.test(digits)) {
                    return 'Enter a valid number, e.g. 0300 1234567 or +92 300 1234567.';
                }
                return '';
            },
            email: (v) => {
                if (!v) return 'Please enter your email address.';
                if (!EMAIL_RE.test(v)) return 'Enter a valid email, e.g. name@example.com.';
                return '';
            }
        };

        const showError = (field, msg) => {
            const input = contactForm.querySelector('#' + field);
            const out = contactForm.querySelector('#' + field + '-error');
            if (!input || !out) return;
            out.textContent = msg;
            input.classList.toggle('invalid', !!msg);
            input.setAttribute('aria-invalid', msg ? 'true' : 'false');
        };

        const validateField = (field) => {
            const input = contactForm.querySelector('#' + field);
            const msg = validators[field](input.value.trim());
            showError(field, msg);
            return !msg;
        };

        Object.keys(validators).forEach(field => {
            const input = contactForm.querySelector('#' + field);
            if (!input) return;
            input.addEventListener('blur', () => { if (input.value.trim()) validateField(field); });
            input.addEventListener('input', () => { if (input.classList.contains('invalid')) validateField(field); });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const invalid = Object.keys(validators).filter(field => !validateField(field));
            if (invalid.length) {
                contactForm.querySelector('#' + invalid[0]).focus();
                return;
            }

            const fullName = contactForm.querySelector('#name')?.value.trim() || '';
            const phone = contactForm.querySelector('#phone')?.value.trim() || '';
            const email = contactForm.querySelector('#email')?.value.trim() || '';
            const message = contactForm.querySelector('#message')?.value.trim() || '';

            const whatsappText = [
                '*New Message from Website*',
                '',
                `*Name:* ${fullName}`,
                `*Phone:* ${phone}`,
                `*Email:* ${email}`,
                `*Message:* ${message || 'N/A'}`
            ].join('\n');


            // 03092333121 in international format for wa.me
            const whatsappNumber = '923092333121';
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // ========== TESTIMONIALS ARROWS ==========
    const testimonialsMarquee = document.querySelector('.testimonials-marquee');
    const testimonialPrev = document.getElementById('testimonialPrev');
    const testimonialNext = document.getElementById('testimonialNext');

    if (testimonialsMarquee && testimonialPrev && testimonialNext) {
        let autoScrollTimer = null;

        const scrollStep = () => {
            const card = testimonialsMarquee.querySelector('.testimonial-card');
            if (!card) return 360;
            const cardWidth = card.getBoundingClientRect().width;
            const styles = window.getComputedStyle(testimonialsMarquee.querySelector('.testimonials-track'));
            const gap = parseFloat(styles.columnGap || styles.gap || '24');
            return cardWidth + gap;
        };

        const moveBy = (distance) => {
            const maxScroll = testimonialsMarquee.scrollWidth - testimonialsMarquee.clientWidth;
            const nextPos = testimonialsMarquee.scrollLeft + distance;

            if (distance > 0 && nextPos >= maxScroll - 2) {
                testimonialsMarquee.scrollTo({ left: 0, behavior: 'smooth' });
                return;
            }

            if (distance < 0 && testimonialsMarquee.scrollLeft <= 2) {
                testimonialsMarquee.scrollTo({ left: maxScroll, behavior: 'smooth' });
                return;
            }

            testimonialsMarquee.scrollBy({ left: distance, behavior: 'smooth' });
        };

        const startAutoScroll = () => {
            if (autoScrollTimer) return;
            autoScrollTimer = setInterval(() => {
                moveBy(scrollStep());
            }, 2800);
        };

        const stopAutoScroll = () => {
            if (!autoScrollTimer) return;
            clearInterval(autoScrollTimer);
            autoScrollTimer = null;
        };

        testimonialPrev.addEventListener('click', () => {
            moveBy(-scrollStep());
        });

        testimonialNext.addEventListener('click', () => {
            moveBy(scrollStep());
        });

        testimonialsMarquee.addEventListener('mouseenter', stopAutoScroll);
        testimonialsMarquee.addEventListener('mouseleave', startAutoScroll);
        startAutoScroll();
    }

    // ========== MOBILE APPS SCROLL (CSS ANIMATED) ==========
    // Auto-scrolling is now handled via CSS animation in style.css
    // This section disabled to prevent conflicts with CSS animation

    // ========== PROJECTS MARQUEE (CSS ANIMATED) ==========
    // Duplicate every project card once so the CSS loop (proj-marquee) is seamless
    const projTrack = document.querySelector('.proj-scroll-container');
    if (projTrack) {
        Array.from(projTrack.children).forEach((card) => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.querySelectorAll('a').forEach((link) => link.setAttribute('tabindex', '-1'));
            projTrack.appendChild(clone);
        });
    }

    // ========== COURSE VIDEO PLAYER ==========
    const videoCards = document.querySelectorAll('.course-video-card');
    const videoModal = document.getElementById('courseVideoModal');
    const videoFrame = document.getElementById('courseVideoFrame');
    const videoTitle = document.getElementById('courseVideoTitle');
    const videoClose = document.getElementById('courseVideoClose');
    const videoBackdrop = document.getElementById('courseVideoBackdrop');

    if (videoCards.length && videoModal && videoFrame && videoClose && videoBackdrop) {
        const buildSearchEmbedUrl = (query) =>
            `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(query)}&autoplay=1&rel=0`;

        const openVideo = (card) => {
            const heading = card.querySelector('h3')?.textContent?.trim() || 'Course Video Player';
            const query = card.dataset.videoQuery || heading;
            videoTitle.textContent = heading;
            videoFrame.src = buildSearchEmbedUrl(query);
            videoModal.classList.add('active');
            videoModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeVideo = () => {
            videoModal.classList.remove('active');
            videoModal.setAttribute('aria-hidden', 'true');
            videoFrame.src = '';
            document.body.style.overflow = '';
        };

        videoCards.forEach(card => {
            card.addEventListener('click', () => openVideo(card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openVideo(card);
                }
            });
        });

        videoClose.addEventListener('click', closeVideo);
        videoBackdrop.addEventListener('click', closeVideo);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && videoModal.classList.contains('active')) {
                closeVideo();
            }
        });
    }

    // ========== COUNTER ANIMATION ==========
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(eased * target);

                counter.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            requestAnimationFrame(update);
        });
    }

    // ========== INTERSECTION OBSERVER ==========
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                // data-delay (ms) staggers the reveal; it is removed afterwards
                // so it never slows down the element's hover transitions.
                const delay = parseInt(el.dataset.delay, 10) || 0;
                if (delay) {
                    el.style.transitionDelay = `${delay}ms`;
                    setTimeout(() => { el.style.transitionDelay = ''; }, delay + 800);
                }
                el.classList.add('aos-animate');

                if (el.classList.contains('hero-stats')) {
                    animateCounters();
                }

                observer.unobserve(el);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ========== TEAM FROM GOOGLE SHEETS ==========
    const teamGrid = document.getElementById('teamGrid');
    if (teamGrid) {
        const SHEET_ID = '167Upu6HpZkKukOzuN_jrb8IATrTxwqNSOKLFrl-p8tQ';
        const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=0`;

        fetch(SHEET_URL)
            .then(res => {
                if (!res.ok) throw new Error('Sheet fetch failed');
                return res.text();
            })
            .then(csv => {
                const lines = csv.trim().split('\n');
                if (lines.length < 2) {
                    teamGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--ink-muted);">No team members found.</p>';
                    return;
                }

                const headers = lines[0].split(',').map(h => h.replace(/^"|"$/g, '').trim());
                const nameIdx = headers.indexOf('Name');
                const deptIdx = headers.indexOf('Department');
                const imgIdx = headers.indexOf('Image');
                const githubIdx = headers.indexOf('Github');
                // Optional: add a "LinkedIn" column to the sheet to show a LinkedIn button
                const linkedinIdx = headers.findIndex(h => h.toLowerCase() === 'linkedin');

                // Sheet values go into HTML, so escape them; links must be web addresses
                const webLink = (url) => (/^https?:\/\//i.test(url) ? escapeHTML(url) : '');

                let html = '';
                for (let i = 1; i < lines.length; i++) {
                    const row = parseCSVRow(lines[i]);
                    const name = row[nameIdx] || '';
                    const dept = row[deptIdx] || '';
                    const img = row[imgIdx] || '';
                    const github = webLink(row[githubIdx] || '');
                    const linkedin = linkedinIdx >= 0 ? webLink(row[linkedinIdx] || '') : '';

                    if (!name) continue;

                    const safeName = escapeHTML(name);
                    const social = [
                        github && `<a href="${github}" target="_blank" rel="noopener" aria-label="${safeName} on GitHub" title="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a>`,
                        linkedin && `<a href="${linkedin}" target="_blank" rel="noopener" aria-label="${safeName} on LinkedIn" title="LinkedIn"><i class="fab fa-linkedin-in" aria-hidden="true"></i></a>`,
                    ].filter(Boolean).join('');

                    html += `
                        <article class="team-card">
                            <div class="team-photo">
                                <img src="${escapeHTML(img)}" alt="${safeName}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/adeeb.png';">
                            </div>
                            <h3 class="team-name">${safeName}</h3>
                            ${dept ? `<span class="team-role">${escapeHTML(dept)}</span>` : ''}
                            ${social ? `<div class="team-social">${social}</div>` : ''}
                        </article>`;
                }

                teamGrid.innerHTML = html || '<p style="grid-column:1/-1;text-align:center;color:var(--ink-muted);">No team members found.</p>';
            })
            .catch(err => {
                console.error('Team load error:', err);
                teamGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--ink-muted);"><i class="fas fa-exclamation-triangle"></i> Could not load team data. Make sure the Google Sheet is published to the web.</p>';
            });

        function parseCSVRow(row) {
            const result = [];
            let current = '';
            let inQuotes = false;
            for (let c = 0; c < row.length; c++) {
                const ch = row[c];
                if (ch === '"') {
                    if (inQuotes && row[c + 1] === '"') {
                        current += '"';
                        c++;
                    } else {
                        inQuotes = !inQuotes;
                    }
                } else if (ch === ',' && !inQuotes) {
                    result.push(current.trim());
                    current = '';
                } else {
                    current += ch;
                }
            }
            result.push(current.trim());
            return result;
        }

        function escapeHTML(value) {
            return String(value).replace(/[&<>"']/g, (ch) => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
            }[ch]));
        }
    }

    // ========== LOGO FROM GOOGLE SHEETS ==========
    const logoGrid = document.getElementById('logoGrid');
    if (logoGrid) {
        const SHEET_ID = '167Upu6HpZkKukOzuN_jrb8IATrTxwqNSOKLFrl-p8tQ';
        const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=1067595971`;

        fetch(SHEET_URL)
            .then(res => {
                if (!res.ok) throw new Error('Sheet fetch failed');
                return res.text();
            })
            .then(csv => {
                const lines = csv.trim().split('\n');
                if (lines.length < 2) {
                    logoGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--ink-muted);">No logos found.</p>';
                    return;
                }

                const headers = lines[0].split(',').map(h => h.replace(/^"|"$/g, '').trim());
                const nameIdx = headers.findIndex(h => /company|name/i.test(h));
                const dateIdx = headers.findIndex(h => /date/i.test(h));
                const imgIdx = headers.findIndex(h => /logo|image|img/i.test(h));

                const ni = nameIdx >= 0 ? nameIdx : 1;
                const di = dateIdx >= 0 ? dateIdx : 2;
                const ii = imgIdx >= 0 ? imgIdx : 3;

                let html = '';
                for (let i = 1; i < lines.length; i++) {
                    const row = parseCSVRow(lines[i]);
                    const name = row[ni] || '';
                    // "2009-2012" is shown as "2009–2012"
                    const date = (row[di] || '').replace(/\s*-\s*/, '–');
                    const img = row[ii] || '';

                    if (!name && !img) continue;

                    // Timeline step; the sheet's row order is the timeline order
                    html += `
                        <div class="history-item">
                            <div class="history-logo">
                                <img src="${img}" alt="${name} logo" loading="lazy" onerror="this.onerror=null;this.src='assets/adeeb.png';">
                            </div>
                            <div class="history-info">
                                ${date ? `<span class="history-date">${date}</span>` : ''}
                                <h3>${name}</h3>
                            </div>
                        </div>`;
                }

                logoGrid.innerHTML = html || '<p style="grid-column:1/-1;text-align:center;color:var(--ink-muted);">No logos found.</p>';
            })
            .catch(err => {
                console.error('Logo load error:', err);
                logoGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--ink-muted);"><i class="fas fa-exclamation-triangle"></i> Could not load logo data. Make sure the Google Sheet is published to the web.</p>';
            });

        function parseCSVRow(row) {
            const result = [];
            let current = '';
            let inQuotes = false;
            for (let c = 0; c < row.length; c++) {
                const ch = row[c];
                if (ch === '"') {
                    if (inQuotes && row[c + 1] === '"') {
                        current += '"';
                        c++;
                    } else {
                        inQuotes = !inQuotes;
                    }
                } else if (ch === ',' && !inQuotes) {
                    result.push(current.trim());
                    current = '';
                } else {
                    current += ch;
                }
            }
            result.push(current.trim());
            return result;
        }
    }

    // ========== INITIAL STATE ==========
    // Header, progress bar and menu highlight match the scroll position on load
    onScroll();

    // ========== PRELOADER REMOVE ==========
    document.body.classList.add('loaded');
});
