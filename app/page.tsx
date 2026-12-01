"use client";

import { useMemo, useState } from "react";

type CaseItem = { name: string; price: number; tag: string; tone: string; weapon: string; rarity: string };
const cases: CaseItem[] = [
  { name: "PURPLE HAZE", price: 149, tag: "ХИТ", tone: "violet", weapon: "AK-47", rarity: "ТАЙНОЕ" },
  { name: "NIGHT OPS", price: 299, tag: "НОВИНКА", tone: "blue", weapon: "AWP", rarity: "ЗАСЕКРЕЧЕННОЕ" },
  { name: "REDLINE", price: 499, tag: "ПОПУЛЯРНОЕ", tone: "red", weapon: "M4A1-S", rarity: "ТАЙНОЕ" },
  { name: "GOLD RUSH", price: 799, tag: "ПРЕМИУМ", tone: "gold", weapon: "Desert Eagle", rarity: "ТАЙНОЕ" },
  { name: "CYBER SPORT", price: 199, tag: "CS2", tone: "cyan", weapon: "USP-S", rarity: "ЗАСЕКРЕЧЕННОЕ" },
  { name: "SHADOW", price: 99, tag: "СТАРТ", tone: "slate", weapon: "Glock-18", rarity: "АРМИИ" },
  { name: "PHANTOM", price: 349, tag: "ВЫБОР", tone: "violet", weapon: "M4A4", rarity: "ТАЙНОЕ" },
  { name: "ELITE", price: 999, tag: "ЭЛИТА", tone: "gold", weapon: "AWP", rarity: "ТАЙНОЕ" },
];

const liveDrops = [
  { user: "s1mple_fan", item: "AWP | Неонуар", value: "₽ 8 420", tone: "pink" },
  { user: "vlad_cs", item: "AK-47 | Императрица", value: "₽ 5 180", tone: "gold" },
  { user: "zero", item: "Karambit | Ав计отрон", value: "₽ 24 900", tone: "blue" },
  { user: "m1rage", item: "M4A1-S | Поток", value: "₽ 2 760", tone: "violet" },
];

function Brand() {
  return <div className="brand"><span className="brand-mark">C</span><span>CASE<span>UP</span></span></div>;
}

function CaseArtwork({ item }: { item: CaseItem }) {
  return <div className={`case-art ${item.tone}`}>
    <div className="art-glow" />
    <div className="case-cube"><div className="cube-top" /><div className="cube-front"><span>CS2</span><b>{item.weapon}</b></div><div className="cube-side" /></div>
    <div className="art-scan" />
  </div>;
}

