/* ==========================================================================
   LIGHT ORGANIC OS — Global Navigation Shell, Quick Menu, Launcher & Ctrl+K
   Compartilhado por todo o ecossistema web do Matheus Gabriel (Projeto Snake)
   ========================================================================== */
(function () {
  if (window.__LO_SHELL_INITIALIZED__) return;
  window.__LO_SHELL_INITIALIZED__ = true;

  // Catálogo real e verificado do ecossistema (sem URLs fictícias)
  const ECOSYSTEM_APPS = [
    // SISTEMA
    {
      id: "central-comando",
      name: "Central de Comando",
      desc: "Painel principal do Light Organic OS",
      url: "https://matheusantunesx123-hub.github.io/painel/",
      cat: "Sistema",
      host: "GitHub Pages",
      icon: "layout-grid",
      keywords: "inicio home dashboard painel geral central comando"
    },
    {
      id: "painel-oracle",
      name: "Painel Servidor Oracle",
      desc: "Telemetria VPS, PM2, Nubank e Ampere",
      url: "https://157-151-15-149.sslip.io/",
      cat: "Sistema",
      host: "VPS Oracle",
      icon: "server",
      keywords: "oracle vps pm2 ram cpu nubank fatura"
    },
    {
      id: "siyuan-hub",
      name: "SiYuan Snake Hub",
      desc: "Central PWA integrada e configurações",
      url: "http://100.112.218.88:6807/",
      cat: "Sistema",
      host: "Debian",
      icon: "sliders",
      keywords: "siyuan hub config configuracoes pwa"
    },
    {
      id: "sogep",
      name: "SOGEP Painéis",
      desc: "Portal de gerenciamento de painéis",
      url: "https://projeto-snake-cloudflare.pages.dev/oracle",
      cat: "Sistema",
      host: "VPS Oracle",
      icon: "layers",
      keywords: "sogep pgp catalogo"
    },

    // INFRAESTRUTURA
    {
      id: "portal-debian",
      name: "Portal Servidor Debian",
      desc: "matheusserver · 14 containers Docker",
      url: "http://100.112.218.88/",
      cat: "Infraestrutura",
      host: "Debian",
      icon: "hard-drive",
      keywords: "debian servidor casa matheusserver docker"
    },
    {
      id: "portainer",
      name: "Portainer Docker",
      desc: "Gerenciar containers, imagens e volumes",
      url: "https://100.112.218.88:9443/",
      cat: "Infraestrutura",
      host: "Debian",
      icon: "box",
      keywords: "docker portainer containers"
    },
    {
      id: "cockpit",
      name: "Cockpit Linux",
      desc: "CPU, discos, rede e terminal web",
      url: "https://100.112.218.88:9090/",
      cat: "Infraestrutura",
      host: "Debian",
      icon: "terminal",
      keywords: "linux cockpit terminal ssh"
    },
    {
      id: "uptime-kuma",
      name: "Uptime Kuma",
      desc: "Monitoramento de quedas e disponibilidade",
      url: "http://100.112.218.88:3001/",
      cat: "Infraestrutura",
      host: "Debian",
      icon: "activity",
      keywords: "monitoramento uptime alertas status"
    },
    {
      id: "dozzle",
      name: "Dozzle Logs",
      desc: "Streaming de logs Docker ao vivo",
      url: "http://100.112.218.88:9999/",
      cat: "Infraestrutura",
      host: "Debian",
      icon: "file-text",
      keywords: "logs erros docker dozzle"
    },
    {
      id: "omninet",
      name: "OmniNet Rede",
      desc: "Radar Wi-Fi, roteador, ping e portas",
      url: "https://rede.157-151-15-149.sslip.io/",
      cat: "Infraestrutura",
      host: "VPS Oracle",
      icon: "wifi",
      keywords: "rede wifi roteador ping portas omninet"
    },
    {
      id: "central-rede-mercusys",
      name: "Central de Rede & MR60X",
      desc: "Wi-Fi 6, portas TCP/UDP em uso, UPnP e tráfego ao vivo",
      url: "http://localhost:8006/",
      cat: "Infraestrutura",
      host: "Notebook Local",
      icon: "wifi",
      keywords: "rede wifi mercusys mr60x roteador portas tcp udp upnp speedtest dns"
    },
    {
      id: "adguard",
      name: "AdGuard Home DNS",
      desc: "Bloqueador de anúncios e DNS local",
      url: "http://100.112.218.88:3000/",
      cat: "Infraestrutura",
      host: "Debian",
      icon: "shield",
      keywords: "dns adguard bloqueador anuncios"
    },
    {
      id: "cloudflare-hub",
      name: "Cloudflare Edge Hub",
      desc: "Banco D1 SQL, KV e roteador Edge",
      url: "https://projeto-snake-cloudflare.pages.dev/",
      cat: "Infraestrutura",
      host: "Cloudflare",
      icon: "cloud",
      keywords: "cloudflare d1 kv workers edge"
    },

    // AUTOMAÇÃO
    {
      id: "home-assistant",
      name: "Home Assistant (Nuvem)",
      desc: "Casa inteligente, Tuya e Alexa",
      url: "https://ha.157-151-15-149.sslip.io/",
      cat: "Automação",
      host: "VPS Oracle",
      icon: "home",
      keywords: "casa inteligente home assistant alexa luzes tuya"
    },
    {
      id: "home-assistant-local",
      name: "Home Assistant (Local)",
      desc: "Automação local offline no Debian",
      url: "http://100.112.218.88:8123/",
      cat: "Automação",
      host: "Debian",
      icon: "home",
      keywords: "casa local home assistant debian"
    },
    {
      id: "central-iot",
      name: "Central IoT & RF 433MHz",
      desc: "Sensores MQTT, ESP32 e controles RF",
      url: "https://iot.157-151-15-149.sslip.io/",
      cat: "Automação",
      host: "VPS Oracle",
      icon: "cpu",
      keywords: "iot mqtt esp32 rf sensores reles"
    },
    {
      id: "n8n-oracle",
      name: "n8n Automações (Nuvem)",
      desc: "Fluxos visuais e webhooks HTTPS",
      url: "https://n8n.157-151-15-149.sslip.io/",
      cat: "Automação",
      host: "VPS Oracle",
      icon: "workflow",
      keywords: "n8n webhooks automacoes fluxos"
    },
    {
      id: "n8n-debian",
      name: "n8n Automações (Local)",
      desc: "Fluxos locais com 8GB RAM no Debian",
      url: "http://100.112.218.88:5678/",
      cat: "Automação",
      host: "Debian",
      icon: "workflow",
      keywords: "n8n local debian automacoes"
    },
    {
      id: "esphome",
      name: "ESPHome Firmwares",
      desc: "Compilar e atualizar ESP32 via OTA",
      url: "http://localhost:2027/",
      cat: "Automação",
      host: "Túnel SSH",
      icon: "cpu",
      keywords: "esphome esp32 firmware ota"
    },

    // INTELIGÊNCIA
    {
      id: "omniroute",
      name: "OmniRoute IA Gateway",
      desc: "Roteador unificado Gemini, Groq e DeepSeek",
      url: "https://ai.157-151-15-149.sslip.io/",
      cat: "Inteligência",
      host: "VPS Oracle",
      icon: "sparkles",
      keywords: "ia omniroute llm gemini groq deepseek"
    },
    {
      id: "antigravity-chat",
      name: "Antigravity Chat Web",
      desc: "Chat biométrico com memória e conversas",
      url: "https://chat.157-151-15-149.sslip.io/",
      cat: "Inteligência",
      host: "VPS Oracle",
      icon: "message-square",
      keywords: "chat antigravity ia conversas"
    },
    {
      id: "whatsapp-hub",
      name: "WhatsApp Intelligence Hub",
      desc: "Central 24/7 do WhatsApp + IA e mídias",
      url: "https://whatsapp.157-151-15-149.sslip.io/",
      cat: "Inteligência",
      host: "VPS Oracle",
      icon: "message-square",
      keywords: "whatsapp hub ia conversas grupos midias figurinhas"
    },
    {
      id: "prompt-studio",
      name: "Prompt Studio IA",
      desc: "Engenharia, auditoria e cadeia de prompts",
      url: "https://prompt.157-151-15-149.sslip.io/",
      cat: "Inteligência",
      host: "VPS Oracle",
      icon: "wand",
      keywords: "prompt studio engenharia ia"
    },
    {
      id: "browser-use",
      name: "BrowserUse Studio",
      desc: "Agente web autônomo 24h com noVNC",
      url: "http://100.112.218.88:8095/",
      cat: "Inteligência",
      host: "Debian",
      icon: "globe",
      keywords: "browser use robo web agente novnc"
    },
    {
      id: "artemis-mobile",
      name: "Artemis Mobile Agent",
      desc: "Automação autônoma Android via ADB",
      url: "http://localhost:8000/",
      cat: "Inteligência",
      host: "Local",
      icon: "smartphone",
      keywords: "artemis celular android adb mobile"
    },
    {
      id: "email-classifier",
      name: "E-mails IA (Gmail)",
      desc: "Triagem inteligente e anti-fraude Gmail",
      url: "https://email.157-151-15-149.sslip.io/",
      cat: "Inteligência",
      host: "VPS Oracle",
      icon: "mail",
      keywords: "email gmail classificador ia fraude"
    },
    {
      id: "jarvis-voice",
      name: "Jarvis Voz & Mi Box",
      desc: "Assistente de voz residencial Edge TTS",
      url: "https://voice.157-151-15-149.sslip.io/",
      cat: "Inteligência",
      host: "VPS Oracle",
      icon: "mic",
      keywords: "jarvis voz audio mibox"
    },

    // PRODUTIVIDADE
    {
      id: "siyuan-notes",
      name: "SiYuan Notes",
      desc: "Base de conhecimento, notas e estudos",
      url: "http://100.112.218.88:6806/",
      cat: "Produtividade",
      host: "Debian",
      icon: "book-open",
      keywords: "notas siyuan caderno estudos"
    },
    {
      id: "telegram-cloud",
      name: "Telegram Cloud",
      desc: "Nuvem pessoal ilimitada e backups",
      url: "https://nuvem.157-151-15-149.sslip.io/",
      cat: "Produtividade",
      host: "VPS Oracle",
      icon: "cloud",
      keywords: "nuvem telegram arquivos backups"
    },
    {
      id: "filebrowser",
      name: "FileBrowser (HD M:)",
      desc: "Arquivos do disco de 500GB pelo navegador",
      url: "http://100.112.218.88:5000/",
      cat: "Produtividade",
      host: "Debian",
      icon: "folder",
      keywords: "arquivos filebrowser disco hd"
    },
    {
      id: "github-radar",
      name: "Radar GitHub",
      desc: "Caçador e monitor de repositórios open-source",
      url: "http://100.112.218.88:8096/",
      cat: "Produtividade",
      host: "Debian",
      icon: "compass",
      keywords: "github radar repositorios projetos"
    },
    {
      id: "vaultwarden",
      name: "Vaultwarden Cofre",
      desc: "Cofre criptografado de senhas (Bitwarden)",
      url: "https://cofre.157-151-15-149.sslip.io/",
      cat: "Produtividade",
      host: "VPS Oracle",
      icon: "lock",
      keywords: "senhas cofre vaultwarden bitwarden"
    },
    {
      id: "cli-hub",
      name: "CLI-Anything Hub",
      desc: "103 ferramentas desktop integradas à IA",
      url: "https://matheusantunesx123-hub.github.io/painel/cli_hub.html",
      cat: "Produtividade",
      host: "Web/Local",
      icon: "terminal",
      keywords: "cli ferramentas terminal programas"
    },
    {
      id: "esp-lab-3d",
      name: "Laboratório 3D ESP32",
      desc: "Simulador interativo de fiação pino a pino",
      url: "https://matheusantunesx123-hub.github.io/esp32-3d-lab/",
      cat: "Produtividade",
      host: "GitHub Pages",
      icon: "cpu",
      keywords: "esp32 3d simulador pinout sensores"
    },
    {
      id: "spotify-tempo",
      name: "Spotify Máquina do Tempo",
      desc: "Exploração nostálgica e estatísticas musicais",
      url: "https://matheusantunesx123-hub.github.io/Site-Pessoal-ProgWeb-2026/maquina-do-tempo/",
      cat: "Produtividade",
      host: "GitHub Pages",
      icon: "music",
      keywords: "spotify musica maquina do tempo"
    }
  ];

  // Lucide-style crisp inline SVGs (24x24, stroke-width 1.85)
  const SVG_ICONS = {
    "leaf": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    "search": '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    "layout-grid": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    "zap": '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    "server": '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
    "sliders": '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    "layers": '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    "hard-drive": '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',
    "box": '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    "terminal": '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    "activity": '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
    "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    "wifi": '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
    "shield": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    "cloud": '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    "home": '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    "cpu": '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    "workflow": '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
    "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    "wand": '<path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h.01"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/>',
    "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    "smartphone": '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    "mic": '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    "book-open": '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    "folder": '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    "compass": '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    "music": '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    "bell": '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    "settings": '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    "refresh": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    "menu": '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };

  function icon(name, size = 16) {
    const inner = SVG_ICONS[name] || SVG_ICONS["globe"];
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Toast API global
  let toastStack = null;
  function ensureToastStack() {
    if (!toastStack) {
      toastStack = document.createElement("div");
      toastStack.className = "lo-toast-stack";
      toastStack.setAttribute("aria-live", "polite");
      document.body.appendChild(toastStack);
    }
    return toastStack;
  }

  window.loToast = function (message, type = "info", duration = 3600) {
    const stack = ensureToastStack();
    const el = document.createElement("div");
    el.className = `lo-toast is-${type}`;
    el.innerHTML = `<span>${esc(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      el.style.transition = "all 180ms ease";
      setTimeout(() => el.remove(), 200);
    }, duration);
  };

  function detectAppMeta() {
    const cfg = window.LIGHT_ORGANIC_CONFIG || {};
    const host = (window.location.hostname || "").toLowerCase();
    const port = window.location.port || "";
    const path = (window.location.pathname || "").toLowerCase();
    const docTitle = (document.title || "Projeto Snake").split("·")[0].split("|")[0].split("—")[0].trim();

    let appName = cfg.appName || docTitle || "Light Organic OS";
    let statusText = cfg.statusText || "Online";
    let quickLinks = Array.isArray(cfg.quickLinks) ? cfg.quickLinks : null;

    if (!quickLinks) {
      // Gera menu rápido contextual real conforme a aplicação
      if (host.includes("157-151-15-149") && !host.includes(".157-151")) {
        appName = cfg.appName || "Painel Servidor Oracle";
        quickLinks = [
          { label: "Central de Comando", desc: "Voltar ao portal principal", url: "https://matheusantunesx123-hub.github.io/painel/", icon: "layout-grid" },
          { label: "Home Assistant", desc: "Automação residencial", url: "https://ha.157-151-15-149.sslip.io/", icon: "home" },
          { label: "Central IoT & RF", desc: "Sensores e ESP32", url: "https://iot.157-151-15-149.sslip.io/", icon: "cpu" },
          { label: "OmniRoute IA", desc: "Gateway multi-modelo", url: "https://ai.157-151-15-149.sslip.io/", icon: "sparkles" },
          { label: "Antigravity Chat", desc: "Conversas & memória", url: "https://chat.157-151-15-149.sslip.io/", icon: "message-square" },
          { label: "Telegram Cloud", desc: "Nuvem de arquivos", url: "https://nuvem.157-151-15-149.sslip.io/", icon: "cloud" },
          { label: "Portal Debian", desc: "Servidor doméstico", url: "http://100.112.218.88/", icon: "hard-drive" }
        ];
      } else if (host === "100.112.218.88" || host === "matheusserver") {
        quickLinks = [
          { label: "Central de Comando", desc: "Portal geral do ecossistema", url: "https://matheusantunesx123-hub.github.io/painel/", icon: "layout-grid" },
          { label: "Portal Debian", desc: "Visão geral do servidor", url: "http://100.112.218.88/", icon: "hard-drive" },
          { label: "SiYuan Snake Hub", desc: "Central integrada PWA", url: "http://100.112.218.88:6807/", icon: "sliders" },
          { label: "SiYuan Notes", desc: "Anotações e estudos", url: "http://100.112.218.88:6806/", icon: "book-open" },
          { label: "BrowserUse Studio", desc: "Agente web 24h", url: "http://100.112.218.88:8095/", icon: "globe" },
          { label: "Radar GitHub", desc: "Caçador de projetos", url: "http://100.112.218.88:8096/", icon: "compass" },
          { label: "Portainer Docker", desc: "Containers do Debian", url: "https://100.112.218.88:9443/", icon: "box" },
          { label: "Uptime Kuma", desc: "Monitoramento ao vivo", url: "http://100.112.218.88:3001/", icon: "activity" }
        ];
      } else {
        quickLinks = [
          { label: "Central de Comando", desc: "Dashboard principal do ecossistema", url: "https://matheusantunesx123-hub.github.io/painel/", icon: "layout-grid" },
          { label: "Painel Oracle", desc: "VPS, PM2, RAM e Fatura Nubank", url: "https://157-151-15-149.sslip.io/", icon: "server" },
          { label: "Portal Debian", desc: "Servidor de casa e Docker", url: "http://100.112.218.88/", icon: "hard-drive" },
          { label: "Home Assistant", desc: "Casa inteligente e Alexa", url: "https://ha.157-151-15-149.sslip.io/", icon: "home" },
          { label: "SiYuan Snake Hub", desc: "Central unificada e configurações", url: "http://100.112.218.88:6807/", icon: "sliders" },
          { label: "Prompt Studio IA", desc: "Arquiteto de prompts", url: "https://prompt.157-151-15-149.sslip.io/", icon: "wand" },
          { label: "Artemis Mobile", desc: "Automação Android local", url: "http://localhost:8000/", icon: "smartphone" }
        ];
      }
    }

    return {
      appName,
      statusText,
      quickLinks,
      showSidebarToggle: Boolean(cfg.showSidebarToggle),
      onSidebarToggle: typeof cfg.onSidebarToggle === "function" ? cfg.onSidebarToggle : null,
      extraActions: Array.isArray(cfg.extraActions) ? cfg.extraActions : [],
      skipTopbar: Boolean(cfg.skipTopbar)
    };
  }

  function mountShell() {
    if (!document.body) return;
    // Se embutido em iframe (?embed=1), não duplica a barra superior
    const qs = new URLSearchParams(window.location.search);
    if (qs.get("embed") === "1") return;

    const meta = detectAppMeta();
    if (meta.skipTopbar) return;

    const cs = getComputedStyle(document.documentElement);
    const themeLabel = (cs.getPropertyValue("--snake-theme-label").trim().replace(/^["']|["']$/g, "")) || "SNAKE OS";
    const themeBg = cs.getPropertyValue("--lo-bg").trim();
    if (themeBg) {
      let metaTheme = document.querySelector('meta[name="theme-color"]');
      if (!metaTheme) {
        metaTheme = document.createElement("meta");
        metaTheme.name = "theme-color";
        document.head.appendChild(metaTheme);
      }
      metaTheme.content = themeBg;
    }

    document.body.classList.add("lo-has-topbar");

    // 1. TOPBAR
    const nav = document.createElement("header");
    nav.className = "lo-topbar";
    nav.setAttribute("role", "banner");
    nav.setAttribute("aria-label", `Navegação global ${themeLabel}`);

    const sidebarToggleHtml = meta.showSidebarToggle
      ? `<button type="button" class="lo-top-btn is-icon" id="lo-btn-sidebar" title="Alternar menu lateral" aria-label="Alternar menu lateral">${icon("menu", 16)}</button>`
      : "";

    nav.innerHTML = `
      <div class="lo-topbar-left">
        ${sidebarToggleHtml}
        <a class="lo-brand" href="https://matheusantunesx123-hub.github.io/painel/" title="Ir para a Central de Comando">
          <span class="lo-brand-mark">${icon("leaf", 17)}</span>
          <span class="lo-brand-meta">
            <span class="lo-brand-eyebrow">${esc(themeLabel)}</span>
            <span class="lo-brand-name">${esc(meta.appName)}</span>
          </span>
        </a>
      </div>

      <div class="lo-topbar-center">
        <button type="button" class="lo-search-trigger" id="lo-btn-cmdk" aria-label="Pesquisa global e comandos rápidos (Ctrl+K)">
          <span class="lo-search-trigger-left">
            ${icon("search", 15)}
            <span class="lo-search-trigger-label">Pesquisar apps, serviços ou ações...</span>
          </span>
          <span class="lo-kbd">Ctrl K</span>
        </button>
      </div>

      <div class="lo-topbar-right">
        <span class="lo-status-pill lo-hide-mobile" id="lo-global-status" title="Estado operacional da aplicação">
          <span class="lo-status-dot"></span>
          <span>${esc(meta.statusText)}</span>
        </span>
        <button type="button" class="lo-top-btn" id="lo-btn-quick" aria-expanded="false" aria-controls="lo-quick-popover">
          ${icon("zap", 15)}
          <span class="lo-hide-mobile">Acesso rápido</span>
        </button>
        <button type="button" class="lo-top-btn is-primary" id="lo-btn-launcher" aria-expanded="false" aria-controls="lo-launcher-popover">
          ${icon("layout-grid", 15)}
          <span class="lo-hide-mobile">Apps</span>
        </button>
        <a class="lo-top-btn is-icon lo-hide-mobile" href="https://157-151-15-149.sslip.io/passkeys" target="_blank" rel="noopener noreferrer" title="Perfil, Segurança e Passkeys">
          ${icon("user", 15)}
        </a>
      </div>
    `;

    // 2. QUICK MENU POPOVER
    const quickPop = document.createElement("div");
    quickPop.id = "lo-quick-popover";
    quickPop.className = "lo-popover is-narrow";
    quickPop.setAttribute("role", "dialog");
    quickPop.setAttribute("aria-label", "Menu de acesso rápido");
    quickPop.innerHTML = `
      <div class="lo-popover-head">
        <div>
          <div class="lo-popover-title">Acesso Rápido</div>
          <div class="lo-popover-sub">Atalhos contextuais e ações reais</div>
        </div>
        <button type="button" class="lo-top-btn is-icon" data-lo-close aria-label="Fechar">${icon("x", 15)}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${meta.quickLinks.map((q) => `
          <a class="lo-launcher-item" href="${esc(q.url)}" ${q.url.startsWith("#") ? "" : 'target="_self"'}>
            <span class="lo-launcher-icon">${icon(q.icon || "globe", 15)}</span>
            <span class="lo-launcher-text">
              <span class="lo-launcher-name">${esc(q.label)}</span>
              <span class="lo-launcher-desc">${esc(q.desc || "")}</span>
            </span>
          </a>
        `).join("")}
      </div>
      <div style="display:flex;gap:8px;padding-top:8px;border-top:1px solid var(--lo-border);">
        <button type="button" class="lo-btn" style="flex:1;min-height:34px;font-size:0.8rem;" id="lo-act-reload">${icon("refresh", 14)} Atualizar</button>
        <a class="lo-btn" style="flex:1;min-height:34px;font-size:0.8rem;" href="http://100.112.218.88:6807/?tab=config" target="_blank" rel="noopener noreferrer">${icon("settings", 14)} Config Hub</a>
      </div>
    `;

    // 3. GLOBAL LAUNCHER POPOVER
    const cats = ["Sistema", "Infraestrutura", "Automação", "Inteligência", "Produtividade"];
    const launcherHtml = cats.map((cat) => {
      const items = ECOSYSTEM_APPS.filter((a) => a.cat === cat);
      if (!items.length) return "";
      return `
        <div class="lo-launcher-group">
          <div class="lo-launcher-group-title">${esc(cat)} · ${items.length}</div>
          <div class="lo-launcher-grid">
            ${items.map((a) => `
              <a class="lo-launcher-item" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">
                <span class="lo-launcher-icon">${icon(a.icon, 15)}</span>
                <span class="lo-launcher-text">
                  <span class="lo-launcher-name">${esc(a.name)}</span>
                  <span class="lo-launcher-desc">${esc(a.desc)}</span>
                  <span class="lo-launcher-host">${esc(a.host)}</span>
                </span>
              </a>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");

    const launcherPop = document.createElement("div");
    launcherPop.id = "lo-launcher-popover";
    launcherPop.className = "lo-popover";
    launcherPop.setAttribute("role", "dialog");
    launcherPop.setAttribute("aria-label", "Launcher global de aplicações");
    launcherPop.innerHTML = `
      <div class="lo-popover-head">
        <div>
          <div class="lo-popover-title">Launcher Global · Ecossistema Projeto Snake</div>
          <div class="lo-popover-sub">Navegue entre todas as aplicações verificadas sem digitar URLs</div>
        </div>
        <button type="button" class="lo-top-btn is-icon" data-lo-close aria-label="Fechar">${icon("x", 15)}</button>
      </div>
      ${launcherHtml}
    `;

    // 4. COMMAND PALETTE (Ctrl+K)
    const cmdkBackdrop = document.createElement("div");
    cmdkBackdrop.id = "lo-cmdk-backdrop";
    cmdkBackdrop.className = "lo-cmdk-backdrop";
    cmdkBackdrop.setAttribute("role", "dialog");
    cmdkBackdrop.setAttribute("aria-modal", "true");
    cmdkBackdrop.setAttribute("aria-label", "Pesquisa global e comandos rápidos");
    cmdkBackdrop.innerHTML = `
      <div class="lo-cmdk-dialog">
        <div class="lo-cmdk-input-row">
          ${icon("search", 18)}
          <input type="text" class="lo-cmdk-input" id="lo-cmdk-input" placeholder="Digite para abrir um painel, servidor, serviço ou comando..." autocomplete="off" />
          <span class="lo-kbd">Esc</span>
        </div>
        <div class="lo-cmdk-list" id="lo-cmdk-list"></div>
        <div class="lo-cmdk-foot">
          <span>Use <strong>↑ ↓</strong> para navegar e <strong>Enter</strong> para abrir</span>
          <span>${esc(themeLabel)} · ${ECOSYSTEM_APPS.length} destinos</span>
        </div>
      </div>
    `;

    document.body.prepend(nav);
    document.body.appendChild(quickPop);
    document.body.appendChild(launcherPop);
    document.body.appendChild(cmdkBackdrop);

    // State & Event Wiring
    const btnQuick = document.getElementById("lo-btn-quick");
    const btnLauncher = document.getElementById("lo-btn-launcher");
    const btnCmdk = document.getElementById("lo-btn-cmdk");
    const btnSidebar = document.getElementById("lo-btn-sidebar");
    const cmdkInput = document.getElementById("lo-cmdk-input");
    const cmdkList = document.getElementById("lo-cmdk-list");

    let selectedIdx = 0;
    let currentItems = [];

    function closePopovers() {
      quickPop.classList.remove("is-open");
      launcherPop.classList.remove("is-open");
      btnQuick.classList.remove("is-active");
      btnQuick.setAttribute("aria-expanded", "false");
      btnLauncher.setAttribute("aria-expanded", "false");
    }

    function openCmdk() {
      closePopovers();
      cmdkBackdrop.classList.add("is-open");
      cmdkInput.value = "";
      renderCmdk("");
      setTimeout(() => cmdkInput.focus(), 20);
    }

    function closeCmdk() {
      cmdkBackdrop.classList.remove("is-open");
    }

    const BUILTIN_ACTIONS = [
      {
        id: "act-reload",
        name: "Recarregar página atual",
        desc: "Atualiza dados e interface desta janela",
        cat: "Ações Rápidas",
        host: "Ação",
        icon: "refresh",
        keywords: "recarregar atualizar refresh f5",
        run: () => window.location.reload()
      },
      {
        id: "act-copy-url",
        name: "Copiar endereço desta página",
        desc: "Copia a URL atual para a área de transferência",
        cat: "Ações Rápidas",
        host: "Ação",
        icon: "external-link",
        keywords: "copiar url link endereco compartilhar",
        run: () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href).then(() => {
              window.loToast("Endereço copiado para a área de transferência.", "success");
            });
          }
        }
      },
      ...meta.extraActions
    ];

    function renderCmdk(query) {
      const q = (query || "").trim().toLowerCase();
      const all = [...ECOSYSTEM_APPS, ...BUILTIN_ACTIONS];
      currentItems = all.filter((item) => {
        if (!q) return true;
        const hay = `${item.name} ${item.desc || ""} ${item.cat || ""} ${item.host || ""} ${item.keywords || ""}`.toLowerCase();
        return hay.includes(q);
      });
      selectedIdx = 0;

      if (!currentItems.length) {
        cmdkList.innerHTML = `<div class="lo-empty" style="margin:12px;">Nenhum serviço ou comando encontrado para "<strong>${esc(query)}</strong>".</div>`;
        return;
      }

      const grouped = new Map();
      for (const item of currentItems) {
        const g = item.cat || "Geral";
        if (!grouped.has(g)) grouped.set(g, []);
        grouped.get(g).push(item);
      }

      let flatIndex = 0;
      let html = "";
      for (const [groupName, items] of grouped.entries()) {
        html += `<div class="lo-cmdk-group">${esc(groupName)}</div>`;
        for (const item of items) {
          const idx = flatIndex++;
          html += `
            <button type="button" class="lo-cmdk-row ${idx === 0 ? "is-selected" : ""}" data-cmdk-idx="${idx}">
              <span class="lo-cmdk-row-left">
                <span class="lo-launcher-icon">${icon(item.icon || "globe", 15)}</span>
                <span>
                  <div class="lo-cmdk-row-title">${esc(item.name)}</div>
                  <div class="lo-cmdk-row-desc">${esc(item.desc || "")}</div>
                </span>
              </span>
              <span class="lo-cmdk-row-tag">${esc(item.host || item.cat || "")}</span>
            </button>
          `;
        }
      }
      cmdkList.innerHTML = html;

      cmdkList.querySelectorAll("[data-cmdk-idx]").forEach((btn) => {
        btn.addEventListener("click", () => executeCmdkItem(Number(btn.dataset.cmdkIdx)));
        btn.addEventListener("mouseenter", () => highlightCmdk(Number(btn.dataset.cmdkIdx)));
      });
    }

    function highlightCmdk(idx) {
      selectedIdx = Math.max(0, Math.min(idx, currentItems.length - 1));
      cmdkList.querySelectorAll("[data-cmdk-idx]").forEach((el) => {
        const isSel = Number(el.dataset.cmdkIdx) === selectedIdx;
        el.classList.toggle("is-selected", isSel);
        if (isSel) el.scrollIntoView({ block: "nearest" });
      });
    }

    function executeCmdkItem(idx) {
      const item = currentItems[idx];
      if (!item) return;
      closeCmdk();
      if (typeof item.run === "function") {
        item.run();
      } else if (item.url) {
        window.open(item.url, "_blank", "noopener,noreferrer");
      }
    }

    btnQuick.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !quickPop.classList.contains("is-open");
      closePopovers();
      if (willOpen) {
        quickPop.classList.add("is-open");
        btnQuick.classList.add("is-active");
        btnQuick.setAttribute("aria-expanded", "true");
      }
    });

    btnLauncher.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !launcherPop.classList.contains("is-open");
      closePopovers();
      if (willOpen) {
        launcherPop.classList.add("is-open");
        btnLauncher.setAttribute("aria-expanded", "true");
      }
    });

    btnCmdk.addEventListener("click", () => openCmdk());

    if (btnSidebar && meta.onSidebarToggle) {
      btnSidebar.addEventListener("click", () => meta.onSidebarToggle());
    }

    document.getElementById("lo-act-reload").addEventListener("click", () => window.location.reload());

    [quickPop, launcherPop].forEach((pop) => {
      pop.querySelectorAll("[data-lo-close]").forEach((b) => b.addEventListener("click", closePopovers));
      pop.addEventListener("click", (e) => e.stopPropagation());
    });

    document.addEventListener("click", () => closePopovers());

    cmdkBackdrop.addEventListener("click", (e) => {
      if (e.target === cmdkBackdrop) closeCmdk();
    });

    cmdkInput.addEventListener("input", (e) => renderCmdk(e.target.value));

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdkBackdrop.classList.contains("is-open")) closeCmdk();
        else openCmdk();
        return;
      }
      if (e.key === "Escape") {
        closeCmdk();
        closePopovers();
        return;
      }
      if (cmdkBackdrop.classList.contains("is-open")) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          highlightCmdk(selectedIdx + 1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          highlightCmdk(selectedIdx - 1);
        } else if (e.key === "Enter") {
          e.preventDefault();
          executeCmdkItem(selectedIdx);
        }
      }
    });

    // API pública para aplicativos personalizarem o status ou abrir o launcher
    window.LightOrganicOS = {
      version: "1.0.0",
      apps: ECOSYSTEM_APPS,
      openCommandPalette: openCmdk,
      openLauncher: () => btnLauncher.click(),
      toast: window.loToast,
      setStatus: (text, level = "ok") => {
        const el = document.getElementById("lo-global-status");
        if (!el) return;
        el.className = "lo-status-pill lo-hide-mobile" + (level === "warn" ? " is-warn" : level === "error" ? " is-error" : "");
        el.innerHTML = `<span class="lo-status-dot"></span><span>${esc(text)}</span>`;
      }
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountShell);
  } else {
    mountShell();
  }
})();
