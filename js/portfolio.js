(() => {
    const PROJECTS = [
        {
            id: 'glitch-clothing',
            name: 'Glitch Clothing',
            subtitle: 'Fashion E-commerce',
            category: 'WordPress · E-Commerce',
            filterGroup: 'wordpress',
            url: 'https://glitchclothing.com/',
            domain: 'glitchclothing.com',
            logo: 'assets/images/sites/glitch-logo.png',
            initials: 'GC',
            description: 'WordPress & WooCommerce streetwear storefront with dynamic cart, secure checkout, and inventory management.',
            technologies: ['WordPress', 'WooCommerce', 'PHP', 'CSS3'],
            backgroundImage: 'url(assets/images/sites/glitch-shot.jpg)',
            backgroundPosition: 'top center',
            backgroundSize: 'cover'
        },
        {
            id: 'sitwalker',
            name: 'SitWalker',
            subtitle: 'Health & Wellness Platform',
            category: 'WordPress · Healthcare',
            filterGroup: 'wordpress',
            url: 'http://sitwalker.in/',
            domain: 'sitwalker.in',
            logo: 'assets/images/sites/sitwalker-logo.png',
            initials: 'SW',
            description: 'WordPress medical mobility & wellness platform with patient education resources and accessibility-first UI.',
            technologies: ['WordPress', 'PHP', 'MySQL', 'Responsive'],
            backgroundImage: 'url(assets/images/sites/sitwalker-shot.jpg)',
            backgroundPosition: 'top center',
            backgroundSize: 'cover'
        },
        {
            id: 'fire-safety-bs',
            name: 'Fire Safety BS',
            subtitle: 'Educational Services',
            category: 'WordPress · EdTech',
            filterGroup: 'wordpress',
            url: 'https://firesafetybs.in/',
            domain: 'firesafetybs.in',
            logo: 'assets/images/sites/firesafetybs-logo.png',
            initials: 'FS',
            description: 'WordPress fire safety training college portal with course listings, certification workflows, and lead generation.',
            technologies: ['WordPress', 'PHP', 'JavaScript', 'SEO'],
            backgroundImage: 'url(assets/images/sites/firesafetybs-shot.jpg)',
            backgroundPosition: 'top center',
            backgroundSize: 'cover'
        },
        {
            id: 'aiic-mit',
            name: 'AIIC MIT',
            subtitle: 'Startup Incubation Platform',
            category: 'WordPress · Incubation',
            filterGroup: 'wordpress',
            url: 'https://aiic.mit.asia/',
            domain: 'aiic.mit.asia',
            logo: 'assets/images/sites/aiic-logo.png',
            initials: 'AI',
            description: 'WordPress startup incubation portal for MIT Aurangabad with mentorship, funding access, and innovation resources.',
            technologies: ['WordPress', 'PHP', 'Custom Theme', 'MySQL'],
            backgroundImage: 'url(assets/images/sites/aiic-shot.jpg)',
            backgroundPosition: 'top center',
            backgroundSize: 'cover'
        },
        {
            id: 'saturn-media',
            name: 'Saturn Media',
            subtitle: 'Digital Marketing Agency',
            category: 'PHP · Marketing',
            filterGroup: 'php',
            url: 'https://saturnmedia.co.in/',
            domain: 'saturnmedia.co.in',
            logo: 'assets/images/sites/saturnmedia-logo.png',
            initials: 'SM',
            description: 'Custom PHP agency platform featuring social media management, personal branding, and campaign showcases.',
            technologies: ['PHP', 'HTML5', 'CSS3', 'JavaScript'],
            backgroundImage: 'url(assets/images/sites/saturnmedia-shot.jpg)',
            backgroundPosition: 'top center',
            backgroundSize: 'cover'
        },
        {
            id: 'csn-explore',
            name: 'CSN Explore',
            subtitle: 'Exploration Platform',
            category: 'PHP · Discovery',
            filterGroup: 'php',
            url: 'https://csnexplore.com/',
            domain: 'csnexplore.com',
            logo: 'assets/images/sites/csnexplore-logo.png',
            initials: 'CE',
            description: 'Custom PHP & MySQL city exploration platform with dynamic listings, curated discovery, and smooth UI.',
            technologies: ['PHP', 'MySQL', 'JavaScript', 'CSS3'],
            backgroundImage: 'url(assets/images/sites/csnexplore-shot.jpg)',
            backgroundPosition: 'top center',
            backgroundSize: 'cover'
        }
    ];

    function generateProjectCards() {
        const cardsContainer = document.getElementById('projectCards');
        if (!cardsContainer) return;

        cardsContainer.innerHTML = '';

        PROJECTS.forEach(project => {
            const card = document.createElement('a');
            card.className = 'card';
            card.id = `card-${project.id}`;
            card.href = project.url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.dataset.project = project.id;
            card.dataset.group = project.filterGroup;
            card.setAttribute('aria-label', `Open ${project.name} website (${project.domain}) in a new tab`);

            const cardBg = document.createElement('div');
            cardBg.className = 'card-bg lazy-bg';
            cardBg.dataset.bg = project.backgroundImage;
            cardBg.dataset.pos = project.backgroundPosition;
            cardBg.dataset.size = project.backgroundSize;

            const cardOverlay = document.createElement('div');
            cardOverlay.className = 'card-overlay';

            const cardContent = document.createElement('div');
            cardContent.className = 'card-content';

            const cardTop = document.createElement('div');
            cardTop.className = 'card-top';

            const metaWrap = document.createElement('div');
            metaWrap.className = 'card-meta-wrap';

            const logoImg = document.createElement('img');
            logoImg.className = 'card-site-logo';
            logoImg.src = project.logo;
            logoImg.alt = `${project.name} logo`;
            logoImg.onerror = () => {
                const badge = document.createElement('div');
                badge.className = 'card-site-badge';
                badge.textContent = project.initials;
                logoImg.replaceWith(badge);
            };

            const cardMeta = document.createElement('div');
            cardMeta.className = 'card-meta';

            const cardLabel = document.createElement('div');
            cardLabel.className = 'card-label';
            cardLabel.textContent = `[${project.category}]`;

            const cardUrl = document.createElement('div');
            cardUrl.className = 'card-url';
            cardUrl.textContent = `${project.domain} ↗`;

            cardMeta.appendChild(cardLabel);
            cardMeta.appendChild(cardUrl);

            metaWrap.appendChild(logoImg);
            metaWrap.appendChild(cardMeta);

            const cardArrow = document.createElement('div');
            cardArrow.className = 'card-arrow';
            cardArrow.textContent = '→';
            cardArrow.setAttribute('aria-hidden', 'true');

            cardTop.appendChild(metaWrap);
            cardTop.appendChild(cardArrow);

            const cardBottom = document.createElement('div');
            cardBottom.className = 'card-bottom';

            const cardTitle = document.createElement('h3');
            cardTitle.innerHTML = `${project.name} /<br>${project.subtitle}`;

            const cardBody = document.createElement('p');
            cardBody.className = 'card-body';
            cardBody.textContent = project.description;

            const cardTech = document.createElement('div');
            cardTech.className = 'card-tech';
            cardTech.setAttribute('aria-label', 'Technologies used');

            project.technologies.forEach(tech => {
                const techChip = document.createElement('span');
                techChip.className = 'tech-chip';
                techChip.textContent = tech;
                cardTech.appendChild(techChip);
            });

            cardBottom.appendChild(cardTitle);
            cardBottom.appendChild(cardBody);
            cardBottom.appendChild(cardTech);

            cardContent.appendChild(cardTop);
            cardContent.appendChild(cardBottom);

            card.appendChild(cardBg);
            card.appendChild(cardOverlay);
            card.appendChild(cardContent);

            cardsContainer.appendChild(card);
        });

        initLazyLoading();
        initCardTiltEffects();
    }

    function lazyLoadBackground(card) {
        const bgDiv = card.querySelector('.lazy-bg');
        if (!bgDiv || bgDiv.classList.contains('loaded')) return;

        const imageUrl = bgDiv.dataset.bg;
        const position = bgDiv.dataset.pos;
        const size = bgDiv.dataset.size;
        const cleanUrl = imageUrl.replace(/^url\(['"]?(.+?)['"]?\)$/, '$1');

        const img = new Image();
        img.onload = () => {
            bgDiv.style.backgroundImage = imageUrl;
            bgDiv.style.backgroundPosition = position;
            bgDiv.style.backgroundSize = size;
            bgDiv.classList.add('loaded');
        };
        img.onerror = () => {
            bgDiv.classList.add('loaded');
        };
        img.src = cleanUrl;
    }

    function initLazyLoading() {
        const cards = document.querySelectorAll('.card');
        if (!('IntersectionObserver' in window)) {
            cards.forEach(lazyLoadBackground);
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    lazyLoadBackground(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '180px' });

        cards.forEach(card => observer.observe(card));
    }

    function initCardTiltEffects() {
        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('pointermove', e => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
            });

            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });
    }

    function initFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                document.querySelectorAll('.card').forEach(card => {
                    const match = filter === 'all' || card.dataset.group === filter;
                    card.classList.toggle('is-hidden', !match);
                    if (match) lazyLoadBackground(card);
                });
            });
        });
    }

    function initNavigation() {
        const nav = document.getElementById('mainNav');
        const toggle = document.getElementById('menuToggle');
        const drawer = document.getElementById('mobileDrawer');

        const updateNav = () => {
            if (!nav) return;
            nav.classList.toggle('scrolled', window.scrollY > 40);
        };
        window.addEventListener('scroll', updateNav, { passive: true });
        updateNav();

        if (toggle && drawer) {
            toggle.addEventListener('click', () => {
                const isOpen = drawer.classList.toggle('open');
                toggle.classList.toggle('open', isOpen);
                toggle.setAttribute('aria-expanded', String(isOpen));
            });

            drawer.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    drawer.classList.remove('open');
                    toggle.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                });
            });
        }

        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    function initScrollReveals() {
        const reveals = document.querySelectorAll('.reveal');
        const skillBars = document.querySelectorAll('.skill-bar-fill');

        if (!('IntersectionObserver' in window)) {
            reveals.forEach(el => el.classList.add('in'));
            skillBars.forEach(bar => {
                bar.style.width = bar.dataset.width || '0%';
            });
            return;
        }

        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

        reveals.forEach(el => revealObserver.observe(el));

        const skillObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = bar.dataset.width || '0%';
                    skillObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.35 });

        skillBars.forEach(bar => skillObserver.observe(bar));
    }

    generateProjectCards();
    initFilters();
    initNavigation();
    initScrollReveals();
})();
