"use client";

import { useMemo, useState } from "react";
import "./assembly.css";

type PartKey = "barrel" | "body" | "grip" | "magazine" | "stock";
type Skin = { id: string; name: string; price: number; color: string; accent: string };
const parts: { id: PartKey; title: string; subtitle: string; skins: Skin[] }[] = [
  { id: "barrel", title: "Ствол", subtitle: "Barrel", skins: [
    { id: "b1", name: "Неоновый импульс", price: 420, color: "#31c7c7", accent: "#ff9d4d" },
    { id: "b2", name: "Красная линия", price: 280, color: "#b83245", accent: "#f2c5a2" },
    { id: "b3", name: "Графит", price: 160, color: "#4b5360", accent: "#aeb7c2" },
  ]},
  { id: "body", title: "Корпус", subtitle: "Receiver", skins: [
    { id: "r1", name: "Аквамариновая месть", price: 1609, color: "#28b8b2", accent: "#f18b45" },
    { id: "r2", name: "Императрица", price: 1240, color: "#9b3154", accent: "#f2c36d" },
    { id: "r3", name: "Красный глянец", price: 790, color: "#bd343c", accent: "#f1d5b5" },
  ]},
  { id: "grip", title: "Рукоять", subtitle: "Grip", skins: [
    { id: "g1", name: "Песчаная буря", price: 190, color: "#a57a4c", accent: "#e7c68b" },
    { id: "g2", name: "Тёмный лес", price: 130, color: "#52684c", accent: "#b7c58c" },
    { id: "g3", name: "Углерод", price: 90, color: "#343943", accent: "#8e9aa8" },
  ]},
  { id: "magazine", title: "Магазин", subtitle: "Magazine", skins: [
    { id: "m1", name: "Токсичность", price: 350, color: "#a9a33b", accent: "#e9dc75" },
    { id: "m2", name: "Сапфир", price: 270, color: "#3479ad", accent: "#9dd9f5" },
    { id: "m3", name: "Чёрный матовый", price: 120, color: "#343943", accent: "#9da5af" },
  ]},
  { id: "stock", title: "Приклад", subtitle: "Stock", skins: [
    { id: "s1", name: "Золотая спираль", price: 510, color: "#b48a3e", accent: "#f5d47a" },
    { id: "s2", name: "Красное дерево", price: 340, color: "#814a3e", accent: "#d49a73" },
    { id: "s3", name: "Тактический", price: 180, color: "#414852", accent: "#aab5bf" },
  ]},
];
const initial: Record<PartKey, string> = { barrel: "b1", body: "r1", grip: "g1", magazine: "m1", stock: "s1" };
const money = (n: number) => "₽ " + n.toLocaleString("ru-RU");

