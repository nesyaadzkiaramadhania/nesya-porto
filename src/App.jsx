import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   PALETTE & TOKENS
───────────────────────────────────────────── */
const C = {
    bg: "#fdf8f5",
    surface: "#fff9f7",
    rose: "#c9818a",
    roseDeep: "#a05560",
    roseFade: "#e8c9cd",
    blush: "#f3dedd",
    nude: "#e8d5cf",
    ink: "#2d1f1f",
    muted: "#957878",
    line: "rgba(201,129,138,0.18)",
};

/* ─────────────────────────────────────────────
   TRANSLATIONS
───────────────────────────────────────────── */
const T = {
    id: {
        home: "Beranda", about: "Tentang", skills: "Keahlian",
        projects: "Proyek", certs: "Sertifikat", contact: "Kontak",
        hi: "Halo, saya",
        roles: ["Web Developer", "UI/UX Designer", "React Developer", "Creative Coder"],
        tagline: "Saya membangun antarmuka digital yang elegan, fungsional, dan berkesan.",
        btn_proj: "Lihat Proyek", btn_contact: "Hubungi Saya",
        stat_a: "Tahun Belajar", stat_b: "Proyek Selesai", stat_c: "Klien Puas",
        about_pre: "Tentang Saya",
        about_title: "Perkenalkan,",
        about_p1: "Saya seorang siswi kelas 1 SMA di MAN 1 BANDA ACEH yang memiliki ketertarikan mendalam pada dunia Creative Coding dan UI/UX Design.",
        about_p2: "Di luar jam sekolah, saya suka mengeksplorasi pembuatan antarmuka digital sederhana, membaca tentang tren desain baru, dan merancang ide-ide yang intuitif. Saya percaya bahwa desain yang baik adalah komunikasi yang bermakna.",
        info_name: "Nama", info_email: "Email", info_loc: "Lokasi", info_status: "Status",
        cv: "Unduh CV",
        skills_pre: "Kemampuan", skills_title: "Yang Saya Kuasai",
        proj_pre: "Karya", proj_title: "Proyek & Portofolio",
        cert_pre: "Pencapaian", cert_title: "Sertifikat",
        contact_pre: "Kontak", contact_title: "Mari Berkolaborasi",
        contact_name: "Nama", contact_email: "Email", contact_msg: "Pesan",
        contact_send: "Kirim Pesan", contact_sent: "Terkirim",
        contact_info: "Informasi Kontak",
        loading: "Memuat portofolio",
        footer: "Dibuat dengan perhatian menggunakan React.JS",
    },
    en: {
        home: "Home", about: "About", skills: "Skills",
        projects: "Projects", certs: "Certs", contact: "Contact",
        hi: "Hello, I'm",
        roles: ["Web Developer", "UI/UX Designer", "React Developer", "Creative Coder"],
        tagline: "I build elegant, functional, and memorable digital interfaces.",
        btn_proj: "View Projects", btn_contact: "Get in Touch",
        stat_a: "Years Learning", stat_b: "Projects Done", stat_c: "Happy Clients",
        about_pre: "About Me",
        about_title: "Nice to meet you,",
        about_p1: "I'm a web developer who believes great design is great communication. I love creating digital products that are not only beautiful, but also intuitive and meaningful.",
        about_p2: "Away from the screen, I enjoy quiet things — books, coffee, and exploring new ideas. If you have an interesting project, let's talk.",
        info_name: "Name", info_email: "Email", info_loc: "Location", info_status: "Status",
        cv: "Download CV",
        skills_pre: "Expertise", skills_title: "What I Do Well",
        proj_pre: "Works", proj_title: "Projects & Portfolio",
        cert_pre: "Achievements", cert_title: "Certificates",
        contact_pre: "Contact", contact_title: "Let's Collaborate",
        contact_name: "Name", contact_email: "Email", contact_msg: "Message",
        contact_send: "Send Message", contact_sent: "Sent",
        contact_info: "Contact Information",
        loading: "Loading portfolio",
        footer: "Crafted with care using React.JS",
    },
};

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const PROJECTS = [
    { id: 1, num: "01", title: "E-Commerce Platform", category: "Full Stack", desc: "Platform belanja online dengan sistem keranjang, pembayaran, dan panel admin yang responsif.", tech: ["React", "Node.js", "MongoDB"] },
    { id: 2, num: "02", title: "Task Management App", category: "Frontend", desc: "Aplikasi pengelolaan tugas dengan antarmuka drag-and-drop dan sinkronisasi real-time.", tech: ["React", "Firebase", "Tailwind"] },
    { id: 3, num: "03", title: "Portfolio Website", category: "UI/UX + Dev", desc: "Website portofolio personal dengan desain editorial dan transisi halus.", tech: ["React", "CSS3", "Framer"] },
    { id: 4, num: "04", title: "Weather Dashboard", category: "Frontend", desc: "Dasbor cuaca interaktif dengan visualisasi data dan prakiraan tujuh hari.", tech: ["React", "OpenWeather", "Chart.js"] },
    { id: 5, num: "05", title: "Blog Platform", category: "Full Stack", desc: "Platform penulisan dengan editor teks kaya, kategorisasi, dan sistem komentar.", tech: ["Next.js", "PostgreSQL", "CSS"] },
];

