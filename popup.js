const TEXTS = {
  it: {
    subtitle: "Modalità Hacker: Gemini 3.8 Flash\u00A0⚡",
    statTitle: "Scene spiegate",
    statDesc: "Zero costi API consumati!",
    info: "L'estensione usa il tuo account Gemini: ogni domanda conta nei suoi limiti.",
    loading: "Caricamento limiti..."
  },
  en: {
    subtitle: "Hacker mode: Gemini 3.8 Flash\u00A0⚡",
    statTitle: "Scenes explained",
    statDesc: "Zero API costs!",
    info: "The extension uses your Gemini account: every question counts towards its limits.",
    loading: "Loading limits..."
  },
  es: {
    subtitle: "Modo hacker: Gemini 3.8 Flash\u00A0⚡",
    statTitle: "Escenas explicadas",
    statDesc: "¡Cero costes de API!",
    info: "La extensión usa tu cuenta de Gemini: cada pregunta cuenta para sus límites.",
    loading: "Cargando límites..."
  },
  fr: {
    subtitle: "Mode hacker : Gemini 3.8 Flash\u00A0⚡",
    statTitle: "Scènes expliquées",
    statDesc: "Zéro coût d'API !",
    info: "L'extension utilise votre compte Gemini : chaque question compte dans ses limites.",
    loading: "Chargement des limites..."
  },
  de: {
    subtitle: "Hacker-Modus: Gemini 3.8 Flash\u00A0⚡",
    statTitle: "Erklärte Szenen",
    statDesc: "Keine API-Kosten!",
    info: "Die Erweiterung nutzt dein Gemini-Konto: Jede Frage zählt zu dessen Limits.",
    loading: "Limits werden geladen..."
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const usageLimitsEl = document.getElementById('usageLimits');

  // La lingua è quella scelta nel pannello, il contatore sta nella memoria del browser
  chrome.storage.local.get(['appLanguage', 'totalScenesExplained'], (result) => {
    const language = TEXTS[result.appLanguage] ? result.appLanguage : 'it';
    const texts = TEXTS[language];

    document.documentElement.lang = language;
    for (const id of ['subtitle', 'statTitle', 'statDesc', 'info']) {
      document.getElementById(id).textContent = texts[id];
    }
    document.getElementById('sceneCount').textContent = result.totalScenesExplained || 0;
    if (!usageLimitsEl.textContent) usageLimitsEl.textContent = texts.loading;
  });

  chrome.runtime.onMessage.addListener((request) => {
    if (request.action === "updateUsageLimits" && request.limits) {
      usageLimitsEl.textContent = request.limits;
    }
  });

  // I limiti arrivano dopo, con il messaggio updateUsageLimits
  chrome.runtime.sendMessage({ action: "getUsageLimits" }, () => {
    chrome.runtime.lastError;
  });
});
