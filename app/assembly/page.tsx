"use client";

import { useEffect, useMemo, useState } from "react";
import "./assembly.css";

type PartKey = "barrel" | "body" | "grip" | "magazine" | "stock";
type Skin = { id: string; name: string; price: number; color: string; accent: string };
type TargetItem = { id: string; name: string; weapon: string; skin: string; imageUrl: string | null; rarity: string; price: string };
const parts: { id: PartKey; title: string; skins: Skin[] }[] = [
  { id: "barrel", title: "Ствол", skins: [
    { id: "b1", name: "Неоновый импульс", price: 420, color: "#31c7c7", accent: "#ff9d4d" },
    { id: "b2", name: "Красная линия", price: 280, color: "#b83245", accent: "#f2c5a2" },
    { id: "b3", name: "Графит", price: 160, color: "#4b5360", accent: "#aeb7c2" },
  ]},
  { id: "body", title: "Корпус", skins: [
    { id: "r1", name: "Аквамариновая месть", price: 1609, color: "#28b8b2", accent: "#f18b45" },
    { id: "r2", name: "Императрица", price: 1240, color: "#9b3154", accent: "#f2c36d" },
    { id: "r3", name: "Красный глянец", price: 790, color: "#bd343c", accent: "#f1d5b5" },
  ]},
  { id: "grip", title: "Рукоять", skins: [
    { id: "g1", name: "Песчаная буря", price: 190, color: "#a57a4c", accent: "#e7c68b" },
    { id: "g2", name: "Тёмный лес", price: 130, color: "#52684c", accent: "#b7c58c" },
    { id: "g3", name: "Углерод", price: 90, color: "#343943", accent: "#8e9aa8" },
  ]},
  { id: "magazine", title: "Магазин", skins: [
    { id: "m1", name: "Токсичность", price: 350, color: "#a9a33b", accent: "#e9dc75" },
    { id: "m2", name: "Сапфир", price: 270, color: "#3479ad", accent: "#9dd9f5" },
    { id: "m3", name: "Чёрный матовый", price: 120, color: "#343943", accent: "#9da5af" },
  ]},
  { id: "stock", title: "Приклад", skins: [
    { id: "s1", name: "Золотая спираль", price: 510, color: "#b48a3e", accent: "#f5d47a" },
    { id: "s2", name: "Красное дерево", price: 340, color: "#814a3e", accent: "#d49a73" },
    { id: "s3", name: "Тактический", price: 180, color: "#414852", accent: "#aab5bf" },
  ]},
];
const initial: Record<PartKey, string> = { barrel: "b1", body: "r1", grip: "g1", magazine: "m1", stock: "s1" };
const money = (n: number) => "₽ " + n.toLocaleString("ru-RU");
const formatPrice = (v: string) => money(Number(v) / 100);

