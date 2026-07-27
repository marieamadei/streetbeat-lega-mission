"use client";

/* eslint-disable @next/next/no-img-element -- Official brand assets are served unchanged. */
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${publicBasePath}${path}`;

type Tone = "alert" | "risk" | "opportunity" | "action";

type Insight = {
  id: string;
  kind: string;
  tone: Tone;
  title: string;
  detail: string;
  action: string;
  owner: string;
  when: string;
  source: string;
  confidence: string;
};

type View = {
  label: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  kpis: Array<{ label: string; value: string; delta: string; tone?: "good" | "warn" | "neutral" }>;
  insights: Insight[];
};

const views: Record<string, View> = {
  overview: {
    label: "Panoramica",
    shortLabel: "Executive view",
    eyebrow: "MISSION CONTROL",
    title: "Quattro decisioni meritano attenzione oggi.",
    description:
      "Una vista trasversale collega domanda, capacità, territorio, qualità e sostenibilità. Ogni segnale porta a una prossima azione verificabile.",
    kpis: [
      { label: "Persone accompagnate", value: "1.405", delta: "+10% vs 2024", tone: "good" },
      { label: "Seguite sul territorio", value: "1.120", delta: "+12%", tone: "good" },
      { label: "Soddisfazione servizi", value: "90,32", delta: "+1,74 punti", tone: "good" },
      { label: "Donatori attivi", value: "469.460", delta: "+2,4%", tone: "good" },
    ],
    insights: [
      {
        id: "diagnostic-wait",
        kind: "ALERT",
        tone: "alert",
        title: "La prima valutazione richiede ora 12,1 mesi",
        detail:
          "Il tempo medio è quasi raddoppiato rispetto ai 6,1 mesi del 2024. Il segnale va scomposto tra capacità interna, autorizzazioni e passaggi di presa in carico.",
        action: "Prepara tre scenari di recupero",
        owner: "Direzione Sanitaria · Centro Diagnostico",
        when: "Entro 5 giorni",
        source: "Bilancio Sociale 2025 · p. 55",
        confidence: "Alta · dato pubblico verificato",
      },
      {
        id: "intensive-wait",
        kind: "RISCHIO",
        tone: "risk",
        title: "592 persone attendono un trattamento intensivo",
        detail:
          "L’attesa media scende a 26,4 mesi, ma la lista cresce. Capacità, priorità e alternative territoriali devono essere lette insieme.",
        action: "Apri il piano capacità",
        owner: "Direzione Tecnico-Scientifica · Centri",
        when: "Prima del prossimo gate",
        source: "Bilancio Sociale 2025 · pp. 55–56",
        confidence: "Alta · dato pubblico verificato",
      },
      {
        id: "territorial-signals",
        kind: "OPPORTUNITÀ",
        tone: "opportunity",
        title: "Le nuove segnalazioni territoriali crescono del 45%",
        detail:
          "Il 63% è diventato un progetto entro l’anno. Le segnalazioni ancora in valutazione possono diventare una coda operativa con owner e prossima azione.",
        action: "Attiva i follow-up territoriali",
        owner: "Direzione Attività Territoriali",
        when: "Questa settimana",
        source: "Bilancio Sociale 2025 · pp. 68–69",
        confidence: "Alta · dato pubblico verificato",
      },
      {
        id: "five-per-thousand",
        kind: "NEXT BEST ACTION",
        tone: "action",
        title: "Più firme 5×1000, ma meno valore riconosciuto",
        detail:
          "Le firme crescono del 4,5%, mentre il valore scende dello 0,6%. La decurtazione stimata di €1,4M richiede una previsione aggiornata e fonti alternative.",
        action: "Aggiorna forecast e diversificazione",
        owner: "Fundraising · Finance",
        when: "Entro il prossimo forecast",
        source: "Bilancio Sociale 2025 · pp. 136–139",
        confidence: "Alta · dato pubblico verificato",
      },
    ],
  },
  journeys: {
    label: "Persone & percorsi",
    shortLabel: "Progetto di Vita",
    eyebrow: "CARE CONTINUITY",
    title: "Il percorso diventa leggibile prima che si interrompa.",
    description:
      "Dalla segnalazione al Progetto di Vita: attese, completezza, passaggi di responsabilità e continuità territoriale in un’unica vista.",
    kpis: [
      { label: "Lista diagnostica", value: "216", delta: "persone in attesa", tone: "warn" },
      { label: "Prima valutazione", value: "12,1 mesi", delta: "+6,0 mesi", tone: "warn" },
      { label: "Intervento precoce", value: "10,5 mesi", delta: "+0,7 mesi", tone: "warn" },
      { label: "Utenti Centro Diagnostico", value: "122", delta: "+14%", tone: "good" },
    ],
    insights: [
      {
        id: "journey-216",
        kind: "ALERT",
        tone: "alert",
        title: "216 persone sono nella lista diagnostica",
        detail:
          "Jarvis ordina la coda per fase, tempo trascorso e dipendenza operativa. I criteri clinici restano ai professionisti competenti.",
        action: "Prepara la vista di revisione",
        owner: "Centro Diagnostico",
        when: "Oggi",
        source: "Bilancio Sociale 2025 · p. 55",
        confidence: "Alta · dato aggregato",
      },
      {
        id: "journey-life-project",
        kind: "NEXT BEST ACTION",
        tone: "action",
        title: "Alcune cartelle non sono ancora pronte per il nuovo Progetto di Vita",
        detail:
          "Scenario dimostrativo: Streetbeat evidenzia campi mancanti, versioni incoerenti e attività non assegnate senza valutare la persona.",
        action: "Genera checklist per case manager",
        owner: "Direzione Sanitaria · ICT",
        when: "Entro 10 giorni",
        source: "Scenario demo · roadmap Saxos 2025–2027",
        confidence: "Dimostrativa · da validare sui sistemi",
      },
      {
        id: "journey-handoffs",
        kind: "RISCHIO",
        tone: "risk",
        title: "Tre passaggi di responsabilità non hanno una conferma",
        detail:
          "Scenario dimostrativo: il percorso incrocia Centro, famiglia e partner territoriale, ma manca una conferma documentata del prossimo step.",
        action: "Assegna owner e scadenza",
        owner: "Case manager · Territorio",
        when: "Entro 48 ore",
        source: "Scenario demo · flusso integrato",
        confidence: "Dimostrativa · regola configurabile",
      },
      {
        id: "journey-early",
        kind: "OPPORTUNITÀ",
        tone: "opportunity",
        title: "Un percorso territoriale può anticipare parte del supporto",
        detail:
          "Scenario dimostrativo: la rete locale dispone di competenze compatibili e può preparare attività complementari durante l’attesa.",
        action: "Valuta il partner locale",
        owner: "Servizio Territoriale",
        when: "Questa settimana",
        source: "Scenario demo · rete enti territoriali",
        confidence: "Media · richiede verifica umana",
      },
    ],
  },
  network: {
    label: "Centri & territorio",
    shortLabel: "Capacity & network",
    eyebrow: "NATIONAL NETWORK",
    title: "Domanda, capacità e prossimità nella stessa geografia.",
    description:
      "Streetbeat collega i cinque centri, le sette sedi territoriali e la rete di enti per vedere dove una risposta può essere più vicina e continua.",
    kpis: [
      { label: "Regioni presidiate", value: "12", delta: "rete nazionale", tone: "neutral" },
      { label: "Attività territoriali", value: "2.169", delta: "+33%", tone: "good" },
      { label: "Enti in relazione", value: "1.354", delta: "+14%", tone: "good" },
      { label: "Fuori provincia", value: "57%", delta: "degli utenti", tone: "warn" },
    ],
    insights: [
      {
        id: "network-distance",
        kind: "RISCHIO",
        tone: "risk",
        title: "Il 57% degli utenti arriva da un’altra provincia",
        detail:
          "La distanza può aumentare il rischio di discontinuità per persona e famiglia. Streetbeat prepara una vista per provenienza, servizio e rete disponibile.",
        action: "Mappa i percorsi più esposti",
        owner: "Direzione Attività Territoriali",
        when: "Entro 7 giorni",
        source: "Bilancio Sociale 2025 · pp. 68–69",
        confidence: "Alta · dato pubblico verificato",
      },
      {
        id: "network-partners",
        kind: "OPPORTUNITÀ",
        tone: "opportunity",
        title: "1.017 enti sono già coinvolti stabilmente nei progetti",
        detail:
          "La rete esistente può essere interrogata per competenze, prossimità, storico e capacità di supporto.",
        action: "Crea la partner shortlist",
        owner: "Sedi Territoriali",
        when: "Oggi",
        source: "Bilancio Sociale 2025 · p. 70",
        confidence: "Alta · dato pubblico verificato",
      },
      {
        id: "network-rome",
        kind: "NEXT BEST ACTION",
        tone: "action",
        title: "Il nuovo Centro nel Lazio richiede competenze prima dell’apertura",
        detail:
          "Scenario dimostrativo: organico, recruiting, Academy e piano servizi mostrano tre ruoli da anticipare nel piano.",
        action: "Apri il workforce brief",
        owner: "Direzione Generale · Risorse Umane",
        when: "Prima del gate di apertura",
        source: "Scenario demo · Piano di Miglioramento 2025–2027",
        confidence: "Media · da validare sul workforce plan",
      },
      {
        id: "network-quality",
        kind: "ALERT",
        tone: "alert",
        title: "Due sedi stanno usando versioni diverse dello stesso protocollo",
        detail:
          "Scenario dimostrativo: il catalogo documentale mostra una versione superata ancora associata a un flusso operativo.",
        action: "Allinea protocollo e conferme",
        owner: "Sistema di Gestione Integrato",
        when: "Entro 72 ore",
        source: "Scenario demo · document management",
        confidence: "Dimostrativa · regola configurabile",
      },
    ],
  },
  evidence: {
    label: "Ricerca & qualità",
    shortLabel: "Evidence to practice",
    eyebrow: "LEARNING SYSTEM",
    title: "L’evidenza diventa pratica, standard e conoscenza condivisa.",
    description:
      "Ricerca applicata, qualità, rischio e documentazione entrano nello stesso ciclo di apprendimento operativo.",
    kpis: [
      { label: "Progetti di ricerca", value: "7", delta: "5 nuovi", tone: "good" },
      { label: "Utenti coinvolti", value: "38", delta: "ricerca interna", tone: "neutral" },
      { label: "Trasferiti in pratica", value: "32", delta: "su 38", tone: "good" },
      { label: "Titoli documentali", value: "38.700", delta: "patrimonio attivo", tone: "neutral" },
    ],
    insights: [
      {
        id: "evidence-transfer",
        kind: "OPPORTUNITÀ",
        tone: "opportunity",
        title: "32 risultati su 38 sono entrati nella pratica riabilitativa",
        detail:
          "I progetti con evidenza sufficiente possono essere confrontati con contesti, prerequisiti e standard di altri centri.",
        action: "Prepara l’evidence pack",
        owner: "Centro di Ricerca · Direzione Tecnico-Scientifica",
        when: "Entro 2 settimane",
        source: "Bilancio Sociale 2025 · pp. 82–84",
        confidence: "Alta · dato pubblico verificato",
      },
      {
        id: "evidence-adverse",
        kind: "RISCHIO",
        tone: "risk",
        title: "Gli eventi avversi medi sono passati da 2,2 a 5,8",
        detail:
          "Il dato richiede contesto e non implica una causa. Jarvis prepara pattern, luoghi e fattori ricorrenti per la revisione del Risk Manager.",
        action: "Prepara la revisione rischio",
        owner: "Risk Management",
        when: "Questa settimana",
        source: "Bilancio Sociale 2025 · pp. 72–73",
        confidence: "Alta · interpretazione umana necessaria",
      },
      {
        id: "evidence-docs",
        kind: "NEXT BEST ACTION",
        tone: "action",
        title: "La conoscenza rilevante può arrivare prima al professionista",
        detail:
          "Scenario dimostrativo: Jarvis recupera evidenze e procedure pertinenti al contesto, sempre con fonte e versione.",
        action: "Configura il knowledge brief",
        owner: "Centro di Documentazione · Academy",
        when: "Pilota in 30 giorni",
        source: "Scenario demo · 38.700 titoli documentali",
        confidence: "Media · richiede indicizzazione",
      },
      {
        id: "evidence-benchmark",
        kind: "ALERT",
        tone: "alert",
        title: "Un indicatore non è confrontabile tra tutti i centri",
        detail:
          "Scenario dimostrativo: definizioni e frequenza di rilevazione non sono uniformi, quindi il benchmark sarebbe fuorviante.",
        action: "Allinea metrica e dizionario dati",
        owner: "Sistema di Gestione · Data owner",
        when: "Prima del prossimo report",
        source: "Scenario demo · data quality rule",
        confidence: "Dimostrativa · da validare",
      },
    ],
  },
  sustainability: {
    label: "Fundraising & sostenibilità",
    shortLabel: "Fundraising & people",
    eyebrow: "MISSION SUSTAINABILITY",
    title: "Risorse, persone e fiducia proteggono la continuità della missione.",
    description:
      "Fundraising, volontariato, investimenti e competenze vengono letti insieme ai bisogni che devono sostenere.",
    kpis: [
      { label: "Donazioni", value: "€72,71M", delta: "2025", tone: "good" },
      { label: "Raccolta digitale", value: "€8,25M", delta: "+15,2%", tone: "good" },
      { label: "Volontari attivi", value: "769", delta: "+16%", tone: "good" },
      { label: "Investimenti", value: "€12,28M", delta: "+46,7%", tone: "warn" },
    ],
    insights: [
      {
        id: "sustainability-regular",
        kind: "OPPORTUNITÀ",
        tone: "opportunity",
        title: "Donatori regolari e sostenitori digitali crescono a doppia cifra",
        detail:
          "Jarvis individua segmenti con maggiore probabilità di conversione, upgrade o rinnovo e prepara il brief per canale.",
        action: "Prepara i segmenti prioritari",
        owner: "Fundraising · Digital Marketing",
        when: "Per la prossima campagna",
        source: "Bilancio Sociale 2025 · pp. 136–140",
        confidence: "Alta · dati pubblici aggregati",
      },
      {
        id: "sustainability-legacy",
        kind: "RISCHIO",
        tone: "risk",
        title: "I lasciti diminuiscono del 18,5%",
        detail:
          "La variabilità richiede scenari e diversificazione, senza confondere oscillazioni annuali con trend strutturali.",
        action: "Aggiorna lo scenario entrate",
        owner: "Fundraising · Finance",
        when: "Entro il prossimo forecast",
        source: "Bilancio Sociale 2025 · pp. 135–140",
        confidence: "Alta · lettura prudente",
      },
      {
        id: "sustainability-suppliers",
        kind: "ALERT",
        tone: "alert",
        title: "712 nuovi fornitori aumentano il carico di controllo",
        detail:
          "Jarvis può collegare contratti, scadenze, criticità e non conformità per far emergere le verifiche prioritarie.",
        action: "Crea la supplier watchlist",
        owner: "Acquisti · Finance · Facility",
        when: "Questa settimana",
        source: "Bilancio Sociale 2025 · pp. 106–109",
        confidence: "Alta · dato pubblico verificato",
      },
      {
        id: "sustainability-volunteers",
        kind: "NEXT BEST ACTION",
        tone: "action",
        title: "La crescita dei volontari può sostenere le nuove aperture",
        detail:
          "Scenario dimostrativo: disponibilità, competenze e territorio vengono abbinati alle attività previste nelle aree di espansione.",
        action: "Prepara il piano di attivazione",
        owner: "Volontariato · Territorio",
        when: "Entro 2 settimane",
        source: "Bilancio Sociale 2025 · pp. 129–134",
        confidence: "Media · richiede dati di disponibilità",
      },
    ],
  },
};

const navIcons: Record<string, string> = {
  overview: "⌂",
  journeys: "◎",
  network: "◇",
  evidence: "◫",
  sustainability: "↗",
};

const chain = [
  ["01", "Bisogno", "stable"],
  ["02", "Valutazione", "attention"],
  ["03", "Progetto", "stable"],
  ["04", "Servizi", "risk"],
  ["05", "Territorio", "attention"],
  ["06", "Impatto", "stable"],
];

export default function DemoClient() {
  const [activeKey, setActiveKey] = useState("overview");
  const activeView = views[activeKey];
  const [selectedId, setSelectedId] = useState(activeView.insights[0].id);
  const [query, setQuery] = useState("");
  const [jarvisAnswer, setJarvisAnswer] = useState(
    "Buongiorno. Ho collegato i segnali pubblici della missione. Quattro decisioni meritano attenzione oggi."
  );
  const [actionStatus, setActionStatus] = useState("");

  const selected = useMemo(
    () => activeView.insights.find((insight) => insight.id === selectedId) ?? activeView.insights[0],
    [activeView, selectedId]
  );

  function changeView(key: string) {
    setActiveKey(key);
    setSelectedId(views[key].insights[0].id);
    setActionStatus("");
    setJarvisAnswer(
      key === "overview"
        ? "Ho aggiornato la vista executive. Le priorità combinano domanda, capacità, territorio e sostenibilità."
        : `Ho aperto ${views[key].label}. Posso spiegare ogni segnale o preparare un brief operativo.`
    );
  }

  function askJarvis(text: string) {
    const normalized = text.toLowerCase();
    if (normalized.includes("font")) {
      setJarvisAnswer(
        `Per il segnale selezionato sto usando: ${selected.source}. Nella soluzione reale mostrerei anche data di aggiornamento, owner del dato e lineage.`
      );
    } else if (normalized.includes("brief") || normalized.includes("prepara")) {
      setJarvisAnswer(
        `Morning brief pronto: 1) ${selected.title}; 2) owner: ${selected.owner}; 3) azione proposta: ${selected.action}; 4) scadenza: ${selected.when}.`
      );
      setActionStatus("Brief preparato e pronto per revisione umana.");
    } else if (normalized.includes("priorit") || normalized.includes("importante")) {
      setJarvisAnswer(
        `${selected.title}. È prioritario perché combina impatto di missione, urgenza e possibilità concreta di azione. La decisione resta a ${selected.owner}.`
      );
    } else {
      setJarvisAnswer(
        `Ho letto la domanda nel contesto “${activeView.label}”. Partirei da “${selected.title}” e preparerei: ${selected.action.toLowerCase()}.`
      );
    }
  }

  function submitQuery(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) return;
    askJarvis(query.trim());
    setQuery("");
  }

  function prepareAction() {
    setActionStatus(`${selected.action}: bozza pronta. Verifica richiesta a ${selected.owner}.`);
    setJarvisAnswer(
      `Ho preparato la bozza per “${selected.action}”. Non è stata eseguita: serve la verifica del responsabile ${selected.owner}.`
    );
  }

  return (
    <main className="demo-shell">
      <aside className="demo-sidebar">
        <Link className="demo-brand" href="/" aria-label="Torna alla presentazione">
          <img src={asset("/assets/streetbeat-logo-dark.svg")} alt="Streetbeat" />
        </Link>
        <div className="demo-client-lockup">
          <span>VISION FOR</span>
          <img src={asset("/assets/lega-logo.png")} alt="Lega del Filo d’Oro" />
        </div>
        <div className="demo-nav-title">MISSION AREAS</div>
        <nav aria-label="Aree della demo">
          {Object.entries(views).map(([key, view]) => (
            <button
              className={activeKey === key ? "active" : ""}
              key={key}
              onClick={() => changeView(key)}
              type="button"
            >
              <i aria-hidden="true">{navIcons[key]}</i>
              <span><b>{view.label}</b><small>{view.shortLabel}</small></span>
              <em aria-hidden="true">›</em>
            </button>
          ))}
        </nav>
        <div className="demo-source-status">
          <div><span>12</span><small>fonti simulate</small></div>
          <i />
          <p>Dati pubblici 2025<br />+ scenari dimostrativi</p>
        </div>
        <div className="demo-user">
          <span>DG</span>
          <div><b>Direzione Generale</b><small>Vista executive</small></div>
          <i>•••</i>
        </div>
      </aside>

      <section className="demo-main">
        <header className="demo-topbar">
          <div>
            <small>STREETBEAT AI / LEGA DEL FILO D’ORO</small>
            <b>Mission & Care Intelligence</b>
          </div>
          <div className="demo-live"><i /> Aggiornato 4 min fa</div>
          <div className="demo-period">2025 / 2026 <span>⌄</span></div>
          <Link href="/">Presentazione ↗</Link>
        </header>

        <div className="demo-content">
          <div className="demo-heading">
            <div>
              <small>{activeView.eyebrow}</small>
              <h1>{activeView.title}</h1>
              <p>{activeView.description}</p>
            </div>
            <span className="demo-public-badge">DEMO · DATI AGGREGATI</span>
          </div>

          <section className="demo-kpis" aria-label="Indicatori principali">
            {activeView.kpis.map((kpi) => (
              <article key={kpi.label}>
                <span>{kpi.label}</span>
                <b>{kpi.value}</b>
                <small className={kpi.tone ?? "neutral"}>{kpi.delta}</small>
                <i aria-hidden="true" />
              </article>
            ))}
          </section>

          <section className="demo-workspace">
            <div className="demo-priorities">
              <div className="demo-section-heading">
                <div><small>AI PRIORITY FEED</small><h2>Opportunità, rischi e prossime azioni</h2></div>
                <span>Ordinate per impatto × urgenza</span>
              </div>
              <div className="demo-insight-grid">
                {activeView.insights.map((insight) => (
                  <button
                    className={`demo-insight ${insight.tone} ${selected.id === insight.id ? "selected" : ""}`}
                    key={insight.id}
                    onClick={() => {
                      setSelectedId(insight.id);
                      setActionStatus("");
                    }}
                    type="button"
                  >
                    <span><i />{insight.kind}</span>
                    <h3>{insight.title}</h3>
                    <p>{insight.detail}</p>
                    <b>{insight.action}<em>→</em></b>
                  </button>
                ))}
              </div>
            </div>

            <div className="demo-chain-card">
              <div className="demo-section-heading">
                <div><small>MISSION CHAIN LIVE</small><h2>Dal bisogno all’impatto</h2></div>
                <span>2 passaggi da presidiare</span>
              </div>
              <div className="demo-chain">
                {chain.map(([number, label, status], index) => (
                  <div className={status} key={number}>
                    <span>{number}</span>
                    <i>{status === "stable" ? "✓" : "!"}</i>
                    <b>{label}</b>
                    {index < chain.length - 1 && <em aria-hidden="true" />}
                  </div>
                ))}
              </div>
              <div className="demo-chain-caption">
                <span><i className="stable" /> stabile</span>
                <span><i className="attention" /> attenzione</span>
                <span><i className="risk" /> rischio</span>
                <button onClick={() => changeView("journeys")} type="button">Apri il percorso →</button>
              </div>
            </div>

            <div className="demo-action-panel">
              <div className={`demo-action-icon ${selected.tone}`}><span>✦</span></div>
              <div className="demo-action-copy">
                <small>AZIONE PREPARATA DA JARVIS</small>
                <h2>{selected.action}</h2>
                <p>{selected.detail}</p>
                <div className="demo-action-meta">
                  <span><small>OWNER</small><b>{selected.owner}</b></span>
                  <span><small>QUANDO</small><b>{selected.when}</b></span>
                  <span><small>FONTE</small><b>{selected.source}</b></span>
                  <span><small>AFFIDABILITÀ</small><b>{selected.confidence}</b></span>
                </div>
              </div>
              <div className="demo-action-buttons">
                <button onClick={() => askJarvis("Quali fonti hai usato?")} type="button">Verifica fonti</button>
                <button className="primary" onClick={prepareAction} type="button">Prepara la bozza →</button>
              </div>
              {actionStatus && <div className="demo-action-status"><i />{actionStatus}</div>}
            </div>
          </section>

          <p className="demo-disclaimer">
            Concept dimostrativo. I dati quantitativi indicati come pubblici provengono
            dal Bilancio Sociale 2025; gli scenari demo sono illustrativi. Streetbeat non
            formula diagnosi né assume decisioni cliniche.
          </p>
        </div>
      </section>

      <aside className="demo-jarvis">
        <header>
          <div className="demo-jarvis-visual" aria-hidden="true">
            <span className="jarvis-ring ring-one" />
            <span className="jarvis-ring ring-two" />
            <img src={asset("/assets/streetbeat-mark-light.svg")} alt="" />
          </div>
          <div><small>ASSISTENTE AI</small><b>Jarvis</b><span><i /> Operativo</span></div>
          <button aria-label="Altre opzioni" type="button">•••</button>
        </header>
        <div className="demo-context">
          <small>CONTESTO ATTIVO</small>
          <b>{activeView.label}</b>
          <span>{selected.kind} · {selected.title}</span>
        </div>
        <div className="demo-chat">
          <div className="demo-message jarvis">
            <span>✦</span>
            <div><small>JARVIS</small><p>{jarvisAnswer}</p></div>
          </div>
          {actionStatus && (
            <div className="demo-message system">
              <i /> <p>{actionStatus}</p>
            </div>
          )}
        </div>
        <div className="demo-suggested">
          <small>PROVA UN ESEMPIO</small>
          <div>
            <button onClick={() => askJarvis("Qual è la priorità principale?")} type="button">
              Priorità principale
            </button>
            <button onClick={() => askJarvis("Prepara il morning brief")} type="button">
              Morning brief
            </button>
            <button onClick={() => askJarvis("Quali fonti hai usato?")} type="button">
              Verifica fonti
            </button>
          </div>
        </div>
        <form className="demo-prompt" onSubmit={submitQuery}>
          <label className="sr-only" htmlFor="jarvis-query">Chiedi a Jarvis</label>
          <input
            id="jarvis-query"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Chiedi a Jarvis…"
            value={query}
          />
          <button aria-label="Invia domanda" type="submit">↑</button>
        </form>
        <p className="demo-jarvis-note">Jarvis può commettere errori. Verifica decisioni e dati critici.</p>
      </aside>
    </main>
  );
}
