/* eslint-disable @next/next/no-img-element -- Official brand and report assets are served unchanged. */
import Link from "next/link";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${publicBasePath}${path}`;

const proof = [
  ["1.405", "persone accompagnate", "+10%"],
  ["1.120", "persone seguite sul territorio", "+12%"],
  ["12", "regioni presidiate", "5 centri · 7 sedi"],
  ["469.460", "donatori attivi", "+2,4%"],
  ["€93,86M", "proventi complessivi", "2025"],
];

const priorities = [
  {
    type: "ALERT",
    title: "La prima valutazione richiede ora 12,1 mesi",
    body: "Il tempo medio è quasi raddoppiato rispetto al 2024. Jarvis distingue capacità interna, autorizzazioni e passaggi che generano attesa.",
    action: "Prepara tre scenari di recupero",
    tone: "alert",
  },
  {
    type: "RISCHIO",
    title: "592 persone attendono un trattamento intensivo",
    body: "Il tempo medio scende a 26,4 mesi, ma la lista cresce. Streetbeat simula capacità, alternative territoriali e impatto dei nuovi posti.",
    action: "Apri il piano capacità",
    tone: "risk",
  },
  {
    type: "OPPORTUNITÀ",
    title: "Le segnalazioni territoriali crescono del 45%",
    body: "Il 63% è diventato un progetto entro l’anno. Le segnalazioni ancora in valutazione diventano una coda operativa assegnabile.",
    action: "Attiva i follow-up",
    tone: "opportunity",
  },
  {
    type: "NEXT BEST ACTION",
    title: "La crescita digitale può stabilizzare la raccolta",
    body: "Donatori regolari e sostenitori digitali crescono a doppia cifra. Jarvis prepara segmenti, messaggi e prossima azione per canale.",
    action: "Prepara il brief fundraising",
    tone: "action",
  },
];

const missionSteps = [
  ["01", "Intercettare", "Bisogni, segnalazioni e accesso"],
  ["02", "Valutare", "Persona, famiglia e contesto"],
  ["03", "Progettare", "Progetto di Vita e piano integrato"],
  ["04", "Accompagnare", "Centri, servizi e territorio"],
  ["05", "Apprendere", "Qualità, ricerca e conoscenza"],
  ["06", "Sostenere", "Comunità, diritti e risorse"],
];

const perspectives = [
  ["DIREZIONE GENERALE", "Mission Control", "Dove serve una decisione oggi e quale impatto protegge?"],
  ["SANITARIA & TECNICO-SCIENTIFICA", "Care & Quality", "Quali percorsi, rischi e standard richiedono revisione?"],
  ["CENTRI & TERRITORIO", "Capacity & Continuity", "Dove domanda, capacità e rete locale non sono allineate?"],
  ["RICERCA & CONOSCENZA", "Evidence to Practice", "Quale evidenza è pronta per diventare pratica condivisa?"],
  ["FUNDRAISING & COMUNICAZIONE", "Sustainability", "Quale relazione o segnale può sostenere la missione?"],
];

const systemSources = [
  "Cartella utente Saxos",
  "CRM sostenitori",
  "Power BI & controllo",
  "Qualità e rischio",
  "HR & formazione",
  "Ricerca e documenti",
  "Finance & acquisti",
  "Reti territoriali",
];

export default function Home() {
  return (
    <main className="marketing-site">
      <nav className="site-nav" aria-label="Navigazione principale">
        <Link className="brand-lockup" href="/" aria-label="Streetbeat">
          <img src={asset("/assets/streetbeat-logo-dark.svg")} alt="Streetbeat" />
        </Link>
        <div className="nav-links">
          <a href="#visione">Visione</a>
          <a href="#valore">Vantaggio AI</a>
          <a href="#prodotto">Prodotto</a>
          <a href="#governance">Governance</a>
        </div>
        <Link className="button button-small button-light" href="/demo">
          Entra nella demo <span aria-hidden="true">↗</span>
        </Link>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="proposal-lockup">
            <span>UNA VISIONE STREETBEAT PER</span>
            <img src={asset("/assets/lega-logo.png")} alt="Lega del Filo d’Oro" />
          </div>
          <h1>
            La missione non si misura soltanto.
            <em> Si guida, ogni giorno.</em>
          </h1>
          <p>
            Dalla prima segnalazione al Progetto di Vita, dai centri ai territori,
            dalla ricerca alla sostenibilità: Streetbeat collega sistemi e segnali,
            rende visibili opportunità, rischi e alert e prepara la prossima azione.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/demo">
              Vedi il prodotto in azione <span aria-hidden="true">→</span>
            </Link>
            <a className="button button-ghost" href="#visione">
              Scopri la visione
            </a>
          </div>
          <div className="hero-signals" aria-label="Valore dell’intelligenza artificiale">
            <span>OPPORTUNITÀ</span><i />
            <span>RISCHI</span><i />
            <span>ALERT</span><i />
            <span>BEST ACTIONS</span>
          </div>
        </div>

        <div className="hero-stage">
          <figure className="hero-photo">
            <img
              src={asset("/assets/lega-hero.jpg")}
              alt="Un’operatrice comunica con una persona seguita dalla Lega del Filo d’Oro"
            />
            <figcaption>
              <span>LA PERSONA AL CENTRO</span>
              <b>Un’unica vista per proteggere continuità, qualità e autonomia.</b>
            </figcaption>
          </figure>

          <div className="jarvis-card" aria-label="Anteprima di Jarvis">
            <div className="jarvis-visual" aria-hidden="true">
              <span className="jarvis-ring ring-one" />
              <span className="jarvis-ring ring-two" />
              <img src={asset("/assets/streetbeat-mark-light.svg")} alt="" />
            </div>
            <div className="jarvis-heading">
              <div>
                <small>ASSISTENTE AI</small>
                <strong>Jarvis</strong>
              </div>
              <span><i /> Operativo</span>
            </div>
            <p>
              Ho collegato capacità, percorsi e territorio. Tre priorità chiedono
              attenzione prima del prossimo gate.
            </p>
            <div className="jarvis-suggestions">
              <span>Perché l’attesa cresce?</span>
              <span>Prepara il brief</span>
            </div>
            <div className="jarvis-prompt">
              <span>Chiedi a Jarvis…</span>
              <b aria-hidden="true">↑</b>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-band" aria-label="Numeri 2025 della Fondazione">
        <div className="proof-title">
          <span>LA SCALA DELLA MISSIONE</span>
          <small>Dati pubblici · Bilancio Sociale 2025</small>
        </div>
        {proof.map(([value, label, delta]) => (
          <div className="proof-item" key={label}>
            <b>{value}</b>
            <span>{label}</span>
            <small>{delta}</small>
          </div>
        ))}
      </section>

      <section className="section vision-section" id="visione">
        <div className="section-kicker">PERCHÉ ORA</div>
        <div className="split-heading">
          <h2>
            Una rete nazionale in crescita.
            <br />
            <span>Una missione da coordinare come un unico sistema.</span>
          </h2>
          <p>
            Il Piano di Miglioramento 2025–2027 mette insieme espansione territoriale,
            Progetto di Vita, cartella digitale, integrazione dei sistemi e sviluppo
            dell’AI nei diversi ambiti. Streetbeat è il livello che rende questo
            cambiamento operativo e leggibile.
          </p>
        </div>

        <div className="why-grid">
          <article>
            <span>01</span>
            <small>CRESCITA</small>
            <h3>Più persone, servizi e territori</h3>
            <p>
              Nuove sedi, un nuovo centro nel Lazio e una domanda in aumento richiedono
              capacità, competenze e processi coordinati.
            </p>
          </article>
          <article>
            <span>02</span>
            <small>TRASFORMAZIONE</small>
            <h3>Dati già ricchi, ancora distribuiti</h3>
            <p>
              Saxos, CRM, Power BI, documenti, sistemi di qualità, ricerca e finance
              raccontano parti diverse dello stesso percorso.
            </p>
          </article>
          <article>
            <span>03</span>
            <small>DECISIONE</small>
            <h3>L’AI è già nel piano</h3>
            <p>
              La sfida non è aggiungere un’altra tecnologia: è trasformare segnali
              affidabili in priorità, responsabilità e azioni verificabili.
            </p>
          </article>
        </div>

        <div className="transformation">
          <div className="source-cloud">
            <small>OGGI · SISTEMI E FONTI</small>
            <div>
              {systemSources.map((source) => <span key={source}>{source}</span>)}
            </div>
            <p>Informazioni disponibili. Connessioni da ricostruire. Priorità difficili da vedere.</p>
          </div>
          <div className="streetbeat-layer">
            <img src={asset("/assets/streetbeat-mark-light.svg")} alt="" aria-hidden="true" />
            <span>STREETBEAT</span>
            <b>AI Decision & Action Layer</b>
            <p>Collega. Spiega. Prioritizza. Prepara.</p>
          </div>
          <div className="decision-stack">
            <small>DOMANI · MISSION INTELLIGENCE</small>
            <div><i className="dot green" /><span><b>Opportunità</b> Percorso territoriale attivabile</span><strong>ORA</strong></div>
            <div><i className="dot red" /><span><b>Rischio</b> Capacità sotto pressione</span><strong>ALTO</strong></div>
            <div><i className="dot amber" /><span><b>Azione</b> Piano da assegnare</span><strong>OGGI</strong></div>
            <p>Una priorità spiegata. Un responsabile. La prossima azione.</p>
          </div>
        </div>
      </section>

      <section className="dark-section" id="valore">
        <div className="section">
          <div className="section-kicker light">IL VANTAGGIO DELL’AI</div>
          <div className="split-heading value-heading">
            <h2>
              Non più dati da leggere.
              <br />
              <span>Segnali su cui agire.</span>
            </h2>
            <p>
              Ogni insight mostra cosa è cambiato, perché conta, da quali fonti deriva
              e quale azione può essere preparata. La decisione resta alle persone.
            </p>
          </div>
          <div className="priority-grid">
            {priorities.map((priority, index) => (
              <article className={`priority-card ${priority.tone}`} key={priority.type}>
                <div className="priority-top">
                  <span>0{index + 1}</span>
                  <small><i /> {priority.type}</small>
                </div>
                <h3>{priority.title}</h3>
                <p>{priority.body}</p>
                <b>{priority.action} <span aria-hidden="true">→</span></b>
              </article>
            ))}
          </div>
          <p className="data-note">
            Esempi dimostrativi costruiti su dati aggregati e pubblici del Bilancio
            Sociale 2025; nessun dato personale o raccomandazione clinica automatizzata.
          </p>
        </div>
      </section>

      <section className="section product-section" id="prodotto">
        <div className="section-kicker">IL PRODOTTO</div>
        <div className="split-heading">
          <h2>
            Streetbeat osserva l’intera catena della missione.
            <br />
            <span>Jarvis la rende interrogabile.</span>
          </h2>
          <p>
            Non sostituisce i sistemi esistenti. Li collega in un livello operativo
            trasversale che intercetta segnali, prepara decisioni e registra ciò che
            succede dopo.
          </p>
        </div>

        <div className="sense-loop" aria-label="Ciclo operativo di Streetbeat">
          <article><span>01</span><b>SENSE</b><p>Collega segnali, sistemi e documenti.</p></article>
          <i>→</i>
          <article><span>02</span><b>DECIDE</b><p>Ordina priorità e rende visibile il perché.</p></article>
          <i>→</i>
          <article><span>03</span><b>ACT</b><p>Prepara azioni, owner, scadenze e brief.</p></article>
          <i>→</i>
          <article><span>04</span><b>LEARN</b><p>Registra esiti e migliora regole e processi.</p></article>
        </div>

        <div className="mission-chain">
          <div className="chain-copy">
            <small>MISSION CHAIN LIVE</small>
            <h3>Dal bisogno all’autonomia. E dall’esperienza a nuova capacità.</h3>
            <p>
              La stessa missione, letta lungo tutti i passaggi in cui una persona,
              una famiglia o un servizio possono accelerare, fermarsi o richiedere
              una decisione.
            </p>
            <Link href="/demo">Esplora la Mission Chain <b>→</b></Link>
          </div>
          <div className="chain-steps">
            {missionSteps.map(([number, title, body], index) => (
              <article className={index === 1 || index === 3 ? "attention" : ""} key={number}>
                <span>{number}</span>
                <div><b>{title}</b><p>{body}</p></div>
                <i>{index === 1 || index === 3 ? "!" : "✓"}</i>
              </article>
            ))}
          </div>
        </div>

        <div className="perspective-heading">
          <small>UN’ORGANIZZAZIONE · CINQUE PROSPETTIVE</small>
          <h3>La stessa realtà, all’altitudine utile per ogni decisione.</h3>
        </div>
        <div className="perspective-list">
          {perspectives.map(([tag, title, question], index) => (
            <article key={tag}>
              <span>0{index + 1}</span>
              <small>{tag}</small>
              <h4>{title}</h4>
              <p>{question}</p>
              <b aria-hidden="true">↗</b>
            </article>
          ))}
        </div>
      </section>

      <section className="jarvis-section">
        <div className="section jarvis-section-inner">
          <div className="jarvis-demo-visual" aria-hidden="true">
            <span className="jarvis-ring ring-one" />
            <span className="jarvis-ring ring-two" />
            <span className="jarvis-ring ring-three" />
            <img src={asset("/assets/streetbeat-mark-light.svg")} alt="" />
          </div>
          <div className="jarvis-section-copy">
            <div className="section-kicker light">L’INTERFACCIA CONVERSAZIONALE</div>
            <h2>Jarvis è l’interfaccia.<br /><span>Streetbeat è il sistema.</span></h2>
            <p>
              Jarvis permette di interrogare l’organizzazione come si farebbe con un
              collega informato: risponde con fonti e contesto, apre le viste rilevanti
              e prepara brief, scenari e attività. Non prende decisioni cliniche.
            </p>
            <div className="prompt-example">
              <span>“Dove rischiamo discontinuità nei prossimi 30 giorni?”</span>
              <b>↑</b>
            </div>
            <Link className="button button-primary" href="/demo">
              Prova Jarvis nella demo <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section governance-section" id="governance">
        <div className="section-kicker">RESPONSIBLE AI BY DESIGN</div>
        <div className="split-heading">
          <h2>
            Più intelligenza operativa.
            <br />
            <span>Più controllo umano.</span>
          </h2>
          <p>
            In un contesto con dati sanitari, minori e percorsi complessi, fiducia e
            tracciabilità non sono un allegato: sono il prodotto.
          </p>
        </div>
        <div className="governance-grid">
          <article><span>01</span><h3>Fonti visibili</h3><p>Ogni insight espone provenienza, aggiornamento e livello di affidabilità.</p></article>
          <article><span>02</span><h3>Accesso per ruolo</h3><p>Persone diverse vedono solo ciò che serve alla propria responsabilità.</p></article>
          <article><span>03</span><h3>Human in the loop</h3><p>L’AI prepara; professionisti e organi competenti verificano e decidono.</p></article>
          <article><span>04</span><h3>Audit e privacy</h3><p>Azioni tracciate, guardrail, DPIA e presidi coerenti con GDPR e AI Act.</p></article>
        </div>
      </section>

      <section className="final-cta">
        <div>
          <small>UNA VISIONE COSTRUITA SUL BILANCIO SOCIALE 2025</small>
          <h2>Portiamo la missione<br />dai dati alle decisioni.</h2>
        </div>
        <div className="cta-actions">
          <Link className="button button-primary" href="/demo">
            Entra nella demo <span>→</span>
          </Link>
          <p>Concept dimostrativo · Dati pubblici e aggregati · Luglio 2026</p>
        </div>
      </section>

      <footer>
        <img src={asset("/assets/streetbeat-logo-dark.svg")} alt="Streetbeat" />
        <span>Mission & Care Intelligence</span>
        <small>Concept for Lega del Filo d’Oro · 2026</small>
      </footer>
    </main>
  );
}
