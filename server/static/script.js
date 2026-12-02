// --- Idioma ---
// Os textos fixos da pagina levam data-i="chave" (data-i-aria e data-i-title para aria-label e title).
// Os textos escritos pelo script usam t("chave", valores). O que vem do servidor (mensagens de erro, estado do Arduino) fica em portugues.
const TEXTOS = {
  pt: {
    nav_vivo: "Ao vivo", nav_estat: "Estatisticas", nav_dia: "Dia", nav_analise: "Analise", nav_sistema: "Sistema",
    ligar: "A ligar...", espera_leitura: "A espera da primeira leitura...",
    temperatura: "Temperatura", humidade: "Humidade", co2_sim: "CO2 (simulado)", gas_sim: "Gas (simulado)",
    minimo: "Minimo", media: "Media", maximo: "Maximo",
    nota_vivo: "Graficos: as ultimas 60 leituras, uma a cada 5 s. CO2 e gas so aparecem com o simulador, nao ha sensores fisicos.",
    espera_stats: "A espera das estatisticas...", espera_dia: "A espera do dia...", espera_analise: "A espera da analise...",
    espera_sistema: "A espera do estado do servidor...",
    nota_15: "Media por minuto, ultimos 15 min.", nota_60: "Media por minuto, ultima hora.",
    nota_360: "Media de 5 em 5 min, ultimas 6 h.", nota_1440: "Media de 15 em 15 min, ultimas 24 h.",
    nota_10080: "Media de hora a hora, ultimos 7 dias.",
    per_15: "nos ultimos 15 min", per_60: "nos ultimos 60 min", per_360: "nas ultimas 6 h", per_1440: "nas ultimas 24 h", per_10080: "nos ultimos 7 dias",
    p_7d: "7 dias", dia_anterior: "Dia anterior", dia_seguinte: "Dia seguinte", nota_dia: "Graficos: media de 15 em 15 min.",
    a_ambiente: "Ambiente (media de 15 min)", a_sensor: "Sensor (ultimas 60 leituras)",
    nota_analise: 'Ambiente: perigo, quente, frio, humido, seco ou normal. Sensor: normal, ruido, pico, deriva ou preso; "sem dados" ate haver 60 leituras.',
    s_leituras: "Leituras guardadas", s_primeira: "Primeira leitura", s_ultima: "Ultima leitura",
    s_retencao: "Retencao", s_porta: "Porta serie", s_arduino: "Arduino",
    rodape: "DHT22 num Arduino, dados guardados durante 7 dias.",
    aria_seccoes: "Seccoes", aria_escuro: "Alternar modo escuro", titulo_escuro: "Modo escuro", aria_idioma: "Mudar idioma",
    aria_periodo: "Periodo", aria_dia: "Dia (ultimos 7 dias)",
    aria_g_temp: "Temperatura, ultimas 60 leituras", aria_g_hum: "Humidade, ultimas 60 leituras",
    aria_g_co2: "CO2, ultimas 60 leituras", aria_g_gas: "Gas, ultimas 60 leituras",
    aria_m_temp: "Media de temperatura", aria_m_hum: "Media de humidade",
    // escritos pelo script
    a_receber_curto: "A receber leituras", sem_leituras_curto: "Sem leituras",
    a_receber: "A receber leituras, atualizado as {hora}",
    igual_media: "igual a media dos ultimos 15 min", face_media: "{sinal}{valor} {un} face a media dos ultimos 15 min",
    sem_media: "sem media nos ultimos 15 min", ultima_hora: "ultima hora: {min} a {max} {un}",
    sem_ligacao: "Sem ligacao ao servidor", n_leituras: "{n} leituras {texto}", neste_dia: "neste dia",
    estado_http: "O servidor respondeu {status} ao pedido de estado", dias: "{n} dias", atualizado: "Atualizado as {hora}",
    servidor_antigo: "O servidor e uma versao antiga: reinicia-o", leituras_n: "{sensor} ({n} leituras)",
    // valores devolvidos pelo servidor
    "v_perigo": "perigo", "v_quente": "quente", "v_frio": "frio", "v_humido": "humido", "v_seco": "seco", "v_normal": "normal",
    "v_ruido": "ruido", "v_pico": "pico", "v_deriva": "deriva", "v_preso": "preso", "v_sem dados": "sem dados",
  },
  en: {
    nav_vivo: "Live", nav_estat: "Statistics", nav_dia: "Day", nav_analise: "Analysis", nav_sistema: "System",
    ligar: "Connecting...", espera_leitura: "Waiting for the first reading...",
    temperatura: "Temperature", humidade: "Humidity", co2_sim: "CO2 (simulated)", gas_sim: "Gas (simulated)",
    minimo: "Minimum", media: "Average", maximo: "Maximum",
    nota_vivo: "Charts: the last 60 readings, one every 5 s. CO2 and gas only appear with the simulator, there are no physical sensors.",
    espera_stats: "Waiting for statistics...", espera_dia: "Waiting for the day...", espera_analise: "Waiting for the analysis...",
    espera_sistema: "Waiting for the server status...",
    nota_15: "Average per minute, last 15 min.", nota_60: "Average per minute, last hour.",
    nota_360: "Average every 5 min, last 6 h.", nota_1440: "Average every 15 min, last 24 h.",
    nota_10080: "Hourly average, last 7 days.",
    per_15: "in the last 15 min", per_60: "in the last 60 min", per_360: "in the last 6 h", per_1440: "in the last 24 h", per_10080: "in the last 7 days",
    p_7d: "7 days", dia_anterior: "Previous day", dia_seguinte: "Next day", nota_dia: "Charts: average every 15 min.",
    a_ambiente: "Environment (15 min average)", a_sensor: "Sensor (last 60 readings)",
    nota_analise: 'Environment: danger, hot, cold, humid, dry or normal. Sensor: normal, noise, spike, drift or stuck; "no data" until there are 60 readings.',
    s_leituras: "Stored readings", s_primeira: "First reading", s_ultima: "Last reading",
    s_retencao: "Retention", s_porta: "Serial port", s_arduino: "Arduino",
    rodape: "DHT22 on an Arduino, data kept for 7 days.",
    aria_seccoes: "Sections", aria_escuro: "Toggle dark mode", titulo_escuro: "Dark mode", aria_idioma: "Change language",
    aria_periodo: "Period", aria_dia: "Day (last 7 days)",
    aria_g_temp: "Temperature, last 60 readings", aria_g_hum: "Humidity, last 60 readings",
    aria_g_co2: "CO2, last 60 readings", aria_g_gas: "Gas, last 60 readings",
    aria_m_temp: "Average temperature", aria_m_hum: "Average humidity",
    a_receber_curto: "Receiving readings", sem_leituras_curto: "No readings",
    a_receber: "Receiving readings, updated at {hora}",
    igual_media: "same as the last 15 min average", face_media: "{sinal}{valor} {un} vs the last 15 min average",
    sem_media: "no average in the last 15 min", ultima_hora: "last hour: {min} to {max} {un}",
    sem_ligacao: "No connection to the server", n_leituras: "{n} readings {texto}", neste_dia: "on this day",
    estado_http: "The server answered {status} to the status request", dias: "{n} days", atualizado: "Updated at {hora}",
    servidor_antigo: "The server is an old version: restart it", leituras_n: "{sensor} ({n} readings)",
    "v_perigo": "danger", "v_quente": "hot", "v_frio": "cold", "v_humido": "humid", "v_seco": "dry", "v_normal": "normal",
    "v_ruido": "noise", "v_pico": "spike", "v_deriva": "drift", "v_preso": "stuck", "v_sem dados": "no data",
  },
};
const LOCAL = { pt: "pt-PT", en: "en-GB" };
// escolha guardada; senao o idioma do browser (en -> ingles); senao portugues
const guardado = localStorage.getItem("idioma");
let idioma = guardado in TEXTOS ? guardado : navigator.language.startsWith("en") ? "en" : "pt";

