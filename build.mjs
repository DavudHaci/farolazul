import { mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { brands, consulted, consultedLabel } from "./data/brands.mjs";

const rootDir = dirname(new URL(import.meta.url).pathname);
const ORIGIN = process.env.SITE_ORIGIN || "https://guiafarolazul.com";
const SRIJ = "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas";
const ICAD = "https://www.icad.pt/";
const SNS = "https://www.sns24.gov.pt/pt/tema/dependencias/perturbacao-de-jogo/";
const JA = "https://jogadoresanonimos.com.pt/";
const GUIA = "https://www.srij.turismodeportugal.pt/sites/default/files/2024-12/guia_jogo_responsavel_site.pdf";

const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[char]));

const featured = brands.filter((brand) => brand.featured);

function depthOf(path) {
  return path.includes("/") ? 1 : 0;
}

function asset(path, file) {
  return `${depthOf(path) ? "../" : ""}${file}`;
}

function href(path, target) {
  if (target.startsWith("http")) return target;
  const prefix = depthOf(path) ? "../" : "";
  return prefix + target;
}

const nav = [
  ["index.html#marcas", "Marcas", "marcas"],
  ["entidades.html", "Lista SRIJ", "entidades"],
  ["como-avaliamos.html", "Método", "metodo"],
  ["bonus.html", "Bónus", "bonus"],
  ["jogo-responsavel.html", "Jogo responsável", "ajuda"]
];

function face(brand) {
  return `<span class="face" style="--h:${brand.hue}"><b>${esc(brand.mono)}</b></span>`;
}

function outButton(path, brand) {
  if (!brand.url) return "";
  const label = `Site oficial da ${brand.name}, ligação de afiliado, abre noutro separador`;
  return `<a class="btn primary" href="${esc(brand.url)}" rel="sponsored noopener noreferrer" target="_blank" aria-label="${esc(label)}">Site oficial</a>`;
}

