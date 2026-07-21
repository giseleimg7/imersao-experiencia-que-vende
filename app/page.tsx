"use client";

import { useState } from "react";

const SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbwzwpQMsmp-iBSQXt2tDVqyP2a9SoWfoXetDXGmw_qdHlAHGE5Jc9xoQ4aRLyF8NGsF/exec";

const topics = [
  "Atendimento que gera confiança",
  "Experiência do cliente",
  "Comportamento humano aplicado aos negócios",
  "Comunicação que aproxima",
  "Canais de atendimento",
  "Atendimento pelo WhatsApp",
  "Jornada do cliente",
  "Cultura centrada no cliente",
  "Clientes como promotores da marca",
];

const outcomes = [
  "Identificar os pontos que prejudicam a experiência do cliente",
  "Atender com mais estratégia e intenção",
  "Melhorar a comunicação da equipe",
  "Conduzir melhor uma conversa de venda",
  "Evitar erros no atendimento presencial e online",
  "Criar experiências que fazem o cliente voltar e indicar",
];

const audiences = [
  ["Empresários", "Para vender mais sem depender apenas de marketing."],
  ["Gestores e líderes", "Para desenvolver equipes mais preparadas para atender."],
  ["Vendedores", "Para conduzir conversas melhores e aumentar as vendas."],
  ["Atendimento", "Para quem entende que a experiência começa no primeiro contato."],
];

