{
  const YT = "https://www.youtube.com/@angel4xtrade";
  const $ = (s) => document.querySelector(s);

  window.dataLayer = window.dataLayer || [];
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cta]");
    if (a) {
      window.dataLayer.push({
        event: a.href && a.href.startsWith(YT) ? "youtube_subscribe_click" : "cta_click",
        cta: a.dataset.cta,
      });
    }
  });

  $("#yr").textContent = new Date().getFullYear();

  /* Marquee items */
  const words = [
    "XAUUSD",
    "EURUSD",
    "GBPUSD",
    "Daily analysis",
    "Entry · SL · Target",
    "Beginner lessons",
    "Risk first",
    "Live YouTube sessions",
  ];
  $("#mq").innerHTML = [...words, ...words].map((w) => `<span>${w}</span>`).join("");

  /* Real trade breakdowns carousel */
  const posts = [
    [
      "tg-logic",
      "Every setup explained",
      "The why behind the trade: breakout, double bottom, retest, entry.",
      "i",
      "Trade logic",
    ],
    [
      "tg-target",
      "Gold target done",
      "Entry, stop and target marked on the chart before the move.",
      "w",
      "Win",
    ],
    [
      "tg-loss",
      "BTC stop-loss hit",
      "Shown anyway. Sticking to the plan beats chasing losses.",
      "l",
      "Loss",
    ],
    [
      "tg-gold",
      "1-minute gold scalps",
      "Fast trades, clearly labelled: quick SL, quick TP.",
      "i",
      "Scalp",
    ],
    [
      "tg-video",
      "KYC tutorial & live sessions",
      "Step-by-step video help to set up the app and trade live.",
      "i",
      "Help",
    ],
  ];
  $("#strip").innerHTML = posts
    .map(
      ([img, t, d, c, tag]) =>
        `<article class="post rv"><div class="phone"><div class="notch"></div><div class="scr"><img class="sh" src="media/${img}.jpg" alt="Angel4x trade breakdown: ${t}" loading="lazy"></div></div><h3><span class="tag ${c}">${tag}</span> ${t}</h3><p>${d}</p></article>`
    )
    .join("");

  /* Feature cards */
  const icons = {
    sig: '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
    learn: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    live: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
    app: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  };
  const cards = [
    [
      "sig",
      "Live trade breakdowns",
      "Forex & gold setups with entry, stop-loss and target explained clearly on video.",
    ],
    [
      "news",
      "Daily market updates",
      "What's moving today and the levels that matter, in plain language.",
    ],
    [
      "learn",
      "Beginner lessons",
      "Charts, candlesticks and setups explained in simple Hindi & English.",
    ],
    [
      "shield",
      "Risk rules first",
      "How much to risk per trade, where stops go, and when to sit out.",
    ],
    [
      "live",
      "Live YouTube sessions",
      "Watch trades being found live on stream during active market hours.",
    ],
    [
      "app",
      "Trading app walkthroughs",
      "App setup, KYC tutorial videos and step-by-step guides on @angel4xtrade.",
    ],
  ];
  $("#cards").innerHTML = cards
    .map(
      ([k, t, d]) =>
        `<div class="card rv"><div class="ic"><svg viewBox="0 0 24 24">${icons[k]}</svg></div><h3>${t}</h3><p>${d}</p></div>`
    )
    .join("");

  /* Onboarding steps */
  const steps = [
    [
      "Step 1",
      "Subscribe on YouTube",
      "Tap the button and hit Subscribe on @angel4xtrade. Free, no sign-up form.",
    ],
    [
      "Step 2",
      "Watch & learn",
      "Follow the trade breakdowns and Hinglish lessons. Paper-trade first if you're new.",
    ],
    [
      "Step 3",
      "Join live & trade",
      "Turn on the bell for live sessions, and check our Telegram & app guides in video descriptions.",
    ],
  ];
  $("#steps").innerHTML = steps
    .map(([b, h, p]) => `<div class="st rv"><b>${b}</b><h3>${h}</h3><p>${p}</p></div>`)
    .join("");

  /* Carousel controls */
  const strip = $("#strip");
  const step = (d) =>
    strip.scrollBy({
      left: d * (strip.firstElementChild.offsetWidth + 22),
      behavior: "smooth",
    });
  $("#pv").onclick = () => step(-1);
  $("#nx").onclick = () => step(1);
  strip.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  /* Scroll reveal */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));

  /* Hero video sound toggle */
  const vsl = $("#vsl");
  const snd = $("#snd");
  snd.onclick = () => {
    vsl.muted = !vsl.muted;
    if (!vsl.muted) {
      vsl.currentTime = 0;
      vsl.play().catch(() => {});
      window.dataLayer.push({ event: "vsl_sound_on" });
    }
    snd.textContent = vsl.muted ? "🔊 Tap for sound" : "🔇 Mute";
  };

  /* Video reels: one plays at a time */
  const reels = [...document.querySelectorAll("[data-v]")];
  reels.forEach((r) =>
    r.addEventListener("click", () => {
      const v = r.querySelector("video");
      reels.forEach((o) => {
        if (o !== r) {
          o.querySelector("video").pause();
          o.classList.remove("on");
        }
      });
      if (v.paused) {
        vsl.muted = true;
        snd.textContent = "🔊 Tap for sound";
        v.play().catch(() => {});
        r.classList.add("on");
        window.dataLayer.push({ event: "reel_play" });
      } else {
        v.pause();
        r.classList.remove("on");
      }
    })
  );
  reels.forEach((r) =>
    r.querySelector("video").addEventListener("ended", () => r.classList.remove("on"))
  );

  /* Animated candlestick background */
  const svg = $("#chart");
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function drawChart() {
    const w = svg.clientWidth;
    const h = svg.clientHeight;
    const n = Math.max(24, Math.floor(w / 26));
    const cw = w / n;
    let p = h * 0.62;
    let out = "";
    const pts = [];

    for (let i = 0; i < n; i++) {
      const o = p;
      const c = o - (Math.random() - 0.42) * h * 0.06;
      const hi = Math.min(o, c) - Math.random() * h * 0.025;
      const lo = Math.max(o, c) + Math.random() * h * 0.025;
      const up = c < o;
      const x = i * cw + cw / 2;

      out += `<g style="opacity:0;animation:cd .5s ${reduce ? 0 : i * 0.05}s forwards"><line x1="${x}" x2="${x}" y1="${hi}" y2="${lo}" stroke="${up ? "#22d39a" : "#ff5470"}" stroke-opacity=".5"/><rect x="${x - cw * 0.28}" y="${Math.min(o, c)}" width="${cw * 0.56}" height="${Math.max(2, Math.abs(c - o))}" rx="2" fill="${up ? "#22d39a" : "#ff5470"}" fill-opacity=".35"/></g>`;
      pts.push(`${x},${c}`);
      p = Math.max(h * 0.2, Math.min(h * 0.85, c));
    }

    svg.innerHTML = `<style>@keyframes cd{to{opacity:1}}@keyframes ln{to{stroke-dashoffset:0}}</style>${out}<polyline points="${pts.join(" ")}" fill="none" stroke="#4d7cff" stroke-width="2" stroke-dasharray="4000" stroke-dashoffset="${reduce ? 0 : 4000}" style="animation:ln 3.5s .3s ease forwards;filter:drop-shadow(0 0 8px #4d7cff)"/>`;
  }
  drawChart();
  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(drawChart, 250);
  });

  /* Scroll: sticky nav, mobile bar, hero parallax */
  const nav = $("#nav");
  const mbar = $("#mbar");
  const hp = $("#heroPhone");
  let tk = false;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("s", y > 30);
    mbar.classList.toggle("on", y > innerHeight * 0.5);
    if (!reduce && y < innerHeight * 1.2) {
      hp.style.transform = `translateY(${y * -0.12}px) rotate(${y * 0.008}deg)`;
      svg.style.transform = `translateY(${y * 0.3}px)`;
    }
    tk = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (!tk) {
        requestAnimationFrame(onScroll);
        tk = true;
      }
    },
    { passive: true }
  );
  onScroll();

  /* London session countdown (08:00 Europe/London, Mon-Fri) */
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    weekday: "short",
  });
  function londonParts(d) {
    const o = {};
    fmt.formatToParts(d).forEach((p) => (o[p.type] = p.value));
    return o;
  }
  function londonOffsetMs(d) {
    const p = londonParts(d);
    return (
      Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute, +p.second) -
      Math.floor(d / 1000) * 1000
    );
  }
  function nextOpen(now) {
    for (let k = 0; k < 8; k++) {
      const p = londonParts(new Date(now.getTime() + k * 864e5));
      const wd = p.weekday;
      if (wd === "Sat" || wd === "Sun") continue;
      let t = Date.UTC(+p.year, p.month - 1, +p.day, 8, 0, 0);
      t -= londonOffsetMs(new Date(t));
      if (t > now.getTime()) return t;
    }
  }
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    const now = new Date();
    const p = londonParts(now);
    const h = +p.hour;
    const wd = p.weekday;
    const weekday = !(wd === "Sat" || wd === "Sun");
    const isLive = weekday && h >= 8 && h < 16;
    const ms = nextOpen(now) - now.getTime();
    const s = Math.max(0, Math.floor(ms / 1000));
    const H = Math.floor(s / 3600);
    const M = Math.floor((s % 3600) / 60);
    const S = s % 60;
    const txt = `${pad(H)}:${pad(M)}:${pad(S)}`;

    if (isLive) {
      $("#liveTxt").textContent = "London session is live";
      $("#liveT").textContent = "now";
      $("#clockLbl").textContent = "London session is live. Next open in";
      $("#mLbl").textContent = "London session live · next open in";
    } else {
      $("#liveTxt").textContent = "London session opens in";
      $("#liveT").textContent = txt;
      $("#clockLbl").textContent = "Next London session opens in";
      $("#mLbl").textContent = "London opens in";
    }

    $("#mT").textContent = txt;
    $("#ch").textContent = pad(H);
    $("#cm").textContent = pad(M);
    $("#cs").textContent = pad(S);
  }
  tick();
  setInterval(tick, 1000);
}