// {nome} no texto e substituido pelo valor; chave desconhecida mostra a propria chave
function t(chave, valores = {}) {
  const texto = TEXTOS[idioma][chave] ?? chave;
  return texto.replace(/\{(\w+)\}/g, (_, nome) => valores[nome]);
}

// valor devolvido pelo servidor (ex.: "pico"); se nao estiver na tabela mostra-se como veio
const valorServidor = v => TEXTOS[idioma]["v_" + v] ?? v;

function traduzirPagina() {
  document.documentElement.lang = idioma;
  for (const e of document.querySelectorAll("[data-i]")) e.textContent = t(e.dataset.i);
  for (const e of document.querySelectorAll("[data-i-aria]")) e.setAttribute("aria-label", t(e.dataset.iAria));
  for (const e of document.querySelectorAll("[data-i-title]")) e.title = t(e.dataset.iTitle);
  // o botao mostra o idioma para onde vai mudar
  document.getElementById("idioma").textContent = idioma === "pt" ? "EN" : "PT";
}

traduzirPagina();

// --- Agora: valores atuais ---
const estado = document.getElementById("estado");
const estadoLateral = document.getElementById("estado_lateral");

const CAMPOS = {
  temperatura: { valor: document.getElementById("v_temperatura"), delta: document.getElementById("d_temperatura"), unidade: "°C" },
  humidade: { valor: document.getElementById("v_humidade"), delta: document.getElementById("d_humidade"), unidade: "%" },
};
for (const [nome, c] of Object.entries(CAMPOS)) c.intervalo = document.getElementById(`i_${nome}`);