export default function AssemblyPage() {
  const [selected, setSelected] = useState<PartKey>("body");
  const [chosen, setChosen] = useState(initial);
  const [message, setMessage] = useState("");
  const current = useMemo(() => Object.fromEntries(parts.map(p => [p.id, p.skins.find(s => s.id === chosen[p.id])!])) as Record<PartKey, Skin>, [chosen]);
  const total = parts.reduce((sum, p) => sum + current[p.id].price, 0);
  const setSkin = (id: string) => { setChosen(old => ({ ...old, [selected]: id })); setMessage(""); };

  return <main className="assembly-page">
    <header className="assembly-header">
      <a className="assembly-brand" href="/">CASE<span>UP</span></a>
      <nav><a href="/">Кейсы</a><a href="/#battles">Баттлы</a><a className="active" href="/assembly">Сборка оружия</a></nav>
      <div className="assembly-wallet">БАЛАНС <b>₽ 1 250</b></div>
    </header>
    <section className="assembly-wrap">
      <div className="assembly-heading"><div><span className="assembly-kicker">CASEUP WORKSHOP / CS2</span><h1>СОБЕРИ СВОЙ <em>AK-47</em></h1><p>Выбирай скин каждой детали и создай собственную комбинацию.</p></div><span className="assembly-step">01 / 03&nbsp; • &nbsp;СБОРКА</span></div>
      <div className="assembly-layout">
        <section className="weapon-stage">
          <div className="stage-top"><span>ПРЕДПРОСМОТР МОДЕЛИ</span><span className="stage-live"><i/> LIVE PREVIEW</span></div>
          <div className="weapon-canvas">
            <div className="weapon-glow"/>
            <svg className="ak-svg" viewBox="0 0 760 300" role="img" aria-label="Собранный AK-47 из пяти выбираемых частей">
              <defs>
                {parts.map(p => <linearGradient key={p.id} id={"grad-"+p.id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={current[p.id].accent}/><stop offset="42%" stopColor={current[p.id].color}/><stop offset="100%" stopColor="#171a22"/></linearGradient>)}
                <filter id="gunShadow"><feGaussianBlur stdDeviation="7"/></filter>
              </defs>
              <ellipse cx="390" cy="228" rx="300" ry="17" fill="#000" opacity=".55" filter="url(#gunShadow)"/>
              <g className={selected==="stock"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("stock")}>
                <path d="M75 91 L174 91 L193 112 L181 154 L95 154 L63 132 Z" fill={"url(#grad-stock)"} stroke={current.stock.accent} strokeWidth="3"/>
                <path d="M87 102 L158 102 L170 116 L158 139 L100 139 Z" fill={current.stock.color} opacity=".7"/>
                <path d="M100 110 L153 110" stroke={current.stock.accent} strokeWidth="5" strokeLinecap="round"/>
                <path d="M79 91 L65 132 L89 151" fill="none" stroke="#e8e8e8" opacity=".2" strokeWidth="4"/>
              </g>
              <g className={selected==="barrel"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("barrel")}>
                <path d="M460 102 L692 102 L715 111 L715 128 L692 137 L460 137 Z" fill={"url(#grad-barrel)"} stroke={current.barrel.accent} strokeWidth="3"/>
                <path d="M490 107 L665 107 L665 132 L490 132 Z" fill={current.barrel.color} opacity=".55"/>
                <path d="M692 106 L715 111 L715 128 L692 133 Z" fill="#202630" stroke={current.barrel.accent} strokeWidth="2"/>
                <path d="M704 113 L704 126" stroke={current.barrel.accent} strokeWidth="3"/>
              </g>
              <g className={selected==="body"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("body")}>
                <path d="M170 91 L470 91 L493 107 L486 151 L458 167 L202 167 L177 147 Z" fill={"url(#grad-body)"} stroke={current.body.accent} strokeWidth="3"/>
                <path d="M194 101 L450 101 L464 114 L451 144 L208 149 L191 132 Z" fill={current.body.color} opacity=".6"/>
                <path d="M225 110 L425 110" stroke={current.body.accent} strokeWidth="5" opacity=".9"/>
                <path d="M244 127 L390 127" stroke="#fff" strokeWidth="2" opacity=".4"/>
                <path d="M448 92 L470 91 L493 107 L486 151 L461 164" fill="none" stroke="#20252e" strokeWidth="5"/>
                <circle cx="414" cy="136" r="7" fill="#171a22" stroke={current.body.accent} strokeWidth="3"/>
                <path d="M271 167 L281 193 L337 193 L350 167" fill="#343a43" stroke={current.body.accent} strokeWidth="3"/>
              </g>
              <g className={selected==="grip"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("grip")}>
                <path d="M378 160 L438 160 L426 231 L399 248 L374 235 L385 185 Z" fill={"url(#grad-grip)"} stroke={current.grip.accent} strokeWidth="3"/>
                <path d="M391 181 L423 181 L411 224 L394 231" fill="none" stroke={current.grip.accent} strokeWidth="3" opacity=".7"/>
              </g>
              <g className={selected==="magazine"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("magazine")}>
                <path d="M291 164 L367 164 L377 199 L367 267 L343 281 L309 257 L298 203 Z" fill={"url(#grad-magazine)"} stroke={current.magazine.accent} strokeWidth="3"/>
                <path d="M306 183 L358 183 L362 205 L352 253 L337 264 L319 247 Z" fill={current.magazine.color} opacity=".65"/>
                <path d="M315 194 L354 194 M315 207 L352 207 M319 220 L349 220 M325 233 L345 233" stroke={current.magazine.accent} strokeWidth="3" opacity=".75"/>
              </g>
            </svg>
            <div className="part-hint">НАЖМИ НА ДЕТАЛЬ ОРУЖИЯ, ЧТОБЫ ВЫБРАТЬ ЕЁ</div>
          </div>
          <div className="part-tabs">{parts.map((p,i)=><button key={p.id} onClick={()=>setSelected(p.id)} className={selected===p.id?"part-tab selected":"part-tab"}><span>0{i+1}</span><b>{p.title}</b><small>{current[p.id].name}</small><i>↗</i></button>)}</div>
        </section>
        <aside className="skin-panel">
          <div className="skin-panel-head"><div><span className="assembly-kicker">ВЫБОР КОМПОНЕНТА</span><h2>{parts.find(p=>p.id===selected)?.title}</h2></div><span className="skin-count">3 ВАРИАНТА</span></div>
          <div className="skin-options">{parts.find(p=>p.id===selected)!.skins.map((skin,i)=><button key={skin.id} className={chosen[selected]===skin.id?"skin-option picked":"skin-option"} onClick={()=>setSkin(skin.id)}><span className="skin-thumb" style={{background:"linear-gradient(135deg,"+skin.accent+","+skin.color+")"}}><i>✦</i></span><span className="skin-name"><b>{skin.name}</b><small>{parts.find(p=>p.id===selected)?.subtitle} • Вариант {i+1}</small></span><strong>{money(skin.price)}</strong><span className="skin-check">{chosen[selected]===skin.id?"✓":"+"}</span></button>)}</div>
          <div className="assembly-summary"><div className="summary-title">ТВОЯ СБОРКА <span>5 / 5</span></div>{parts.map(p=><div className="summary-line" key={p.id}><span>{p.title}</span><b>{current[p.id].name}</b><strong>{money(current[p.id].price)}</strong></div>)}<div className="summary-total"><span>ИТОГО</span><b>{money(total)}</b></div><button className="assemble-button" onClick={()=>setMessage("Сборка готова к проверке. Реальная выдача предмета подключается после интеграции инвентаря и Steam.")}>СОБРАТЬ ОРУЖИЕ <span>↗</span></button>{message&&<p className="assembly-message">{message}</p>}<small className="assembly-note">Демонстрационные варианты и цены. Реальная выдача и списание предметов пока не подключены.</small></div>
        </aside>
      </div>
    </section>
  </main>;
}