export default function AssemblyPage() {
  const [selected, setSelected] = useState<PartKey>("body");
  const [chosen, setChosen] = useState(initial);
  const [step, setStep] = useState<"build" | "exchange">("build");
  const [targets, setTargets] = useState<TargetItem[]>([]);
  const [catalogState, setCatalogState] = useState<"loading" | "ready" | "empty" | "error">("loading");
  const [selectedTarget, setSelectedTarget] = useState("");
  const [exchangeEnabled, setExchangeEnabled] = useState(false);
  const [exchangeMessage, setExchangeMessage] = useState("");

  const current = useMemo(() => Object.fromEntries(parts.map(p => [p.id, p.skins.find(s => s.id === chosen[p.id])!])) as Record<PartKey, Skin>, [chosen]);
  const total = parts.reduce((sum, p) => sum + current[p.id].price, 0);
  const target = targets.find(item => item.id === selectedTarget);

  useEffect(() => {
    let active = true;
    fetch("/api/assembly/catalog", { cache: "no-store" })
      .then(async response => {
        if (!response.ok) throw new Error("catalog");
        return response.json();
      })
      .then(data => {
        if (!active) return;
        const list = Array.isArray(data.items) ? data.items : [];
        setTargets(list);
        setExchangeEnabled(Boolean(data.exchangeEnabled));
        setCatalogState(list.length ? "ready" : "empty");
      })
      .catch(() => { if (active) setCatalogState("error"); });
    return () => { active = false; };
  }, []);

  const setSkin = (id: string) => setChosen(old => ({ ...old, [selected]: id }));
  const goToExchange = () => { setStep("exchange"); setExchangeMessage(""); };

  return <main className="assembly-page">
    <header className="assembly-header">
      <a className="assembly-brand" href="/">CASE<span>UP</span></a>
      <nav><a href="/">Кейсы</a><a href="/#battles">Баттлы</a><a className="active" href="/assembly">Сборка и обмен</a></nav>
      <div className="assembly-wallet">CASEUP WORKSHOP <b>CS2</b></div>
    </header>
    <section className="assembly-wrap">
      <div className="assembly-heading"><div><span className="assembly-kicker">CASEUP WORKSHOP / CS2</span><h1>{step === "build" ? <>СОБЕРИ СВОЙ <em>AK-47</em></> : <>ВЫБЕРИ <em>ОБМЕН</em></>}</h1><p>{step === "build" ? "Скомбинируй внешний вид пяти деталей, затем подбери целый скин для обмена." : "Подбери реальный цельный AK-47 из каталога по оценке твоей сборки."}</p></div><span className="assembly-step">{step === "build" ? "01 / 02 • СБОРКА" : "02 / 02 • ОБМЕН"}</span></div>
      <div className="assembly-progress"><span className={step === "build" ? "progress-active" : "progress-done"}>01 СБОРКА</span><i/><span className={step === "exchange" ? "progress-active" : ""}>02 ОБМЕН</span></div>
      {step === "build" ? <div className="assembly-layout">
        <section className="weapon-stage">
          <div className="stage-top"><span>ПРЕДПРОСМОТР КОМБИНАЦИИ</span><span className="stage-live"><i/> LIVE PREVIEW</span></div>
          <div className="weapon-canvas"><div className="weapon-glow"/>
            <svg className="ak-svg" viewBox="0 0 760 300" role="img" aria-label="Предпросмотр собранного AK-47">
              <defs>{parts.map(p => <linearGradient key={p.id} id={"grad-"+p.id} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={current[p.id].accent}/><stop offset="42%" stopColor={current[p.id].color}/><stop offset="100%" stopColor="#171a22"/></linearGradient>)}<filter id="gunShadow"><feGaussianBlur stdDeviation="7"/></filter></defs>
              <ellipse cx="390" cy="228" rx="300" ry="17" fill="#000" opacity=".55" filter="url(#gunShadow)"/>
              <g className={selected==="stock"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("stock")}><path d="M75 91 L174 91 L193 112 L181 154 L95 154 L63 132 Z" fill="url(#grad-stock)" stroke={current.stock.accent} strokeWidth="3"/><path d="M87 102 L158 102 L170 116 L158 139 L100 139 Z" fill={current.stock.color} opacity=".7"/><path d="M100 110 L153 110" stroke={current.stock.accent} strokeWidth="5" strokeLinecap="round"/></g>
              <g className={selected==="barrel"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("barrel")}><path d="M460 102 L692 102 L715 111 L715 128 L692 137 L460 137 Z" fill="url(#grad-barrel)" stroke={current.barrel.accent} strokeWidth="3"/><path d="M490 107 L665 107 L665 132 L490 132 Z" fill={current.barrel.color} opacity=".55"/><path d="M692 106 L715 111 L715 128 L692 133 Z" fill="#202630" stroke={current.barrel.accent} strokeWidth="2"/></g>
              <g className={selected==="body"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("body")}><path d="M170 91 L470 91 L493 107 L486 151 L458 167 L202 167 L177 147 Z" fill="url(#grad-body)" stroke={current.body.accent} strokeWidth="3"/><path d="M194 101 L450 101 L464 114 L451 144 L208 149 L191 132 Z" fill={current.body.color} opacity=".6"/><path d="M225 110 L425 110" stroke={current.body.accent} strokeWidth="5"/><path d="M244 127 L390 127" stroke="#fff" strokeWidth="2" opacity=".4"/><circle cx="414" cy="136" r="7" fill="#171a22" stroke={current.body.accent} strokeWidth="3"/><path d="M271 167 L281 193 L337 193 L350 167" fill="#343a43" stroke={current.body.accent} strokeWidth="3"/></g>
              <g className={selected==="grip"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("grip")}><path d="M378 160 L438 160 L426 231 L399 248 L374 235 L385 185 Z" fill="url(#grad-grip)" stroke={current.grip.accent} strokeWidth="3"/><path d="M391 181 L423 181 L411 224 L394 231" fill="none" stroke={current.grip.accent} strokeWidth="3"/></g>
              <g className={selected==="magazine"?"gun-part chosen-part":"gun-part"} onClick={()=>setSelected("magazine")}><path d="M291 164 L367 164 L377 199 L367 267 L343 281 L309 257 L298 203 Z" fill="url(#grad-magazine)" stroke={current.magazine.accent} strokeWidth="3"/><path d="M306 183 L358 183 L362 205 L352 253 L337 264 L319 247 Z" fill={current.magazine.color} opacity=".65"/><path d="M315 194 L354 194 M315 207 L352 207 M319 220 L349 220 M325 233 L345 233" stroke={current.magazine.accent} strokeWidth="3"/></g>
            </svg><div className="part-hint">НАЖМИ НА ДЕТАЛЬ ОРУЖИЯ, ЧТОБЫ ВЫБРАТЬ ЕЁ</div>
          </div>
          <div className="part-tabs">{parts.map((p,i)=><button key={p.id} onClick={()=>setSelected(p.id)} className={selected===p.id?"part-tab selected":"part-tab"}><span>0{i+1}</span><b>{p.title}</b><small>{current[p.id].name}</small><i>↗</i></button>)}</div>
        </section>
        <aside className="skin-panel">
          <div className="skin-panel-head"><div><span className="assembly-kicker">ВЫБОР КОМПОНЕНТА</span><h2>{parts.find(p=>p.id===selected)?.title}</h2></div><span className="skin-count">3 ВАРИАНТА</span></div>
          <div className="skin-options">{parts.find(p=>p.id===selected)!.skins.map((skin,i)=><button key={skin.id} className={chosen[selected]===skin.id?"skin-option picked":"skin-option"} onClick={()=>setSkin(skin.id)}><span className="skin-thumb" style={{background:"linear-gradient(135deg,"+skin.accent+","+skin.color+")"}}><i>✦</i></span><span className="skin-name"><b>{skin.name}</b><small>Деталь • Вариант {i+1}</small></span><strong>{money(skin.price)}</strong><span className="skin-check">{chosen[selected]===skin.id?"✓":"+"}</span></button>)}</div>
          <div className="assembly-summary"><div className="summary-title">ТВОЯ КОМБИНАЦИЯ <span>5 / 5</span></div>{parts.map(p=><div className="summary-line" key={p.id}><span>{p.title}</span><b>{current[p.id].name}</b><strong>{money(current[p.id].price)}</strong></div>)}<div className="summary-total"><span>ОЦЕНКА СБОРКИ*</span><b>{money(total)}</b></div><button className="assemble-button" onClick={goToExchange}>ПЕРЕЙТИ К ОБМЕНУ <span>↗</span></button><small className="assembly-note">*Демо-оценка визуальных компонентов, не баланс и не стоимость реальных Steam-предметов.</small></div>
        </aside>
      </div> : <section className="exchange-layout">
        <div className="exchange-main">
          <div className="exchange-head"><div><span className="assembly-kicker">ЦЕЛЕВОЙ ПРЕДМЕТ</span><h2>ВЫБЕРИ ЦЕЛЬНЫЙ AK-47</h2></div><span className="skin-count">{targets.length} В КАТАЛОГЕ</span></div>
          {catalogState === "loading" && <div className="catalog-state">Загружаем каталог скинов…</div>}
          {catalogState === "error" && <div className="catalog-state">Не удалось загрузить каталог. Проверь подключение базы данных.</div>}
          {catalogState === "empty" && <div className="catalog-state">В базе пока нет активных скинов AK-47. Добавь предметы в каталог CASEUP — они появятся здесь автоматически.</div>}
          {catalogState === "ready" && <div className="target-grid">{targets.map(item=><button key={item.id} className={selectedTarget===item.id?"target-card target-selected":"target-card"} onClick={()=>{setSelectedTarget(item.id);setExchangeMessage("");}}>{item.imageUrl?<img src={item.imageUrl} alt={item.name}/>:<div className="target-placeholder">AK-47</div>}<b>{item.name}</b><small>{item.rarity || "CS2 SKIN"}</small><strong>{formatPrice(item.price)}</strong><span>{selectedTarget===item.id?"ВЫБРАНО":"ВЫБРАТЬ"}</span></button>)}</div>}
          <div className="exchange-footnote">Показываются только активные позиции AK-47 из базы каталога CASEUP. Цена берётся из записи предмета.</div>
        </div>
        <aside className="exchange-side">
          <span className="assembly-kicker">ПАРАМЕТРЫ ОБМЕНА</span><h2>ТВОЯ СБОРКА</h2>
          {parts.map(p=><div className="summary-line" key={p.id}><span>{p.title}</span><b>{current[p.id].name}</b><strong>{money(current[p.id].price)}</strong></div>)}
          <div className="summary-total"><span>ОЦЕНОЧНАЯ СТОИМОСТЬ</span><b>{money(total)}</b></div>
          {target && <div className="target-quote"><span>ВЫБРАННЫЙ ПРЕДМЕТ</span><b>{target.name}</b><strong>{formatPrice(target.price)}</strong><small>{Number(target.price)/100 <= total ? "Цена в пределах демо-оценки" : "Потребуется доплата (расчёт предварительный)"}</small></div>}
          <button className="assemble-button" disabled={!target || !exchangeEnabled} onClick={()=>setExchangeMessage("Обмен недоступен: сначала подключите авторизацию Steam, проверку принадлежащих игроку предметов и сервис безопасной передачи трейдов.")}>ПОДТВЕРДИТЬ ОБМЕН <span>↗</span></button>
          <button className="back-button" onClick={()=>setStep("build")}>← ИЗМЕНИТЬ СБОРКУ</button>
          {exchangeMessage && <p className="assembly-message">{exchangeMessage}</p>}
          <div className="exchange-warning">Сейчас доступен просмотр каталога и расчёт предварительной стоимости. Реальное списание, приём и выдача предметов выключены до подключения Steam Trade API/поставщика и авторизации.</div>
        </aside>
      </section>}
    </section>
  </main>;
}