const SKILLS = [
    { cat: "Frontend", items: [{ n: "HTML & CSS", v: 90 }, { n: "JavaScript", v: 85 }, { n: "React.JS", v: 82 }, { n: "Tailwind CSS", v: 76 }] },
    { cat: "Backend", items: [{ n: "Node.js", v: 68 }, { n: "Express.js", v: 65 }, { n: "MySQL", v: 72 }, { n: "MongoDB", v: 60 }] },
    { cat: "Tools", items: [{ n: "Git & GitHub", v: 88 }, { n: "VS Code", v: 96 }, { n: "Figma", v: 73 }, { n: "Canva", v: 78 }] },
];

const CERTS = [
    { title: "React Developer Certification", issuer: "Meta — Coursera", year: "2024", img: "/serti1.png" },
    { title: "Full Stack Web Development", issuer: "freeCodeCamp", year: "2023", img: "/serti2.png" },
    { title: "JavaScript Algorithms", issuer: "freeCodeCamp", year: "2023", img: "/serti1.png" },
    { title: "UI/UX Design Fundamentals", issuer: "Google — Coursera", year: "2024", img: "/serti2.png" },
];

/* ─────────────────────────────────────────────
   LOADING
───────────────────────────────────────────── */
function Loading({ text }) {
    return (
        <div style={{ position: "fixed", inset: 0, background: C.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 9999, gap: 28 }}>
            <div style={{ display: "flex", gap: 6 }}>
                {[0, 1, 2, 3].map(i => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: C.rose, animation: `ldot 1.2s ${i * 0.18}s ease-in-out infinite` }} />
                ))}
            </div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: C.muted, letterSpacing: 4, textTransform: "uppercase" }}>{text}</p>
            <style>{`@keyframes ldot{0%,80%,100%{transform:scale(0.6);opacity:0.3}40%{transform:scale(1);opacity:1}}`}</style>
        </div>
    );
}