function layout({ path, title, description, navKey, body, jsonLd }) {
  const pageUrl = path === "index.html" ? `${ORIGIN}/` : `${ORIGIN}/${path}`;
  const canonical = ORIGIN
    ? `<link rel="canonical" href="${esc(pageUrl)}">\n  <meta property="og:url" content="${esc(pageUrl)}">`
    : "";
  const ld = jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : "";
  const links = nav.map(([target, label, key]) => {
    const current = key === navKey ? ` aria-current="page"` : "";
    return `<a href="${href(path, target)}"${current}>${label}</a>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="pt-PT">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#10284d">
  <meta name="robots" content="index, follow">
  <meta name="google-site-verification" content="4TDbujq06adAij4GnQlr6gKWdGF_7edxFSa9BkO_cgo">
  <meta property="og:locale" content="pt_PT">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">
  ${canonical}
  <link rel="icon" href="${asset(path, "favicon.svg")}" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500..700&family=Outfit:wght@400..650&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${asset(path, "css/styles.css")}">
  ${ld}
</head>
<body>
  <a class="skip" href="#conteudo">Saltar para o conteúdo</a>
  <div class="compliance">
    <div class="wrap">
      <span><b class="age-pill">18+</b> Publicidade de afiliado. Jogo a dinheiro real, só para adultos.</span>
      <a href="${href(path, "jogo-responsavel.html")}">Pedir ajuda</a>
    </div>
  </div>
  <header class="site-header">
    <div class="wrap header-row">
      <a class="brand-lockup" href="${href(path, "index.html")}">
        <span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="brand-name">Farol Azul<small>Guia editorial · Portugal</small></span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="nav" id="site-nav">${links}</nav>
    </div>
  </header>
  <main id="conteudo">${body}</main>
  <footer class="site-footer">
    <div class="wrap">
      <p class="footer-statement">Todas as ligações de saída para operadores de jogo neste site apontam exclusivamente para entidades licenciadas e autorizadas em Portugal pelo SRIJ. O Farol Azul não organiza jogos, não aceita apostas e não é um casino.</p>
      <div class="footer-grid">
        <div>
          <h2>Ajuda</h2>
          <p>Linha 1414, do ICAD. Dias úteis, das 10h às 18h. Aconselhamento anónimo e gratuito sobre comportamentos aditivos, incluindo jogo. Email 1414@icad.min-saude.pt.</p>
          <ul>
            <li><a href="${SNS}">Perturbação de jogo no SNS 24</a></li>
            <li><a href="${ICAD}">ICAD</a></li>
            <li><a href="${JA}">Jogadores Anónimos Portugal</a></li>
            <li><a href="${GUIA}">Guia de jogo responsável do SRIJ (PDF)</a></li>
          </ul>
        </div>
        <div>
          <h2>O guia</h2>
          <ul>
            <li><a href="${href(path, "sobre.html")}">Sobre</a></li>
            <li><a href="${href(path, "como-avaliamos.html")}">Como avaliamos</a></li>
            <li><a href="${href(path, "divulgacao.html")}">Divulgação de afiliados</a></li>
            <li><a href="${href(path, "contacto.html")}">Contacto</a></li>
          </ul>
        </div>
        <div>
          <h2>Regras</h2>
          <ul>
            <li><a href="${href(path, "termos.html")}">Termos</a></li>
            <li><a href="${href(path, "privacidade.html")}">Privacidade</a></li>
            <li><a href="${SRIJ}">Registo oficial do SRIJ</a></li>
            <li><a href="${href(path, "entidades.html")}">As 19 entidades da consulta</a></li>
          </ul>
        </div>
      </div>
      <p class="colophon">Consulta à ficha pública do SRIJ em ${consultedLabel}. Os quadrados coloridos são monogramas desenhados pelo Farol Azul, não os logótipos das marcas. Confirma licenças e ofertas no dia em que jogas.</p>
    </div>
  </footer>
  <dialog id="age" aria-labelledby="age-title">
    <div class="age-card">
      <p class="kicker">Acesso de adulto</p>
      <h2 id="age-title">Tens 18 anos ou mais?</h2>
      <p>Este site compara casinos e apostas com licença portuguesa. Fala de jogo a dinheiro real. Não é um jogo social nem uma demonstração sem dinheiro.</p>
      <div class="age-actions">
        <button class="btn primary" id="age-yes" type="button">Sim, tenho 18 ou mais</button>
        <a class="btn ghost" href="${SNS}">Não tenho</a>
      </div>
    </div>
  </dialog>
  <script src="${asset(path, "js/site.js")}" defer></script>
</body>
</html>`;
}

function crumbs(path, items) {
  const parts = items.map(([target, label], index) => {
    if (index === items.length - 1) return `<span>${esc(label)}</span>`;
    return `<a href="${href(path, target)}">${esc(label)}</a>`;
  });
  return `<p class="crumbs">${parts.join(" · ")}</p>`;
}

function identity(path, brand) {
  const inner = `${face(brand)}
      <span>
        <p class="lic-line">SRIJ ${esc(brand.license)}</p>
        <h2>${esc(brand.name)}</h2>
        <p class="entity">${esc(brand.entity)}</p>
      </span>`;
  if (!brand.featured) return `<div class="brand-id">${inner}</div>`;
  return `<a class="brand-id" href="${href(path, `marcas/${brand.slug}.html`)}">${inner}</a>`;
}

function brandCard(path, brand) {
  const tags = brand.tagLabels.map((tag) => `<li>${esc(tag)}</li>`).join("");
  const ficha = brand.featured
    ? `<a class="btn ghost" href="${href(path, `marcas/${brand.slug}.html`)}">Ler a ficha</a>`
    : "";
  const note = brand.note ? `<p class="micro"><strong>${esc(brand.note)}.</strong></p>` : "";
  return `<article class="brand${brand.suspended ? " muted-card" : ""}" data-tags="${esc(brand.tags)}" id="${esc(brand.slug)}">
    ${identity(path, brand)}
    <p class="deck">${esc(brand.lede || brand.blurb)}</p>
    <ul class="tags">${tags}</ul>
    ${note}
    <div class="acts">
      ${outButton(path, brand)}
      ${ficha}
    </div>
    ${brand.url ? `<p class="micro">Ligação de afiliado para ${esc(brand.domain)}. A oferta e os termos estão no operador. 18+.</p>` : `<p class="micro">Sem ligação de saída enquanto a exploração estiver suspensa.</p>`}
  </article>`;
}

function home() {
  const rail = featured.map((brand) => `<a class="azulejo" data-tags="${esc(brand.tags)}" href="marcas/${brand.slug}.html">
      ${face(brand)}
      <span class="azulejo-name">${esc(brand.name)}</span>
      <span class="azulejo-lic">SRIJ ${esc(brand.license)}</span>
    </a>`).join("");
  const cards = featured.map((brand) => brandCard("index.html", brand)).join("");
  const filters = [
    ["todas", "Todas"],
    ["slots", "Máquinas"],
    ["roleta", "Roleta"],
    ["blackjack", "Blackjack"],
    ["apostas", "Apostas"],
    ["poker", "Póquer"],
    ["bingo", "Bingo"],
    ["crash", "Crash"],
    ["bacara", "Bacará"]
  ].map(([id, label], index) => `<button class="chip${index === 0 ? " is-on" : ""}" type="button" data-filter="${id}" aria-pressed="${index === 0 ? "true" : "false"}">${label}</button>`).join("");

  const body = `<section class="opening">
    <div class="wrap opening-grid">
      <div>
        <p class="kicker">Edição de dezembro de 2026</p>
        <h1>Casinos com licença do SRIJ</h1>
        <p class="deck">Desliza os azulejos. Cada um abre uma ficha. Nesta edição só entra quem o SRIJ lista. Não há bónus inventados nem salas de fora de Portugal.</p>
      </div>
      <div>
        <p class="rail-label"><strong>Dez fichas longas</strong><span>Desliza para o lado</span></p>
        <div class="rail-bleed"><div class="rail" aria-label="Marcas em destaque">${rail}</div></div>
      </div>
    </div>
  </section>
  <section class="wrap" id="marcas">
    <div class="panel">
      <p class="kicker">Leitura comercial, dita em voz alta</p>
      <p>O Farol Azul pode receber uma comissão se abrires conta através de uma ligação marcada como afiliada. Isso não muda a lista: ou a marca está no registo do SRIJ, ou não está nesta página. A ordem é alfabética, para não imitar um pódio pago. Um destaque comercial, se existir no futuro, terá de trazer essa palavra no cartão.</p>
    </div>
    <div class="filters" role="group" aria-label="Filtrar marcas">${filters}</div>
    <p id="filter-count">10 marcas nesta leitura</p>
    <div class="stack home-brands">${cards}</div>
  </section>
  <section class="wrap">
    <div class="grid-3">
      <article class="plain-card">
        <p class="kicker">1</p>
        <h2>Confirma a licença</h2>
        <p>O número que vês no cartão vem da ficha pública do SRIJ, consultada a ${consultedLabel}. Volta a abri-la no dia em que jogas.</p>
      </article>
      <article class="plain-card">
        <p class="kicker">2</p>
        <h2>Lê o bónus no operador</h2>
        <p>Valor, prazo, jogos que contam e aposta máxima mudam. Não os congelamos aqui. O guia de termos explica o que procurar.</p>
      </article>
      <article class="plain-card">
        <p class="kicker">3</p>
        <h2>Decide o limite antes</h2>
        <p>O jogo tem vantagem da casa. Se deixou de ser lazer, a Linha 1414 funciona em dias úteis, das 10h às 18h.</p>
      </article>
    </div>
    <p><a class="btn ghost" href="entidades.html">Ver as 19 entidades da consulta</a></p>
  </section>`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Farol Azul",
    url: `${ORIGIN}/`,
    inLanguage: "pt-PT",
    description: "Guia editorial de casinos e apostas com licença do SRIJ em Portugal."
  };
  return layout({
    path: "index.html",
    title: "Farol Azul · casinos com licença SRIJ em Portugal",
    description: "Guia editorial dos casinos e apostas com licença portuguesa. Marcas grandes no telemóvel, fichas de licença e ligações de afiliado identificadas. 18+.",
    navKey: "marcas",
    body,
    jsonLd
  });
}

function review(brand) {
  const path = `marcas/${brand.slug}.html`;
  const games = brand.games.map((game) => `<li>${esc(game)}</li>`).join("");
  const sections = brand.sections.map((section) => `<h2>${esc(section.h)}</h2>${section.p.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}`).join("");
  const others = featured.filter((item) => item.slug !== brand.slug).slice(0, 3);
  const more = others.map((item) => `<a href="${item.slug}.html">${esc(item.name)}</a>`).join(" · ");
  const body = `<article class="wrap prose">
    ${crumbs(path, [["index.html", "Início"], ["entidades.html", "Lista"], [`marcas/${brand.slug}.html`, brand.name]])}
    <p class="kicker">Ficha editorial · ${consultedLabel}</p>
    <div class="brand-id" style="margin:0.6rem 0 1rem">
      ${face(brand)}
      <div>
        <p class="lic-line">SRIJ ${esc(brand.license)}</p>
        <h1>${esc(brand.name)}</h1>
      </div>
    </div>
    <p class="lede">${esc(brand.lede)}</p>
    <div class="acts" style="max-width:34rem;margin:1rem 0">
      ${outButton(path, brand)}
      <a class="btn ghost" href="${SRIJ}">Abrir o registo do SRIJ</a>
    </div>
    <p class="micro">Ligação de afiliado para ${esc(brand.domain)}. ${esc(brand.licenseDetail)} 18+. O monograma não é o logótipo da marca.</p>
    <h2>Modalidades na lista pública</h2>
    <ul>${games}</ul>
    <p><strong>Para quem encaixa:</strong> ${esc(brand.fit)}</p>
    <p><strong>Onde não encaixa:</strong> ${esc(brand.limit)}</p>
    ${sections}
    <h2>O que esta página não fez</h2>
    <p>Foi escrita de secretária. Não abrimos conta, não depositámos e não medimos tempos de levantamento na ${esc(brand.name)}. A descrição segue a página de entidades licenciadas do SRIJ consultada a ${consultedLabel}. Campanhas em euros ficam de fora porque mudam e porque, sem rollover e prazo, enganam.</p>
    <div class="sources">
      <p><strong>Fontes</strong></p>
      <ul>
        <li><a href="${SRIJ}">Entidades licenciadas, SRIJ</a></li>
        <li><a href="${esc(brand.url)}" rel="sponsored noopener noreferrer">${esc(brand.domain)}</a></li>
        <li>Data da consulta: <time datetime="${consulted}">${consultedLabel}</time></li>
      </ul>
    </div>
    <h2>Outras fichas</h2>
    <p>${more}</p>
  </article>`;
  return layout({
    path,
    title: `${brand.name} em Portugal: licença SRIJ ${brand.license}`,
    description: `${brand.lede} Leitura editorial do Farol Azul, sem bónus inventados. 18+.`,
    navKey: "marcas",
    body,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${brand.name} em Portugal: licença SRIJ ${brand.license}`,
      dateModified: consulted,
      inLanguage: "pt-PT",
      author: { "@type": "Organization", name: "Redação Farol Azul" },
      publisher: { "@type": "Organization", name: "Farol Azul" }
    }
  });
}

function entidades() {
  const cards = brands.map((brand) => brandCard("entidades.html", brand)).join("");
  const body = `<article class="wrap prose">
    ${crumbs("entidades.html", [["index.html", "Início"], ["entidades.html", "Lista SRIJ"]])}
    <p class="kicker">Registo público</p>
    <h1>As 19 entidades da consulta.</h1>
    <p class="lede">A 2 de dezembro de 2026, a página de entidades licenciadas do SRIJ mostrava 19 marcas. Dez têm ficha longa neste guia. As outras nove ficam aqui, com o que a ficha diz, incluindo suspensões. A Moosh não leva ligação.</p>
    <p>Esta lista não é uma classificação. Segue a ordem alfabética da nossa edição, não a ordem do regulador e não um ranking de qualidade. Confirma sempre a fonte antes de te registares.</p>
    <p><a class="btn ghost" href="${SRIJ}">Abrir a página oficial do SRIJ</a></p>
  </article>
  <section class="wrap" style="padding-bottom:1rem"><div class="stack">${cards}</div></section>`;
  return layout({
    path: "entidades.html",
    title: "Entidades com licença SRIJ: a lista da consulta",
    description: "As 19 marcas da ficha pública do SRIJ em dezembro de 2026, com licenças, suspensões e ligações só para domínios oficiais .pt. 18+.",
    navKey: "entidades",
    body
  });
}

function metodo() {
  const body = `<article class="wrap prose">
    ${crumbs("como-avaliamos.html", [["index.html", "Início"], ["como-avaliamos.html", "Método"]])}
    <p class="kicker">Método</p>
    <h1>Lemos a licença antes de ler o anúncio.</h1>
    <p class="lede">O Farol Azul é um guia de comparação para o mercado português. A unidade de trabalho é a ficha pública de uma entidade licenciada pelo SRIJ, não um slogan de boas-vindas.</p>
    <h2>O que entra</h2>
    <p>Entra uma marca se o SRIJ a lista como entidade exploradora de jogos e apostas online em Portugal, com domínio .pt identificado. Nesta edição usámos a página oficial consultada a ${consultedLabel}. Quando a exploração está suspensa, a marca pode ser descrita, mas não promovida com uma ligação.</p>
    <h2>O que não entra</h2>
    <ul>
      <li>Casinos com licença de outro país, mesmo que aceitem visitantes portugueses ou estejam escritos em português.</li>
      <li>Notas de estrelas. Não temos um painel de jogadores nem uma amostra que aguente uma média.</li>
      <li>Montantes de bónus. Sem o texto dos termos, um número é publicidade incompleta.</li>
      <li>Relatos de depósitos, levantamentos ou «testámos a app» que não aconteceram. Esta edição é de secretária.</li>
    </ul>
    <h2>Como se ordena</h2>
    <p>A ordem é alfabética. Serve para encontrar a marca no telemóvel, não para sugerir que a primeira é a melhor. Se uma posição passar a ser paga, o cartão dirá «destaque comercial» e deixará de se misturar com esta ordem.</p>
    <h2>O que a ficha longa acrescenta</h2>
    <p>Nas dez fichas longas há uma leitura própria: onde a lista é curta, onde há duas licenças, onde o título da licença e a lista «Pode explorar» não repetem as mesmas modalidades. Esse último caso, na Bwin, fica escrito nos dois sentidos. Não escolhemos a frase que rende mais cliques.</p>
    <h2>Atualização</h2>
    <p>Licenças suspendem-se, domínios mudam, averbamentos entram. A data está em cada página. Se a fonte e esta edição divergirem, manda a fonte. Antes de uma campanha publicitária, a lista deve ser revista contra o registo.</p>
    <h2>Quem escreve</h2>
    <p>Os textos estão assinados pela redação do Farol Azul, como organização editorial. Não inventámos uma biografia de um «especialista» com anos de mesas. A experiência que reclamamos é a de ler o registo com cuidado e de separar licença, marca e anúncio.</p>
  </article>`;
  return layout({
    path: "como-avaliamos.html",
    title: "Como o Farol Azul lê as licenças do SRIJ",
    description: "Método editorial: só marcas do registo português, ordem alfabética, sem notas falsas nem bónus inventados. Consulta de dezembro de 2026.",
    navKey: "metodo",
    body
  });
}

function bonus() {
  const body = `<article class="wrap prose">
    ${crumbs("bonus.html", [["index.html", "Início"], ["bonus.html", "Bónus"]])}
    <p class="kicker">Termos, não números</p>
    <h1>O que ler num bónus antes de o aceitares.</h1>
    <p class="lede">Não publicamos «100% até X euros». Esse X muda e, sozinho, não diz o custo. Esta página é a lista do que o operador tem de te mostrar no próprio site.</p>
    <h2>Seis linhas que o anúncio costuma separar</h2>
    <ol>
      <li><strong>Valor e tipo.</strong> Dinheiro de bónus, rodadas, ou as duas coisas. Confirma se o prémio é crédito de jogo ou dinheiro levantável.</li>
      <li><strong>Depósito mínimo</strong> e se o bónus é opcional. Num operador licenciado em Portugal, o bónus não deve ser a única forma de abrir conta.</li>
      <li><strong>Requisito de apostas</strong> (rollover): quantas vezes o valor tem de ser apostado antes de um levantamento. Um número alto come o bónus.</li>
      <li><strong>Peso dos jogos.</strong> Slots, roleta e blackjack raramente contam a 100% da mesma maneira. O jogo que ias abrir pode quase não contar.</li>
      <li><strong>Aposta máxima</strong> enquanto o bónus está ativo, e o que acontece se a ultrapassares.</li>
      <li><strong>Prazo.</strong> Um bónus que expira em poucos dias não é o mesmo produto que um prazo largo.</li>
    </ol>
    <h2>Onde isso se confirma</h2>
    <p>No domínio .pt da marca, na página da oferta e nos termos de bónus, não num cartão de comparação. As nossas ligações levam a esse domínio. O texto da campanha que lá estiver no momento manda mais do que qualquer memória deste guia.</p>
    <h2>O que um bónus não é</h2>
    <p>Não é salário, não é investimento e não anula a vantagem da casa. Se a razão para jogares é «recuperar o que perdi com o bónus», para aqui. A secção de jogo responsável tem a Linha 1414 e a autoexclusão.</p>
  </article>`;
  return layout({
    path: "bonus.html",
    title: "Como ler um bónus de casino licenciado em Portugal",
    description: "Guia dos termos que importam num bónus: rollover, peso dos jogos, aposta máxima e prazo. Sem montantes inventados. 18+.",
    navKey: "bonus",
    body
  });
}

function ajuda() {
  const body = `<article class="wrap prose">
    ${crumbs("jogo-responsavel.html", [["index.html", "Início"], ["jogo-responsavel.html", "Jogo responsável"]])}
    <p class="kicker">18+</p>
    <h1>O jogo é lazer. Quando deixa de o ser, pede-se ajuda.</h1>
    <p class="lede">O Farol Azul fala de jogo a dinheiro real. A casa tem vantagem. Perder faz parte do desenho, não de um azar corrigível com a «sala certa».</p>
    <div class="grid-2">
      <article class="help-card">
        <p class="kicker">Linha de saúde</p>
        <strong>1414</strong>
        <p>ICAD, Instituto para os Comportamentos Aditivos e as Dependências. Serviço anónimo, gratuito e confidencial. Dias úteis, das 10h às 18h. Também por email: 1414@icad.min-saude.pt. Não é uma linha de 24 horas.</p>
      </article>
      <article class="help-card">
        <p class="kicker">Pares</p>
        <strong>Jogadores Anónimos</strong>
        <p>Grupos de entreajuda. Nos contactos publicados pelo próprio grupo: 919 449 917 (Lisboa) e 933 191 317 (Porto). Não substitui cuidado clínico.</p>
      </article>
    </div>
    <h2>Sinais que o próprio SRIJ lembra</h2>
    <ul>
      <li>Precisas de apostar mais para sentir o mesmo.</li>
      <li>Ficas irritado quando tentas parar.</li>
      <li>Jogas para fugir a angústia, culpa ou tristeza.</li>
      <li>Tentas recuperar o que perdeste.</li>
      <li>Escondes a pessoas próximas quanto jogas.</li>
      <li>O jogo já mexeu em relações, trabalho ou dinheiro de contas.</li>
    </ul>
    <p>A lista vem do espírito do <a href="${GUIA}">guia de jogo responsável do SRIJ</a>. Não é um diagnóstico. Se vários pontos te descrevem, liga para o 1414 ou fala com um clínico. O SNS 24 explica a perturbação de jogo numa página própria.</p>
    <h2>Ferramentas no operador e no regulador</h2>
    <p>As salas licenciadas têm de disponibilizar limites de depósito, de tempo e formas de autoexclusão. Podes pedir a autoexclusão no site do operador onde jogas ou através da plataforma de autoexclusão do SRIJ. Faz isso antes de «mais uma sessão para recuperar».</p>
    <p>Menores não jogam. Se estás a ler isto com menos de 18 anos, sai. O botão «Não tenho» da entrada leva a informação de saúde, não a uma sala.</p>
    <p><a href="${SNS}">Página do SNS 24 sobre perturbação de jogo</a><br>
    <a href="${ICAD}">ICAD</a><br>
    <a href="${JA}">Jogadores Anónimos Portugal</a></p>
  </article>`;
  return layout({
    path: "jogo-responsavel.html",
    title: "Jogo responsável em Portugal: 1414, autoexclusão e sinais",
    description: "Ajuda para problemas com o jogo: Linha 1414 do ICAD em dias úteis, Jogadores Anónimos e autoexclusão no SRIJ. 18+.",
    navKey: "ajuda",
    body
  });
}

function divulgacao() {
  const body = `<article class="wrap prose">
    ${crumbs("divulgacao.html", [["index.html", "Início"], ["divulgacao.html", "Afiliados"]])}
    <p class="kicker">Dinheiro</p>
    <h1>Como o afiliado aparece neste site.</h1>
    <p class="lede">Uma ligação de afiliado é uma ligação pela qual o Farol Azul pode receber comissão se te registares ou jogares. Está identificada no cartão e no atributo da ligação. Não pagas mais por a usares.</p>
    <h2>O que isso não compra</h2>
    <ul>
      <li>Não compra entrada a uma marca sem licença portuguesa.</li>
      <li>Não compra uma nota, uma estrela ou o primeiro lugar. A ordem atual é alfabética.</li>
      <li>Não compra um bónus que não esteja escrito no operador.</li>
      <li>Não compra um texto diferente para um motor de pesquisa e para ti. A página que lês é a página que existe.</li>
    </ul>
    <h2>Como a ligação está marcada</h2>
    <p>As saídas para operadores usam <code>rel="sponsored"</code>. Abrem o domínio oficial .pt publicado pelo SRIJ. Quando substituires o endereço por uma ligação com o teu identificador de afiliado, o destino tem de continuar a ser esse domínio, sem página intermédia que mostre outra coisa ao Google.</p>
    <h2>Quem manda no anúncio</h2>
    <p>Se este domínio for usado em Google Ads para promover jogo em Portugal, a conta de anúncios precisa de certificação da Google para conteúdo que promove jogo. O site, por si, não substitui essa certificação. O rodapé declara que as saídas de jogo vão só para entidades licenciadas em Portugal. Mantém essa frase visível.</p>
  </article>`;
  return layout({
    path: "divulgacao.html",
    title: "Divulgação de afiliados do Farol Azul",
    description: "Como assinalamos ligações de afiliado, o que a comissão não altera e porque não há páginas diferentes para o Google e para as pessoas.",
    navKey: "",
    body
  });
}

function sobre() {
  const body = `<article class="wrap prose">
    ${crumbs("sobre.html", [["index.html", "Início"], ["sobre.html", "Sobre"]])}
    <p class="kicker">Quem publica</p>
    <h1>Um farol, não uma mesa.</h1>
    <p class="lede">O Farol Azul é um projeto editorial para quem, em Portugal, quer ver marcas de jogo licenciado sem atravessar um nevoeiro de «melhor bónus». O desenho parte do azulejo: um quadrado, uma letra, um número de licença. No telemóvel, a marca lê-se de longe.</p>
    <h2>O que somos</h2>
    <p>Um site de comparação e de informação. Não exploramos jogos, não guardamos saldos e não pedimos documentos de identidade. A redação trabalha sobre fontes públicas, em primeiro lugar o registo do SRIJ.</p>
    <h2>O que não somos</h2>
    <p>Não somos o SRIJ, não somos o ICAD e não representamos nenhuma das marcas. Os nomes das salas usam-se para as identificar. Os monogramas são nossos, para não pores o dedo num logótipo oficial copiado.</p>
    <h2>Antes de ires para anúncios</h2>
    <p>Substitui, na política de privacidade e nesta página, o nome jurídico, o NIF e o endereço de quem explora o domínio. Sem isso, a página diz «redação do Farol Azul» como controlador provisório. Serve para o modelo. Não serve para uma certificação.</p>
    <p><a href="contacto.html">Escrever à redação</a> · <a href="divulgacao.html">Ler a divulgação de afiliados</a></p>
  </article>`;
  return layout({
    path: "sobre.html",
    title: "Sobre o Farol Azul",
    description: "Projeto editorial que compara marcas de jogo com licença do SRIJ. Não é um operador de casino.",
    navKey: "",
    body
  });
}

function privacidade() {
  const body = `<article class="wrap prose">
    ${crumbs("privacidade.html", [["index.html", "Início"], ["privacidade.html", "Privacidade"]])}
    <p class="kicker">Dados</p>
    <h1>Privacidade.</h1>
    <p>Responsável pelo tratamento neste modelo: redação do Farol Azul. Antes de publicar a sério, identifica aqui a pessoa coletiva, o NIF, o endereço e um email de privacidade. Essa identificação é a do controlador, não a de um operador de jogo.</p>
    <h2>O que este modelo guarda no teu aparelho</h2>
    <p>A confirmação dos 18 anos fica em <code>localStorage</code>, na chave <code>farol-18</code>, no teu navegador. Não é enviada para um servidor nosso. Podes apagá-la limpando os dados do site. Não usamos, nesta versão, cookies de análise, pixels de publicidade nem contas de redes sociais.</p>
    <h2>Formulário de contacto</h2>
    <p>O formulário de contacto deste modelo não transmite a mensagem. Mostra um aviso e pára. Quando o ligares a um email ou a um serviço, diz nesse momento que dados recebes, para quê e por quanto tempo os guardas. A base será o teu pedido (medidas pré-contratuais ou interesse legítimo em responder, conforme o caso) e terás de o escrever com o teu advogado se a operação for comercial.</p>
    <h2>Ligações de saída</h2>
    <p>Ao abrires o site de um operador, passas a estar no domínio dele. A política de privacidade que passa a contar é a desse operador, que vai pedir dados de conta, incluindo identificação, porque a lei do jogo portuguesa o exige a quem explora a sala. Nós não recebemos esses documentos.</p>
    <h2>Os teus direitos</h2>
    <p>Podes pedir acesso, retificação, apagamento, limitação e oposição, e apresentar reclamação à CNPD (<a href="https://www.cnpd.pt/">cnpd.pt</a>). Enquanto o contacto definitivo não estiver publicado, usa a página de contacto do modelo e assume que a mensagem ainda não sai do teu navegador.</p>
  </article>`;
  return layout({
    path: "privacidade.html",
    title: "Política de privacidade do Farol Azul",
    description: "O que o modelo do Farol Azul guarda no navegador, o que não recolhe e os direitos perante a CNPD.",
    navKey: "",
    body
  });
}

function termos() {
  const body = `<article class="wrap prose">
    ${crumbs("termos.html", [["index.html", "Início"], ["termos.html", "Termos"]])}
    <p class="kicker">Uso do site</p>
    <h1>Termos.</h1>
    <p>Ao usares o Farol Azul confirmas que tens 18 anos ou mais e que percebes que o site é informativo. Não criamos uma conta de jogo, não aceitamos o teu dinheiro e não prometemos ganhos.</p>
    <h2>Informação</h2>
    <p>As licenças estão resumidas a partir do registo público do SRIJ na data indicada em cada página. O registo pode mudar. Decisões de registo, depósito ou levantamento tomam-se com o texto do operador e com a ficha oficial, não só com este resumo. Não nos responsabilizamos por perdas de jogo, por campanhas que o operador altere, nem por suspensões de licença posteriores à consulta.</p>
    <h2>Ligações</h2>
    <p>Ligações para operadores podem ser de afiliado, como explicado na página de divulgação. O site de destino tem os seus próprios termos. Lê-os antes de aceitares um bónus.</p>
    <h2>Propriedade</h2>
    <p>O texto, o nome Farol Azul e os monogramas deste site são do projeto. Os nomes das marcas pertencem aos respetivos titulares e usam-se para identificar as salas comparadas.</p>
    <h2>Lei</h2>
    <p>O modelo foi pensado para leitores em Portugal e para o regime do SRIJ. Questões sobre o site, quando houver uma entidade jurídica identificada na página Sobre, seguem a lei portuguesa. Até lá, esta página descreve um projeto editorial, não um contrato com uma sociedade ainda por nomear.</p>
  </article>`;
  return layout({
    path: "termos.html",
    title: "Termos de uso do Farol Azul",
    description: "Condições de uso do guia: informação editorial, 18+, sem operação de jogo e com remissão ao registo do SRIJ.",
    navKey: "",
    body
  });
}

function contacto() {
  const body = `<article class="wrap prose">
    ${crumbs("contacto.html", [["index.html", "Início"], ["contacto.html", "Contacto"]])}
    <p class="kicker">Redação</p>
    <h1>Escrever ao Farol Azul.</h1>
    <p class="lede">Correções de licença, erros de domínio e pedidos sobre dados pessoais entram por aqui. Não tratamos de contas, levantamentos ou bónus de um operador: isso é com a sala onde jogaste.</p>
    <form id="contact-form">
      <div class="field"><label for="nome">Nome</label><input id="nome" name="nome" autocomplete="name" required></div>
      <div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="mensagem">Mensagem</label><textarea id="mensagem" name="mensagem" required></textarea></div>
      <label class="checkline"><input type="checkbox" required> Confirmo que tenho 18 anos ou mais.</label>
      <p><button class="btn primary" type="submit">Preparar mensagem</button></p>
    </form>
    <p id="contact-sent" class="sent" role="status">Nada foi enviado. Este modelo não tem servidor de correio. Liga o formulário ao teu email antes de publicar e apaga este aviso quando a mensagem passar mesmo a sair.</p>
  </article>`;
  return layout({
    path: "contacto.html",
    title: "Contacto da redação do Farol Azul",
    description: "Contacto editorial do Farol Azul. Contas e levantamentos resolvem-se com o operador licenciado, não com este guia.",
    navKey: "",
    body
  });
}

const pages = {
  "index.html": home(),
  "entidades.html": entidades(),
  "como-avaliamos.html": metodo(),
  "bonus.html": bonus(),
  "jogo-responsavel.html": ajuda(),
  "divulgacao.html": divulgacao(),
  "sobre.html": sobre(),
  "privacidade.html": privacidade(),
  "termos.html": termos(),
  "contacto.html": contacto()
};

for (const brand of featured) {
  pages[`marcas/${brand.slug}.html`] = review(brand);
}

for (const [path, html] of Object.entries(pages)) {
  const file = join(rootDir, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const paths = Object.keys(pages);
writeFileSync(join(rootDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

if (ORIGIN) {
  const urls = paths.map((path) => {
    const loc = path === "index.html" ? `${ORIGIN}/` : `${ORIGIN}/${path}`;
    return `  <url><loc>${loc}</loc><lastmod>${consulted}</lastmod></url>`;
  }).join("\n");
  writeFileSync(join(rootDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}

console.log(`Geradas ${paths.length} páginas.`);
