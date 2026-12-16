(() => {
    const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
    const seg = (p, a, b) => clamp((p - a) / (b - a));
    const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const FPS = 24;
    let NF = 2;
    let frames = [];
    let want = 0;
    let shown = -1;
    let busy = false;
    let cached = 0;

    const video = document.getElementById('push');
    const canvas = document.getElementById('cv');
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    const grab = document.createElement('canvas');
    grab.width = 1600;
    grab.height = 900;
    const gctx = grab.getContext('2d');

    let sp = 0;
    let sx = 0;
    let sy = 0;
    let mx = 0;
    let my = 0;
    let lastT = performance.now();

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = canvas.clientWidth * dpr;
        canvas.height = canvas.clientHeight * dpr;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function setupVideo() {
        if (video.readyState < 2) return;

        NF = Math.max(2, Math.round(video.duration * FPS));
        frames = new Array(NF);

        gctx.drawImage(video, 0, 0, 1600, 900);
        grab.toBlob(blob => {
            frames[0] = blob;
            cached++;
            drawWant();
        }, 'image/jpeg', 0.9);

        if ('requestVideoFrameCallback' in video) {
            function onFrame(now, metadata) {
                const i = Math.min(NF - 1, Math.round(metadata.mediaTime * FPS));
                if (i > 0 && !frames[i]) {
                    gctx.drawImage(video, 0, 0, 1600, 900);
                    grab.toBlob(blob => {
                        frames[i] = blob;
                        cached++;
                        if (i === want) drawWant();
                    }, 'image/jpeg', 0.86);
                }
                if (i < NF - 1) video.requestVideoFrameCallback(onFrame);
            }
            video.requestVideoFrameCallback(onFrame);
            video.play().catch(() => {});
        } else {
            let i = 1;
            function seek() {
                if (i >= NF) return;
                video.currentTime = Math.min(i / FPS, video.duration - 0.01);
            }
            video.addEventListener('seeked', function capture() {
                gctx.drawImage(video, 0, 0, 1600, 900);
                grab.toBlob(blob => {
                    frames[i] = blob;
                    cached++;
                    if (i === want) drawWant();
                    i++;
                    if (i < NF) seek();
                }, 'image/jpeg', 0.86);
            });
            seek();
        }
    }

    if (video.readyState >= 2) {
        setupVideo();
    } else {
        video.addEventListener('loadeddata', setupVideo);
    }

    async function drawWant() {
        if (busy) return;

        let nearest = -1;
        for (let k = 0; k < 60; k++) {
            const a = want + k;
            const b = want - k;
            if (a < NF && frames[a]) {
                nearest = a;
                break;
            }
            if (b >= 0 && frames[b]) {
                nearest = b;
                break;
            }
        }

        if (nearest < 0 || nearest === shown) return;

        busy = true;
        const blob = frames[nearest];
        const bmp = await createImageBitmap(blob);

        const cw = canvas.width;
        const ch = canvas.height;
        const bw = bmp.width;
        const bh = bmp.height;
        const scale = Math.max(cw / bw, ch / bh);
        const sw = bw * scale;
        const sh = bh * scale;
        const dx = (cw - sw) / 2;
        const dy = (ch - sh) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(bmp, dx, dy, sw, sh);
        bmp.close();

        shown = nearest;
        busy = false;

        if (want !== nearest) drawWant();
    }

    function layoutHero() {
        const W = window.innerWidth;
        const H = window.innerHeight;
        const copy = document.querySelector('.hero-copy');
        const h1 = document.querySelector('.hero-copy h1');
        if (!copy || !h1) return;

        if (W <= 820) {
            copy.style.top = '';
            h1.style.fontSize = '';
            return;
        }

        const bw = W * 1.06;
        const bh = H * 1.12;
        const k = Math.max(bw / 1600, bh / 900);
        const fernTop = -0.09 * H + (bh - 900 * k) / 2 + 245 * k + 0.06 * H;

        let fs = Math.min(104, 72 * k);
        h1.style.fontSize = fs + 'px';

        // Scale down if any line exceeds 86% of viewport width
        const lines = h1.querySelectorAll('.line span');
        let maxW = 0;
        lines.forEach(s => {
            maxW = Math.max(maxW, s.getBoundingClientRect().width);
        });
        if (maxW > W * 0.86) {
            fs = fs * ((W * 0.86) / maxW);
            h1.style.fontSize = fs + 'px';
        }

        const blockH = copy.offsetHeight;
        copy.style.top = (fernTop + 0.5 * fs - blockH) + 'px';
    }

    window.addEventListener('resize', layoutHero);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(layoutHero);
    }
    layoutHero();

    window.addEventListener('pointermove', e => {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
    }, { passive: true });

    // Scroll hint click
    const hint = document.querySelector('.hint');
    if (hint) {
        hint.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight * 1.15,
                behavior: 'smooth'
            });
        });
    }

    // Hotspot interaction
    document.querySelectorAll('.hotspot').forEach(h => {
        h.addEventListener('click', e => {
            if (e.target.closest('.hotspot-link')) return;
            const wasOn = h.classList.contains('on');
            document.querySelectorAll('.hotspot').forEach(x => x.classList.remove('on'));
            if (!wasOn) h.classList.add('on');
        });
    });

    // Feature interaction
    document.querySelectorAll('.feat').forEach(f => {
        f.addEventListener('click', () => {
            document.querySelectorAll('.feat').forEach(x => x.classList.remove('on'));
            f.classList.add('on');
        });
    });

    // Stats counter
    let statsAnimated = false;
    function animateStats() {
        if (statsAnimated) return;
        const sol = document.getElementById('projects');
        if (!sol) return;
        const solRect = sol.getBoundingClientRect();
        if (solRect.top > window.innerHeight * 0.65) return;

        statsAnimated = true;
        const duration = 1200;
        const start = performance.now();

        document.querySelectorAll('.stat-num').forEach(el => {
            const target = parseFloat(el.dataset.target);
            const hasDecimal = target % 1 !== 0;

            function update() {
                const elapsed = performance.now() - start;
                const progress = Math.min(elapsed / duration, 1);
                const val = ease(progress) * target;
                el.textContent = hasDecimal ? val.toFixed(1) : Math.round(val).toLocaleString();
                if (progress < 1) requestAnimationFrame(update);
            }
            update();
        });
    }

    const story = document.getElementById('story');
    const cam = document.getElementById('cam');
    const camF = document.getElementById('camF');
    const plate = document.querySelector('.plate');
    const L0 = document.getElementById('L0');
    const L1 = document.getElementById('L1');
    const L2 = document.getElementById('L2');
    const L3 = document.getElementById('L3');
    const L4 = document.getElementById('L4');
    const heroCopy = document.querySelector('.hero-copy');
    const hud = document.querySelector('.hud');
    const caption = document.querySelector('.caption');
    const rocks = document.querySelectorAll('.rock');
    const fog = document.querySelector('.fog');
    const vision = document.querySelector('.vision');
    const visionWords = vision ? vision.querySelectorAll('h2 span') : [];
    const visionExtras = vision ? [vision.querySelector('.chip'), vision.querySelector('p')] : [];
    const acctWords = document.querySelectorAll('.acct span');
    const hotspots = document.querySelectorAll('.hotspot');
    const cred = document.querySelector('.cred');
    const carbonCard = document.querySelector('.carbon-card');
    const projNum = document.getElementById('projNum');
    const sparkPath = document.querySelector('.sparkline-path');
    const feats = document.querySelectorAll('.feat');
    const progBar = document.getElementById('progBar');

    function animate(t) {
        requestAnimationFrame(animate);

        const dt = Math.min(t - lastT, 64);
        lastT = t;

        // Snappy, smooth interpolation
        const smooth = 1 - Math.pow(0.74, dt / 16.7);
        sx += (mx - sx) * smooth * 0.18;
        sy += (my - sy) * smooth * 0.18;

        const rect = story.getBoundingClientRect();
        const maxScroll = Math.max(1, story.offsetHeight - window.innerHeight);
        const p = clamp(-rect.top / maxScroll);
        sp += (p - sp) * smooth;
        if (Math.abs(p - sp) < 0.0002) sp = p;

        // Video
        const vp = ease(seg(sp, 0.05, 0.70));
        want = Math.round(vp * (NF - 1));
        drawWant();

        // Camera
        const H = window.innerHeight;
        const camTransform = `translate3d(${-sx * 18}px, ${-sy * 12 + (1 - vp) * H * 0.06}px, 0) scale(${1 + 0.02 * (1 - vp)})`;
        cam.style.transform = camTransform;
        camF.style.transform = camTransform;

        // Hand-off
        const ho = shown < 0 ? 0 : (shown === 0 ? seg(sp, 0.06, 0.105) : 1);
        plate.style.opacity = 1 - ho;
        plate.style.visibility = ho === 1 ? 'hidden' : '';

        camF.style.opacity = 1 - ho;
        camF.style.visibility = ho === 1 ? 'hidden' : '';

        // Hero
        const h = seg(sp, 0.02, 0.1);
        heroCopy.style.transform = `translate3d(${-sx * 10}px, ${-h * 80 - sy * 6}px, 0) scale(${1 + h * 0.12})`;
        heroCopy.style.filter = `blur(${h * 14}px)`;
        heroCopy.style.opacity = 1 - h;

        hud.style.transform = `translate3d(${sx * 26}px, ${sy * 18 - h * 40}px, 0)`;
        hud.style.opacity = 1 - seg(sp, 0.02, 0.08);

        const capOpacity = 1 - seg(sp, 0.01, 0.05);
        caption.style.opacity = capOpacity;
        if (hint) hint.style.opacity = capOpacity;

        if (h === 1) {
            L0.style.visibility = 'hidden';
            L1.style.visibility = 'hidden';
        } else {
            L0.style.visibility = '';
            L1.style.visibility = '';
        }

        // Rocks
        const fp = seg(sp, 0.02, 0.2);
        const fe = fp * fp;
        rocks.forEach(rock => {
            const x = parseFloat(rock.dataset.x);
            const y = parseFloat(rock.dataset.y);
            const d = parseFloat(rock.dataset.depth);

            rock.style.transform = `translate3d(${x * fp * 70 + sx * -24 * d}vw, ${y * fp * 60 + sy * -16 * d}vh, 0) scale(${1 + fe * 1.6 * d})`;
            rock.style.filter = `blur(${fe * 5 * d}px)`;
            rock.style.visibility = fp === 1 ? 'hidden' : '';
        });

        // Fog
        const fg = ease(seg(sp, 0.38, 0.47));
        fog.style.transform = `translate3d(${(fg - 1) * 18 + sx * -10}vw, ${sy * -6}px, 0)`;
        fog.style.opacity = fg;
        fog.style.visibility = fg === 0 ? 'hidden' : '';

        // Vision
        const vIn = seg(sp, 0.16, 0.27);
        const vOut = seg(sp, 0.34, 0.42);
        visionWords.forEach((word, i) => {
            const k = clamp(vIn * 1.6 - i * 0.08);
            word.style.transform = `translate3d(0, ${(1 - k) * 30 - vOut * 60}px, 0)`;
            word.style.filter = `blur(${(1 - k) * 12 + vOut * 14}px)`;
            word.style.opacity = k * (1 - vOut);
        });

        visionExtras.forEach(el => {
            if (!el) return;
            el.style.opacity = clamp(vIn * 2 - 0.6) * (1 - vOut);
            el.style.transform = `translateY(${-vOut * 50}px)`;
        });
        L2.style.visibility = (vIn === 0 && vOut === 0) ? 'hidden' : '';

        // Accounting & Hotspots
        const aIn = seg(sp, 0.45, 0.55);
        const aOut = seg(sp, 0.63, 0.68);
        acctWords.forEach((word, i) => {
            const k = clamp(aIn * 2.2 - (i / acctWords.length) * 1.2);
            word.style.opacity = (0.15 + 0.85 * k) * (1 - aOut);
            word.style.filter = `blur(${(1 - k) * 6 + aOut * 10}px)`;
        });

        hotspots.forEach((hot, i) => {
            const k = seg(sp, 0.49 + i * 0.02, 0.53 + i * 0.02);
            hot.style.transform = `translate3d(${sx * -30}px, ${sy * -20}px, 0) scale(${k * (1 - aOut)})`;
        });
        L3.style.visibility = (aIn === 0 && aOut === 0) ? 'hidden' : '';

        // Station
        const sIn = seg(sp, 0.72, 0.82);
        cred.style.opacity = sIn;
        cred.style.transform = `translateY(${(1 - sIn) * 30}px)`;
        cred.style.filter = `blur(${(1 - sIn) * 8}px)`;

        const cIn = ease(seg(sp, 0.74, 0.86));
        carbonCard.style.opacity = cIn;
        carbonCard.style.transform = `translate3d(${sx * -14}px, ${(1 - cIn) * 60 + sy * -10}px, 0) rotateY(${sx * 8}deg) rotateX(${-sy * 8}deg)`;

        projNum.textContent = Math.round(24 * seg(sp, 0.76, 0.9));
        sparkPath.style.strokeDashoffset = 230 * (1 - seg(sp, 0.77, 0.92));

        feats.forEach((feat, i) => {
            const k = ease(seg(sp, 0.76 + i * 0.025, 0.82 + i * 0.025));
            feat.style.opacity = k;
            feat.style.transform = `translateX(${(1 - k) * 40}px)`;
        });
        L4.style.visibility = sIn === 0 ? 'hidden' : '';

        // Progress
        progBar.style.transform = `scaleX(${sp})`;

        // Stats
        animateStats();
    }

    requestAnimationFrame(animate);
})();