/* ─────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────── */
function Navbar({ t, lang, setLang, active }) {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 48);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);
    const go = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const navs = [["home", t.home], ["about", t.about], ["skills", t.skills], ["projects", t.projects], ["certificates", t.certs], ["contact", t.contact]];

    return (
        <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: scrolled ? "14px 48px" : "22px 48px", background: scrolled ? "rgba(253,248,245,0.92)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? `1px solid ${C.line}` : "none", transition: "all 0.4s ease", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <button onClick={() => go("home")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 600, color: C.ink, letterSpacing: 2 }}>
                N.A.R
            </button>
            <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
                {navs.map(([id, label]) => (
                    <button key={id} onClick={() => go(id)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: active === id ? C.rose : C.muted, fontWeight: active === id ? 600 : 400, padding: "6px 16px", letterSpacing: 0.5, transition: "color 0.25s", borderBottom: active === id ? `1px solid ${C.rose}` : "1px solid transparent" }}>
                        {label}
                    </button>
                ))}
                <button onClick={() => setLang(lang === "id" ? "en" : "id")} style={{ marginLeft: 16, padding: "6px 18px", border: `1px solid ${C.roseFade}`, borderRadius: 2, background: "transparent", color: C.rose, fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, cursor: "pointer", letterSpacing: 1, transition: "all 0.25s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = C.rose; e.currentTarget.style.color = "#fff"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.rose; }}>
                    {lang === "id" ? "EN" : "ID"}
                </button>
            </div>
        </nav>
    );
}

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
function Hero({ t }) {
    const roles = t.roles;
    const [ri, setRi] = useState(0);
    const [typed, setTyped] = useState("");
    const [del, setDel] = useState(false);

    useEffect(() => {
        const r = roles[ri];
        let i = del ? r.length : 0;
        const tm = setInterval(() => {
            if (!del) {
                setTyped(r.slice(0, ++i));
                if (i >= r.length) { clearInterval(tm); setTimeout(() => setDel(true), 1600); }
            } else {
                setTyped(r.slice(0, --i));
                if (i <= 0) { clearInterval(tm); setDel(false); setRi(p => (p + 1) % roles.length); }
            }
        }, del ? 50 : 75);
        return () => clearInterval(tm);
    }, [ri, del]);

    return (
        <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "0 8%", position: "relative", overflow: "hidden" }}>
            {/* subtle bg texture */}
            <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 70% 30%, rgba(201,129,138,0.07) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(232,197,205,0.1) 0%, transparent 45%)`, pointerEvents: "none" }} />
            {/* vertical line decoration */}
            <div style={{ position: "absolute", left: "6%", top: "15%", bottom: "15%", width: 1, background: `linear-gradient(180deg, transparent, ${C.roseFade}, transparent)` }} />

            <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", paddingTop: 80, display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 80, alignItems: "center" }}>
                <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.muted, letterSpacing: 4, textTransform: "uppercase", marginBottom: 24 }}>{t.hi}</p>
                    <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(48px,5.5vw,82px)", fontWeight: 600, color: C.ink, lineHeight: 1.05, marginBottom: 12 }}>
                        Nesya Adzkia<br />
                        <span style={{ color: C.rose, fontStyle: "italic" }}>Ramadhani</span>
                    </h1>
                    <div style={{ height: 36, display: "flex", alignItems: "center", marginBottom: 28, paddingLeft: 2 }}>
                        <div style={{ width: 24, height: 1, background: C.roseFade, marginRight: 12 }} />
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: C.muted, fontWeight: 400 }}>
                            {typed}<span style={{ borderRight: `1.5px solid ${C.rose}`, marginLeft: 1, animation: "cur 1s step-end infinite" }} />
                        </span>
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.muted, lineHeight: 1.9, maxWidth: 440, marginBottom: 44 }}>{t.tagline}</p>
                    <div style={{ display: "flex", gap: 14 }}>
                        <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                            style={{ padding: "13px 34px", background: C.ink, border: "none", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: 0.5, cursor: "pointer", transition: "all 0.3s" }}
                            onMouseEnter={e => e.currentTarget.style.background = C.roseDeep}
                            onMouseLeave={e => e.currentTarget.style.background = C.ink}>
                            {t.btn_proj}
                        </button>
                        <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                            style={{ padding: "13px 34px", background: "transparent", border: `1px solid ${C.roseFade}`, color: C.muted, fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: 0.5, cursor: "pointer", transition: "all 0.3s" }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = C.rose; e.currentTarget.style.color = C.rose; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = C.roseFade; e.currentTarget.style.color = C.muted; }}>
                            {t.btn_contact}
                        </button>
                    </div>

                    {/* STATISTIK: DIUBAH MENJADI SEMUANYA 1+ */}
                    <div style={{ display: "flex", gap: 48, marginTop: 56, paddingTop: 40, borderTop: `1px solid ${C.line}` }}>
                        {[[1, t.stat_a], [1, t.stat_b], [1, t.stat_c]].map(([n, l]) => (
                            <div key={l}>
                                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 44, fontWeight: 600, color: C.rose, lineHeight: 1 }}>{n}+</div>
                                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.muted, letterSpacing: 1, marginTop: 6 }}>{l}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* photo area HERO: DIUBAH MENJADI KECIL DALAM LINGKARAN */}
                <div style={{ position: "relative", display: "flex", justifyContent: "flex-end" }}>
                    <div style={{ width: 360, height: 440, background: C.blush, position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", top: 20, right: 20, width: 60, height: 60, border: `1px solid rgba(232,201,205,0.4)` }} />
                        <div style={{ position: "absolute", bottom: 20, left: 20, width: 40, height: 40, border: `1px solid rgba(232,201,205,0.4)` }} />

                        {/* FOTO DALAM LINGKARAN UNTUK BAGIAN ATAS */}
                        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 180, height: 180, borderRadius: "50%", overflow: "hidden", border: `2px solid #fff`, boxShadow: `0 8px 30px rgba(0,0,0,0.1)` }}>
                            <img src="/nesya.jpeg" alt="Nesya Adzkia Ramadhani" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                    </div>

                    {/* KARTU 'AVAILABLE FOR FREELANCE WORK' DIHAPUS - Bagian ini dihilangkan */}
                </div>
            </div>
            <style>{`@keyframes cur{0%,100%{opacity:1}50%{opacity:0}}`}</style>
        </section>
    );
}