const faqs = [
  ["Vai ter análise do meu negócio?", "A imersão é coletiva. Trabalharemos situações reais e ferramentas aplicáveis a qualquer empresa, com momentos de interação com Renato."],
  ["Vai ficar gravado?", "Não. A proposta é uma experiência presencial, com interação entre participantes e especialista."],
  ["Vou receber material?", "Sim. Todos os participantes receberão os slides e as ferramentas utilizadas durante a imersão."],
  ["Vai ter certificado?", "Sim. Ao final, todos os participantes receberão certificado de participação."],
  ["Preciso ser empresário?", "Não. A imersão é para qualquer pessoa que trabalhe com atendimento, vendas, liderança ou relacionamento com clientes."],
  ["Posso levar minha equipe?", "Sim — inclusive recomendamos que líderes participem junto com suas equipes."],
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [city, setCity] = useState("Manaus — Outubro/2026");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const showForm = (choice?: string) => {
    if (choice) setCity(choice);
    setSent(false);
    setOpen(true);
  };

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    const formData = new FormData(event.currentTarget);
    const selectedCity = city === "Outra cidade" ? String(formData.get("customCity") || "Outra cidade") : city;
    const payload = new URLSearchParams({
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      city: selectedCity,
    });

    try {
      await fetch(SHEETS_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: payload.toString(),
      });
      setSent(true);
    } catch {
      setSubmitError("Não foi possível enviar agora. Confira sua conexão e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="hero" id="inicio">
        <video autoPlay muted loop playsInline className="hero-video" aria-hidden="true">
          <source src="/experiencia-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-wash" />
        <div className="lotus lotus-one" aria-hidden="true" />
        <nav className="nav shell" aria-label="Navegação principal">
          <a className="brand" href="#inicio"><span>RENATO ROCHA</span><small>PROFESSOR E PALESTRANTE</small></a>
          <div className="nav-links"><a href="#programa">A imersão</a><a href="#renato">Quem conduz</a><a href="#faq">Dúvidas</a></div>
          <button className="button button-small" onClick={() => showForm()}>Quero participar</button>
        </nav>
        <div className="hero-content shell">
          <div className="eyebrow"><span /> Imersão presencial · 4 horas</div>
          <h1>Experiência<br /><em>que vende.</em></h1>
          <p>Uma tarde para aprimorar atendimento, vendas e relacionamento — e fazer da experiência uma vantagem competitiva.</p>
          <div className="hero-actions">
            <button className="button" onClick={() => showForm()}>Quero participar da Imersão <span>↗</span></button>
            <a href="#programa" className="text-link">Conhecer a experiência ↓</a>
          </div>
        </div>
        <div className="hero-note shell"><span>Manaus · Out/26</span><i /><span>Goiânia · Nov/26</span><i /><span>Lista de espera aberta</span></div>
      </section>

      <section className="manifesto section shell">
        <div className="section-index">01 — A EXPERIÊNCIA</div>
        <div>
          <p className="lead">O cliente é a razão de existir da empresa.<br /><strong>A experiência é a razão de ele permanecer.</strong></p>
          <p className="body-copy">Empresas que entendem isso deixam de disputar apenas por preço e passam a construir relacionamentos duradouros.</p>
        </div>
      </section>

      <section className="program section" id="programa">
        <div className="shell">
          <div className="section-heading"><span>02 — O QUE VOCÊ VAI ENCONTRAR</span><h2>Ideias aplicáveis.<br />Resultados percebidos.</h2></div>
          <div className="topic-grid">{topics.map((topic, i) => <article key={topic}><small>{String(i + 1).padStart(2, "0")}</small><h3>{topic}</h3><span>↗</span></article>)}</div>
        </div>
      </section>

      <section className="outcomes section shell">
        <div className="section-heading compact"><span>03 — VOCÊ VAI SAIR PRONTO PARA</span><h2>Voltar para o seu negócio<br />pensando diferente.</h2></div>
        <div className="outcome-list">{outcomes.map((item) => <div key={item}><b>✓</b><p>{item}</p></div>)}</div>
      </section>

      <section className="quote-band"><div className="shell"><span>FOCO NA JORNADA</span><blockquote>“Não existe marketing<br />que salve uma <em>experiência ruim.</em>”</blockquote><p>— Renato Rocha</p></div></section>

      <section className="speaker section shell" id="renato">
        <div className="speaker-card"><img src="/renato-rocha.jpg" alt="Renato Rocha, professor e palestrante" /><div className="speaker-badge"><span>+10</span><p>anos ajudando empresas a fortalecer relações e construir marcas mais lembradas.</p></div></div>
        <div className="speaker-copy"><div className="section-index">04 — QUEM CONDUZ</div><h2>Renato Rocha</h2><p className="role">Publicitário · Especialista em Neurociência Aplicada</p><p>Empresário da comunicação há mais de uma década. Ao longo da carreira, acompanhou empresas de diferentes segmentos, desenvolvendo estratégias de comunicação, atendimento e relacionamento.</p></div>
      </section>

      <section className="audience section"><div className="shell"><div className="section-heading light"><span>05 — PARA QUEM É</span><h2>Para quem cria experiências<br />todos os dias.</h2></div><div className="audience-grid">{audiences.map(([title, text], i) => <article key={title}><small>0{i + 1}</small><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="dates section shell" id="turmas"><div className="section-heading compact"><span>06 — PRÓXIMAS TURMAS</span><h2>Escolha onde viver<br />essa experiência.</h2></div><div className="date-cards"><article><div><small>MANAUS · AM</small><h3>Outubro<br /><em>2026</em></h3></div><button onClick={() => showForm("Manaus — Outubro/2026")}>Entrar na lista <span>↗</span></button></article><article><div><small>GOIÂNIA · GO</small><h3>Novembro<br /><em>2026</em></h3></div><button onClick={() => showForm("Goiânia — Novembro/2026")}>Entrar na lista <span>↗</span></button></article><article className="other-city"><div><small>OUTRA CIDADE</small><h3>Leve a imersão<br /><em>para perto.</em></h3></div><button onClick={() => showForm("Outra cidade")}>Informar cidade <span>↗</span></button></article></div></section>

      <section className="investment section"><div className="shell investment-inner"><div><span className="section-index">07 — INVESTIMENTO</span><h2>Quatro horas que mudam<br />a forma como você atende.</h2><p>As inscrições serão abertas primeiro para quem estiver na lista de espera.</p></div><div className="price"><small>INGRESSO INDIVIDUAL</small><strong><sup>R$</sup>397</strong><button className="button dark" onClick={() => showForm()}>Quero participar <span>↗</span></button></div></div></section>

      <section className="faq section shell" id="faq"><div className="section-heading compact"><span>08 — PERGUNTAS FREQUENTES</span><h2>Antes de participar.</h2></div><div className="faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>

      <section className="final-cta"><div className="lotus lotus-two" aria-hidden="true" /><div className="shell"><span>A RAIZ DO RESULTADO</span><h2>Quer vender mais<br />sem depender de<br /><em>marketing solto?</em></h2><p>Antes de investir mais para atrair pessoas, fortaleça a experiência que faz o cliente comprar, voltar e indicar. É na raiz do atendimento que a venda começa.</p><button className="button light-button" onClick={() => showForm()}>Quero agir na raiz <span>↗</span></button></div></section>

      <footer className="footer shell"><div className="brand"><span>RENATO ROCHA</span><small>PROFESSOR E PALESTRANTE</small></div><p>Imagem 7 Marketing Limitada<br />CNPJ 28.654.212/0001-01<br />Goiânia, Goiás.</p><p>© 2026 · Todos os direitos reservados.</p></footer>

      {open && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setOpen(false)} aria-label="Fechar">×</button>{sent ? <div className="success"><span>✓</span><h2>Você está na lista.</h2><p>Em breve, enviaremos as informações da Imersão para você.</p><button className="button" onClick={() => setOpen(false)}>Voltar para a página</button></div> : <><small>LISTA DE ESPERA</small><h2 id="modal-title">Quero participar<br /><em>da Imersão.</em></h2><form onSubmit={submitForm}><label>Seu nome<input required name="name" placeholder="Como podemos chamar você?" /></label><label>WhatsApp<input required name="phone" type="tel" placeholder="(00) 00000-0000" /></label><label>E-mail<input required name="email" type="email" placeholder="voce@empresa.com" /></label><label>Turma de interesse<select value={city} onChange={(e) => setCity(e.target.value)}><option>Manaus — Outubro/2026</option><option>Goiânia — Novembro/2026</option><option>Outra cidade</option></select></label>{city === "Outra cidade" && <label>Sua cidade<input required name="customCity" placeholder="Cidade e estado" /></label>}<button className="button" type="submit" disabled={submitting}>{submitting ? "Enviando…" : "Entrar para a lista"} <span>↗</span></button>{submitError && <p className="form-error" role="alert">{submitError}</p>}</form><p className="privacy">Sem spam. Seus dados serão usados apenas para informar sobre a Imersão.</p></>}</div></div>}
    </main>
  );
}