// mostra a mensagem de estado; em erro limpa os numeros
function mostrarEstado(texto, ok) {
  estado.textContent = texto;
  estado.className = ok ? "estado ok" : "estado erro";
  // a barra lateral mostra o mesmo estado, em curto, seja qual for a seccao aberta
  estadoLateral.textContent = ok ? t("a_receber_curto") : t("sem_leituras_curto");
  estadoLateral.className = estado.className;

  if (ok) return;
  for (const nome of ["co2", "gas"]) document.getElementById(`v_${nome}`).textContent = "--";
  for (const c of Object.values(CAMPOS)) {
    c.valor.textContent = "--";
    c.delta.textContent = "";
    c.intervalo.textContent = "";
  }
}

// diferenca entre o valor atual e a media, em texto
function textoDelta(atual, media, unidade) {
  const d = atual - media;
  if (Math.abs(d) < 0.05) return t("igual_media");
  return t("face_media", { sinal: d > 0 ? "+" : "-", valor: Math.abs(d).toFixed(1), un: unidade });
}

// vai buscar a ultima leitura e a media e escreve-as na pagina
async function atualizar() {
  try {
    const [r, m] = await Promise.all([fetch("/"), fetch("/media")]);
    const d = await r.json();
    const v = await m.json();

    if (!r.ok) {
      mostrarEstado(d.detail, false);
      return;
    }

    mostrarEstado(t("a_receber", { hora: new Date().toLocaleTimeString(LOCAL[idioma]) }), true);
    // so vem com o simulador: sem sensor o campo nao existe
    for (const nome of ["co2", "gas"]) document.getElementById(`v_${nome}`).textContent = d[nome]?.toFixed(0) ?? "--";
    for (const [nome, c] of Object.entries(CAMPOS)) {
      c.valor.textContent = d[nome].toFixed(1);
      c.delta.textContent = m.ok ? textoDelta(d[nome], v[nome], c.unidade) : t("sem_media");
    }
  } catch (e) {
    mostrarEstado(t("sem_ligacao"), false);
  }
}