/* ─────────────────────────────────────────────
   SECTION LABEL
───────────────────────────────────────────── */
function Label({ pre, title }) {
    return (
        <div style={{ marginBottom: 64 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: C.rose, letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>{pre}</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px,4vw,56px)", fontWeight: 600, color: C.ink, lineHeight: 1.1 }}>{title}</h2>
            <div style={{ width: 40, height: 1, background: C.rose, marginTop: 16 }} />
        </div>
    );
}

/* ─────────────────────────────────────────────
   ABOUT
───────────────────────────────────────────── */
function About({ t }) {
    return (
        <section id="about" style={{ padding: "120px 8%", background: C.surface }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80, alignItems: "start" }}>
                <div>
                    <Label pre={t.about_pre} title={`${t.about_title}`} />
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontStyle: "italic", color: C.rose, marginBottom: 8, lineHeight: 1.3 }}>Nesya Adzkia Ramadhani</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.muted, lineHeight: 1.9, marginBottom: 18 }}>{t.about_p1}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.muted, lineHeight: 1.9, marginBottom: 40 }}>{t.about_p2}</p>
                    <button style={{ padding: "13px 34px", background: "transparent", border: `1px solid ${C.ink}`, color: C.ink, fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, cursor: "pointer", letterSpacing: 0.5, transition: "all 0.3s" }}
                        onMouseEnter={e => { e.currentTarget.style.background = C.ink; e.currentTarget.style.color = "#fff"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.ink; }}>
                        {t.cv}
                    </button>
                </div>
                <div>
                    {/* photo ABOUT: DIUBAH MENJADI FULL PENUH */}
                    <div style={{ width: "100%", aspectRatio: "3/4", background: C.blush, position: "relative", marginBottom: 24, overflow: "hidden" }}>
                        <img src="/nesya.jpeg" alt="Nesya Adzkia Ramadhani" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${C.rose},${C.roseFade})` }} />
                    </div>
                    {/* info grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: C.line }}>
                        {[[t.info_name, "Nesya Adzkia Ramadhani"], [t.info_email, "nesyaadzkiaramadhania@gmail.com"], [t.info_loc, "Kota, Indonesia"], [t.info_status, "SISWI"]].map(([k, v]) => (
                            <div key={k} style={{ padding: "16px 18px", background: C.surface }}>
                                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: C.rose, letterSpacing: 2, textTransform: "uppercase", marginBottom: 5 }}>{k}</p>
                                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.ink, fontWeight: 500 }}>{v}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────
   SKILLS (accordion)
───────────────────────────────────────────── */
function Skills({ t }) {
    const [open, setOpen] = useState(0);
    return (
        <section id="skills" style={{ padding: "120px 8%" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 80 }}>
                <Label pre={t.skills_pre} title={t.skills_title} />
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                    {SKILLS.map((g, i) => (
                        <div key={i} style={{ borderBottom: `1px solid ${C.line}` }}>
                            <button onClick={() => setOpen(open === i ? -1 : i)} style={{ width: "100%", padding: "22px 0", background: "none", border: "none", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
                                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 600, color: open === i ? C.rose : C.ink }}>{g.cat}</span>
                                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 18, color: C.rose, transition: "transform 0.3s", display: "inline-block", transform: open === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
                            </button>
                            {open === i && (
                                <div style={{ paddingBottom: 24, animation: "fadeUp 0.3s ease" }}>
                                    {g.items.map((sk, j) => (
                                        <div key={j} style={{ marginBottom: 18 }}>
                                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                                                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.muted }}>{sk.n}</span>
                                                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.rose }}>{sk.v}%</span>
                                            </div>
                                            <div style={{ height: 1, background: C.blush, position: "relative" }}>
                                                <div style={{ position: "absolute", top: 0, left: 0, height: "100%", width: `${sk.v}%`, background: `linear-gradient(90deg,${C.rose},${C.roseFade})`, transition: "width 1s ease" }} />
                                                <div style={{ position: "absolute", top: -3, left: `${sk.v}%`, width: 7, height: 7, borderRadius: "50%", background: C.rose, transform: "translateX(-50%)" }} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
        </section>
    );
}

/* ─────────────────────────────────────────────
   PROJECTS (carousel)
───────────────────────────────────────────── */
function Projects({ t }) {
    const [cur, setCur] = useState(0);
    const prev = () => setCur(p => (p - 1 + PROJECTS.length) % PROJECTS.length);
    const next = () => setCur(p => (p + 1) % PROJECTS.length);
    useEffect(() => { const id = setInterval(next, 4200); return () => clearInterval(id); }, []);

    const vis = [
        PROJECTS[(cur - 1 + PROJECTS.length) % PROJECTS.length],
        PROJECTS[cur],
        PROJECTS[(cur + 1) % PROJECTS.length],
    ];

    return (
        <section id="projects" style={{ padding: "120px 8%", background: C.surface }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                <Label pre={t.proj_pre} title={t.proj_title} />
                <div style={{ display: "flex", gap: 24, alignItems: "stretch" }}>
                    {vis.map((p, i) => (
                        <div key={p.id} style={{ flex: i === 1 ? "0 0 400px" : "0 0 300px", padding: 32, background: i === 1 ? "#fff" : "transparent", border: `1px solid ${C.line}`, transition: "all 0.45s ease", transform: i === 1 ? "scale(1)" : "scale(0.94)", opacity: i === 1 ? 1 : 0.5, position: "relative", overflow: "hidden" }}
                            onMouseEnter={e => { if (i === 1) e.currentTarget.style.boxShadow = `0 16px 48px rgba(201,129,138,0.12)`; }}
                            onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>
                            {i === 1 && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${C.rose},${C.roseFade})` }} />}
                            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 600, color: C.blush, lineHeight: 1, marginBottom: 16 }}>{p.num}</p>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: C.rose, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>{p.category}</p>
                            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 600, color: C.ink, marginBottom: 12, lineHeight: 1.2 }}>{p.title}</h3>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.muted, lineHeight: 1.8, marginBottom: 20 }}>{p.desc}</p>
                            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
                                {p.tech.map(tc => <span key={tc} style={{ padding: "3px 12px", border: `1px solid ${C.roseFade}`, fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: C.muted, letterSpacing: 0.5 }}>{tc}</span>)}
                            </div>
                            {i === 1 && (
                                <a href="#" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.rose, letterSpacing: 2, textDecoration: "none", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 8 }}>
                                    Lihat Proyek <span>→</span>
                                </a>
                            )}
                        </div>
                    ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 40 }}>
                    <button onClick={prev} style={{ width: 42, height: 42, border: `1px solid ${C.roseFade}`, background: "transparent", color: C.rose, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.25s" }}
                        onMouseEnter={e => { e.currentTarget.style.background = C.rose; e.currentTarget.style.color = "#fff"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.rose; }}>←</button>
                    <div style={{ display: "flex", gap: 8 }}>
                        {PROJECTS.map((_, i) => (
                            <div key={i} onClick={() => setCur(i)} style={{ width: i === cur ? 28 : 8, height: 1, background: i === cur ? C.rose : C.roseFade, cursor: "pointer", transition: "all 0.35s" }} />
                        ))}
                    </div>
                    <button onClick={next} style={{ width: 42, height: 42, border: `1px solid ${C.roseFade}`, background: "transparent", color: C.rose, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.25s" }}
                        onMouseEnter={e => { e.currentTarget.style.background = C.rose; e.currentTarget.style.color = "#fff"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.rose; }}>→</button>
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: C.muted, marginLeft: 4 }}>{String(cur + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────
   CERTIFICATES
───────────────────────────────────────────── */
function Certs({ t }) {
    return (
        <section id="certificates" style={{ padding: "120px 8%" }}>
            <div style={{ maxWidth: 1100, margin: "0 auto" }}>
                <Label pre={t.cert_pre} title={t.cert_title} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 32 }}>
                    {CERTS.map((c, i) => (
                        <div key={i} style={{ background: C.surface, border: `1px solid ${C.line}`, overflow: "hidden", transition: "all 0.3s" }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = C.roseFade}
                            onMouseLeave={e => e.currentTarget.style.borderColor = C.line}>
                            <div style={{ width: "100%", aspectRatio: "16/10", overflow: "hidden", background: C.blush }}>
                                <img src={c.img} alt={c.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }}
                                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"} />
                            </div>
                            <div style={{ padding: "24px 20px" }}>
                                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: C.ink, lineHeight: 1.3, marginBottom: 12 }}>{c.title}</p>
                                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.rose, letterSpacing: 1, marginBottom: 4 }}>{c.issuer}</p>
                                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: C.muted }}>{c.year}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────
   CONTACT