export default function Home() {
  const [active, setActive] = useState("Все кейсы");
  const [query, setQuery] = useState("");
  const [opened, setOpened] = useState<CaseItem | null>(null);
  const [balance] = useState("1 250,00");
  const filtered = useMemo(() => cases.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) && (active === "Все кейсы" || (active === "Популярные" ? ["ХИТ", "ПОПУЛЯРНОЕ", "ВЫБОР"].includes(item.tag) : active === "Новинки" ? item.tag === "НОВИНКА" : item.price < 200))), [active, query]);

  return <main className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <div className="topbar-inner">
        <Brand />
        <nav className="main-nav">
          <a className="nav-active" href="#cases">КЕЙСЫ</a><a href="#battles">БАТТЛЫ</a><a href="#upgrade">АПГРЕЙД</a><a href="/assembly">СБОРКА</a><a href="#contracts">КОНТРАКТЫ</a>
        </nav>
        <div className="header-actions"><button className="icon-btn" aria-label="Уведомления">♧</button><button className="balance"><span className="coin">₽</span>{balance}<b>+</b></button><button className="profile"><span className="avatar">C</span><span className="profile-label">ПРОФИЛЬ</span><span className="chevron">⌄</span></button></div>
      </div>
    </header>

    <section className="hero wrap">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse-dot" /> CASE OPENING PLATFORM <i /> CS2</div>
        <h1>ТВОЯ ИГРА.<br /><span>ТВОЙ ДРОП.</span></h1>
        <p>Открывай кейсы. Забирай редкие скины.<br />Покажи, на что способен.</p>
        <div className="hero-buttons"><a className="primary-btn" href="#cases">ОТКРЫТЬ КЕЙСЫ <span>↗</span></a><a className="ghost-btn" href="#battles">СМОТРЕТЬ БАТТЛЫ</a></div>
        <div className="hero-stats"><div><b>24 890+</b><span>ОТКРЫТИЙ СЕГОДНЯ</span></div><div><b>1 240</b><span>ИГРОКОВ ОНЛАЙН</span></div><div><b>98.7%</b><span>UPTIME</span></div></div>
      </div>
      <div className="hero-visual"><div className="hero-ring ring-a" /><div className="hero-ring ring-b" /><div className="hero-card"><div className="hero-card-top"><span>CASEUP DROP</span><span className="rarity">★ ★ ★ ★ ★</span></div><div className="hero-weapon"><div className="weapon-aura" /><div className="weapon-silhouette">AK</div><div className="weapon-label">AK-47</div><div className="weapon-skin">NEON RIDER</div></div><div className="hero-card-bottom"><span>LIMITED DROP</span><b>№ 00428</b></div></div><div className="float-chip chip-top">★ РЕДКИЙ ДРОП</div><div className="float-chip chip-bottom"><span className="mini-dot" /> LIVE DROP <b>₽ 24 900</b></div></div>
    </section>

    <section className="ticker"><div className="ticker-track"><span>✦ CASEUP DROP</span><span>CS2 SKINS</span><span>✦ OPEN YOUR LUCK</span><span>UPGRADE YOUR GAME</span><span>✦ CASEUP DROP</span><span>CS2 SKINS</span><span>✦ OPEN YOUR LUCK</span></div></section>

    <section className="wrap live-section"><div className="section-heading"><div><div className="eyebrow">В РЕАЛЬНОМ ВРЕМЕНИ</div><h2>ПОСЛЕДНИЕ <span>ДРОПЫ</span></h2></div><div className="live-indicator"><i /> LIVE FEED</div></div><div className="drop-strip">{liveDrops.map((drop) => <div className="drop-item" key={drop.user}><div className={`drop-icon ${drop.tone}`}>✦</div><div className="drop-info"><b>{drop.item}</b><span>{drop.user}</span></div><strong>{drop.value}</strong></div>)}</div></section>

    <section className="wrap cases-section" id="cases"><div className="section-heading"><div><div className="eyebrow">НАЙДИ СВОЙ ДРОП</div><h2>ВЫБИРАЙ <span>КЕЙС</span></h2></div><div className="case-tools"><label className="search-box">⌕ <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Найти кейс..." /></label><a className="all-link" href="#cases">ВСЕ КЕЙСЫ ↗</a></div></div>
      <div className="filter-row">{["Все кейсы", "Популярные", "Новинки", "До ₽200"].map((filter) => <button key={filter} onClick={() => setActive(filter)} className={active === filter ? "filter active-filter" : "filter"}>{filter}</button>)}</div>
      <div className="case-grid">{filtered.map((item, index) => <article className="case-card" key={item.name}><div className="case-card-head"><span className={`case-tag ${item.tone}`}>{item.tag}</span><span className="case-index">0{index + 1}</span></div><CaseArtwork item={item} /><div className="case-card-body"><div><h3>{item.name}</h3><span>{item.rarity} • CS2</span></div><button className="case-price" onClick={() => setOpened(item)}>₽ {item.price} <span>↗</span></button></div></article>)}</div>
      {filtered.length === 0 && <div className="empty-state">Кейсы не найдены. Попробуй изменить поиск.</div>}
    </section>

    <section className="wrap feature-row" id="battles"><div className="feature-card battle-feature"><div className="feature-eyebrow">СОРЕВНУЙСЯ С ДРУЗЬЯМИ</div><h2>CASE<br /><span>BATTLES</span></h2><p>Кто заберёт больше? Решит только дроп.</p><a href="#battles">СКОРО В CASEUP ↗</a><div className="battle-avatars"><i>1</i><i>2</i><i>3</i><i>+</i></div></div><div className="feature-card upgrade-feature" id="upgrade"><div className="feature-eyebrow">РИСКНИ И УМНОЖЬ</div><h2>UPGRADE<br /><span>YOUR SKIN</span></h2><p>Повысь ценность предмета и испытай удачу.</p><a href="#upgrade">СКОРО В CASEUP ↗</a><div className="upgrade-orbit"><div>2.5<span>×</span></div></div></div></section>

    <section className="wrap bottom-banner" id="contracts"><div><div className="eyebrow">ТВОЙ СЛЕДУЮЩИЙ ДРОП ЖДЁТ</div><h2>ГОТОВ <span>ИГРАТЬ?</span></h2><p>Выбери кейс и начни свою коллекцию.</p></div><a href="#cases" className="primary-btn">В КАТАЛОГ <span>↗</span></a></section>
    <footer className="footer wrap"><Brand /><span>© 2026 CASEUP. НЕЗАВИСИМЫЙ ПРОЕКТ.</span><div><a href="#terms">ПРАВИЛА</a><a href="#support">ПОДДЕРЖКА</a><a href="#fair">FAIR PLAY</a></div></footer>

    {opened && <div className="modal-backdrop" onClick={() => setOpened(null)}><div className="open-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setOpened(null)}>×</button><div className="eyebrow">ПРЕДПРОСМОТР КЕЙСА</div><CaseArtwork item={opened} /><h2>{opened.name}</h2><p>Демонстрационный интерфейс. Реальное открытие и списание средств пока не подключены.</p><button className="primary-btn modal-action" onClick={() => setOpened(null)}>ПОНЯТНО</button></div></div>}
  </main>;
}