// o servidor responde com a ultima leitura guardada, por isso 1 s e barato
atualizar();
setInterval(atualizar, 1000);

// minimo e maximo da ultima hora, por baixo da diferenca para a media
async function atualizarUltimaHora() {
  try {
    const r = await fetch("/resumo?minutos=60");
    if (!r.ok) return;

    const d = await r.json();
    for (const [nome, c] of Object.entries(CAMPOS)) {
      c.intervalo.textContent = t("ultima_hora", { min: d[nome].min.toFixed(1), max: d[nome].max.toFixed(1), un: c.unidade });
    }
  } catch (e) {
    // atualizar() ja avisa que o servidor nao responde
  }
}

atualizarUltimaHora();
setInterval(atualizarUltimaHora, 5000);

// --- Barra lateral ---
// So a seccao escolhida fica visivel. O endereco (#estatisticas, ...) guarda qual, por isso um refresh mantem-na.
const seccoes = [...document.querySelectorAll("main section")];
const ligacoes = document.querySelectorAll("#sidebar nav a");

function mostrarSeccao() {
  // sem # ou com um # desconhecido abre na primeira (Ao vivo)
  const alvo = seccoes.find((s) => s.id === location.hash.slice(1)) ?? seccoes[0];

  seccoes.forEach((s) => s.classList.toggle("ativa", s === alvo));
  ligacoes.forEach((a) => {
    if (a.getAttribute("href") === "#" + alvo.id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function aoTopo() {
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => {
  mostrarSeccao();
  aoTopo();
});
mostrarSeccao();
// um refresh em #dia faz o browser saltar para a seccao, e no ecra estreito isso esconde o titulo atras da barra
window.addEventListener("load", aoTopo);

// --- Tema claro/escuro ---
const button_state_mode = document.getElementById("darkmode");

// liga ou desliga o modo escuro (o CSS escolhe o icone do botao)
function aplicarTema(escuro) {
  document.body.classList.toggle("dark", escuro);
}

// getItem devolve null se nunca guardaste nada, e "true" e um texto, nao um booleano
aplicarTema(localStorage.getItem("tema") === "dark");

button_state_mode.addEventListener("click", function () {
  const escuro = !document.body.classList.contains("dark");

  aplicarTema(escuro);
  localStorage.setItem("tema", escuro ? "dark" : "light");
});

// --- Graficos SVG ---
// unidades do viewBox do svg, nao pixeis
const LARGURA = 600;
const ALTURA = 200;
const MARGEM = { cima: 16, direita: 16, baixo: 28, esquerda: 56 };
const SVG_NS = "http://www.w3.org/2000/svg";

// alcance minimo, senao 0,1 °C enche o grafico todo
function escalaY(valores, alcanceMin) {
  let min = Math.min(...valores);
  let max = Math.max(...valores);

  if (max - min < alcanceMin) {
    const meio = (min + max) / 2;
    min = meio - alcanceMin / 2;
    max = meio + alcanceMin / 2;
  }
  return { min, max };
}

// textContent e setAttribute em vez de innerHTML: o texto nunca e lido como HTML
function criar(tag, atributos, texto) {
  const e = document.createElementNS(SVG_NS, tag);

  for (const [nome, valor] of Object.entries(atributos)) e.setAttribute(nome, valor);
  if (texto !== undefined) e.textContent = texto;

  return e;
}

// "2026-11-06 12:54" (UTC) -> "12:54" na hora local
function horaLocal(hora) {
  const d = new Date(hora.replace(" ", "T") + "Z");
  return d.toLocaleTimeString(LOCAL[idioma], { hour: "2-digit", minute: "2-digit" });
}

// desenha uma linha com eixos num svg; valores e horas tem o mesmo tamanho
function desenhar(id, valores, horas, unidade, alcanceMin) {
  const svg = document.getElementById(id);
  svg.replaceChildren();

  // sem leituras, Math.min() da Infinity
  if (valores.length === 0) return;

  const { min, max } = escalaY(valores, alcanceMin);
  const largura = LARGURA - MARGEM.esquerda - MARGEM.direita;
  const altura = ALTURA - MARGEM.cima - MARGEM.baixo;

  // o "|| 1" evita dividir por 0 com um so valor
  const x = i => MARGEM.esquerda + (i * largura) / ((valores.length - 1) || 1);

  // o y do SVG cresce para baixo
  const y = v => MARGEM.cima + altura - ((v - min) / (max - min)) * altura;

  for (const v of [min, (min + max) / 2, max]) {
    svg.append(criar("line", {
      class: "grelha",
      x1: MARGEM.esquerda, x2: LARGURA - MARGEM.direita,
      y1: y(v), y2: y(v),
    }));

    svg.append(criar("text", {
      class: "rotulo",
      x: MARGEM.esquerda - 8, y: y(v),
      "text-anchor": "end", "dominant-baseline": "middle",
    }, `${v.toFixed(1)}${unidade}`));
  }

  // com 1 ou 2 leituras as marcas coincidiam e as horas ficavam sobrepostas
  const ultimo = valores.length - 1;
  const marcas = [[0, "start"]];
  if (ultimo > 0) marcas.push([ultimo, "end"]);
  if (ultimo > 1) marcas.splice(1, 0, [Math.floor(ultimo / 2), "middle"]);

  for (const [i, ancora] of marcas) {
    svg.append(criar("text", {
      class: "rotulo",
      x: x(i), y: ALTURA - 8,
      "text-anchor": ancora,
    }, horaLocal(horas[i])));
  }

  const pontos = valores.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  svg.append(criar("polyline", { class: "linha", points: pontos }));

  // uma polyline com um so ponto nao desenha nada
  if (valores.length === 1) {
    svg.append(criar("circle", { class: "ponto", cx: x(0), cy: y(valores[0]), r: 3 }));
  }
}

// vai buscar os dados a `url` e desenha os graficos
// graficos: [id do svg, campo, unidade, alcance minimo do eixo Y]
async function carregar(url, campoHora, graficos) {
  try {
    const r = await fetch(url);
    if (!r.ok) return;

    const dados = await r.json();
    const horas = dados.map(d => d[campoHora]);

    for (const [id, campo, unidade, alcanceMin] of graficos) {
      desenhar(id, dados.map(d => d[campo]), horas, unidade, alcanceMin);
    }
  } catch (e) {
    // politica: sem ligacao ou erro do servidor, o grafico anterior fica como esta.
    // As linhas de texto (atualizar) ja avisam que o servidor nao responde.
  }
}

const GRAFICOS_ATUAL = [
  ["grafico_temperatura", "temperatura", " °C", 2],
  ["grafico_humidade", "humidade", " %", 5],
];

const GRAFICOS_MEDIA = [
  ["grafico_media_temperatura", "temperatura", " °C", 2],
  ["grafico_media_humidade", "humidade", " %", 5],
];

const GRAFICOS_GASES = [
  ["grafico_co2", "co2", " ppm", 100],
  ["grafico_gas", "gas", "", 50],
];

// o Arduino envia de 5 em 5 s
carregar("/gases?n=60", "hora", GRAFICOS_GASES);
setInterval(() => carregar("/gases?n=60", "hora", GRAFICOS_GASES), 5000);
carregar("/historico?n=60", "hora", GRAFICOS_ATUAL);
setInterval(() => carregar("/historico?n=60", "hora", GRAFICOS_ATUAL), 5000);

// --- Filtros, estatisticas e dia ---
// grupo de botoes onde so um esta ativo. Devolve uma funcao com o botao ativo.
function grupo(seletor, aoMudar) {
  const botoes = document.querySelectorAll(`${seletor} button`);
  let ativo = botoes[0];

  for (const b of botoes) {
    b.addEventListener("click", () => {
      ativo = b;
      for (const o of botoes) o.setAttribute("aria-pressed", o === b);
      aoMudar();
    });
  }
  return () => ativo;
}

const GRAFICOS_DIA = [
  ["grafico_dia_temperatura", "temperatura", " °C", 2],
  ["grafico_dia_humidade", "humidade", " %", 5],
];

// um so seletor de periodo: a tabela usa `minutos` e os graficos de media usam n (blocos) e passo (minutos de cada bloco)
const botaoPeriodo = grupo("#estatisticas .periodos", () => {
  notaMedia();
  carregarPeriodo();
  carregarMedias();
});

// texto por baixo dos graficos de media: depende do periodo escolhido
function notaMedia() {
  document.getElementById("media_nota").textContent = t("nota_" + botaoPeriodo().dataset.minutos);
}

function carregarMedias() {
  const { n, passo } = botaoPeriodo().dataset;
  carregar(`/medias?n=${n}&passo=${passo}`, "minuto", GRAFICOS_MEDIA);
}

// a media por minuto so muda uma vez por minuto
carregarMedias();
setInterval(carregarMedias, 60000);

// preenche uma tabela de estatisticas (ids prefixo_temperatura_min, ...)
async function preencherEstatisticas(url, prefixo, nota, texto) {
  const celulas = ["temperatura", "humidade"].flatMap(n => ["min", "media", "max"].map(c => [n, c]));

  try {
    const r = await fetch(url);
    const d = await r.json();

    if (!r.ok) {
      nota.textContent = d.detail;
      for (const [n, c] of celulas) document.getElementById(`${prefixo}_${n}_${c}`).textContent = "--";
      return;
    }

    nota.textContent = t("n_leituras", { n: d.leituras, texto });
    for (const [n, c] of celulas) document.getElementById(`${prefixo}_${n}_${c}`).textContent = d[n][c].toFixed(1);
  } catch (e) {
    // mesma politica dos graficos: o ultimo valor fica, atualizar() ja avisa que o servidor nao responde
  }
}

function carregarPeriodo() {
  const b = botaoPeriodo();
  preencherEstatisticas(`/resumo?minutos=${b.dataset.minutos}`, "periodo", document.getElementById("stats_n"), t("per_" + b.dataset.minutos));
}

carregarPeriodo();
setInterval(carregarPeriodo, 5000);

// dia: so os ultimos 7 dias existem (a base de dados apaga o resto)
const diaData = document.getElementById("dia_data");
const doisDigitos = n => String(n).padStart(2, "0");
const dataLocal = d => `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;

const hoje = new Date();
const maisAntigo = new Date();
maisAntigo.setDate(hoje.getDate() - 6);
diaData.max = dataLocal(hoje);
diaData.min = dataLocal(maisAntigo);
diaData.value = dataLocal(hoje);

// meia-noite local ate meia-noite local, em UTC como o servidor guarda
function limitesDia(valor) {
  const [a, m, d] = valor.split("-").map(Number);
  const de = new Date(a, m - 1, d).toISOString();
  const ate = new Date(a, m - 1, d + 1).toISOString();
  return `de=${encodeURIComponent(de)}&ate=${encodeURIComponent(ate)}`;
}

function carregarDia() {
  if (!diaData.value) return;

  const limites = limitesDia(diaData.value);
  preencherEstatisticas(`/resumo?${limites}`, "dia", document.getElementById("dia_n"), t("neste_dia"));
  carregar(`/medias?n=96&passo=15&${limites}`, "minuto", GRAFICOS_DIA);
}

function mudarDia(delta) {
  if (!diaData.value) return;

  const [a, m, d] = diaData.value.split("-").map(Number);
  const novo = dataLocal(new Date(a, m - 1, d + delta));
  // comparar texto YYYY-MM-DD funciona porque a ordem alfabetica e a das datas
  if (novo < diaData.min || novo > diaData.max) return;

  diaData.value = novo;
  carregarDia();
}

diaData.addEventListener("change", carregarDia);
document.getElementById("dia_anterior").addEventListener("click", () => mudarDia(-1));
document.getElementById("dia_seguinte").addEventListener("click", () => mudarDia(1));

carregarDia();
setInterval(carregarDia, 60000);

// --- Sistema: o que o servidor guarda e o estado do Arduino ---
// "2026-11-06 12:54:07" (UTC) -> data e hora local
function dataHoraLocal(hora) {
  return new Date(hora.replace(" ", "T") + "Z").toLocaleString(LOCAL[idioma]);
}

async function carregarSistema() {
  const nota = document.getElementById("sistema_nota");
  try {
    const r = await fetch("/estado");
    if (!r.ok) {
      nota.textContent = t("estado_http", { status: r.status });
      return;
    }
    const d = await r.json();

    document.getElementById("s_leituras").textContent = d.leituras;
    document.getElementById("s_primeira").textContent = d.primeira ? dataHoraLocal(d.primeira) : "--";
    document.getElementById("s_ultima").textContent = d.ultima_leitura ? dataHoraLocal(d.ultima_leitura) : "--";
    document.getElementById("s_retencao").textContent = t("dias", { n: d.retencao_dias });
    document.getElementById("s_porta").textContent = d.porta;
    document.getElementById("s_arduino").textContent = d.arduino;
    nota.textContent = t("atualizado", { hora: new Date().toLocaleTimeString(LOCAL[idioma]) });
  } catch (e) {
    nota.textContent = t("sem_ligacao");
  }
}

carregarSistema();
setInterval(carregarSistema, 5000);

// --- Analise: estado do ambiente e comportamento do sensor ---
async function carregarAnalise() {
  const nota = document.getElementById("analise_nota");
  let e, a, ambiente, sensor;
  try {
    [e, a] = await Promise.all([fetch("/estatisticas"), fetch("/analise")]);
    ambiente = await e.json();
    sensor = await a.json();
  } catch (err) {
    nota.textContent = t("sem_ligacao");
    return;
  }

  // so aqui o servidor respondeu; se faltar o campo "estado" e um servidor antigo, sem reiniciar
  if (e.ok && !ambiente.estado) {
    nota.textContent = t("servidor_antigo");
    return;
  }

  if (e.ok) {
    document.getElementById("a_ambiente").textContent = valorServidor(ambiente.estado);
    document.getElementById("a_temperatura").textContent = `${ambiente.temperatura.toFixed(1)} °C`;
    document.getElementById("a_humidade").textContent = `${ambiente.humidade.toFixed(1)} %`;
  } else {
    for (const id of ["a_ambiente", "a_temperatura", "a_humidade"]) document.getElementById(id).textContent = "--";
  }
  document.getElementById("a_sensor").textContent = a.ok ? t("leituras_n", { sensor: valorServidor(sensor.sensor), n: sensor.leituras }) : "--";
  nota.textContent = e.ok ? t("atualizado", { hora: new Date().toLocaleTimeString(LOCAL[idioma]) }) : ambiente.detail;
}

carregarAnalise();
setInterval(carregarAnalise, 5000);

// --- Idioma: o botao troca e recarrega os textos que o script escreve ---
function mudarIdioma() {
  idioma = idioma === "pt" ? "en" : "pt";
  localStorage.setItem("idioma", idioma);
  traduzirPagina();
  notaMedia();
  atualizar();
  atualizarUltimaHora();
  carregarPeriodo();
  carregarDia();
  carregarSistema();
  carregarAnalise();
  // as horas dos graficos mudam de formato
  carregar("/historico?n=60", "hora", GRAFICOS_ATUAL);
  carregar("/gases?n=60", "hora", GRAFICOS_GASES);
  carregarMedias();
}

document.getElementById("idioma").addEventListener("click", mudarIdioma);
notaMedia();