───────────────────────────────────────────── */
function Contact({ t }) {
    const [form, setForm] = useState({ name: "", email: "", msg: "" });
    const [sent, setSent] = useState(false);
    const send = () => {
        window.open(`mailto:nesyaadzkiaramadhania@gmail.com?subject=Pesan dari ${form.name}&body=${encodeURIComponent(form.msg)}`, "_blank");
        setSent(true); setTimeout(() => setSent(false), 3000);
    };
    const iStyle = { width: "100%", padding: "13px 0", background: "transparent", border: "none", borderBottom: `1px solid ${C.roseFade}`, fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: C.ink, outline: "none", boxSizing: "border-box", transition: "border-color 0.25s" };
    const lStyle = { fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: C.muted, letterSpacing: 3, textTransform: "uppercase", display: "block", marginBottom: 8 };

    return (
        <section id="contact" style={{ padding: "120px 8%", background: C.surface }}>
            <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80 }}>
                <div>
                    <Label pre={t.contact_pre} title={t.contact_title} />
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: C.muted, lineHeight: 1.9, marginBottom: 40, maxWidth: 320 }}>
                        Punya ide proyek menarik? Jangan ragu untuk menghubungi saya.
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                        {[["Email", "nesyaadzkiaramadhania@gmail.com", "mailto:nesyaadzkiaramadhania@gmail.com"], ["WhatsApp", "+62 8xx xxxx xxxx", "https://wa.me/628xxxxxxx"], ["LinkedIn", "linkedin.com/in/nesyaadzkiar", "https://linkedin.com"], ["GitHub", "github.com/nesyaadzkiar", "https://github.com"]].map(([label, val, href]) => (
                            <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 0", borderBottom: `1px solid ${C.line}`, textDecoration: "none", transition: "all 0.25s", color: C.ink }}
                                onMouseEnter={e => { e.currentTarget.style.paddingLeft = "8px"; e.currentTarget.children[0].style.color = C.rose; }}
                                onMouseLeave={e => { e.currentTarget.style.paddingLeft = "0"; e.currentTarget.children[0].style.color = C.ink; }}>
                                <div>
                                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: C.rose, letterSpacing: 2, textTransform: "uppercase", marginBottom: 3 }}>{label}</p>
                                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: C.ink, transition: "color 0.25s" }}>{val}</p>
                                </div>
                                <span style={{ color: C.roseFade, fontSize: 16 }}>→</span>
                            </a>
                        ))}
                    </div>
                </div>
                <div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                        {[["name", t.contact_name, "text"], ["email", t.contact_email, "email"]].map(([field, label, type]) => (
                            <div key={field}>
                                <label style={lStyle}>{label}</label>
                                <input type={type} value={form[field]} onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))} style={iStyle}
                                    onFocus={e => e.target.style.borderBottomColor = C.rose}
                                    onBlur={e => e.target.style.borderBottomColor = C.roseFade} />
                            </div>
                        ))}
                        <div>
                            <label style={lStyle}>{t.contact_msg}</label>
                            <textarea value={form.msg} onChange={e => setForm(p => ({ ...p, msg: e.target.value }))} rows={4} style={{ ...iStyle, resize: "vertical" }}
                                onFocus={e => e.target.style.borderBottomColor = C.rose}
                                onBlur={e => e.target.style.borderBottomColor = C.roseFade} />
                        </div>
                        <button onClick={send} style={{ padding: "14px 40px", background: sent ? "#6dbf82" : C.ink, border: "none", color: "#fff", fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: 0.5, cursor: "pointer", transition: "all 0.4s", alignSelf: "flex-start" }}
                            onMouseEnter={e => { if (!sent) e.currentTarget.style.background = C.roseDeep; }}
                            onMouseLeave={e => { if (!sent) e.currentTarget.style.background = C.ink; }}>
                            {sent ? t.contact_sent : t.contact_send}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer({ t }) {
    return (
        <footer style={{ padding: "40px 8%", borderTop: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, fontWeight: 600, color: C.rose, fontStyle: "italic" }}>N.A.R</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.muted, letterSpacing: 1 }}>{t.footer} · © 2026 Nesya Adzkia Ramadhani</p>
            <div style={{ display: "flex", gap: 24 }}>
                {["home", "about", "skills", "projects", "certificates", "contact"].map(id => (
                    <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} style={{ background: "none", border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.muted, cursor: "pointer", textTransform: "capitalize", transition: "color 0.2s", letterSpacing: 0.5 }}
                        onMouseEnter={e => e.currentTarget.style.color = C.rose}
                        onMouseLeave={e => e.currentTarget.style.color = C.muted}>{id}</button>
                ))}
            </div>
        </footer>
    );
}

