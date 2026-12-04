import React, { useState, useMemo } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');

* { box-sizing: border-box; }
button, input { -webkit-tap-highlight-color: transparent; }
button { transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease, border-color 160ms ease; }
button:active { transform: scale(0.97); }
.premium-card:hover { box-shadow: 0 18px 38px rgba(31,61,43,0.12) !important; transform: translateY(-2px); }
.premium-card { transition: transform 220ms ease, box-shadow 220ms ease; }
.premium-action:hover { box-shadow: 0 8px 16px rgba(31,61,43,0.16); }
.premium-icon-button:hover { background: rgba(91,107,82,0.1) !important; }
.market-pulse { background: linear-gradient(135deg, #1F3D2B 0%, #315B3E 72%, #5B6B52 100%); }
.market-pulse::after { content: ""; position: absolute; width: 140px; height: 140px; right: -44px; top: -58px; border: 1px solid rgba(255,255,255,0.16); border-radius: 50%; box-shadow: 0 0 0 20px rgba(255,255,255,0.04), 0 0 0 40px rgba(255,255,255,0.03); }
.pulse-stat { border-left: 1px solid rgba(255,255,255,0.2); padding-left: 12px; }
`;

const LIGHT_COLORS = {
  ink: "#1F3D2B",
  bg: "#EFF3EA",
  card: "#FFFFFF",
  gold: "#C99A2E",
  clay: "#A8442E",
  olive: "#5B6B52",
  line: "#DCE3D6",
  action: "#1F3D2B",
  actionText: "#FFFFFF",
};

const DARK_COLORS = {
  ink: "#E3EBDD",
  bg: "#202A22",
  card: "#2B382D",
  gold: "#E0BB63",
  clay: "#E38A72",
  olive: "#B2C1A9",
  line: "#465648",
  action: "#E0BB63",
  actionText: "#202A22",
};

const INITIAL_POSTS = [
  {
    id: 1,
    farmer: "Ramesh Kumar",
    initials: "RK",
    avatar: "#8FA876",
    location: "Nashik, Maharashtra",
    time: "2h ago",
    crop: "Javari Tomato",
    emoji: "🍅",
    imgTint: "#C4472B",
    likes: 12,
    price: 10,
    unit: "kg",
    total: 1000,
    remaining: 1000,
    priceType: "Negotiable",
  },
  {
    id: 2,
    farmer: "Sunita Patil",
    initials: "SP",
    avatar: "#C99A2E",
    location: "Ahmednagar, Maharashtra",
    time: "5h ago",
    crop: "Wheat",
    emoji: "🌾",
    imgTint: "#7A8C3E",
    likes: 8,
    price: 24,
    unit: "kg",
    total: 2000,
    remaining: 2000,
    priceType: "Fixed",
  },
  {
    id: 3,
    farmer: "Ahmed Khan",
    initials: "AK",
    avatar: "#6B7FA8",
    location: "Bidar, Karnataka",
    time: "1d ago",
    crop: "Onion",
    emoji: "🧅",
    imgTint: "#b776d3",
    likes: 15,
    price: 26,
    unit: "kilagram",
    total: 500,
    remaining: 700,
    priceType: "Negotiable",
  },
];

function PriceStamp({ price, unit, colors }) {
  return (
    <div
      style={{
        transform: `rotate(-6deg)`,
        border: `2px dashed ${colors.gold}`,
        borderRadius: "50%",
        width: 64,
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        color: colors.gold,
        fontFamily: "'IBM Plex Mono', monospace",
        flexShrink: 0,
        background: "rgba(201,154,46,0.06)",
      }}
    >
      <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1 }}>₹{price}</span>
      <span style={{ fontSize: 9, letterSpacing: 0.5 }}>/{unit}</span>
    </div>
  );
}

function Avatar({ initials, color, size = 40, textColor = "#fff" }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        color: textColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'IBM Plex Sans', sans-serif",
        fontWeight: 600,
        fontSize: size * 0.38,
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

function Icon({ name, size = 18, color = LIGHT_COLORS.ink }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "bell":
      return <svg {...common}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>;
    case "search":
      return <svg {...common}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>;
    case "pin":
      return <svg {...common}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case "bookmark":
      return <svg {...common}><path d="M6 3h12v18l-6-4-6 4Z" /></svg>;
    case "heart":
      return <svg {...common}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" /></svg>;
    case "share":
      return <svg {...common}><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" /><path d="M16 6l-4-4-4 4" /><path d="M12 2v14" /></svg>;
    case "leaf":
      return <svg {...common}><path d="M5 21c8 0 14-6 14-14V4h-3C8 4 4 10 4 18v3Z" /><path d="M5 21C9 15 12 12 15 9" /></svg>;
    case "send":
      return <svg {...common}><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></svg>;
    case "close":
      return <svg {...common}><path d="M18 6 6 18" /><path d="M6 6l12 12" /></svg>;
    default:
      return null;
  }
}

const TABS = ["Feed", "Climate", "Chats", "Following", "Profile"];

export default function CropsConnection() {
  const [darkMode, setDarkMode] = useState(false);
  const COLORS = darkMode ? DARK_COLORS : LIGHT_COLORS;
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [tab, setTab] = useState("Feed");
  const [query, setQuery] = useState("");
  const [following, setFollowing] = useState(new Set());
  const [saved, setSaved] = useState(new Set());
  const [liked, setLiked] = useState(new Set());
  const [notifOpen, setNotifOpen] = useState(false);
  const [chatWith, setChatWith] = useState(null);
  const [analyzerFor, setAnalyzerFor] = useState(null);
  const [sellFor, setSellFor] = useState(null);
  const [sellQty, setSellQty] = useState("");
  const [chatLog, setChatLog] = useState({});
  const [chatDraft, setChatDraft] = useState("");
  const [toast, setToast] = useState(null);

  const notifications = [
    { id: 1, text: "Sunita Patil started following you." },
    { id: 2, text: "Ahmed Khan liked your tomato post." },
    { id: 3, text: "You have a new message from a buyer." },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.crop.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.farmer.toLowerCase().includes(q)
    );
  }, [posts, query]);

  function toggleFollow(farmer) {
    setFollowing((prev) => {
      const next = new Set(prev);
      next.has(farmer) ? next.delete(farmer) : next.add(farmer);
      return next;
    });
  }

  function toggleSave(id) {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleLike(id) {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  }

  function confirmSell() {
    const qty = parseInt(sellQty, 10);
    if (!qty || qty <= 0) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === sellFor ? { ...p, remaining: Math.max(0, p.remaining - qty) } : p
      )
    );
    setSellFor(null);
    setSellQty("");
    showToast("Updated remaining quantity.");
  }

  function sendMessage(farmer) {
    if (!chatDraft.trim()) return;
    setChatLog((prev) => ({
      ...prev,
      [farmer]: [...(prev[farmer] || []), { from: "me", text: chatDraft }],
    }));
    setChatDraft("");
  }

  const chatPartners = Array.from(new Set(posts.map((p) => p.farmer)));

  function renderPost(p) {
    const soldOut = p.remaining <= 0;
    return (
      <div key={p.id} className="premium-card" style={{ background: COLORS.card, borderRadius: 20, border: `1px solid ${COLORS.line}`, marginBottom: 20, overflow: "hidden", boxShadow: "0 8px 22px rgba(31,61,43,0.06)" }}>
        <div style={{ display: "flex", alignItems: "center", padding: "14px 14px 10px", gap: 10 }}>
          <div style={{ padding: 2, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.gold}, ${p.avatar})` }}>
            <Avatar initials={p.initials} color={p.avatar} size={38} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14.5, color: COLORS.ink }}>{p.farmer}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 12, color: COLORS.olive }}>
              <Icon name="pin" size={12} color={COLORS.olive} />
              {p.location}
            </div>
          </div>
          <button className="premium-action"
            onClick={() => toggleFollow(p.farmer)}
            style={{
              border: `1px solid ${following.has(p.farmer) ? COLORS.line : COLORS.ink}`,
              background: following.has(p.farmer) ? COLORS.bg : COLORS.ink,
              color: following.has(p.farmer) ? COLORS.olive : COLORS.actionText,
              borderRadius: 20,
              padding: "6px 14px",
              fontSize: 12.5,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {following.has(p.farmer) ? "Following" : "Follow"}
          </button>
        </div>
        <div style={{ fontSize: 11, color: COLORS.olive, padding: "0 14px 10px" }}>{p.time}</div>

        <div style={{ position: "relative", height: 184, background: `linear-gradient(145deg, ${p.imgTint}, ${darkMode ? "#18201A" : COLORS.ink})`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <div style={{ position: "absolute", width: 220, height: 220, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.18)", transform: "translate(45px, -20px)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.28))" }} />
          <span style={{ position: "relative", fontSize: 72, filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.2))" }}>{p.emoji}</span>
          <span style={{ position: "absolute", left: 14, bottom: 12, color: "#fff", fontSize: 11, letterSpacing: 1.4, textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace", opacity: 0.9 }}>
            Fresh harvest
          </span>
          {soldOut && (
            <div style={{
              position: "absolute", top: 18, right: -34, transform: "rotate(35deg)",
              background: COLORS.clay, color: "#fff", padding: "4px 44px",
              fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: 1.5, fontWeight: 600,
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            }}>
              SOLD
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 12, padding: "14px", alignItems: "center" }}>
          <PriceStamp price={p.price} unit={p.unit} colors={COLORS} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15, color: COLORS.ink, fontFamily: "'Fraunces', serif" }}>{p.crop}</div>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12.5, color: COLORS.olive, marginTop: 2 }}>
              {soldOut ? "Available: 0 kg" : `Available: ${p.remaining} ${p.unit}`}
              {!soldOut && p.remaining !== p.total ? ` (of ${p.total})` : ""}
            </div>
            <div style={{ fontSize: 12, color: p.priceType === "Negotiable" ? COLORS.gold : COLORS.olive, marginTop: 2, fontWeight: 600 }}>
              {p.priceType}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px 14px" }}>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="premium-action" onClick={() => setAnalyzerFor(p.id)} style={btnGhost(COLORS)}>Analyzer</button>
            {!soldOut ? (
              <button className="premium-action" onClick={() => setSellFor(p.id)} style={btnGhost(COLORS)}>Mark sold</button>
            ) : (
              <span style={{ ...btnGhost(COLORS), color: COLORS.clay, borderColor: COLORS.clay, cursor: "default" }}>Sold</span>
            )}
            <button className="premium-action" onClick={() => setChatWith(p.farmer)} style={btnPrimary(COLORS)}>Message</button>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              className="premium-icon-button"
              aria-label={`${liked.has(p.id) ? "Unlike" : "Like"} ${p.crop}`}
              aria-pressed={liked.has(p.id)}
              onClick={() => toggleLike(p.id)}
              style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "none", border: "none", borderRadius: 10, cursor: "pointer", padding: 7, color: liked.has(p.id) ? COLORS.clay : COLORS.olive, font: "600 12px 'IBM Plex Sans', sans-serif" }}
            >
              <Icon name="heart" size={18} color={liked.has(p.id) ? COLORS.clay : COLORS.olive} />
              {p.likes + (liked.has(p.id) ? 1 : 0)}
            </button>
            <button className="premium-icon-button" aria-label={`Save ${p.crop}`} onClick={() => toggleSave(p.id)} style={{ background: "none", border: "none", borderRadius: 10, cursor: "pointer", padding: 7 }}>
              <Icon name="bookmark" size={18} color={saved.has(p.id) ? COLORS.gold : COLORS.olive} />
            </button>
            <button className="premium-icon-button" aria-label={`Share ${p.crop}`} onClick={() => showToast("Link copied.")} style={{ background: "none", border: "none", borderRadius: 10, cursor: "pointer", padding: 7 }}>
              <Icon name="share" size={18} color={COLORS.olive} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", background: darkMode ? "radial-gradient(circle at 50% -10%, #39483B 0, #202A22 45%, #18201A 100%)" : "radial-gradient(circle at 50% -10%, #ffffff 0, #EFF3EA 38%, #E6EDE2 100%)", minHeight: "100vh", display: "flex", justifyContent: "center", padding: "18px 12px 32px", color: COLORS.ink }}>
      <style>{FONTS}</style>
      <div style={{ width: "100%", maxWidth: 460, background: "transparent" }}>
        <div style={{ position: "sticky", top: 0, background: darkMode ? "rgba(32,42,34,0.92)" : "rgba(239,243,234,0.9)", backdropFilter: "blur(16px)", padding: "4px 4px 12px", zIndex: 5 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 4px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 34, height: 34, borderRadius: 12, background: COLORS.action, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 14px rgba(31,61,43,0.18)" }}>
                <Icon name="leaf" color={COLORS.actionText} size={19} />
              </div>
              <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 22, color: COLORS.ink }}>
                CropsConnection
              </span>
            </div>
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setDarkMode((value) => !value)}
                aria-pressed={darkMode}
                aria-label={`Switch to ${darkMode ? "light" : "dark"} background`}
                style={{ background: COLORS.card, border: `1px solid ${COLORS.line}`, color: COLORS.ink, borderRadius: 16, cursor: "pointer", padding: "7px 10px", font: "600 11px 'IBM Plex Sans', sans-serif", marginRight: 4 }}
              >
                {darkMode ? "Light" : "Dark"}
              </button>
              <button
                onClick={() => setNotifOpen((v) => !v)}
                style={{ background: "none", border: "none", cursor: "pointer", padding: 6 }}
                aria-label="Notifications"
              >
                <Icon name="bell" size={21} color={COLORS.ink} />
              </button>
              {notifOpen && (
                <div style={{ position: "absolute", right: 0, top: 36, width: 240, background: COLORS.card, borderRadius: 10, boxShadow: "0 8px 24px rgba(31,61,43,0.18)", padding: 10, zIndex: 10 }}>
                  {notifications.map((n) => (
                    <div key={n.id} style={{ padding: "8px 6px", fontSize: 13, color: COLORS.ink, borderBottom: `1px solid ${COLORS.line}` }}>
                      {n.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: 20, padding: "0 4px 14px", borderBottom: `1px solid ${COLORS.line}`, overflowX: "auto" }}>
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: 14.5,
                  fontWeight: tab === t ? 600 : 500,
                  color: tab === t ? COLORS.ink : COLORS.olive,
                  paddingBottom: 10,
                  borderBottom: tab === t ? `2px solid ${COLORS.ink}` : "2px solid transparent",
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {tab === "Feed" && (
          <div style={{ padding: "0 4px" }}>
            <div style={{ padding: "10px 2px 14px" }}>
              <div style={{ fontFamily: "'Fraunces', serif", color: COLORS.ink, fontSize: 25, fontWeight: 600, lineHeight: 1.1 }}>Good harvests,<br /><span style={{ color: COLORS.gold }}>better connections.</span></div>
              <div style={{ color: COLORS.olive, fontSize: 12.5, marginTop: 7 }}>Discover fresh produce from farmers near you.</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: darkMode ? COLORS.card : "rgba(255,255,255,0.86)", borderRadius: 14, padding: "12px 14px", marginBottom: 18, border: `1px solid ${COLORS.line}`, boxShadow: "0 6px 18px rgba(31,61,43,0.05)" }}>
              <Icon name="search" size={17} color={COLORS.olive} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search crop name or location"
                style={{ border: "none", outline: "none", background: "none", fontSize: 13.5, flex: 1, fontFamily: "'IBM Plex Sans', sans-serif", color: COLORS.ink }}
              />
            </div>

            <div className="market-pulse" style={{ position: "relative", overflow: "hidden", borderRadius: 18, padding: "16px 18px", marginBottom: 20, color: "#fff", boxShadow: "0 12px 24px rgba(31,61,43,0.16)" }}>
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 7 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#D9B34B", boxShadow: "0 0 0 4px rgba(217,179,75,0.18)" }} />
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: 1.4, textTransform: "uppercase", opacity: 0.78 }}>Market pulse · today</span>
                </div>
                <div style={{ fontFamily: "'Fraunces', serif", fontSize: 20, lineHeight: 1.15, maxWidth: 250 }}>Fresh picks are moving fast.</div>
                <div style={{ display: "flex", gap: 20, marginTop: 14 }}>
                  <div>
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 17, fontWeight: 600 }}>{posts.length}</div>
                    <div style={{ fontSize: 11, opacity: 0.7 }}>active listings</div>
                  </div>
                  <div className="pulse-stat">
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 17, fontWeight: 600 }}>3</div>
                    <div style={{ fontSize: 11, opacity: 0.7 }}>nearby growers</div>
                  </div>
                  <div className="pulse-stat">
                    <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 17, fontWeight: 600 }}>24h</div>
                    <div style={{ fontSize: 11, opacity: 0.7 }}>freshness window</div>
                  </div>
                </div>
              </div>
            </div>

            {filtered.length === 0 && (
              <div style={{ textAlign: "center", color: COLORS.olive, padding: "40px 0", fontSize: 14 }}>
                No crops match "{query}" yet.
              </div>
            )}

            {filtered.map((p) => renderPost(p))}
          </div>
        )}

        {tab === "Climate" && (
          <div style={{ padding: "12px 4px" }}>
            <div style={{ fontFamily: "'Fraunces', serif", color: COLORS.ink, fontSize: 24, fontWeight: 600, lineHeight: 1.1 }}>
              Farming through a changing climate
            </div>
            <div style={{ color: COLORS.olive, fontSize: 13, margin: "8px 0 16px" }}>
              Practical ways to prepare for changing growing conditions.
            </div>
            {[
              ["Heat stress", "Consider locally suitable heat-tolerant varieties and adjust field work around high temperatures."],
              ["Water availability", "Check soil moisture and explore efficient irrigation or ground cover to help conserve water."],
              ["Changing rainfall", "Follow local forecasts and plan for both heavy rain and dry spells around planting and harvest."],
            ].map(([title, detail]) => (
              <div key={title} style={{ background: COLORS.card, border: `1px solid ${COLORS.line}`, borderRadius: 16, padding: 16, marginBottom: 12, boxShadow: "0 6px 18px rgba(31,61,43,0.05)" }}>
                <div style={{ fontFamily: "'Fraunces', serif", color: COLORS.ink, fontWeight: 600, fontSize: 17 }}>{title}</div>
                <div style={{ color: COLORS.olive, fontSize: 13, lineHeight: 1.55, marginTop: 6 }}>{detail}</div>
              </div>
            ))}
            <div style={{ color: COLORS.olive, fontSize: 11.5, lineHeight: 1.5 }}>
              General guidance only. Ask your local agricultural extension service for advice suited to your region and crops.
            </div>
          </div>
        )}

        {tab === "Chats" && (
          <div style={{ padding: "0 4px" }}>
            {chatPartners.map((name) => {
              const post = posts.find((p) => p.farmer === name);
              const log = chatLog[name] || [];
              const last = log[log.length - 1];
              return (
                <button
                  key={name}
                  onClick={() => setChatWith(name)}
                  style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", background: COLORS.card, border: `1px solid ${COLORS.line}`, borderRadius: 14, padding: 12, marginBottom: 10, cursor: "pointer", textAlign: "left" }}
                >
                  <Avatar initials={post.initials} color={post.avatar} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.ink }}>{name}</div>
                    <div style={{ fontSize: 12.5, color: COLORS.olive }}>
                      {last ? last.text : `Ask about ${post.crop.toLowerCase()}`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {tab === "Following" && (
          <div style={{ padding: "0 4px" }}>
            {following.size === 0 && (
              <div style={{ textAlign: "center", color: COLORS.olive, padding: "40px 0", fontSize: 14 }}>
                You're not following any farmers yet — tap Follow on a post in the Feed.
              </div>
            )}

            {Array.from(following).length > 0 && (
              <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 16, paddingBottom: 2 }}>
                {Array.from(following).map((name) => {
                  const post = posts.find((p) => p.farmer === name);
                  return (
                    <div key={name} style={{ display: "flex", alignItems: "center", gap: 6, background: COLORS.card, border: `1px solid ${COLORS.line}`, borderRadius: 20, padding: "6px 12px 6px 6px", flexShrink: 0 }}>
                      <Avatar initials={post.initials} color={post.avatar} size={26} />
                      <span style={{ fontSize: 12.5, fontWeight: 600, color: COLORS.ink, whiteSpace: "nowrap" }}>{name}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {posts.filter((p) => following.has(p.farmer)).map((p) => renderPost(p))}
          </div>
        )}

        {tab === "Profile" && (
          <div style={{ padding: "0 4px" }}>
            <div style={{ background: COLORS.card, borderRadius: 16, border: `1px solid ${COLORS.line}`, padding: 20, textAlign: "center", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                <Avatar initials="YOU" color={COLORS.action} size={64} textColor={COLORS.actionText} />
              </div>
              <div style={{ fontFamily: "'Fraunces', serif", fontSize: 19, fontWeight: 600, color: COLORS.ink }}>Your Farm Profile</div>
              <div style={{ fontSize: 12.5, color: COLORS.olive, marginTop: 2 }}>📍 Add your location</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 16, fontFamily: "'IBM Plex Mono', monospace" }}>
                <div><div style={{ fontWeight: 600, color: COLORS.ink }}>{posts.length}</div><div style={{ fontSize: 11, color: COLORS.olive }}>Posts</div></div>
                <div><div style={{ fontWeight: 600, color: COLORS.ink }}>{following.size}</div><div style={{ fontSize: 11, color: COLORS.olive }}>Following</div></div>
                <div><div style={{ fontWeight: 600, color: COLORS.ink }}>0</div><div style={{ fontSize: 11, color: COLORS.olive }}>Followers</div></div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: COLORS.olive, textAlign: "center" }}>
              Saved posts: {saved.size === 0 ? "none yet" : Array.from(saved).map((id) => posts.find((p) => p.id === id)?.crop).join(", ")}
            </div>
          </div>
        )}
      </div>

      {chatWith && (
        <Modal onClose={() => setChatWith(null)} title={chatWith} colors={COLORS}>
          <div style={{ minHeight: 160, maxHeight: 260, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
            <div style={bubbleTheirs(COLORS)}>{`Hello, is the ${posts.find((p) => p.farmer === chatWith)?.crop.toLowerCase()} still available?`}</div>
            {(chatLog[chatWith] || []).map((m, i) => (
              <div key={i} style={bubbleMine(COLORS)}>{m.text}</div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              value={chatDraft}
              onChange={(e) => setChatDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(chatWith)}
              placeholder="Type a message"
              style={{ flex: 1, border: `1px solid ${COLORS.line}`, borderRadius: 20, padding: "10px 14px", outline: "none", fontSize: 13.5, fontFamily: "'IBM Plex Sans', sans-serif", background: COLORS.card, color: COLORS.ink }}
            />
            <button onClick={() => sendMessage(chatWith)} style={{ background: COLORS.action, border: "none", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <Icon name="send" size={16} color={COLORS.actionText} />
            </button>
          </div>
        </Modal>
      )}

      {analyzerFor && (
        <Modal onClose={() => setAnalyzerFor(null)} title="Analyzer" colors={COLORS}>
          {(() => {
            const p = posts.find((x) => x.id === analyzerFor);
            return (
              <div style={{ fontSize: 13.5, color: COLORS.ink, lineHeight: 1.7 }}>
                <div><b>Crop:</b> {p.crop}</div>
                <div><b>Condition:</b> Looks healthy based on the listing photo</div>
                <div><b>Suggestion:</b> Maintain steady irrigation and sell within the next few days for best freshness</div>
                <div style={{ marginTop: 10, fontSize: 11.5, color: COLORS.olive }}>
                  Mock preview — connect an image-analysis model here for real crop condition detection.
                </div>
              </div>
            );
          })()}
        </Modal>
      )}

      {sellFor && (
        <Modal onClose={() => { setSellFor(null); setSellQty(""); }} title="Update quantity sold" colors={COLORS}>
          {(() => {
            const p = posts.find((x) => x.id === sellFor);
            return (
              <div>
                <div style={{ fontSize: 13, color: COLORS.olive, marginBottom: 10 }}>
                  Remaining: {p.remaining} {p.unit}
                </div>
                <input
                  type="number"
                  value={sellQty}
                  onChange={(e) => setSellQty(e.target.value)}
                  placeholder={`Quantity sold (${p.unit})`}
                  style={{ width: "100%", border: `1px solid ${COLORS.line}`, borderRadius: 10, padding: "10px 12px", fontSize: 13.5, outline: "none", marginBottom: 12, boxSizing: "border-box", fontFamily: "'IBM Plex Sans', sans-serif", background: COLORS.card, color: COLORS.ink }}
                />
                <button onClick={confirmSell} style={{ ...btnPrimary(COLORS), width: "100%", padding: "10px 0" }}>Update</button>
              </div>
            );
          })()}
        </Modal>
      )}

      {toast && (
        <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: COLORS.action, color: COLORS.actionText, padding: "10px 18px", borderRadius: 20, fontSize: 13, boxShadow: "0 6px 18px rgba(0,0,0,0.25)" }}>
          {toast}
        </div>
      )}
    </div>
  );
}

function Modal({ children, onClose, title, colors }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(31,61,43,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: colors.card, borderRadius: 16, padding: 18, width: "100%", maxWidth: 360 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 17, color: colors.ink }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <Icon name="close" size={18} color={colors.olive} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

const btnGhost = (colors) => ({
  border: `1px solid ${colors.line}`,
  background: colors.card,
  color: colors.ink,
  borderRadius: 18,
  padding: "7px 12px",
  fontSize: 12.5,
  fontWeight: 600,
  cursor: "pointer",
});

const btnPrimary = (colors) => ({
  border: "none",
  background: colors.action,
  color: colors.actionText,
  borderRadius: 18,
  padding: "7px 14px",
  fontSize: 12.5,
  fontWeight: 600,
  cursor: "pointer",
});

const bubbleTheirs = (colors) => ({
  alignSelf: "flex-start",
  background: colors.bg,
  color: colors.ink,
  padding: "8px 12px",
  borderRadius: "12px 12px 12px 2px",
  fontSize: 13,
  maxWidth: "80%",
});

const bubbleMine = (colors) => ({
  alignSelf: "flex-end",
  background: colors.action,
  color: colors.actionText,
  padding: "8px 12px",
  borderRadius: "12px 12px 2px 12px",
  fontSize: 13,
  maxWidth: "80%",
});
