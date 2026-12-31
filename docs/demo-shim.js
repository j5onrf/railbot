(() => {
  "use strict";

  const DEMO_THEMES = [
  {
    "name": "Aistudio",
    "mode": "dark",
    "bg": "#191919",
    "panel": "#191919",
    "card": "#252525",
    "border": "#262626",
    "text": "#d4d4d4",
    "muted": "#8c8c8c",
    "accent": "#87a9ff",
    "cyan": "#87a9ff",
    "user_bg": "#282a2c",
    "user_border": "rgba(255, 255, 255, 0.06)",
    "user_radius": "18px",
    "user_pad": "8px 16px",
    "composer_radius": "16px",
    "composer_highlight": false,
    "code_bg": "#161719",
    "icon_color": "#d4d4d4",
    "chat_bubble": false,
    "font_family": "\"Inter Variable\", \"Inter\"",
    "font_features": "\"cv02\", \"cv03\", \"cv04\", \"cv05\", \"cv08\", \"cv11\"",
    "letter_spacing": "-0.011em",
    "heading_tracking": "-0.02em",
    "line_height": "1.6",
    "chat_width": "976px",
    "scrollbar": "rail",
    "hud_pills": "off",
    "composer_mode": "full",
    "hover": "#303030",
    "composer_border": "transparent",
    "active_bg": "#2a2a2a",
    "active_border": "transparent",
    "sidebar_border": "#242425",
    "active_radius": "12px",
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "bot",
    "brand_bot": "gem4",
    "id": "custom:aistudio",
    "source": "custom"
  },
  {
    "name": "Antigravity",
    "mode": "dark",
    "bg": "#070708",
    "panel": "#101012",
    "card": "#15151a",
    "hover": "#262629",
    "border": "#262629",
    "sidebar_border": "#19191d",
    "text": "#ffffff",
    "muted": "#9d9d9d",
    "accent": "#ffffff",
    "cyan": "#6a9fcb",
    "code_bg": "#0f0f12",
    "icon_color": "#ffffff",
    "user_bg": "#15151a",
    "user_border": "#262629",
    "user_radius": "12px",
    "user_pad": "8px 14px",
    "active_bg": "#262629",
    "active_border": "transparent",
    "active_radius": "8px",
    "composer_radius": "12px",
    "composer_border": "#262629",
    "composer_highlight": false,
    "composer_mode": "full",
    "hud_pills": "off",
    "scrollbar": "rail",
    "chat_bubble": false,
    "chat_width": "compact",
    "font_family": "\"Google Sans Flex\", \"Google Sans\"",
    "letter_spacing": "normal",
    "heading_tracking": "-0.02em",
    "line_height": "1.55",
    "micro_bots": "bot",
    "brand_bot": "antigravity-fade",
    "sidebar": "compact",
    "right_rail": "autohide",
    "id": "custom:antigravity",
    "source": "custom"
  },
  {
    "name": "Antigravity Light",
    "mode": "light",
    "bg": "#ffffff",
    "panel": "#f7f7f8",
    "card": "#ffffff",
    "hover": "#ededef",
    "border": "#e5e5e7",
    "sidebar_border": "#ececef",
    "text": "#0a0a0c",
    "muted": "#6e6e73",
    "accent": "#0a0a0c",
    "cyan": "#007acc",
    "code_bg": "#f4f4f5",
    "icon_color": "#0a0a0c",
    "user_bg": "#f4f4f5",
    "user_border": "#e5e5e7",
    "user_radius": "12px",
    "user_pad": "8px 14px",
    "active_bg": "#ebebee",
    "active_border": "transparent",
    "active_radius": "8px",
    "composer_radius": "12px",
    "composer_border": "#e5e5e7",
    "composer_highlight": false,
    "composer_mode": "full",
    "hud_pills": "off",
    "scrollbar": "rail",
    "chat_bubble": false,
    "chat_width": "compact",
    "font_family": "\"Google Sans Flex\", \"Google Sans\"",
    "letter_spacing": "normal",
    "heading_tracking": "-0.02em",
    "line_height": "1.55",
    "micro_bots": "bot",
    "brand_bot": "antigravity-fade",
    "sidebar": "compact",
    "right_rail": "autohide",
    "id": "custom:antigravitylight",
    "source": "custom"
  },
  {
    "name": "ChatGPT",
    "mode": "dark",
    "bg": "#212121",
    "panel": "#171717",
    "card": "#2f2f2f",
    "border": "#2c2c2c",
    "hover": "#262626",
    "text": "#ececec",
    "muted": "#9b9b9b",
    "accent": "#ffffff",
    "cyan": "#10a37f",
    "user_bg": "#2f2f2f",
    "user_border": "transparent",
    "user_radius": "14px",
    "user_pad": "8px 14px",
    "composer_radius": "14px",
    "composer_border": "rgba(255, 255, 255, 0.10)",
    "composer_highlight": false,
    "code_bg": "#171717",
    "icon_color": "#ececec",
    "active_bg": "#2f2f2f",
    "active_border": "transparent",
    "chat_bubble": false,
    "font_family": "\"S\u00f6hne\", \"OpenAI Sans\", \"DM Sans\"",
    "letter_spacing": "-0.01em",
    "heading_tracking": "-0.02em",
    "line_height": "1.6",
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "bot",
    "brand_bot": "openai",
    "composer_mode": "full",
    "chat_width": "compact",
    "id": "custom:chatgpt",
    "source": "custom"
  },
  {
    "name": "Claude",
    "mode": "dark",
    "bg": "#191919",
    "panel": "#1f1f1f",
    "card": "#303030",
    "border": "#2e2e2e",
    "hover": "#303030",
    "text": "#efefef",
    "muted": "#9a9a9a",
    "accent": "#d97757",
    "cyan": "#83a598",
    "user_bg": "#252525",
    "user_border": "rgba(255, 255, 255, 0.06)",
    "user_radius": "14px",
    "user_pad": "8px 14px",
    "composer_radius": "14px",
    "composer_mode": "compact",
    "composer_border": "rgba(255, 255, 255, 0.10)",
    "composer_highlight": false,
    "code_bg": "#141414",
    "icon_color": "#efefef",
    "active_bg": "#404040",
    "active_border": "transparent",
    "chat_bubble": false,
    "chat_width": "648px",
    "font_family": "\"Anthropic Sans\", \"Styrene B\", \"Plus Jakarta Sans\"",
    "letter_spacing": "-0.008em",
    "heading_tracking": "-0.02em",
    "greeting_font": "\"anthropic-serif\", \"Anthropic Serif\", \"Source Serif 4\", \"Newsreader\", \"Noto Serif\", Georgia, serif",
    "greeting_weight": 300,
    "line_height": "1.62",
    "micro_bots": "bot",
    "brand_bot": "claude",
    "sidebar": "compact",
    "right_rail": "autohide",
    "id": "custom:claude",
    "source": "custom"
  },
  {
    "name": "Claude Light",
    "mode": "light",
    "bg": "#faf9f5",
    "panel": "#f5f4ee",
    "card": "#ffffff",
    "border": "#e6e4dd",
    "hover": "#eceae2",
    "text": "#141413",
    "muted": "#6b6a65",
    "accent": "#d97757",
    "cyan": "#3d7a6e",
    "user_bg": "#f0eee6",
    "user_border": "rgba(0, 0, 0, 0.06)",
    "user_radius": "14px",
    "user_pad": "8px 14px",
    "composer_radius": "14px",
    "composer_border": "rgba(0, 0, 0, 0.12)",
    "composer_highlight": false,
    "code_bg": "#f2f0e8",
    "icon_color": "#4a4945",
    "active_bg": "#e8e5dc",
    "active_border": "transparent",
    "chat_bubble": false,
    "chat_width": "648px",
    "font_family": "\"Anthropic Sans\", \"Styrene B\", \"Plus Jakarta Sans\"",
    "letter_spacing": "-0.008em",
    "heading_tracking": "-0.02em",
    "greeting_font": "\"anthropic-serif\", \"Anthropic Serif\", \"Source Serif 4\", \"Newsreader\", \"Noto Serif\", Georgia, serif",
    "greeting_weight": 300,
    "line_height": "1.62",
    "composer_mode": "compact",
    "micro_bots": "bot",
    "brand_bot": "claude",
    "sidebar": "compact",
    "right_rail": "autohide",
    "id": "custom:claudelight",
    "source": "custom"
  },
  {
    "name": "DeepSeek",
    "mode": "dark",
    "bg": "#151517",
    "panel": "#1b1b1c",
    "card": "#2c2c2e",
    "border": "#2c2c2e",
    "hover": "#353638",
    "text": "#f9fafb",
    "muted": "#adb2b8",
    "accent": "#5686fe",
    "cyan": "#7aaaff",
    "user_bg": "#232324",
    "user_border": "rgba(255, 255, 255, 0.06)",
    "user_radius": "14px",
    "user_pad": "8px 12px",
    "composer_radius": "18px",
    "composer_mode": "full",
    "composer_border": "rgba(255, 255, 255, 0.12)",
    "composer_highlight": false,
    "code_bg": "#1b1b1c",
    "icon_color": "#f9fafb",
    "active_bg": "#2c2c2e",
    "active_border": "transparent",
    "chat_bubble": true,
    "chat_width": "compact",
    "font_family": "\"Liberation Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif",
    "letter_spacing": "0em",
    "heading_tracking": "-0.015em",
    "greeting_font": "\"Liberation Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif",
    "greeting_weight": 500,
    "line_height": "1.6",
    "micro_bots": "bot",
    "brand_bot": "deepseek",
    "sidebar": "compact",
    "right_rail": "autohide",
    "id": "custom:deepseek",
    "source": "custom"
  },
  {
    "name": "Dusk",
    "mode": "dark",
    "bg": "#17151f",
    "panel": "#1e1b29",
    "card": "#262234",
    "border": "#342e47",
    "hover": "#2c273c",
    "text": "#ebe6f5",
    "muted": "#9d94b5",
    "accent": "#c49bff",
    "cyan": "#f09a7a",
    "user_bg": "#242032",
    "user_border": "rgba(255, 255, 255, 0.06)",
    "user_radius": "14px",
    "user_pad": "8px 14px",
    "composer_radius": "16px",
    "composer_border": "rgba(210, 190, 255, 0.12)",
    "composer_highlight": false,
    "code_bg": "#13111a",
    "icon_color": "#ebe6f5",
    "active_bg": "#2f2a40",
    "active_border": "transparent",
    "chat_bubble": false,
    "letter_spacing": "-0.008em",
    "heading_tracking": "-0.02em",
    "line_height": "1.58",
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "bot",
    "id": "custom:dusk",
    "source": "custom"
  },
  {
    "name": "Eldritch",
    "mode": "dark",
    "bg": "#212337",
    "panel": "#292b40",
    "card": "#323449",
    "border": "#454759",
    "text": "#ebfafa",
    "muted": "#a4b1cd",
    "accent": "#37f499",
    "cyan": "#04d1f9",
    "hud_pills": true,
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "bot",
    "brand_bot": "px-chat",
    "id": "custom:eldritch",
    "source": "custom"
  },
  {
    "name": "Ember",
    "mode": "light",
    "bg": "#fbf6ef",
    "panel": "#f4ece0",
    "card": "#fffcf7",
    "border": "#e3d6c4",
    "hover": "#ece1d0",
    "text": "#2a211a",
    "muted": "#786655",
    "accent": "#9f3146",
    "cyan": "#3d7a6e",
    "user_bg": "#f1e7d9",
    "user_border": "rgba(42, 33, 26, 0.07)",
    "user_radius": "14px",
    "user_pad": "8px 14px",
    "composer_radius": "16px",
    "composer_border": "rgba(42, 33, 26, 0.13)",
    "composer_highlight": false,
    "code_bg": "#f2e9dc",
    "icon_color": "#4f4034",
    "active_bg": "#e8dac6",
    "active_border": "transparent",
    "chat_bubble": false,
    "letter_spacing": "-0.008em",
    "heading_tracking": "-0.02em",
    "line_height": "1.6",
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "vector",
    "id": "custom:ember",
    "source": "custom"
  },
  {
    "name": "Gemini",
    "mode": "dark",
    "bg": "#131314",
    "panel": "#1e1f20",
    "card": "#1e1f20",
    "border": "#282a2c",
    "hover": "#252729",
    "text": "#e3e3e3",
    "muted": "#9aa0a6",
    "accent": "#a8c7fa",
    "cyan": "#7cacf8",
    "user_bg": "#282a2c",
    "user_border": "transparent",
    "user_radius": "20px",
    "user_pad": "10px 16px",
    "composer_radius": "28px",
    "composer_border": "rgba(255, 255, 255, 0.08)",
    "composer_highlight": false,
    "code_bg": "#1e1f20",
    "icon_color": "#e3e3e3",
    "active_bg": "#282a2c",
    "active_border": "transparent",
    "chat_bubble": false,
    "font_family": "\"Google Sans Flex\", \"Google Sans\", \"Google Sans Text\"",
    "letter_spacing": "normal",
    "heading_tracking": "-0.015em",
    "line_height": "1.6",
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "vector",
    "brand_bot": "gemini",
    "id": "custom:gemini",
    "source": "custom"
  },
  {
    "name": "Noctalia",
    "mode": "dark",
    "bg": "#131313",
    "panel": "#1b1b1b",
    "card": "#1f1f1f",
    "border": "#474747",
    "text": "#e2e2e2",
    "muted": "#c6c6c6",
    "accent": "#ffffff",
    "cyan": "#c6c6c6",
    "id": "custom:noctalia",
    "source": "custom"
  },
  {
    "name": "Perplexity",
    "mode": "dark",
    "bg": "#191a1a",
    "panel": "#202222",
    "card": "#202222",
    "border": "#2d2f2f",
    "hover": "#272929",
    "text": "#e8e8e6",
    "muted": "#8d9191",
    "accent": "#20b8cd",
    "cyan": "#20b8cd",
    "user_bg": "#242727",
    "user_border": "rgba(255, 255, 255, 0.06)",
    "user_radius": "14px",
    "user_pad": "9px 15px",
    "composer_radius": "16px",
    "composer_border": "rgba(255, 255, 255, 0.10)",
    "composer_highlight": false,
    "code_bg": "#131414",
    "icon_color": "#e8e8e6",
    "active_bg": "#2a2d2d",
    "active_border": "transparent",
    "chat_bubble": false,
    "font_family": "\"pplxSans\", \"Figtree\", \"FK Grotesk\"",
    "letter_spacing": "-0.005em",
    "heading_tracking": "-0.018em",
    "line_height": "1.58",
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "bot",
    "brand_bot": "perplexity",
    "id": "custom:perplexity",
    "source": "custom"
  },
  {
    "name": "PiRoam",
    "mode": "dark",
    "bg": "#1b1b1b",
    "panel": "#1b1b1b",
    "card": "#2e2e2e",
    "hover": "#353535",
    "border": "#464646",
    "sidebar_border": "#464646",
    "text": "#f6f6f6",
    "muted": "#ababab",
    "accent": "#4c9bc1",
    "cyan": "#4c9bc1",
    "code_bg": "#161616",
    "icon_color": "#f6f6f6",
    "user_bg": "#2e2e2e",
    "user_border": "rgba(246, 246, 246, 0.12)",
    "user_radius": "3px",
    "user_pad": "8px 14px",
    "active_bg": "#2b2b2b",
    "active_border": "transparent",
    "active_radius": "6px",
    "composer_radius": "8px",
    "composer_border": "#464646",
    "composer_highlight": false,
    "composer_mode": "full",
    "hud_pills": "square",
    "scrollbar": "rail",
    "chat_bubble": false,
    "font_family": "\"JetBrainsMono Nerd Font\", \"Geist Mono\", \"JetBrains Mono\", \"IBM Plex Mono\", \"Liberation Mono\", ui-monospace, monospace",
    "font_features": "normal",
    "letter_spacing": "normal",
    "heading_tracking": "-0.015em",
    "line_height": "1.55",
    "chat_width": "compact",
    "corners": "soft",
    "micro_bots": "bot",
    "brand_bot": "pi",
    "sidebar": "compact",
    "right_rail": "autohide",
    "sidebar_icons": false,
    "id": "custom:piroam",
    "source": "custom"
  },
  {
    "name": "T3dark",
    "mode": "dark",
    "bg": "#000000",
    "panel": "#0a0a0c",
    "card": "#181818",
    "border": "#242426",
    "hover": "#222225",
    "text": "#f5f5f5",
    "muted": "#8e8e93",
    "accent": "#5b6cf9",
    "cyan": "#8ba2ff",
    "user_bg": "#1a1a1c",
    "user_border": "rgba(255, 255, 255, 0.08)",
    "user_radius": "12px",
    "user_pad": "8px 14px",
    "composer_radius": "14px",
    "composer_border": "rgba(255, 255, 255, 0.09)",
    "composer_highlight": false,
    "code_bg": "#121214",
    "icon_color": "#f5f5f5",
    "active_bg": "#222225",
    "active_border": "rgba(255, 255, 255, 0.08)",
    "chat_bubble": false,
    "font_family": "\"Geist\"",
    "letter_spacing": "-0.008em",
    "heading_tracking": "-0.02em",
    "line_height": "1.55",
    "chat_width": "736px",
    "modal_border": "#2c2c30",
    "sidebar": "compact",
    "right_rail": "autohide",
    "micro_bots": "vector",
    "id": "custom:t3dark",
    "source": "custom"
  }
];
  const DEMO_BOTPACK = {"bots": [{"crest": "", "eyes": "M6.6 11a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0ZM10.6 11a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0ZM14.6 11a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0Z", "id": "chat-bubble", "name": "Chat", "shell": "M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H9.2L4.5 21.5V18H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z", "viewBox": "2 2 21 21"}, {"crest": "", "eyes": "M8.2 11.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0ZM13 11.5a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0-2.8 0Z", "id": "chat-round", "name": "Chat Round", "shell": "M12 3a9 9 0 0 1 9 9c0 4.2-2.9 7.7-6.8 8.7L12 23.5v-2.6A9 9 0 1 1 12 3Z", "viewBox": "0 2 22 22"}, {"crest": "", "eyes": "M5 5H7V7H5ZM9 5H11V7H9Z", "id": "px-chat", "name": "Pixel Chat", "shell": "M5 3H7V5H5ZM7 3H9V5H7ZM9 3H11V5H9ZM3 5H5V7H3ZM5 5H7V7H5ZM7 5H9V7H7ZM9 5H11V7H9ZM11 5H13V7H11ZM3 7H5V9H3ZM5 7H7V9H5ZM7 7H9V9H7ZM9 7H11V9H9ZM11 7H13V9H11ZM5 9H7V11H5ZM7 9H9V11H7ZM9 9H11V11H9ZM5 11H7V13H5ZM11 11H13V13H11Z", "viewBox": "2 2 12 12"}, {"crest": "", "eyes": "", "id": "claude", "name": "Claude", "shell": "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "gemini", "name": "Gemini", "shell": "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z", "viewBox": "0 0 23 23"}, {"crest": "", "eyes": "", "id": "gem4", "name": "Gemini 4", "shell": "M16.9 12.6a10.6 10.6 0 01-3.3-2.2 10.6 10.6 0 01-2.75-4.85.38.38 0 00-.73 0 10.6 10.6 0 01-2.75 4.85 10.6 10.6 0 01-3.3 2.2c-.48.21-.98.38-1.5.51a.38.38 0 000 .73c.52.13 1.02.3 1.5.51a10.6 10.6 0 013.3 2.2 10.6 10.6 0 012.75 4.85.38.38 0 00.73 0 10.6 10.6 0 012.75-4.85 10.6 10.6 0 013.3-2.2c.48-.21.98-.38 1.5-.51a.38.38 0 000-.73c-.52-.13-1.02-.3-1.5-.51zM21.45 5.15a4.8 4.8 0 01-1.52-1.02 4.8 4.8 0 01-1.26-2.22.18.18 0 00-.34 0 4.8 4.8 0 01-1.26 2.22 4.8 4.8 0 01-1.52 1.02.18.18 0 000 .34 4.8 4.8 0 011.52 1.02 4.8 4.8 0 011.26 2.22.18.18 0 00.34 0 4.8 4.8 0 011.26-2.22 4.8 4.8 0 011.52-1.02.18.18 0 000-.34zM21.85 18.0a3.4 3.4 0 01-1.08-.72 3.4 3.4 0 01-.89-1.58.14.14 0 00-.26 0 3.4 3.4 0 01-.89 1.58 3.4 3.4 0 01-1.08.72.14.14 0 000 .26 3.4 3.4 0 011.08.72 3.4 3.4 0 01.89 1.58.14.14 0 00.26 0 3.4 3.4 0 01.89-1.58 3.4 3.4 0 011.08-.72.14.14 0 000-.26z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "openai", "name": "OpenAI", "shell": "M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "codex", "name": "Codex", "shell": "M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "perplexity", "name": "Perplexity", "shell": "M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "pi", "name": "Pi", "shell": "M4 4H16V12H12V8H4ZM4 8H8V12H12V16H8V20H4ZM16 12H20V20H16Z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "antigravity", "name": "Antigravity", "shell": "M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "fade": true, "id": "antigravity-fade", "name": "Antigravity Fade", "shell": "M144.248 149.062C151.748 154.688 162.998 150.938 152.685 140.625C121.748 110.625 128.31 28.125 89.8727 28.125C51.4352 28.125 57.9977 110.625 27.0602 140.625C15.8102 151.875 27.9977 154.688 35.4977 149.062C64.5602 129.375 62.6852 94.6875 89.8727 94.6875C117.06 94.6875 115.185 129.375 144.248 149.062Z", "viewBox": "0 0 180 180"}, {"crest": "", "eyes": "", "id": "qwen", "name": "Qwen", "shell": "M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "deepseek", "name": "DeepSeek", "shell": "M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "nvidia", "name": "NVIDIA", "shell": "M10.212 8.976V7.62c.127-.01.256-.017.388-.021 3.596-.117 5.957 3.184 5.957 3.184s-2.548 3.647-5.282 3.647a3.227 3.227 0 01-1.063-.175v-4.109c1.4.174 1.681.812 2.523 2.258l1.873-1.627a4.905 4.905 0 00-3.67-1.846 6.594 6.594 0 00-.729.044m0-4.476v2.025c.13-.01.259-.019.388-.024 5.002-.174 8.261 4.226 8.261 4.226s-3.743 4.69-7.643 4.69c-.338 0-.675-.031-1.007-.092v1.25c.278.038.558.057.838.057 3.629 0 6.253-1.91 8.794-4.169.421.347 2.146 1.193 2.501 1.564-2.416 2.083-8.048 3.763-11.24 3.763-.308 0-.603-.02-.894-.048V19.5H24v-15H10.21zm0 9.756v1.068c-3.356-.616-4.287-4.21-4.287-4.21a7.173 7.173 0 014.287-2.138v1.172h-.005a3.182 3.182 0 00-2.502 1.178s.615 2.276 2.507 2.931m-5.961-3.3c1.436-1.935 3.604-3.148 5.961-3.336V6.523C5.81 6.887 2 10.723 2 10.723s2.158 6.427 8.21 7.015v-1.166C5.77 16 4.25 10.958 4.25 10.958h-.002z", "viewBox": "2 0 23 23"}, {"crest": "", "eyes": "", "id": "ling", "name": "Ling", "shell": "M9.561 0.074a0.46 0.46 0 0 1 0.517 0.011l2.848 1.357a0.222 0.222 0 0 1-0.033 0.374C9.008 3.93 6.663 5.994 5.43 7.997c-0.798 1.296-2.264 4.83-0.937 8.02 1.375 3.301 4.49 4.493 6.797 4.493 1.743 0 2.927-0.522 4.13-1.334 3.262-2.204 3.638-6.503 1.21-9.46a10 10 0 0 1 2.2 2.902 6.5 6.5 0 0 0-0.72-1.664c-0.72-1.176-1.688-2.163-3.056-2.849-3.045-1.526-9.397-0.79-10.397 5.78 0.1-4.557 3.127-7.416 5.868-8.3a9.7 9.7 0 0 1 4.654-0.314c2.029-1.639 4.272-2.376 5.075-2.601a0.53 0.53 0 0 1 0.522 0.137c0.23 0.23 0.63 0.632 1.142 1.135h0.003c0.152 0.15 0.073 0.41-0.138 0.45-1.974 0.38-3.322 0.755-4.746 1.412 1.727 0.698 3.206 1.92 4.108 3.606a0.367 0.367 0 0 1-0.199 0.52l-1.207 0.437c1.061 1.8 1.334 4.006 0.813 6.266-0.884 3.843-3.845 6.562-7.626 7.209a9.5 9.5 0 0 1-1.756 0.157 0.37 0.37 0 0 1-0.363-0.341 0.36 0.36 0 0 1-0.043-0.245l0.231-1.295c-1.055-0.074-2.045-0.248-3.036-0.648C2.077 19.094 1.46 13.297 2.304 9.785 3.4 5.23 6.766 1.78 9.561 0.074", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "liquid", "name": "Liquid", "shell": "M12.028 8.546l-.008.005 3.03 5.25a3.94 3.94 0 01.643 2.162c0 .754-.212 1.46-.58 2.062l6.173-1.991L11.63 0 9.304 3.872l2.724 4.674zM6.837 24l4.85-4.053h-.013c-2.219 0-4.017-1.784-4.017-3.984 0-.794.235-1.534.64-2.156l2.865-4.976-2.381-4.087L2 16.034 6.83 24h.007zM13.737 19.382h-.001L8.222 24h8.182l4.148-6.769-6.815 2.151z", "viewBox": "0 0 24 24"}, {"crest": "", "eyes": "", "id": "mistral", "name": "Mistral", "shell": "M3.428 3.4h3.429v3.428h3.429v3.429h-.002 3.431V6.828h3.427V3.4h3.43v13.714H24v3.429H13.714v-3.428h-3.428v-3.429h-3.43v3.428h3.43v3.429H0v-3.429h3.428V3.4zm10.286 13.715h3.428v-3.429h-3.427v3.429z", "viewBox": "0 0 24 24"}], "name": "Model Logos", "url": "https://github.com/j5onrf/railbot-bots/blob/main/packs/models.json", "viewBox": "0 0 24 24"};

  const DEMO_FILES = {
    "SUMMARY.md": "# Kanban Board Summary\n\n- Active MCP server: `kanzo`\n- Next queued card: Verify dispatch health probe\n",
    "dsp_check.py": "def check_dispatch(jobs):\n    queued = [j for j in jobs if j['status'] == 'queued']\n    return {'queued': len(queued), 'ok': True}\n",
    "math_demo.py": "def fib(n: int) -> int:\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n",
    "test_calc.py": "def add(a, b):\n    return a + b\n\ndef is_prime(n):\n    if n < 2: return False\n    return all(n % i != 0 for i in range(2, int(n**0.5) + 1))\n"
  };

  const DEMO_PROFILES = {
    "qwen4kan": "---\ndescription: Qwen4 35B-A3B Kanban Worker (mcp:kanzo)\ntools: Core4\nmcp: [kanzo]\n---\n\nYou are a focused Kanban worker wired to `mcp:kanzo`.\n",
    "qwen4": "---\ndescription: Qwen4 35B-A3B Autonomous Systems Engineer\ntools: 6-tool\n---\n\nConcise systems engineer working on local llama-server.\n",
    "gem35": "---\ndescription: Google Gemini 3.5 Peer Reviewer\ntools: ReadOnly\n---\n\nFast read-only peer reviewer for /call queries.\n",
    "adaptive": "---\ndescription: Adaptive Schema Assistant\ntools: Adaptive\n---\n\nAutomatically scales tool schemas to the task.\n"
  };

  const SUROGATE_HISTORY = [
    {
      role: "user",
      content: "Use call_bot to ask gem35 what function is missing from test_calc.py, then add it to test_calc.py."
    },
    {
      role: "assistant",
      reasoning: "Need to consult gem35 via /call in read-only mode to inspect test_calc.py before editing.",
      content: "",
      elapsed_s: 1.4
    },
    {
      role: "peer_call",
      name: "gem35",
      summary: "auto · gemini · 2 read(s)",
      brief: "Read test_calc.py and name the missing test function.",
      content: "`is_prime`",
      elapsed_s: 2.1,
      ok: true
    },
    {
      role: "tool_card",
      name: "edit_file",
      brief: "test_calc.py",
      summary: "Updated test_calc.py (+4 -0)",
      elapsed_s: 0.1,
      ok: true,
      diff: {
        path: "test_calc.py",
        lines: [
          { kind: "ctx", text: "def add(a, b): return a + b" },
          { kind: "add", text: "def is_prime(n):" },
          { kind: "add", text: "    if n < 2: return False" },
          { kind: "add", text: "    return all(n % i != 0 for i in range(2, int(n**0.5) + 1))" }
        ]
      }
    },
    {
      role: "assistant",
      reasoning: "",
      content: "Added missing `is_prime` coverage to `test_calc.py` after consulting `gem35`.",
      elapsed_s: 0.8
    }
  ];

  const makeProject = (name, profile_name, opts = {}) => ({
    name,
    profile_name,
    is_agent: opts.is_agent !== false,
    external: Boolean(opts.external),
    hud_summary: opts.hud_summary ?? "adp · kan",
    collaborators: opts.collaborators ?? ["gem35", "qwen4"],
    files: opts.files ?? ["README.md"],
    file_count: (opts.files ?? ["README.md"]).length,
    actions: opts.actions ?? [],
    history: opts.history ?? [],
    last_stats: opts.last_stats ?? null
  });

  const STORE = {
    version: "0.9.60",
    activeName: "kanban",
    provider: {
      kind: "llama-server",
      model: "Swift-Qwen4-35B-A3B",
      endpoint: "http://127.0.0.1:8080/v1",
      max_tokens: 32768
    },
    projects: [
      makeProject("chat-a", "adaptive", { hud_summary: "adp", files: [] }),
      makeProject("gem35", "gem35", { hud_summary: "adp · ro", files: ["test_calc.py"] }),
      makeProject("gem4", "gem35", { hud_summary: "adp", files: [] }),
      makeProject("kanban", "qwen4kan", {
        hud_summary: "adp · kan",
        files: ["SUMMARY.md", "dsp_check.py"],
        actions: [{ cmd: "Run next board task", desc: "MCP: kanzo.next_task" }]
      }),
      makeProject("ling-tiny", "adaptive", { hud_summary: "adp", files: [] }),
      makeProject("nemo", "adaptive", { hud_summary: "adp", files: [] }),
      makeProject("qwen4", "qwen4", {
        hud_summary: "adp · mcp",
        files: ["math_demo.py"],
        actions: [{ cmd: "Run pytest", desc: "Verify math_demo.py" }]
      }),
      makeProject("surogate37", "qwen4", {
        hud_summary: "adp · rb",
        files: ["test_calc.py"],
        history: SUROGATE_HISTORY,
        last_stats: {
          prompt_tokens: 9280,
          cached_tokens: 9180,
          completion_tokens: 142,
          reasoning_tokens: 48,
          tok_per_s: 67.5,
          elapsed_s: 2.8
        }
      }),
      makeProject("tokenlab", "adaptive", { hud_summary: "adp", files: [] })
    ],
    dispatch: {
      enabled: true,
      jobs: [
        {
          id: "dsp-1",
          title: "Verify board sync",
          prompt: "Check mcp:kanzo board cards and summarize blockers into SUMMARY.md",
          status: "queued",
          schedule: "off",
          isolated: true,
          last_summary: ""
        },
        {
          id: "dsp-2",
          title: "Run dsp_check.py",
          prompt: "Run python3 dsp_check.py and confirm zero queued errors.",
          status: "done",
          schedule: "off",
          isolated: true,
          last_summary: "dsp_check.py passed (queued: 1, ok: True)"
        }
      ]
    },
    dispatch_running: [],
    ui_prefs: {
      bot_mode: false,
      show_right_panel: true,
      voice_enabled: false,
      hidden_projects: [],
      project_names: {},
      project_descriptions: {},
      project_collabs: { kanban: ["gem35", "qwen4"], surogate37: ["gem35"] },
      project_bots: {}
    }
  };

  function getProj(name) {
    return STORE.projects.find((p) => p.name === name) || STORE.projects[0];
  }

  function buildStatePayload(projName) {
    const ap = getProj(projName || STORE.activeName);
    STORE.activeName = ap.name;
    return {
      ok: true,
      version: STORE.version,
      provider: STORE.provider,
      active_project: ap,
      projects: STORE.projects,
      profiles: Object.keys(DEMO_PROFILES),
      profile_descriptions: {
        qwen4kan: "Qwen4 35B-A3B Kanban Worker (mcp:kanzo)",
        qwen4: "Qwen4 35B-A3B Autonomous Systems Engineer",
        gem35: "Google Gemini Peer Reviewer",
        adaptive: "Adaptive Schema Assistant"
      },
      themes: DEMO_THEMES,
      botpack: DEMO_BOTPACK,
      skills: [],
      dispatch: STORE.dispatch,
      dispatch_running: STORE.dispatch_running,
      ui_prefs: STORE.ui_prefs
    };
  }

  function jsonRes(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json" }
    });
  }

  function sseChatStream(projName, message) {
    const ap = getProj(projName);
    ap.history.push({ role: "user", content: message });
    const encoder = new TextEncoder();
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const ev = (name, obj) => `event: ${name}\ndata: ${JSON.stringify(obj)}\n\n`;

    const isCall = /\/call\b|call_bot/i.test(message);
    const thinkText = isCall
      ? "Routing read-only peer query via /call to gem35 before drafting final response..."
      : "Inspecting active workspace files and preparing concise response...";
    const replyText = isCall
      ? `Consulted \`gem35\` via \`/call\` for \`${ap.name}\` and verified your request: **${message.slice(0, 80)}**.`
      : `**Demo response (\`${ap.name}\`)**\n\nProcessed: \`${message.slice(0, 100)}\`\n\n- UI parity: Real \`src/ui.html\` \`v${STORE.version}\`\n- Transport: Client-side SSE mock in \`demo-shim.js\``;

    const stream = new ReadableStream({
      async start(controller) {
        for (const w of thinkText.split(/(\s+)/)) {
          controller.enqueue(encoder.encode(ev("thinking", { text: w })));
          await wait(16);
        }
        if (isCall) {
          const peer = {
            name: "gem35",
            summary: "auto · gemini · 1 read(s)",
            brief: message.slice(0, 60),
            content: "Looked over `SUMMARY.md` — ready for the next board step.",
            elapsed_s: 0.7,
            ok: true
          };
          ap.history.push({ role: "peer_call", ...peer });
          controller.enqueue(encoder.encode(ev("peer_call", peer)));
          await wait(80);
        }
        for (const w of replyText.split(/(\s+)/)) {
          controller.enqueue(encoder.encode(ev("chunk", { text: w })));
          await wait(18);
        }
        const stats = {
          prompt_tokens: 4120,
          cached_tokens: 3890,
          completion_tokens: 64,
          reasoning_tokens: 22,
          tok_per_s: 74.2,
          elapsed_s: 1.1
        };
        ap.last_stats = stats;
        ap.history.push({ role: "assistant", reasoning: thinkText, content: replyText, elapsed_s: 1.1 });
        controller.enqueue(encoder.encode(ev("stats", stats)));
        controller.enqueue(encoder.encode(ev("done", { ok: true })));
        controller.close();
      }
    });
    return new Response(stream, { status: 200, headers: { "Content-Type": "text/event-stream" } });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const rawUrl = typeof input === "string" ? input : (input && input.url) || "";
    let url;
    try { url = new URL(rawUrl, window.location.origin); } catch { return origFetch(input, init); }
    if (url.origin !== window.location.origin || /\.(png|jpe?g|webp|svg|css|js|ico|woff2?)$/i.test(url.pathname)) {
      return origFetch(input, init);
    }

    const path = url.pathname;
    let body = {};
    if (typeof init.body === "string" && init.body.trim()) {
      try { body = JSON.parse(init.body); } catch {}
    }

    if (path === "/api/state") {
      if (!document.getElementById("proj-hover") && document.body) {
        const d = document.createElement("div");
        d.className = "proj-hover";
        d.id = "proj-hover";
        document.body.appendChild(d);
      }
      await new Promise((r) => setTimeout(r, 15));
      return jsonRes(buildStatePayload(url.searchParams.get("project")));
    }
    if (path === "/api/chat") {
      return sseChatStream(body.project || STORE.activeName, body.message || "");
    }
    if (path === "/api/dispatch") {
      if (body.action === "toggle") STORE.dispatch.enabled = !STORE.dispatch.enabled;
      else if (body.action === "create" && body.prompt) {
        STORE.dispatch.jobs.unshift({
          id: "dsp-" + Date.now(),
          title: body.title || "Queued job",
          prompt: body.prompt,
          status: "queued",
          schedule: "off",
          isolated: Boolean(body.isolated),
          last_summary: ""
        });
      } else if (body.action === "run" && body.id) {
        const job = STORE.dispatch.jobs.find((j) => j.id === body.id);
        if (job) {
          job.status = "done";
          job.last_summary = "Simulated dispatch run completed cleanly.";
        }
      } else if (body.action === "delete" && body.id) {
        STORE.dispatch.jobs = STORE.dispatch.jobs.filter((j) => j.id !== body.id);
      } else if (body.action === "clear_done") {
        STORE.dispatch.jobs = STORE.dispatch.jobs.filter((j) => !(j.status === "done" && j.schedule === "off"));
      }
      return jsonRes({ ok: true, dispatch: STORE.dispatch, dispatch_running: [] });
    }
    if (path === "/api/themes") {
      return jsonRes({ themes: DEMO_THEMES });
    }
    if (path === "/api/profile") {
      const name = url.searchParams.get("name") || "qwen4";
      return jsonRes({ path: `${name}.md`, content: DEMO_PROFILES[name] || `# ${name}\n` });
    }
    if (path === "/api/file") {
      const f = url.searchParams.get("path") || "SUMMARY.md";
      return jsonRes({ path: f, content: DEMO_FILES[f] || `// Demo file: ${f}\n` });
    }
    if (path === "/api/bot/call") {
      const target = body.target || "gem35";
      return jsonRes({
        ok: true,
        name: target,
        summary: "auto · read-only",
        content: `Peer response from \`${target}\` for: ${body.prompt || body.message || ""}`,
        elapsed_s: 0.6
      });
    }
    if (path === "/api/settings/ui") {
      Object.assign(STORE.ui_prefs, body);
      return jsonRes({ ok: true, ui_prefs: STORE.ui_prefs });
    }
    if (path === "/api/settings/provider") {
      Object.assign(STORE.provider, body);
      return jsonRes({ ok: true, provider: STORE.provider });
    }
    if (path === "/api/reset") {
      getProj(body.project || STORE.activeName).history = [];
      return jsonRes({ ok: true });
    }
    if (path === "/api/live" || path === "/api/health" || path === "/api/local/status") {
      return jsonRes({ ok: true, demo: true, running: false, version: STORE.version });
    }
    if (path.startsWith("/api/")) {
      return jsonRes({ ok: true, demo: true });
    }
    return origFetch(input, init);
  };

  window.EventSource = class DemoEventSource {
    constructor(url) { this.url = url; this.readyState = 1; setTimeout(() => this.onopen && this.onopen(new Event("open")), 20); }
    addEventListener() {}
    removeEventListener() {}
    close() { this.readyState = 2; }
  };
})();