/* ─────────────────────────────────────────────
   APP
───────────────────────────────────────────── */
export default function Portfolio() {
    const [lang, setLang] = useState("id");
    const [loading, setLoading] = useState(true);
    const [active, setActive] = useState("home");
    const t = T[lang];

    useEffect(() => {
        document.title = "Portfolio — Nesya Adzkia Ramadhani";
        const fav = document.querySelector("link[rel='icon']") || document.createElement("link");
        fav.rel = "icon";
        fav.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%23c9818a'/><text x='50%' y='62%' text-anchor='middle' font-size='52' fill='white' font-family='serif'>N</text></svg>";
        document.head.appendChild(fav);
        setTimeout(() => setLoading(false), 2000);
    }, []);

    useEffect(() => {
        if (loading) return;
        const ids = ["home", "about", "skills", "projects", "certificates", "contact"];
        const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { threshold: 0.3 });
        ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
        return () => obs.disconnect();
    }, [loading]);

    if (loading) return <div style={{ background: C.bg, minHeight: "100vh" }}><Loading text={t.loading} /></div>;

    return (
        <div style={{ background: C.bg, minHeight: "100vh", color: C.ink }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:${C.bg}; }
        ::-webkit-scrollbar-thumb { background:${C.roseFade}; border-radius:2px; }
        input, textarea { background:transparent; }
        input::placeholder, textarea::placeholder { color:${C.muted}; opacity:0.4; }
        #root { width: 100%; max-width: none; margin: 0; padding: 0; text-align: left; }
      `}</style>
            <Navbar t={t} lang={lang} setLang={setLang} active={active} />
            <Hero t={t} />
            <About t={t} />
            <Skills t={t} />
            <Projects t={t} />
            <Certs t={t} />
            <Contact t={t} />
            <Footer t={t} />
        </div>
    );
}