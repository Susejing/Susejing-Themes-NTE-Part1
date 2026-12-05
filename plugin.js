// Apply screen for one-tap theme apply (go.useTheme)
// Pack: Susejing/Susejing-Themes-NTE-Part1

const THEMES = [
  { "id": "nte-c001-crimson-city", "nameEs": "NTE • Crimson City", "nameEn": "NTE • Crimson City" },
  { "id": "nte-c002-tomato-lacrimosa", "nameEs": "NTE • Tomato Lacrimosa", "nameEn": "NTE • Tomato Lacrimosa" },
  { "id": "nte-c003-scarlet-gaze", "nameEs": "NTE • Scarlet Gaze", "nameEn": "NTE • Scarlet Gaze" },
  { "id": "nte-c004-golden-ember", "nameEs": "NTE • Golden Ember", "nameEn": "NTE • Golden Ember" },
  { "id": "nte-c005-pink-neon", "nameEs": "NTE • Pink Neon", "nameEn": "NTE • Pink Neon" },
  { "id": "nte-c006-cyber-red", "nameEs": "NTE • Cyber Red", "nameEn": "NTE • Cyber Red" },
  { "id": "nte-c007-midnight-rose", "nameEs": "NTE • Midnight Rose", "nameEn": "NTE • Midnight Rose" },
  { "id": "nte-c008-violet-spark", "nameEs": "NTE • Violet Spark", "nameEn": "NTE • Violet Spark" }
];
const PACK_TITLE = "Susejing NTE Clean Part 1";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  try {
    var l = lang || (typeof kino !== "undefined" && kino.lang) || "es";
    return String(l).toLowerCase().indexOf("en") !== 0;
  } catch (e) { return true; }
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    return {
      type: "Card",
      key: "t_" + t.id,
      children: [{
        type: "Column",
        padding: 14,
        gap: 8,
        children: [
          {
            type: "Row",
            mainAxisAlignment: "spaceBetween",
            crossAxisAlignment: "center",
            children: [
              { type: "Text", text: es ? t.nameEs : t.nameEn, style: "h3" },
              { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
            ]
          },
          {
            type: "ElevatedButton",
            labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
            labelTextEn: on ? "Back to Kino theme" : "Apply theme",
            onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
          }
        ]
      }]
    };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    {
      type: "Text",
      text: es
        ? "Toca Aplicar para usar el tema en toda la app. También en Ajustes > Apariencia."
        : "Tap Apply to use the theme across the app. Also in Settings > Appearance.",
      style: "body",
      color: "muted"
    }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton",
    icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      title: PACK_TITLE,
      leading: {
        type: "IconButton",
        icon: "close",
        labelText: es ? "Cerrar" : "Close",
        onPressed: { close: true }
      }
    },
    body: {
      type: "SingleChildScrollView",
      children: [{ type: "Column", padding: 16, gap: 12, children: children }]
    }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
