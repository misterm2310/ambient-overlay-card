/**
 * ambient-overlay-card
 * Lovelace Custom Card — stimmungsvolle Overlay-Effekte fürs Dashboard
 */

// 🏷️ Versionsnummer: Wird sie erhöht und auf GitHub hochgeladen, legt
// GitHub automatisch ein Release an (z. B. v1.0.9). Beta: "1.1.0-beta.1".
const CARD_VERSION = "1.0.26";

/* ============================== CREDITS ============================== */
// 🎩 Mister-M-Logo direkt in der Datei (die Karte ist nur eine einzige Datei,
// eine extra Bild-Datei würde bei HACS-Installationen fehlen).
const CREDITS_LOGO = "data:image/webp;base64,UklGRnwRAABXRUJQVlA4IHARAABQfwCdASpYAhoBPmEwlUgkIyIhIlG5QIAMCWlu4XYBH9R9kFjLrnJg9ERw3rHh36v/tOlJ5g36c9JHzG+a9+M3YAfz3/gdar6CPSx/tZ+4GYMekv7329f4X+p/tz0P/rpzp3qvtb+z/KX5C/0/g7wDvyf+df4z8h/yI5BIAH5V/W/9h9wfxs/YebP2a9gD9XP975XHiPfZ/+j7Bv82/sf/Z9ST/m/2H5X+6r6c/9nuI/yz+3/9zsG+ip+zooqIB0EKogHQQqiAdBCqIB0EKogHQQqiAdBCqIB0EKogG4qfW47X4wgbmS3onCexCkYZePkLhl4+QuGXj5C4YlmB2HxtfuPgcx5iodIuG58hcMvHyFwy8fIXDLRj3ljwcZxghln5jb0mIzFbVt2+CeGj2vnhE+dLneNz5C4ZePkLhl4+QuGXfPDKpQWPKSIm8Dsf4UdQl8ZLHGkgISl2as+QuGXj5C4ZePkLhl45a0Zir4H0ECEVX7d+H4YqEO/I8dhW3MKsNC0IXstNz48ApGe5pzJMV0+4t/yj8jvuN5eBWI+dfKosWhr4o9gaABNcUuQFQ4WibfWANWZ95VewGWPLXGJy41Yl+l1Vm2B+vzTM14sCkwM1goNDE/kiZCoA8d/ycv9+DQI8qmPkLiixVGK6ZyOws83gRoIqk8j/2bL7Fyt1f+FxYzl1wSHNZbCLMhPwV0QC+ZPNVOGVYBLaJysEnr3UjYOq2NBCfIwJqQYjxjIs8akP2Ny7rQmaCFUQDoIVLM5FUMcDrIoEd3hVXU0eA7j4x2qJZF5vWz747draSDvqJA2BS1IZ3Q3KLtAzTlbRQFK28g4O+UdixJeUzgbFuEDv3jkkyu3MXH5kfp3MN6yVfauHMHR/1pQQ1KayFCBfk9DJe8XDc+QuGXhjCqDiW1uy07Y6UpkkUJUcidgM7shWjBHV6BCWTTsOa8fTagFS88laUe0Ha/V6IuewyT5z5f7+eYzJIW9F65RgMQGImPWQUdyREYE4t0U49/cps65rvQHQQqiAdBBwnpx5tWnD5W+ErtTdliXm9kYOA6iVgs1V/pPDLT4XfrQbvhAV7dYtw7ry2IHY2kfUPHuP+eZZ4ejkaB9rqT0Wskrz7RKMIw5eKY9Vn1+DdnKaPm2A2NDn1MfIXDLx8hTZsuD5zDq1binCCVdsthpPLqKHQ1UqMFbavFyuTI9W6jMNPQG13oKJqMNIjbhq9qKmaL4loQgJdEyCQA10EKogHQQqlUy2ZJRAOx5uUTnEEKogHQQqiAdBCqIB0EKogHQQqiAdBCqIB0EKogHQQqiAdBCqIB0EKogHQQqiAdBCqIB0EKogHQQqiAdBCqIB0EKogHQQqiAdBCqIB0CIAP7/0EAABP+orh1JgRhpPescWqk5QpTiPR7tFEPG41cjEVCJqMmej+vX7jQ2iVnw0WYOXFi/XWLfvo+UjNPnehvEHfMSFete2pu6e8aFRJQHU/oCdfuGM5mg0oVe4sJfjsJ9VP9P+A5MD9MlldlFsIyEdcFRv1dDDJ/MuSF8ac/HZQl4oFGyBfllXvFD7NX/XgoWaYUZY7T3JZHY4Biyp30wyvPNIKL9wcHSQTzWqbMQWcPilUbuEbLdCdZVmTc0nWQYkgLa6EfDNW0PfKswrysvceFfaXYpYOxKh6D5PAymzMNSEw1vJqON3d9KDk7STNO0oIHG2Rcomgyoe38cDdTG8lXznc2D6mUte+TWqn0+YlapAuMWV7TasjHzBTkcGA/9hftbZGRnJsrppsFqoyr7HvecYFJkDa1R94cDcwiP/Ys4Ww9WPiBHbBdIygKNcVRsajX5480szKj6nd4x7JqfdbeufwF6Yl+mSJl7UDVrxLrFCdPsspmajzEnD2RARXgRjyRypBZPMd6b0o12GVu4YX3DcTh/R3ouj7R36HRKpFSEfznQi2/33HKe9Z2NeYA3Y6rQ6Goi32/LtgCrpDylLwlB/nV0XwyH/wTI8djF1Mqv7iA7hKFHCLORIERmQwmlx2UG62vEPFYWJ99XuZLVBsbMl8+R0LS0FlOB3Bjx92LCMx7SfQLmedKsJeH+4l2M5Kn25/KXEfz7fW5pUZq7VxBDtiei238v++e4WotNDL7tEA3eGoxhpDS13+HI/5fj0KBwg6776b4hMwJznYRtPRW3oBSx+KI005CtiLdrAnhpfXCnjJ2FvVll5hJWFIPBqYdiXLN/ZeXNVKl1YzXwGcVgtBHWOzdNKqynU30ivBEy64Cqgc7CUBiXInxLV1eR3oydpSQO3oqqJXH/J4YKCZCplLhQZMMB6Lv6rfifB9T8mj1lfafs1D5AVL+CSV5cCyxmwkPQ0ot5LOSl5wt18/iGOkaf/lEMMWfGwOxqHmbooyNJDgWxKgSrBVROigCCLfVAMYNHYapiUh/OKU/tF/NsUxLJjpmDkcsPZ8YNH9qD67x6rzBsqtynfm/Awh128cp/ZHbHIn8jaxxCuDvOOUK/YCo3L1BfW+h+qgQhF25mzM4LY8C/ud5HvoIQN3IPdowPt1jkec1+dj7eHu+ROLrIu7Xg6lOh9gMZN/wrEbeSAqPsVyJVC5Ff8FD6kCYejhbqMdI1IOBbQ2+wj8/h8qgcSp2pTK6fvyFszVVLXXz/kiHx9pYCRVltTf8fZqO1YyLLEfafvypesHZKkQf0fANNwxIhNlyeGzInJ+pSIQ1MZeidlgRhbKBZdc9eQBsjyXdTK2Qu2CCkH/ReBIFrNwcp6Ob5w8wWaVUD8bJI6rYK/MxCG3tdmaEDnS7zZU2AqCB7/m3UkqdkoU2qWi/Jw52V7NwAkwkLeqidtjzCjpg6O4t96mhfWPQDQWiX+5UBnLL8MqhJQqz8OX4chuCu+/kS7WF106x6bZcbLEbEEoyDh/tN8DGLZglssblxV3IExHlC1YzSFnf+y1EJexNC78WZ6A/WTVL/MdVPQ88ff3lu3lfC/FPJnYOVaXKLxqGuybAebSec7hgI+/0RCIclVWSMB43r1tXp0bAmOT0ctukebaUGwHAJLIyIJJB3imGULfaTH3aF8rY2oY+21ytlWc0inNpjtaxHYQfStrjpxpa/Rq4d74m+G+aEhb6iXSLr6YiBVkaD+ihgzXpGGvXwAGIJlYUej3GT68zl/MdF3UAmFwFHTu3m5XZHr0GrifpREJBpO/d92FMNRjI+EJY/8DFIBrxic1dQ8jYB//0xcFm4EnckjtP4Jo3f162n/kRpesxDql9hC/xclVIAMJ+OFeKnXMa36hfwRVr8zTL6IvZbEVgPI4u3d1TjmhcOU2Fr+n3/1DJffAg8VPBfMB/APbkmq7IoWbwfKHehiXTNxmhnqVlXSrTy9Mvf2wlb3JyDDPvkxE4wFcDMMmLKIWuJZvBPiplar/C5szJCYlJhG4N/yZkybk3DbUKqv9KaP9VMmZh1Nu5lj3alis7Pl3gscWAFeTEk291Kahz2VvBYSDewgTtTV7k5B7hW0BTS41Ml0zx3RFVjFIsgnTei4nU0EMB8g4bjxCN15nMH1vogUihSvw4c81TliEIP1q0j4kg2J6rVMPpDo9hruU4UzNIZ9G8o5loDQ3USN0hnkyAWWTarRAqW/hlYUMDU5YL7IjmdZwqV4lvZu8E6IwBC8hw7ggZuts0EXLpwYXkV8NHJLlU44cIKFmPOIGW6vP/0e3f157/PLApW8Aqu41HTR8aFnZR1T/qc5quXO8Y0Tuy5pvggk3WaLAIzb47Xq8lcsOSIlXHSZld0kA6n8FvAGUAr2K5rGOjS6VPDhhGbRIsO5KimP282asijBSBvR7zoUa7G2mwuBbZFP5AB7Nr9o9PSSXwpFWR5jLGaboGhPOau+QH+VZREYI23UoFnhOHkjr8XxR6YqBHK/Um2RkumxercAEl4D7PLF59UrC45NVP2IZlAoOgrs1JSOqdaHIItTF+4zn3epQBk4avW8iRY46wxgCuay/YL+JXAHjhtZCyibiMEj0cdmz99kFodA0NKDWMQUHm+j6Od49RYWDFkr3AbHjd3kOXk87O2fz8l/YThp5G6C7LfMtWQFSFGe+KMeS0B7oX9fpj3acbnjmqJROLa50Nf85J3Beasw3cj1GmPqIzdmaFI9KVLN9ypP0wd22z6dNRz9eDUcebXLQNiqV+Lc8lZ93VHg5So9eG9Bd3/ic7PQGd0r41rxJnf0NV95i0Zq5z49ayZ6PLjcw/WnA8PSN6foxFT764nbqv8iF1+DPv+kL1Y3j3RpLnFw6de730ovM+xpaOWT9XgaoIj2au3+7uzXboQRdA/kkJMkch+GLCPUrTz3smCpFAF8/kv9oGg3IhfqQNH8On2rxav8qg7gPZvke0gd2RQyb/PXHExvBMY6OG4E7u/pM6M75Gd2c5UoUsqu4wJgmy8MAAmfm/x7wWk7536tVxtPnsfmiuWz15qfFB18pAuoY5MoeMlrpwafQYwpbu64QAhdUMVAsGZR4uBa9wHfKPsELjycj6siVuSoNHzuonqUjXdLMmAvPvvUYOhBqvOyVwYaybc893kxfG1vczezB+Wcp0IAa1nnyTzRGK7Ah20a6HUkYvn30ObUbAlBfZj8jn7TUgkmaLITGVzPJWs7nopKQKQ5JA/J8ecPhgMuWfKGatONduOIymYjcbdBsZJfqSwViaPqrrhmajG+hVGnYgdTeprDjCczEvCywu0TkgHYXkpHWk/tz4X2ILFOqhe9fTZCDuknVDruDa6isAcSKveiJvWUWAoXsplNwjKoZbl/gqqnpqbQ0FPO9ii8RBIAU54kxPPAJeUjqdMnffwvIBUlhv+ak1/TJR1u6+QSpjUFQO9FbIQnRACl7mowlpjPflFAb9KTHBr5uMCupk2uyyWVxlA9xp8Sx4luqJ9duW/PRjlq27h148H2O/+dtNrGy6tX5DaPjnocOipj7LdKjMWEMvza33Agm9/yfTuQdnKqzDdMoBRQRxcfwUDC1VC9UVjwazoey5G7SLC8QpoYkmi5Eg7Tf4iG8mQJqqaA9YcaU6/kqkzUkQiAOMYnC77blVBg7T5XvVz9m4/eU8m+onZgMyZVcZ5X8pLCLixfUJyAeVqbkeT/V/uKw7TYc25DVsvfMYO2ZO6YZmoN6oTxdyMidL3gsxKvDnReYx0n+SMkAouOAv4ZcTIgKR2+W8xYjUzym5nbpJOKU0XYDlSt3n4VnswHEqDHHfHsr0uMJWeOVqK8i2JVPwL1Px+haOEy49c0l+iaT8Lt5vN8FK/oraDeXLLCUI6LvUGS9uT1nnEmpMpEV8QgAim0OBXYg/dBHnW5NDbRJr/MuPxfgXtgDWDl4Rkz6yEL4kkwg2Cq5Mefduiv1NWH3LlJpw+qGBQY92mszR7BKjQLlMScQ4UWRu0IaT/+Z5CjhtUCyJBDPzqFiVAwL3kmtobvAy2Eqyl0xp/Aa57CfI70gQCRIe0gEFkpBdlxkl7qcsP32HANKAmAAlXrtq0FX4koUQ4jenCmULD/Vg/lpF7b1IUj3T0wEexEzNjU1omXKq2VV0dRL2IyQ5ePHUHP+3awu13Oe2SECesIJ2oA/6pCMuLtEYX9gcUAsqZcty/xZRJKHlRQ8VlKw/t+YlMlRs2KCol5JhniuLa8X7GKSUHzB1wVXCv2H2DSDMoJgqSC+Byza99mPabKUt7RnFSPQ3Z7+7qy+9VuPd95ip7vm2FPHK4fFa+aN4drJtAS5lUqboo9HoWt88LgnVjzLE+JhB7rc6pNq+eJ0/85cCEUanhUDRQlltGE7ISGhV62M4xCh4RIcRYLrC2W4SkSnlAZERM5KKYoSTNZsggONoHaQwvzB2u4aRYWotcBEpnfuuP5oowW35N7XqWvnw9W1ol+pszc3p1ENroVjFgwJTdGIvembVgUmkW+AnfsOxK032JjsjQuNGEQDiplGYrh++ARgEvG9l6fJ4/ES2rJ9TYOZobwVYAAAAAAAAAAAA=";
const CREDITS_REPO = "https://github.com/misterm2310/ambient-overlay-card";

// Credits-Bereich ganz unten im Editor - wie bei der Einkaufsliste
function creditsHtml() {
  return `<div class="aoc-credits" translate="no">
    <style>
      .aoc-credits { text-align:center; margin-top:18px; padding-top:14px; border-top:1px solid var(--divider-color, rgba(127,127,127,.25)); color:var(--primary-text-color, #222); font-size:14px; line-height:1.5; }
      .aoc-credits p { margin:6px 0; }
      .aoc-logo { background:#fff; border-radius:14px; padding:10px; display:inline-block; max-width:100%; box-shadow:0 1px 4px rgba(0,0,0,.12); }
      .aoc-logo img { display:block; max-width:100%; width:220px; height:auto; }
      .aoc-btns { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; margin:12px 0; }
      .aoc-btn { color:var(--primary-text-color, #222); background:var(--secondary-background-color, rgba(127,127,127,.12)); border-radius:12px; padding:10px 14px; text-decoration:none; font-weight:500; }
      .aoc-btn.pp { display:inline-flex; align-items:center; gap:8px; background:#0070BA; color:#fff; border:2px solid #003087; font-weight:700; }
      .aoc-btn.pp svg { width:20px; height:20px; flex:none; }
      .aoc-small { font-size:12px; opacity:.7; }
      .aoc-btn.star { display:inline-block; background:#FFF4C2; color:#5C4300; border:2px solid #E0B000; font-weight:700; }
    </style>
    <div class="aoc-logo"><img src="${CREDITS_LOGO}" alt="Mister-M" loading="lazy"></div>
    <p><b>Ambient Overlay Card</b> v${CARD_VERSION}</p>
    <p>Gemacht von <b>Mister-M</b> – mit Hilfe von Claude 🤖</p>
    <p>Ich versuche, Updates und Fehler-Korrekturen zeitnah zu erledigen.</p>
    <p>✅ <b>Offiziell in HACS</b> – seit 27.11.2026 im HACS-Verzeichnis (<a href="https://github.com/hacs/default/pull/11902" target="_blank" rel="noopener">Antrag</a>)</p>
    <p class="aoc-small">📅 Neue offizielle Versionen kommen immer sonntags. An den anderen Tagen gibt es nur Test-Versionen (Beta) – die siehst du in HACS (ab Home Assistant 2026.11: Marketplace) unter „Beta-Versionen anzeigen“.</p>
    <p><a class="aoc-btn star" href="${CREDITS_REPO}" target="_blank" rel="noopener">⭐ Gefällt dir die Karte? Gib uns einen Stern</a></p>
    <p class="aoc-small">Oben rechts auf GitHub auf „☆ Star“ tippen (GitHub-Konto nötig). So sehe ich, wie viele die Karte mögen. Beim Antippen öffnet sich nur GitHub im Browser; die Karte selbst schickt nichts ins Internet.</p>
    <div class="aoc-btns">
      <a class="aoc-btn" href="${CREDITS_REPO}" target="_blank" rel="noopener">🐙 GitHub</a>
      <a class="aoc-btn" href="${CREDITS_REPO}/discussions" target="_blank" rel="noopener">💡 Idee oder Wunsch</a>
      <a class="aoc-btn" href="${CREDITS_REPO}/issues" target="_blank" rel="noopener">🐞 Fehler melden</a>
      <a class="aoc-btn pp" href="https://paypal.me/MarcoStrickmann" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C1 8.6 2.7 5 6.2 5c2 0 3.5 1.1 5.8 3.4C14.3 6.1 15.8 5 17.8 5c3.5 0 5.2 3.6 3.8 6.8C19.5 16.4 12 21 12 21z" fill="#fff"/></svg><span>Spenden mit PayPal</span></a>
    </div>
    <p class="aoc-small">Die Karte ist und bleibt kostenlos. Wenn sie dir gefällt, freue ich mich über eine kleine Spende – ganz freiwillig. Beim Antippen öffnet sich PayPal im Browser; vorher geht nichts ins Internet.</p>
    <p>🔒 Datenschutz: Die Karte spricht nur mit deinem Home Assistant und schickt selbst nichts ins Internet.</p>
    <p class="aoc-small">Lizenz: MIT</p>
  </div>`;
}

/* ============================== SPRACHE ============================== */
// 🇬🇧 Englisch: Die Karte ist auf Deutsch geschrieben. Steht Home Assistant
// NICHT auf Deutsch (de, de-AT, de-CH …), übersetzt sie ihre Texte beim
// Anzeigen ins Englische. Die Übersetzungen stehen in AOC_EN (weiter unten,
// vor dem Editor). Neuer deutscher Text im Editor? Dort Englisch ergänzen -
// der Browser-Test meldet vergessene Texte.
let AOC_LANG = "de";
function aocSetLang(hass) {
  const l = String(hass?.locale?.language || hass?.language || "de").toLowerCase();
  AOC_LANG = l.startsWith("de") ? "de" : "en";
}
let aocEnCache = null;
function aocEnBuild() {
  if (aocEnCache) return aocEnCache;
  const exact = new Map();
  const phrases = [];
  for (const [de, en] of AOC_EN) {
    exact.set(de, en);
    // Kurze Wörter (Mo, Aus, Von …) nur, wenn sie ganz allein stehen
    if (de.length >= 4 && !AOC_EN_EXACT_ONLY.has(de)) phrases.push([de, en]);
  }
  phrases.sort((a, b) => b[0].length - a[0].length);
  const map = new Map(phrases);
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const L = "A-Za-zÄÖÜäöüß0-9";
  // Wortgrenze nur dort prüfen, wo der Satzteil mit einem Buchstaben beginnt/endet
  const isL = (ch) => new RegExp(`[${L}]`).test(ch);
  const one = (d) => `${isL(d[0]) ? `(?<![${L}])` : ""}${esc(d)}${isL(d[d.length - 1]) ? `(?![${L}])` : ""}`;
  const re = phrases.length ? new RegExp(phrases.map(([d]) => one(d)).join("|"), "g") : null;
  aocEnCache = { exact, map, re };
  return aocEnCache;
}
// Einen Text übersetzen (bei Deutsch kommt er unverändert zurück)
function T(text) {
  if (AOC_LANG === "de" || text == null) return text;
  const s = String(text);
  const core = s.trim();
  if (!core) return s;
  const { exact, map, re } = aocEnBuild();
  const hit = exact.get(core);
  if (hit !== undefined) return s.replace(core, hit);
  let out = core;
  if (re) out = out.replace(re, (m) => map.get(m) ?? m);
  for (const [r, en] of AOC_EN_RULES) out = out.replace(r, en);
  return s.replace(core, out);
}
// Fertiges HTML übersetzen: nur sichtbarer Text und title/placeholder/aria-label,
// <style> und <script> bleiben unberührt
function TH(html) {
  if (AOC_LANG === "de" || !html) return html;
  return String(html).replace(/(<style[\s\S]*?<\/style>)|(<[^>]+>)|([^<]+)/g, (m, style, tag, text) => {
    if (style) return style;
    if (tag) return tag.replace(/\b(title|placeholder|data-placeholder|aria-label|alt)="([^"]*)"/g, (_, a, v) => `${a}="${T(v)}"`);
    return T(text);
  });
}

/* ============================== HELFER ============================== */

function fireEvent(node, type, detail) {
  const event = new Event(type, { bubbles: true, composed: true });
  event.detail = detail;
  node.dispatchEvent(event);
}

function spreadSample(arr, count) {
  if (!arr || !arr.length) return [];
  const sorted = [...arr].sort((a, b) => a.l - b.l);
  if (count >= sorted.length) return sorted;
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(sorted[Math.floor((i * sorted.length) / count)]);
  }
  return result;
}

function hexToRgb(hex) {
  let h = String(hex || "").trim();
  if (h === "auto" || !h) h = "#ffffff";
  if (h.startsWith("#")) h = h.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const num = parseInt(h, 16);
  if (h.length !== 6 || Number.isNaN(num)) return { r: 255, g: 255, b: 255 };
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToCss({ r, g, b }) {
  return `rgb(${r}, ${g}, ${b})`;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function gradientColor(colors, t) {
  const safeColors = (colors && colors.length === 3) ? colors : ["#c9a227", "#a83232", "#d9812c"];
  const [c0, c1, c2] = safeColors.map(hexToRgb);
  const seg = t < 0.5 ? [c0, c1, t * 2] : [c1, c2, (t - 0.5) * 2];
  const [from, to, localT] = seg;
  return rgbToCss({
    r: Math.round(lerp(from.r, to.r, localT)),
    g: Math.round(lerp(from.g, to.g, localT)),
    b: Math.round(lerp(from.b, to.b, localT)),
  });
}

function getParticleCount(preset, eventType) {
  let max = 60;
  if (eventType === "balloons") max = 30;
  if (eventType === "lights") max = 25;
  if (eventType === "shooting_stars") {
    switch (preset) {
      case "low": return 3;
      case "high": return 8;
      case "medium": default: return 5;
    }
  }
  if (eventType === "lightning") {
    switch (preset) {
      case "low": return 2;
      case "high": return 6;
      case "medium": default: return 4;
    }
  }
  if (eventType === "fog") {
    switch (preset) {
      case "low": return 3;
      case "high": return 8;
      case "medium": default: return 5;
    }
  }
  if (eventType === "stars") {
    switch (preset) {
      case "low": return 15;
      case "high": return 55;
      case "medium": default: return 30;
    }
  }
  if (eventType === "bats") {
    switch (preset) {
      case "low": return 4;
      case "high": return 14;
      case "medium": default: return 8;
    }
  }
  if (eventType === "bee") {
    switch (preset) {
      case "low": return 3;
      case "high": return 8;
      case "medium": default: return 5;
    }
  }
  if (eventType === "clouds") {
    switch (preset) {
      case "low": return 2;
      case "high": return 7;
      case "medium": default: return 4;
    }
  }
  if (eventType === "confetti") {
    switch (preset) {
      case "low": return 20;
      case "high": return 70;
      case "medium": default: return 40;
    }
  }
  switch (preset) {
    case "low": return Math.round(max * 0.33);
    case "high": return max;
    case "medium": default: return Math.round(max * 0.66);
  }
}

function getOpacityValue(preset) {
  switch (preset) {
    case "low": return 0.3;
    case "high": return 1.0;
    case "medium": default: return 0.6;
  }
}

// Mondphase rein aus dem Datum berechnet (kein Home-Assistant-Sensor
// nötig). Referenz: bekannter Neumond am 6. Januar 2000, 18:14 UTC.
// Rückgabe: 0 = Neumond, 0.25 = zunehmender Halbmond, 0.5 = Vollmond,
// 0.75 = abnehmender Halbmond, dann wieder Richtung 1 = Neumond.
function getMoonPhase(date) {
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const synodicMonthDays = 29.530588853;
  const diffDays = (date.getTime() - knownNewMoon) / 86400000;
  const phase = ((diffDays % synodicMonthDays) + synodicMonthDays) % synodicMonthDays;
  return phase / synodicMonthDays;
}

// 🌕 Abstand Erde-Mond in km, rein aus dem Datum (vereinfachte Formel
// nach Meeus, Kapitel 47, die größten Glieder - genau auf ca. 1.000 km,
// reicht locker, um einen Supermond zu erkennen). Kein Sensor nötig.
function moonDistanceKm(date) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545) / 36525;
  const rad = Math.PI / 180;
  const D = (297.8501921 + 445267.1114034 * T) * rad;
  const M = (357.5291092 + 35999.0502909 * T) * rad;
  const Mp = (134.9633964 + 477198.8675055 * T) * rad;
  const F = (93.2720950 + 483202.0175233 * T) * rad;
  return 385000.56 - 20905.355 * Math.cos(Mp) - 3699.111 * Math.cos(2 * D - Mp)
    - 2955.968 * Math.cos(2 * D) - 569.925 * Math.cos(2 * Mp) + 48.888 * Math.cos(M)
    - 3.149 * Math.cos(2 * F) + 246.158 * Math.cos(2 * D - 2 * Mp) - 152.138 * Math.cos(2 * D - M - Mp)
    - 170.733 * Math.cos(2 * D + Mp) - 204.586 * Math.cos(2 * D - M) - 129.620 * Math.cos(M - Mp)
    + 108.743 * Math.cos(D) + 104.755 * Math.cos(M + Mp) + 10.321 * Math.cos(2 * D - 2 * F)
    + 79.661 * Math.cos(Mp - 2 * F) - 34.782 * Math.cos(4 * D - Mp) - 23.210 * Math.cos(3 * Mp)
    - 21.636 * Math.cos(4 * D - 2 * Mp) + 24.208 * Math.cos(2 * D + M - Mp) + 30.824 * Math.cos(2 * D + M);
}

// 🌑🔴 Feste Liste der Mondfinsternisse (nur partiell + total, die
// Halbschatten-Finsternisse sieht man kaum). Quelle: NASA
// eclipse.gsfc.nasa.gov (LEdecade 2021 + 2031). Je Eintrag:
// [Mitte der Finsternis in UTC, Dauer Kernschatten-Phase in Minuten,
//  Dauer der totalen Phase in Minuten (0 = nur partiell)]
const LUNAR_ECLIPSES = [
  [Date.UTC(2026, 2, 3, 11, 34), 207, 58],
  [Date.UTC(2026, 7, 28, 4, 14), 198, 0],
  [Date.UTC(2028, 0, 12, 4, 14), 56, 0],
  [Date.UTC(2028, 6, 6, 18, 20), 141, 0],
  [Date.UTC(2028, 11, 31, 16, 52), 209, 71],
  [Date.UTC(2029, 5, 26, 3, 22), 220, 102],
  [Date.UTC(2029, 11, 20, 22, 42), 213, 54],
  [Date.UTC(2030, 5, 15, 18, 33), 144, 0],
  [Date.UTC(2032, 3, 25, 15, 14), 211, 66],
  [Date.UTC(2032, 9, 18, 19, 3), 196, 47],
  [Date.UTC(2033, 3, 14, 19, 13), 215, 49],
  [Date.UTC(2033, 9, 8, 10, 55), 202, 79],
  [Date.UTC(2034, 8, 28, 2, 46), 27, 0],
  [Date.UTC(2035, 7, 19, 1, 11), 77, 0],
];

// Wie sieht der Mond gerade aus?
// "total" = Mond steckt ganz im Erdschatten (kupferrot),
// "partial" = Erdschatten knabbert am Mond (rötlich),
// "super" = Vollmond in Erdnähe (etwas größer), "" = ganz normal.
function moonLook(date) {
  const t = date.getTime();
  for (const [mid, partMin, totMin] of LUNAR_ECLIPSES) {
    const dt = Math.abs(t - mid) / 60000;
    if (totMin && dt <= totMin / 2) return "total";
    if (dt <= partMin / 2) return "partial";
  }
  // Supermond: rund um Vollmond (± ca. 1,3 Tage) und näher als 366.000 km.
  // Ergibt 2-4 Supermonde im Jahr, z. B. 2026: 3. Jan, 24. Nov, 24. Dez.
  if (Math.abs(getMoonPhase(date) - 0.5) <= 0.045 && moonDistanceKm(date) < 366000) return "super";
  return "";
}

// Erzeugt den SVG-Pfad für die beleuchtete Mondfläche bei einer gegebenen
// Phase (0-1). Zunehmend wächst von rechts, abnehmend schrumpft nach
// links (deutsche Konvention). Für Neumond/Vollmond gibt's Sonderfälle,
// da die normale Kreisbogen-Formel dort mathematisch entartet (Radius 0).
function moonPhasePath(cx, cy, r, phase) {
  if (phase < 0.01 || phase > 0.99) return null; // Neumond: keine beleuchtete Fläche
  if (Math.abs(phase - 0.5) < 0.01) return "full"; // Vollmond: komplett beleuchtet
  const theta = phase * 2 * Math.PI;
  let rx = r * Math.cos(theta);
  // Mindestbreite der Sichel sichern: astronomisch korrekt wird sie kurz
  // nach Neu-/vor Vollmond hauchdünn (kaum als Sichel erkennbar, eher ein
  // Haarriss) - für eine klar lesbare Deko-Darstellung wird sie auf
  // mindestens 20% der Mondscheiben-Breite begrenzt, minimal
  // unastronomisch, aber immer eindeutig als Sichel erkennbar.
  const minRx = r * 0.8;
  if (rx > minRx) rx = minRx;
  // Diese beiden Flags wurden NICHT aus einer Formel geraten, sondern für
  // alle vier Mondviertel einzeln durchgemessen (tatsächlich gerenderte
  // beleuchtete Fläche mit der astronomisch erwarteten verglichen) - beide
  // Flags zusammen sind nötig, eine einzelne Flag allein reicht nicht aus.
  const sweepOuter = phase < 0.5 ? 1 : 0;
  const sweepInner = (phase < 0.5) === (rx > 0) ? 0 : 1;
  return `M${cx},${(cy - r).toFixed(2)} A${r},${r} 0 0,${sweepOuter} ${cx},${(cy + r).toFixed(2)} A${Math.abs(rx).toFixed(2)},${r} 0 0,${sweepInner} ${cx},${(cy - r).toFixed(2)} Z`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


function brightnessFromAnyColor(str) {
  if (!str) return null;
  const trimmed = str.trim();
  if (!trimmed || trimmed === "transparent" || trimmed === "rgba(0, 0, 0, 0)") return null;
  if (trimmed.startsWith("#")) {
    const rgb = hexToRgb(trimmed);
    return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
  }
  const nums = trimmed.match(/[\d.]+/g);
  if (!nums || nums.length < 3) return null;
  const r = parseFloat(nums[0]), g = parseFloat(nums[1]), b = parseFloat(nums[2]);
  return (r * 299 + g * 587 + b * 114) / 1000;
}

const THEME_BG_VAR_NAMES = [
  "--card-background-color",
  "--primary-background-color",
  "--ha-card-background",
  "--secondary-background-color",
  "--app-header-background-color",
];

function checkNodeForThemeColor(node) {
  const style = getComputedStyle(node);
  for (const varName of THEME_BG_VAR_NAMES) {
    const brightness = brightnessFromAnyColor(style.getPropertyValue(varName));
    if (brightness !== null) return brightness;
  }
  return brightnessFromAnyColor(style.backgroundColor);
}

function detectBackgroundBrightness(hostEl) {
  try {
    let node = hostEl;
    let depth = 0;
    while (node && depth < 25) {
      if (node.nodeType === 1) {
        const brightness = checkNodeForThemeColor(node);
        if (brightness !== null) return brightness;
      }
      if (node.parentElement) {
        node = node.parentElement;
      } else if (node.parentNode && node.parentNode.host) {
        node = node.parentNode.host;
      } else if (node.getRootNode) {
        const root = node.getRootNode();
        node = (root && root.host) ? root.host : null;
      } else {
        node = null;
      }
      depth++;
    }

    for (const el of [document.body, document.documentElement]) {
      if (!el) continue;
      const brightness = checkNodeForThemeColor(el);
      if (brightness !== null) return brightness;
    }

    return null;
  } catch (e) {
    return null;
  }
}

function isDarkModeActive(hassInstance, hostEl) {
  try {
    const brightness = detectBackgroundBrightness(hostEl);
    if (brightness !== null) {
      return brightness < 128;
    }

    if (hassInstance && hassInstance.themes && typeof hassInstance.themes.darkMode === "boolean") {
      return hassInstance.themes.darkMode;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch (e) {
    return true;
  }
}

// Nur die Editor-Vorschau darf "immer hell" erzwingen. Ein Symbol kann nicht
// aus der YAML-Konfiguration kommen - so landet nie fremder Text im style="".
const PREVIEW_LIGHT_COLOR = Symbol("preview-light");

function resolveDynamicColor(cfgColor, hassInstance, defaultLight = "#000000", defaultDark = "#ffffff", hostEl) {
  // Farbe ist seit 1.0.21 immer automatisch (passend zu Hell/Dunkel).
  // Eine alte "color:"-Angabe in der Konfiguration wird einfach ignoriert.
  if (cfgColor === PREVIEW_LIGHT_COLOR) return defaultDark;
  const dark = isDarkModeActive(hassInstance, hostEl);
  return dark ? defaultDark : defaultLight;
}

function overlayBaseCss(className, extraProps = "") {
  return `
    .${className} {
      position: fixed; top:0; left:50%; transform:translateX(-50%);
      width:100vw; height:100vh; pointer-events:none; z-index:9999; overflow:hidden;
      ${extraProps}
    }
  `;
}

function sanitizeLeafShape(input) {
  if (typeof input !== "string" || !input.trim()) return null;
  const trimmed = input.trim();
  const forbidden = /<script|javascript:|on\w+\s*=|<iframe|<object|<embed|xlink:href|href\s*=/i;
  if (forbidden.test(trimmed)) return null;
  const allowedTagPattern = /<\/?(path|polygon|circle|line|g|rect)\b[^>]*>/gi;
  const strippedOfAllowed = trimmed.replace(allowedTagPattern, "");
  if (strippedOfAllowed.includes("<")) return null;
  return trimmed;
}

const _randomCache = new Map();
function getCachedRandomSet(key, count, factory) {
  const cacheKey = `${key}:${count}`;
  if (!_randomCache.has(cacheKey)) {
    _randomCache.set(cacheKey, Array.from({ length: count }, factory));
  }
  return _randomCache.get(cacheKey);
}

/* ============================ STATISCHE DATEN ============================ */

// Wie lange ein Effekt braucht, um beim Beenden sanft auszublenden statt
// abrupt zu verschwinden.
const FADE_DURATION_MS = 2500;

// Phasenversatz der periodisch durchziehenden Figuren.
//
// Alle rechnen ihre Startzeit aus der absoluten Uhrzeit:
// "-(jetzt % intervall)". Das sorgt dafuer, dass eine Figur nach einem
// Neu-Rendern genau dort weiterlaeuft, wo sie war - aber es hat einen
// Haken: Zug, Hund und Komet teilen sich dieselbe Intervall-Tabelle.
// Ohne Versatz starten sie deshalb IMMER im selben Moment, weil sie alle
// ab demselben Nullpunkt zaehlen. Beim Neustart von Home Assistant faellt
// das besonders auf - dann zieht die ganze Gesellschaft gleichzeitig los.
//
// Jede Figur bekommt darum einen festen Anteil ihres Intervalls als
// Versatz. Bei gleichem Intervall liegen die Durchlaeufe dadurch
// gleichmaessig verteilt statt uebereinander.
const PERIODIC_PHASE = {
  train: 0,
  train_ice: 0.5,
  comet: 1 / 3,
  dog: 2 / 3,
  santa: 0.5,
  birdhouse: 0.25,
  witch: 1 / 6,
  ghost: 0,
  lanterns: 0.75,
  hare: 0.4,
};

// Wie lange eine Figur tatsaechlich sichtbar unterwegs ist (in Sekunden).
// Den Rest des Intervalls wartet sie unsichtbar ausserhalb des Bildes.
// Diese Werte stehen so auch in den Renderern ("30 / interval * 100" usw.).
const PERIODIC_FLIGHT_SEC = {
  train: 30,
  train_ice: 15,
  dog: 20,
  santa: 18,
  birdhouse: 9,
  comet: 3.5,
  witch: 16,
  ghost: 22,
  lanterns: 32,
  hare: 12,
};

// Zeitpunkt, an dem die Karte geladen wurde (also praktisch der Moment des
// Home-Assistant-Neustarts bzw. des Seiten-Aufbaus). Wird einmal beim Laden
// der Datei festgehalten und aendert sich danach nie wieder.
const SCRIPT_START_SEC = Date.now() / 1000;

// Merker fuer den Neustart-Versatz, einmal pro Figur+Intervall berechnet.
const _bootSkip = {};

function periodicDelaySec(interval, key) {
  const offset = (PERIODIC_PHASE[key] || 0) * interval;
  const memo = key + ":" + interval;

  // Zweiter Teil gegen das "alles auf einmal": nicht nur den Startzeitpunkt
  // versetzen, sondern auch verhindern, dass eine Figur beim Laden der
  // Karte mitten im Durchlauf steht. Ohne das poppt bei etwa jedem
  // dritten Neustart ein Zug oder Hund unvermittelt in der Bildschirmmitte
  // auf, weil die Animation ja aus der absoluten Uhrzeit berechnet wird
  // und nicht weiss, dass die Seite gerade erst neu aufgebaut wurde.
  //
  // Trick: Wir schauen EINMAL beim Laden, wo die Figur in ihrem Zyklus
  // gerade steht. Steckt sie mitten im Durchlauf, schieben wir ihre Phase
  // genau bis zum Ende des Durchlaufs vor - sie ist damit "schon durch",
  // bleibt unsichtbar und faehrt erst beim naechsten regulaeren Mal
  // saeuberlich von der Seite ins Bild.
  //
  // Wichtig: Dieser Schub wird nur ein einziges Mal berechnet und danach
  // gemerkt. Sonst wuerde jedes Neu-Rendern die Figur erneut nach vorne
  // schubsen und sie kaeme nie an - genau der Fehler, den wir bei den
  // Sternschnuppen schon hatten.
  if (_bootSkip[memo] === undefined) {
    const flight = Math.min(PERIODIC_FLIGHT_SEC[key] || 0, interval * 0.3);
    const phaseAtBoot = (SCRIPT_START_SEC + offset) % interval;
    _bootSkip[memo] = (phaseAtBoot > 0 && phaseAtBoot < flight)
      ? flight - phaseAtBoot
      : 0;
  }

  return (-((Date.now() / 1000 + offset + _bootSkip[memo]) % interval)).toFixed(2);
}

// Nummer des gerade laufenden Durchlaufs - passend zur Startzeit aus
// periodicDelaySec (gleicher Versatz, gleicher Neustart-Schub). Damit
// bleiben Gags wie "Hexe verliert den Hut" während eines Durchlaufs
// stabil, auch wenn mittendrin neu gerendert wird.
// Muss NACH periodicDelaySec aufgerufen werden (braucht dessen Merker).
function periodicCycle(interval, key) {
  const offset = (PERIODIC_PHASE[key] || 0) * interval;
  const skip = _bootSkip[key + ":" + interval] || 0;
  return Math.floor((Date.now() / 1000 + offset + skip) / interval);
}

// 🎃 Ist gerade Halloween? Ja, wenn der (optionale) Halloween-Schalter
// "an" ist - oder automatisch am 31. Oktober (ganzer Tag, Ortszeit).
function isHalloweenTime(cfg, hass) {
  const sensor = cfg && cfg.halloween_sensor;
  if (sensor && hass?.states?.[sensor]?.state === "on") return true;
  const now = new Date();
  return now.getMonth() === 9 && now.getDate() === 31;
}

// 🎄 Weihnachts-Look bei Eule & Vogelhäuschen? Ja, solange der Weihnachts-Schalter
// (santa_sensor, derselbe wie beim Weihnachtsmann und der Dampflok) "an" ist.
// Ganz bewusst ohne festes Datum. Halloween hat Vorrang (beides gleichzeitig wäre Kostüm-Chaos).
function isOwlChristmasTime(cfg, hass) {
  if (isHalloweenTime(cfg, hass)) return false;
  const sensor = cfg && cfg.santa_sensor;
  return !!sensor && hass?.states?.[sensor]?.state === "on";
}

const WEATHER_STATE_MAP = {
  "rainy": ["rain"],
  "pouring": ["rain"],
  "snowy": ["snow"],
  "snowy-rainy": ["snow", "rain"],
  "hail": ["hail"],
  "lightning": ["lightning"],
  "lightning-rainy": ["lightning", "rain"],
  "fog": ["fog"],
  "windy": ["storm"],
  "windy-variant": ["storm"],
  "clear-night": ["stars"],
  "cloudy": ["clouds"],
  "partlycloudy": ["clouds"],
  "sunny": ["sun"],
};

function mapWeatherStateToEvents(state) {
  return WEATHER_STATE_MAP[state] || ["off"];
}

const COUNT_IS_INTERVAL_TEXT = {
  seasons: "Frühling: Menge der Blüten · Sommer: Anzahl der Bienen · Herbst: wie oft ein Windstoß Laub bringt (Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min.) · Winter: Anzahl der Funkelsterne.",
  dog: "Wie oft der Labrador durchläuft: Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min. (keine Partikelmenge, da es nur einen Hund gibt).",
  train: "Wie oft ein Zug vorbeifährt (Dampflok oder Schnellzug): Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min. (keine Partikelmenge, da es nur eine gibt).",

  night_sky: "Wie oft der Komet vorbeizieht: Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min. Steuert gleichzeitig die Anzahl der Sternschnuppen (3 / 5 / 8).",
  owl_birdhouse: "Wie oft tagsüber ein Vogel am Häuschen vorbeifliegt: Wenig ≈ alle 100 Sek., Mittel ≈ alle 60 Sek., Viel ≈ alle 30 Sek. (nachts sitzt dort die Eule, dann ohne Wirkung).",
  holidays: "Halloween: Anzahl Kürbisse und Fledermäuse, wie oft Hexe und Gespenst kommen · Martini: wie oft der Laternenumzug kommt (Wenig ≈ alle 6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min.) · Adventskranz: immer gleich · Nikolaus: Anzahl Sterne · Weihnachtsmann: wie oft er vorbeifliegt · Silvester: Anzahl Raketen · Valentinstag: Anzahl Herzen · Ostern: Anzahl Eier und wie oft der Hase hoppelt.",
};

const EVENT_CAPABILITIES = {
  off: { count: false, opacity: false, color: false },
  weather_auto: { count: true, opacity: true, color: true },
  seasons: { count: true, opacity: true, color: false },
  holidays: { count: true, opacity: true, color: false },
  night_sky: { count: true, opacity: true, color: true },
  spider: { count: false, opacity: true, color: true },
  dog: { count: true, opacity: true, color: false },
  train: { count: true, opacity: true, color: false },
  owl_birdhouse: { count: true, opacity: true, color: false },
  birthday: { count: true, opacity: true, color: false },
};

// Früher eigene Effekte, jetzt nur noch Teil von "Jahreszeiten" bzw.
// "Feiertage". Steht so ein Effekt noch in einer alten Karte, zeigt sie
// nichts mehr (bewusst ohne Übergangslösung) - der Editor sagt, wohin.
const RETIRED_EVENTS = {
  leaves: "seasons",
  bee: "seasons",
  halloween: "holidays",
  santa: "holidays",
};

const BALLOON_COLORS = ["#FF4B4B", "#FF851B", "#FFDC00", "#2ECC40", "#0074D9", "#B10DC9", "#F012BE"];

const BALLOON_SVG = `
<svg viewBox="0 0 50 80" preserveAspectRatio="xMidYMid meet">
  <path d="M 25 5 Q 45 5 45 30 Q 45 52 25 55 Q 5 52 5 30 Q 5 5 25 5 Z" fill="currentColor" />
  <polygon points="22,55 28,55 25,58" fill="currentColor" />
  <path d="M 12 18 Q 15 10 22 8" stroke="rgba(255,255,255,0.6)" stroke-width="2.5" stroke-linecap="round" fill="none" />
  <path d="M 25 58 Q 20 65 28 72 T 25 80" stroke="rgba(200,200,200,0.7)" stroke-width="1" fill="none" />
</svg>
`;

const DEFAULT_LEAF_SHAPE = `
  <path d="M50 4 C22 18, 10 55, 50 96 C90 55, 78 18, 50 4 Z" fill="currentColor"/>
  <path d="M50 10 L50 90" stroke="rgba(0,0,0,0.25)" stroke-width="3" stroke-linecap="round"/>
  <path d="M50 30 L34 20 M50 30 L66 20 M50 55 L30 45 M50 55 L70 45 M50 75 L36 68 M50 75 L64 68"
        stroke="rgba(0,0,0,0.18)" stroke-width="2" stroke-linecap="round"/>
`;

const BALLOONS = Array.from({ length: 30 }, (_, i) => ({
  l: (i * 3.2) + 2,
  size: Math.floor(Math.random() * 20) + 38,
  dur: (Math.random() * 4 + 7).toFixed(2),
  d: (Math.random() * -10).toFixed(2),
  color: BALLOON_COLORS[i % BALLOON_COLORS.length],
  sway: Math.floor(Math.random() * 25 + 15),
}));

const DROPS = Array.from({ length: 60 }, (_, i) => ({
  l: (i * 1.6) + 1,
  size: Math.floor(Math.random() * 14) + 16,
  dur: (Math.random() * 0.3 + 0.4).toFixed(2),
  d: (Math.random() * -2).toFixed(2),
  op: (Math.random() * 0.5 + 0.4).toFixed(2),
}));

const FLAKES_DATA = Array.from({ length: 50 }, (_, i) => ({
  l: (i * 1.95) + 1,
  s: Math.floor(Math.random() * 12) + 8,
  ex: Math.floor(Math.random() * 60) - 30,
  dur: Math.floor(Math.random() * 12) + 18,
  d: (Math.random() * 1).toFixed(2),
  op: (Math.random() * 0.6 + 0.3).toFixed(2),
}));

/* ============================ RENDER-FUNKTIONEN ============================ */

// Schlüsselbild-Name aus Zahlen (Minus geht in CSS-Namen nicht gut)
function kfName(base, ...nums) {
  return base + nums.map((n) => (n < 0 ? "m" : "p") + Math.abs(Math.round(n * 10))).join("");
}

// 🌧️ Wie die Regenstärke aussieht:
// 1 = Niesel (weniger, kurze dünne Fäden, langsam, zart)
// 2 = normaler Regen (wie bisher)
// 3 = Starkregen (mehr, lange Striche, schnell)
const RAIN_LOOK = {
  1: { n: 0.6, len: 0.6, dur: 1.6, w: 1.5, op: 0.9 },
  2: { n: 1, len: 1, dur: 1, w: 2, op: 1 },
  3: { n: 1.45, len: 1.6, dur: 0.72, w: 2.5, op: 1 },
};

function renderRain(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const wx = wxFor(cfg, hass);
  const look = RAIN_LOOK[cfg.rain_intensity === false ? 2 : (wx.rain || 2)];
  // Starkregen hat mehr Tropfen, aber nie mehr als die 60 von "Viel"
  const count = Math.min(DROPS.length, Math.round(getParticleCount(cfg.count_preset || "medium", "rain") * look.n));
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const drops = spreadSample(DROPS, count);
  // 🌬️ Wind: so weit (in vh) weht ein Tropfen auf dem Weg nach unten zur
  // Seite. Der Strich wird passend schräg gestellt, damit er in Flugrichtung zeigt.
  const drift = WIND_DRIFT_VH[wx.wind.lvl] * wx.wind.dir;
  const angle = (-Math.atan2(drift, 120) * 180 / Math.PI).toFixed(1);
  const kf = kfName("rainfall", drift);
  const nowSec = Date.now() / 1000;

  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const dropHTML = drops.map((d, i) => {
    const op = (isHigh
      ? Math.min(1, Math.max(d.op, 0.85))
      : d.op * opacity) * look.op;
    const dur = parseFloat(d.dur) * look.dur;
    // Startzeit aus der Uhr: bei einem Neu-Zeichnen fällt der Tropfen weiter
    const delay = -((nowSec + i * 0.37) % dur);
    return `<div class="drop" style="left:${d.l}vw; height:${Math.round(d.size * look.len)}px; animation-duration:${dur.toFixed(2)}s; animation-delay:${delay.toFixed(2)}s; opacity:${op.toFixed(2)};"></div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("rain")}
    .rain .drop { 
      position: absolute; 
      top: -20%; 
      width: ${look.w}px; 
      background: linear-gradient(180deg, rgba(255,255,255,0) 0%, ${color} 100%) !important; 
      border-radius: 50%; 
      animation: ${kf} linear infinite;
      will-change: transform;
    }
    @keyframes ${kf} { 
      0% { transform: translate(0, 0) rotate(${angle}deg); } 
      100% { transform: translate(${drift}vh, 120vh) rotate(${angle}deg); } 
    }
  `;
  return { css: css + puddleCss(cfg, color, wx.rain || 2), html: `<div class="rain" aria-hidden="true">${dropHTML}${puddleHtml(cfg, wx.rain || 2)}</div>` };
}

// 🫧 Spritzer am Boden: ganz unten, wo die Tropfen aufkommen, gehen
// kleine flache Ringe auf und verblassen - keine Pfützen-Flächen.
// Nur transform + opacity, das schafft auch der Fire TV.
// Niesel = wenige, langsame Ringe, Starkregen = mehr und schnellere.
const SPLASH_X = [4, 11, 19, 26, 33, 41, 48, 56, 63, 71, 78, 86, 93];
function puddleHtml(cfg, lvl) {
  if (cfg.rain_puddles === false) return "";
  const base = { low: 5, medium: 8, high: 11 }[cfg.count_preset || "medium"] || 8;
  const n = Math.min(SPLASH_X.length, Math.round(base * (lvl === 1 ? 0.6 : lvl === 3 ? 1.2 : 1)));
  const speed = lvl === 3 ? 0.9 : lvl === 1 ? 1.8 : 1.2;
  return spreadSample(SPLASH_X, n).map((x, i) =>
    `<i class="splash" style="left:${x}vw; animation-duration:${speed}s; animation-delay:${(-((i * 0.37) % speed)).toFixed(2)}s"></i>`).join("");
}
function puddleCss(cfg, color, lvl) {
  if (cfg.rain_puddles === false) return "";
  return `
    .rain .splash { position: absolute; bottom: 0.6vh; width: 26px; height: 7px; margin-left: -13px;
      border: 1.5px solid ${color}; border-radius: 50%; opacity: 0;
      animation: rain-splash ease-out infinite; will-change: transform, opacity; }
    @keyframes rain-splash {
      0% { transform: scale(0.15); opacity: 0.9; }
      100% { transform: scale(1.5); opacity: 0; }
    }
  `;
}

// 💧 Regen-Vorbote: Laut Vorhersage kommt gleich Regen - dann rinnen ein
// paar zarte Tropfen nur ganz am linken und rechten Rand herunter.
// Bewusst nur 8 Stück, damit es den Fire TV nicht belastet.
function renderRainHint(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const opacity = layerOpacity(cfg) * 0.7;
  const spots = [1.2, 2.8, 4.1, 5.6, 94.2, 95.6, 97.1, 98.6];
  const nowSec = Date.now() / 1000;
  const html = spots.map((l, i) => {
    const dur = 1.6 + (i % 3) * 0.45;
    // Jeder Tropfen fällt nur ab und zu (Pause im Schlüsselbild), so wirkt
    // es wie "die ersten Tropfen" statt wie Regen
    const cycle = dur * 4;
    return `<div class="hint-drop" style="left:${l}vw; height:${14 + (i % 4) * 4}px; animation-duration:${cycle.toFixed(2)}s; animation-delay:${(-((nowSec + i * 1.9) % cycle)).toFixed(2)}s;"></div>`;
  }).join("");
  const css = `
    ${overlayBaseCss("rain-hint")}
    .rain-hint { opacity: ${opacity.toFixed(2)}; }
    .rain-hint .hint-drop {
      position: absolute; top: -5%; width: 2px; border-radius: 50%;
      background: linear-gradient(180deg, rgba(255,255,255,0) 0%, ${color} 100%);
      animation: rain-hint-fall linear infinite; will-change: transform, opacity;
    }
    @keyframes rain-hint-fall {
      0% { transform: translateY(0); opacity: 0; }
      3% { opacity: 1; }
      25% { transform: translateY(110vh); opacity: 1; }
      25.1%, 100% { transform: translateY(110vh); opacity: 0; }
    }
  `;
  return { css, html: `<div class="rain-hint" aria-hidden="true">${html}</div>` };
}

function renderSnow(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const count = getParticleCount(cfg.count_preset || "medium", "snow");
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const flakes = spreadSample(FLAKES_DATA, count);

  const isHigh = (cfg.opacity_preset || "medium") === "high";
  // Verzögerung aus der absoluten Uhrzeit ableiten, damit die Flocken bei
  // einem Neu-Rendern weiterfallen statt nach oben zu springen. Das passiert
  // beim Schnee besonders oft: der Zähler für die wachsende Schneedecke
  // rendert alle 15 Sekunden neu - mit fester Verzögerung sprang jede
  // Flocke dabei sichtbar ein Stück zurück nach oben.
  const snowNowSec = Date.now() / 1000;
  // 🌬️ Wind: Flocken treiben schräg - Schnee ist leicht, also etwas stärker als Regen
  const wx = wxFor(cfg, hass);
  const drift = wx.wind.lvl > 0 ? WIND_DRIFT_VH[wx.wind.lvl] * wx.wind.dir * 1.3 : 0;
  const kf = kfName("wander-fall", drift);
  const flakeHTML = flakes.map((f) => {
    const op = isHigh
      ? Math.min(1, Math.max(f.op, 0.85)).toFixed(2)
      : (f.op * opacity).toFixed(2);
    return `<i class="snowflake" style="left:${f.l}vw; font-size:${f.s}px; --start-x:0px; --end-x:${f.ex}px; animation-duration:${f.dur}s; animation-delay:-${((snowNowSec + f.d * 20) % f.dur).toFixed(2)}s; opacity:${op}; color:${color};">❄</i>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("snowflakes")}
    .snowflake { position:absolute; top:-10%; font-style:normal; animation:${kf} linear infinite; will-change: transform; }
    @keyframes ${kf} {
      0%   { transform: translate(var(--start-x), -10%); }
      50%  { transform: translate(calc(var(--end-x) + ${(drift / 2).toFixed(1)}vh), 60vh); }
      100% { transform: translate(calc(var(--end-x) + ${drift.toFixed(1)}vh), 120vh); }
    }
    .snow-accumulation {
      position: absolute; bottom: 0; left: 0; width: 100%;
      border-top-left-radius: 40% 10px; border-top-right-radius: 40% 10px;
      transition: height 8s linear;
    }
  `;

  // ☃️ Schneedecke abgeschaltet (snow_accumulation: false) = keine Schicht unten
  const snowLevel = cfg.snow_accumulation !== false && typeof cfg._snowLevel === "number" ? cfg._snowLevel : 0;
  const accumHeight = Math.min(18, snowLevel * 0.18);
  const accumHtml = accumHeight > 0
    ? `<div class="snow-accumulation" aria-hidden="true" style="height:${accumHeight.toFixed(2)}vh; background:linear-gradient(180deg, rgba(255,255,255,0.92), rgba(230,238,245,0.8));"></div>`
    : "";

  return { css, html: `<div class="snowflakes" aria-hidden="true">${flakeHTML}${accumHtml}</div>` };
}

function renderLeaves(cfg, hass, hostEl) {
  const leafColors = Array.isArray(cfg.leaf_colors) && cfg.leaf_colors.length === 3 ? cfg.leaf_colors : ["#c9a227", "#a83232", "#d9812c"];
  const count = getParticleCount(cfg.count_preset || "medium", "leaves");
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const leafShape = sanitizeLeafShape(cfg.leaf_shape) || DEFAULT_LEAF_SHAPE;
  const leaves = spreadSample(FLAKES_DATA, count);

  // Periodischer Windstoß statt Dauer-Fall: "Anzahl/Frequenz" steuert jetzt
  // wie oft ein kurzer Schwung Blätter durchs Bild weht, statt wie viele
  // Blätter durchgehend gleichzeitig fallen. Läuft nicht mehr den ganzen
  // Tag ununterbrochen, sondern stoßweise - fühlt sich eher nach
  // "gelegentlicher Herbstwind" an statt nach Dauerregen.
  const interval = { low: 340, medium: 210, high: 100 }[cfg.count_preset || "medium"] || 210;
  const gustPct = Math.min(35, (25 / interval) * 100);
  const nowSec = Date.now() / 1000;
  const baseDelay = -(nowSec % interval);
  const fadeInPct = (gustPct * 0.06).toFixed(2);
  const fadeOutPct = (gustPct * 0.94).toFixed(2);

  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const leafHTML = leaves.map((f, i) => {
    const op = isHigh
      ? Math.min(1, Math.max(f.op, 0.85)).toFixed(2)
      : (f.op * opacity).toFixed(2);
    const color = gradientColor(leafColors, i / leaves.length);
    const px = `${f.s * 1.6}px`;
    // Jedes Blatt startet leicht zeitversetzt INNERHALB desselben
    // Windstoß-Fensters (nicht über den ganzen Tag verteilt wie vorher).
    const staggerSec = f.d * (gustPct / 100) * interval * 0.7;
    const thisDelay = (baseDelay - staggerSec).toFixed(2);
    return `<i class="leaf" style="left:${f.l}vw; width:${px}; height:${px}; --leaf-op:${op}; animation-delay:${thisDelay}s; color:${color};"><svg viewBox="0 0 100 100" width="100%" height="100%">${leafShape}</svg></i>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("leaves")}
    .leaf { position:absolute; top:-10%; animation:leaf-fall-gust ${interval}s linear infinite; will-change: transform, opacity; }
    @keyframes leaf-fall-gust {
      0%, ${fadeInPct}% { transform: translateY(0) rotate(0deg); opacity: 0; }
      ${(parseFloat(fadeInPct) + 1).toFixed(2)}% { opacity: var(--leaf-op); }
      ${fadeOutPct}% { opacity: var(--leaf-op); }
      ${gustPct.toFixed(2)}%, 100% { transform: translateY(120vh) rotate(360deg); opacity: 0; }
    }
  `;
  return { css, html: `<div class="leaves" aria-hidden="true">${leafHTML}</div>` };
}


function renderLights(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const bulbCount = getParticleCount(cfg.count_preset || "medium", "lights");
  const colors = ["#ff3333", "#33cc33", "#3399ff", "#ffff33", "#ff9933", "#cc33cc"];
  
  let bulbsHtml = "";
  for (let i = 0; i < bulbCount; i++) {
    const col = colors[i % colors.length];
    bulbsHtml += `<div class="bulb" style="background:${col}; animation-delay:${(i * 0.2).toFixed(1)}s;"></div>\n`;
  }

  const html = `<div class="lights-string" style="opacity:${opacity};" aria-hidden="true">${bulbsHtml}</div>`;
  const css = `
    .lights-string {
      position: fixed; top: 0; left: 50%; transform: translateX(-50%); width: 100vw; height: 25px;
      pointer-events: none; z-index: 9999; display: flex; justify-content: space-around; padding: 0 10px; box-sizing: border-box;
    }
    .bulb {
      width: 10px; height: 14px; border-radius: 50%;
      box-shadow: 0 0 8px currentColor;
      animation: bulb-blink 1.2s ease-in-out infinite alternate;
      will-change: opacity, transform;
    }
    @keyframes bulb-blink { 0% { opacity: 0.3; transform: scale(0.85); } 100% { opacity: 1; transform: scale(1.1); } }
  `;
  return { css, html };
}

function renderShootingStars(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const count = getParticleCount(cfg.count_preset || "medium", "shooting_stars");
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);

  const stars = getCachedRandomSet("shooting_stars", count, () => ({
    top: (Math.random() * 50).toFixed(2),
    left: (Math.random() * 100).toFixed(2),
    dur: (Math.random() * 3 + 2).toFixed(2),
    offset: (Math.random() * 5).toFixed(2),
  }));

  // Verzögerung aus der absoluten Uhrzeit ableiten (negativer Wert), damit
  // die Sternschnuppen bei einem Neu-Rendern GENAU DA weiterlaufen, wo sie
  // gerade waren. Mit einer festen positiven Verzögerung würden sie sonst
  // jedes Mal von vorne anfangen - z. B. immer dann, wenn der Wunschstern
  // im selben Effekt seine Position wechselt und neu gezeichnet wird.
  const nowSec = Date.now() / 1000;
  const starsHtml = stars.map((s) => {
    const dur = parseFloat(s.dur);
    const phase = ((nowSec + parseFloat(s.offset)) % dur).toFixed(2);
    return `<div class="shooting-star" style="top:${s.top}vh; left:${s.left}vw; animation-duration:${s.dur}s; animation-delay:-${phase}s; color:${color};"></div>`;
  }).join("\n");

  // ⚡ Sparsam: die Deckkraft steckt direkt in jeder Schnuppe und NICHT
  // auf dem bildschirmgroßen Behälter. Sonst muss die Grafik bei jedem
  // Bild den ganzen Bildschirm einmal extra zusammenrechnen (teuer auf dem
  // Fire TV). Die Schnuppen überlappen sich nicht - sieht also gleich aus.
  const kf = kfName("shooting-star-anim", Math.round(opacity * 100));
  const html = `<div class="shooting-stars-container" aria-hidden="true">${starsHtml}</div>`;
  const css = `
    ${overlayBaseCss("shooting-stars-container")}
    .shooting-star {
      position: absolute; width: 100px; height: 2px;
      background: linear-gradient(90deg, currentColor, transparent);
      transform: rotate(-45deg); opacity: 0;
      animation: ${kf} linear infinite;
      will-change: transform, opacity;
    }
    @keyframes ${kf} {
      0% { transform: translateX(0) translateY(0) rotate(-45deg); opacity: ${opacity}; }
      100% { transform: translateX(-300px) translateY(300px) rotate(-45deg); opacity: 0; }
    }
  `;
  return { css, html };
}

function renderLightning(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const speedFactor = getParticleCount(cfg.count_preset || "medium", "lightning");
  const dur = (6 / speedFactor).toFixed(1);

  const html = `<div class="lightning-flash" style="opacity:${opacity}; animation-duration:${dur}s;" aria-hidden="true"></div>`;
  const css = `
    .lightning-flash {
      position: fixed; top: 0; left: 50%; transform: translateX(-50%); width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; background: rgba(255, 255, 255, 0.85);
      opacity: 0; animation: flash-anim ease-in-out infinite;
      will-change: opacity;
    }
    @keyframes flash-anim {
      0%, 90%, 100% { opacity: 0; }
      92% { opacity: 0.9; }
      93% { opacity: 0.1; }
      94% { opacity: 0.8; }
      96% { opacity: 0; }
    }
  `;
  return { css, html };
}

function renderFog(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const count = getParticleCount(cfg.count_preset || "medium", "fog");
  const isHigh = (cfg.opacity_preset || "medium") === "high";

  const banks = getCachedRandomSet("fog", count, () => ({
    top: (Math.random() * 80).toFixed(2),
    width: Math.floor(Math.random() * 40) + 60,
    height: Math.floor(Math.random() * 15) + 12,
    dur: (Math.random() * 20 + 25).toFixed(2),
    delay: (Math.random() * -20).toFixed(2),
    baseOp: (Math.random() * 0.3 + 0.3).toFixed(2),
    reverse: Math.random() > 0.5,
  }));

  const fogHTML = banks.map((b) => {
    const bankOp = isHigh ? Math.max(b.baseOp, 0.7) : (b.baseOp * opacity);
    const dir = b.reverse ? "fog-drift-reverse" : "fog-drift";
    return `<div class="fog-bank" style="top:${b.top}vh; width:${b.width}vw; height:${b.height}vh; animation-duration:${b.dur}s; animation-delay:${b.delay}s; animation-name:${dir}; opacity:${bankOp.toFixed(2)};"><div class="fog-puff" style="background:radial-gradient(ellipse at center, ${color} 0%, transparent 70%);"></div></div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("fog-container")}
    /* ⚡ Unschärfe innen = nur einmal malen, danach nur verschieben (wie Wolken) */
    .fog-bank {
      position: absolute; left: -20vw; will-change: transform;
    }
    .fog-puff { position: absolute; inset: 0; border-radius: 50%; filter: blur(10px); }
    @keyframes fog-drift {
      0%   { transform: translateX(0); }
      100% { transform: translateX(140vw); }
    }
    @keyframes fog-drift-reverse {
      0%   { transform: translateX(140vw); }
      100% { transform: translateX(0); }
    }
  `;
  return { css, html: `<div class="fog-container" aria-hidden="true">${fogHTML}</div>` };
}

function renderHail(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const count = getParticleCount(cfg.count_preset || "medium", "hail");
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const stones = spreadSample(DROPS, count);
  // 🌬️ Wind: Hagel ist schwer, er weht nur ein bisschen schräg
  const wx = wxFor(cfg, hass);
  const drift = wx.wind.lvl > 0 ? WIND_DRIFT_VH[wx.wind.lvl] * wx.wind.dir * 0.6 : -2.3;
  const kf = kfName("hailfall", drift);

  const hailHTML = stones.map((d) => {
    const op = isHigh
      ? Math.min(1, Math.max(d.op, 0.85)).toFixed(2)
      : (d.op * opacity).toFixed(2);
    const size = Math.max(3, Math.round(d.size / 3));
    const dur = (parseFloat(d.dur) * 0.55).toFixed(2);
    return `<div class="hailstone" style="left:${d.l}vw; width:${size}px; height:${size}px; animation-duration:${dur}s; animation-delay:${d.d}s; opacity:${op}; background:${color};"></div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("hail")}
    .hail .hailstone {
      position: absolute; top: -10%; border-radius: 50%;
      box-shadow: 0 0 2px rgba(0,0,0,0.3);
      animation: ${kf} linear infinite;
      will-change: transform;
    }
    @keyframes ${kf} {
      0% { transform: translate(0, 0); }
      100% { transform: translate(${drift.toFixed(1)}vh, 120vh); }
    }
  `;
  return { css, html: `<div class="hail" aria-hidden="true">${hailHTML}</div>` };
}

function renderStorm(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const count = getParticleCount(cfg.count_preset || "medium", "storm");
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const gusts = spreadSample(DROPS, count);

  const gustHTML = gusts.map((d) => {
    const op = isHigh
      ? Math.min(1, Math.max(d.op, 0.85)).toFixed(2)
      : (d.op * opacity).toFixed(2);
    const dur = (parseFloat(d.dur) * 0.6).toFixed(2);
    const len = Math.max(20, d.size * 2);
    return `<div class="storm-streak" style="top:${d.l}vh; width:${len}px; animation-duration:${dur}s; animation-delay:${d.d}s; opacity:${op}; background:linear-gradient(90deg, transparent, ${color});"></div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("storm-container")}
    .storm-streak {
      position: absolute; left: -20vw; height: 2px;
      animation: storm-gust linear infinite;
      will-change: transform;
    }
    @keyframes storm-gust {
      0%   { transform: translateX(0) translateY(0); }
      100% { transform: translateX(140vw) translateY(6vh); }
    }
  `;
  return { css, html: `<div class="storm-container" aria-hidden="true">${gustHTML}</div>` };
}

// 🎅 Weihnachtsmann: klassischer Schlitten mit VIER Rentieren, alle in
// einer Reihe hintereinander am roten Zuggeschirr. Vorne links läuft Rudi mit roter,
// leise glühender Nase. Der Schlitten fliegt nicht stur geradeaus, sondern
// in einer sanften Welle, die Rentiere „galoppieren“ (wippen versetzt),
// und ab und zu fällt ein Päckchen vom Stapel.
// Größe: ganzer Zug ~290 × 52 px - der Weihnachtsmann ist damit etwa so groß wie die Hexe.
//
// Fire-TV-schonend: Die große Bewegung ist EINE transform-Animation auf
// dem Kasten (aus der Uhrzeit, wie bisher). Dazu kommen nur kleine
// Wipp-Animationen (4 Rentiere, Nase) - kein Filter, kein
// Schatten, keine Zufallszahlen pro Bild.
//
// 🎲 Jeder Durchflug ist anders: eigene Höhe im oberen Drittel und
// abwechselnd von rechts nach links / von links nach rechts (Wunsch aus
// GitHub-Diskussion #7). Gewechselt wird nur am Ende eines Durchlaufs
// (animationiteration), dann ist der Schlitten unsichtbar draußen.
// Kostet nichts extra: nur "top" und ein Spiegel-Schalter am Kasten.
function santaFlight(n) {
  // Pseudo-Zufall aus der Durchflug-Nummer (gleiche Nummer = gleiche Bahn)
  const r = Math.abs(Math.sin(n * 12.9898 + 4.1414) * 43758.5453) % 1;
  return { top: +(4 + r * 22).toFixed(1), ltr: n % 2 === 1 };
}

function renderSanta(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  const interval = { low: 340, medium: 210, high: 100 }[cfg.count_preset || "medium"] || 210;
  const flightPct = Math.min(30, (PERIODIC_FLIGHT_SEC.santa / interval) * 100);
  const nowSec = Date.now() / 1000;
  const delaySec = periodicDelaySec(interval, "santa");

  // Gelegentlich (etwa jeder 3. Durchflug) verliert der Schlitten ein
  // Päckchen vom Stapel - deterministisch nach Durchflug-Nummer, damit
  // ein Neu-Rendern mitten im Flug es nicht plötzlich verschwinden lässt.
  const flightNumber = Number.isFinite(cfg._santaFlight) ? cfg._santaFlight : Math.floor(nowSec / interval);
  const flight0 = santaFlight(flightNumber);
  const dropsGift = flightNumber % 3 === 0;
  const giftStartPct = (flightPct * 0.35).toFixed(2);
  const giftEndPct = (flightPct * 0.85).toFixed(2);

  // Flugbahn als sanfte Welle: [Anteil der Strecke, Höhe in px, Neigung]
  const WAVE = [[0, 0, 0], [0.2, -12, 2], [0.45, 3, -2], [0.7, -14, 2], [1, -6, 0]];
  const path = WAVE.map(([p, y, r]) =>
    `${(flightPct * p).toFixed(2)}% { transform: translateX(calc((-100vw - 340px) * ${p})) translateY(${y}px) rotate(${r}deg); }`
  ).join("\n      ");

  const css = `
    .santa-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; overflow: hidden;
    }
    /* Von links nach rechts = ganzes Bild spiegeln (Schlitten schaut dann nach rechts) */
    .santa-container.santa-ltr { transform: scaleX(-1); }
    .santa-sleigh-box {
      position: absolute; top: 8vh; right: -310px; width: 292px; height: 52px;
      animation: santa-fly ${interval}s linear infinite; animation-delay: ${delaySec}s; will-change: transform;
    }
    .santa-sleigh-box svg { width: 100%; height: 100%; overflow: visible; }
    @keyframes santa-fly {
      ${path}
      100% { transform: translateX(calc(-100vw - 660px)) translateY(-12px) rotate(0deg); }
    }
    /* Galopp: jedes Rentier wippt, versetzt - sieht aus wie Laufen in der Luft */
    .santa-gallop { animation: santa-gallop .6s ease-in-out infinite; }
    @keyframes santa-gallop { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
    .santa-nose-glow { animation: santa-glow 1.4s ease-in-out infinite; }
    @keyframes santa-glow { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
    ${dropsGift ? `
    .santa-gift {
      animation: santa-gift-fall ${interval}s linear infinite; animation-delay: ${delaySec}s;
      transform-box: fill-box; transform-origin: center;
    }
    @keyframes santa-gift-fall {
      0%, ${giftStartPct}% { opacity: 0; transform: translateY(0) rotate(0deg); }
      ${(parseFloat(giftStartPct) + 2).toFixed(2)}% { opacity: 1; transform: translateY(0) rotate(0deg); }
      ${giftEndPct}% { opacity: 0; transform: translateY(60px) rotate(160deg); }
      100% { opacity: 0; transform: translateY(60px) rotate(160deg); }
    }
    ` : ""}
  `;

  // Ein Rentier (schaut nach links), im Sprung: Vorderbeine nach vorn,
  // Hinterbeine nach hinten gestreckt.
  const deer = `
    <g id="aoc-santa-deer">
      <path d="M25,30 L15,37 L9,35 M29,31 L20,40 L13,41 M45,30 L55,36 L62,33 M42,31 L50,40 L57,42"
            fill="none" stroke="var(--deer2,#5a3a1a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="53" cy="20" rx="4" ry="2.5" fill="#f5ecd9" transform="rotate(-25 53 20)"/>
      <ellipse cx="36" cy="25" rx="18" ry="9" fill="var(--deer,#8b5a2b)"/>
      <ellipse cx="35" cy="29.5" rx="12" ry="3.5" fill="#c89a6a"/>
      <path d="M22,22 Q15,16 12,9" fill="none" stroke="var(--deer,#8b5a2b)" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="9" cy="7" rx="7.5" ry="5.5" fill="var(--deer,#8b5a2b)" transform="rotate(-15 9 7)"/>
      <ellipse cx="2.5" cy="9.5" rx="4.2" ry="3.2" fill="#c89a6a"/>
      <circle cx="-1" cy="9" r="1.8" fill="#2b1a0e"/>
      <circle cx="7" cy="5" r="1.1" fill="#1a1a1a"/>
      <ellipse cx="15" cy="4" rx="3.5" ry="1.8" fill="var(--deer2,#5a3a1a)" transform="rotate(-30 15 4)"/>
      <path d="M10,2 L7,-8 L3,-12 M7,-8 L9,-13 M8.5,-4 L4,-6 M13,2 L15,-8 L13,-13 M15,-8 L19,-12 M14,-4 L18,-5"
            fill="none" stroke="#e3cfa8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M17,17 Q21,24 25,18 M30,16.5 Q31.5,25 30,33.5" fill="none" stroke="#b91c1c" stroke-width="3" stroke-linecap="round"/>
      <circle cx="20.5" cy="22" r="1.9" fill="#f5c542"/><circle cx="24" cy="21" r="1.6" fill="#f5c542"/>
    </g>`;

  // Vier Rentiere in einer Reihe; jedes wippt etwas versetzt (Galopp-Welle)
  const DEER_X = [0, 64, 128, 192];
  const deerHtml = DEER_X.map((x, i) =>
    `<g transform="translate(${x},0)"><g class="santa-gallop" style="animation-delay:${(-0.15 * i).toFixed(2)}s"><use href="#aoc-santa-deer"/></g></g>`
  ).join("");

  const html = `
    <div class="santa-container${flight0.ltr ? " santa-ltr" : ""}" style="opacity:${finalOpacity};" aria-hidden="true" data-flight="${flightNumber}">
      <div class="santa-sleigh-box" style="top:${flight0.top}vh">
        <svg viewBox="-16 -28 506 90" preserveAspectRatio="xMidYMid meet">
          <defs>
            ${deer}
            <radialGradient id="aoc-santa-glow"><stop offset="0" stop-color="#ff3030" stop-opacity="1"/><stop offset=".35" stop-color="#ff3030" stop-opacity=".55"/><stop offset="1" stop-color="#ff4d4d" stop-opacity="0"/></radialGradient>
          </defs>
          <!-- Rentiere 1,3-fach vergrößert, damit sie zum Schlitten passen -->
          <g transform="translate(0,-6) scale(1.3)">
          <!-- Rotes Zuggeschirr: von Rudi durch alle Rentiere bis zum Schlitten -->
          <path d="M30,25 Q62,30 94,25 Q126,30 158,25 Q190,30 222,25 Q248,30 272,35" fill="none" stroke="#c62828" stroke-width="1.6"/>
          ${deerHtml}
          <!-- Rudi (vorderstes Rentier): große rote Nase, die kräftig leuchtet -->
          <circle class="santa-nose-glow" cx="-1" cy="9" r="13" fill="url(#aoc-santa-glow)"/>
          <circle cx="-1" cy="9" r="3.6" fill="#ff1a1a"/><circle cx="-2" cy="7.9" r="1.1" fill="#ffd0d0"/>
          </g>
          <!-- Zügel von Santas Hand bis zu Rudi -->
          <path d="M386,17 Q210,-4 18,10" fill="none" stroke="#7a1d1d" stroke-width="1" opacity=".85"/>
          <!-- Ab hier: Schlitten-Teil, um 180 nach rechts geschoben (hinter den Rentieren) -->
          <g transform="translate(180,0)">
          <!-- Geschenke-Stapel hinten (statt Sack): bunte Päckchen mit Schleifen -->
          <rect x="248" y="12" width="15" height="18" rx="1" fill="#2e8b57"/><path d="M255.5,12 V30" stroke="#f5c542" stroke-width="2"/>
          <rect x="262" y="4" width="14" height="26" rx="1" fill="#1e5bb8"/><path d="M262,14 H276" stroke="#ffffff" stroke-width="2"/>
          <rect x="275" y="9" width="15" height="21" rx="1" fill="#f5c542"/><path d="M282.5,9 V30" stroke="#c62828" stroke-width="2"/>
          <rect x="253" y="-3" width="12" height="13" rx="1" fill="#e75480" transform="rotate(-10 259 3)"/><path d="M259,-3 V10" stroke="#ffffff" stroke-width="1.6" transform="rotate(-10 259 3)"/>
          <rect x="268" y="-9" width="13" height="14" rx="1" fill="#c62828" transform="rotate(8 274 -2)"/><path d="M268,-2 H281" stroke="#f5c542" stroke-width="1.6" transform="rotate(8 274 -2)"/>
          <path d="M270,-10 Q274,-16 275,-10 Q278,-16 280,-9" fill="none" stroke="#f5c542" stroke-width="1.6"/>
          <path d="M276,9 Q280,4 282,9 Q285,4 288,9" fill="none" stroke="#c62828" stroke-width="1.6"/>
          <!-- Weihnachtsmann: roter Mantel mit Fellbesatz, Rauschebart, Mütze weht nach hinten -->
          <path d="M222,20 Q212,22 206,17" fill="none" stroke="#c41e3a" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="211" cy="19.5" r="3.4" fill="#ffffff"/>
          <circle cx="205" cy="16.5" r="3" fill="#1a1a1a"/>
          <ellipse cx="234" cy="22" rx="15" ry="14" fill="#c41e3a"/>
          <path d="M234,9 L234,30" stroke="#ffffff" stroke-width="3"/>
          <circle cx="235" cy="0" r="8" fill="#f4c2a1"/>
          <circle cx="229.5" cy="1.5" r="1.8" fill="#f2a08a"/>
          <circle cx="232" cy="-2" r="1" fill="#1a1a1a"/>
          <path d="M226,2 Q226,20 235,24 Q245,20 244,2 Q240,8 235,7 Q230,8 226,2 Z" fill="#ffffff"/>
          <path d="M228,4 Q231,1 235,4 Q239,1 242,4" fill="none" stroke="#e8e8e8" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M227,-5 Q231,-20 248,-17 Q253,-15 249,-10 L242,-6 Z" fill="#c41e3a"/>
          <ellipse cx="235" cy="-5" rx="9" ry="3" fill="#ffffff"/>
          <circle cx="251" cy="-12" r="3.2" fill="#ffffff"/>
          <!-- Schlitten: runde rote Wanne mit hohem Rücken, Schnörkel vorne, goldene Kufen -->
          <path d="M172,30 Q166,31 167,38 Q170,50 188,51 L274,51 Q294,50 298,32 Q301,13 290,6 Q281,2 279,12 L277,30 Z"
                fill="#c62828" stroke="#d4af37" stroke-width="2" stroke-linejoin="round"/>
          <path d="M172,30 Q163,25 168,19 Q174,15 177,21 Q178,25 174,26" fill="none" stroke="#d4af37" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M172,30 L277,30" stroke="#d4af37" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M290,10 Q295,14 292,20" fill="none" stroke="#f0d278" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M196,40 Q214,34 232,40 Q250,46 268,40" fill="none" stroke="#d4af37" stroke-width="1.6"/>
          <path d="M194,51 L192,58 M284,50 L286,58" stroke="#d4af37" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M306,52 Q308,58 298,58 L178,58 Q158,58 155,48 Q153,40 161,40 Q167,41 165,47"
                fill="none" stroke="#d4af37" stroke-width="3" stroke-linecap="round"/>
          ${dropsGift ? `
          <g class="santa-gift">
            <rect x="268" y="22" width="13" height="11" fill="#e63946" stroke="#1a1a1a" stroke-width="1"/>
            <path d="M268,26 L281,26 M274.5,22 L274.5,33" stroke="#ffffff" stroke-width="1.5"/>
            <path d="M271,22 Q274.5,17 278,22" fill="none" stroke="#ffffff" stroke-width="1.5"/>
          </g>
          ` : ""}
          </g>
        </svg>
      </div>
    </div>
  `;
  // Nach jedem Durchlauf neue Höhe + Richtung
  const mount = (div) => {
    const wrap = div.querySelector(".santa-container");
    const box = div.querySelector(".santa-sleigh-box");
    if (!wrap || !box) return;
    let n = flightNumber;
    box.addEventListener("animationiteration", (e) => {
      if (e.target !== box) return;
      n += 1;
      const f = santaFlight(n);
      box.style.top = f.top + "vh";
      wrap.classList.toggle("santa-ltr", f.ltr);
      wrap.dataset.flight = String(n);
    });
  };
  return { css, html, mount };
}

function buildCornerWebSvg(spokeCount, ringCount) {
  const cx = 100, cy = 0, radius = 100;
  const angles = [];
  for (let i = 0; i < spokeCount; i++) {
    angles.push(90 + (i * (90 / (spokeCount - 1))));
  }
  const toPoint = (angleDeg, r) => {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: (cx + r * Math.cos(rad)).toFixed(1), y: (cy + r * Math.sin(rad)).toFixed(1) };
  };

  let spokesD = "";
  angles.forEach((a) => {
    const p = toPoint(a, radius);
    spokesD += `M ${cx} ${cy} L ${p.x} ${p.y} `;
  });

  let ringsSvg = "";
  for (let ring = 1; ring <= ringCount; ring++) {
    const frac = ring / (ringCount + 1);
    const pts = angles.map((a) => toPoint(a, radius * frac));
    let d = `M ${pts[0].x} ${pts[0].y} `;
    for (let i = 1; i < pts.length; i++) d += `L ${pts[i].x} ${pts[i].y} `;
    ringsSvg += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="0.6" opacity="${(0.35 + ring * 0.1).toFixed(2)}"/>`;
  }
  return `<path d="${spokesD}" fill="none" stroke="currentColor" stroke-width="0.7" opacity="0.7"/>${ringsSvg}`;
}

function renderSpider(cfg, hass, hostEl) {
  const webColor = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  const webSvg = buildCornerWebSvg(6, 4);

  const css = `
    .spider-web-container {
      position: fixed; top: 0; right: 0; width: 300px; height: 300px;
      pointer-events: none; z-index: 9999; overflow: visible; color: ${webColor};
    }
    .corner-web {
      position: absolute; top: 0; right: 0; width: 180px; height: 180px; filter: drop-shadow(0 0 2px rgba(0,0,0,0.2));
    }
    .hanging-spider-box {
      position: absolute; top: 40px; right: 50px; width: 26px; height: 26px;
      animation: spider-drop 14s ease-in-out infinite; will-change: transform;
    }
    .spider-web-thread {
      position: absolute; top: -300px; left: 50%; width: 1px; height: 300px;
      background: ${webColor}; transform: translateX(-50%);
    }
    @keyframes spider-drop {
      0%, 100% { transform: translateY(0); }
      26% { transform: translateY(150px); }
      28% { transform: translateY(200px); }
      31% { transform: translateY(158px); }
      34%, 65% { transform: translateY(180px); }
      45%, 55% { transform: translateY(170px); }
    }
    .spider-body-wrapper {
      width: 100%; height: 100%;
      animation: spider-wobble 14s ease-in-out infinite;
    }
    @keyframes spider-wobble {
      0%, 26%, 34%, 100% { transform: rotate(0deg); }
      28% { transform: rotate(9deg); }
      31% { transform: rotate(-6deg); }
    }
    .spider-eye {
      animation: spider-eye-blink 1.4s ease-in-out infinite;
    }
    @keyframes spider-eye-blink {
      0%, 40% { opacity: 1; filter: drop-shadow(0 0 3px #ff2222); }
      50% { opacity: 0.25; filter: drop-shadow(0 0 1px #ff2222); }
      60%, 100% { opacity: 1; filter: drop-shadow(0 0 3px #ff2222); }
    }
  `;

  const html = `
    <div class="spider-web-container" style="opacity:${finalOpacity};" aria-hidden="true">
      <svg class="corner-web" viewBox="0 0 100 100">${webSvg}</svg>
      <div class="hanging-spider-box">
        <div class="spider-web-thread"></div>
        <div class="spider-body-wrapper">
          <svg viewBox="0 0 100 100" style="width:100%; height:100%;">
            <defs>
              <g id="spider-legs-right">
                <path d="M58,42 Q75,32 88,18" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>
                <path d="M58,50 Q80,47 94,42" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>
                <path d="M58,58 Q80,62 92,74" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>
                <path d="M56,65 Q70,78 76,92" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>
              </g>
            </defs>
            <use href="#spider-legs-right"/>
            <use href="#spider-legs-right" transform="translate(100,0) scale(-1,1)"/>
            <circle cx="50" cy="40" r="10" fill="#111"/>
            <ellipse cx="50" cy="62" rx="15" ry="19" fill="#111"/>
            <circle class="spider-eye" cx="45" cy="35" r="2.5" fill="#ff0000"/>
            <circle class="spider-eye" cx="55" cy="35" r="2.5" fill="#ff0000"/>
          </svg>
        </div>
      </div>
    </div>
  `;
  return { css, html };
}





// 🗑️ Müllabfuhr: Wann fährt der Müll-Waggon mit und welche Tonne?
// Geht mit einem Kalender (z. B. Abfall-Kalender: Name des nächsten
// Termins + Startzeit), mit einem an/aus-Schalter oder einem Sensor, der
// die Tage bis zur Abholung zählt (1 = morgen, 0 = heute).
// Aktiv = ab 12 Uhr am Tag vorher bis 12 Uhr am Abholtag.
// Reihenfolge zählt: alles Gelbe (auch „Gelber Sack“, Marco 13.12.) = Tonne
// mit gelbem Deckel, „Grüne Tonne“ = Tonne mit grünem Deckel (wie auf Marcos
// Abfallkalender), Glas = ganz grüne Tonne.
const GARBAGE_KINDS = [
  ["yellowbin", /gelb|wertstoff|verpackung|plastik|leichtverp/i],
  ["green", /grün|gruen/i],
  ["paper", /papier|pappe|blau/i],
  ["bio", /bio|kompost|braun/i],
  ["glass", /glas/i],
];
function garbageKindOf(text) {
  const row = GARBAGE_KINDS.find(([, re]) => re.test(String(text || "")));
  return row ? row[0] : "rest";
}
// 🗑️ Alle Termine des Abfall-Kalenders holen - genau wie Trash-Card und
// Atomic-Kalender (HA-Kalender-Abfrage). Die Kalender-Entität selbst kennt
// nämlich nur den NÄCHSTEN Termin; sind zwei Abholungen am selben Tag,
// fehlte sonst eine. Höchstens einmal pro Stunde fragen (Fire TV schonen).
const GARBAGE_CACHE = {};
const GARBAGE_REFRESH_MS = 60 * 60 * 1000;
function garbageFetch(hass, eid, now) {
  if (!hass?.callApi) return;
  const c = GARBAGE_CACHE[eid] || (GARBAGE_CACHE[eid] = { ts: 0, events: null, busy: false });
  if (c.busy || Date.now() - c.ts < GARBAGE_REFRESH_MS) return;
  c.busy = true;
  const from = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const to = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3);
  hass.callApi("GET", `calendars/${eid}?start=${encodeURIComponent(from.toISOString())}&end=${encodeURIComponent(to.toISOString())}`)
    .then((list) => {
      c.events = (Array.isArray(list) ? list : []).map((e) => {
        const d = e?.start?.date;
        // Ganztägig ("2026-11-25") als lokale Mitternacht lesen, nicht als UTC
        const start = d ? new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) : new Date(e?.start?.dateTime || NaN);
        return { name: String(e?.summary || ""), start };
      }).filter((e) => !isNaN(e.start));
    })
    .catch(() => { /* Abfrage klappt nicht: dann wie bisher nur der nächste Termin */ })
    .finally(() => { c.ts = Date.now(); c.busy = false; });
}
// Liste der Müllarten, die gerade mitfahren (je Art ein Waggon, doppelte
// Arten nur einmal). Leere Liste = kein Müll-Waggon.
function garbageList(cfg, hass, now = new Date()) {
  const st = cfg?.garbage_entity ? hass?.states?.[cfg.garbage_entity] : null;
  if (!st || ["unknown", "unavailable"].includes(String(st.state).toLowerCase())) return [];
  const name = st.attributes?.message || st.attributes?.friendly_name || "";
  const noon = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0);
  const one = (n) => [{ kind: garbageKindOf(n), name: n }];
  if (cfg.garbage_entity.startsWith("calendar.")) {
    // Aktiv = ab 12 Uhr am Vortag bis 12 Uhr am Abholtag
    const active = (start) => {
      const dayBefore = new Date(start.getFullYear(), start.getMonth(), start.getDate() - 1);
      return now >= noon(dayBefore) && now < noon(start);
    };
    const found = [];
    const raw = st.attributes?.start_time;
    if (raw) {
      const start = new Date(String(raw).replace(" ", "T"));
      if (!isNaN(start) && active(start)) found.push({ kind: garbageKindOf(name), name });
    }
    garbageFetch(hass, cfg.garbage_entity, now);
    for (const e of GARBAGE_CACHE[cfg.garbage_entity]?.events || []) {
      if (active(e.start)) found.push({ kind: garbageKindOf(e.name), name: e.name });
    }
    return found.filter((g, i) => found.findIndex((x) => x.kind === g.kind) === i);
  }
  const n = numOf(st.state);
  if (n !== null) {
    if ((n === 1 && now >= noon(now)) || (n === 0 && now < noon(now))) return one(name);
    return [];
  }
  return st.state === "on" ? one(name) : [];
}
// Ladung: zwei Tonnen in der passenden Farbe
function garbageCargo(kind) {
  // 🗑️ Rolltonne wie auf Marcos Abfallkalender (13.12.): oben etwas breiter,
  // Deckel mit Griff-Lasche vorne und Griffstange hinten, zwei Rillen
  // vorne, hinten rechts ein Rad. Schwarzer Korpus, nur der Deckel hat die
  // Farbe der Müllart (Bio = brauner Deckel, Marco 13.12.; Glas = ganz grün).
  // Farben: [Korpus, Korpus-Kante, Korpus-Glanz, Deckel, Deckel-Kante, Deckel-Glanz]
  // Schwarze Teile haben Kante #111 -> bekommen vom Zug den hellen Rand.
  const black = ["#2f333b", "#111", "#5d636d"];
  const col = {
    yellow: [...black, "#f2c300", "#7d6400", "#ffe36a"],
    rest: [...black, "#3b404c", "#111", "#6a707b"],
    yellowbin: [...black, "#f2c300", "#7d6400", "#ffe36a"],
    green: [...black, "#3fa535", "#1d5a18", "#86d877"],
    paper: [...black, "#2f6fd0", "#173f80", "#79a6ea"],
    bio: [...black, "#8c5631", "#3f2412", "#bb875e"],
    glass: ["#2f8f45", "#164f25", "#62c27a", "#37a24f", "#164f25", "#86d89a"],
  }[kind] || [...black, "#3b404c", "#111", "#6a707b"];
  const bin = (x) => `<g>
    <path d="M${x + 1},10.5 L${x + 21},10.5 L${x + 19.6},26.5 L${x + 16.2},31.5 L${x + 4},31.5 Q${x + 2.9},31.5 ${x + 2.8},30.3 Z" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.2"/>
    <path d="M${x + 3},12 L${x + 5.2},12 L${x + 5.6},29.5 L${x + 4.4},29.5 Z" fill="${col[2]}" opacity=".5"/>
    <path d="M${x + 8.5},13.5 L${x + 8.7},29 M${x + 13.5},13.5 L${x + 13.3},29" stroke="${col[1]}" stroke-width="1" opacity=".55"/>
    <rect x="${x + 0.4}" y="8.6" width="21.2" height="2.6" rx=".8" fill="${col[0]}" stroke="${col[1]}" stroke-width="1"/>
    <circle cx="${x + 18.2}" cy="28.2" r="3.8" fill="#22252c"/>
    <circle cx="${x + 18.2}" cy="28.2" r="1.3" fill="#8a919c"/>
    <rect x="${x + 2.2}" y="1.2" width="17.6" height="3.2" rx=".9" fill="${col[3]}" stroke="${col[4]}" stroke-width=".9"/>
    <path d="M${x - 0.8},9.2 L${x + 22.8},9.2 L${x + 22},5.2 Q${x + 21.6},4 ${x + 20.4},4 L${x + 1.6},4 Q${x + 0.4},4 ${x},5.2 Z" fill="${col[3]}" stroke="${col[4]}" stroke-width="1.1"/>
    <path d="M${x + 1.6},5.6 L${x + 20.4},5.6" stroke="${col[5]}" stroke-width=".9" opacity=".8"/>
    <rect x="${x + 8}" y="8.4" width="6" height="2.2" rx=".6" fill="${col[3]}" stroke="${col[4]}" stroke-width=".8"/>
  </g>`;
  return `${bin(17)}${bin(48)}`;
}

function renderTrain(cfg, hass, hostEl) {
  // Dampflok mit variabler Waggon-Anzahl: vier feste Alltags-/Fest-Waggons,
  // dazu optional ein Waggon pro zuhause befindlicher Person (aus
  // person_entities) und ein frei beschriftbarer Waggon. Die Lok selbst
  // sitzt in einer eigenen <g transform="translate">-Gruppe mit lokalen
  // Koordinaten, lässt sich also einfach an die tatsächliche Zug-Länge
  // anpassen.
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  const interval = { low: 340, medium: 210, high: 100 }[cfg.count_preset || "medium"] || 210;
  const nowSec = Date.now() / 1000;
  // 🗑️ Müll-Waggon: am Tag vor der Abholung (ab 12 Uhr) bis zum Abholtag
  // 12 Uhr fahren vor dem Schlusswagen Flachwagen mit der passenden Tonne mit (je Müllart einer).
  const garbage = garbageList(cfg, hass);
  // 🚄 Welcher Zug fährt? "mix" (Standard) = Dampflok und silberner
  // Schnellzug fahren abwechselnd - auch an Mülltagen (Marcos Wunsch),
  // die Müll-Wagen hängen dann eben nur an jeder zweiten Fahrt.
  // Trick für den Fire TV: Beide Züge stehen EINMAL im Bild und haben die
  // doppelte Runden-Zeit, der Schnellzug startet eine halbe Runde später.
  // So wechseln sie sich ganz ohne Neu-Zeichnen ab.
  const style = ["steam", "ice", "mix"].includes(cfg.train_style) ? cfg.train_style : "mix";
  const mode = style;
  const period = mode === "mix" ? interval * 2 : interval;
  const walkPct = Math.min(30, (30 / period) * 100).toFixed(2);
  const delaySec = periodicDelaySec(period, "train");
  const iceDelaySec = mode === "mix" ? periodicDelaySec(period, "train_ice") : delaySec;
  // 🚄 Der Schnellzug ist doppelt so schnell wie die Dampflok (15 statt 30 s
  // quer durchs Bild - Marcos Wunsch).
  const ICE_FLIGHT = 15;
  const iceWalkPct = Math.min(15, (ICE_FLIGHT / period) * 100).toFixed(2);

  // 5. mögliche Ladung "Weihnachtsmann-Sack": ersetzt die Holzscheite im
  // letzten Waggon, aber NUR wenn der konfigurierte Sensor (z. B. ein
  // input_boolean für die Weihnachtszeit) eingeschaltet ist.
  const santaActive = cfg.santa_sensor && hass?.states?.[cfg.santa_sensor]?.state === "on";
  // Alternative Ladung "Abendessen": Geschirr und Essen statt der
  // normalen Ladung, wenn der konfigurierte Abendessen-Sensor an ist.
  // Weihnachten hat Vorrang, falls beide Sensoren zufällig gleichzeitig an wären.
  const dinnerActive = !santaActive && cfg.dinner_sensor && hass?.states?.[cfg.dinner_sensor]?.state === "on";
  // 🎃 Halloween-Ladung: am 31. Oktober automatisch oder per Halloween-
  // Schalter. Weihnachten und Abendessen haben Vorrang (das sind bewusst
  // eingeschaltete Schalter, Halloween kommt sonst ja auch vom Kalender).
  const halloweenActive = !santaActive && !dinnerActive && isHalloweenTime(cfg, hass);
  const cargo0 = santaActive ? "snowman" : dinnerActive ? "plates" : halloweenActive ? "hw_pumpkins" : "food";
  const cargo1 = santaActive ? "santa" : dinnerActive ? "roast" : halloweenActive ? "hw_cauldron" : "toys";
  const cargo2 = santaActive ? "presents" : dinnerActive ? "dessert" : halloweenActive ? "hw_coffin" : "mailbags";
  const cargo3 = santaActive ? "santa_sack" : dinnerActive ? "drinks" : halloweenActive ? "hw_candy" : "wood";

  // Gelegentliche Gags, deterministisch nach Durchfahrt-Nummer bestimmt
  // (kein Zufall bei jedem Rendern, damit ein Neu-Rendern mitten in der
  // Fahrt nicht plötzlich was verschwinden/auftauchen lässt).
  const flightNumber = Math.floor(nowSec / interval);
  const hasHeartSmoke = flightNumber % 6 === 0;
  const hootPct = (parseFloat(walkPct) * 0.62).toFixed(2);
  const hootEndPct = (parseFloat(walkPct) * 0.72).toFixed(2);
  // 📢 Marco 25.11: Mit Bahnübergang ruft die Lok zweimal „TUUT“, und zwar
  // 2 Sekunden bevor ihre Spitze die Schranke (Bildmitte) erreicht. Ohne
  // Bahnübergang bleibt es beim einen TUUT wie bisher. Nur Zeitangaben in
  // der vorhandenen Animation, nichts Neues zum Rechnen für den Fire TV.
  const hootAtCrossing = cfg.crossing !== "off";
  const hootKf = () => {
    const hidden = "opacity: 0; transform: scale(0.4) translateY(4px);";
    if (!hootAtCrossing) {
      return `0%, ${hootPct}% { ${hidden} }
      ${(parseFloat(hootPct) + 1.5).toFixed(2)}% { opacity: 1; transform: scale(1.08) translateY(0); }
      ${hootEndPct}% { opacity: 1; transform: scale(1) translateY(0); }
      ${(parseFloat(hootEndPct) + 2).toFixed(2)}%, 100% { ${hidden} }`;
    }
    const vwH = Math.max(320, window.innerWidth || 1280);
    const front = 30 * (vwH / 2 + 24) / (vwH + boxWidth + 40); // Sekunden ab Fahrtbeginn
    const p = (t) => Math.max(0.01, (t / period) * 100).toFixed(3);
    const pop = (t0) => `${p(t0)}% { ${hidden} }
      ${p(t0 + 0.15)}% { opacity: 1; transform: scale(1.08) translateY(0); }
      ${p(t0 + 0.6)}% { opacity: 1; transform: scale(1) translateY(0); }
      ${p(t0 + 0.75)}% { ${hidden} }`;
    return `0% { ${hidden} }
      ${pop(front - 2)}
      ${pop(front - 1)}
      100% { ${hidden} }`;
  };

  const smokeHtml = [0, 1, 2].map((i) => {
    if (i === 1 && hasHeartSmoke) {
      // Mittlerer Rauchpuff wird ganz selten zu einer Herzform statt eines
      // Kreises, bevor er sich beim Aufsteigen wie gewohnt wieder aufloest.
      return `
        <path class="train-smoke train-smoke-heart" d="M69,3 C67,0 62,0 62,4 C62,7 69,11 69,11 C69,11 76,7 76,4 C76,0 71,0 69,3 Z"
          fill="#e6e9ee" stroke="#b9bfc9" stroke-width="1"
          style="animation-duration:2.85s; animation-delay:0.55s;"/>
      `;
    }
    return `
    <circle class="train-smoke" cx="${76 - i * 11}" cy="${-1 - i * 3}" r="${5.5 + i * 1.4}" fill="#e6e9ee" stroke="#b9bfc9" stroke-width="1"
      style="animation-duration:${(2.6 + i * 0.25).toFixed(2)}s; animation-delay:${(i * 0.55).toFixed(2)}s;"/>
  `;
  }).join("");

  // Zusätzliche Waggons für Personen, die gerade zuhause sind - werden
  // hinten an die vier festen Waggons angehängt. Reihenfolge richtet sich
  // einfach danach, wie die Entities in der Konfiguration aufgeführt sind
  // (kein besonderer Sortier-Aufwand nötig, die Reihenfolge ist nicht wichtig).
  const personEntities = typeof cfg.person_entities === "string"
    ? cfg.person_entities.split(",").map((s) => s.trim()).filter(Boolean)
    : [];
  const personCargoList = personEntities
    .map((eid) => hass?.states?.[eid])
    .filter((st) => st && st.state === "home")
    .map((st) => {
      const picture = st.attributes?.entity_picture;
      const name = st.attributes?.friendly_name || st.entity_id || "?";
      const initial = name.trim().charAt(0).toUpperCase() || "?";
      // Kreis bewusst DEUTLICH größer als die übrige Ladung und wächst
      // dafür über den normalen Ladebereich nach oben hinaus (dort ist
      // reichlich Platz, siehe z. B. der Weihnachtsmann-Hut) - kein
      // Name mehr, der stattdessen Platz gekostet hätte.
      const cargoContent = picture
        ? `
          <circle cx="43" cy="-6" r="36" fill="#e8e0d0" stroke="#1a1a1a" stroke-width="1.8"/>
          <clipPath id="person-clip-${escapeHtml(st.entity_id)}"><circle cx="43" cy="-6" r="33.5"/></clipPath>
          <image x="9.5" y="-39.5" width="67" height="67" href="${escapeHtml(picture)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#person-clip-${escapeHtml(st.entity_id)})"/>
        `
        : `
          <circle cx="43" cy="-6" r="36" fill="#8a9bb0" stroke="#1a1a1a" stroke-width="1.8"/>
          <text x="43" y="5" font-size="38" text-anchor="middle" fill="#ffffff" font-weight="bold">${escapeHtml(initial)}</text>
        `;
      return { cargo: cargoContent, window: "" };
    });

  // Zusätzliche, frei beschriftbare Waggons (z. B. für Gäste, ein
  // Haustier oder was auch immer nicht über eine person-Entity abgebildet ist).
  // Zwei Quellen möglich: entweder ein Sensor (z. B. input_text), dessen
  // Inhalt komma-getrennte Namen enthält ("Anna, Ben") - dann gibt es
  // pro Name einen eigenen Waggon - oder ein fest eingetragener Text.
  // Der Sensor hat Vorrang, falls beides gesetzt ist.
  const customEntityRaw = cfg.custom_wagon_entity
    ? (hass?.states?.[cfg.custom_wagon_entity]?.state || "")
    : "";
  const customEntityUnavailable = ["unknown", "unavailable", "none", ""].includes(String(customEntityRaw).trim().toLowerCase());
  const customNames = (!customEntityUnavailable ? String(customEntityRaw) : (cfg.custom_wagon_text || ""))
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const makeCustomCargo = (text) => {
    const fontSize = text.length <= 4 ? 22 : text.length <= 7 ? 16 : text.length <= 10 ? 12 : 9;
    const safeText = escapeHtml(text.length > 14 ? text.slice(0, 13) + "…" : text);
    return {
      cargo: `
        <circle cx="43" cy="-6" r="36" fill="#f5f0e6" stroke="#1a1a1a" stroke-width="1.8"/>
        <text x="43" y="0" font-size="${fontSize}" text-anchor="middle" fill="#1a1a1a" font-weight="bold">${safeText}</text>
      `,
      window: "",
    };
  };
  const customCargoList = customNames.map(makeCustomCargo);

  // 🎄 Countdown-Waggon: Solange der Weihnachts-Schalter an ist, fährt mitten
  // zwischen der Weihnachts-Ladung ein Flachwagen mit kleinem Schild mit (nur die Zahl der
  // Tage bis Heiligabend, Lichterkette rundherum; nur in den 60 Tagen davor).
  // Am 24.12. steht ein goldener Stern drauf, ab dem 25.12. ist er weg. Festes Bild, keine
  // Animation (Fire TV). train_countdown: "off" schaltet ihn ab.
  // cfg._now = anderes Datum (Vorschau/Test).
  const today = cfg._now instanceof Date ? cfg._now : new Date();
  const xmasDays = dayDiff(new Date(today.getFullYear(), 11, 24), today);
  const countdownOn = santaActive && cfg.train_countdown !== "off" && xmasDays >= 0 && xmasDays <= 60;
  const countdownCargo = () => {
    // Grünes Schild, nur die Zahl (am 24.12. ein goldener Stern), rundherum
    // eine Lichterkette wie die Schlusslampen: jedes Birnchen ist rot, darüber
    // liegt ein blaues, das nur ein-/ausgeblendet wird (kein Farbwechsel =
    // kaum Last). Nachbarn blinken gegengleich.
    const [L, T, W, H] = [8.5, -12, 70, 42];
    const pts = [];
    // einmal rundherum im Uhrzeigersinn (22 Birnchen), damit Nachbarn
    // immer abwechselnd blinken
    for (let k = 0; k <= 7; k++) pts.push([L + k * W / 7, T]);
    for (let k = 1; k <= 3; k++) pts.push([L + W, T + k * H / 4]);
    for (let k = 7; k >= 0; k--) pts.push([L + k * W / 7, T + H]);
    for (let k = 3; k >= 1; k--) pts.push([L, T + k * H / 4]);
    const bulbs = pts.map(([x, y], i) => {
      const cx = x.toFixed(1), cy = y.toFixed(1);
      return `<circle cx="${cx}" cy="${cy}" r="2.8" fill="#ff2222" stroke="#1a1a1a" stroke-width=".8"/>`
        + `<circle class="${i % 2 ? "cd-b" : "cd-a"}" cx="${cx}" cy="${cy}" r="2.8" fill="#2f7bff" stroke="#1a1a1a" stroke-width=".8"/>`
        + `<circle cx="${(x - 0.8).toFixed(1)}" cy="${(y - 0.8).toFixed(1)}" r="1" fill="#ffffff" opacity=".6"/>`;
    }).join("");
    const inner = xmasDays === 0
      ? `<path transform="translate(43.5 ${T + H / 2}) scale(1.3) translate(-43.5 -12.5)" d="M43.5,-1 l4.4,9 9.9,1.4 -7.2,7 1.7,9.9 -8.8,-4.7 -8.8,4.7 1.7,-9.9 -7.2,-7 9.9,-1.4z" fill="#ffd93d" stroke="#b8860b" stroke-width="1.2"/>`
      : `<text x="43.5" y="${T + H / 2 + 11}" font-size="${xmasDays > 9 ? 31 : 33}" text-anchor="middle" fill="#ffffff" font-weight="bold">${xmasDays}</text>`;
    return {
      cargo: `
        <rect x="27" y="${T + H}" width="3" height="${32 - T - H}" fill="#5a3a1e"/><rect x="57" y="${T + H}" width="3" height="${32 - T - H}" fill="#5a3a1e"/>
        <rect x="${L}" y="${T}" width="${W}" height="${H}" rx="5" fill="#1f6b3a" stroke="#c8202f" stroke-width="2.4"/>
        <rect x="${L}" y="${T}" width="${W}" height="${H}" rx="5" fill="none" stroke="#2b2b2b" stroke-width=".8"/>
        ${inner}${bulbs}`,
      window: "",
    };
  };
  const countdownList = countdownOn ? [countdownCargo()] : [];

  // Gesamt-Waggon-Anzahl: vier feste + Personen + Freitext-Waggons. Nur
  // die ANZAHL wird hier gebraucht (für Positionen/Breite) - welche
  // konkrete Ladung in den ersten vier Waggons steckt, kommt erst weiter
  // unten dazu (CARGO-Objekt ist an dieser Stelle noch nicht definiert).
  // 🔦 Nachts (Sonne unter dem Horizont) fährt der Zug mit Licht: Lichtkegel
  // vor der Lok, warmer Schein ums Führerhaus, hellere Schlusslichter.
  // Alles feste Farbverläufe, die mitfahren - keine eigene Animation.
  const nightLights = hass?.states?.["sun.sun"]?.state === "below_horizon";
  const wagonCount = 4 + personCargoList.length + customCargoList.length + 1 + garbage.length + countdownList.length;
  const WAGON_GAP = 93;
  const WAGON_X = Array.from({ length: wagonCount }, (_, i) => 4 + i * WAGON_GAP);
  // Rechts an die Flachwagen schließen sich an: der EINE geschlossene
  // Personenwagen (orange), der Tender (Kohlewagen) und die blaue Lok.
  const COACH_X = 4 + wagonCount * WAGON_GAP;
  const TENDER_X = COACH_X + WAGON_GAP;
  const LOCO_X = TENDER_X + 60;

  // SVG-Breite und die außen sichtbare Box wachsen mit der tatsächlichen
  // Zug-Länge mit - beide im selben Verhältnis, damit jeder Waggon immer
  // gleich groß bleibt (der Zug wird bei mehr Waggons länger, nicht
  // gestaucht) und "preserveAspectRatio" nichts verzerrt oder abschneidet.
  const svgWidth = LOCO_X + 145;
  const svgTop = -60;
  const svgHeight = 66 - svgTop;
  const baseScale = 37 / 90;
  const scale = baseScale;
  const boxWidth = Math.round(svgWidth * scale);
  const boxHeight = Math.round(svgHeight * scale);

  const css = `
    .train-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; overflow: hidden;
    }
    .train-box {
      position: absolute; bottom: 1vh;
      animation: train-drive ${period}s linear infinite; animation-delay: ${delaySec}s; will-change: transform;
    }
    @keyframes train-drive {
      0% { transform: translateX(0); }
      ${walkPct}% { transform: translateX(calc(100vw + ${boxWidth + 40}px)); }
      100% { transform: translateX(calc(100vw + ${boxWidth + 40}px)); }
    }
    .train-wheel {
      /* Rotation entfernt (Ressourcen-Ersparnis) - Räder stehen jetzt fest */
    }
    .train-smoke {
      animation-name: train-smoke-rise; animation-timing-function: ease-out; animation-iteration-count: infinite;
      transform-box: fill-box; transform-origin: center;
    }
    @keyframes train-smoke-rise {
      0%   { transform: translate(0,0) scale(0.5); opacity: 0.9; }
      100% { transform: translate(-95px,-8px) scale(1.7); opacity: 0; }
    }
    .train-hoot {
      animation: train-hoot-pop ${period}s linear infinite;
      animation-delay: ${delaySec}s;
      transform-box: fill-box; transform-origin: center;
    }
    @keyframes train-hoot-pop {
      ${hootKf()}
    }
    /* ⚡ Sparsam: das grüne Licht liegt als eigener Kreis über dem roten
       und wird nur ein-/ausgeblendet. Früher wurde die Füllfarbe animiert -
       das hat den Browser gezwungen, JEDES Bild neu zu berechnen und zu
       malen (auch wenn der Zug gar nicht im Bild war). Sieht genauso aus. */
    .end-lamp-a, .end-lamp-b {
      animation: end-lamp-blink 1.4s steps(1) infinite;
    }
    .end-lamp-b {
      animation-delay: -0.7s;
    }
    /* 🎄 Lichterkette am Countdown-Waggon: wie die Schlusslampen - das blaue
       Birnchen über dem roten wird nur ein-/ausgeblendet, Nachbarn gegengleich */
    .cd-a, .cd-b { animation: end-lamp-blink 1.4s steps(1) infinite; }
    .cd-b { animation-delay: -0.7s; }
    @keyframes end-lamp-blink {
      0%, 49% { opacity: 0; }
      50%, 100% { opacity: 1; }
    }
  `;

  // Räder wie auf der Vorlage: schwarze Scheibe mit kleiner grauer Nabe.
  // Bewusst ohne Dreh-Animation (Ressourcen-Ersparnis, Fire TV).
  const wheel = (cx, cy, r) => `
    <g class="train-wheel">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#22252c"/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.32).toFixed(1)}" fill="#6b7280"/>
    </g>
  `;

  // Vier verschiedene Ladungen, die statt der einheitlichen Kohle oben auf
  // den Waggon kommen - jede innerhalb desselben Bereichs (x=2-81, y=8-32),
  // damit sie zum Waggon-Umriss passt.
  // Ladungs-Motive. Bewusst wenige, dafür GROSSE Einzelteile: der
  // Waggon ist nur 87 Einheiten breit, viele kleine Teile werden am
  // Bildschirm zu unkenntlichen Farbklecksen. Alle Motive stehen auf
  // dem Waggonboden (y=32) und wachsen nach oben in den freien Platz.
  const CARGO = {
    food: `
      <circle cx="18" cy="18" r="13" fill="#d81f26" stroke="#8a1015" stroke-width="1.8"/>
      <path d="M18,5 Q19,-1 24,-2" stroke="#4a7a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="43.5" cy="17" r="14" fill="#f5a623" stroke="#a86a10" stroke-width="1.8"/>
      <path d="M43.5,3 Q45,-3 50,-4" stroke="#4a7a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="69" cy="18" r="13" fill="#7cb342" stroke="#4a7a1f" stroke-width="1.8"/>
      <path d="M69,5 Q70,-1 75,-2" stroke="#4a7a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `,
    toys: `
      <rect x="6" y="6" width="24" height="26" fill="#4a90d9" stroke="#1a1a1a" stroke-width="2"/>
      <path d="M12,14 L24,14 M18,14 L18,26" stroke="#2a5f96" stroke-width="2.5"/>
      <rect x="32" y="-3" width="24" height="35" fill="#ffd93d" stroke="#1a1a1a" stroke-width="2"/>
      <circle cx="44" cy="9" r="6" fill="#e8952a"/>
      <rect x="58" y="10" width="24" height="22" fill="#e63946" stroke="#1a1a1a" stroke-width="2"/>
      <path d="M64,21 L76,21" stroke="#8a2020" stroke-width="2.5"/>
    `,
    presents: `
      <rect x="8" y="10" width="30" height="22" fill="#4a90d9" stroke="#1a1a1a" stroke-width="2"/>
      <path d="M23,10 L23,32 M8,21 L38,21" stroke="#ffd93d" stroke-width="3.5"/>
      <path d="M23,10 Q16,2 13,7 Q16,11 23,10 Q30,2 33,7 Q30,11 23,10 Z" fill="#ffd93d" stroke="#1a1a1a" stroke-width="1.3"/>
      <rect x="46" y="2" width="34" height="30" fill="#e63946" stroke="#1a1a1a" stroke-width="2"/>
      <path d="M63,2 L63,32 M46,17 L80,17" stroke="#7cb342" stroke-width="4"/>
      <path d="M63,2 Q55,-7 52,-1 Q55,3 63,2 Q71,-7 74,-1 Q71,3 63,2 Z" fill="#7cb342" stroke="#1a1a1a" stroke-width="1.3"/>
    `,
    wood: `
      <circle cx="18" cy="19" r="13" fill="#8a5a2f" stroke="#4a2f18" stroke-width="2"/>
      <circle cx="18" cy="19" r="5.5" fill="#c9a05a"/>
      <circle cx="43.5" cy="17" r="14" fill="#6b4423" stroke="#4a2f18" stroke-width="2"/>
      <circle cx="43.5" cy="17" r="6" fill="#a67c3d"/>
      <circle cx="69" cy="19" r="13" fill="#8a5a2f" stroke="#4a2f18" stroke-width="2"/>
      <circle cx="69" cy="19" r="5.5" fill="#c9a05a"/>
    `,
    santa_sack: `
      <path d="M14,32 Q6,7 43.5,1 Q81,7 73,32 Z" fill="#c0392b" stroke="#6b1810" stroke-width="2"/>
      <path d="M24,5 Q43.5,-7 63,5" stroke="#6b1810" stroke-width="2.2" fill="none"/>
      <rect x="26" y="-9" width="15" height="16" fill="#4a90d9" stroke="#1a1a1a" stroke-width="1.4"/>
      <path d="M33.5,-9 L33.5,7 M26,-1 L41,-1" stroke="#ffd93d" stroke-width="2"/>
      <circle cx="55" cy="-4" r="8" fill="#ffd93d" stroke="#1a1a1a" stroke-width="1.4"/>
    `,
    snowman: `
      <circle cx="43.5" cy="21" r="11" fill="#f5f5f5" stroke="#c9c2b4" stroke-width="1.6"/>
      <circle cx="43.5" cy="6" r="8.5" fill="#f5f5f5" stroke="#c9c2b4" stroke-width="1.6"/>
      <circle cx="43.5" cy="-6" r="6.5" fill="#f5f5f5" stroke="#c9c2b4" stroke-width="1.6"/>
      <path d="M35,3 L26,-4 M52,3 L61,-4" stroke="#6b4423" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="38" y="-20" width="11" height="9" fill="#1a1a1a"/>
      <rect x="33.5" y="-12" width="20" height="2.8" fill="#1a1a1a"/>
      <circle cx="41" cy="-7" r="1.1" fill="#1a1a1a"/>
      <circle cx="46" cy="-7" r="1.1" fill="#1a1a1a"/>
      <path d="M43.5,-5 L49.5,-3.5 L43.5,-2 Z" fill="#e8952a"/>
      <circle cx="43.5" cy="3" r="1.3" fill="#1a1a1a"/>
      <circle cx="43.5" cy="9" r="1.3" fill="#1a1a1a"/>
    `,
    santa: `
      <rect x="4" y="16" width="18" height="16" fill="#7cb342" stroke="#1a1a1a" stroke-width="1.6"/>
      <path d="M13,16 L13,32 M4,24 L22,24" stroke="#e63946" stroke-width="2.2"/>
      <circle cx="46" cy="20" r="12" fill="#c0392b" stroke="#6b1810" stroke-width="1.6"/>
      <rect x="36" y="24" width="20" height="4.5" fill="#1a1a1a"/>
      <circle cx="46" cy="2" r="8" fill="#f0d1a8" stroke="#c9a878" stroke-width="1.1"/>
      <path d="M38,6 Q46,15 54,6 L54,11 Q46,18 38,11 Z" fill="#ffffff"/>
      <path d="M37,-3 Q46,-14 55,-3 Q55,-12 46,-14 Q37,-12 37,-3 Z" fill="#c0392b" stroke="#6b1810" stroke-width="1.4"/>
      <circle cx="55" cy="-13" r="3.2" fill="#ffffff"/>
      <circle cx="43" cy="1" r="1.2" fill="#1a1a1a"/>
      <circle cx="49" cy="1" r="1.2" fill="#1a1a1a"/>
      <rect x="66" y="14" width="17" height="18" fill="#4a90d9" stroke="#1a1a1a" stroke-width="1.6"/>
      <path d="M74.5,14 L74.5,32 M66,23 L83,23" stroke="#ffd93d" stroke-width="2.2"/>
    `,
    plates: `
      <ellipse cx="43.5" cy="27" rx="32" ry="5.5" fill="#ffffff" stroke="#1a1a1a" stroke-width="2"/>
      <ellipse cx="43.5" cy="20" rx="22" ry="10" fill="#e8d9c0" stroke="#c9b48a" stroke-width="1.4"/>
      <circle cx="32" cy="15" r="5.5" fill="#e63946" stroke="#8a2020" stroke-width="1.1"/>
      <circle cx="45" cy="11" r="6" fill="#7cb342" stroke="#4a7a1f" stroke-width="1.1"/>
      <circle cx="58" cy="15" r="5" fill="#e8952a" stroke="#a86a10" stroke-width="1.1"/>
    `,
    roast: `
      <ellipse cx="43.5" cy="28" rx="32" ry="5" fill="#e8d9c0" stroke="#1a1a1a" stroke-width="1.8"/>
      <path d="M27,21 L17,30 M60,21 L70,30" stroke="#c9791a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="43.5" cy="13" rx="22" ry="14" fill="#c9791a" stroke="#8a4f0f" stroke-width="1.8"/>
      <path d="M32,6 Q43.5,0 55,6" stroke="#8a4f0f" stroke-width="1.6" fill="none"/>
      <circle cx="13" cy="25" r="5" fill="#7cb342" stroke="#4a7a1f" stroke-width="1.2"/>
      <circle cx="74" cy="25" r="5" fill="#e63946" stroke="#8a2020" stroke-width="1.2"/>
    `,
    drinks: `
      <rect x="8" y="4" width="16" height="28" rx="2.5" fill="#4a90d9" stroke="#1a1a1a" stroke-width="1.8"/>
      <rect x="13" y="-6" width="6" height="11" fill="#4a90d9" stroke="#1a1a1a" stroke-width="1.5"/>
      <rect x="10" y="12" width="12" height="9" fill="#e8f0f8" opacity="0.85"/>
      <rect x="35" y="-2" width="17" height="34" rx="2.5" fill="#7cb342" stroke="#1a1a1a" stroke-width="1.8"/>
      <rect x="40.5" y="-13" width="6" height="12" fill="#7cb342" stroke="#1a1a1a" stroke-width="1.5"/>
      <rect x="37.5" y="8" width="12" height="9" fill="#eef7e4" opacity="0.85"/>
      <path d="M62,8 L79,8 L76,32 L65,32 Z" fill="#e8952a" stroke="#1a1a1a" stroke-width="1.8"/>
      <rect x="67.5" y="-2" width="6" height="11" fill="#e8952a" stroke="#1a1a1a" stroke-width="1.5"/>
    `,
    mailbags: `
      <path d="M8,32 Q2,10 22,4 Q42,10 36,32 Z" fill="#9a8a68" stroke="#4a3f28" stroke-width="2"/>
      <path d="M13,6 Q22,-4 31,6" stroke="#4a3f28" stroke-width="2.2" fill="none"/>
      <rect x="14" y="14" width="16" height="11" fill="#e8d9c0" stroke="#4a3f28" stroke-width="1.3"/>
      <path d="M48,32 Q42,12 62,6 Q82,12 76,32 Z" fill="#8a7a5a" stroke="#4a3f28" stroke-width="2"/>
      <path d="M53,8 Q62,-2 71,8" stroke="#4a3f28" stroke-width="2.2" fill="none"/>
      <rect x="54" y="16" width="16" height="11" fill="#e8d9c0" stroke="#4a3f28" stroke-width="1.3"/>
    `,
    dessert: `
      <path d="M8,32 L13,9 L35,9 L40,32 Z" fill="#e8c9a0" stroke="#1a1a1a" stroke-width="1.8"/>
      <ellipse cx="24" cy="8" rx="13" ry="6" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.5"/>
      <circle cx="24" cy="0" r="4" fill="#e63946" stroke="#8a2020" stroke-width="1.1"/>
      <path d="M52,7 L73,7 L62.5,32 Z" fill="#e8c9a0" stroke="#1a1a1a" stroke-width="1.8"/>
      <path d="M56,14 L69,14 M58,20 L67,20" stroke="#c9a878" stroke-width="1.4"/>
      <circle cx="62.5" cy="1" r="9" fill="#f0a0b8" stroke="#1a1a1a" stroke-width="1.5"/>
      <circle cx="62.5" cy="-10" r="6.5" fill="#fff0c0" stroke="#1a1a1a" stroke-width="1.5"/>
    `,
    // 🎃 Halloween-Ladungen
    hw_pumpkins: `
      <g transform="translate(2,-1) scale(0.6)">${pumpkinShapes(true)}</g>
      <g transform="translate(40,-6) scale(0.68)">${pumpkinShapes(true)}</g>
    `,
    hw_cauldron: `
      <path d="M14,8 Q10,32 24,32 L63,32 Q77,32 73,8 Z" fill="#1f1f24" stroke="#000" stroke-width="2"/>
      <ellipse cx="43.5" cy="8" rx="31" ry="6" fill="#2b2b33" stroke="#000" stroke-width="2"/>
      <ellipse cx="43.5" cy="8" rx="26" ry="4" fill="#6fdc3c"/>
      <circle cx="34" cy="2" r="4.5" fill="#8cf05a" stroke="#3f9a1a" stroke-width="1"/>
      <circle cx="50" cy="-3" r="3.5" fill="#8cf05a" stroke="#3f9a1a" stroke-width="1"/>
      <circle cx="58" cy="-11" r="2.5" fill="#8cf05a" stroke="#3f9a1a" stroke-width="1"/>
      <path d="M58,8 L68,-14" stroke="#7a4a22" stroke-width="3" stroke-linecap="round"/>
    `,
    hw_coffin: `
      <path d="M16,32 L8,14 L18,-4 L44,-10 L58,-4 L70,14 L62,32 Z" fill="#6b3f22" stroke="#2a160a" stroke-width="2"/>
      <path d="M22,26 L16,14 L23,2 L44,-3 L54,2 L62,14 L56,26 Z" fill="#7d4a28" stroke="#2a160a" stroke-width="1"/>
      <path d="M39,0 L39,22 M31,7 L47,7" stroke="#d9c9a8" stroke-width="3.4" stroke-linecap="round"/>
    `,
    hw_candy: `
      <path d="M6,22 L12,16 L12,30 Z M32,22 L26,16 L26,30 Z" fill="#ff5fa2" stroke="#1a1a1a" stroke-width="1.3"/>
      <ellipse cx="19" cy="23" rx="8" ry="7" fill="#ff5fa2" stroke="#1a1a1a" stroke-width="1.5"/>
      <path d="M15,20 L23,26 M15,26 L23,20" stroke="#ffffff" stroke-width="1.4"/>
      <path d="M54,32 L54,6" stroke="#f2f2f2" stroke-width="3" stroke-linecap="round"/>
      <circle cx="54" cy="-2" r="12" fill="#f28c28" stroke="#1a1a1a" stroke-width="1.6"/>
      <path d="M54,-2 m-8,0 a8,8 0 1,0 16,0 a6,6 0 1,0 -12,0 a4,4 0 1,0 8,0" fill="none" stroke="#1f1a2a" stroke-width="1.8"/>
      <path d="M66,32 L70,20 L74,32 Z" fill="#ffffff" stroke="#1a1a1a" stroke-width="1.2"/>
      <path d="M67.5,28 L72.5,28 M68.8,24 L71.2,24" stroke="#f28c28" stroke-width="2.2"/>
      <path d="M66,32 L74,32 L73,29 L67,29 Z" fill="#ffd23f"/>
    `,
  };

  // Gesamte Waggon-Inhalts-Liste: vier feste + Personen + optional
  // Freitext (Anzahl/Positionen wurden weiter oben schon berechnet).
  const endMarkerCargo = `
    ${nightLights ? `<circle cx="28" cy="20" r="15" fill="url(#aoc-tr-tail)"/><circle cx="55" cy="20" r="15" fill="url(#aoc-tr-tail)"/>` : ""}
    <rect x="15" y="10" width="53" height="20" rx="3" fill="#3a3a3a" stroke="#1a1a1a" stroke-width="1.5"/>
    <circle cx="28" cy="20" r="7" fill="#ff2222" stroke="#1a1a1a" stroke-width="1.5"/>
    <circle cx="55" cy="20" r="7" fill="#ff2222" stroke="#1a1a1a" stroke-width="1.5"/>
    <circle class="end-lamp-a" cx="28" cy="20" r="7" fill="#22cc44" stroke="#1a1a1a" stroke-width="1.5"/>
    <circle class="end-lamp-b" cx="55" cy="20" r="7" fill="#22cc44" stroke="#1a1a1a" stroke-width="1.5"/>
    <circle cx="28" cy="20" r="3" fill="#ffffff" opacity="0.6"/>
    <circle cx="55" cy="20" r="3" fill="#ffffff" opacity="0.6"/>
  `;

  const allCargo = [
    { cargo: endMarkerCargo, window: "", wheels: 2 },
    ...garbage.map((g) => ({ cargo: garbageCargo(g.kind), window: "" })),
    ...customCargoList,
    ...[...personCargoList].reverse(),
    { cargo: CARGO[cargo0], window: "" },
    { cargo: CARGO[cargo1], window: "" },
    // 🎄 Countdown-Waggon in der Mitte der Weihnachts-Ladung (Marcos Wunsch)
    ...countdownList,
    { cargo: CARGO[cargo2], window: "" },
    { cargo: CARGO[cargo3], window: "" },
  ];

  // 🎨 Farben wie auf Marcos Vorlage (flache Grafik, keine schwarzen Ränder)
  const C = {
    blue: "#6390dc", blueLight: "#86aaea", blueDark: "#4a73c2",
    navy: "#2d3443", iron: "#3b404c", grey: "#9aa1ad",
    orange: "#e5844f", orangeDark: "#d0703f", orangeLine: "#c4653a",
    win: nightLights ? "#ffe08a" : "#6f7d93", winFrame: "#3d4558",
    wood: "#b07b46", woodLight: "#c99560",
  };

  // 🛤️ Flachwagen im Stil der Vorlage: Holz-Ladefläche, dunkler Rahmen,
  // zwei Achsen wie beim Personenwagen. Ladung steht auf y=32.
  const flatcar = (x, cargoContent) => `
    <g transform="translate(${x},0)">
      ${cargoContent}
      <rect x="0" y="32" width="87" height="5" fill="${C.wood}"/>
      <rect x="0" y="32" width="87" height="1.4" fill="${C.woodLight}"/>
      <rect x="2" y="37" width="83" height="7" fill="${C.navy}"/>
      <rect x="-3" y="38.5" width="4" height="3" fill="${C.grey}"/>
      <rect x="86" y="38.5" width="4" height="3" fill="${C.grey}"/>
      ${[20, 67].map((wx) => wheel(wx, 51, 6.5)).join("")}
    </g>
  `;

  // 🚃 Der EINE geschlossene Wagen: oranger Personenwagen wie auf der
  // Vorlage - dunkles, überstehendes Dach mit Lüftern, fünf Fenster,
  // graue Übergänge an den Enden. Nachts leuchten die Fenster warm.
  const coachHtml = `
    <g transform="translate(${COACH_X},0)">
      ${nightLights ? `<rect x="2" y="8" width="83" height="24" rx="6" fill="url(#aoc-tr-glow)" opacity=".8"/>` : ""}
      ${[20, 43.5, 67].map((vx) => `<rect x="${vx - 1}" y="2.5" width="2" height="4" fill="${C.navy}"/>`).join("")}
      <rect x="-2" y="6" width="91" height="7" rx="1.5" fill="${C.navy}"/>
      <rect x="-2" y="15" width="3.5" height="25" fill="${C.grey}"/>
      <rect x="85.5" y="15" width="3.5" height="25" fill="${C.grey}"/>
      <rect x="1" y="13" width="85" height="27" fill="${C.orange}"/>
      <rect x="1" y="28" width="85" height="12" fill="${C.orangeDark}"/>
      <path d="M1,28 L86,28 M43.5,28 L43.5,40" stroke="${C.orangeLine}" stroke-width="1"/>
      ${[0, 1, 2, 3, 4].map((k) => `<rect x="${7 + k * 15.5}" y="15.5" width="10" height="9" fill="${C.win}" stroke="${C.winFrame}" stroke-width="1.6"/>`).join("")}
      <rect x="3" y="40" width="81" height="5" fill="${C.navy}"/>
      ${[20, 67].map((wx) => wheel(wx, 51, 6.5)).join("")}
    </g>
  `;

  // ⚫ Tender (Kohlewagen) wie auf der Vorlage: blauer Kasten, dunkler
  // Rand oben mit zwei Kästchen, vier kleine Räder (Marco: Tender bleibt bei 4 Achsen).
  const tenderHtml = `
    <g transform="translate(${TENDER_X},0)">
      <rect x="10" y="3" width="6" height="4" fill="${C.navy}"/>
      <rect x="36" y="3" width="6" height="4" fill="${C.navy}"/>
      <rect x="4" y="6.5" width="46" height="6" fill="${C.navy}"/>
      <rect x="0" y="12" width="54" height="28" fill="${C.blue}"/>
      <rect x="0" y="12" width="54" height="2" fill="${C.blueLight}"/>
      <rect x="0" y="33" width="54" height="7" fill="${C.blueDark}"/>
      <path d="M3,20 L51,20 M3,27 L51,27" stroke="${C.blueDark}" stroke-width="1"/>
      <rect x="2" y="40" width="50" height="5" fill="${C.navy}"/>
      ${[9, 21, 33, 45].map((wx) => wheel(wx, 52, 5.5)).join("")}
    </g>
  `;

  const couplingsHtml = [...WAGON_X, COACH_X, TENDER_X]
    .map((x, i, all) => {
      const width = x === TENDER_X ? 54 : 87;
      const nextX = i < all.length - 1 ? all[i + 1] : LOCO_X;
      return `M${x + width},41 L${nextX},41`;
    })
    .map((d) => `<path d="${d}" stroke="#9aa1ad" stroke-width="2"/>`)
    .join("");

  // 🚂 Blaue Dampflok wie auf der Vorlage, nur gespiegelt (Front nach
  // rechts = Fahrtrichtung): hinten das Führerhaus mit Fenster, davor der
  // lange blaue Kessel mit Sandkasten und Dom, vorne die dunkle
  // Rauchkammer mit hohem schmalem Schornstein. Unten schwarzer Rahmen,
  // drei große graue Treibräder mit silberner Stange, vorne ein Laufrad.
  // Treibräder wie auf der Vorlage: groß und grau mit dunklem Kranz,
  // stehen direkt auf dem Gleis und reichen hinter den schwarzen Rahmen.
  const drive = (cx) => `
    <circle cx="${cx}" cy="46.5" r="11.5" fill="#5b606b"/>
    <circle cx="${cx}" cy="46.5" r="10.5" fill="none" stroke="#3e424b" stroke-width="2"/>
    <circle cx="${cx}" cy="46.5" r="3" fill="#2f333b"/>`;
  // Maße nach der Vorlage: lange Lok, hoher Kessel (fast so hoch wie das
  // Führerhaus), großer runder dunkler Rauchkammer-Block vorne mit
  // weißem Dampfrohr, großer hellblauer Zylinder darunter, schmaler
  // schwarzer Rahmen, von hinten: Treibrad unterm Führerhaus (nur untere Hälfte sichtbar), zwei weitere Treibräder, blauer Zylinderblock fast bis zum Boden, ganz vorne das kleine Laufrad.
  const locoHtml = `
    <g transform="translate(${LOCO_X},0)">
      ${nightLights ? `<ellipse cx="14" cy="15" rx="24" ry="18" fill="url(#aoc-tr-glow)"/>` : ""}
      <!-- Schmaler schwarzer Rahmen -->
      <rect x="6" y="31" width="86" height="10" fill="#26292f"/>
      <!-- Hinteres Treibrad: steckt unter dem Führerhaus, nur die untere Hälfte ist zu sehen -->
      ${drive(16)}
      <!-- Führerhaus -->
      <rect x="-3" y="0" width="36" height="4.5" rx="1" fill="${C.navy}"/>
      <rect x="12" y="-2.5" width="6" height="3" fill="${C.navy}"/>
      <rect x="0" y="4" width="31" height="42.5" fill="${C.blue}"/>
      <rect x="7" y="9" width="13" height="14" fill="${C.win}" stroke="${C.winFrame}" stroke-width="1.8"/>
      <rect x="0" y="34" width="31" height="1.6" fill="${C.blueDark}"/>
      <!-- Hoher Kessel mit Sandkasten und Dom -->
      <rect x="64" y="2" width="11" height="7" fill="${C.blue}"/>
      <path d="M97,9 Q97,0 103.5,0 Q110,0 110,9 Z" fill="${C.blue}"/>
      <rect x="29" y="8" width="88" height="24" fill="${C.blue}"/>
      <rect x="29" y="8" width="88" height="2" fill="${C.blueLight}"/>
      <path d="M29,15 L117,15 M29,21 L117,21" stroke="#a9c2ef" stroke-width="1.5"/>
      ${[46, 64, 82, 100].map((bx) => `<rect x="${bx}" y="8" width="1.4" height="24" fill="${C.blueDark}"/>`).join("")}
      <!-- Große runde Rauchkammer + hoher schmaler Schornstein -->
      <path d="M114,5 L124,5 Q134,7 134,19 L134,37 Q134,41 130,41 L114,41 Z" fill="#464b58"/>
      <rect x="118" y="-16" width="7" height="22" fill="${C.navy}"/>
      <rect x="117" y="-17.5" width="9" height="3" fill="${C.navy}"/>
      
      <!-- Dampf -->
      <g transform="translate(45.5,-16)">${smokeHtml}</g>
      <!-- Hupen-Sprechblase, taucht kurz während der Fahrt auf -->
      <g class="train-hoot" transform="translate(10,-22)">
        <path d="M26,-6 Q26,-17 37,-17 L61,-17 Q72,-17 72,-6 Q72,4 61,4 L44,4 L38,9 L39,4 Q26,4 26,-6 Z" fill="#ffffff" stroke="${C.navy}" stroke-width="1.6"/>
        <text x="49" y="-2.5" font-size="9" font-family="Georgia, serif" font-weight="bold" fill="${C.navy}" text-anchor="middle">TUUT</text>
      </g>
      ${nightLights ? `<path d="M137,16 L270,-14 L270,48 Z" fill="url(#aoc-tr-beam)"/>` : ""}
      <!-- Frontlampe + Puffer -->
      <rect x="133.5" y="12" width="4" height="7" rx="1" fill="#fff3c4"/>
      
      <!-- Räder -->
      ${drive(46)}${drive(76)}
      <!-- Vorderes Laufrad hängt am Rahmen unter der Rauchkammer -->
      <path d="M112,40 L134,40 L134,45 Q134,47 132,47 L112,47 Z" fill="#26292f"/>
      <rect x="133" y="42" width="5" height="3" fill="${C.grey}"/>
      <circle cx="123" cy="51" r="7" fill="#3e424b"/><circle cx="123" cy="51" r="2.2" fill="#6b7280"/>
      <!-- Großer hellblauer Zylinder vorne, silberne Stangen -->
      <path d="M90,29 L113,29 L113,53 Q113,55 111,55 L92,55 Q90,55 90,53 Z" fill="${C.blueLight}"/>
      <rect x="90" y="48" width="23" height="7" rx="1.5" fill="${C.blue}"/>
      <path d="M90,29 L113,29" stroke="${C.blueDark}" stroke-width="1.2"/>
      <path d="M16,49.5 L76,49.5" stroke="#d3d8df" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M46,49.5 L91,40" stroke="#d3d8df" stroke-width="2" stroke-linecap="round"/>
      <path d="M127,11 Q115,19 112,30" stroke="#e8ebf0" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <path d="M36,36 L64,40" stroke="#aab1bb" stroke-width="1.3" stroke-linecap="round"/>
    </g>
  `;

  // 🚄 Silberner Schnellzug wie auf der Vorlage: ein langer, flacher,
  // durchgehender Zug mit spitzen Nasen an beiden Enden, dunklem
  // Fensterband, Türen - und KEINEN Rädern (die Schürze geht bis unten).
  // Fährt "einfach nur mit Licht": die Fenster leuchten warm, vorne
  // Scheinwerfer, hinten rote Schlusslichter, nachts ein Lichtkegel.
  const iceWidth = 750; // Marco: ein Wagen mehr (vorher 600)
  // Marco 25.11: Schnellzug war nur gut halb so hoch wie die Lok (33 statt
  // ~55 Einheiten). Körper wird nach oben gestreckt -> etwa Personenwagen-Höhe.
  const ICE_TALL = 1.55;
  const iceBoxWidth = Math.round(iceWidth * scale);
  const iceSeg = [[70, 118], [121, 170], [173, 250], [253, 340], [343, 420], [423, 490], [493, 570], [573, 650], [653, 680]];
  const iceDoors = [150, 300, 450, 600];
  // ✏️ Schriftzüge: "ICM" (bewusst nicht "ICE" = Marke der Bahn) vorne und hinten auf den Triebköpfen, in der
  // Mitte optional ein eigener Text (ice_text, leer = nichts). Klein und
  // UNTER dem Fensterband, der rote Streifen macht dafür jeweils Platz.
  const iceText = String(cfg.ice_text || "").trim().slice(0, 14);
  const iceLabels = [[108, "ICM"], ...(iceText ? [[375, iceText]] : []), [642, "ICM"]];
  // Marco 25.11: Schrift größer (ICM 15, eigener Text 12) -> Lücke im Streifen wächst mit
  const iceGapOf = (t) => (t === "ICM" ? 24 : Math.max(17, t.length * 5.4 + 8));
  const iceStripe = (() => {
    let out = "", x = 52;
    for (const [cx, t] of iceLabels) {
      const a = cx - iceGapOf(t);
      out += `<rect x="${x}" y="41.5" width="${(a - x).toFixed(1)}" height="2.5" fill="#e3242b"/>`;
      x = cx + iceGapOf(t);
    }
    return out + `<rect x="${x}" y="41.5" width="${(698 - x).toFixed(1)}" height="2.5" fill="#e3242b"/>`;
  })();
  const iceHtml = `
    <div class="train-box ice-box" style="width:${iceBoxWidth}px; height:${boxHeight}px; left:-${iceBoxWidth + 24}px;">
      <svg viewBox="0 ${svgTop} ${iceWidth} ${svgHeight}" preserveAspectRatio="xMidYMid meet" style="overflow:visible">
        ${nightLights ? `<defs>
          <linearGradient id="aoc-ice-beam" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fffbe6" stop-opacity=".75"/><stop offset="1" stop-color="#fffbe6" stop-opacity="0"/></linearGradient>
          <radialGradient id="aoc-ice-tail"><stop offset="0" stop-color="#ff5050" stop-opacity=".8"/><stop offset="1" stop-color="#ff5050" stop-opacity="0"/></radialGradient>
        </defs>` : ""}
        <!-- Körper: lang, Nasen an beiden Enden (Marco 25.11: länger und spitzer). Marco 25.11: so hoch wie der
             Personenwagen -> nur nach oben gestreckt (Boden bleibt bei y=55) -->
        <g transform="translate(0,55) scale(1,${ICE_TALL}) translate(0,-55)"><path d="M3,55 L1,53 Q0,51 6,49 C30,40 55,24 98,22 L652,22 C695,24 720,40 744,49 Q750,51 749,53 L747,55 Z" fill="#dcdee8"/></g>
        <path d="M10,50 L740,50 Q741,52 738,53 Q712,49 690,52 L60,52 Q38,49 12,53 Q9,52 10,50 Z" fill="#c3c6d3"/>
        <!-- leichte Rad-Ansätze: dunkler Unterboden, nur Halbbögen schauen raus -->
        <rect x="58" y="51" width="634" height="3.5" fill="#30333f"/>
        ${[78, 96, 248, 266, 334, 352, 398, 416, 484, 502, 654, 672].map((wx) => `<path d="M${wx - 5},51.5 A5,5 0 0 0 ${wx + 5},51.5 Z" fill="#30333f"/><circle cx="${wx}" cy="52.5" r="1.4" fill="#6b7280"/>`).join("")}
        <g transform="translate(0,55) scale(1,${ICE_TALL}) translate(0,-55)">
        <path d="M3,55 L1,53 Q0,51 6,49 C30,40 55,24 98,22 L652,22 C695,24 720,40 744,49 Q750,51 749,53 L747,55 L736,55 Q710,50 690,52 L60,52 Q40,50 14,55 Z" fill="#dcdee8"/>
        <path d="M98,23.2 L652,23.2" stroke="#eef0f6" stroke-width="1.4"/>
        <!-- dunkle Linie auf den Nasen (Scheiben) -->
        <path d="M16,46 C34,38 52,28 86,23.8" stroke="#4a4e63" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M734,46 C716,38 698,28 664,23.8" stroke="#4a4e63" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Fensterband -->
        <path d="M50,40 Q62,32 76,31 L674,31 Q688,32 700,40 Z" fill="#30333f"/>
        ${iceSeg.map(([a, b]) => `<rect x="${a}" y="32.6" width="${b - a}" height="4.6" fill="#ffe6a0"/>`).join("")}
        ${iceSeg.slice(0, -1).map(([, b]) => `<rect x="${b}" y="31" width="1.6" height="9" fill="#c9ccd8"/>`).join("")}
        <!-- Roter Streifen unter den Fenstern (wie beim echten ICE), läuft an
             den Nasen schräg mit; in der Mitte unterbrochen für den Schriftzug -->
        <path d="M52,41.5 Q25,42 5,48.5 L6,50.8 Q26,44.6 52,44 Z" fill="#e3242b"/>
        <path d="M698,41.5 Q725,42 745,48.5 L744,50.8 Q724,44.6 698,44 Z" fill="#e3242b"/>
        ${iceStripe}
        <!-- Türen (Doppel-Umriss) -->
        ${iceDoors.map((dx) => `<path d="M${dx - 8},28 h6 v22 h-6 Z M${dx + 2},28 h6 v22 h-6 Z M${dx},22 V50" stroke="#9a9db0" stroke-width="1" fill="none"/>`).join("")}
        </g>
        <!-- Schriftzug außerhalb der Streckung, damit die Buchstaben nicht gezogen aussehen -->
        ${iceLabels.map(([cx, t]) => `<text x="${cx}" y="46.4" font-size="${t === "ICM" ? 15 : 12}" font-family="Arial, Helvetica, sans-serif" font-weight="bold" font-style="italic" fill="#8e93a3" text-anchor="middle" letter-spacing=".6">${escapeHtml(t)}</text>`).join("")}
        <!-- Lichter -->
        ${nightLights ? `<path d="M744,49 L890,20 L890,78 Z" fill="url(#aoc-ice-beam)"/><circle cx="6" cy="50" r="9" fill="url(#aoc-ice-tail)"/>` : ""}
        <path d="M733,${(55 - 5 * ICE_TALL).toFixed(1)} L742,${(55 - 5 * ICE_TALL).toFixed(1)}" stroke="#fffbe6" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M8,${(55 - 5 * ICE_TALL).toFixed(1)} L17,${(55 - 5 * ICE_TALL).toFixed(1)}" stroke="#ff3030" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
    </div>`;

  const iceCss = `
    .ice-box { animation-name: ice-drive; animation-delay: ${iceDelaySec}s; }
    @keyframes ice-drive {
      0% { transform: translateX(0); }
      ${iceWalkPct}% { transform: translateX(calc(100vw + ${iceBoxWidth + 40}px)); }
      100% { transform: translateX(calc(100vw + ${iceBoxWidth + 40}px)); }
    }
  `;

  // 🚦 Bahnübergang mitten im Bild (wie Marcos Vorlage "Vollschranke"):
  // links und rechts ein Mast mit Ampel und Andreaskreuz, grüner Antriebs-
  // kasten, rot-weißer Schrankenbaum, dazwischen die graue Straße. Steht
  // VOR dem Zug (Marco 25.11: Sicht wie als Autofahrer an der Schranke). Ein paar Sekunden bevor die Lok die Mitte erreicht,
  // geht die Ampel auf Rot und die Schranken senken sich; ist der letzte
  // Wagen durch, gehen sie wieder hoch. Alles reine CSS-Animation im
  // selben Takt wie der Zug (Fire TV: einmal gezeichnet, nur Drehen).
  const crossingOn = cfg.crossing !== "off";
  let crossingHtml = "", crossingCss = "";
  if (crossingOn) {
    const vw = Math.max(320, window.innerWidth || 1280);
    // Zeitpunkte, an denen Front bzw. Ende des Zuges die Bildmitte passieren
    const pass = (offset, flight, W) => {
      const dist = vw + W + 40;
      return [offset + flight * (vw / 2 + 24) / dist, offset + flight * (vw / 2 + W + 24) / dist];
    };
    const mod = (x) => ((x % period) + period) % period;
    const baseDelay = mode === "ice" ? iceDelaySec : delaySec;
    const wins = [];
    if (mode !== "ice") wins.push(pass(0, 30, boxWidth));
    if (mode !== "steam") wins.push(pass(mode === "mix" ? mod(iceDelaySec - delaySec) : 0, ICE_FLIGHT, iceBoxWidth));
    // Schranke: auf -> runter (2 s) -> zu -> hoch (2 s) -> auf
    const pct = (t) => Math.min(99.9, Math.max(0.1, (mod(t) / period) * 100)).toFixed(3);
    const armKf = (openDeg) => {
      const pts = [[0, openDeg]];
      for (const [front, tail] of wins.sort((a, b) => a[0] - b[0])) {
        pts.push([pct(front - 5), openDeg], [pct(front - 3), 0], [pct(tail + 1), 0], [pct(tail + 3), openDeg]);
      }
      pts.push([100, openDeg]);
      return pts.map(([q, d]) => `${q}% { transform: rotate(${d}deg); }`).join(" ");
    };
    // Rot an während der Zug kommt/fährt, Grün (unten) an, wenn alles frei ist
    const lightKf = (onDuring) => {
      const on = onDuring ? 1 : 0, off = 1 - on;
      // Rot-Fenster in Prozent; geht eins über den Rundenanfang hinaus
      // (schmaler Bildschirm, Schnellzug startet schon kurz vor der Mitte),
      // wird es in zwei Stücke geteilt, sonst bliebe die Ampel grün.
      const spans = [];
      for (const [front, tail] of wins) {
        const a = parseFloat(pct(front - 6)), b = parseFloat(pct(tail + 3));
        if (a < b) spans.push([a, b]);
        else { spans.push([0, b]); spans.push([a, 100]); }
      }
      spans.sort((x, y) => x[0] - y[0]);
      const startsOn = spans.length && spans[0][0] === 0;
      const pts = [`0% { opacity: ${startsOn ? on : off}; }`];
      for (const [a, b] of spans) {
        if (a > 0) pts.push(`${a.toFixed(3)}% { opacity: ${off}; }`, `${(a + 0.01).toFixed(3)}% { opacity: ${on}; }`);
        if (b < 100) pts.push(`${b.toFixed(3)}% { opacity: ${on}; }`, `${(b + 0.01).toFixed(3)}% { opacity: ${off}; }`);
      }
      const endsOn = spans.length && spans[spans.length - 1][1] === 100;
      pts.push(`100% { opacity: ${endsOn ? on : off}; }`);
      return pts.join(" ");
    };
    const xw = Math.round(200 * scale);
    crossingCss = `
      .xing-box { position: absolute; bottom: 1vh; left: 50%; margin-left: -${Math.round(xw / 2)}px; width: ${xw}px; height: ${boxHeight}px; }
      .xing-arm-l, .xing-arm-r, .xing-red, .xing-green {
        animation-duration: ${period}s; animation-timing-function: ease-in-out; animation-iteration-count: infinite;
        animation-delay: ${baseDelay}s; transform-box: view-box;
      }
      .xing-arm-l { animation-name: xing-arm-l; transform-origin: 37px 33px; transform: rotate(-82deg); }
      .xing-arm-r { animation-name: xing-arm-r; transform-origin: 163px 33px; transform: rotate(82deg); }
      .xing-red { animation-name: xing-red; animation-timing-function: linear; opacity: 0; }
      .xing-green { animation-name: xing-green; animation-timing-function: linear; }
      @keyframes xing-arm-l { ${armKf(-82)} }
      @keyframes xing-arm-r { ${armKf(82)} }
      @keyframes xing-red { ${lightKf(true)} }
      @keyframes xing-green { ${lightKf(false)} }
    `;
    // Ein Mast: Ampel oben (rotes Licht + dunkles Licht), Andreaskreuz darunter
    const post = (x) => `
      <rect x="${x - 1.5}" y="-4" width="3" height="62" fill="#5b606b"/>
      <rect x="${x - 6.5}" y="-22" width="13" height="23" rx="2.5" fill="#1f2228" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="${x}" cy="-15.5" r="3.8" fill="#4a1d1d"/>
      <circle class="xing-red" cx="${x}" cy="-15.5" r="3.8" fill="#ff2a2a"/>
      <circle cx="${x}" cy="-6" r="3.8" fill="#1f3d27"/>
      <circle class="xing-green" cx="${x}" cy="-6" r="3.8" fill="#2fdc5a"/>
      <g transform="translate(${x},19)">
        <!-- Marco 25.11: steiler/schmaler wie das echte Schild, Abstand zur Schranke -->
        <g transform="rotate(55)"><rect x="-13" y="-2.4" width="26" height="4.8" fill="#ffffff" stroke="#d3242b" stroke-width=".8"/><rect x="-13" y="-2.4" width="6" height="4.8" fill="#e3242b"/><rect x="7" y="-2.4" width="6" height="4.8" fill="#e3242b"/></g>
        <g transform="rotate(-55)"><rect x="-13" y="-2.4" width="26" height="4.8" fill="#ffffff" stroke="#d3242b" stroke-width=".8"/><rect x="-13" y="-2.4" width="6" height="4.8" fill="#e3242b"/><rect x="7" y="-2.4" width="6" height="4.8" fill="#e3242b"/></g>
      </g>`;
    // Rot-weißer Schrankenbaum (im geschlossenen Zustand waagerecht zur Mitte)
    const arm = (x0, x1) => {
      const len = Math.abs(x1 - x0), dir = x1 > x0 ? 1 : -1;
      let stripes = "";
      for (let k = 0; k * 7 < len; k += 2) stripes += `<rect x="${dir > 0 ? x0 + k * 7 : x0 - (k + 1) * 7}" y="31.2" width="7" height="3.6" fill="#e3242b"/>`;
      return `<rect x="${Math.min(x0, x1)}" y="31.2" width="${len}" height="3.6" fill="#ffffff" stroke="#9aa1ad" stroke-width=".6"/>${stripes}`;
    };
    // 💡 Marco 25.11: Laternen am Bahnübergang, direkt am Ampelmast: der Mast
    // geht über die Ampel hinaus, oben ein Ausleger nach innen zur Straße; nachts (Sonne unter dem Horizont, wie das
    // Zuglicht) leuchtet die Lampe warmgelb und wirft einen weichen
    // Lichtkegel auf Straße, Schranken und Gleis. Steht still, wird nur
    // einmal gezeichnet.
    const lamp = (x, dir) => {
      const hx = x + dir * 14; // Lampenkopf am Ende des Auslegers
      return `
        ${nightLights ? `<path d="M${hx - 5},-34 L${hx + 5},-34 L${hx + dir * 34 + 26},66 L${hx + dir * 34 - 38},66 Z" fill="url(#aoc-xing-beam)"/>
        <ellipse cx="${hx + dir * 30}" cy="62" rx="40" ry="6" fill="url(#aoc-xing-pool)"/>` : ""}
        <rect x="${x - 1.5}" y="-42" width="3" height="22" fill="#5b606b"/>
        <path d="M${x},-40 Q${x},-44 ${x + dir * 5},-44 L${hx},-44" stroke="#5b606b" stroke-width="2" fill="none"/>
        <path d="M${hx - 5},-44 L${hx + 5},-44 L${hx + 3.5},-37.5 L${hx - 3.5},-37.5 Z" fill="#3e424b"/>
        <rect x="${hx - 3.5}" y="-38" width="7" height="2.6" rx="1" fill="${nightLights ? "#fff2b0" : "#c9ccd8"}"/>
        ${nightLights ? `<circle cx="${hx}" cy="-36" r="7" fill="url(#aoc-xing-glow)"/>` : ""}`;
    };
    const xingLamps = `
      ${nightLights ? `<defs>
        <linearGradient id="aoc-xing-beam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffe9a8" stop-opacity=".1"/></linearGradient>
        <radialGradient id="aoc-xing-pool"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
        <radialGradient id="aoc-xing-glow"><stop offset="0" stop-color="#fff6cc" stop-opacity=".95"/><stop offset="1" stop-color="#fff6cc" stop-opacity="0"/></radialGradient>
      </defs>` : ""}
      ${lamp(24, 1)}${lamp(176, -1)}`;
    crossingHtml = `
      <div class="xing-box">
        <svg viewBox="0 ${svgTop} 200 ${svgHeight}" preserveAspectRatio="xMidYMid meet" style="overflow:visible">
          <!-- graue Straße unter dem Gleis -->
          <path d="M44,58 L156,58 L170,66 L30,66 Z" fill="#7d8088"/>
          ${xingLamps}
          ${post(24)}${post(176)}
          <!-- grüne Antriebskästen + Schrankenbäume -->
          <g class="xing-arm-l">${arm(37, 97)}</g>
          <g class="xing-arm-r">${arm(163, 103)}</g>
          <rect x="31" y="28" width="12" height="30" rx="1" fill="#1e6b33"/><rect x="31" y="28" width="12" height="3" fill="#2f8a47"/>
          <rect x="157" y="28" width="12" height="30" rx="1" fill="#1e6b33"/><rect x="157" y="28" width="12" height="3" fill="#2f8a47"/>
        </svg>
      </div>`;
  }

  const steamHtml = `
      <div class="train-box" style="width:${boxWidth}px; height:${boxHeight}px; left:-${boxWidth + 24}px;">
        <svg viewBox="0 ${svgTop} ${svgWidth} ${svgHeight}" preserveAspectRatio="xMidYMid meet" style="overflow:visible">
          ${nightLights ? `<defs>
            <linearGradient id="aoc-tr-beam" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
            <radialGradient id="aoc-tr-glow"><stop offset="0" stop-color="#ffd966" stop-opacity=".7"/><stop offset="1" stop-color="#ffd966" stop-opacity="0"/></radialGradient>
            <radialGradient id="aoc-tr-tail"><stop offset="0" stop-color="#ffffff" stop-opacity=".8"/><stop offset=".4" stop-color="#ffe9e9" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
          </defs>` : ""}

          <!-- Flachwagen: Schlusswagen, Müll, Gäste, Personen, vier Ladungen -->
          ${allCargo.map((item, i) => flatcar(WAGON_X[i], item.cargo)).join("\n")}

          <!-- Kupplungen zwischen allen Wagen und zur Lok -->
          ${couplingsHtml}

          ${coachHtml}
          ${tenderHtml}
          ${locoHtml}
        </svg>
      </div>`;

  // 🛤️ Durchgehendes Gleis quer übers ganze Bild (Marcos Wunsch), auf dem
  // beide Züge fahren: Schiene + kleine Schwellen darunter. Steht still.
  const railY = (66 - 58) * scale;
  const RIM_RAIL = "rgba(226,232,241,.75)"; // heller Strich über der Schiene (dunkler Hintergrund)
  const railHtml = `<div class="train-rail" style="bottom:calc(1vh + ${(railY - 1).toFixed(1)}px)"></div>`;
  const railCss = `
    .train-rail {
      position: absolute; left: 0; width: 100vw; height: ${Math.max(3, Math.round(4 * scale * 2))}px;
      border-top: ${Math.max(1, Math.round(2 * scale * 1.2))}px solid ${nightLights ? "#8a919d" : "#2a2e36"};
      background: repeating-linear-gradient(90deg, #7a5a3c 0 4px, transparent 4px 11px);
      box-shadow: 0 -1px 0 ${RIM_RAIL};
      transform: translateY(100%);
    }
  `;

  // ✨ Feiner heller Rand um alle dunklen Teile (Räder, Rahmen, Dächer,
  // Schornstein …), damit der Zug auch auf dunklem Hintergrund zu sehen ist
  // (Marco 25.11: „immer“, also bei hellem und dunklem Design). Wird nur
  // einmal beim Zeichnen eingesetzt, kostet beim Fahren nichts extra.
  const RIM = "rgba(226,232,241,.9)";
  const DARK_FILL = /fill="(#22252c|#26292f|#2d3443|#2f333b|#30333f|#3a3a3a|#3b404c|#3e424b|#464b58|#5b606b)"/;
  // Bunte Ladung behält ihren dunklen Rand (sonst auf hellem Hintergrund blass).
  const addRim = (svg) => svg
    .replace(/<(rect|circle|path|ellipse|polygon)\b[^>]*>/g, (tag) => {
      if (!DARK_FILL.test(tag)) return tag;
      if (/stroke="(#1a1a1a|#111)"/.test(tag)) return tag.replace(/stroke="(#1a1a1a|#111)"/, `stroke="${RIM}"`);
      if (/stroke=/.test(tag)) return tag;
      return tag.replace(/\s*\/?>$/, (end) => ` stroke="${RIM}" stroke-width=".9"${end}`);
    });

  const html = `
    <div class="train-container" style="opacity:${finalOpacity};" aria-hidden="true">
      ${railHtml}
      ${mode !== "ice" ? addRim(steamHtml) : ""}
      ${mode !== "steam" ? addRim(iceHtml) : ""}
      ${addRim(crossingHtml)}
    </div>
  `;
  return { css: css + railCss + (mode !== "steam" ? iceCss : "") + crossingCss, html };
}

function renderDog(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  const interval = { low: 340, medium: 210, high: 100 }[cfg.count_preset || "medium"] || 210;
  const walkPct = Math.min(30, (20 / interval) * 100);
  const startHeight = typeof cfg._startHeight === "number" ? cfg._startHeight : Math.random() * 70 + 10;
  const drift = typeof cfg._drift === "number" ? cfg._drift : (Math.random() * 16 - 8);
  const delaySec = periodicDelaySec(interval, "dog");

  // Schnüffel-Pause: kurzes Anhalten + Kopf senken, bei ca. 40% der Laufstrecke.
  const sniffFrac = 0.4;
  const sniffStart = (walkPct * sniffFrac).toFixed(2);
  const sniffMid = (walkPct * sniffFrac + 0.8).toFixed(2);
  const sniffEnd = (walkPct * sniffFrac + 1.6).toFixed(2);

  // Schütteln bei Regen: nur wenn eine echte Wetter-Entity angegeben ist UND
  // diese aktuell Regen meldet - sonst passiert nichts (kein erfundener
  // Zustand). Wichtig: das prüft die Entity direkt, unabhängig davon, ob
  // irgendwo eine andere Karte gerade den Regen-Effekt zeigt - zwei Karten
  // können sich sonst nicht gegenseitig "sehen".
  const rainStates = ["rainy", "pouring", "lightning-rainy", "snowy-rainy"];
  const isRaining = cfg.weather_entity && rainStates.includes(hass?.states?.[cfg.weather_entity]?.state);
  // 🎃 An Halloween im Kostüm: Teufelshörnchen und oranges Halstuch.
  const inCostume = isHalloweenTime(cfg, hass);

  const css = `
    .dog-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; overflow: hidden;
    }
    .dog-walk-box {
      position: absolute; top: ${startHeight.toFixed(2)}vh; left: -185px; width: 165px; height: 55px;
      animation: dog-walk ${interval}s linear infinite; animation-delay: ${delaySec}s; will-change: transform;
    }
    @keyframes dog-walk {
      0% { transform: translate(0, 0); }
      ${sniffStart}% { transform: translate(calc((100vw + 300px) * ${sniffFrac}), ${(drift * sniffFrac).toFixed(2)}vh); }
      ${sniffEnd}% { transform: translate(calc((100vw + 300px) * ${sniffFrac}), ${(drift * sniffFrac).toFixed(2)}vh); }
      ${walkPct.toFixed(2)}% { transform: translate(calc(100vw + 300px), ${drift.toFixed(2)}vh); }
      100% { transform: translate(calc(100vw + 300px), ${drift.toFixed(2)}vh); }
    }
    .dog-bob {
      animation: dog-bob 0.55s ease-in-out infinite alternate;
    }
    @keyframes dog-bob {
      0% { transform: translateY(0); }
      100% { transform: translateY(-3px); }
    }
    .dog-leg-a { animation: dog-leg-swing-a 0.55s ease-in-out infinite alternate; }
    .dog-leg-b { animation: dog-leg-swing-b 0.55s ease-in-out infinite alternate; }
    @keyframes dog-leg-swing-a {
      0% { transform: rotate(-14deg); }
      100% { transform: rotate(14deg); }
    }
    @keyframes dog-leg-swing-b {
      0% { transform: rotate(14deg); }
      100% { transform: rotate(-14deg); }
    }
    .dog-tail {
      animation: dog-tail-wag 0.35s ease-in-out infinite alternate;
      transform-box: fill-box; transform-origin: 100% 50%;
    }
    @keyframes dog-tail-wag {
      0% { transform: rotate(-8deg); }
      100% { transform: rotate(12deg); }
    }
    .dog-sniff-pose {
      animation: dog-sniff-cycle ${interval}s ease-in-out infinite;
      animation-delay: ${delaySec}s;
      transform-box: fill-box; transform-origin: 90% 60%;
    }
    @keyframes dog-sniff-cycle {
      0% { transform: rotate(0deg) translateY(0); }
      ${sniffStart}% { transform: rotate(0deg) translateY(0); }
      ${sniffMid}% { transform: rotate(16deg) translateY(3px); }
      ${sniffEnd}% { transform: rotate(0deg) translateY(0); }
      100% { transform: rotate(0deg) translateY(0); }
    }
    .dog-head-bounce {
      animation: dog-head-nod 0.55s ease-in-out infinite alternate;
      transform-box: fill-box; transform-origin: center;
    }
    @keyframes dog-head-nod {
      0% { transform: translateY(0); }
      100% { transform: translateY(-2px); }
    }
    .dog-ear {
      /* Schwingen entfernt (Ressourcen-Ersparnis) - Ohr bleibt fest */
    }
    .dog-tongue {
      /* Wackeln entfernt (Ressourcen-Ersparnis) - Zunge bleibt fest */
    }
    .dog-print {
      animation: dog-print-fade 1.1s ease-out infinite;
    }
    @keyframes dog-print-fade {
      0% { opacity: 0; }
      15% { opacity: 0.45; }
      60% { opacity: 0.22; }
      100% { opacity: 0; }
    }
    ${isRaining ? `
    .dog-shake {
      animation: dog-shake-cycle 9s ease-in-out infinite;
      transform-box: fill-box; transform-origin: 50% 70%;
    }
    @keyframes dog-shake-cycle {
      0%, 92% { transform: rotate(0deg); }
      93% { transform: rotate(-6deg); }
      94% { transform: rotate(6deg); }
      95% { transform: rotate(-5deg); }
      96% { transform: rotate(5deg); }
      97% { transform: rotate(-3deg); }
      98%, 100% { transform: rotate(0deg); }
    }
    ` : ""}
  `;

  const html = `
    <div class="dog-container" style="opacity:${finalOpacity};" aria-hidden="true">
      <div class="dog-walk-box">
        <div class="dog-bob">
          <svg viewBox="-25 0 145 55" preserveAspectRatio="xMidYMid meet">
            <g class="${isRaining ? "dog-shake" : ""}">
              <g class="dog-leg-a" style="transform-origin: 88px 36px;">
                <path d="M88,36 Q92,42 95,48" stroke="#c68a3d" stroke-width="5" stroke-linecap="round" fill="none"/>
              </g>
              <g class="dog-leg-b" style="transform-origin: 78px 36px;">
                <path d="M78,36 Q76,42 74,48" stroke="#c68a3d" stroke-width="5" stroke-linecap="round" fill="none"/>
              </g>
              <g class="dog-leg-b" style="transform-origin: 35px 36px;">
                <path d="M35,36 Q39,42 42,48" stroke="#c68a3d" stroke-width="5" stroke-linecap="round" fill="none"/>
              </g>
              <g class="dog-leg-a" style="transform-origin: 25px 36px;">
                <path d="M25,36 Q21,42 18,48" stroke="#c68a3d" stroke-width="5" stroke-linecap="round" fill="none"/>
              </g>
              <ellipse class="dog-print" cx="20" cy="49.5" rx="2.8" ry="1.3" fill="#8a6f45"/>
              <ellipse class="dog-print" cx="40" cy="49.5" rx="2.8" ry="1.3" fill="#8a6f45" style="animation-delay:0.55s;"/>
              <g class="dog-tail">
                <path d="M24,22 Q4,8 -14,14 Q-8,24 2,26 Q10,28 24,24 Z" fill="#d4a25c"/>
              </g>
              <ellipse cx="55" cy="25" rx="35" ry="14" fill="#d4a25c"/>
              ${inCostume ? `
              <path d="M80,12 Q86,16 92,23" stroke="#f28c28" stroke-width="5" fill="none" stroke-linecap="round"/>
              <path d="M80,15 L91,23 L82,35 Z" fill="#f28c28" stroke="#a84a0c" stroke-width="1.2" stroke-linejoin="round"/>
              <circle cx="84" cy="23" r="1.5" fill="#1f1a2a"/><circle cx="83" cy="29" r="1.2" fill="#1f1a2a"/><circle cx="87" cy="25" r="1.1" fill="#1f1a2a"/>` : ""}
              <g class="dog-sniff-pose">
                <g class="dog-head-bounce">
                  <ellipse cx="95" cy="18" rx="13" ry="11" fill="#d4a25c"/>
                  <g class="dog-ear">
                    <path d="M90,12 Q80,10 82,22 Q86,26 92,20 Z" fill="#a67c3d"/>
                  </g>
                  <ellipse cx="106" cy="23" rx="7" ry="5.5" fill="#e8c78a"/>
                  <circle cx="112" cy="23" r="2" fill="#2a1a10"/>
                  <circle cx="97" cy="15" r="1.6" fill="#2a1a10"/>
                  <path class="dog-tongue" d="M105,27 Q107,33 109,27 Q107,29.5 105,27 Z" fill="#e8879a"/>
                  ${inCostume ? `
                  <path d="M88,10 Q84,1 88,-3 Q88,4 93,8 Z" fill="#d81f26" stroke="#7a0f12" stroke-width="1"/>
                  <path d="M98,8 Q98,-1 103,-3 Q101,3 103,9 Z" fill="#d81f26" stroke="#7a0f12" stroke-width="1"/>` : ""}
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  `;
  return { css, html };
}

function renderComet(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#1a3a5c", "#bfe9ff", hostEl);
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  const interval = { low: 340, medium: 210, high: 100 }[cfg.count_preset || "medium"] || 210;
  const flightSeconds = 3.5;
  const flightPct = Math.min(30, (flightSeconds / interval) * 100).toFixed(2);
  // Ein- und Ausblenden MÜSSEN sich auf die Flugdauer beziehen, nicht auf
  // feste Prozentwerte des Gesamtzyklus: bei seltenen Durchflügen ist der
  // Flug nur ~1,7% des Zyklus lang, ein fest verdrahtetes "1%" hätte davon
  // fast alles zum Einblenden verbraucht - der Komet wäre nur den letzten
  // Sekundenbruchteil überhaupt zu sehen gewesen.
  const cometFadeInPct = (parseFloat(flightPct) * 0.12).toFixed(3);
  const fadePct = (parseFloat(flightPct) * 1.2).toFixed(2);
  const delaySec = periodicDelaySec(interval, "comet");

  const css = `
    .comet-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; overflow: hidden;
    }
    .comet-box {
      position: absolute; top: -10vh; left: -20vw; width: 220px; height: 5px;
      animation-name: comet-fly; animation-timing-function: linear; animation-iteration-count: infinite;
      animation-duration: ${interval}s; animation-delay: ${delaySec}s;
      will-change: transform, opacity;
    }
    .comet-trail {
      position: absolute; top: 0; left: 0; width: 100%; height: 100%;
      background: linear-gradient(90deg, transparent, ${color});
      border-radius: 50%; filter: blur(1px);
    }
    .comet-head {
      position: absolute; right: -3px; top: 50%; transform: translateY(-50%);
      width: 8px; height: 8px; border-radius: 50%; background: ${color};
      box-shadow: 0 0 14px 4px ${color};
    }
    @keyframes comet-fly {
      0% { transform: translate(0, 0) rotate(35deg); opacity: 0; }
      ${cometFadeInPct}% { opacity: ${finalOpacity}; }
      ${flightPct}% { transform: translate(130vw, 100vh) rotate(35deg); opacity: ${finalOpacity}; }
      ${fadePct}% { opacity: 0; }
      100% { opacity: 0; transform: translate(130vw, 100vh) rotate(35deg); }
    }
  `;
  const html = `
    <div class="comet-container" aria-hidden="true">
      <div class="comet-box">
        <div class="comet-trail"></div>
        <div class="comet-head"></div>
      </div>
    </div>
  `;
  return { css, html };
}

function renderBats(cfg, hass, hostEl) {
  // Verbesserung (Bugfix): Fledermäuse waren fest schwarz - auf einem
  // dunklen Theme-Hintergrund praktisch unsichtbar (gleiches Problem wie
  // vorher bei den Wolken). Jetzt theme-abhängig: dunkles Grau-Violett auf
  // hellem Hintergrund, helleres Grau-Violett auf dunklem Hintergrund -
  // bleibt dabei bewusst "nächtlich" statt bunt.
  const color = resolveDynamicColor(cfg.color, hass, "#2a2530", "#cbc4d9", hostEl);
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const count = getParticleCount(cfg.count_preset || "medium", "bats");

  const bats = getCachedRandomSet("bats", count, () => ({
    top: (Math.random() * 85).toFixed(2),
    dur: (Math.random() * 6 + 9).toFixed(2),
    delay: (Math.random() * -12).toFixed(2),
    flapDur: (Math.random() * 0.2 + 0.25).toFixed(2),
    baseOp: (Math.random() * 0.3 + 0.5).toFixed(2),
    wobble: Math.floor(Math.random() * 10) + 6,
  }));

  const batHtml = bats.map((b) => {
    const op = isHigh ? Math.max(parseFloat(b.baseOp), 0.85) : (parseFloat(b.baseOp) * opacity);
    return `
    <div class="bat" style="top:${b.top}vh; animation-duration:${b.dur}s; animation-delay:${b.delay}s; opacity:${op.toFixed(2)}; --wobble:${b.wobble}vh;">
      <svg viewBox="0 0 40 20" class="bat-wings" style="animation-duration:${b.flapDur}s;">
        <path d="M20,10 L2,0 L9,7 L0,10 L9,13 L2,20 Z" fill="${color}"/>
        <path d="M20,10 L38,0 L31,7 L40,10 L31,13 L38,20 Z" fill="${color}"/>
        <ellipse cx="20" cy="10" rx="3" ry="4" fill="${color}"/>
        <path d="M17,7 L14,3 M23,7 L26,3" stroke="${color}" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("bats-container")}
    .bat {
      position: absolute; left: -10vw; width: 40px;
      animation-name: bat-fly; animation-timing-function: linear; animation-iteration-count: infinite;
      will-change: transform;
    }
    .bat-wings {
      width: 100%; height: auto; display: block;
      animation-name: bat-flap; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate;
      transform-origin: center;
    }
    @keyframes bat-fly {
      0%   { transform: translateX(0) translateY(0); }
      25%  { transform: translateX(30vw) translateY(calc(-1 * var(--wobble))); }
      50%  { transform: translateX(60vw) translateY(var(--wobble)); }
      75%  { transform: translateX(90vw) translateY(calc(-1 * var(--wobble))); }
      100% { transform: translateX(120vw) translateY(0); }
    }
    @keyframes bat-flap {
      0% { transform: scaleY(1); }
      100% { transform: scaleY(0.4); }
    }
  `;
  return { css, html: `<div class="bats-container" aria-hidden="true">${batHtml}</div>` };
}

function renderBirdhouse(cfg, hass, hostEl) {
  // Vogelhäuschen: sitzt fest oben links (kleiner als die Eule), immer
  // sichtbar. Periodisch fliegt ein kleiner Vogel von links ins Bild,
  // "landet" kurz am Einflugloch (kurze Pause + Flügelschlag), fliegt dann
  // weiter nach rechts aus dem Bild. Nutzt dieselbe Startzeit-Technik wie
  // Weihnachtsmann/Komet/Dampflok, damit ein Neu-Rendern den Anflug nicht
  // unterbricht.
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  const interval = { low: 100, medium: 60, high: 30 }[cfg.count_preset || "medium"] || 60;
  const delaySec = periodicDelaySec(interval, "birdhouse");
  // 🎃 An Halloween: Kürbis vor dem Häuschen, Spinnwebe unterm Dach,
  // und der Vogel fliegt mit Mini-Hexenhut vorbei.
  const spooky = isHalloweenTime(cfg, hass);
  // 🎄 Weihnachten (Weihnachts-Schalter an): Schnee auf dem Dach, blinkende
  // Lichterkette unterm Dach, und der Vogel trägt eine Mini-Nikolausmütze.
  const xmas = isOwlChristmasTime(cfg, hass);
  // Anteil des Zyklus für den kompletten Anflug+Vorbeiflug (Rest ist Pause,
  // in der der Vogel unsichtbar wartet).
  const flightPct = Math.min(35, (9 / interval) * 100).toFixed(2);
  const birdFadeInPct = (parseFloat(flightPct) * 0.15).toFixed(3);
  const landPct = (flightPct * 0.4).toFixed(2);
  const leavePct = (flightPct * 0.6).toFixed(2);

  const css = `
    .birdhouse-box {
      position: fixed; top: 2vh; left: 1vw; width: 58px; height: 78px;
      pointer-events: none; z-index: 999997;
    }
    .bird-fly-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 999999; overflow: hidden;
    }
    .bird-fly-box {
      position: absolute; top: 6vh; left: -6vw; width: 30px; height: 24px;
      animation-name: bird-visit; animation-timing-function: ease-in-out; animation-iteration-count: infinite;
      animation-duration: ${interval}s; animation-delay: ${delaySec}s; will-change: transform;
    }
    @keyframes bird-visit {
      0%   { transform: translate(0, 4vh); opacity: 0; }
      ${birdFadeInPct}%   { opacity: ${finalOpacity}; }
      ${landPct}% { transform: translate(9vw, 0); opacity: ${finalOpacity}; }
      ${leavePct}% { transform: translate(9vw, 0); opacity: ${finalOpacity}; }
      ${flightPct}% { transform: translate(112vw, -3vh); opacity: ${finalOpacity}; }
      100% { transform: translate(112vw, -3vh); opacity: 0; }
    }
    .bird-wing {
      animation: bird-wing-flap 0.15s ease-in-out infinite alternate;
      transform-origin: 15px 10px;
    }
    @keyframes bird-wing-flap {
      0% { transform: scaleY(1) rotate(0deg); }
      100% { transform: scaleY(0.5) rotate(-15deg); }
    }
    ${spooky ? `
    .birdhouse-box .pk-face-glow { animation: bh-pk-flicker 1.9s steps(1) infinite; }
    @keyframes bh-pk-flicker {
      0% { opacity: 1; } 13% { opacity: 0.65; } 21% { opacity: 0.95; } 34% { opacity: 0.55; }
      45% { opacity: 1; } 61% { opacity: 0.75; } 72% { opacity: 0.5; } 84% { opacity: 0.9; } 100% { opacity: 1; }
    }` : ""}
    ${xmas ? `
    /* 🎄 Lichterkette: zwei Gruppen blinken abwechselnd (nur Deckkraft = schont den Fire TV) */
    .birdhouse-box .bh-xl-a { animation: bh-xl-blink 1.6s steps(1) infinite; }
    .birdhouse-box .bh-xl-b { animation: bh-xl-blink 1.6s steps(1) infinite; animation-delay: -0.8s; }
    @keyframes bh-xl-blink { 0% { opacity: 1; } 50% { opacity: 0.25; } 100% { opacity: 1; } }` : ""}
  `;
  const html = `
    <div class="birdhouse-box" style="opacity:${finalOpacity};" aria-hidden="true">
      <svg viewBox="0 0 58 78" style="width:100%; height:100%;">
        <g transform="translate(5.941,9.941) scale(0.8235)">
        <path d="M-6,68 Q26,58 62,68 L62,74 Q26,66 -6,74 Z" fill="#5a3d24"/>
        <path d="M4,10 L29,-6 L54,10 Z" fill="#a83a2a" stroke="#6b2015" stroke-width="2"/>
        <path d="M6,12 L52,12 L48,54 Q48,58 44,58 L14,58 Q10,58 10,54 Z" fill="#c68a3d" stroke="#6b4a2f" stroke-width="2"/>
        <circle cx="29" cy="32" r="8" fill="#3a2712"/>
        <path d="M20,44 L38,44" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/>
        <path d="M29,58 L29,64" stroke="#6b4a2f" stroke-width="3"/>
        ${spooky ? `
        <g stroke="#f2f2f6" fill="none" stroke-linecap="round" opacity="0.9">
          <path d="M51,13 L51,29 M51,13 L43,27 M51,13 L38,21 M51,13 L36,13" stroke-width="0.7"/>
          <path d="M51,18 L48.5,17.5 L46.5,15.5 L45,13" stroke-width="0.6"/>
          <path d="M51,23 L46,22.5 L42,19 L40.5,13" stroke-width="0.6"/>
        </g>
        <g transform="translate(36,51) scale(0.3)">${pumpkinShapes(true)}</g>` : ""}
        ${xmas ? `
        <path d="M5,9.5 L29,-5.5 L53,9.5" fill="none" stroke="#f8fbff" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M12,6 Q12.6,9.5 13.4,6.6 M41,3.6 Q41.8,8 42.6,4.4 M24,-2.5 Q24.6,1 25.3,-1.8" fill="none" stroke="#f8fbff" stroke-width="2" stroke-linecap="round"/>
        <path d="M-5,68.5 Q26,61 61,68.5" fill="none" stroke="#f8fbff" stroke-width="3" stroke-linecap="round"/>
        <path d="M8,13 Q14,18 20,14 Q26,19 32,14 Q38,18 44,14 Q48,17 50,13" fill="none" stroke="#2e4a2e" stroke-width="0.9"/>
        <g class="bh-xl-a">
          <circle cx="11" cy="15.6" r="1.9" fill="#ff3b3b"/><circle cx="23" cy="16.2" r="1.9" fill="#3bd16f"/>
          <circle cx="35" cy="16.2" r="1.9" fill="#ffd23f"/><circle cx="47" cy="15.4" r="1.9" fill="#3b9bff"/>
        </g>
        <g class="bh-xl-b">
          <circle cx="17" cy="16.4" r="1.9" fill="#ffd23f"/><circle cx="29" cy="15.8" r="1.9" fill="#ff3b3b"/>
          <circle cx="41" cy="16.4" r="1.9" fill="#3b9bff"/>
        </g>` : ""}
        </g>
      </svg>
    </div>
    <div class="bird-fly-container" aria-hidden="true">
      <div class="bird-fly-box">
        <svg viewBox="0 0 33 24" style="width:100%; height:100%; overflow:visible;">
          <ellipse cx="15" cy="12" rx="9" ry="6.5" fill="#4a90d9"/>
          <circle cx="24" cy="9" r="4.5" fill="#4a90d9"/>
          <path d="M28,8 L32,9 L28,11 Z" fill="#e8952a"/>
          <circle cx="25" cy="8" r="1" fill="#1a1a1a"/>
          <path class="bird-wing" d="M15,10 Q6,4 3,12 Q9,14 15,10 Z" fill="#3a7ab8"/>
          ${spooky ? `
          <path d="M20.5,5.5 L23,-4 Q24,-7 19,-8 Q26,-7.5 25.5,-3 L27.5,5.5 Z" fill="#1f1a2a" stroke="#000" stroke-width="0.6"/>
          <path d="M21,3.6 L27,3.6 L27.3,5.2 L20.7,5.2 Z" fill="#8a2a8a"/>
          <ellipse cx="24" cy="5.6" rx="5.6" ry="1.3" fill="#1f1a2a" stroke="#000" stroke-width="0.5"/>` : ""}
          ${xmas ? `
          <path d="M20.3,5.6 Q21.5,-1.5 26.5,-2.2 Q30.6,-2.4 31.6,2.2 Q29.6,0.6 27.6,1.6 L27.8,5.6 Z" fill="#d32f2f" stroke="#8e1a1a" stroke-width="0.5"/>
          <circle cx="31.6" cy="2.6" r="1.5" fill="#ffffff"/>
          <rect x="19.6" y="4.4" width="8.8" height="2.4" rx="1.2" fill="#ffffff"/>` : ""}
        </svg>
      </div>
    </div>
  `;
  return { css, html };
}

function renderMoon(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;

  // 🎃 An Halloween: der Mond behält seine echte Phase, wird aber orange.
  const now = new Date();
  // 🌕 Supermond = etwas größer, 🔴 Mondfinsternis = rötlich (hat Vorrang
  // vor Halloween, kommt ja nur alle paar Jahre). Nur Größe und Farbe,
  // kein neues Teil = keine Extra-Last.
  const look = cfg._moonLook !== undefined ? cfg._moonLook : moonLook(now);
  const eclipse = look === "total" || look === "partial";
  const halloweenMoon = !eclipse && isHalloweenTime(cfg, hass);
  const phase = getMoonPhase(now);
  // Bei einer Finsternis ist immer Vollmond (die Mittelwert-Phase kann
  // ein paar Stunden daneben liegen, darum hier fest)
  const lightPath = eclipse ? "full" : moonPhasePath(29, 39, 24, phase);
  const litFill = look === "total" ? "#b5523a" : look === "partial" ? "#d9906e"
    : halloweenMoon ? "#f5a142" : "#f0e6c8";

  // Der unbeleuchtete Mondteil braucht auf hellem und dunklem Hintergrund
  // unterschiedliche Farben: auf Dunkel darf er kräftig dunkel sein (wirkt
  // wie ein echter Nachthimmel-Mond), auf Hell würde dieselbe Farbe wie
  // ein unpassender dunkler Fleck wirken - dort lieber ein dezentes,
  // helles Grau mit dunklerem Rand zur Abgrenzung.
  const dark = isDarkModeActive(hass, hostEl);
  const unlitFill = dark ? "#2a3a4a" : "#d8dce0";
  const unlitStroke = dark ? "#5a6a7a" : "#a8b0b8";

  const css = `
    .moon-container {
      position: fixed; top: 2vh; right: 1vw; width: 58px; height: 78px;
      pointer-events: none; z-index: 999998;
    }
    .moon-glow {
      animation: moon-glow-pulse 6s ease-in-out infinite;
    }
    @keyframes moon-glow-pulse {
      0%, 100% { opacity: 0.75; }
      50% { opacity: 1; }
    }
  `;

  // Fünf Krater über die ganze Mondscheibe verteilt - werden per
  // clipPath auf den jeweils beleuchteten Bereich begrenzt, damit sie
  // bei jeder Phase (nicht nur Vollmond) nur dort auftauchen, wo gerade
  // wirklich Licht drauf fällt.
  const craterStyle = look === "total"
    ? `fill="#97402c" stroke="#7a3122" stroke-width="0.7"`
    : look === "partial"
    ? `fill="#c07656" stroke="#a35f43" stroke-width="0.7"`
    : halloweenMoon
    ? `fill="#d9822b" stroke="#b8651a" stroke-width="0.7"`
    : `fill="#cfbf8c" stroke="#b09d68" stroke-width="0.7"`;
  const cratersSvg = `
    <circle cx="20" cy="29" r="4" ${craterStyle}/>
    <circle cx="37" cy="44" r="3" ${craterStyle}/>
    <circle cx="25" cy="50" r="2.4" ${craterStyle}/>
    <circle cx="41" cy="29" r="2.2" ${craterStyle}/>
    <circle cx="14" cy="41" r="2" ${craterStyle}/>
    <circle cx="45" cy="40" r="2.3" ${craterStyle}/>
    <circle cx="31" cy="34" r="1.6" ${craterStyle}/>
  `;

  let moonSvg;
  if (lightPath === null) {
    // Neumond: fast nichts zu sehen, nur der dunkle Umriss - realistisch.
    moonSvg = `<circle cx="29" cy="39" r="24" fill="${unlitFill}" stroke="${unlitStroke}" stroke-width="1"/>`;
  } else if (lightPath === "full") {
    moonSvg = `
      ${halloweenMoon ? `<circle cx="29" cy="39" r="31" fill="#ff8a1e" opacity="0.18"/><circle cx="29" cy="39" r="27.5" fill="#ff8a1e" opacity="0.22"/>` : ""}
      ${eclipse ? `<circle cx="29" cy="39" r="29" fill="#c4583a" opacity="${look === "total" ? 0.22 : 0.14}"/>` : ""}
      <circle cx="29" cy="39" r="24" fill="${litFill}" stroke="${halloweenMoon ? "#c96a1a" : eclipse ? "#8a3a28" : unlitStroke}" stroke-width="1"/>
      ${look === "partial" ? `<defs><clipPath id="moon-disc-clip"><circle cx="29" cy="39" r="24"/></clipPath></defs>
      <circle cx="3" cy="20" r="30" fill="#5a2418" opacity="0.5" clip-path="url(#moon-disc-clip)"/>` : ""}
      ${cratersSvg}
    `;
  } else {
    moonSvg = `
      <defs>
        <clipPath id="moon-light-clip">
          <path d="${lightPath}"/>
        </clipPath>
      </defs>
      <circle cx="29" cy="39" r="24" fill="${unlitFill}" stroke="${unlitStroke}" stroke-width="1"/>
      <path d="${lightPath}" fill="${litFill}"/>
      <g clip-path="url(#moon-light-clip)">
        ${cratersSvg}
      </g>
    `;
  }

  const html = `
    <div class="moon-container" style="opacity:${finalOpacity};${look === "super" ? " width:67px; height:90px;" : ""}" aria-hidden="true">
      <svg viewBox="0 0 58 78" style="width:100%; height:100%; overflow:visible;">
        <g transform="translate(-4.143,-12.571) scale(1.1429)">
        <g class="moon-glow">
          ${moonSvg}
        </g>
        </g>
      </svg>
    </div>
  `;
  return { css, html };
}

function renderSun(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;

  const css = `
    .sun-container {
      position: fixed; top: 2vh; right: 1vw; width: 58px; height: 78px;
      pointer-events: none; z-index: 999998;
    }
    .sun-halo {
      animation: sun-glow 4s ease-in-out infinite;
    }
    .sun-core {
      animation: sun-pulse 4s ease-in-out infinite;
      transform-box: fill-box; transform-origin: center;
    }
    @keyframes sun-glow {
      0%, 100% { opacity: 0.75; }
      50% { opacity: 1; }
    }
    @keyframes sun-pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.04); }
    }
  `;

  // Lichtschein bewusst per Farbverlauf statt Weichzeichner-Filter:
  // Filter können auf schwächeren Browsern (z. B. Fire TV) ein
  // sichtbares Rechteck um die Figur erzeugen.
  const html = `
    <div class="sun-container" style="opacity:${finalOpacity};" aria-hidden="true">
      <svg viewBox="0 0 58 78" style="width:100%; height:100%;">
        <g transform="translate(0,-7) scale(1)">
        <defs>
          <radialGradient id="sun-halo-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffd93d" stop-opacity="0.9"/>
            <stop offset="55%" stop-color="#ffc233" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#ffb020" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="sun-core-grad" cx="42%" cy="40%" r="65%">
            <stop offset="0%" stop-color="#fff4b0"/>
            <stop offset="55%" stop-color="#ffcb3d"/>
            <stop offset="100%" stop-color="#f5a623"/>
          </radialGradient>
        </defs>
        <circle class="sun-halo" cx="29" cy="39" r="28" fill="url(#sun-halo-grad)"/>
        <circle class="sun-core" cx="29" cy="39" r="16" fill="url(#sun-core-grad)" stroke="#d98a1a" stroke-width="2"/>
        </g>
      </svg>
    </div>
  `;
  return { css, html };
}

function renderOwl(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  // 🎃 An Halloween trägt die Eule einen Hexenhut (dreht sich mit dem Kopf).
  const witchHat = isHalloweenTime(cfg, hass);
  // 🎄 Weihnachts-Schalter an: Nikolausmütze (dreht sich mit dem Kopf), kleiner Schneehaufen auf dem Ast.
  const santaHat = isOwlChristmasTime(cfg, hass);

  const css = `
    .owl-container {
      position: fixed; top: 2vh; left: 1vw; width: 58px; height: 78px;
      pointer-events: none; z-index: 999999;
    }
    .owl-head {
      animation: owl-turn 9s ease-in-out infinite;
      transform-box: fill-box; transform-origin: 50% 62%;
    }
    .owl-body {
      animation: owl-breathe 4s ease-in-out infinite;
      transform-box: fill-box; transform-origin: 50% 72%;
    }
    .owl-eye-lid.left {
      animation: owl-blink-left 9s ease-in-out infinite;
      transform-origin: center;
      transform-box: fill-box;
    }
    .owl-eye-lid.right {
      animation: owl-blink-right 9s ease-in-out infinite;
      transform-origin: center;
      transform-box: fill-box;
    }
    @keyframes owl-turn {
      0%, 40% { transform: rotate(0deg); }
      50% { transform: rotate(-8deg); }
      60%, 90% { transform: rotate(0deg); }
      95% { transform: rotate(6deg); }
      100% { transform: rotate(0deg); }
    }
    @keyframes owl-breathe {
      0%, 100% { transform: scale(1, 1); }
      50% { transform: scale(1.02, 0.98); }
    }
    @keyframes owl-blink-left {
      0%, 18%, 26%, 100% { transform: scaleY(0); }
      22% { transform: scaleY(1); }
    }
    @keyframes owl-blink-right {
      0%, 58%, 66%, 100% { transform: scaleY(0); }
      62% { transform: scaleY(1); }
    }
  `;
  const html = `
    <div class="owl-container" style="opacity:${finalOpacity};" aria-hidden="true">
      <svg viewBox="0 0 58 78" style="width:100%; height:100%; overflow:visible;">
        <g transform="translate(1,2.133) scale(0.4667)">
        <path d="M92,10 A14,14 0 1,0 92,38 A11,11 0 1,1 92,10 Z" fill="#f4ecd8" opacity="0.8"/>
        <path d="M0,112 Q60,102 120,112 L120,120 Q60,110 0,120 Z" fill="#5a3d24"/>
        <path d="M14,108 L4,100 M100,108 L112,100" stroke="#5a3d24" stroke-width="3" stroke-linecap="round"/>
        ${santaHat ? `<path d="M2,111.5 Q60,100.5 118,111.5" fill="none" stroke="#f8fbff" stroke-width="4" stroke-linecap="round"/>` : ""}
        <g class="owl-body">
          <path d="M28,58 Q16,78 24,103 Q30,105 36,98 Q32,78 38,60 Z" fill="#5a3d24"/>
          <path d="M92,58 Q104,78 96,103 Q90,105 84,98 Q88,78 82,60 Z" fill="#5a3d24"/>
          <ellipse cx="60" cy="82" rx="32" ry="30" fill="#6b4a2f"/>
          <ellipse cx="60" cy="88" rx="20" ry="22" fill="#8a6238"/>
          <path d="M48,74 L60,82 L72,74 M46,84 L60,92 L74,84 M48,96 L60,104 L72,96"
                fill="none" stroke="#6b4a2f" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M50,110 L46,118 M50,110 L50,120 M50,110 L54,118
                    M70,110 L66,118 M70,110 L70,120 M70,110 L74,118"
                stroke="#e8952a" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <g class="owl-head">
          <path d="M40,24 L32,4 L48,20 Z" fill="#5a3d24"/>
          <path d="M80,24 L88,4 L72,20 Z" fill="#5a3d24"/>
          <circle cx="60" cy="47" r="28" fill="#8a6238"/>
          <circle cx="48" cy="46" r="13" fill="#f4ead9"/>
          <circle cx="72" cy="46" r="13" fill="#f4ead9"/>
          <circle cx="48" cy="46" r="8" fill="#e8952a"/>
          <circle cx="72" cy="46" r="8" fill="#e8952a"/>
          <circle cx="48" cy="46" r="4" fill="#1a1a1a"/>
          <circle cx="72" cy="46" r="4" fill="#1a1a1a"/>
          <circle cx="46" cy="43" r="1.6" fill="#ffffff"/>
          <circle cx="70" cy="43" r="1.6" fill="#ffffff"/>
          <circle class="owl-eye-lid left" cx="48" cy="46" r="13" fill="#8a6238"/>
          <circle class="owl-eye-lid right" cx="72" cy="46" r="13" fill="#8a6238"/>
          <path d="M54,56 L66,56 L60,66 Z" fill="#e8952a"/>
          ${witchHat ? `
          <path d="M40,22 L56,-22 Q60,-30 74,-26 Q62,-22 66,-12 L80,22 Z" fill="#1f1a2a" stroke="#000" stroke-width="2"/>
          <path d="M43,15 L77,15 L79,21 L41,21 Z" fill="#8a2a8a"/>
          <rect x="56" y="14" width="8" height="8" fill="#ffd23f" stroke="#a87a10" stroke-width="1"/>
          <ellipse cx="60" cy="22" rx="32" ry="6" fill="#1f1a2a" stroke="#000" stroke-width="2"/>` : ""}
          ${santaHat ? `
          <path d="M29,24 Q32,-8 63,-14 Q88,-16 93,8 Q87,5 83,11 L91,24 Z" fill="#d32f2f" stroke="#8e1a1a" stroke-width="2"/>
          <circle cx="92" cy="10" r="7" fill="#ffffff" stroke="#d8dde3" stroke-width="1.2"/>
          <rect x="27" y="17" width="66" height="11" rx="5.5" fill="#ffffff" stroke="#d8dde3" stroke-width="1.2"/>` : ""}
        </g>
        </g>
      </svg>
    </div>
  `;
  return { css, html };
}

function renderBee(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const count = getParticleCount(cfg.count_preset || "medium", "bee");

  const bees = getCachedRandomSet("bee", count, () => ({
    top: (Math.random() * 80).toFixed(2),
    dur: (Math.random() * 8 + 14).toFixed(2),
    delay: (Math.random() * -20).toFixed(2),
    wobble: Math.floor(Math.random() * 14) + 6,
    baseOp: (Math.random() * 0.2 + 0.75).toFixed(2),
  }));

  const beeHtml = bees.map((b) => {
    const op = isHigh ? Math.max(parseFloat(b.baseOp), 0.9) : (parseFloat(b.baseOp) * opacity);
    return `
    <div class="bee" style="top:${b.top}vh; animation-duration:${b.dur}s; animation-delay:${b.delay}s; opacity:${op.toFixed(2)}; --wobble:${b.wobble}vh;">
      <svg viewBox="0 0 34 26" preserveAspectRatio="xMidYMid meet">
        <ellipse class="bee-wing" cx="13" cy="6" rx="8" ry="5" fill="#eef6ff" opacity="0.85" stroke="#c3d6ea" stroke-width="0.6"/>
        <ellipse class="bee-wing" cx="27" cy="6" rx="8" ry="5" fill="#eef6ff" opacity="0.85" stroke="#c3d6ea" stroke-width="0.6"/>
        <ellipse cx="20" cy="14" rx="11" ry="8" fill="#2a1a05"/>
        <rect x="12" y="10" width="4" height="8" fill="#f5c518"/>
        <rect x="20" y="10" width="4" height="8" fill="#f5c518"/>
        <rect x="28" y="10" width="3" height="8" fill="#f5c518"/>
        <circle cx="9" cy="14" r="4" fill="#1a1a1a"/>
      </svg>
    </div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("bee-container")}
    .bee {
      position: absolute; left: -8vw; width: 34px;
      animation-name: bee-zigzag; animation-timing-function: linear; animation-iteration-count: infinite;
      will-change: transform;
    }
    .bee-wing {
      animation: bee-wing-flap 0.12s ease-in-out infinite alternate;
      transform-origin: 20px 9px;
    }
    @keyframes bee-zigzag {
      0%   { transform: translateX(0) translateY(0); }
      20%  { transform: translateX(24vw) translateY(calc(-1 * var(--wobble))); }
      40%  { transform: translateX(48vw) translateY(var(--wobble)); }
      60%  { transform: translateX(72vw) translateY(calc(-0.6 * var(--wobble))); }
      80%  { transform: translateX(96vw) translateY(var(--wobble)); }
      100% { transform: translateX(120vw) translateY(0); }
    }
    @keyframes bee-wing-flap {
      0% { transform: scaleY(1); }
      100% { transform: scaleY(0.55); }
    }
  `;
  return { css, html: `<div class="bee-container" aria-hidden="true">${beeHtml}</div>` };
}

// Verbesserung: erzeugt ein verzweigtes Eisblumen-/Raureif-Muster
// mathematisch (wie schon beim Spinnennetz), das von einer Ecke (0,0)
// diagonal ins Bild hineinwächst - Hauptäste mit kleinen Seitenzweigen.

function renderClouds(cfg, hass, hostEl) {
  // Verbesserung (Bugfix): Wolken waren fest hellgrau/weiß - auf einem
  // hellen Theme-Hintergrund praktisch unsichtbar. Jetzt wie die anderen
  // Wetter-Effekte theme-abhängig: dunkles Grau auf hellem Hintergrund,
  // helles Grau auf dunklem Hintergrund.
  const color = resolveDynamicColor(cfg.color, hass, "#57626f", "#e8edf2", hostEl);
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const count = getParticleCount(cfg.count_preset || "medium", "clouds");

  const clouds = getCachedRandomSet("clouds", count, (_, i) => {
    // Verbesserung: Zeit-Versatz gleichmäßig über den Zyklus verteilt
    // (Basis-Position nach Index) statt komplett zufällig - sonst können
    // sich alle Wolken zufällig häufen und es entstehen Lücken ganz ohne
    // sichtbare Wolke. Etwas Zufalls-Jitter obendrauf, damit es trotzdem
    // nicht "maschinell" gleichmäßig aussieht.
    const jitter = Math.random() * 12 - 6;
    return {
      top: (Math.random() * 82).toFixed(2),
      scale: (Math.random() * 0.7 + 0.7).toFixed(2),
      dur: (Math.random() * 40 + 60).toFixed(2),
      delay: (-(i / count) * 85 + jitter).toFixed(2),
      baseOp: (Math.random() * 0.18 + 0.28).toFixed(2),
    };
  });

  const cloudHtml = clouds.map((c) => {
    const op = isHigh ? Math.max(parseFloat(c.baseOp), 0.65) : (parseFloat(c.baseOp) * opacity);
    return `<div class="cloud" style="top:${c.top}vh; transform:scale(${c.scale}); animation-duration:${c.dur}s; animation-delay:${c.delay}s; opacity:${op.toFixed(2)};"><div class="cloud-puff" style="background:${color}; box-shadow: 6vw 1vh 0 -1vh ${color}, -5vw 1.5vh 0 -1.5vh ${color}, 3vw -1vh 0 -0.5vh ${color};"></div></div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("clouds-container")}
    /* ⚡ Sparsam: die Unschärfe sitzt auf dem INNEREN Teil (.cloud-puff).
       So wird sie nur einmal gemalt und die Wolke danach nur noch
       verschoben. Saß sie auf dem bewegten Teil selbst, musste die Grafik
       sie bei jedem Bild neu rechnen (teuer auf dem Fire TV). Gleiche Optik. */
    .cloud {
      position: absolute; left: -30vw; width: 22vw; height: 8vh;
      animation-name: cloud-drift; animation-timing-function: linear; animation-iteration-count: infinite;
      will-change: transform;
    }
    .cloud-puff { position: absolute; inset: 0; border-radius: 50%; filter: blur(4px); }
    @keyframes cloud-drift {
      0% { transform: translateX(0) scale(var(--s, 1)); }
      100% { transform: translateX(160vw) scale(var(--s, 1)); }
    }
  `;
  return { css, html: `<div class="clouds-container" aria-hidden="true">${cloudHtml}</div>` };
}

function renderWishStar(cfg, hass, hostEl) {
  const color = resolveDynamicColor(cfg.color, hass, "#1a1a2e", "#ffffff", hostEl);
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const peak = isHigh ? 1 : Math.max(opacity, 0.5);
  const pos = cfg._wishstarPos || { top: 30, left: 50 };

  const css = `
    .wishstar {
      position: fixed; top: ${pos.top.toFixed(2)}vh; left: ${pos.left.toFixed(2)}vw; width: 70px; height: 70px;
      pointer-events: none; z-index: 9999;
      animation: wishstar-flash 3s ease-in-out 1 forwards;
      will-change: opacity, transform;
    }
    .wishstar-halo {
      position: absolute; inset: 0; border-radius: 50%;
      background: radial-gradient(circle, ${color} 0%, ${color}99 30%, transparent 72%);
      filter: blur(5px);
    }
    .wishstar-ray {
      position: absolute; top: 50%; left: 50%; filter: blur(2.5px); opacity: 0.55;
    }
    .wishstar-ray.v { width: 2.5px; height: 100%; background: linear-gradient(${color}, transparent 38%, transparent 62%, ${color}); transform: translate(-50%, -50%); }
    .wishstar-ray.h { width: 100%; height: 2.5px; background: linear-gradient(90deg, ${color}, transparent 38%, transparent 62%, ${color}); transform: translate(-50%, -50%); }
    .wishstar-core {
      position: absolute; top: 50%; left: 50%; width: 16px; height: 16px; margin: -8px;
      border-radius: 50%; background: #ffffff;
      box-shadow: 0 0 14px 5px ${color};
    }
    @keyframes wishstar-flash {
      0% { opacity: 0; transform: scale(0.3); }
      30% { opacity: ${peak}; transform: scale(1.2); }
      55% { opacity: ${peak}; transform: scale(1); }
      100% { opacity: 0; transform: scale(0.3); }
    }
  `;
  const html = `
    <div class="wishstar" aria-hidden="true">
      <div class="wishstar-halo"></div>
      <div class="wishstar-ray v"></div>
      <div class="wishstar-ray h"></div>
      <div class="wishstar-core"></div>
    </div>
  `;
  return { css, html };
}

// Funkel-Ablauf der Sterne, gemeinsam für den Nachthimmel (Wetter) und die
// Funkelsterne unter den Eiszapfen (Jahreszeiten → Winter).
const STAR_TELEPORT_KEYFRAMES = `
    /* Ein einziges gemeinsames Keyframe für ALLE Sterne. Sanft aufblitzen
       (4%), lange ruhig halten (14%), sanft verblassen (3%), dann in
       einem winzigen 0,4%-Fenster mit Deckkraft explizit auf 0 vor UND
       nach dem Sprung lautlos zur nächsten Position (translate) springen. */
    @keyframes star-teleport-cycle {
      0%     { opacity: 0; transform: translate(0,0) scale(0.3); }
      4%     { opacity: var(--peak); transform: translate(0,0) scale(1.1); }
      18%    { opacity: var(--peak); transform: translate(0,0) scale(1); }
      21%    { opacity: 0; transform: translate(0,0) scale(0.3); }
      23.8%  { opacity: 0; transform: translate(0,0) scale(0.3); }
      24.2%  { opacity: 0; transform: translate(var(--dx2),var(--dy2)) scale(0.3); }
      25%    { opacity: 0; transform: translate(var(--dx2),var(--dy2)) scale(0.3); }
      29%    { opacity: var(--peak); transform: translate(var(--dx2),var(--dy2)) scale(1.1); }
      43%    { opacity: var(--peak); transform: translate(var(--dx2),var(--dy2)) scale(1); }
      46%    { opacity: 0; transform: translate(var(--dx2),var(--dy2)) scale(0.3); }
      48.8%  { opacity: 0; transform: translate(var(--dx2),var(--dy2)) scale(0.3); }
      49.2%  { opacity: 0; transform: translate(var(--dx3),var(--dy3)) scale(0.3); }
      50%    { opacity: 0; transform: translate(var(--dx3),var(--dy3)) scale(0.3); }
      54%    { opacity: var(--peak); transform: translate(var(--dx3),var(--dy3)) scale(1.1); }
      68%    { opacity: var(--peak); transform: translate(var(--dx3),var(--dy3)) scale(1); }
      71%    { opacity: 0; transform: translate(var(--dx3),var(--dy3)) scale(0.3); }
      73.8%  { opacity: 0; transform: translate(var(--dx3),var(--dy3)) scale(0.3); }
      74.2%  { opacity: 0; transform: translate(var(--dx4),var(--dy4)) scale(0.3); }
      75%    { opacity: 0; transform: translate(var(--dx4),var(--dy4)) scale(0.3); }
      79%    { opacity: var(--peak); transform: translate(var(--dx4),var(--dy4)) scale(1.1); }
      93%    { opacity: var(--peak); transform: translate(var(--dx4),var(--dy4)) scale(1); }
      96%    { opacity: 0; transform: translate(var(--dx4),var(--dy4)) scale(0.3); }
      98.8%  { opacity: 0; transform: translate(var(--dx4),var(--dy4)) scale(0.3); }
      99.2%  { opacity: 0; transform: translate(0,0) scale(0.3); }
      100%   { opacity: 0; transform: translate(0,0) scale(0.3); }
    }
`;

function renderStars(cfg, hass, hostEl) {
  // Sterne "teleportieren" zwischen 4 zufälligen Positionen, unsichtbar
  // während des Sprungs (Deckkraft VOR und NACH dem Sprung explizit auf 0
  // gehalten, damit der Browser die Bewegung nicht mit-interpoliert).
  //
  // Verbesserung (Ressourcen): Die Position läuft jetzt über
  // "transform: translate()" statt über "top"/"left". Das ist ein
  // wichtiger Unterschied: top/left-Animationen zwingen den Browser bei
  // JEDEM Bild zu einer Layout-Neuberechnung alle anderen Elemente
  // betreffend, während transform rein von der GPU zusammengesetzt wird
  // (kein Layout-Reflow). Zusätzlich teilen sich jetzt ALLE Sterne EIN
  // einziges Keyframe (vorher hatte jeder Stern sein eigenes, 25 Schritte
  // langes Keyframe) - die individuellen Positionen/Helligkeiten kommen
  // stattdessen aus CSS-Variablen pro Stern. Bei z. B. 55 Sternen spart
  // das enorm an CSS-Größe und Browser-Rechenaufwand.
  const color = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const count = getParticleCount(cfg.count_preset || "medium", "stars");
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";

  const stars = getCachedRandomSet("stars", count, () => ({
    waypoints: Array.from({ length: 4 }, () => ({
      top: (Math.random() * 85).toFixed(2),
      left: (Math.random() * 100).toFixed(2),
    })),
    size: (Math.random() * 2.5 + 2).toFixed(2),
    dur: (Math.random() * 8 + 20).toFixed(2),
    delay: (Math.random() * -28).toFixed(2),
    baseOp: (Math.random() * 0.4 + 0.55).toFixed(2),
  }));

  const starHTML = stars.map((s) => {
    const peak = isHigh
      ? Math.max(parseFloat(s.baseOp), 0.95)
      : Math.max(parseFloat(s.baseOp) * opacity, 0.35);
    const glow = (parseFloat(s.size) * 2.5).toFixed(2);
    const [p1, p2, p3, p4] = s.waypoints;
    // Jede Position wird relativ zur eigenen Startposition (top/left als
    // normale, EINMALIGE Platzierung - keine Animation) über eine
    // Verschiebung (translate) in vw/vh ausgedrückt. Da top1/left1 der
    // Basispunkt ist, ist die erste Verschiebung (0,0).
    const dx2 = (parseFloat(p2.left) - parseFloat(p1.left)).toFixed(2);
    const dy2 = (parseFloat(p2.top) - parseFloat(p1.top)).toFixed(2);
    const dx3 = (parseFloat(p3.left) - parseFloat(p1.left)).toFixed(2);
    const dy3 = (parseFloat(p3.top) - parseFloat(p1.top)).toFixed(2);
    const dx4 = (parseFloat(p4.left) - parseFloat(p1.left)).toFixed(2);
    const dy4 = (parseFloat(p4.top) - parseFloat(p1.top)).toFixed(2);
    const vars = `--peak:${peak}; --dx2:${dx2}vw; --dy2:${dy2}vh; --dx3:${dx3}vw; --dy3:${dy3}vh; --dx4:${dx4}vw; --dy4:${dy4}vh;`;
    return `<div class="star" style="top:${p1.top}vh; left:${p1.left}vw; width:${s.size}px; height:${s.size}px; background:${color}; box-shadow: 0 0 ${glow}px ${color}, 0 0 1.5px rgba(160,160,160,0.9); animation-duration:${s.dur}s; animation-delay:${s.delay}s; ${vars}"></div>`;
  }).join("\n");

  const css = `
    ${overlayBaseCss("stars-container")}
    .star {
      position: absolute; border-radius: 50%;
      animation-name: star-teleport-cycle; animation-timing-function: linear; animation-iteration-count: infinite;
      will-change: opacity, transform;
    }
    ${STAR_TELEPORT_KEYFRAMES}
  `;
  return { css, html: `<div class="stars-container" aria-hidden="true">${starHTML}</div>` };
}

const BIRTHDAY_TEXT_TOP_MAX = 600;

function birthdayTextTop(cfg) {
  const v = Number(cfg.birthday_text_top);
  if (cfg.birthday_text_top === undefined || cfg.birthday_text_top === "" || !Number.isFinite(v)) return 26;
  return Math.min(BIRTHDAY_TEXT_TOP_MAX, Math.max(0, Math.round(v)));
}

function renderBirthday(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";

  const balloonCount = getParticleCount(cfg.count_preset || "medium", "balloons");
  const balloons = spreadSample(BALLOONS, balloonCount);
  const balloonHTML = balloons.map((b) => `
    <div class="bday-balloon-wrapper" style="left:${b.l}vw; animation-duration:${b.dur}s; animation-delay:${b.d}s; opacity:${opacity};">
      <div class="bday-balloon" style="width:${b.size}px; height:${(b.size * 1.6)}px; color:${b.color};">
        ${BALLOON_SVG}
      </div>
    </div>
  `).join("\n");

  const confettiColors = ["#ff4b4b", "#ffb703", "#8ecae6", "#06d6a0", "#f72585", "#ffd60a"];
  const confettiCount = getParticleCount(cfg.count_preset || "medium", "confetti");
  const confetti = getCachedRandomSet("birthday-confetti", confettiCount, () => ({
    l: (Math.random() * 100).toFixed(2),
    size: (Math.random() * 6 + 5).toFixed(1),
    dur: (Math.random() * 3 + 3).toFixed(2),
    delay: (Math.random() * -6).toFixed(2),
    color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
    baseOp: (Math.random() * 0.3 + 0.6).toFixed(2),
  }));
  const confettiHtml = confetti.map((c) => {
    const op = isHigh ? Math.max(parseFloat(c.baseOp), 0.9) : (parseFloat(c.baseOp) * opacity);
    return `<div class="confetti-piece" style="left:${c.l}vw; width:${c.size}px; height:${(c.size * 0.6).toFixed(1)}px; background:${c.color}; animation-duration:${c.dur}s; animation-delay:${c.delay}s; opacity:${op.toFixed(2)};"></div>`;
  }).join("\n");

  const text = (cfg.birthday_text && cfg.birthday_text.trim()) || "Happy Birthday!";
  const safeText = escapeHtml(text);
  // Höhe des Schriftzugs: Abstand in Pixeln vom oberen Rand (Standard 26 =
  // direkt unter der Wimpelkette). Kaputte Werte fallen auf den Standard zurück.
  const textTop = birthdayTextTop(cfg);
  const flagColors = ["#ff4b4b", "#ffb703", "#8ecae6", "#06d6a0", "#f72585"];
  let flagsHtml = "";
  const flagCount = 16;
  for (let i = 0; i < flagCount; i++) {
    const left = (i / (flagCount - 1)) * 100;
    const color = flagColors[i % flagColors.length];
    flagsHtml += `<div class="banner-flag" style="left:${left}%; background:${color};"></div>`;
  }

  const css = `
    .bday-balloons-container, .confetti-container {
      position: fixed; top: 0; left: 50%; transform: translateX(-50%);
      width: 100vw; height: 100vh; pointer-events: none; z-index: 9999; overflow: hidden;
    }
    .bday-balloon-wrapper { position:absolute; bottom:-20%; animation:bday-balloon-rise linear infinite; will-change: transform; }
    .bday-balloon { display:flex; align-items:center; justify-content:center; }
    .bday-balloon svg { width:100%; height:100%; filter:drop-shadow(2px 4px 6px rgba(0,0,0,0.25)); }
    @keyframes bday-balloon-rise { 0% { transform: translateY(10vh); } 100% { transform: translateY(-120vh); } }

    .confetti-piece {
      position: absolute; top: -5%;
      animation-name: confetti-fall; animation-timing-function: linear; animation-iteration-count: infinite;
      will-change: transform;
    }
    @keyframes confetti-fall {
      0%   { transform: translateY(0) rotate(0deg); }
      100% { transform: translateY(115vh) rotate(540deg); }
    }

    .birthday-banner {
      position: fixed; top: 0; left: 0; width: 100vw; height: 60px;
      pointer-events: none; z-index: 9999;
    }
    .banner-string {
      position: absolute; top: 8px; left: 0; width: 100%; height: 1px;
      background: rgba(255,255,255,0.4);
    }
    .banner-flag {
      position: absolute; top: 8px; width: 16px; height: 20px;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      animation: banner-flag-sway 2.4s ease-in-out infinite;
      transform-origin: top center;
    }
    @keyframes banner-flag-sway {
      0%, 100% { transform: rotate(-4deg); }
      50% { transform: rotate(4deg); }
    }
    .banner-text {
      position: absolute; top: 26px; left: 50%; transform: translateX(-50%);
      font-size: 28px; font-weight: 800; color: #ffffff;
      text-shadow: 0 0 8px rgba(0,0,0,0.5), 2px 2px 0 #ff4b4b, -2px -2px 0 #06d6a0;
      font-family: system-ui, -apple-system, sans-serif;
      white-space: nowrap;
      animation: banner-bounce 2s ease-in-out infinite;
    }
    @keyframes banner-bounce {
      0%, 100% { transform: translateX(-50%) translateY(0); }
      50% { transform: translateX(-50%) translateY(-4px); }
    }
  `;
  // Welche Bestandteile angezeigt werden, wird im Editor angekreuzt.
  // Ohne gesetzten Wert ist alles an (wie bisher), damit bestehende
  // Konfigurationen unverändert aussehen.
  const showBalloons = cfg.birthday_balloons !== false;
  const showConfetti = cfg.birthday_confetti !== false;
  const showBanner = cfg.birthday_banner !== false;
  const showLights = cfg.birthday_lights !== false;

  const lightsPart = showLights ? renderLights(cfg, hass, hostEl) : null;

  const html = `
    ${showBalloons ? `<div class="bday-balloons-container" aria-hidden="true">${balloonHTML}</div>` : ""}
    ${showConfetti ? `<div class="confetti-container" aria-hidden="true">${confettiHtml}</div>` : ""}
    ${showBanner ? `
    <div class="birthday-banner" aria-hidden="true">
      <div class="banner-string"></div>
      ${flagsHtml}
      <div class="banner-text" style="top:${textTop}px;">${safeText}</div>
    </div>` : ""}
    ${lightsPart ? lightsPart.html : ""}
  `;
  return { css: css + (lightsPart ? "\n" + lightsPart.css : ""), html };
}

/* ============================== HALLOWEEN ============================== */

// 🎃 Kürbisse mit flackerndem Kerzenlicht. Stehen fest unten in den Ecken
// (links und rechts), damit sie nicht mitten im Bild stören. Das Flackern
// läuft endlos und unregelmäßig - pro Kürbis mit eigener Dauer, damit
// nicht alle im Gleichtakt zucken.
const PUMPKIN_SPOTS = [
  { side: "left", pos: 1, size: 66, flicker: 1.9, delay: -0.3 },
  { side: "right", pos: 1, size: 70, flicker: 2.3, delay: -1.1 },
  { side: "right", pos: 7, size: 50, flicker: 1.6, delay: -0.7 },
  { side: "left", pos: 6.5, size: 48, flicker: 2.1, delay: -1.6 },
  { side: "right", pos: 12, size: 40, flicker: 1.8, delay: -0.2 },
  { side: "left", pos: 11, size: 38, flicker: 2.5, delay: -0.9 },
  { side: "right", pos: 16, size: 34, flicker: 2.0, delay: -1.3 },
];

// Gesicht: große Dreiecks-Augen, Nase, breiter Mund mit zwei Zähnen.
// Wird zweimal gezeichnet - dunkel mit dickem Rand, darüber gelb leuchtend.
const PUMPKIN_FACE = `
  <path d="M13,27 L26,27 L19.5,14 Z"/>
  <path d="M38,27 L51,27 L44.5,14 Z"/>
  <path d="M29,34 L35,34 L32,29 Z"/>
  <path d="M10,36 Q32,60 54,36 Q47,41 43,39 L41,45 L37,40.5 Q32,41.5 27,40.5 L23,45 L21,39 Q17,41 10,36 Z"/>
`;

// Nur die Zeichnung (ohne <svg>-Rahmen) - so passt sie auch in den Zug-Waggon.
function pumpkinShapes(face = true) {
  return `
      <path d="M30,10 Q29,2 35,0 L37,3 Q33,5 34,10 Z" fill="#4a6b22" stroke="#2e4515" stroke-width="1.2"/>
      <path d="M36,4 Q44,0 47,6 Q41,5 37,8" fill="#5f8a2a"/>
      <ellipse cx="18" cy="33" rx="15" ry="20" fill="#e8741c" stroke="#a84a0c" stroke-width="1.6"/>
      <ellipse cx="46" cy="33" rx="15" ry="20" fill="#e8741c" stroke="#a84a0c" stroke-width="1.6"/>
      <ellipse cx="32" cy="33" rx="15" ry="22" fill="#f28c28" stroke="#a84a0c" stroke-width="1.6"/>
      ${face ? `
      <g class="pk-face-dark" fill="#2a0e00" stroke="#2a0e00" stroke-width="3" stroke-linejoin="round">${PUMPKIN_FACE}</g>
      <g class="pk-face-glow" fill="#ffd23f">${PUMPKIN_FACE}</g>` : ""}`;
}

function pumpkinSvg(face = true) {
  return `<svg viewBox="0 0 64 56" style="width:100%; height:100%; overflow:visible;">${pumpkinShapes(face)}</svg>`;
}

function renderPumpkins(cfg, hass, hostEl, finalOpacity) {
  const count = { low: 3, medium: 5, high: 7 }[cfg.count_preset || "medium"] || 5;
  const sz = holidaySize(cfg);
  const spots = PUMPKIN_SPOTS.slice(0, count).map((p) => ({ ...p, size: Math.round(p.size * sz) }));
  const css = `
    .pumpkin-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; overflow: hidden;
    }
    .pumpkin { position: absolute; bottom: 0.5vh; }
    .pk-glow {
      position: absolute; left: 10%; top: 25%; width: 80%; height: 70%;
      border-radius: 50%;
      background: radial-gradient(closest-side, rgba(255,200,70,0.35), rgba(255,140,20,0) 100%);
      animation-name: pk-glow-flicker; animation-iteration-count: infinite; animation-timing-function: steps(1);
    }
    .pk-face-glow {
      animation-name: pk-flicker; animation-iteration-count: infinite; animation-timing-function: steps(1);
    }
    @keyframes pk-flicker {
      0% { opacity: 1; } 11% { opacity: 0.72; } 17% { opacity: 0.95; } 29% { opacity: 0.6; }
      36% { opacity: 1; } 52% { opacity: 0.82; } 58% { opacity: 0.55; } 64% { opacity: 0.9; }
      79% { opacity: 0.7; } 86% { opacity: 1; } 93% { opacity: 0.78; } 100% { opacity: 1; }
    }
    @keyframes pk-glow-flicker {
      0% { opacity: 0.9; } 11% { opacity: 0.5; } 17% { opacity: 0.8; } 29% { opacity: 0.35; }
      36% { opacity: 0.95; } 52% { opacity: 0.6; } 58% { opacity: 0.3; } 64% { opacity: 0.75; }
      79% { opacity: 0.45; } 86% { opacity: 1; } 93% { opacity: 0.55; } 100% { opacity: 0.9; }
    }
  `;
  const html = `
    <div class="pumpkin-container" style="opacity:${finalOpacity};" aria-hidden="true">
      ${spots.map((p) => `
        <div class="pumpkin" style="${p.side}:${p.pos}vw; width:${p.size}px; height:${Math.round(p.size * 0.875)}px;">
          <div style="position:absolute; inset:0;">
            ${pumpkinSvg(true).replace('class="pk-face-glow"', `class="pk-face-glow" style="animation-duration:${p.flicker}s; animation-delay:${p.delay}s;"`)}
          </div>
          <div class="pk-glow" style="animation-duration:${p.flicker}s; animation-delay:${p.delay}s;"></div>
        </div>`).join("")}
    </div>`;
  return { css, html };
}

// 👻 Gespenst: schwebt periodisch von links nach rechts durchs Bild.
// Etwa in der Mitte bleibt es kurz stehen, dreht sich um und ruft "Buh!".
// Startzeit wie bei allen Figuren aus der absoluten Uhrzeit (übersteht
// jedes Neu-Rendern), alle Zwischenschritte als Anteil der Flugdauer.
function renderGhost(cfg, hass, hostEl, finalOpacity) {
  const interval = { low: 180, medium: 120, high: 70 }[cfg.count_preset || "medium"] || 120;
  const f = Math.min(30, (PERIODIC_FLIGHT_SEC.ghost / interval) * 100);
  const delaySec = periodicDelaySec(interval, "ghost");
  const at = (frac) => (f * frac).toFixed(3);

  const css = `
    .ghost-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; overflow: hidden;
    }
    .ghost-box {
      position: absolute; top: 34vh; left: -110px; width: 72px; height: 86px;
      animation: ghost-float ${interval}s linear infinite; animation-delay: ${delaySec}s; will-change: transform;
    }
    @keyframes ghost-float {
      0% { transform: translate(0, 0); }
      ${at(0.22)}% { transform: translate(calc((100vw + 220px) * 0.22), -5vh); }
      ${at(0.45)}% { transform: translate(calc((100vw + 220px) * 0.45), 1vh); }
      ${at(0.62)}% { transform: translate(calc((100vw + 220px) * 0.45), 1vh); }
      ${at(0.8)}% { transform: translate(calc((100vw + 220px) * 0.75), -4vh); }
      ${at(1)}% { transform: translate(calc(100vw + 220px), 0); }
      100% { transform: translate(calc(100vw + 220px), 0); }
    }
    .ghost-bob { width: 100%; height: 100%; animation: ghost-bob 2.6s ease-in-out infinite alternate; }
    @keyframes ghost-bob { 0% { transform: translateY(0); } 100% { transform: translateY(-9px); } }
    .ghost-turn {
      width: 100%; height: 100%;
      animation: ghost-turn ${interval}s linear infinite; animation-delay: ${delaySec}s;
    }
    @keyframes ghost-turn {
      0%, ${at(0.47)}% { transform: scaleX(1); }
      ${at(0.49)}%, ${at(0.59)}% { transform: scaleX(-1); }
      ${at(0.61)}%, 100% { transform: scaleX(1); }
    }
    .ghost-boo {
      position: absolute; left: -58px; top: -30px; width: 66px; height: 40px;
      transform-origin: 85% 100%;
      animation: ghost-boo ${interval}s linear infinite; animation-delay: ${delaySec}s;
    }
    @keyframes ghost-boo {
      0%, ${at(0.49)}% { opacity: 0; transform: scale(0.3); }
      ${at(0.51)}% { opacity: 1; transform: scale(1.12); }
      ${at(0.53)}% { opacity: 1; transform: scale(1); }
      ${at(0.58)}% { opacity: 1; transform: scale(1); }
      ${at(0.6)}%, 100% { opacity: 0; transform: scale(0.3); }
    }
  `;
  const html = `
    <div class="ghost-container" style="opacity:${finalOpacity};" aria-hidden="true">
      <div class="ghost-box">
        <div class="ghost-bob">
          <div class="ghost-turn">
            <svg viewBox="0 0 60 72" style="width:100%; height:100%; overflow:visible;">
              <path d="M8,66 L8,30 Q8,4 30,4 Q52,4 52,30 L52,66 Q47,60 42,66 Q37,72 32,66 Q27,60 22,66 Q17,72 12,66 Q10,63 8,66 Z"
                    fill="#9aa3b5" opacity="0.35" transform="translate(2,3)"/>
              <path d="M8,66 L8,30 Q8,4 30,4 Q52,4 52,30 L52,66 Q47,60 42,66 Q37,72 32,66 Q27,60 22,66 Q17,72 12,66 Q10,63 8,66 Z"
                    fill="#f7f8ff" stroke="#9aa3b5" stroke-width="1.6"/>
              <path d="M8,36 Q0,40 2,48 Q6,44 9,44" fill="#f7f8ff" stroke="#9aa3b5" stroke-width="1.4"/>
              <path d="M52,36 Q60,38 59,46 Q55,43 51,44" fill="#f7f8ff" stroke="#9aa3b5" stroke-width="1.4"/>
              <ellipse cx="25" cy="26" rx="4" ry="5.5" fill="#1a1a2a"/>
              <ellipse cx="38" cy="26" rx="4" ry="5.5" fill="#1a1a2a"/>
              <circle cx="26.3" cy="24" r="1.3" fill="#ffffff"/>
              <circle cx="39.3" cy="24" r="1.3" fill="#ffffff"/>
              <ellipse cx="32" cy="40" rx="4.5" ry="6" fill="#1a1a2a"/>
              <ellipse cx="18" cy="34" rx="3.5" ry="2" fill="#ffb3c6" opacity="0.7"/>
              <ellipse cx="45" cy="34" rx="3.5" ry="2" fill="#ffb3c6" opacity="0.7"/>
            </svg>
          </div>
          <div class="ghost-boo">
            <svg viewBox="0 0 66 40" style="width:100%; height:100%; overflow:visible;">
              <path d="M6,4 Q2,4 2,8 L2,26 Q2,30 6,30 L44,30 L56,38 L52,30 L60,30 Q64,30 64,26 L64,8 Q64,4 60,4 Z"
                    fill="#ffffff" stroke="#1a1a2a" stroke-width="1.8"/>
              <text x="33" y="23" font-size="17" font-family="Georgia, serif" font-weight="bold" fill="#1a1a2a" text-anchor="middle">Buh!</text>
            </svg>
          </div>
        </div>
      </div>
    </div>`;
  return { css, html };
}

// 🧙 Hexe auf dem Besen: fliegt periodisch von links nach rechts oben
// durchs Bild (wie der Weihnachtsmann, nur andersrum). Etwa jeder dritte
// Flug: der Hut weht ihr vom Kopf und trudelt nach unten.
function renderWitch(cfg, hass, hostEl, finalOpacity) {
  const interval = { low: 340, medium: 210, high: 100 }[cfg.count_preset || "medium"] || 210;
  const f = Math.min(30, (PERIODIC_FLIGHT_SEC.witch / interval) * 100);
  const delaySec = periodicDelaySec(interval, "witch");
  const losesHat = periodicCycle(interval, "witch") % 3 === 0;
  const at = (frac) => (f * frac).toFixed(3);

  const css = `
    .witch-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9999; overflow: hidden;
    }
    .witch-box {
      position: absolute; top: 13vh; left: -200px; width: 170px; height: 90px;
      animation: witch-fly ${interval}s linear infinite; animation-delay: ${delaySec}s; will-change: transform;
    }
    @keyframes witch-fly {
      0% { transform: translate(0, 4vh) rotate(-4deg); }
      ${at(0.25)}% { transform: translate(calc((100vw + 380px) * 0.25), -2vh) rotate(-8deg); }
      ${at(0.5)}% { transform: translate(calc((100vw + 380px) * 0.5), 3vh) rotate(-2deg); }
      ${at(0.75)}% { transform: translate(calc((100vw + 380px) * 0.75), -3vh) rotate(-9deg); }
      ${at(1)}% { transform: translate(calc(100vw + 380px), 0) rotate(-5deg); }
      100% { transform: translate(calc(100vw + 380px), 0) rotate(-5deg); }
    }
    .witch-cape { animation: witch-cape 0.5s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: 100% 0%; }
    @keyframes witch-cape { 0% { transform: rotate(0deg) scaleX(1); } 100% { transform: rotate(6deg) scaleX(0.9); } }
    ${losesHat ? `
    .witch-hat {
      transform-box: fill-box; transform-origin: center;
      animation: witch-hat-fall ${interval}s linear infinite; animation-delay: ${delaySec}s;
    }
    @keyframes witch-hat-fall {
      0%, ${at(0.4)}% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
      ${at(0.5)}% { transform: translate(-60px, 10px) rotate(-70deg); opacity: 1; }
      ${at(0.72)}% { transform: translate(-150px, 120px) rotate(-260deg); opacity: 1; }
      ${at(0.8)}% { transform: translate(-190px, 170px) rotate(-320deg); opacity: 0; }
      100% { transform: translate(-190px, 170px) rotate(-320deg); opacity: 0; }
    }` : ""}
  `;
  const html = `
    <div class="witch-container" style="opacity:${finalOpacity};" aria-hidden="true">
      <div class="witch-box">
        <svg viewBox="0 0 170 90" style="width:100%; height:100%; overflow:visible;">
          <!-- Besen -->
          <path d="M28,70 L160,52" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/>
          <path d="M30,68 Q12,62 0,58 Q4,70 2,82 Q14,78 30,74 Z" fill="#e0b450" stroke="#9a7420" stroke-width="1.5"/>
          <path d="M28,68 L6,62 M28,71 L4,70 M29,73 L6,78" stroke="#9a7420" stroke-width="1.2"/>
          <rect x="27" y="66" width="6" height="9" rx="1.5" fill="#8a2a8a" transform="rotate(-8 30 70)"/>
          <!-- Umhang -->
          <path class="witch-cape" d="M88,34 Q60,40 46,58 Q62,54 70,60 Q78,52 92,52 Z" fill="#6a2a8a" stroke="#3a1050" stroke-width="1.4"/>
          <!-- Kleid / Körper -->
          <path d="M84,30 Q76,48 80,62 L108,60 Q106,44 98,30 Z" fill="#1f1a2a" stroke="#000" stroke-width="1.4"/>
          <!-- Beine & Stiefel -->
          <path d="M98,60 L112,70" stroke="#5a2a7a" stroke-width="4" stroke-linecap="round"/>
          <path d="M110,66 L120,70 L118,74 L108,72 Z" fill="#1a1a1a"/>
          <!-- Arme zum Besen -->
          <path d="M96,38 Q110,46 120,58" stroke="#1f1a2a" stroke-width="5" stroke-linecap="round" fill="none"/>
          <circle cx="121" cy="58" r="3.5" fill="#7cc04a" stroke="#3f7a1f" stroke-width="1"/>
          <!-- Kopf -->
          <path d="M84,22 Q78,30 80,40 M86,24 Q82,32 84,40" stroke="#ff8a1e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <circle cx="92" cy="22" r="9.5" fill="#7cc04a" stroke="#3f7a1f" stroke-width="1.4"/>
          <path d="M100,22 L106,25 L100,26 Z" fill="#7cc04a" stroke="#3f7a1f" stroke-width="1"/>
          <circle cx="96" cy="20" r="1.5" fill="#1a1a1a"/>
          <path d="M93,27 Q96,29 99,27" stroke="#1a1a1a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          <!-- Hut -->
          <g class="witch-hat">
            <ellipse cx="91" cy="14" rx="15" ry="3.5" fill="#1f1a2a" stroke="#000" stroke-width="1.2"/>
            <path d="M82,14 L88,-10 Q90,-16 80,-20 Q94,-18 96,-8 L100,14 Z" fill="#1f1a2a" stroke="#000" stroke-width="1.2"/>
            <path d="M83.5,10 L99,10 L99.5,13 L83,13 Z" fill="#8a2a8a"/>
            <rect x="89" y="9.5" width="4" height="4" fill="#ffd23f"/>
          </g>
        </svg>
      </div>
    </div>`;
  return { css, html };
}

// 🕸️ Spinnweben in beiden oberen Ecken, an der linken hängt eine kleine
// Spinne, die sich gemütlich auf und ab bewegt.
function renderHalloweenWebs(cfg, hass, hostEl, finalOpacity) {
  const webColor = resolveDynamicColor(cfg.color, hass, "#000000", "#ffffff", hostEl);
  const webSvg = buildCornerWebSvg(6, 4);
  const css = `
    .hw-web-container {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 9998; overflow: hidden; color: ${webColor};
    }
    .hw-web { position: absolute; top: 0; width: 150px; height: 150px; opacity: 0.6; }
    .hw-web.right { right: 0; }
    .hw-web.left { left: 0; transform: scaleX(-1); }
    .hw-spider {
      position: absolute; top: 0; left: 96px; width: 16px; height: 16px;
      animation: hw-spider-drop 9s ease-in-out infinite; will-change: transform;
    }
    .hw-thread { position: absolute; bottom: 50%; left: 50%; width: 1px; height: 400px; background: ${webColor}; opacity: 0.6; }
    @keyframes hw-spider-drop {
      0%, 100% { transform: translateY(40px); }
      45%, 60% { transform: translateY(120px); }
    }
  `;
  const html = `
    <div class="hw-web-container" style="opacity:${finalOpacity};" aria-hidden="true">
      <svg class="hw-web right" viewBox="0 0 100 100">${webSvg}</svg>
      <svg class="hw-web left" viewBox="0 0 100 100">${webSvg}</svg>
      <div class="hw-spider">
        <div class="hw-thread"></div>
        <svg viewBox="0 0 40 40" style="position:absolute; inset:0; width:100%; height:100%; overflow:visible;">
          <path d="M14,16 Q6,10 2,4 M14,20 Q5,20 0,18 M14,24 Q6,28 2,34 M26,16 Q34,10 38,4 M26,20 Q35,20 40,18 M26,24 Q34,28 38,34"
                stroke="#111" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <ellipse cx="20" cy="22" rx="8" ry="9" fill="#111"/>
          <circle cx="20" cy="12" r="5.5" fill="#111"/>
          <circle cx="18" cy="11" r="1.4" fill="#ff7a1a"/>
          <circle cx="22" cy="11" r="1.4" fill="#ff7a1a"/>
        </svg>
      </div>
    </div>`;
  return { css, html };
}

// 🎃 Sammel-Effekt "Halloween": Kürbisse, Gespenst, Hexe, Spinnweben und
// Fledermäuse - jeder Teil im Editor einzeln an- und abwählbar.
function renderHalloween(cfg, hass, hostEl) {
  const opacity = getOpacityValue(cfg.opacity_preset || "medium");
  const isHigh = (cfg.opacity_preset || "medium") === "high";
  const finalOpacity = isHigh ? 1 : opacity;
  const parts = [];
  if (cfg.halloween_webs !== false) parts.push(renderHalloweenWebs(cfg, hass, hostEl, finalOpacity));
  if (cfg.halloween_bats !== false) parts.push(renderBats(cfg, hass, hostEl));
  if (cfg.halloween_witch !== false) parts.push(renderWitch(cfg, hass, hostEl, finalOpacity));
  if (cfg.halloween_ghost !== false) parts.push(renderGhost(cfg, hass, hostEl, finalOpacity));
  if (cfg.halloween_pumpkins !== false) parts.push(renderPumpkins(cfg, hass, hostEl, finalOpacity));
  return {
    css: parts.map((p) => p.css).join("\n"),
    html: parts.map((p) => p.html).join("\n"),
  };
}

// Sammel-Effekt "Nachthimmel": bündelt Sternschnuppen, Wunschstern und
// Komet. Welche Bestandteile laufen, wird im Editor angekreuzt. Der
// Sternenhimmel selbst gehört bewusst NICHT dazu, der kommt weiterhin
// automatisch über die Wetter-Automatik bei klarer Nacht.
function renderNightSky(cfg, hass, hostEl) {
  const parts = [];
  if (cfg.night_shooting_stars !== false) parts.push(renderShootingStars(cfg, hass, hostEl));
  if (cfg.night_wishstar !== false) parts.push(renderWishStar(cfg, hass, hostEl));
  if (cfg.night_comet !== false) parts.push(renderComet(cfg, hass, hostEl));
  return {
    css: parts.map((p) => p.css).join("\n"),
    html: parts.map((p) => p.html).join("\n"),
  };
}

// Sammel-Effekt "Eule & Vogelhäuschen": beide teilen sich denselben Platz
// oben links und lösen sich nach Sonnenstand ab - tagsüber das
// Vogelhäuschen, nachts die Eule. Ohne sun.sun-Entity wird das
// Vogelhäuschen gezeigt.
function renderOwlBirdhouse(cfg, hass, hostEl) {
  const sunState = hass?.states?.["sun.sun"]?.state;
  const isNight = sunState === "below_horizon";
  return isNight ? renderOwl(cfg, hass, hostEl) : renderBirdhouse(cfg, hass, hostEl);
}

/* ❄️ Frost-Ränder: Ist es draußen unter 0 °C, vereisen die Bildschirm-
   ränder - je kälter, desto breiter und dichter. Die Temperatur kommt aus
   einem eigenen Sensor (z. B. Wetterstation) oder aus der Wetter-Entity.
   Stufen statt Kommazahlen, damit nicht jedes Zehntelgrad neu zeichnet. */
function readTemperatureC(cfg, hass) {
  const fromEntity = (raw, unit) => {
    const t = parseFloat(raw);
    if (!Number.isFinite(t)) return null;
    return /F/i.test(unit || "") ? (t - 32) * 5 / 9 : t;
  };
  const sensor = cfg?.temperature_entity ? hass?.states?.[cfg.temperature_entity] : null;
  if (sensor) {
    const t = fromEntity(sensor.state, sensor.attributes?.unit_of_measurement);
    if (t !== null) return t;
  }
  const w = cfg?.weather_entity ? hass?.states?.[cfg.weather_entity] : null;
  if (w) return fromEntity(w.attributes?.temperature, w.attributes?.temperature_unit);
  return null;
}

// 0 = kein Frost, 1 = knapp unter 0 °C … 4 = unter -10 °C
function frostLevel(cfg, hass) {
  if (cfg?.event !== "weather_auto" || cfg?.frost_edges === false) return 0;
  const t = readTemperatureC(cfg, hass);
  if (t === null || t >= 0) return 0;
  if (t >= -3) return 1;
  if (t >= -6) return 2;
  if (t >= -10) return 3;
  return 4;
}

/* ===================== ECHTES WETTER (Regen, Wind, Blitz) ===================== */
// Alles, was die Wetter-Automatik über den reinen Zustand ("regnet") hinaus
// weiß: wie STARK es regnet, wie stark der Wind weht, ob der eigene
// Regen-Sensor im Garten nass ist, ob Regen gleich kommt und ob ein
// Gewitter wirklich in der Nähe ist.
// Wichtig für den Fire TV: Hier wird nur gerechnet, nichts gezeichnet. Die
// Ergebnisse sind grob in Stufen eingeteilt - neu gezeichnet wird nur, wenn
// sich eine STUFE ändert, nicht bei jedem Zehntel km/h.

const RAIN_STATES = ["rainy", "pouring", "lightning-rainy", "snowy-rainy"];
const AOC_DEAD = ["unavailable", "unknown", "none", ""];

// Zahl aus einem Sensor oder Attribut (Komma oder Punkt), sonst null
function numOf(v) {
  if (v === null || v === undefined || v === "") return null;
  const n = parseFloat(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

// Regen in mm (bzw. mm/h) - Zoll werden umgerechnet
function mmOf(v, unit) {
  const n = numOf(v);
  if (n === null) return null;
  return /in/i.test(unit || "") ? n * 25.4 : n;
}

// mm/h -> Stufe: 1 = Niesel, 2 = normaler Regen, 3 = Starkregen
function rainLevelFromMm(mm) {
  if (mm === null) return 0;
  if (mm < 0.5) return 1;
  if (mm < 4) return 2;
  return 3;
}

// ☔ Eigener Regen-Sensor: true = nass, false = trocken, null = nicht da
// oder nicht verfügbar (dann entscheidet ganz normal der Wetter-Sensor).
// Ja/Nein-Sensoren (Regenmelder) und Zahlen (Regenrate in mm/h) gehen beide.
function rainSensorInfo(cfg, hass) {
  const s = cfg?.rain_entity ? hass?.states?.[cfg.rain_entity] : null;
  if (!s || AOC_DEAD.includes(String(s.state).toLowerCase())) return null;
  const st = String(s.state).toLowerCase();
  if (st === "on" || st === "off") return { wet: st === "on", mm: null };
  const mm = mmOf(s.state, s.attributes?.unit_of_measurement);
  if (mm === null) return null;
  return { wet: mm > 0, mm };
}

/* ---------- Stündliche Vorhersage (für den Regen-Vorboten) ---------- */
// Home Assistant liefert die Vorhersage nicht mehr als Attribut, man muss
// sie abonnieren. Damit der Fire TV nicht für jede Karte eine eigene
// Leitung aufmacht, gibt es pro Wetter-Entität genau EIN Abo für die ganze
// Seite. HA schickt nur dann etwas, wenn es eine neue Vorhersage gibt
// (meist alle 30-60 Minuten) - es wird also nichts ständig abgefragt.
const AOC_FC = new Map(); // entity_id -> { list, unsub, cards:Set, failed }

function forecastSupported(hass, eid) {
  const f = hass?.states?.[eid]?.attributes?.supported_features;
  return typeof f === "number" && (f & 2) === 2; // 2 = stündliche Vorhersage
}

function forecastSubscribe(card, hass, eid) {
  let fc = AOC_FC.get(eid);
  if (!fc) {
    fc = { list: null, unsub: null, cards: new Set(), failed: false };
    AOC_FC.set(eid, fc);
    try {
      fc.unsub = hass.connection.subscribeMessage((msg) => {
        fc.list = Array.isArray(msg?.forecast) ? msg.forecast.slice(0, 6) : [];
        fc.cards.forEach((c) => c._onForecast());
      }, { type: "weather/subscribe_forecast", forecast_type: "hourly", entity_id: eid });
      Promise.resolve(fc.unsub).catch(() => { fc.failed = true; });
    } catch (e) {
      fc.failed = true;
    }
  }
  fc.cards.add(card);
}

function forecastRelease(card, eid) {
  const fc = AOC_FC.get(eid);
  if (!fc) return;
  fc.cards.delete(card);
  if (fc.cards.size) return;
  AOC_FC.delete(eid);
  Promise.resolve(fc.unsub).then((u) => { if (typeof u === "function") u(); }).catch(() => {});
}

// Regnet es laut Vorhersage-Eintrag?
function forecastWet(f) {
  if (!f) return false;
  if (RAIN_STATES.includes(f.condition)) return true;
  const mm = numOf(f.precipitation);
  const p = numOf(f.precipitation_probability);
  return mm !== null && mm >= 0.3 && (p === null || p >= 50);
}

// Vorhersage für die laufende Stunde und "kommt in den nächsten ~30 Min. Regen?"
function forecastNow(cfg, now = Date.now()) {
  const list = cfg?.weather_entity ? AOC_FC.get(cfg.weather_entity)?.list : null;
  if (!list || !list.length) return { cur: null, soon: false };
  let cur = null;
  let soon = false;
  for (const f of list) {
    const t = Date.parse(f.datetime);
    if (!Number.isFinite(t)) continue;
    if (t <= now && now < t + 3600e3) cur = f;
    // "in 30 Minuten": die laufende Stunde oder eine, die spätestens in
    // 40 Minuten beginnt
    if (t + 3600e3 > now && t <= now + 40 * 60e3 && forecastWet(f)) soon = true;
    if (t > now + 40 * 60e3) break;
  }
  return { cur, soon };
}

/* ---------- Wind ---------- */
function windKmh(w) {
  const v = numOf(w?.attributes?.wind_speed);
  if (v === null) return null;
  const u = String(w.attributes?.wind_speed_unit || "km/h").toLowerCase();
  if (u === "m/s") return v * 3.6;
  if (u === "mph") return v * 1.609;
  if (u === "kn" || u === "kt") return v * 1.852;
  if (u === "ft/s") return v * 1.097;
  return v;
}

// Stufe 0 (fast windstill) bis 4 (Sturm) und Richtung (-1 = nach links, 1 = nach rechts)
function windInfo(cfg, hass) {
  const w = cfg?.weather_entity ? hass?.states?.[cfg.weather_entity] : null;
  if (!w || cfg?.wind_effects === false) return { lvl: 0, dir: -1 };
  const kmh = windKmh(w);
  let lvl = kmh === null ? 0 : kmh < 10 ? 0 : kmh < 20 ? 1 : kmh < 35 ? 2 : kmh < 50 ? 3 : 4;
  if ((w.state === "windy" || w.state === "windy-variant") && lvl < 2) lvl = 2;
  // Windrichtung = woher er kommt. Kommt er aus dem Osten (0-180°), treibt
  // er nach Westen = auf dem Bildschirm nach links. Sonst nach rechts.
  // (Der Bildschirm "weiß" nicht, wo Norden ist - wichtig ist nur, dass sich
  // bei Westwind sichtbar etwas ändert.)
  const b = numOf(w.attributes?.wind_bearing);
  const dir = b === null ? -1 : (b > 0 && b < 180 ? -1 : 1);
  return { lvl, dir };
}

// Wie weit ein Tropfen auf seinem Weg nach unten zur Seite weht (in vh)
const WIND_DRIFT_VH = [2, 10, 22, 36, 55];

/* ---------- ⚡ Blitzortung ---------- */
// true = Blitz in der Nähe, false = kein Gewitter in der Nähe,
// null = kein Sensor oder nicht verfügbar (dann entscheidet das Wetter).
// Gedacht für den Sensor "Lightning distance" der Integration Blitzortung:
// Er meldet die Entfernung des letzten Blitzes. Nah genug UND frisch (in den
// letzten 15 Minuten aktualisiert) = es blitzt.
const LIGHTNING_FRESH_MS = 15 * 60e3;
function lightningNear(cfg, hass, now = Date.now()) {
  const s = cfg?.lightning_entity ? hass?.states?.[cfg.lightning_entity] : null;
  if (!s || String(s.state).toLowerCase() === "unavailable") return null;
  const v = numOf(s.state);
  if (v === null) return false; // "unknown" = gerade kein Blitz gemessen
  const fresh = now - Date.parse(s.last_updated || s.last_changed || 0) <= LIGHTNING_FRESH_MS;
  if (!fresh) return false;
  const unit = String(s.attributes?.unit_of_measurement || "").toLowerCase();
  if (unit === "km" || unit === "mi" || unit === "m") {
    const km = unit === "mi" ? v * 1.609 : unit === "m" ? v / 1000 : v;
    const max = numOf(cfg.lightning_km) ?? 15;
    return km <= max;
  }
  // Kein Entfernungs-Sensor (z. B. der Blitz-Zähler): frisch und > 0 = Blitz
  return v > 0;
}

// Die ganze Wetter-Automatik in einem: welche Effekte laufen, wie stark
// regnet es, wie weht der Wind, kommt gleich Regen?
// Wird von der Karte (Einzel und Liste) UND von der Editor-Vorschau benutzt.
function weatherInfo(cfg, hass, now = Date.now()) {
  const out = { events: [], rain: 0, wind: { lvl: 0, dir: -1 }, hint: false };
  if (!cfg || cfg.event !== "weather_auto") return out;
  const w = cfg.weather_entity ? hass?.states?.[cfg.weather_entity] : null;
  let events = w ? mapWeatherStateToEvents(w.state).slice() : [];
  events = events.filter((e) => e !== "off");

  // ☔ Eigener Regen-Sensor hat Vorrang vor dem Wetterdienst
  const rs = rainSensorInfo(cfg, hass);
  if (rs) {
    if (rs.wet && !events.some((e) => e === "rain" || e === "snow" || e === "hail")) events.push("rain");
    if (!rs.wet) events = events.filter((e) => e !== "rain");
  }

  // ⚡ Blitzortung hat Vorrang vor dem Wetterdienst
  const near = lightningNear(cfg, hass, now);
  if (near !== null) {
    events = events.filter((e) => e !== "lightning");
    if (near) events.push("lightning");
  }

  // ☀️ sun: false = Sonne abgeschaltet (z. B. weil eine Wetterkarte das
  // schon zeigt, GitHub-Issue #5). Morgentau, Frost & Co. laufen weiter.
  if (cfg.sun === false) events = events.filter((e) => e !== "sun");
  // Mond nachts (auch bei Wolken), Sonne nachts weg.
  // 🌙 moon: false = Mond abgeschaltet (Wunsch aus GitHub-Issue #5), die
  // Sonne verschwindet nachts trotzdem.
  if (hass?.states?.["sun.sun"]?.state === "below_horizon") {
    events = events.filter((e) => e !== "sun");
    if (cfg.moon !== false && !events.includes("moon")) events.push("moon");
  }
  // ❄️ Frost-Ränder unter 0 °C - egal welches Wetter gerade ist
  if (frostLevel(cfg, hass) > 0) events.push("frost");

  // 🌫️ Morgentau: früh morgens, feuchte Luft, kein Frost, kein Regen
  if (cfg.dew !== false && dewNow(cfg, hass, w, events, now)) events.push("dew");

  const fc = (cfg.rain_hint !== false || cfg.rain_intensity !== false) ? forecastNow(cfg, now) : { cur: null, soon: false };

  // 🌧️ Wie stark regnet es? Reihenfolge: eigener Sensor (mm/h), Attribut
  // "precipitation" der Wetter-Entität (haben manche), Vorhersage der
  // laufenden Stunde, sonst nur der Zustand (pouring = stark).
  if (events.includes("rain")) {
    let lvl = 2;
    if (cfg.rain_intensity !== false) {
      const pu = w?.attributes?.precipitation_unit;
      let mm = rs?.mm ?? null;
      if (mm === null) mm = mmOf(w?.attributes?.precipitation, pu);
      if (mm === null && fc.cur) mm = mmOf(fc.cur.precipitation, pu);
      if (mm !== null && mm > 0) lvl = rainLevelFromMm(mm);
      if (w?.state === "pouring" && (mm === null || mm <= 0)) lvl = 3;
    }
    out.rain = lvl;
  }

  out.wind = windInfo(cfg, hass);

  // 💧 Regen-Vorbote: es regnet noch nicht, aber gleich laut Vorhersage
  if (cfg.rain_hint !== false && !events.some((e) => e === "rain" || e === "snow" || e === "hail") && fc.soon) {
    out.hint = true;
    events.push("rain_hint");
  }
  out.events = events;
  return out;
}

// 🌫️ Ist gerade Morgentau? Morgens = die Sonne ist schon auf und steigt
// noch, ist aber unter 20° hoch (ohne sun.sun: 5 bis 10 Uhr). Feucht = die
// Wetter-Entität meldet mindestens 85 % Luftfeuchtigkeit. Bei Frost gibt's
// Eis statt Tau, bei Regen/Schnee/Hagel ist eh alles nass.
function dewNow(cfg, hass, w, events, now = Date.now()) {
  if (!w) return false;
  const hum = numOf(w.attributes?.humidity);
  if (hum === null || hum < 85) return false;
  if (events.some((e) => e === "rain" || e === "snow" || e === "hail" || e === "frost")) return false;
  const sun = hass?.states?.["sun.sun"];
  if (sun) {
    const el = numOf(sun.attributes?.elevation);
    return sun.state === "above_horizon" && sun.attributes?.rising !== false && el !== null && el < 20;
  }
  const h = new Date(now).getHours();
  return h >= 5 && h < 10;
}

// Kurzer "Fingerabdruck" - ändert er sich, muss neu gezeichnet werden
function weatherSig(cfg, hass) {
  if (cfg?.event !== "weather_auto") return "";
  const i = weatherInfo(cfg, hass);
  return `${i.events.join("+")}|r${i.rain}|w${i.wind.lvl}${i.wind.dir}${i.events.includes("moon") ? `|m${moonLook(new Date())}` : ""}`;
}

// Wetter-Daten für einen einzelnen Regen-/Schnee-/Hagel-Renderer
// (in der Karte vorab berechnet, in der Editor-Vorschau direkt hier)
function wxFor(cfg, hass) {
  if (cfg?._wx) return cfg._wx;
  const i = weatherInfo(cfg, hass);
  return { rain: i.rain, wind: i.wind };
}

// 🌫️ Morgentau wie eine beschlagene Fensterscheibe (Vorlage: Marcos Foto):
// unten ein Streifen Beschlag über die ganze Breite. Oben fein und neblig,
// nach unten immer dichter, ganz unten dicke Tropfen und ein paar Laufspuren,
// wo Tropfen schon runtergelaufen sind. Alles EIN stehendes SVG ohne
// Animation = kostet nach dem Zeichnen nichts (Fire TV). Feste Zufallszahlen
// (Startwert), damit der Beschlag beim Neuzeichnen nicht hin- und herspringt.
function dewRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function renderDew(cfg, hass, hostEl) {
  const preset = cfg.count_preset || "medium";
  const dens = { low: 0.6, medium: 1, high: 1.4 }[preset] || 1;
  const op = layerOpacity(cfg);
  const dark = isDarkModeActive(hass, hostEl);
  const W = Math.max(320, Math.round(window.innerWidth || 1280));
  const H = Math.round(Math.max(100, (window.innerHeight || 720) * 0.22));
  const rnd = dewRandom(2310 + W);
  // Oberkante wellig: an manchen Stellen reicht der Beschlag höher
  // Oberkante: in der Mitte niedrig, an den Seiten nach oben gezogen (wie
  // am Fensterrahmen), dazu leicht wellig. Wert = Anteil von oben (0 = ganz oben)
  const edge = (x) => {
    const side = Math.abs(x / W - 0.5) * 2; // 0 = Mitte, 1 = Rand
    return 0.64 - 0.5 * Math.pow(side, 2.4) + 0.05 * Math.sin(x / W * 9.1 + 1.3) + 0.03 * Math.sin(x / W * 23.7);
  };
  // Farben: hell = graublaue Tropfen mit dunklem Rand, dunkel = helle Ränder
  const fog = dark ? "225,235,245" : "205,214,224";
  const fogA = dark ? 0.065 : 0.18;
  const rim = dark ? "20,26,34" : "55,68,84";
  const body = dark ? "70,84,100" : "95,110,128";

  const drops = [];
  const runs = [];
  // 1) feiner Nebel aus winzigen Pünktchen (oben im Streifen am dichtesten)
  const nFine = Math.round(W / 2.2 * dens);
  for (let i = 0; i < nFine; i++) {
    const x = rnd() * W;
    const top = edge(x) * H;
    const y = top + Math.pow(rnd(), 1.3) * (H - top);
    const r = 0.7 + rnd() * 1.3;
    drops.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="rgba(${rim},${(0.16 + rnd() * 0.2).toFixed(2)})"/>`);
  }
  // 2) echte Tropfen: dicht gepackt, je tiefer, desto größer. Jeder Tropfen
  // ist dasselbe Muster (oben dunkel, unten heller Lichtbogen, weißer
  // Glanzpunkt), nur verschoben und skaliert = wenig Arbeit für den Browser.
  const nBig = Math.round(W / 2.2 * dens);
  for (let i = 0; i < nBig; i++) {
    const x = rnd() * W;
    const top = edge(x) * H + H * 0.18;
    const f = Math.pow(rnd(), 0.55); // eher unten
    const y = top + f * (H - top - 3);
    const rx = 1.2 + f * f * (2.5 + rnd() * 3.5);
    const ry = rx * (0.9 + rnd() * 0.45);
    const rot = (rnd() * 40 - 20).toFixed(0);
    drops.push(`<use href="#dewDrop" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot}) scale(${(rx / 10).toFixed(2)},${(ry / 10).toFixed(2)})"/>`);
    // 3) ab und zu ist ein dicker Tropfen schon runtergelaufen: klare Spur
    if (rx > 5 && rnd() < 0.3) runs.push({ x, y, w: rx * 1.3 });
  }
  // Beschlag-Fläche folgt der Oberkante (etwas höher, der Rand wird weich)
  const fogPts = [];
  for (let i = 0; i <= 40; i++) { const x = (i / 40) * W; fogPts.push(`${x.toFixed(0)},${(Math.max(0, edge(x) - 0.06) * H).toFixed(0)}`); }
  const fogPath = `M0,${H} L${fogPts.join(" L")} L${W},${H} Z`;
  const runMask = runs.map((r) => `<rect x="${(r.x - r.w / 2).toFixed(1)}" y="${r.y.toFixed(1)}" width="${r.w.toFixed(1)}" height="${H}" rx="${(r.w / 2).toFixed(1)}" fill="black"/>`).join("");
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dewFog" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="rgba(${fog},0)"/>
        <stop offset=".4" stop-color="rgba(${fog},${(fogA * 0.65).toFixed(2)})"/>
        <stop offset="1" stop-color="rgba(${fog},${fogA})"/>
      </linearGradient>
      <linearGradient id="dewBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="rgba(${body},.75)"/>
        <stop offset=".55" stop-color="rgba(${body},.32)"/>
        <stop offset=".82" stop-color="rgba(255,255,255,.55)"/>
        <stop offset="1" stop-color="rgba(255,255,255,.95)"/>
      </linearGradient>
      <symbol id="dewDrop" overflow="visible">
        <ellipse rx="10" ry="10" fill="url(#dewBody)" stroke="rgba(${rim},.55)" stroke-width="1.2"/>
        <ellipse cx="-3.5" cy="-5" rx="3" ry="2" fill="rgba(255,255,255,.95)"/>
      </symbol>
      <filter id="dewSoft" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
      <mask id="dewRuns"><rect width="${W}" height="${H}" fill="white"/>${runMask}</mask>
    </defs>
    <path d="${fogPath}" fill="url(#dewFog)" mask="url(#dewRuns)" filter="url(#dewSoft)"/>
    ${drops.join("")}
  </svg>`;
  // 4) ein paar dicke Tropfen LAUFEN: rutschen langsam durch den Beschlag
  // nach unten und ziehen eine Spur hinter sich her. Nur transform/opacity,
  // Startpunkt aus der Uhrzeit (kein Neustart beim Neuzeichnen).
  const RUNNERS = [[0.12, 0.08, 15, 0], [0.53, 0.1, 19, 6], [0.86, 0.06, 17, 11], [0.34, 0.1, 21, 3]];
  const nRun = { low: 2, medium: 3, high: 4 }[preset] || 3;
  const t = Date.now() / 1000;
  const runHtml = RUNNERS.slice(0, nRun).map(([fx, fy, dur, off]) => {
    const x = Math.round(fx * W);
    const y0 = Math.round((edge(fx * W) + fy) * H);
    const dist = H - y0 + 8;
    const delay = (-((t + off) % dur)).toFixed(2);
    const st = `animation-duration:${dur}s; animation-delay:${delay}s; --dist:${dist}px`;
    return `<div class="dew-runner" style="left:${x}px; top:${y0}px; height:${dist}px">
      <i class="dew-trail" style="${st}"></i><i class="dew-ball" style="${st}"></i></div>`;
  }).join("");
  // Spur: hell = etwas heller (Beschlag weggewischt), dunkel = etwas dunkler
  const trail = dark ? "rgba(0,0,0,.28)" : "rgba(255,255,255,.75)";
  const css = `
    ${overlayBaseCss("dew", `opacity:${op};`)}
    .dew .dew-band { position: absolute; left: 0; bottom: 0; width: 100%; height: ${H}px; }
    .dew .dew-band svg { display: block; }
    .dew .dew-runner { position: absolute; width: 0; }
    .dew .dew-trail { position: absolute; left: -3px; top: 0; width: 6px; height: 100%; border-radius: 3px;
      background: linear-gradient(to bottom, transparent, ${trail} 25%, ${trail});
      transform-origin: top; transform: scaleY(0);
      animation-name: dew-trail; animation-timing-function: cubic-bezier(.5,0,.8,1); animation-iteration-count: infinite; }
    .dew .dew-ball { position: absolute; left: -5px; top: -6px; width: 10px; height: 12px;
      border-radius: 50% 50% 50% 50% / 45% 45% 55% 55%;
      background: linear-gradient(to bottom, rgba(${body},.8), rgba(${body},.35) 55%, rgba(255,255,255,.6) 82%, rgba(255,255,255,.95));
      box-shadow: inset 0 0 0 1.2px rgba(${rim},.55);
      animation-name: dew-ball; animation-timing-function: cubic-bezier(.5,0,.8,1); animation-iteration-count: infinite;
      will-change: transform, opacity; }
    .dew .dew-ball::after { content: ""; position: absolute; left: 2px; top: 2px; width: 4px; height: 3px; border-radius: 50%; background: rgba(255,255,255,.95); }
    @keyframes dew-ball {
      0% { transform: translateY(0) scale(.6); opacity: 0; }
      8% { transform: translateY(0) scale(1); opacity: 1; }
      22% { transform: translateY(0) scale(1); }
      70% { transform: translateY(var(--dist)); opacity: 1; }
      74%, 100% { transform: translateY(var(--dist)); opacity: 0; }
    }
    @keyframes dew-trail {
      0%, 22% { transform: scaleY(0); opacity: 1; }
      70% { transform: scaleY(1); opacity: 1; }
      100% { transform: scaleY(1); opacity: 0; }
    }
  `;
  return { css, html: `<div class="dew" aria-hidden="true"><div class="dew-band">${svg}</div><div class="dew-band">${runHtml}</div></div>` };
}

/* ❄️ Frost-Rand wie eine vereiste Scheibe: am Rand dichter weißer Eis-
   "Zucker" aus tausenden feinen Körnchen, nach innen immer lockerer, in den
   Ecken große Eiskristall-Sterne, die Mitte bleibt frei.
   Wichtig für den Fire TV: Alles wird EINMAL auf ein Canvas gemalt und steht
   dann still (keine Animation). Neu gemalt wird nur, wenn sich die Frost-
   Stufe, das Theme oder die Bildschirmgröße ändert.
   Der Rand ragt höchstens 15 % ins Bild (ein Drittel weniger als der
   Morgentau-Beschlag) - bei -1 °C nur gut halb so weit, unter -10 °C ganz. */
function frostStar(ctx, x, y, r, rot, a, color) {
  // Ein Eiskristall: 6 Arme, jeder mit zwei Paar Seitenästchen
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(${color},${a})`;
  ctx.lineCap = "round";
  ctx.lineWidth = Math.max(1, r * 0.055);
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const c = Math.cos(i * Math.PI / 3), s = Math.sin(i * Math.PI / 3);
    const P = (u, v) => [0, 0, u * c - v * s, u * s + v * c];
    ctx.moveTo(0, 0);
    ctx.lineTo(r * c, r * s);
    for (const [at, len] of [[0.45, 0.3], [0.72, 0.2]]) {
      const bx = at * r, bl = len * r;
      const p0 = P(bx, 0), p1 = P(bx + bl * 0.6, bl * 0.8), p2 = P(bx + bl * 0.6, -bl * 0.8);
      ctx.moveTo(p0[2], p0[3]); ctx.lineTo(p1[2], p1[3]);
      ctx.moveTo(p0[2], p0[3]); ctx.lineTo(p2[2], p2[3]);
    }
  }
  ctx.stroke();
  ctx.restore();
}

function drawFrost(canvas, level, dark, dens) {
  const W = canvas.width, H = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const rnd = dewRandom(2310 + W + 7 * H);
  const k = level / 4;                                   // 0.25 … 1
  const D = H * 0.15 * (0.5 + 0.5 * k);                  // tiefste Stelle (2/3 der Tau-Höhe)
  // Unregelmäßige Innenkante: Wellen entlang jeder Seite (nie über D)
  const waves = [0, 1, 2, 3].map(() => [rnd() * 6.3, rnd() * 6.3, 2 + rnd() * 2, 5 + rnd() * 4]);
  const depthAt = (side, t) => {
    const [p1, p2, f1, f2] = waves[side];
    const w = 0.72 + 0.16 * Math.sin(t * f1 * 6.28 + p1) + 0.12 * Math.sin(t * f2 * 6.28 + p2);
    // In den Ecken reicht das Eis etwas tiefer (wie auf dem Foto)
    const corner = Math.max(0, 1 - Math.min(t, 1 - t) * 6);
    return D * Math.min(1, w + 0.25 * corner);
  };
  const ice = dark ? "235,245,255" : "255,255,255";

  // 1) weicher Eis-Schleier direkt am Rand (hell: eisblau, damit Weiß sichtbar ist)
  const haze = dark ? "205,228,250" : "150,190,228";
  const hz = (x0, y0, x1, y1, a) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, `rgba(${haze},${a})`);
    g.addColorStop(0.3, `rgba(${haze},${(a * 0.4).toFixed(3)})`);
    g.addColorStop(0.7, `rgba(${haze},${(a * 0.08).toFixed(3)})`);
    g.addColorStop(1, `rgba(${haze},0)`);
    return g;
  };
  const ha = dark ? 0.32 : 0.55;
  ctx.fillStyle = hz(0, 0, 0, D, ha); ctx.fillRect(0, 0, W, D);
  ctx.fillStyle = hz(0, H, 0, H - D, ha); ctx.fillRect(0, H - D, W, D);
  ctx.fillStyle = hz(0, 0, D, 0, ha); ctx.fillRect(0, 0, D, H);
  ctx.fillStyle = hz(W, 0, W - D, 0, ha); ctx.fillRect(W - D, 0, D, H);

  // 2) Eis-Körnchen: am Rand dicht wie Zucker, nach innen immer weniger
  const n = Math.round((W + H) * 2 * 4.5 * dens * (0.6 + 0.4 * k));
  const per = 2 * (W + H);
  for (let i = 0; i < n; i++) {
    let pos = rnd() * per, side, t;
    if (pos < W) { side = 0; t = pos / W; }
    else if ((pos -= W) < H) { side = 1; t = pos / H; }
    else if ((pos -= H) < W) { side = 2; t = pos / W; }
    else { pos -= W; side = 3; t = pos / H; }
    const f = Math.pow(rnd(), 2.2);                      // meist nah am Rand
    const d = f * depthAt(side, t);
    const x = side === 0 || side === 2 ? t * W : (side === 1 ? W - d : d);
    const y = side === 1 || side === 3 ? t * H : (side === 0 ? d : H - d);
    const r = (0.5 + rnd() * 1.2) * (1 - f * 0.5) * (rnd() < 0.04 ? 2 : 1);
    const a = (0.95 - f * 0.6) * (0.55 + rnd() * 0.45);
    ctx.fillStyle = `rgba(${ice},${a.toFixed(2)})`;
    if (r < 1.1) ctx.fillRect(x, y, r * 1.6, r * 1.6);
    else { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
  }

  // 3) Eiskristall-Sterne: je Ecke ein großer + ein kleiner, bei Kälte mehr am Rand
  const star = dark ? "245,250,255" : "255,255,255";
  const corners = [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]];
  for (const [cx, cy, sx, sy] of corners) {
    // Mitte + Armlänge bleibt innerhalb der Eis-Tiefe D
    const r1 = D * (0.34 + rnd() * 0.06);
    frostStar(ctx, cx + sx * D * (0.55 + rnd() * 0.05), cy + sy * D * (0.55 + rnd() * 0.05), r1, rnd(), 0.85, star);
    const r2 = D * (0.18 + rnd() * 0.06);
    const along = rnd() < 0.5;
    frostStar(ctx, cx + sx * D * (along ? 1.5 + rnd() * 0.5 : 0.3), cy + sy * D * (along ? 0.3 : 1.5 + rnd() * 0.5), r2, rnd(), 0.75, star);
  }
  const extra = level >= 3 ? 4 : level >= 2 ? 2 : 0;
  for (let i = 0; i < extra; i++) {
    const top = i % 2 === 0;
    frostStar(ctx, W * (0.25 + rnd() * 0.5), top ? D * 0.28 : H - D * 0.28, D * (0.14 + rnd() * 0.06), rnd(), 0.6, star);
  }
}

function renderFrost(cfg, hass, hostEl) {
  const level = cfg._frostLevel || frostLevel(cfg, hass) || 1;
  const op = layerOpacity(cfg);
  const dens = { low: 0.6, medium: 1, high: 1.4 }[cfg.count_preset || "medium"] || 1;
  const dark = isDarkModeActive(hass, hostEl);
  // Canvas in echten Bildschirm-Pixeln, aber höchstens 1,5-fach (Speicher)
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  const W = Math.round(Math.max(320, window.innerWidth || 1280) * dpr);
  const H = Math.round(Math.max(240, window.innerHeight || 720) * dpr);
  const css = `
    ${overlayBaseCss("frost-container", `opacity:${op};`)}
    .frost-container canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  `;
  return {
    css,
    html: `<div class="frost-container" aria-hidden="true"><canvas width="${W}" height="${H}"></canvas></div>`,
    // Wird nach dem Einsetzen einmal aufgerufen: jetzt erst malen
    mount: (el) => { const c = el.querySelector(".frost-container canvas"); if (c) drawFrost(c, level, dark, dens); },
  };
}

/* ======================= 🍂 JAHRESZEITEN & 🎉 FEIERTAGE ======================= */
// Zwei Sammel-Effekte, die selbst wissen, was gerade "dran" ist:
// - Jahreszeiten: Frühling = Blüten, Sommer = Bienen, Herbst = Laub,
//   Winter = winzige Eiszapfen oben. Welche Jahreszeit gerade ist, sagt ein
//   Sensor aus Home Assistant (Integration "Season"), sonst das Datum.
// - Feiertage: Halloween, Martini, Nikolaus, Weihnachten, Silvester,
//   Valentinstag und Ostern - jeder nur an seinen Tagen.
// Jede Jahreszeit und jeder Feiertag lässt sich einzeln abschalten.

// Ostersonntag nach der Gaußschen Osterformel (Variante von Meeus),
// gilt für den gregorianischen Kalender. Ergebnis wird pro Jahr gemerkt.
const _easterCache = {};
function easterSunday(y) {
  if (_easterCache[y]) return _easterCache[y];
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return (_easterCache[y] = new Date(y, month - 1, day));
}

// Tage zwischen zwei Daten (nur das Datum zählt, nicht die Uhrzeit)
function dayDiff(a, b) {
  const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((ua - ub) / 86400000);
}

// 🕯️ Welcher Advent ist heute? 1 – 4 nur am Sonntag selbst, sonst 0.
// Der 4. Advent ist der letzte Sonntag vor dem 25. Dezember (ist
// Heiligabend ein Sonntag, ist das der 4. Advent). Die anderen liegen
// jeweils eine Woche davor. Ganz ohne Sensor, nur aus dem Datum.
function adventNumber(d) {
  if (!(d instanceof Date) || d.getDay() !== 0) return 0;
  const eve = new Date(d.getFullYear(), 11, 24);
  const fourth = new Date(d.getFullYear(), 11, 24 - eve.getDay());
  const k = dayDiff(fourth, d); // 0 = 4. Advent, 7 = 3. Advent ...
  return k >= 0 && k <= 21 && k % 7 === 0 ? 4 - k / 7 : 0;
}

// 🎄 Wie viele Kerzen brennen heute am Kranz? An den Advent-Sonntagen 1 – 4,
// an Heiligabend, 1. und 2. Weihnachtstag (24. – 26.12.) alle 4, sonst 0.
function adventCandles(d) {
  if (!(d instanceof Date)) return 0;
  if (d.getMonth() === 11 && d.getDate() >= 24 && d.getDate() <= 26) return 4;
  return adventNumber(d);
}

function entityIsOn(hass, eid) {
  return !!eid && hass?.states?.[eid]?.state === "on";
}

// Zustände des Season-Sensors (englisch, manche Installationen deutsch)
const SEASON_STATE_MAP = {
  spring: "spring", summer: "summer", autumn: "autumn", fall: "autumn", winter: "winter",
  "frühling": "spring", "sommer": "summer", "herbst": "autumn",
};

// [Schlüssel, Effekt, Symbol, Name, kurze Erklärung]
const SEASONS = [
  ["spring", "blossoms", "🌸", "Frühling", "Blüten in Rosa, Weiß und Flieder"],
  ["summer", "bee", "🐝", "Sommer", "Bienen summen kreuz und quer"],
  ["autumn", "leaves", "🍂", "Herbst", "Laub weht ab und zu durchs Bild"],
  ["winter", "icicles", "🧊", "Winter", "Winzige Eiszapfen oben, Funkelsterne"],
];

// Welche Jahreszeit meldet der Sensor? Ohne Sensor (oder wenn er nichts
// Brauchbares meldet) gibt es bewusst KEINE Jahreszeit - die Karte rät
// nicht nach Datum, dann bleibt der Effekt einfach leer.
function seasonNow(cfg, hass) {
  const raw = cfg?.season_entity ? hass?.states?.[cfg.season_entity]?.state : null;
  return (raw && SEASON_STATE_MAP[String(raw).toLowerCase()]) || null;
}

// [Schlüssel, Effekt, Symbol, Name, Wann, Prüfung(Datum, cfg, hass)]
const HOLIDAYS = [
  ["halloween", "halloween", "🎃", "Halloween", "29. – 31. Oktober oder Halloween-Schalter",
    (d, cfg, hass) => (d.getMonth() === 9 && d.getDate() >= 29) || entityIsOn(hass, cfg?.halloween_sensor)],
  ["martini", "lanterns", "🏮", "Martini", "10. – 11. November, Laternenumzug",
    (d) => d.getMonth() === 10 && (d.getDate() === 10 || d.getDate() === 11)],
  ["advent", "advent", "🕯️", "Adventskranz", "An den 4 Advent-Sonntagen 1 – 4 Kerzen, an Weihnachten (24. – 26.12.) alle 4",
    (d) => adventCandles(d) > 0],
  ["nikolaus", "boots", "👢", "Nikolaus", "Nur am 6. Dezember, gefüllte Stiefel",
    (d) => d.getMonth() === 11 && d.getDate() === 6],
  ["christmas", "santa", "🎅", "Weihnachtsmann", "Nur wenn der Weihnachts-Schalter an ist",
    (d, cfg, hass) => entityIsOn(hass, cfg?.santa_sensor)],
  ["silvester", "fireworks", "🎆", "Silvester", "31. Dezember – 1. Januar, Feuerwerk",
    (d) => (d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() === 1)],
  ["valentin", "hearts", "💕", "Valentinstag", "13. – 14. Februar, Herzen",
    (d) => d.getMonth() === 1 && (d.getDate() === 13 || d.getDate() === 14)],
  ["easter", "easter", "🐰", "Ostern", "Palmsonntag – Ostermontag, Hase und Eier",
    (d) => { const k = dayDiff(d, easterSunday(d.getFullYear())); return k >= -7 && k <= 1; }],
];

// Welche Einzel-Effekte zeigen "Jahreszeiten" bzw. "Feiertage" gerade?
function seasonalEvents(cfg, hass, now = new Date()) {
  if (cfg?.event === "seasons") {
    const s = seasonNow(cfg, hass);
    const row = SEASONS.find((r) => r[0] === s);
    return row && cfg[`season_${s}`] !== false ? [row[1]] : [];
  }
  if (cfg?.event === "holidays") {
    return HOLIDAYS
      .filter(([key, , , , , test]) => cfg[`holiday_${key}`] !== false && test(now, cfg, hass))
      .map((r) => r[1]);
  }
  return [];
}

// Nächster Feiertag mit festem Datum (für die Vorschau im Editor, wenn
// heute gerade keiner ist). Schalter-Feiertage zählen hier nicht.
function nextHoliday(cfg, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = 1; i <= 400; i++) {
    d.setDate(d.getDate() + 1);
    const row = HOLIDAYS.find(([key, , , , , test]) =>
      key !== "christmas" && cfg?.[`holiday_${key}`] !== false && test(d, {}, null));
    if (row) return { row, date: new Date(d) };
  }
  return null;
}

// Startzeit einer Endlos-Animation aus der echten Uhrzeit: so springt
// nichts an den Anfang zurück, wenn die Ebene neu gezeichnet wird.
function clockDelay(dur, off) {
  return (-((Date.now() / 1000 + off) % dur)).toFixed(2);
}

// 📏 Größe der Feiertags-Symbole unten (Adventskranz, Stiefel, Kürbisse,
// Ostereier und Hase): klein / mittel / groß. Mittel = wie bisher.
// Nur ein Faktor für die Pixel-Maße, kostet also keine zusätzliche Last.
const HOLIDAY_SIZE = { small: 0.7, medium: 1, large: 1.4 };
function holidaySize(cfg) {
  return HOLIDAY_SIZE[cfg?.holiday_size] || 1;
}

// 📐 Ecke für den Adventskranz. Unten rechts = wie bisher. Die Nikolaus-
// Stiefel bleiben immer unten links und unten rechts (Marco 6.12.).
// Oben rechts ist belegt, solange die Wetter-Automatik mit Sonne oder Mond
// läuft (sind beide abgeschaltet, ist die Ecke frei), oben links, solange Eule & Vogelhaus läuft. Belegte Ecken gibt's im Editor
// gar nicht erst zur Auswahl, und beim Zeichnen gilt dann unten rechts.
const HOLIDAY_CORNERS = ["bottom_right", "bottom_left", "top_right", "top_left"];
function blockedHolidayCorners(entries) {
  const on = (ev) => (entries || []).some((e) => e && e.event === ev && e.enabled !== false);
  const b = [];
  const skyOn = (entries || []).some((e) => e && e.event === "weather_auto" && e.enabled !== false && (e.sun !== false || e.moon !== false));
  if (skyOn) b.push("top_right");
  if (on("owl_birdhouse")) b.push("top_left");
  return b;
}
function holidayCorner(cfg) {
  const c = HOLIDAY_CORNERS.includes(cfg?.holiday_corner) ? cfg.holiday_corner : "bottom_right";
  return (cfg?._blockedCorners || []).includes(c) ? "bottom_right" : c;
}

function layerOpacity(cfg) {
  return (cfg.opacity_preset || "medium") === "high" ? 1 : getOpacityValue(cfg.opacity_preset || "medium");
}

// 🌸 Frühling: Blütenblätter und kleine Blüten fallen schaukelnd
function renderBlossoms(cfg, hass, hostEl) {
  const n = { low: 8, medium: 14, high: 22 }[cfg.count_preset || "medium"] || 14;
  const all = getCachedRandomSet("blossoms", 22, () => ({
    l: Math.random() * 98,
    dur: Math.random() * 7 + 12,
    sway: (Math.random() * 2 + 2.6).toFixed(1),
    off: Math.random() * 30,
    size: Math.random() * 8 + 12,
    color: ["#f7b7cf", "#fbd3e2", "#ffffff", "#d9c4f3", "#f3a6c4"][Math.floor(Math.random() * 5)],
    rot: Math.floor(Math.random() * 360),
  }));
  const html = all.slice(0, n).map((p, i) => {
    const inner = i % 4 === 0
      ? `<svg viewBox="0 0 20 20" style="width:${(p.size * 1.3).toFixed(0)}px;height:${(p.size * 1.3).toFixed(0)}px;display:block">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="10" cy="5" rx="3.6" ry="5" fill="${p.color}" transform="rotate(${a} 10 10)"/>`).join("")}<circle cx="10" cy="10" r="2.6" fill="#f6d55c"/></svg>`
      : `<b class="petal" style="width:${(p.size * 0.75).toFixed(0)}px;height:${p.size.toFixed(0)}px;background:${p.color};transform:rotate(${p.rot}deg)"></b>`;
    return `<div class="bl-fall" style="left:${p.l.toFixed(1)}vw;animation-duration:${p.dur.toFixed(1)}s;animation-delay:${clockDelay(p.dur, p.off)}s"><i style="animation-duration:${p.sway}s;animation-delay:${clockDelay(+p.sway, p.off)}s">${inner}</i></div>`;
  }).join("");
  const css = `
    ${overlayBaseCss("blossoms", `opacity:${layerOpacity(cfg)};`)}
    .bl-fall { position:absolute; top:0; animation:bl-fall linear infinite; will-change:transform; }
    .bl-fall > i { display:block; animation:bl-sway ease-in-out infinite; }
    .petal { display:block; border-radius:70% 0 70% 0; box-shadow:inset -1px -1px 0 rgba(0,0,0,0.08); }
    @keyframes bl-fall { from { transform:translateY(-8vh); } to { transform:translateY(108vh); } }
    @keyframes bl-sway { 0%,100% { transform:translateX(-2.2vw) rotate(-25deg); } 50% { transform:translateX(2.2vw) rotate(25deg); } }
  `;
  return { css, html: `<div class="blossoms" aria-hidden="true">${html}</div>` };
}

// 🧊 Winter: ganz oben nur winzige Eiszapfen (damit nichts verdeckt wird),
// ab und zu fällt ein Tropfen, darunter funkeln ein paar kleine Sterne wie bei
// klarer Nacht: aufblitzen, verblassen, woanders wieder auftauchen.
// Ein Stern = ein fertiges Bild (Lichtpunkt, Schein, 6 feine Zacken). Es wird
// nur einmal gemalt, danach ändern sich nur Deckkraft und Position (Fire TV).
function iceStarImage(color) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const rad = i % 2 ? 1.5 : i % 6 ? 8 : 11.5; // oben und unten etwas länger
    return `${(12 + Math.sin(a) * rad).toFixed(2)},${(12 - Math.cos(a) * rad).toFixed(2)}`;
  }).join(" ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><radialGradient id="g"><stop offset="0" stop-color="${color}" stop-opacity=".75"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><circle cx="12" cy="12" r="8" fill="url(#g)"/><polygon points="${rays}" fill="${color}"/><circle cx="12" cy="12" r="2.6" fill="${color}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function renderIcicles(cfg, hass, hostEl) {
  const dark = isDarkModeActive(hass, hostEl);
  const glints = { low: 6, medium: 10, high: 16 }[cfg.count_preset || "medium"] || 10;
  const icicles = getCachedRandomSet("icicles", 1, () => {
    const list = [];
    let x = 0;
    while (x < 100) {
      const w = Math.random() * 0.5 + 0.4, h = Math.random() * 1.8 + 0.8;
      list.push({ x, w, h, shine: Math.random() < 0.3, drop: Math.random() < 0.12, dur: Math.random() * 5 + 5, off: Math.random() * 40 });
      x += w + Math.random() * 1.3 + 0.3;
    }
    return list;
  })[0];
  const sparks = getCachedRandomSet("icicle-stars", 16, () => ({
    p: Array.from({ length: 4 }, () => ({ l: Math.random() * 92 + 3, t: Math.random() * 60 + 15 })),
    dur: Math.random() * 8 + 20, off: Math.random() * 28, s: Math.random() * 6 + 14, peak: Math.random() * 0.25 + 0.75,
  }));
  const ice = dark
    ? "linear-gradient(90deg, rgba(190,225,255,.55), rgba(245,252,255,.95) 45%, rgba(170,210,245,.6))"
    : "linear-gradient(90deg, rgba(120,170,215,.6), rgba(205,230,250,.95) 45%, rgba(110,160,210,.65))";
  const starColor = dark ? "#ffffff" : "#5a9bd4";
  let html = icicles.map((c) => {
    let s = `<div class="icicle" style="left:${c.x.toFixed(2)}vw;width:${c.w.toFixed(2)}vw;height:${c.h.toFixed(2)}vh">${c.shine ? `<b style="animation-delay:${clockDelay(5, c.off)}s"></b>` : ""}</div>`;
    if (c.drop) s += `<div class="ic-drop" style="left:calc(${(c.x + c.w / 2).toFixed(2)}vw - 2px);top:${(c.h - 0.6).toFixed(2)}vh;animation-duration:${c.dur.toFixed(1)}s;animation-delay:${clockDelay(c.dur, c.off)}s"></div>`;
    return s;
  }).join("");
  html += sparks.slice(0, glints).map((g) => {
    // Die Stellen 2 – 4 als Verschiebung zur ersten Stelle (wie beim Nachthimmel)
    const hops = g.p.slice(1).map((q, i) => `--dx${i + 2}:${(q.l - g.p[0].l).toFixed(1)}vw;--dy${i + 2}:${(q.t - g.p[0].t).toFixed(1)}vh`).join(";");
    return `<div class="ic-star" style="left:${g.p[0].l.toFixed(1)}vw;top:${g.p[0].t.toFixed(1)}vh;width:${g.s.toFixed(0)}px;height:${g.s.toFixed(0)}px;animation-duration:${g.dur.toFixed(1)}s;animation-delay:${clockDelay(g.dur, g.off)}s;--peak:${g.peak.toFixed(2)};${hops}"></div>`;
  }).join("");
  const css = `
    ${overlayBaseCss("icicles", `opacity:${layerOpacity(cfg)};`)}
    .icicle { position:absolute; top:0; clip-path:polygon(0 0,100% 0,50% 100%); background:${ice}; }
    .icicle > b { position:absolute; inset:0; background:rgba(255,255,255,.95); opacity:0; animation:ic-shine 5s ease-in-out infinite; }
    @keyframes ic-shine { 0%,70%,100% { opacity:0; } 80% { opacity:.85; } }
    .ic-drop { position:absolute; width:4px; height:6px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;
      background:${dark ? "rgba(200,232,255,.95)" : "rgba(110,165,215,.9)"}; opacity:0; animation:ic-drip linear infinite; }
    @keyframes ic-drip { 0%,70% { opacity:0; transform:translateY(0) scale(.4); } 74% { opacity:1; transform:translateY(0) scale(1); } 100% { opacity:0; transform:translateY(70vh); } }
    .ic-star { position:absolute; background:${iceStarImage(starColor)} center / 100% 100% no-repeat;
      animation:star-teleport-cycle linear infinite; will-change:opacity, transform; }
    ${STAR_TELEPORT_KEYFRAMES}
  `;
  return { css, html: `<div class="icicles" aria-hidden="true">${html}</div>` };
}

// 🏮 Martini: Laternenumzug unten am Rand, HINTER dem Zug (z-index 9998).
// Kommt wie der Zug ab und zu vorbei - wie oft, steuert "Anzahl".
function renderLanterns(cfg, hass, hostEl) {
  const interval = { low: 360, medium: 210, high: 100 }[cfg.count_preset || "medium"] || 210;
  const flight = PERIODIC_FLIGHT_SEC.lanterns;
  const pct = Math.min(30, (flight / interval) * 100).toFixed(3);
  const delay = periodicDelaySec(interval, "lanterns");
  const kinds = ["l-ball", "l-star", "l-moon", "l-sun", "l-tube", "l-ball l-green"];
  const lanterns = kinds.map((k, i) => `
    <div class="lantern">
      <div class="stick"></div>
      <div class="hang" style="animation-delay:${clockDelay(2.6, i * 0.7)}s"><div class="cord"></div>
        <div class="body"><div class="glow" style="animation-delay:${clockDelay(2.2, i * 0.5)}s"></div><div class="${k}"></div></div>
      </div>
    </div>`).join("");
  const css = `
    ${overlayBaseCss("lanterns", `z-index:9998; opacity:${layerOpacity(cfg)};`)}
    .parade { position:absolute; bottom:1vh; left:0; display:flex; gap:56px; align-items:flex-end;
      transform:translateX(105vw); animation:lt-parade ${interval}s linear infinite; animation-delay:${delay}s; will-change:transform; }
    @keyframes lt-parade { 0% { transform:translateX(105vw); } ${pct}% { transform:translateX(calc(-100% - 5vw)); } 100% { transform:translateX(calc(-100% - 5vw)); } }
    .lantern { position:relative; width:44px; height:150px; }
    .lantern .stick { position:absolute; left:50%; bottom:0; width:3px; height:112px; background:#7a5a3a; transform:rotate(-12deg); transform-origin:bottom; }
    .lantern .hang { position:absolute; left:50%; top:0; transform-origin:top center; animation:lt-swing 2.6s ease-in-out infinite; }
    @keyframes lt-swing { 0%,100% { transform:translateX(-50%) rotate(-7deg); } 50% { transform:translateX(-50%) rotate(7deg); } }
    .lantern .cord { width:1px; height:14px; background:#b9a58a; margin:0 auto; }
    .lantern .body { position:relative; display:grid; place-items:center; }
    .lantern .glow { position:absolute; left:-70%; top:-70%; right:-70%; bottom:-70%; border-radius:50%;
      background:radial-gradient(circle, rgba(255,200,90,.5), rgba(255,200,90,0) 65%); animation:lt-flicker 2.2s ease-in-out infinite; }
    @keyframes lt-flicker { 0%,100% { opacity:.75; } 40% { opacity:1; } 55% { opacity:.55; } 70% { opacity:.9; } }
    .l-ball { position:relative; width:36px; height:36px; border-radius:50%; background:radial-gradient(circle at 40% 40%, #ffd27a, #e2452c 70%); }
    .l-green { background:radial-gradient(circle at 40% 40%, #fff0a0, #3aa35a 70%); }
    .l-star { position:relative; width:42px; height:42px; background:radial-gradient(circle, #fff3b0, #f2b51f 70%);
      clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%); }
    .l-moon { position:relative; width:38px; height:38px; border-radius:50%; background:radial-gradient(circle at 38% 40%, #fff6c9, #f0c94a 70%);
      -webkit-mask:radial-gradient(circle at 78% 35%, transparent 38%, #000 39%); mask:radial-gradient(circle at 78% 35%, transparent 38%, #000 39%); }
    .l-sun { position:relative; width:42px; height:42px; border-radius:50%;
      background:radial-gradient(circle, #fff1b8 0 30%, #ff9a2e 31% 48%, transparent 49%), repeating-conic-gradient(#ffb547 0 12deg, transparent 12deg 30deg); }
    .l-tube { position:relative; width:30px; height:42px; border-radius:7px; background:linear-gradient(90deg, #3a7bd5, #7fd1ff 50%, #3a7bd5);
      box-shadow:inset 0 5px 0 #24508f, inset 0 -5px 0 #24508f; }
  `;
  return { css, html: `<div class="lanterns" aria-hidden="true"><div class="parade">${lanterns}</div></div>` };
}

// 👢 Nikolaus: zwei gefüllte Stiefel unten in den Ecken (da, wo an
// Halloween die Kürbisse stehen), hinter dem Zug. Ab und zu wackelt einer.
function bootSvg(id) {
  return `<svg viewBox="0 0 100 120" style="width:100%;height:100%;overflow:visible">
    <defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
    <rect x="44" y="6" width="9" height="34" rx="4" fill="#fff" transform="rotate(14 48 23)"/>
    <path d="M47 8 l4 3 M46 15 l4 3 M45 22 l4 3 M44 29 l4 3" stroke="#d6283a" stroke-width="3" transform="rotate(14 48 23)"/>
    <path d="M44 7 q8 -8 16 2" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" transform="rotate(14 48 23)"/>
    <path d="M44 7 q8 -8 16 2" stroke="#d6283a" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="4 5" transform="rotate(14 48 23)"/>
    <circle cx="30" cy="28" r="12" fill="#f39a1e"/><path d="M28 17 q3 -4 7 -2" stroke="#3f8a3a" stroke-width="3" fill="none"/>
    <ellipse cx="68" cy="30" rx="9" ry="7" fill="#9a6a3b"/><path d="M62 30 q6 -3 12 0" stroke="#7a4f27" stroke-width="1.5" fill="none"/>
    <path d="M14 34 h68 v40 q0 6 6 8 l10 4 q8 4 4 14 l-2 8 h-58 q-28 0 -28 -26z" fill="#c8202f"/>
    <path d="M14 34 h68 v40 q0 6 6 8 l10 4 q8 4 4 14 l-2 8 h-58 q-28 0 -28 -26z" fill="url(#${id})" opacity=".35"/>
    <rect x="9" y="30" width="78" height="14" rx="7" fill="#fbfbfb"/>
    <circle cx="20" cy="37" r="2" fill="#e3e8ee"/><circle cx="44" cy="35" r="2" fill="#e3e8ee"/><circle cx="70" cy="38" r="2" fill="#e3e8ee"/>
  </svg>`;
}

function renderBoots(cfg, hass, hostEl) {
  // Die Stiefel stehen immer unten links und unten rechts. Steht an einem
  // Advent-Sonntag der Kranz in einer unteren Ecke, rückt der Stiefel auf
  // dieser Seite neben den Kranz.
  const date = cfg._now instanceof Date ? cfg._now : new Date();
  const advent = cfg.holiday_advent !== false && adventCandles(date) > 0;
  const sz = holidaySize(cfg);
  const corner = holidayCorner(cfg);
  const bw = Math.round(72 * sz), bh = Math.round(86 * sz);
  const nextToWreath = `${Math.round(85 * sz) + 8}px`;
  const leftPos = advent && corner === "bottom_left" ? nextToWreath : "1vw";
  const rightPos = advent && corner === "bottom_right" ? nextToWreath : "1vw";
  const stars = { low: 4, medium: 6, high: 10 }[cfg.count_preset || "medium"] || 6;
  const glints = getCachedRandomSet("boot-glints", 10, () => ({
    x: Math.random() * 12 + 2, b: Math.random() * 14 + 14, dur: Math.random() * 2 + 2.4, off: Math.random() * 10, s: Math.random() * 6 + 9,
  }));
  const html = `
    <div class="boot left" style="left:${leftPos};animation-delay:${clockDelay(7, 0)}s"><div class="flip">${bootSvg("aoc-boot-l")}</div></div>
    <div class="boot right" style="right:${rightPos};animation-delay:${clockDelay(7, 3.5)}s">${bootSvg("aoc-boot-r")}</div>
    ${glints.slice(0, stars).map((g, i) => `<div class="bt-glint" style="${i % 2 ? "right" : "left"}:${g.x.toFixed(1)}vw;bottom:${g.b.toFixed(1)}vh;width:${g.s.toFixed(0)}px;height:${g.s.toFixed(0)}px;animation-duration:${g.dur.toFixed(1)}s;animation-delay:${clockDelay(g.dur, g.off)}s"></div>`).join("")}`;
  const css = `
    ${overlayBaseCss("boots", `z-index:9998; opacity:${layerOpacity(cfg)};`)}
    .boot { position:absolute; bottom:0.5vh; width:${bw}px; height:${bh}px; transform-origin:bottom center; animation:bt-wiggle 7s ease-in-out infinite; }
    .boot .flip { width:100%; height:100%; transform:scaleX(-1); }
    @keyframes bt-wiggle { 0%,82%,100% { transform:rotate(0); } 85% { transform:rotate(-4deg); } 88% { transform:rotate(3deg); } 91% { transform:rotate(-2deg); } 94% { transform:rotate(0); } }
    .bt-glint { position:absolute; background:#ffe48a;
      clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%); animation:bt-twinkle ease-in-out infinite; }
    @keyframes bt-twinkle { 0%,100% { opacity:.2; transform:scale(.6); } 50% { opacity:1; transform:scale(1); } }
  `;
  return { css, html: `<div class="boots" aria-hidden="true">${html}</div>` };
}

// 🕯️ Adventskranz: unten rechts, nur am 1. – 4. Advent-Sonntag. So viele
// Kerzen brennen, wie Advent ist; schon öfter angezündete Kerzen sind ein
// Stück kürzer. Für schwache Geräte (Fire TV) bewusst sparsam: der Kranz ist
// ein festes Bild (wird nur einmal gezeichnet). Nur die Flammen
// liegen als eigene kleine Ebenen darüber und flackern per transform/opacity
// (läuft auf der Grafikkarte, kein Neuzeichnen vom Kranz, kein Filter).
// cfg._now = anderes Datum (für die Editor-Vorschau des nächsten Advents).
const ADVENT_VB = [200, 170]; // Zeichenfläche (Breite, Höhe)
// Kerzen: [x, Fuß-y, Breite, volle Höhe] - hinten etwas kleiner (Perspektive).
// Reihenfolge = Reihenfolge des Anzündens (1. Advent = erste Kerze).
// Im Zickzack verteilt, damit keine Kerze eine andere verdeckt.
const ADVENT_CANDLES = [[84, 110, 22, 58], [154, 114, 22, 58], [122, 139, 25, 60], [48, 132, 24, 60]];

function adventCandleTop(k, n) {
  const [, base, , h] = ADVENT_CANDLES[k];
  // Kerze 1 brennt schon am längsten -> ist am kürzesten
  // (pro gebranntem Advent 7 Einheiten kürzer, die Kerze vom 1. Advent ist
  // am 4. Advent also deutlich runtergebrannt)
  return base - (h - (k < n ? (n - k) * 7 : 0));
}

function adventWreathSvg(n) {
  const r1 = (v) => v.toFixed(1);
  // Tannenzweig: Mittelstiel mit abstehenden Nadeln, einmal als <symbol>,
  // dann viele Male wiederverwendet (spart Speicher und Zeichenzeit)
  let needles = "M-19 0 L19 0";
  for (let t = -17; t <= 17; t += 2.6) needles += ` M${r1(t)} 0 l4.2 -7.5 M${r1(t)} 0 l4.2 7.5`;
  // Zweige rund um den Kranz in 3 Reihen, feste "Zufalls"-Werte (sieht bei
  // jedem Neuzeichnen gleich aus)
  const GREENS = ["#14532a", "#1d6b35", "#0f4423", "#277a3f"];
  const sprigs = { back: "", front: "" };
  [[86, 29, 30, 0], [74, 23, 28, 0.5], [60, 16, 24, 0.25]].forEach(([rx, ry, cnt, sh], row) => {
    for (let i = 0; i < cnt; i++) {
      const a = ((i + sh) / cnt) * Math.PI * 2;
      const x = 100 + Math.cos(a) * rx, y = 127 + Math.sin(a) * ry;
      const jit = ((i * 37 + row * 11) % 9) - 4;
      const rot = Math.atan2(Math.sin(a) * 0.45, Math.cos(a)) * 180 / Math.PI + jit * 6;
      const sc = (0.85 + ((i * 13 + row * 5) % 5) * 0.07).toFixed(2);
      const g = `<use href="#aoc-adv-sprig" color="${GREENS[(i + row) % 4]}" transform="translate(${r1(x)} ${r1(y)}) rotate(${rot.toFixed(0)}) scale(${sc})"/>`;
      if (Math.sin(a) < 0) sprigs.back += g; else sprigs.front += g;
    }
  });
  const candle = (k) => {
    const [x, base, w] = ADVENT_CANDLES[k];
    const lit = k < n, top = adventCandleTop(k, n), h = base - top, l = x - w / 2;
    return `<g>
      <rect x="${l}" y="${top}" width="${w}" height="${h}" fill="url(#aoc-adv-wax)"/>
      <ellipse cx="${x}" cy="${base}" rx="${w / 2}" ry="3.5" fill="#8a0c14"/>
      <rect x="${r1(l + w * 0.16)}" y="${top + 4}" width="${r1(w * 0.12)}" height="${h - 8}" rx="1.5" fill="#fff" opacity=".35"/>
      <ellipse cx="${x}" cy="${top}" rx="${w / 2}" ry="4" fill="${lit ? "url(#aoc-adv-toplit)" : "#c3141f"}"/>
      <ellipse cx="${x}" cy="${top + 0.6}" rx="${r1(w / 2 - 3)}" ry="2.4" fill="${lit ? "#f6a37a" : "#9e0f19"}"/>
      <path d="M${x} ${top} v-7" stroke="#2b1d14" stroke-width="1.8" stroke-linecap="round"/>
    </g>`;
  };
  const ball = (x, y, r, gold) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#aoc-adv-${gold ? "gold" : "red"})"/>`;
  const cone = (x, y, rot, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <ellipse rx="8" ry="11" fill="#5a3216"/>
      <path d="M-7 -6 q3.5 3 7 0 q3.5 3 7 0 M-8 -1 q4 3 8 0 q4 3 8 0 M-7.5 4 q3.7 3 7.5 0 q3.7 3 7.5 0 M-5 8.5 q2.5 2.5 5 0 q2.5 2.5 5 0 M-4 -10 q2 2 4 0 q2 2 4 0"
        stroke="#a8743f" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  const cinnamon = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">
      <rect x="-14" y="-3.2" width="28" height="6.4" rx="3" fill="#b5652a"/>
      <rect x="-14" y="-3.2" width="28" height="2.4" rx="1.2" fill="#d98b45"/>
      <ellipse cx="14" cy="0" rx="2" ry="3.2" fill="#7a3d14"/></g>`;
  // Rote Bänder, die durchs Grün laufen (hinten)
  const ribbonsBack = `
    <path d="M30 112 C40 98 58 96 70 102" stroke="url(#aoc-adv-ribbon)" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M118 98 C134 94 156 98 170 112" stroke="url(#aoc-adv-ribbon)" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  // Große glänzende Schleife vorne mit langen Bändern
  const bow = `<g transform="translate(86 148) scale(.85)">
      <path d="M-3 2 C-10 14 -22 22 -30 32 L-22 33 L-17 40 C-10 28 -4 16 2 4Z" fill="#a50d18"/>
      <path d="M3 2 C8 14 14 24 26 30 L19 34 L20 42 C8 32 2 18 -1 5Z" fill="#c4121d"/>
      <path d="M0 0 C-8 -22 -40 -22 -36 -4 C-34 8 -12 6 0 0Z" fill="url(#aoc-adv-ribbon)"/>
      <path d="M0 0 C10 -22 42 -20 38 -2 C36 10 12 6 0 0Z" fill="url(#aoc-adv-ribbon)"/>
      <path d="M-30 -10 C-24 -16 -12 -12 -5 -3 M31 -9 C24 -15 12 -11 5 -3" stroke="#ff8a8a" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="0" cy="1" rx="7" ry="6.5" fill="#d8141f"/><ellipse cx="-1.5" cy="-1" rx="3" ry="2" fill="#ff7b7b" opacity=".8"/>
    </g>`;
  return `<svg viewBox="0 0 ${ADVENT_VB[0]} ${ADVENT_VB[1]}" style="width:100%;height:100%;overflow:visible">
    <defs>
      <symbol id="aoc-adv-sprig" overflow="visible"><path d="${needles}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/></symbol>
      <linearGradient id="aoc-adv-wax" x1="0" x2="1"><stop offset="0" stop-color="#8e0b13"/><stop offset=".22" stop-color="#e3121e"/><stop offset=".4" stop-color="#ff3b3b"/><stop offset=".62" stop-color="#e0111c"/><stop offset="1" stop-color="#7a0910"/></linearGradient>
      <radialGradient id="aoc-adv-toplit" cx=".5" cy=".3"><stop offset="0" stop-color="#ffd2a8"/><stop offset="1" stop-color="#f07a5a"/></radialGradient>
      <linearGradient id="aoc-adv-ribbon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4a4a"/><stop offset=".5" stop-color="#e0101c"/><stop offset="1" stop-color="#9c0a14"/></linearGradient>
      <radialGradient id="aoc-adv-gold" cx=".35" cy=".35"><stop offset="0" stop-color="#fff6c0"/><stop offset=".45" stop-color="#e8b520"/><stop offset="1" stop-color="#8a5e00"/></radialGradient>
      <radialGradient id="aoc-adv-red" cx=".35" cy=".35"><stop offset="0" stop-color="#ffb0a0"/><stop offset=".45" stop-color="#d8141f"/><stop offset="1" stop-color="#6e0610"/></radialGradient>
      <radialGradient id="aoc-adv-shadow"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="100" cy="146" rx="98" ry="20" fill="url(#aoc-adv-shadow)"/>
    <ellipse cx="100" cy="127" rx="78" ry="25" fill="none" stroke="#123d22" stroke-width="20"/>
    ${sprigs.back}${ribbonsBack}
    ${cone(42, 112, -25, 0.9)}${cinnamon(152, 108, 18)}${ball(52, 104, 4, true)}${ball(100, 101, 4, true)}${ball(112, 103, 3.4, false)}${ball(160, 116, 3.6, true)}
    ${candle(0)}${candle(1)}
    ${sprigs.front}
    ${cinnamon(44, 134, -20)}${cinnamon(150, 140, 30)}
    ${cone(160, 124, 20)}${cone(60, 150, -10, 0.9)}${cone(132, 152, 15, 0.85)}
    ${candle(2)}${candle(3)}
    ${ball(28, 124, 4.5, true)}${ball(36, 140, 4, false)}${ball(172, 132, 4.5, false)}${ball(178, 120, 3.6, true)}
    ${ball(56, 132, 3.8, true)}${ball(146, 128, 3.8, true)}${ball(110, 156, 4.2, false)}${ball(70, 158, 4, true)}${ball(150, 156, 3.8, true)}${ball(44, 154, 3.6, false)}
    ${bow}
  </svg>`;
}

function renderAdvent(cfg, hass, hostEl) {
  const date = cfg._now instanceof Date ? cfg._now : new Date();
  const n = adventCandles(date) || 1;
  const [VW, VH] = ADVENT_VB;
  const ww = Math.round(85 * holidaySize(cfg)); // Kranz-Breite (mittel = 85 px)
  // Flammen als eigene Ebenen über dem festen Kranz-Bild (so groß wie Eule,
  // Mond und Sonne: 85 px breit, ohne Lichtschein)
  let lights = "";
  for (let k = 0; k < n; k++) {
    const x = ADVENT_CANDLES[k][0], top = adventCandleTop(k, n) - 7;
    const left = (x / VW * 100).toFixed(2), tp = (top / VH * 100).toFixed(2);
    lights += `<div class="adv-flame" style="left:${left}%;top:${tp}%;animation-delay:${clockDelay(1.7, k * 0.45)}s">
        <svg viewBox="-8 -24 16 26" width="100%" height="100%"><path d="M0 -24 C7 -14 8 -5 0 1 C-8 -5 -7 -14 0 -24Z" fill="#ffd21f"/><path d="M0 -24 C7 -14 8 -5 0 1 C-8 -5 -7 -14 0 -24Z" fill="none" stroke="#ff9c1a" stroke-width="1.2"/><path d="M0 -13 C3 -8 3.5 -3 0 0 C-3.5 -3 -3 -8 0 -13Z" fill="#fffbe0"/></svg>
      </div>`;
  }
  const css = `
    ${overlayBaseCss("advent", `z-index:9998; opacity:${layerOpacity(cfg)};`)}
    .advent .wreath { position:absolute; ${holidayCorner(cfg).replace("_", ":0; ")}:0; width:${ww}px; height:${Math.round(ww * VH / VW)}px; }
    .advent .wreath > svg { display:block; }
    .advent .adv-flame { position:absolute; width:10%; height:16%; transform:translate(-50%, -100%); transform-origin:50% 100%;
      animation:adv-flicker 1.7s ease-in-out infinite; }
    .advent .adv-flame svg { display:block; overflow:visible; }
    @keyframes adv-flicker { 0%,100% { transform:translate(-50%, -100%) scale(1,1); } 30% { transform:translate(-50%, -100%) scale(.93,1.07); }
      55% { transform:translate(-50%, -100%) scale(1.05,.95); } 80% { transform:translate(-50%, -100%) scale(.97,1.03); } }
  `;
  return { css, html: `<div class="advent" aria-hidden="true"><div class="wreath" data-candles="${n}">${adventWreathSvg(n)}${lights}</div></div>` };
}

// 🎆 Silvester: Raketen steigen auf und platzen in der oberen Hälfte zu
// bunten Funken (kein Konfetti, damit die Anzeige lesbar bleibt).
function renderFireworks(cfg, hass, hostEl) {
  const n = { low: 3, medium: 5, high: 8 }[cfg.count_preset || "medium"] || 5;
  const COLORS = ["255,90,95", "255,209,102", "95,211,141", "90,176,255", "199,146,255", "255,159,67"];
  const SPARKS = 14;
  const rockets = getCachedRandomSet("fireworks", 8, () => ({
    x: Math.random() * 80 + 10, y: Math.random() * 33 + 12, r: Math.random() * 6 + 9,
    dur: Math.random() * 1.6 + 3.8, off: Math.random() * 20,
    a: Array.from({ length: SPARKS }, (_, i) => (i * 360 / SPARKS + Math.random() * 10 - 5).toFixed(0)),
    rr: Array.from({ length: SPARKS }, () => (Math.random() * 0.3 + 0.75).toFixed(2)),
  }));
  const html = rockets.slice(0, n).map((f, k) => {
    const c = COLORS[k % COLORS.length];
    const sparks = f.a.map((a, i) => `<b class="spark" style="--a:${a}deg;--r:${(f.r * f.rr[i]).toFixed(1)}vh"></b>`).join("");
    return `<div class="fw" style="left:${f.x.toFixed(1)}vw;top:${f.y.toFixed(1)}vh;--c:rgb(${c});--c2:rgba(${c},.45);--fly:${(100 - f.y + 10).toFixed(0)}vh;--d:${f.dur.toFixed(2)}s;--dl:${clockDelay(f.dur, f.off)}s"><b class="flash"></b><b class="rocket"></b>${sparks}</div>`;
  }).join("");
  const css = `
    ${overlayBaseCss("fireworks", `opacity:${layerOpacity(cfg)};`)}
    .fw { position:absolute; width:0; height:0; }
    .fw b { position:absolute; display:block; opacity:0; animation-duration:var(--d); animation-delay:var(--dl); animation-iteration-count:infinite; }
    .fw .rocket { left:-2px; top:0; width:4px; height:22px; border-radius:2px; background:linear-gradient(180deg, #fff, var(--c) 40%, transparent);
      animation-name:fw-launch; animation-timing-function:linear; }
    @keyframes fw-launch { 0% { transform:translateY(var(--fly)); opacity:1; } 32% { transform:translateY(0); opacity:1; } 33%,100% { transform:translateY(0); opacity:0; } }
    .fw .spark { left:-3px; top:-3px; width:6px; height:6px; border-radius:50%; background:var(--c); box-shadow:0 0 8px var(--c);
      animation-name:fw-burst; animation-timing-function:cubic-bezier(.15,.7,.3,1); }
    @keyframes fw-burst {
      0%,32% { opacity:0; transform:rotate(var(--a)) translateX(0); }
      34% { opacity:1; transform:rotate(var(--a)) translateX(4px); }
      75% { opacity:.8; transform:rotate(var(--a)) translateX(var(--r)) translateY(1vh); }
      100% { opacity:0; transform:rotate(var(--a)) translateX(calc(var(--r) * 1.12)) translateY(4vh); }
    }
    .fw .flash { left:-9vh; top:-9vh; width:18vh; height:18vh; border-radius:50%;
      background:radial-gradient(circle, var(--c2), transparent 70%); animation-name:fw-flash; animation-timing-function:ease-out; }
    @keyframes fw-flash { 0%,32% { opacity:0; } 35% { opacity:.9; } 55%,100% { opacity:0; } }
  `;
  return { css, html: `<div class="fireworks" aria-hidden="true">${html}</div>` };
}

// 💕 Valentinstag: Herzen steigen schaukelnd auf wie kleine Luftballons
function renderHearts(cfg, hass, hostEl) {
  const n = { low: 8, medium: 14, high: 22 }[cfg.count_preset || "medium"] || 14;
  const all = getCachedRandomSet("hearts", 22, () => ({
    l: Math.random() * 95, dur: Math.random() * 7 + 10, sway: (Math.random() * 2 + 3).toFixed(1),
    s: Math.floor(Math.random() * 16 + 18), off: Math.random() * 30,
    c: ["#e63950", "#ff6f91", "#ff9ab5", "#c9184a"][Math.floor(Math.random() * 4)],
  }));
  const html = all.slice(0, n).map((h) => `<div class="heart" style="left:${h.l.toFixed(1)}vw;animation-duration:${h.dur.toFixed(1)}s;animation-delay:${clockDelay(h.dur, h.off)}s"><i style="animation-duration:${h.sway}s;animation-delay:${clockDelay(+h.sway, h.off)}s"><svg width="${h.s}" height="${h.s}" viewBox="0 0 24 22" style="display:block"><path d="M12 21.5S1 14.6 1 7.4C1 3.8 3.8 1 7.2 1c2 0 3.8 1 4.8 2.6C13 2 14.8 1 16.8 1 20.2 1 23 3.8 23 7.4c0 7.2-11 14.1-11 14.1z" fill="${h.c}"/><path d="M6 5.5c1.2-1.4 3-1.2 3.8.2" stroke="rgba(255,255,255,.6)" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg></i></div>`).join("");
  const css = `
    ${overlayBaseCss("hearts", `opacity:${layerOpacity(cfg)};`)}
    .heart { position:absolute; top:0; animation:ht-rise linear infinite; will-change:transform; }
    .heart > i { display:block; animation:ht-sway ease-in-out infinite; }
    @keyframes ht-rise { 0% { transform:translateY(108vh); opacity:0; } 10% { opacity:1; } 80% { opacity:1; } 100% { transform:translateY(-10vh); opacity:0; } }
    @keyframes ht-sway { 0%,100% { transform:translateX(-1.6vw) rotate(-12deg); } 50% { transform:translateX(1.6vw) rotate(12deg); } }
  `;
  return { css, html: `<div class="hearts" aria-hidden="true">${html}</div>` };
}

// 🐰 Ostern: flacher Grasstreifen mit bunten Eiern ganz unten, ab und zu
// hoppelt der Osterhase durch - alles HINTER dem Zug (z-index 9998).
function renderEaster(cfg, hass, hostEl) {
  const interval = { low: 300, medium: 180, high: 90 }[cfg.count_preset || "medium"] || 180;
  const eggCount = { low: 4, medium: 6, high: 9 }[cfg.count_preset || "medium"] || 6;
  const pct = Math.min(40, (PERIODIC_FLIGHT_SEC.hare / interval) * 100).toFixed(3);
  const delay = periodicDelaySec(interval, "hare");
  const blades = getCachedRandomSet("easter-grass", 1, () => {
    let p = "";
    for (let x = 0; x <= 400; x += 5) {
      p += `M${x} 40 Q${x + 1} ${Math.floor(Math.random() * 14 + 8)} ${x + Math.floor(Math.random() * 4 + 2)} ${Math.floor(Math.random() * 12 + 2)} Q${x + 3} 25 ${x + 5} 40 Z `;
    }
    return p;
  })[0];
  const sz = holidaySize(cfg);
  const EGG_COLORS = [["#ff8fab", "#fff"], ["#7bdff2", "#f6f7d7"], ["#ffd166", "#ef476f"], ["#b8f2a8", "#5a7d2a"], ["#cdb4db", "#fff"], ["#f4a261", "#2a9d8f"]];
  const eggs = getCachedRandomSet("easter-eggs", 9, () => ({ jit: Math.random() * 4 - 2, rot: Math.floor(Math.random() * 28 - 14) }));
  const eggHtml = eggs.slice(0, eggCount).map((e, i) => {
    const [a, b] = EGG_COLORS[i % EGG_COLORS.length];
    return `<div class="egg" style="left:${(4 + i * (90 / eggCount) + e.jit).toFixed(1)}vw;background:repeating-linear-gradient(0deg, ${a} 0 22%, ${b} 22% 32%);transform:rotate(${e.rot}deg)"></div>`;
  }).join("");
  const hare = `<svg viewBox="0 0 60 60" style="width:100%;height:100%;overflow:visible">
    <ellipse cx="30" cy="40" rx="17" ry="13" fill="#c8a27a"/><circle cx="13" cy="42" r="5" fill="#fff"/>
    <ellipse cx="46" cy="30" rx="10" ry="9" fill="#c8a27a"/>
    <ellipse cx="45" cy="13" rx="3.4" ry="12" fill="#c8a27a" transform="rotate(-10 45 13)"/>
    <ellipse cx="50" cy="14" rx="3.4" ry="12" fill="#b88f68" transform="rotate(12 50 14)"/>
    <ellipse cx="45" cy="13" rx="1.6" ry="8" fill="#f2b6c0" transform="rotate(-10 45 13)"/>
    <circle cx="50" cy="28" r="1.6" fill="#2b1d12"/><circle cx="55.5" cy="31" r="1.3" fill="#e57a8a"/>
    <ellipse cx="38" cy="52" rx="7" ry="3" fill="#b88f68"/></svg>`;
  const css = `
    ${overlayBaseCss("easter", `z-index:9998; opacity:${layerOpacity(cfg)};`)}
    .easter .grass { position:absolute; left:0; bottom:0; width:100%; height:3.2vh; min-height:18px; }
    .easter .egg { position:absolute; bottom:max(1.6vh, 10px); width:${Math.round(18 * sz)}px; height:${Math.round(24 * sz)}px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; }
    .easter .hare { position:absolute; bottom:1vh; left:0; width:${Math.round(58 * sz)}px; height:${Math.round(58 * sz)}px; transform:translateX(-80px);
      animation:ea-run ${interval}s linear infinite; animation-delay:${delay}s; will-change:transform; }
    @keyframes ea-run { 0% { transform:translateX(-80px); } ${pct}% { transform:translateX(calc(100vw + 20px)); } 100% { transform:translateX(calc(100vw + 20px)); } }
    .easter .hop { width:100%; height:100%; transform-origin:bottom center; animation:ea-hop .55s ease-in-out infinite; }
    @keyframes ea-hop { 0%,100% { transform:translateY(0) rotate(0); } 45% { transform:translateY(-34px) rotate(-8deg); } 55% { transform:translateY(-34px) rotate(-4deg); } }
  `;
  const html = `${eggHtml}<svg class="grass" viewBox="0 0 400 40" preserveAspectRatio="none"><path d="${blades}" fill="#5aa43c"/><rect x="0" y="34" width="400" height="6" fill="#4b8f31"/></svg><div class="hare"><div class="hop">${hare}</div></div>`;
  return { css, html: `<div class="easter" aria-hidden="true">${html}</div>` };
}

// 🪟 Feste Reihenfolge von hinten nach vorne - wie ein Blick durchs Fenster.
// Sonst entschied nur, welcher Effekt zuerst gestartet ist (Zug mal vor,
// mal hinter dem Eis). 1 = Himmel, 2 = am Boden, 3 = in der Luft vor dem
// Zug, 4 = auf der Scheibe. Nicht genannt = Boden.
const LAYER_STAGE = {
  sun: 1, moon: 1, stars: 1, clouds: 1, night_sky: 1, lanterns: 1, boots: 1, advent: 1, easter: 1,
  snow: 3, rain: 3, rain_hint: 3, hail: 3, leaves: 3, blossoms: 3, fog: 3, lightning: 3, storm: 3, hearts: 3, fireworks: 3,
  dew: 4, frost: 4, icicles: 4,
};

const RENDERERS = {
  frost: renderFrost,
  rain: renderRain,
  rain_hint: renderRainHint,
  snow: renderSnow,
  leaves: renderLeaves,
  lightning: renderLightning,
  fog: renderFog,
  hail: renderHail,
  storm: renderStorm,
  clouds: renderClouds,
  stars: renderStars,
  moon: renderMoon,
  sun: renderSun,
  night_sky: renderNightSky,
  owl_birdhouse: renderOwlBirdhouse,
  santa: renderSanta,
  spider: renderSpider,
  dog: renderDog,
  dew: renderDew,

  train: renderTrain,
  bee: renderBee,
  birthday: renderBirthday,
  halloween: renderHalloween,
  blossoms: renderBlossoms,
  icicles: renderIcicles,
  lanterns: renderLanterns,
  boots: renderBoots,
  advent: renderAdvent,
  fireworks: renderFireworks,
  hearts: renderHearts,
  easter: renderEaster,
};

/* ============================== BEDINGUNGEN ============================== */
// "Wann anzeigen?" - dasselbe Format wie die Sichtbarkeit in Home Assistant
// (state, numeric_state, time, screen, user, and, or), dazu als Extra
// "period" = Zeitraum im Jahr (z. B. 17.10. bis 2.11., jedes Jahr).
// Jede Prüfung liefert nicht nur ja/nein, sondern auch einen kurzen Grund
// auf Deutsch ("Sonne ist noch oben"), damit man im Editor sieht, WARUM
// ein Effekt gerade wartet.

const MONTH_NAMES = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const WEEKDAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const WEEKDAY_NAMES = { mon: "Mo", tue: "Di", wed: "Mi", thu: "Do", fri: "Fr", sat: "Sa", sun: "So" };

// Häufige Zustände auf Deutsch (falls Home Assistant selbst keine
// Übersetzung liefert)
const STATE_LABELS = {
  on: "an", off: "aus", home: "zuhause", not_home: "unterwegs",
  above_horizon: "über dem Horizont", below_horizon: "unter dem Horizont",
  unavailable: "nicht verfügbar", unknown: "unbekannt",
  playing: "spielt", paused: "pausiert", idle: "untätig", standby: "Standby", buffering: "puffert",
  opening: "öffnet", closing: "schließt", heat: "heizen", cool: "kühlen", jammed: "blockiert",
  cleaning: "reinigt", docked: "angedockt", returning: "kehrt zurück", error: "Fehler",
  open: "offen", closed: "geschlossen", locked: "verriegelt", unlocked: "entriegelt",
  spring: "Frühling", summer: "Sommer", autumn: "Herbst", winter: "Winter",
  sunny: "sonnig", "clear-night": "klare Nacht", cloudy: "bewölkt", partlycloudy: "teilweise bewölkt",
  rainy: "Regen", pouring: "Starkregen", snowy: "Schnee", "snowy-rainy": "Schneeregen",
  hail: "Hagel", lightning: "Gewitter", "lightning-rainy": "Gewitter mit Regen",
  fog: "Nebel", windy: "windig", "windy-variant": "windig und bewölkt", exceptional: "außergewöhnlich",
};

const WEATHER_STATE_LIST = ["sunny", "clear-night", "partlycloudy", "cloudy", "rainy", "pouring", "snowy", "snowy-rainy", "hail", "lightning", "lightning-rainy", "fog", "windy", "windy-variant"];

function condEntityId(c) {
  return c?.entity || c?.entity_id || "";
}

function entityName(hass, eid) {
  return hass?.states?.[eid]?.attributes?.friendly_name || eid || "?";
}

function stateLabel(hass, eid, value) {
  const st = hass?.states?.[eid];
  if (st && typeof hass?.formatEntityState === "function") {
    try {
      const txt = hass.formatEntityState(st, value);
      if (txt && txt !== value) return txt;
    } catch (e) { /* dann eigene Liste */ }
  }
  return STATE_LABELS[value] ?? value;
}

function asList(v) {
  if (v === undefined || v === null || v === "") return [];
  return (Array.isArray(v) ? v : [v]).map((x) => String(x));
}

function parseHM(s) {
  if (!s) return null;
  const m = String(s).match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (!m) return null;
  return (+m[1]) * 3600 + (+m[2]) * 60 + (+(m[3] || 0));
}

function fmtHM(s) {
  const m = String(s || "").match(/^(\d{1,2}):(\d{2})/);
  return m ? `${m[1].padStart(2, "0")}:${m[2]}` : "";
}

// "10-17" -> {m: 10, d: 17}
function parseMD(s) {
  const m = String(s || "").match(/^(\d{1,2})-(\d{1,2})$/);
  if (!m) return null;
  const mo = +m[1], d = +m[2];
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return { m: mo, d };
}

function fmtMD(s, long = false) {
  const p = parseMD(s);
  if (!p) return "?";
  return long ? `${p.d}. ${MONTH_NAMES[p.m - 1]}` : `${p.d}.${p.m}.`;
}

// Prüft EINE Bedingung. Rückgabe: { ok, reason, missing }
function evalCondition(c, hass, now = new Date()) {
  if (!c || typeof c !== "object") return { ok: true, reason: "" };
  const type = c.condition || (c.conditions ? "and" : (condEntityId(c) ? "state" : ""));

  if (type === "and" || type === "or") {
    const kids = Array.isArray(c.conditions) ? c.conditions : [];
    if (!kids.length) return { ok: true, reason: "" };
    const results = kids.map((k) => evalCondition(k, hass, now));
    if (type === "and") {
      // Fehlende Entitäten zuerst melden - das muss man reparieren
      const bad = results.find((r) => !r.ok && r.missing) || results.find((r) => !r.ok);
      return bad ? { ok: false, reason: bad.reason, missing: bad.missing } : { ok: true, reason: "" };
    }
    if (results.some((r) => r.ok)) return { ok: true, reason: "" };
    return { ok: false, reason: "keine der ODER-Möglichkeiten trifft zu", missing: results.some((r) => r.missing) };
  }

  if (type === "state" || type === "numeric_state") {
    const eid = condEntityId(c);
    if (!eid) return { ok: false, reason: "keine Entität gewählt", missing: true };
    const st = hass?.states?.[eid];
    if (!st) return { ok: false, reason: `⚠️ ${eid} nicht gefunden`, missing: true };
    const name = entityName(hass, eid);
    if (type === "numeric_state") {
      const v = parseFloat(st.state);
      if (Number.isNaN(v)) return { ok: false, reason: `${name} ist keine Zahl` };
      const above = c.above !== undefined && c.above !== "" ? parseFloat(c.above) : null;
      const below = c.below !== undefined && c.below !== "" ? parseFloat(c.below) : null;
      if (above !== null && !(v > above)) return { ok: false, reason: `${name} ist ${v} (soll über ${above})` };
      if (below !== null && !(v < below)) return { ok: false, reason: `${name} ist ${v} (soll unter ${below})` };
      return { ok: true, reason: "" };
    }
    const cur = String(st.state);
    const want = asList(c.state);
    const wantNot = asList(c.state_not);
    if (want.length && !want.includes(cur)) {
      if (eid === "sun.sun") return { ok: false, reason: cur === "above_horizon" ? "Sonne ist noch oben" : "Sonne ist schon unter" };
      return { ok: false, reason: `${name} ist ${stateLabel(hass, eid, cur)}` };
    }
    if (wantNot.length && wantNot.includes(cur)) {
      return { ok: false, reason: `${name} ist ${stateLabel(hass, eid, cur)}` };
    }
    return { ok: true, reason: "" };
  }

  if (type === "time") {
    const sec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const wd = Array.isArray(c.weekdays) ? c.weekdays : (c.weekday ? asList(c.weekday) : []);
    if (wd.length && !wd.includes(WEEKDAY_KEYS[now.getDay()])) {
      return { ok: false, reason: `nur ${wd.map((d) => WEEKDAY_NAMES[d] || d).join(", ")}` };
    }
    const a = parseHM(c.after), b = parseHM(c.before);
    let inside = true;
    if (a !== null && b !== null) inside = a <= b ? (sec >= a && sec < b) : (sec >= a || sec < b);
    else if (a !== null) inside = sec >= a;
    else if (b !== null) inside = sec < b;
    if (inside) return { ok: true, reason: "" };
    if (a !== null && b !== null) return { ok: false, reason: `nur ${fmtHM(c.after)}–${fmtHM(c.before)} Uhr` };
    if (a !== null) return { ok: false, reason: `erst ab ${fmtHM(c.after)} Uhr` };
    return { ok: false, reason: `nur bis ${fmtHM(c.before)} Uhr` };
  }

  if (type === "period") {
    const f = parseMD(c.from), t = parseMD(c.to);
    if (!f || !t) return { ok: false, reason: "Zeitraum unvollständig" };
    const today = (now.getMonth() + 1) * 100 + now.getDate();
    const from = f.m * 100 + f.d, to = t.m * 100 + t.d;
    const inside = from <= to ? (today >= from && today <= to) : (today >= from || today <= to);
    return inside ? { ok: true, reason: "" } : { ok: false, reason: `erst ab ${fmtMD(c.from, true)}` };
  }

  if (type === "screen") {
    try {
      const ok = c.media_query ? window.matchMedia(c.media_query).matches : true;
      return ok ? { ok: true, reason: "" } : { ok: false, reason: "falsche Bildschirmgröße" };
    } catch (e) { return { ok: false, reason: "Bildschirm-Bedingung fehlerhaft" }; }
  }

  if (type === "user") {
    const id = hass?.user?.id;
    const users = asList(c.users);
    if (!users.length) return { ok: true, reason: "" };
    return users.includes(id) ? { ok: true, reason: "" } : { ok: false, reason: "anderer Benutzer" };
  }

  return { ok: false, reason: `unbekannte Bedingung „${type || "?"}“` };
}

// Eine Liste = alle müssen stimmen (wie bei HA)
function evalConditions(list, hass, now = new Date()) {
  if (!Array.isArray(list) || !list.length) return { ok: true, reason: "" };
  return evalCondition({ condition: "and", conditions: list }, hass, now);
}

// Alle Entitäten, die in Bedingungen vorkommen (damit die Karte genau
// diese beobachtet und sonst nichts)
function collectConditionEntities(list, out = new Set()) {
  for (const c of Array.isArray(list) ? list : []) {
    if (!c || typeof c !== "object") continue;
    const eid = condEntityId(c);
    if (eid) out.add(eid);
    if (Array.isArray(c.conditions)) collectConditionEntities(c.conditions, out);
  }
  return out;
}

// Enthält die Liste Bedingungen, die von der Uhrzeit abhängen?
function hasTimeConditions(list) {
  for (const c of Array.isArray(list) ? list : []) {
    if (!c) continue;
    if (c.condition === "time" || c.condition === "period") return true;
    if (Array.isArray(c.conditions) && hasTimeConditions(c.conditions)) return true;
  }
  return false;
}

// Kurze Beschreibung einer Bedingung für Zusammenfassungen
function describeCondition(c, hass) {
  if (!c) return "";
  const type = c.condition || "state";
  if (type === "and") return "UND-Regel";
  if (type === "or") return "ODER-Regel";
  if (type === "period") return `${fmtMD(c.from)}–${fmtMD(c.to)}`;
  if (type === "time") {
    const wd = Array.isArray(c.weekdays) && c.weekdays.length ? ` (${c.weekdays.map((d) => WEEKDAY_NAMES[d] || d).join(",")})` : "";
    if (c.after && c.before) return `${fmtHM(c.after)}–${fmtHM(c.before)}${wd}`;
    if (c.after) return `ab ${fmtHM(c.after)}${wd}`;
    if (c.before) return `bis ${fmtHM(c.before)}${wd}`;
    return `Uhrzeit${wd}`;
  }
  if (type === "screen") return "Bildschirm";
  if (type === "user") return "Benutzer";
  const eid = condEntityId(c);
  if (!eid) return "Bedingung";
  if (eid === "sun.sun") {
    const w = asList(c.state)[0] || "";
    return w === "below_horizon" ? "nur nachts" : w === "above_horizon" ? "nur tagsüber" : "Sonne";
  }
  const name = entityName(hass, eid);
  if (type === "numeric_state") {
    const parts = [];
    if (c.above !== undefined && c.above !== "") parts.push(`> ${c.above}`);
    if (c.below !== undefined && c.below !== "") parts.push(`< ${c.below}`);
    return `${name} ${parts.join(" und ")}`;
  }
  const want = asList(c.state), not = asList(c.state_not);
  if (want.length) return `${name} ${want.map((v) => stateLabel(hass, eid, v)).join("/")}`;
  if (not.length) return `${name} nicht ${not.map((v) => stateLabel(hass, eid, v)).join("/")}`;
  return name;
}

function describeConditions(list, hass) {
  if (!Array.isArray(list) || !list.length) return "immer";
  return list.map((c) => describeCondition(c, hass)).join(" · ");
}

// Welche Einzel-Effekte ein Effekt-Eintrag gerade zeigt (die Wetter-
// Automatik wird dabei in Regen/Schnee/Mond/... übersetzt)
function eventsForConfig(cfg, hass) {
  if (!cfg) return [];
  // Wetter-Automatik: alles Wetter-Wissen steckt in weatherInfo()
  if (cfg.event === "weather_auto") return weatherInfo(cfg, hass).events;
  if (cfg.event === "seasons" || cfg.event === "holidays") return seasonalEvents(cfg, hass);
  if (RETIRED_EVENTS[cfg.event]) return [];
  return cfg.event && cfg.event !== "off" ? [cfg.event] : [];
}

// Standardwerte eines Effekts (gleich wie bei der Einzel-Karte)
const EFFECT_DEFAULTS = {
  event: "off",
  count_preset: "medium",
  opacity_preset: "medium",
  leaf_colors: ["#c9a227", "#a83232", "#d9812c"],
  weather_entity: "",
  frost_edges: true,
  temperature_entity: "",
  rain_intensity: true,
  wind_effects: true,
  rain_entity: "",
  rain_hint: true,
  rain_puddles: true,
  dew: true,
  snow_accumulation: true,
  moon: true,
  sun: true,
  garbage_entity: "",
  lightning_entity: "",
  lightning_km: 15,
  birthday_text: "Happy Birthday!",
  birthday_text_top: 26,
  birthday_balloons: true,
  birthday_confetti: true,
  birthday_banner: true,
  birthday_lights: true,
  night_shooting_stars: true,
  night_wishstar: true,
  night_comet: true,
  halloween_pumpkins: true,
  halloween_ghost: true,
  halloween_witch: true,
  halloween_webs: true,
  halloween_bats: true,
  halloween_sensor: "",
  season_entity: "",
  season_spring: true,
  season_summer: true,
  season_autumn: true,
  season_winter: true,
  holiday_halloween: true,
  holiday_martini: true,
  holiday_advent: true,
  holiday_nikolaus: true,
  holiday_christmas: true,
  holiday_silvester: true,
  holiday_valentin: true,
  holiday_easter: true,
  holiday_size: "medium",
  holiday_corner: "bottom_right",
  santa_sensor: "",
  dinner_sensor: "",
  person_entities: "",
  custom_wagon_text: "",
  custom_wagon_entity: "",
};

// Alle Entitäten, die ein Effekt-Eintrag selbst benutzt (Wetter, Schalter,
// Personen, Gäste) - auch diese muss die Karte beobachten
function entryEntities(cfg, out = new Set()) {
  for (const k of ["weather_entity", "santa_sensor", "dinner_sensor", "halloween_sensor", "custom_wagon_entity", "season_entity", "garbage_entity"]) {
    if (cfg?.[k]) out.add(cfg[k]);
  }
  if (typeof cfg?.person_entities === "string") {
    cfg.person_entities.split(",").map((s) => s.trim()).filter(Boolean).forEach((e) => out.add(e));
  }
  return out;
}

// Status eines Effekts in der Liste: läuft er gerade, und wenn nicht, warum?
function entryStatus(entry, rootConditions, hass, now = new Date()) {
  if (!entry || entry.enabled === false) return { on: false, reason: "ausgeschaltet", off: true };
  const g = evalConditions(rootConditions, hass, now);
  if (!g.ok) return { on: false, reason: g.reason, missing: g.missing, global: true };
  const e = evalConditions(entry.conditions, hass, now);
  if (!e.ok) return { on: false, reason: e.reason, missing: e.missing };
  if (entry.event === "weather_auto" && !entry.weather_entity) return { on: false, reason: "Wetter fehlt!", missing: true };
  if (entry.event === "seasons" && !entry.season_entity) return { on: false, reason: "Jahreszeiten-Sensor fehlt!", missing: true };
  // ⓘ Sensor gewählt, aber weg oder nicht verfügbar: läuft (Mond/Frost),
  // aber mit rotem Punkt und Grund, statt still leer zu bleiben
  if (entry.event === "weather_auto" && entityTrouble(hass, entry.weather_entity, "weather_entity")) return { on: false, reason: "Wetter nicht verfügbar!", missing: true };
  if (entry.event === "seasons" && entityTrouble(hass, entry.season_entity, "season_entity")) return { on: false, reason: "Jahreszeiten-Sensor nicht verfügbar!", missing: true };
  return { on: true, reason: "" };
}

/* ============================== NEUE VERSION ============================== */
// 🔄 „Neue Version da“-Hinweis – wie bei der Einkaufsliste.
// Ambient ist eine reine Karte ohne Integration. Es gibt also keinen Server,
// den man nach der Version fragen kann. Stattdessen holt die Karte ab und zu
// ihre EIGENE Datei frisch vom Home Assistant und liest dort CARD_VERSION ab.
// Ist die anders als die gerade laufende, erscheint unten ein kleiner Balken
// mit „Neu laden“.
// 📺 Fire TV schonen: erste Prüfung erst 2 Minuten nach dem Laden, danach
// höchstens alle 6 Stunden, nur wenn die Seite sichtbar ist, und für alle
// Ambient-Karten auf der Seite zusammen nur EINE Abfrage.
const AOC_UPD_FIRST_MS = 2 * 60 * 1000;
const AOC_UPD_EVERY_MS = 6 * 60 * 60 * 1000;

// Versionen vergleichen: "1.0.19" > "1.0.19-beta.2" > "1.0.19-beta.1" > "1.0.18"
function aocVerCmp(a, b) {
  const p = (v) => {
    const m = String(v || "").match(/^(\d+)\.(\d+)\.(\d+)(?:-beta\.(\d+))?/);
    return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? Infinity : +m[4]] : [0, 0, 0, 0];
  };
  const x = p(a), y = p(b);
  for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] > y[i] ? 1 : -1;
  return 0;
}

const AOC_UPD = {
  server: null,          // Version, die gerade auf dem Server liegt (null = gleich/unbekannt)
  cards: new Set(),      // alle Ambient-Karten auf der Seite
  editors: new Set(),    // offene Editoren (zeigen den Hinweis oben)
  _started: false,
  _last: 0,
  _timer: null,
  _bar: null,

  // Wo liegt unsere Datei? HA lädt Karten als <script src="…">, sonst Ladeliste des Browsers.
  url() {
    const s = [...document.querySelectorAll('script[src*="ambient-overlay-card.js"]')].pop();
    if (s) return s.src;
    try {
      const r = performance.getEntriesByType("resource").filter((e) => /\/ambient-overlay-card\.js(\?|$)/.test(e.name)).pop();
      if (r) return r.name;
    } catch (_) { /* egal */ }
    return null;
  },

  start() {
    if (this._started) return;
    this._started = true;
    this._plan(AOC_UPD_FIRST_MS);
    document.addEventListener("visibilitychange", () => {
      // Tablet/Fire TV war lange aus? Beim Aufwachen nachholen, falls fällig.
      if (!document.hidden && this._last && Date.now() - this._last >= AOC_UPD_EVERY_MS) this._plan(5000);
      this.sync();
    });
  },

  _plan(ms) {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => this.check(), ms);
  },

  async check() {
    // Seite unsichtbar oder keine Karte mehr da: nicht abfragen, später nochmal
    if (document.hidden || (!this.cards.size && !this.editors.size)) { this._plan(AOC_UPD_EVERY_MS); return; }
    this._last = Date.now();
    try {
      const url = this.url();
      if (url) {
        const res = await fetch(url + (url.includes("?") ? "&" : "?") + "aoc_check=" + Date.now(), { cache: "no-store" });
        if (res.ok) {
          const m = (await res.text()).match(/const CARD_VERSION\s*=\s*"([^"]+)"/);
          const found = m && m[1] !== CARD_VERSION ? m[1] : null;
          if (found !== this.server) {
            this.server = found;
            this.editors.forEach((ed) => { try { ed._render(); } catch (_) { /* egal */ } });
          }
        }
      }
    } catch (_) { /* kein Netz – kein Drama, in 6 Stunden nochmal */ }
    this.sync();
    this._plan(AOC_UPD_EVERY_MS);
  },

  // Text für Balken und Editor
  text() {
    if (!this.server) return "";
    return aocVerCmp(this.server, CARD_VERSION) > 0
      ? TH(`🔄 <b>Neue Version ${this.server} ist da (hier läuft noch ${CARD_VERSION}).</b>`)
      : TH(`🔄 <b>Auf dem Server liegt Version ${this.server} (hier läuft noch ${CARD_VERSION}).</b>`);
  },

  _skipped() {
    try { return localStorage.getItem("aoc_upd_skip") === this.server; } catch (_) { return false; }
  },

  // Balken unten auf dem Dashboard zeigen/verstecken – nur wenn mindestens eine
  // Ambient-Karte gerade sichtbar ist (folgt also auch den visibility-Bedingungen)
  sync() {
    const anyVisible = [...this.cards].some((c) => c._portalHost && c._portalHost.style.display !== "none");
    const show = !!this.server && !this._skipped() && !document.hidden && anyVisible;
    if (!show) { if (this._bar) this._bar.style.display = "none"; return; }
    if (!this._bar) {
      this._bar = document.createElement("div");
      this._bar.style.cssText = "position:fixed; left:50%; bottom:16px; transform:translateX(-50%); z-index:2147483647; max-width:calc(100vw - 32px);";
      const sh = this._bar.attachShadow({ mode: "open" });
      sh.innerHTML = TH(`<style>
          .bar { display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:12px; font:14px/1.35 var(--paper-font-body1_-_font-family, Roboto, sans-serif);
            background:var(--card-background-color, #fff); color:var(--primary-text-color, #222);
            border:2px solid var(--primary-color, #03a9f4); box-shadow:0 2px 8px rgba(0,0,0,.25); }
          .bar b { flex:1; font-weight:500; }
          button { font:inherit; cursor:pointer; white-space:nowrap; border-radius:18px; padding:6px 14px; border:1px solid var(--primary-color, #03a9f4); }
          .go { background:var(--primary-color, #03a9f4); color:var(--text-primary-color, #fff); font-weight:600; }
          .x { background:none; color:inherit; border-color:transparent; padding:6px 8px; }
          button:focus-visible { outline:3px solid var(--accent-color, #ff9800); outline-offset:2px; }
        </style>
        <div class="bar"><span class="t"></span><button class="go" type="button">Neu laden</button><button class="x" type="button" title="Für diese Version nicht mehr zeigen">✕</button></div>`);
      sh.querySelector(".go").addEventListener("click", () => this.reload());
      sh.querySelector(".x").addEventListener("click", () => {
        try { localStorage.setItem("aoc_upd_skip", this.server); } catch (_) { /* egal */ }
        this.sync();
      });
      document.body.appendChild(this._bar);
    }
    const t = this._bar.shadowRoot.querySelector(".t");
    const html = this.text();
    if (t.innerHTML !== html) t.innerHTML = html;
    this._bar.style.display = "";
  },

  // „Neu laden“: Datei einmal am Browser-Zwischenspeicher vorbei holen, dann Seite neu laden
  async reload() {
    const url = this.url();
    try { if (url) await fetch(url, { cache: "reload" }); } catch (_) { /* egal */ }
    location.reload();
  },
};

/* ============================== HAUPT-KARTE ============================== */

class AmbientOverlayCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._onThemeChange = this._onThemeChange.bind(this);
    this._onVisibilityChange = this._onVisibilityChange.bind(this);
    this._snowLevel = 0;
    this._snowTimer = null;
    this._portalHost = null;
    this._portalShadow = null;
    this._visibilityPollTimer = null;
    this._periodicStartTimes = {};
    this._wishstarTimer = null;
    this._wishstarPos = null;
    this._starsReshuffleTimer = null;
    // Verbesserung: statt einen Effekt beim Beenden sofort komplett aus
    // dem DOM zu entfernen, merkt sich diese Map, welche Effekte gerade
    // "aktiv" sind und welche gerade "ausblenden" (mit Startzeitpunkt des
    // Ausblendens). So kann jeder Effekt sanft verblassen statt abrupt zu
    // verschwinden - siehe _updateEffectLayers() weiter unten.
    this._effectLayers = new Map();
    this._fadeRemovalTimers = new Map();
  }

  _ensurePortal() {
    if (this._portalHost) return;
    this._portalHost = document.createElement("div");
    // Verbesserung (Bugfix): "position: fixed" allein reicht nicht immer -
    // manche Custom Cards (z. B. Swipe-/Karussell-Karten mit Fade-Übergang)
    // nutzen selbst einen hohen z-index für ihre eigenen Übergangs-
    // Animationen und können dadurch über unseren Effekten liegen. Ein
    // extrem hoher, praktisch nie überbotener z-index-Wert stellt sicher,
    // dass unser Effekt-Container IMMER ganz oben liegt, egal was sonst
    // noch auf der Seite ist.
    // Verbesserung: läuft die Dampflok als EIGENE Karte gleichzeitig mit
    // einem anderen Effekt, der ebenfalls unten am
    // Rand sitzt), sollen sich beide nicht zufällig überdecken je nachdem
    // welche Karte zuerst geladen wurde - die Lok bekommt deshalb einen
    // minimal höheren Wert und fährt dadurch IMMER sichtbar davor her.
    this._portalHost.style.cssText = `position:fixed; top:0; left:0; width:0; height:0; pointer-events:none;`;
    this._applyPortalZIndex();
    this._portalShadow = this._portalHost.attachShadow({ mode: "open" });
    document.body.appendChild(this._portalHost);
  }

  // Muss bei JEDEM Rendern neu gesetzt werden, nicht nur beim Anlegen:
  // wird eine bestehende Karte im Editor nachträglich auf die Dampflok
  // umgestellt (oder umgekehrt), bliebe der Wert sonst auf dem Stand von
  // damals stehen und die Lok läge plötzlich hinter einem anderen Effekt.
  _applyPortalZIndex() {
    if (!this._portalHost) return;
    const hasTrain = this._config?.event === "train" || Object.keys(this._layerCfg || {}).some((k) => k.split("#")[0] === "train");
    this._portalHost.style.zIndex = hasTrain ? "2147483647" : "2147483646";
  }

  _syncPortalVisibility() {
    if (!this._portalHost) return;

    const checkIsVisible = () => {
      if (!this.isConnected) return false;

      // Traversierung durch das Root-Dom sowie durch alle Shadow DOM Grenzen hinweg
      let node = this;
      while (node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const style = window.getComputedStyle(node);
          if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
            return false;
          }
        }
        if (node.parentElement) {
          node = node.parentElement;
        } else if (node.parentNode && node.parentNode.host) {
          node = node.parentNode.host;
        } else {
          node = null;
        }
      }

      // Prüfen, ob die Karte eine echte Position im Layout hat
      const rect = this.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0 && this.offsetParent === null) {
        // Falls die Karte durch HA als Container ausgeblendet wird
        const parent = this.parentElement || (this.getRootNode() && this.getRootNode().host);
        if (parent) {
          const pStyle = window.getComputedStyle(parent);
          if (pStyle.display === "none" || pStyle.visibility === "hidden") return false;
        }
      }

      return true;
    };

    const isVisible = checkIsVisible() && !document.hidden;
    this._portalHost.style.display = isVisible ? "" : "none";
    if (AOC_UPD.server) AOC_UPD.sync(); // 🔄 Neu-laden-Balken mitverstecken
  }

  connectedCallback() {
    window.addEventListener("set-theme", this._onThemeChange);
    window.addEventListener("resize", this._onThemeChange);
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", this._onThemeChange);
    document.addEventListener("visibilitychange", this._onVisibilityChange);

    this._ensurePortal();
    AOC_UPD.cards.add(this);
    AOC_UPD.start();
    this._syncPortalVisibility();
    this._visibilityPollTimer = setInterval(() => this._syncPortalVisibility(), 700);
    this._condTimer = setInterval(() => this._tickConditions(), 30000);
    this._render();
    this._syncForecasts();
  }

  disconnectedCallback() {
    window.removeEventListener("set-theme", this._onThemeChange);
    window.removeEventListener("resize", this._onThemeChange);
    window.matchMedia("(prefers-color-scheme: dark)").removeEventListener("change", this._onThemeChange);
    document.removeEventListener("visibilitychange", this._onVisibilityChange);
    if (this._snowTimer) {
      clearInterval(this._snowTimer);
      this._snowTimer = null;
    }
    if (this._wishstarTimer) {
      clearInterval(this._wishstarTimer);
      this._wishstarTimer = null;
    }
    if (this._starsReshuffleTimer) {
      clearInterval(this._starsReshuffleTimer);
      this._starsReshuffleTimer = null;
    }
    for (const timer of this._fadeRemovalTimers.values()) {
      clearTimeout(timer);
    }
    this._fadeRemovalTimers.clear();
    if (this._visibilityPollTimer) {
      clearInterval(this._visibilityPollTimer);
      this._visibilityPollTimer = null;
    }
    if (this._condTimer) {
      clearInterval(this._condTimer);
      this._condTimer = null;
    }
    if (this._portalHost && this._portalHost.parentNode) {
      this._portalHost.parentNode.removeChild(this._portalHost);
    }
    this._portalHost = null;
    this._portalShadow = null;
    AOC_UPD.cards.delete(this);
    AOC_UPD.sync();
    for (const eid of this._fcSubs || []) forecastRelease(this, eid);
    this._fcSubs = new Set();
  }

  _onThemeChange() {
    this._render();
  }

  _onVisibilityChange() {
    const root = this._portalShadow;
    if (!root) return;
    const hidden = document.hidden;
    let pauseStyle = root.getElementById("pause-style");
    if (!pauseStyle) {
      pauseStyle = document.createElement("style");
      pauseStyle.id = "pause-style";
      root.appendChild(pauseStyle);
    }
    pauseStyle.textContent = hidden ? "* { animation-play-state: paused !important; }" : "";
  }

  setConfig(config) {
    // 🎛️ Zwei Arten, die Karte zu benutzen:
    // - Einzel-Karte: "event: ..." (wie immer, ein Effekt pro Karte)
    // - Alles in einer Karte: "effects: [...]" (Liste mit eigenen Bedingungen)
    // Beides ist dieselbe Karte - sie schaut nur nach, was eingestellt ist.
    this._listMode = Array.isArray(config?.effects);
    if (this._listMode) {
      this._config = { ...config };
      this._entries = config.effects.map((e) => ({ ...EFFECT_DEFAULTS, ...(e || {}) }));
    } else {
      this._entries = null;
      this._config = {
        ...EFFECT_DEFAULTS,
        ...config,
      };
    }
    this._layerCfg = {};
    this._lastSig = undefined;
    this._watched = null;
    this._render();
    this._syncForecasts();
  }

  // Nutzt die Karte "Wann anzeigen?"-Bedingungen (Liste oder "Gilt für alle")?
  _usesConditions() {
    return this._listMode || (Array.isArray(this._config?.conditions) && this._config.conditions.length > 0);
  }

  // Einstellungen eines bestimmten Effekt-Layers (in der Liste hat jeder
  // Effekt seine eigenen, sonst gilt die normale Karten-Einstellung)
  _cfgFor(key) {
    return this._layerCfg?.[key] || this._config;
  }

  // "Fingerabdruck": Ändert er sich, wird neu gezeichnet - sonst nicht.
  // Darin steckt nur, was das BILD verändert: ob ein Effekt gerade läuft
  // (Ergebnis der Bedingungen, nicht jeder einzelne Zustand - ein Fire TV,
  // der von "spielt" auf "pausiert" geht, ist weiterhin "nicht aus") und
  // die Dinge, die ein Effekt selbst zeigt (Wetter, Personen, Schalter …).
  _signature() {
    const entries = this._listMode ? (this._entries || []) : [this._config];
    const now = new Date();
    const glob = evalConditions(this._config?.conditions, this._hass, now).ok ? 1 : 0;
    const per = entries.map((e) => {
      const on = e.enabled === false ? 0 : (evalConditions(e.conditions, this._hass, now).ok ? 1 : 0);
      const ev = (e.event === "seasons" || e.event === "holidays") ? eventsForConfig(e, this._hass).join("+") : "";
      return `${on}:${this._layerInputs(e)}:fr=${frostLevel(e, this._hass)}:ev=${ev}:wx=${weatherSig(e, this._hass)}`;
    }).join("|");
    return `${glob}#${per}`;
  }

  // Alles aus Home Assistant, was ein Effekt beim Zeichnen benutzt
  _layerInputs(cfg) {
    const ents = entryEntities(cfg);
    ents.add("sun.sun");
    const st = this._hass?.states || {};
    const parts = [...ents].sort().map((eid) => {
      const o = st[eid];
      if (!o) return `${eid}=-`;
      // Personen: auch Name und Bild (für den Waggon)
      return eid.startsWith("person.")
        ? `${eid}=${o.state}/${o.attributes?.friendly_name || ""}/${o.attributes?.entity_picture || ""}`
        : `${eid}=${o.state}`;
    });
    parts.push(`hw=${isHalloweenTime(cfg, this._hass) ? 1 : 0}`);
    parts.push(`gb=${garbageList(cfg, this._hass).map((g) => g.kind).join("+") || 0}`);
    return parts.join(",");
  }

  // Läuft alle 30 Sekunden: Uhrzeit- und Zeitraum-Bedingungen ändern sich
  // ja ohne dass Home Assistant etwas meldet.
  _tickConditions() {
    if (!this._hasRenderedOnce) return;
    if (!this._usesConditions()) {
      // ⚡💧 Blitz "zu alt" oder Vorbote fällig: das ändert sich mit der
      // Uhr, ohne dass Home Assistant etwas meldet
      if (this._config?.event !== "weather_auto") return;
      const wx = weatherSig(this._config, this._hass);
      if (wx !== this._lastWx) { this._lastWx = wx; this._render(true); }
      return;
    }
    const sig = this._signature();
    if (sig !== this._lastSig) {
      this._lastSig = sig;
      this._render(true);
    }
  }

  // 💧 Stündliche Vorhersage abonnieren - nur für Wetter-Effekte, die sie
  // brauchen (Regen-Vorbote oder Regenstärke), und nur wenn die
  // Wetter-Entität überhaupt eine stündliche Vorhersage kann.
  _syncForecasts() {
    const want = new Set();
    if (this.isConnected && this._hass?.connection) {
      const entries = this._listMode ? (this._entries || []) : [this._config];
      for (const e of entries) {
        if (e?.event !== "weather_auto" || e.enabled === false || !e.weather_entity) continue;
        if (e.rain_hint === false && e.rain_intensity === false) continue;
        if (forecastSupported(this._hass, e.weather_entity)) want.add(e.weather_entity);
      }
    }
    this._fcSubs = this._fcSubs || new Set();
    for (const eid of this._fcSubs) if (!want.has(eid)) { forecastRelease(this, eid); this._fcSubs.delete(eid); }
    for (const eid of want) if (!this._fcSubs.has(eid)) { forecastSubscribe(this, this._hass, eid); this._fcSubs.add(eid); }
  }

  // Neue Vorhersage da: nur neu zeichnen, wenn sich dadurch etwas ändert
  _onForecast() {
    this._tickConditions();
  }

  // Alle Entitäten, die irgendwo in den Einstellungen stehen (Bedingungen,
  // Wetter, Personen, Schalter …) plus die Sonne. Einmal pro Einstellung.
  _watchedEntities() {
    if (this._watched) return this._watched;
    const out = new Set(["sun.sun"]);
    const walk = (v) => {
      if (typeof v === "string") { if (/^[a-z_]+\.[a-z0-9_]+$/.test(v.trim())) out.add(v.trim()); else if (v.includes(",")) v.split(",").forEach(walk); }
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(this._config);
    return (this._watched = out);
  }

  // ⚡ Hat sich für DIESE Karte überhaupt etwas geändert? Home Assistant
  // meldet sich bei JEDER Änderung im Haus (oft mehrmals pro Sekunde).
  // Geändert = ein anderes Zustands-Objekt bei einer unserer Entitäten.
  // Uhrzeit-Sachen prüft ohnehin der 30-Sekunden-Takt (_tickConditions).
  _hassRelevantChange(prev, next) {
    if (!prev || !next || prev.user !== next.user || prev.connection !== next.connection || prev.themes !== next.themes) return true;
    const a = prev.states || {}, b = next.states || {};
    for (const eid of this._watchedEntities()) if (a[eid] !== b[eid]) return true;
    return false;
  }

  set hass(hass) {
    aocSetLang(hass);
    if (this._usesConditions()) {
      const first = !this._hasRenderedOnce;
      const prev = this._hass;
      this._hass = hass;
      // Nichts Wichtiges passiert: gar nichts tun (spart Rechenzeit auf
      // schwachen Geräten wie dem Fire TV). Sichtbarkeit prüft der eigene Takt.
      if (!first && !this._hassRelevantChange(prev, hass)) return;
      const sig = this._signature();
      if (first || sig !== this._lastSig) {
        this._lastSig = sig;
        this._render(!first);
        this._hasRenderedOnce = true;
      }
      this._syncPortalVisibility();
      this._syncForecasts();
      return;
    }
    const weatherEntity = this._config?.weather_entity;
    const oldWeatherState = weatherEntity ? this._hass?.states?.[weatherEntity]?.state : undefined;

    // Zusätzlich auf Änderungen bei santa_sensor/dinner_sensor prüfen -
    // sonst würde die Karte nie neu rendern, wenn sich NUR einer von
    // diesen beiden ändert (z. B. Abendessen-Schalter an/aus), ohne dass
    // sich gleichzeitig auch der Wetter-Zustand ändert.
    const santaEntity = this._config?.santa_sensor;
    const oldSantaState = santaEntity ? this._hass?.states?.[santaEntity]?.state : undefined;
    const dinnerEntity = this._config?.dinner_sensor;
    const oldDinnerState = dinnerEntity ? this._hass?.states?.[dinnerEntity]?.state : undefined;
    // Zusätzlich auf sun.sun prüfen - sonst erscheint der Mond (bzw. die
    // Sonne) nicht direkt bei Sonnenauf-/untergang, sondern erst beim
    // nächsten Neu-Rendern aus einem ganz anderen Grund (z. B. der
    // nächsten Wetter-Aktualisierung) - man müsste sonst manuell die
    // Seite neu laden, damit es rechtzeitig auftaucht.
    const oldSunState = this._hass?.states?.["sun.sun"]?.state;

    // Zusätzlich auf Änderungen bei ALLEN konfigurierten person_entities
    // prüfen - sonst würde der Zug nicht mitbekommen, wenn jemand nach
    // Hause kommt oder geht, solange nicht zufällig gleichzeitig auch
    // Wetter/Sensoren sich ändern.
    const personEntitiesForWatch = typeof this._config?.person_entities === "string"
      ? this._config.person_entities.split(",").map((s) => s.trim()).filter(Boolean)
      : [];
    const oldPersonStates = personEntitiesForWatch.map((eid) => this._hass?.states?.[eid]?.state);

    // Ebenso den Gäste-Sensor überwachen - sonst würden neu eingetragene
    // Namen erst beim nächsten Rendern aus einem anderen Grund auftauchen.
    const guestEntity = this._config?.custom_wagon_entity;
    const oldGuestState = guestEntity ? this._hass?.states?.[guestEntity]?.state : undefined;

    // 🎃 Halloween-Look: Schalter UND Datum (31.10.) beobachten. Das Datum
    // wird bei jedem Update aus Home Assistant neu geprüft - so wechselt
    // der Look um Mitternacht von selbst, ohne die Seite neu zu laden.
    const oldHalloween = this._lastHalloween;
    const oldFrost = this._lastFrost;
    // 🌧️🌬️⚡ Regenstärke, Wind, Regen-Sensor, Blitzortung, Vorbote
    const oldWx = this._lastWx;
    // 🍂🎉 Jahreszeit/Feiertag: wechselt um Mitternacht oder per Sensor
    const oldSeasonal = this._lastSeasonal;
    // 🗑️ Müll-Waggon: hängt auch an der Uhrzeit (12 Uhr)
    const oldGarbage = this._lastGarbage;

    this._hass = hass;
    const newWeatherState = weatherEntity ? hass?.states?.[weatherEntity]?.state : undefined;
    const newSantaState = santaEntity ? hass?.states?.[santaEntity]?.state : undefined;
    const newDinnerState = dinnerEntity ? hass?.states?.[dinnerEntity]?.state : undefined;
    const newSunState = hass?.states?.["sun.sun"]?.state;
    const newGuestState = guestEntity ? hass?.states?.[guestEntity]?.state : undefined;
    const newPersonStates = personEntitiesForWatch.map((eid) => hass?.states?.[eid]?.state);
    const personsChanged = oldPersonStates.some((s, i) => s !== newPersonStates[i]);
    const newHalloween = isHalloweenTime(this._config, hass);
    this._lastHalloween = newHalloween;
    const halloweenChanged = oldHalloween !== undefined && oldHalloween !== newHalloween;
    const newFrost = frostLevel(this._config, hass);
    this._lastFrost = newFrost;
    const frostChanged = oldFrost !== undefined && oldFrost !== newFrost;
    const newWx = weatherSig(this._config, hass);
    this._lastWx = newWx;
    const wxChanged = oldWx !== undefined && oldWx !== newWx;
    const isSeasonal = this._config?.event === "seasons" || this._config?.event === "holidays";
    const newSeasonal = isSeasonal ? eventsForConfig(this._config, hass).join("+") : "";
    this._lastSeasonal = newSeasonal;
    const seasonalChanged = oldSeasonal !== undefined && oldSeasonal !== newSeasonal;
    const newGarbage = garbageList(this._config, hass).map((g) => g.kind).join("+");
    this._lastGarbage = newGarbage;
    const garbageChanged = oldGarbage !== undefined && oldGarbage !== newGarbage;

    const weatherChanged = oldWeatherState !== newWeatherState || wxChanged;
    const sensorChanged = oldSantaState !== newSantaState || oldDinnerState !== newDinnerState || oldSunState !== newSunState || oldGuestState !== newGuestState || personsChanged || halloweenChanged || frostChanged || seasonalChanged || garbageChanged;

    // Sanftes Ausblenden nur bei einer ECHTEN automatischen Wetteränderung
    // (nicht beim allerersten Rendern - da gibt's ja noch nichts, von dem
    // aus geblendet werden könnte).
    const isRealWeatherChange = this._hasRenderedOnce && (weatherChanged || seasonalChanged);

    if (!this._hasRenderedOnce || weatherChanged || sensorChanged) {
      this._render(isRealWeatherChange);
      this._hasRenderedOnce = true;
    }
    this._syncPortalVisibility();
    this._syncForecasts();
  }

  _resolveEvents() {
    this._layerCfg = {};
    const cfg = this._config || {};
    const now = new Date();
    // "Gilt für alle Effekte" - stimmt das nicht, läuft gar nichts
    if (Array.isArray(cfg.conditions) && cfg.conditions.length && !evalConditions(cfg.conditions, this._hass, now).ok) {
      return [];
    }
    if (this._listMode) {
      const keys = [];
      (this._entries || []).forEach((entry, i) => {
        if (entry.enabled === false) return;
        if (!evalConditions(entry.conditions, this._hass, now).ok) return;
        for (const ev of eventsForConfig(entry, this._hass)) {
          // Kommt ein Effekt doppelt vor, bekommt der zweite einen eigenen Namen
          const key = keys.includes(ev) ? `${ev}#${i}` : ev;
          keys.push(key);
          this._layerCfg[key] = entry;
        }
      });
      return keys;
    }
    if (cfg.event === "weather_auto") {
      // Wetter, Mond (sobald die Sonne weg ist - auch bei bewölkter Nacht),
      // Frost, eigener Regen-Sensor, Blitzortung und Regen-Vorbote:
      // alles steckt in weatherInfo() (gleich wie in der Liste)
      const events = weatherInfo(cfg, this._hass).events;
      return events.length > 0 ? events : ["off"];
    }
    // Jahreszeiten / Feiertage: zeigen, was heute dran ist (oder nichts)
    if (cfg.event === "seasons" || cfg.event === "holidays" || RETIRED_EVENTS[cfg.event]) {
      const ev = eventsForConfig(cfg, this._hass);
      return ev.length ? ev : ["off"];
    }
    return [cfg.event || "off"];
  }

  getCardSize() { return 0; }

  static getStubConfig() {
    // Muss ein im Dropdown WAEHLBARER Effekt sein (siehe EVENT_CAPABILITIES),
    // sonst steht eine frisch hinzugefuegte Karte ohne Auswahl und ohne
    // Regler da. "night_sky" laeuft sofort, ganz ohne weitere Einstellungen.
    return { event: "night_sky", count_preset: "medium", opacity_preset: "medium" };
  }

  static getConfigElement() {
    return document.createElement("ambient-overlay-card-editor");
  }

  _updateSnowAccumulation(events) {
    // ☃️ Schneedecke wächst nur, wenn ein Schnee-Effekt läuft UND sie bei
    // ihm nicht abgeschaltet ist (snow_accumulation: false). Aus = auch kein
    // 15-Sekunden-Neuzeichnen, spart Last auf schwachen Geräten.
    const snowActive = events.some((k) => k.split("#")[0] === "snow" && this._cfgFor(k)?.snow_accumulation !== false);
    if (snowActive) {
      if (!this._snowTimer) {
        this._snowTimer = setInterval(() => {
          this._snowLevel = Math.min(100, this._snowLevel + 1);
          this._render();
        }, 15000);
      }
    } else {
      if (this._snowTimer) {
        clearInterval(this._snowTimer);
        this._snowTimer = null;
      }
      this._snowLevel = 0;
    }
  }

  _updateWishstar(events) {
    // Der Wunschstern steckt jetzt im Sammel-Effekt "Nachthimmel" und
    // läuft nur, wenn er dort auch angehakt ist.
    const wishstarActive = events.includes("night_sky") && this._cfgFor("night_sky")?.night_wishstar !== false;
    if (wishstarActive) {
      if (!this._wishstarTimer) {
        const cycle = { low: 12000, medium: 8000, high: 5000 }[this._cfgFor("night_sky")?.opacity_preset || "medium"] || 8000;
        const pick = () => {
          this._wishstarPos = {
            top: Math.random() * 60 + 8,
            left: Math.random() * 80 + 10,
          };
        };
        // ⚡ Sparsam: beim Weiterspringen wird NUR der Wunschstern selbst
        // versetzt und neu gestartet. Früher wurde dafür alle paar Sekunden
        // der ganze Nachthimmel (Sternschnuppen, Komet …) neu aufgebaut.
        this._wishstarTimer = setInterval(() => {
          pick();
          if (!this._moveWishstar()) this._render();
        }, cycle);
        pick();
      }
    } else {
      if (this._wishstarTimer) {
        clearInterval(this._wishstarTimer);
        this._wishstarTimer = null;
      }
      this._wishstarPos = null;
    }
  }

  // Verbesserung (Ressourcen): statt jede Sekunde zu prüfen, welcher Stern
  // "fällig" ist, mischt dieser Timer alle 4 Minuten AUF EINMAL die
  // Positionen aller Sterne komplett neu (per Cache-Löschung + Neu-Rendern).
  // Zwischen den Reshuffles läuft alles rein über CSS, ganz ohne
  // JavaScript-Beteiligung - das spart 239 von 240 Sekunden komplett den
  // Timer-Aufwand, verglichen mit einer Sekunden-Prüfung.
  // Wunschstern an die neue Stelle setzen und sein Aufblitzen neu starten,
  // ohne die übrige Nachthimmel-Ebene anzufassen. false = keiner da.
  _moveWishstar() {
    const pos = this._wishstarPos;
    if (!pos || !this._layerEls) return false;
    let moved = false;
    for (const [key, L] of this._layerEls) {
      if (key.split("#")[0] !== "night_sky") continue;
      const el = L.div.querySelector(".wishstar");
      if (!el) continue;
      const fresh = el.cloneNode(true); // neues Element = Animation beginnt von vorn
      fresh.style.top = `${pos.top.toFixed(2)}vh`;
      fresh.style.left = `${pos.left.toFixed(2)}vw`;
      el.replaceWith(fresh);
      moved = true;
    }
    return moved;
  }

  _updateStarsReshuffle(events) {
    if (events.includes("stars")) {
      if (!this._starsReshuffleTimer) {
        this._starsReshuffleTimer = setInterval(() => {
          const count = getParticleCount(this._cfgFor("stars")?.count_preset || "medium", "stars");
          _randomCache.delete(`stars:${count}`);
          this._starsGen = (this._starsGen || 0) + 1;
          this._render();
        }, 240000);
      }
    } else {
      if (this._starsReshuffleTimer) {
        clearInterval(this._starsReshuffleTimer);
        this._starsReshuffleTimer = null;
      }
    }
  }

  // Verbesserung: sorgt dafür, dass ein Effekt beim Beenden nicht sofort
  // verschwindet, sondern erst als "ausblendend" markiert und nach der
  // Fade-Dauer (FADE_DURATION_MS) endgültig entfernt wird. Wird ein Effekt
  // während des Ausblendens wieder aktiviert (z. B. schnell wechselndes
  // Wetter), springt er sofort zurück auf voll sichtbar.
  _updateEffectLayers(events, allowFade) {
    for (const ev of events) {
      const existing = this._effectLayers.get(ev);
      if (!existing || existing.fadeStartedAt !== null) {
        this._effectLayers.set(ev, { fadeStartedAt: null });
      }
    }
    for (const [key, state] of this._effectLayers.entries()) {
      if (!events.includes(key) && state.fadeStartedAt === null) {
        if (!allowFade) {
          // Manueller Wechsel (Editor-Dropdown) oder interner Timer -
          // sofort entfernen, kein Ausblenden. Sanftes Ausblenden gibt's
          // nur, wenn sich das Wetter selbstständig ändert (siehe set
          // hass() weiter oben) - dort schaut man ja nicht zwangsläufig
          // gerade auf den Bildschirm.
          this._effectLayers.delete(key);
          if (this._fadeRemovalTimers.has(key)) {
            clearTimeout(this._fadeRemovalTimers.get(key));
            this._fadeRemovalTimers.delete(key);
          }
          continue;
        }
        state.fadeStartedAt = Date.now();
        if (this._fadeRemovalTimers.has(key)) {
          clearTimeout(this._fadeRemovalTimers.get(key));
        }
        const timer = setTimeout(() => {
          const cur = this._effectLayers.get(key);
          if (cur && cur.fadeStartedAt !== null) {
            this._effectLayers.delete(key);
            this._fadeRemovalTimers.delete(key);
            this._render();
          }
        }, FADE_DURATION_MS + 150);
        this._fadeRemovalTimers.set(key, timer);
      }
    }
  }

  _render(allowFade = false) {
    if (!this._config) return;
    if (!this._portalShadow) return;

    const events = this._resolveEvents();
    this._applyPortalZIndex();
    this._updateSnowAccumulation(events);

    this._updateWishstar(events);

    this._updateStarsReshuffle(events);
    this._updateEffectLayers(events, allowFade);

    // Verbesserung: Startzeiten periodischer Effekte (Hund, Weihnachtsmann,
    // Komet) erst aufräumen, wenn der Effekt WIRKLICH komplett weg ist
    // (auch aus den Fade-Layern) - sonst würde die Position/Startzeit
    // während des sanften Ausblendens plötzlich zurückgesetzt und der
    // Effekt würde beim Verblassen sichtbar "springen".
    for (const key of Object.keys(this._periodicStartTimes)) {
      if (!this._effectLayers.has(key)) delete this._periodicStartTimes[key];
    }

    // Jeder Effekt bekommt seine eigene Ebene. Neu gezeichnet wird eine
    // Ebene NUR, wenn sich bei ihr etwas geändert hat - alle anderen laufen
    // einfach weiter (sonst springen Wolken, Regen, Ballons … jedes Mal an
    // ihren Anfang zurück, sobald sich irgendwo im Haus etwas ändert).
    const root = this._portalShadow;
    if (this._layerRoot !== root || !this._layerEls) {
      root.innerHTML = `<style>@keyframes fx-fade-out { from { opacity: 1; } to { opacity: 0; } }</style>`;
      this._layerEls = new Map();
      this._layerRoot = root;
    }
    const dark = isDarkModeActive(this._hass, this) ? 1 : 0;
    const day = new Date().toDateString(); // z. B. Mondphase wechselt täglich
    const seen = new Set();
    for (const [event, state] of this._effectLayers.entries()) {
      const base = event.split("#")[0];
      const renderer = RENDERERS[base];
      if (!renderer) continue;
      // Ausblendende Layer behalten ihre letzten Einstellungen
      if (this._layerCfg?.[event]) state.cfg = this._layerCfg[event];
      const layerCfg = state.cfg || this._config;
      let cfgForRender = layerCfg;
      // 🌧️🌬️ Regenstärke und Wind in Stufen - eine neue Stufe zeichnet neu
      const wxLayer = (base === "rain" || base === "snow" || base === "hail" || base === "rain_hint")
        ? (() => { const i = weatherInfo(layerCfg, this._hass); return { rain: i.rain, wind: i.wind }; })()
        : null;
      if (base === "snow") {
        cfgForRender = { ...layerCfg, _snowLevel: this._snowLevel, _wx: wxLayer };
      } else if (wxLayer) {
        cfgForRender = { ...layerCfg, _wx: wxLayer };
      } else if (base === "frost") {
        cfgForRender = { ...layerCfg, _frostLevel: frostLevel(layerCfg, this._hass) };
      } else if (base === "advent" || base === "boots") {
        // 📐 Belegte Ecken (Sonne/Mond, Eule) kennt nur die Karte selbst
        cfgForRender = { ...layerCfg, _blockedCorners: blockedHolidayCorners(this._listMode ? this._entries : [this._config]) };
      } else if (base === "night_sky") {
        // Der Wunschstern steckt im Sammel-Effekt "Nachthimmel" - die
        // zufällige Position muss also unter DIESEM Namen durchgereicht
        // werden, sonst landet der Stern immer auf dem Standardwert.
        cfgForRender = { ...layerCfg, _wishstarPos: this._wishstarPos };
      } else if (base === "dog") {
        if (!this._periodicStartTimes[event]) {
          const [min, max] = [10, 80];
          this._periodicStartTimes[event] = {
            startHeight: Math.random() * (max - min) + min,
            drift: Math.random() * 16 - 8,
          };
        }
        const pState = this._periodicStartTimes[event];
        cfgForRender = {
          ...layerCfg,
          _startHeight: pState.startHeight,
          _drift: pState.drift,
        };
      }
      // Die Wunschstern-Stelle zählt nicht: die setzt _moveWishstar() direkt
      const sig = JSON.stringify([event, { ...cfgForRender, _wishstarPos: undefined }, this._layerInputs(layerCfg), dark, day, base === "moon" ? moonLook(new Date()) : "",
        base === "stars" ? (this._starsGen || 0) : 0]);
      let L = this._layerEls.get(event);
      if (!L) {
        L = { style: document.createElement("style"), div: document.createElement("div"), sig: null };
        root.appendChild(L.style);
        root.appendChild(L.div);
        this._layerEls.set(event, L);
      }
      if (L.sig !== sig) {
        const { css, html, mount } = renderer(cfgForRender, this._hass, this);
        L.style.textContent = css;
        L.div.innerHTML = html;
        // Effekte, die einmal auf ein Canvas malen (z. B. ❄️ Frost)
        if (mount) { try { mount(L.div); } catch (_) { /* nur Optik */ } }
        L.sig = sig;
      }
      // Ausblenden: nur die Hülle bekommt die Blende, der Inhalt läuft weiter
      // Eigene Etage je Ebene: die z-index-Werte im Inneren gelten nur noch
      // innerhalb dieser Etage, die Etage selbst legt vorne/hinten fest
      const stage = `position: relative; z-index: ${LAYER_STAGE[base] || 2};`;
      const layerStyle = stage + (state.fadeStartedAt !== null
        ? `animation: fx-fade-out ${(FADE_DURATION_MS / 1000).toFixed(2)}s linear forwards;`
        : "opacity: 1;");
      if (L.div.getAttribute("style") !== layerStyle) L.div.setAttribute("style", layerStyle);
      seen.add(event);
    }
    for (const [key, L] of this._layerEls) {
      if (seen.has(key)) continue;
      L.style.remove();
      L.div.remove();
      this._layerEls.delete(key);
    }

    this._onVisibilityChange();
  }
}

/* ============================== VISUELLER EDITOR ============================== */

// Die Effekte als Kacheln: [Schlüssel, Symbol, Kurzname, voller Name]
const EFFECT_TILES = [
  ["weather_auto", "🌦️", "Wetter", "Wetter-Automatik"],
  ["night_sky", "🌠", "Nacht", "Nachthimmel"],
  ["birthday", "🎂", "Geburtstag", "Geburtstag"],
  ["seasons", "🍂", "Jahreszeit", "Jahreszeiten"],
  ["holidays", "🎉", "Feiertage", "Feiertage"],
  ["train", "🚂", "Zug", "Dampflok & Schnellzug"],
  ["dog", "🐕", "Hund", "Labrador"],
  ["owl_birdhouse", "🦉", "Eule", "Eule & Vogelhaus"],
  ["spider", "🕷️", "Spinne", "Spinne"],
  ["off", "⭘", "Aus", "Aus"],
];

// Teile der Sammel-Effekte: [Schlüssel, Symbol, Name, kurze Erklärung]
const EFFECT_PARTS = {
  birthday: [
    ["birthday_balloons", "🎈", "Luftballons", "Steigen von unten auf"],
    ["birthday_confetti", "🎊", "Konfetti", "Rieselt von oben"],
    ["birthday_banner", "🚩", "Wimpelkette", "Oben, mit deinem Text"],
    ["birthday_lights", "💡", "Lichterkette", "Blinkt am oberen Rand"],
  ],
  night_sky: [
    ["night_shooting_stars", "🌠", "Sternschnuppen", "Huschen schräg übers Bild"],
    ["night_wishstar", "⭐", "Wunschstern", "Funkelt und springt weiter"],
    ["night_comet", "☄️", "Komet", "Selten, mit langem Schweif"],
  ],
  seasons: SEASONS.map(([key, , em, name, small]) => [`season_${key}`, em, name, small]),
  holidays: HOLIDAYS.map(([key, , em, name, when]) => [`holiday_${key}`, em, name, when]),
};

// Die Teile von Halloween (innerhalb von "Feiertage")
const HALLOWEEN_PARTS = [
    ["halloween_pumpkins", "🎃", "Kürbisse", "Flackern unten in den Ecken"],
    ["halloween_ghost", "👻", "Gespenst", "Schwebt vorbei und ruft „Buh!“"],
    ["halloween_witch", "🧙", "Hexe auf dem Besen", "Verliert ab und zu den Hut"],
    ["halloween_webs", "🕸️", "Spinnweben", "Oben in beiden Ecken"],
    ["halloween_bats", "🦇", "Fledermäuse", "Flattern durchs Bild"],
];

// Text auf dem Start-Knopf der Vorschau (nur bei Figuren, die selten kommen)
const PREVIEW_PLAY_TEXT = {
  train: "Zug jetzt losfahren lassen",
  dog: "Hund jetzt loslaufen lassen",
  holidays: "Jetzt vorbeiziehen lassen",
};

// Jeder Effekt erklärt nur, was sich bei IHM an Halloween verkleidet
const HALLOWEEN_HINTS = {
  train: "Am 31. Oktober tragen vier Waggons automatisch Kürbisse, Hexenkessel, Sarg und Süßigkeiten. Ist dieser Schalter 'an', auch an anderen Tagen. Weihnachten und Abendessen haben Vorrang.",
  dog: "Am 31. Oktober trägt der Hund automatisch Teufelshörnchen und ein Halstuch. Ist dieser Schalter 'an', auch an anderen Tagen.",
  owl_birdhouse: "Am 31. Oktober trägt die Eule nachts automatisch einen Hexenhut. Tagsüber steht ein Kürbis vor dem Vogelhäuschen, unterm Dach hängt eine Spinnwebe und der Vogel fliegt mit Hexenhut vorbei. Ist dieser Schalter 'an', auch an anderen Tagen.",
  holidays: "Ist dieser Schalter 'an', läuft Halloween auch außerhalb vom 29. – 31. Oktober.",
  weather_auto: "Am 31. Oktober leuchtet der Mond automatisch orange - in seiner echten Mondphase. Ist dieser Schalter 'an', auch an anderen Tagen.",
};

// Schalter-artige Entitäten (an/aus)
const BOOL_DOMAINS = ["input_boolean", "binary_sensor", "switch", "automation", "light", "fan"];

// Fertige Bausteine für "Wann anzeigen?": [Art, Symbol, Name, Erklärung]
const COND_BLOCKS = [
  ["night", "🌙", "Nur nachts", "wenn die Sonne untergegangen ist"],
  ["day", "☀️", "Nur tagsüber", "wenn die Sonne oben ist"],
  ["period", "📅", "Zeitraum im Jahr", "z. B. 17.10. – 2.11., jedes Jahr"],
  ["time", "🕒", "Uhrzeit von – bis", "z. B. 12:00 – 20:00, auch nur an bestimmten Tagen"],
  ["switch", "🔘", "Schalter ist an", "ein Schalter / Helfer aus Home Assistant"],
  ["person", "🏠", "Person ist zuhause", "oder unterwegs"],
  ["weather", "🌦️", "Wetter ist …", "z. B. sonnig oder Regen"],
  ["custom", "🧰", "Eigene Bedingung", "beliebige Entität: ist / ist nicht"],
];

const GROUP_TEXT = {
  or: ["ODER", "mindestens eins davon muss stimmen"],
  and: ["UND", "alles davon muss stimmen"],
};

// 🆕 "Was ist neu" im Editor: oben der orange Beta-Kasten (nur bei -beta),
// darunter die letzten Neuerungen, Neuestes oben, höchstens 15.
// Neuerungen der laufenden Beta (nur sichtbar, wenn CARD_VERSION "-beta" enthält)
const AOC_BETA_NEWS = [];
const AOC_NEWS = [
  ["1.0.26", "✨ Winter mit Funkelsternen: Unter den Eiszapfen funkeln kleine Sterne wie bei klarer Nacht statt der Glitzer-Kreuze"],
  ["1.0.25", "🎄 Adventskranz auch an Heiligabend und den Weihnachtstagen (24. – 26.12.) mit allen 4 brennenden Kerzen"],
  ["1.0.25", "🗑️ Müll-Waggon mit echten Rolltonnen wie auf dem Abfallkalender: schwarzer Korpus, Deckel in der Farbe der Müllart"],
  ["1.0.25", "🟡 Gelber Sack als Tonne mit gelbem Deckel, 🟤 Bio-Tonne mit braunem Deckel"],
  ["1.0.25", "🎅 Weihnachtsmann-Schlitten fliegt jedes Mal auf anderer Höhe und abwechselnd von rechts und links, Wunsch aus GitHub-Diskussion #7"],
  ["1.0.24", "📏 Größe der Feiertags-Symbole wählbar (Klein, Mittel, Groß), Wunsch aus GitHub-Diskussion #4"],
  ["1.0.24", "📐 Ecke für den Adventskranz wählbar, 👢 Nikolaus-Stiefel bleiben immer unten, Wunsch aus GitHub-Diskussion #4"],
  ["1.0.24", "🌙 Mond und ☀️ Sonne bei der Wetter-Automatik einzeln abschaltbar (moon / sun), Wunsch aus GitHub-Issue #5"],
  ["1.0.24", "🐶 GitHub-Baustein setup-node auf Version 7 (nur für die automatischen Tests)"],
  ["1.0.23", "⠿ Effekte per Ziehen sortieren (Finger, Maus oder Tastatur), die ↑ ↓-Knöpfe sind weg"],
  ["1.0.23", "🇬🇧 Editor auf Englisch, wenn Home Assistant nicht auf Deutsch steht"],
  ["1.0.23", "☃️ Schneedecke am Boden abschaltbar (snow_accumulation), Wunsch aus GitHub-Diskussion #2"],
  ["1.0.23", "🎄 Countdown-Waggon am Zug: Tage bis Heiligabend mit rot-blauer Lichterkette (nur bei Weihnachts-Schalter an)"],
  ["1.0.23", "🕯️ Adventskranz an den 4 Advent-Sonntagen mit 1 – 4 Kerzen, die runterbrennen, ganz ohne Sensor; 👢 Nikolaus-Stiefel nur noch am 6.12."],
  ["1.0.23", "🧪 Automatischer Browser-Test vor jedem Release, 🐶 Dependabot meldet veraltete GitHub-Bausteine"],
  ["1.0.22", "🌕 Supermond wird etwas größer, 🔴 bei einer Mondfinsternis färbt sich der Mond rötlich (total: kupferrot), alles aus dem Datum berechnet"],
  ["1.0.22", "⭐ Stern-Knopf bei den Credits: öffnet nur die GitHub-Seite der Karte, nichts wird gezählt"],
  ["1.0.22", "🎉 Jetzt offiziell in HACS (ab Home Assistant 2026.11: Marketplace), einfach über die Suche finden"],
  ["1.0.21", "🔒 Sicherheit: Namen aus Home Assistant (z. B. vom Müll-Kalender) werden im Editor sicher angezeigt. 🎨 Die Farbwahl ist weg, Farben passen sich jetzt immer automatisch an Hell/Dunkel an (alte color-Angaben werden ignoriert)"],
  ["1.0.21", "⚡ Weniger Last bei gleicher Optik, gut für schwache Geräte wie den Fire TV"],
  ["1.0.21", "🚦 Bahnübergang mit Ampel, Andreaskreuz, Schranken und Laternen; 📢 Dampflok ruft „TUUT“"],
  ["1.0.21", "🚂 Neuer Zug: blaue Dampflok und silberner Schnellzug mit eigenem Schriftzug, durchgehendes Gleis"],
  ["1.0.21", "🗑️ Echte Tret-Mülleimer, je Müllart ein eigener Waggon"],
  ["1.0.21", "❄️ Neuer Frost-Rand wie eine vereiste Scheibe, 🌫️ Morgentau als beschlagenes Fenster, 🪟 feste Reihenfolge der Ebenen"],
  ["1.0.20", "🌫️ Morgentau wieder entfernt (sah nicht schön aus)"],
  ["1.0.19", "🫧 Spritzer am Boden, 🔦 Zug nachts mit Licht, 🗑️ Müll-Waggon am Tag vor der Abholung"],
  ["1.0.19", "🎄 Eule & Vogelhäuschen im Weihnachts-Look"],
  ["1.0.19", "🎅 Neuer Weihnachtsmann-Schlitten mit 4 Rentieren und Rudi mit roter Nase, so groß wie die Hexe"],
  ["1.0.19", "🌧️ Echte Regenstärke, 🌬️ Wind, ☔ Regen-Sensor, 💧 Regen-Vorbote, ⚡ Blitzortung"],
  ["1.0.19", "🔄 „Neue Version da“-Hinweis mit Knopf „Neu laden“"],
  ["1.0.19", "🍂 Jahreszeiten und 🎉 Feiertage (mit Sensor)"],
  ["1.0.18", "🔢 Höhe des Geburtstags-Schriftzugs per Zahl eingeben"],
  ["1.0.17", "🎂 Höhe des Geburtstags-Schriftzugs einstellbar"],
  ["1.0.16", "❄️ Frost-Ränder in der Wetter-Automatik, ⓘ zum Antippen im Editor"],
  ["1.0.15", "README aufgeräumt, Credits wie bei der Einkaufsliste"],
  ["1.0.14", "🧺 Alles in einer Karte"],
  ["1.0.13", "✨ Neuer Editor"],
];

function newsHtml() {
  const beta = /-beta/.test(CARD_VERSION)
    ? `<div class="beta-box"><b>🧪 Beta ${CARD_VERSION}</b><ul>${AOC_BETA_NEWS.map((t) => `<li>${t}</li>`).join("")}</ul></div>`
    : "";
  const last = AOC_NEWS.slice(0, 15);
  return `${beta}<div class="lbl">Die letzten Neuerungen bis Version ${last[0] ? last[0][0] : CARD_VERSION}</div>
    <ul class="news">${last.map(([v, t]) => `<li><b>${v}</b> ${t}</li>`).join("")}</ul>`;
}

// ⓘ Was passiert, wenn ein gewählter Sensor fehlt oder "nicht verfügbar" ist?
// (Nr. 6: lieber ehrlich sagen, statt dass der Effekt still leer bleibt)
const MISSING_TEXT = {
  weather_entity: "Solange bleibt der Wetter-Effekt leer (nur Mond und Frost laufen weiter).",
  temperature_entity: "Solange nimmt die Karte die Temperatur aus dem Wetter-Sensor.",
  season_entity: "Solange bleibt der Effekt leer.",
  rain_entity: "Kein Problem: Solange entscheidet der Wetter-Sensor, ob es regnet.",
  lightning_entity: "Kein Problem: Solange entscheidet der Wetter-Sensor, ob es blitzt.",
  santa_sensor: "Solange zählt er als „aus“.",
  dinner_sensor: "Solange zählt er als „aus“.",
  halloween_sensor: "Solange zählt er als „aus“ (das Datum gilt trotzdem).",
  custom_wagon_entity: "Solange gilt der Gäste-Text darunter.",
  garbage_entity: "Solange fährt kein Müll-Waggon mit.",
};
// Diese Entitäten beobachtet der Editor, damit der Hinweis von selbst kommt und geht
const PICKER_KEYS = Object.keys(MISSING_TEXT);

// Ist eine gewählte Entität weg oder nicht verfügbar? null = alles gut
function entityTrouble(hass, eid, key) {
  if (!eid || !hass?.states) return null;
  const st = hass.states[eid];
  if (!st) return "missing";
  const v = String(st.state).toLowerCase();
  if (v === "unavailable") return "unavailable";
  // Blitzortung meldet "unknown", wenn gerade kein Blitz da ist - das ist normal
  if (v === "unknown" && key !== "lightning_entity") return "unavailable";
  return null;
}

const EDITOR_CSS = `
  :host { display: block; }
  .wrap { padding: 4px 0 8px; color: var(--primary-text-color, #212121); font-family: inherit; }

  /* Vorschau */
  .pv { position: relative; width: 100%; height: 180px; overflow: hidden; border-radius: 14px; margin-bottom: 6px;
    background: linear-gradient(180deg, #16202e, #2c3e50); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08); }
  .pv-stage { position: absolute; top: 0; left: 0; transform-origin: top left; }
  .pv-msg { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.6); font-size: 13px; text-align: center; padding: 0 20px; }
  .pv-tag { position: absolute; left: 10px; top: 10px; background: rgba(0,0,0,.45); color: #fff;
    font-size: 11px; padding: 3px 8px; border-radius: 10px; pointer-events: none; }
  .play { position: absolute; right: 10px; top: 8px; display: none; align-items: center; gap: 6px;
    background: rgba(255,255,255,0.93); color: #1a1a1a; border: none; border-radius: 16px; padding: 6px 12px;
    font: 500 13px inherit; font-family: inherit; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.3); }
  .play.show { display: flex; }
  .play svg { width: 16px; height: 16px; }

  /* Aufklapp-Bereiche */
  .panel { border-top: 1px solid var(--divider-color, rgba(127,127,127,.25)); }
  .head { display: flex; align-items: center; gap: 12px; width: 100%; padding: 14px 4px; background: none; border: none;
    color: inherit; font: inherit; font-size: 16px; font-weight: 500; cursor: pointer; text-align: left; }
  .head .ic { width: 24px; text-align: center; font-size: 18px; }
  .head .sum { margin-left: auto; color: var(--secondary-text-color, #727272); font-weight: 400; font-size: 13px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 55%; display: flex; align-items: center; gap: 7px; }
  .head .sum.warn { color: var(--error-color, #db4437); font-weight: 500; }
  .head .chev { color: var(--secondary-text-color, #727272); transition: transform .2s; font-size: 14px; width: 16px; text-align: center; }
  .panel.open > .head .chev { transform: rotate(180deg); }
  .body { display: none; padding: 0 4px 14px; }
  .panel.open > .body { display: block; }

  /* Unter-Bereiche in einem Effekt der Liste */
  .panel.sub { border: none; background: var(--card-background-color, var(--ha-card-background, #fff)); border-radius: 12px; margin: 6px 0; }
  .panel.sub > .head { font-size: 14.5px; padding: 11px 12px; }
  .panel.sub > .head .ic { font-size: 16px; width: 20px; }
  .panel.sub > .body { padding: 0 12px 12px; }

  /* Effekt-Kacheln */
  .tiles { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
  .tile { background: var(--secondary-background-color, rgba(127,127,127,.12)); border: 2px solid transparent; border-radius: 10px;
    padding: 6px 2px 5px; text-align: center; font: inherit; font-size: 11px; line-height: 1.15; color: inherit; cursor: pointer; min-height: 50px; }
  .tile .em { font-size: 19px; display: block; margin-bottom: 2px; }
  .tile.sel { border-color: var(--primary-color, #03a9f4); background: rgba(3,169,244,.15); font-weight: 600; }
  @media (max-width: 420px) { .tiles { grid-template-columns: repeat(4, 1fr); } }

  /* Schalter-Zeilen */
  .sw-row { display: flex; align-items: center; gap: 12px; padding: 8px 2px; cursor: pointer; position: relative; }
  .sw-row .em { font-size: 20px; width: 26px; text-align: center; }
  .sw-row .txt { flex: 1; font-size: 15px; }
  .sw-row .txt small { display: block; color: var(--secondary-text-color, #727272); font-size: 12px; margin-top: 1px; }
  .sw-row input, .en input { position: absolute; opacity: 0; pointer-events: none; }
  .sw { width: 36px; height: 14px; border-radius: 7px; background: var(--switch-unchecked-track-color, #9e9e9e); position: relative; flex: none; transition: background .15s; }
  .sw::after { content: ""; position: absolute; top: -3px; left: -2px; width: 20px; height: 20px; border-radius: 50%;
    background: var(--switch-unchecked-button-color, #fafafa); box-shadow: 0 1px 3px rgba(0,0,0,.4); transition: left .15s, background .15s; }
  .sw-row input:checked + .sw, .en input:checked + .sw { background: rgba(3,169,244,.5); }
  .sw-row input:checked + .sw::after, .en input:checked + .sw::after { left: 18px; background: var(--primary-color, #03a9f4); }

  /* Beschriftung + Info-Knopf */
  .lbl { display: flex; align-items: center; gap: 6px; font-size: 14px; margin: 12px 2px 8px; }
  .info { width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid var(--secondary-text-color, #727272);
    color: var(--secondary-text-color, #727272); background: none; font: 600 11px Georgia, serif; cursor: pointer; padding: 0;
    display: inline-flex; align-items: center; justify-content: center; }
  .info.on { background: var(--primary-color, #03a9f4); border-color: var(--primary-color, #03a9f4); color: #fff; }
  .hint { display: none; background: var(--secondary-background-color, rgba(127,127,127,.12)); border-radius: 10px;
    padding: 9px 12px; font-size: 12.5px; line-height: 1.45; color: var(--secondary-text-color, #727272); margin: -2px 2px 10px; }
  .hint.on { display: block; }
  .beta-box { background: rgba(255,152,0,.16); border: 1px solid rgba(255,152,0,.55); border-radius: 12px;
    padding: 10px 12px; font-size: 13px; line-height: 1.45; margin: 4px 2px 6px; }
  .beta-box ul, .news { margin: 6px 0 0; padding-left: 18px; font-size: 13px; line-height: 1.5; }
  .news b { font-weight: 600; margin-right: 4px; }
  .miss { display: flex; gap: 8px; align-items: flex-start; background: rgba(255,152,0,.14); border-radius: 10px;
    padding: 8px 12px; font-size: 12.5px; line-height: 1.45; color: var(--primary-text-color, #212121); margin: 6px 2px 10px; }
  .miss .info { flex: 0 0 auto; border-color: var(--warning-color, #ff9800); color: var(--warning-color, #ff9800); cursor: default; }
  .note { font-size: 12.5px; line-height: 1.45; color: var(--secondary-text-color, #727272); margin: 2px 2px 8px; }

  /* Segment-Knöpfe */
  .seg { display: flex; border: 1px solid var(--outline-color, rgba(127,127,127,.6)); border-radius: 20px; overflow: hidden; }
  .seg button { flex: 1; background: none; border: none; border-left: 1px solid var(--outline-color, rgba(127,127,127,.6));
    color: inherit; font: inherit; font-size: 13px; padding: 9px 4px; cursor: pointer; }
  .seg button:first-child { border-left: none; }
  .seg button.on { background: rgba(3,169,244,.15); color: var(--primary-color, #03a9f4); font-weight: 600; }
  .seg button.on::before { content: "✓ "; }

  /* Textfelder */
  .field { width: 100%; box-sizing: border-box; padding: 12px; font: inherit; font-size: 15px; color: inherit;
    background: var(--secondary-background-color, rgba(127,127,127,.12)); border: none;
    border-bottom: 1px solid var(--outline-color, rgba(127,127,127,.6)); border-radius: 4px 4px 0 0; }
  .field:focus { outline: none; border-bottom: 2px solid var(--primary-color, #03a9f4); }
  select.field { padding: 10px 8px; }
  .num-row { display: flex; align-items: center; gap: 10px; }
  .num-row .field { max-width: 140px; }
  .num-unit { opacity: 0.7; }
  input[type=color].field { height: 44px; padding: 4px; cursor: pointer; }
  .picker-slot { margin-bottom: 4px; }
  .row2 { display: flex; gap: 8px; align-items: center; }
  .row2 > * { flex: 1; min-width: 0; }
  .row2 > .rl { flex: none; width: 34px; font-size: 13px; color: var(--secondary-text-color, #727272); }

  /* Personen-Knöpfe */
  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { display: flex; align-items: center; gap: 6px; border: 1px solid var(--outline-color, rgba(127,127,127,.6));
    border-radius: 16px; padding: 4px 12px 4px 4px; font: inherit; font-size: 13px; background: none; color: inherit; cursor: pointer; }
  .chip .av { width: 24px; height: 24px; border-radius: 50%; background: #8a9bb0; color: #fff; font-size: 11px; font-weight: 600;
    display: flex; align-items: center; justify-content: center; background-size: cover; background-position: center; }
  .chip.on { border-color: var(--primary-color, #03a9f4); background: rgba(3,169,244,.15); }
  .chip.on::after { content: "✓"; color: var(--primary-color, #03a9f4); }
  .chip.day { padding: 6px 11px; }

  /* Status-Punkte */
  .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--disabled-text-color, #9e9e9e); flex: none; display: inline-block; }
  .dot.ok { background: #4caf50; box-shadow: 0 0 0 3px rgba(76,175,80,.22); }
  .dot.err { background: var(--error-color, #ef5350); box-shadow: 0 0 0 3px rgba(239,83,80,.22); }
  .dot.sm { width: 8px; height: 8px; }
  .dot.sm.ok, .dot.sm.err { box-shadow: none; }

  /* Effekt-Liste */
  .fx { border-radius: 14px; margin: 4px 0; }
  .fx + .fx { margin-top: 2px; }
  .fx.open { background: rgba(3,169,244,.12); padding: 0 8px 8px; margin: 8px 0; }
  .fx-row { display: flex; align-items: center; gap: 12px; padding: 10px 6px; cursor: pointer; border-radius: 12px; }
  .fx.open .fx-row { padding: 10px 0 6px; }
  .fx.off .fx-row .em, .fx.off .fx-row .nm { opacity: .5; }
  .fx-row .em { font-size: 22px; width: 30px; text-align: center; flex: none; }
  .fx-row .nm { flex: 1; font-size: 15px; min-width: 0; }
  .fx-row .nm small { display: block; font-size: 12px; color: var(--secondary-text-color, #727272); margin-top: 1px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .fx-row .nm small.err { color: var(--error-color, #db4437); }
  .fx-row .chev { color: var(--secondary-text-color, #727272); font-size: 13px; width: 14px; text-align: center; transition: transform .2s; }
  .fx.open .fx-row .chev { transform: rotate(180deg); }
  /* ⠿ Anfasser zum Ziehen - nur er blockiert das Scrollen (touch-action) */
  .grip { flex: none; width: 26px; margin: -6px -8px -6px -4px; padding: 6px 0; text-align: center; font-size: 20px; line-height: 1;
    color: var(--secondary-text-color, #727272); cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none; border-radius: 8px; }
  .grip:focus-visible, .grip.kbd { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; color: var(--primary-color, #03a9f4); }
  .fx.dragging { position: relative; z-index: 5; background: var(--card-background-color, #fff); box-shadow: 0 6px 18px rgba(0,0,0,.28); }
  .fx.dragging .grip { cursor: grabbing; color: var(--primary-color, #03a9f4); }
  .fx.shift { transition: transform .15s ease; }
  .griphint { font-size: 12px; color: var(--secondary-text-color, #727272); margin: 6px 6px 2px; }
  .en { display: flex; align-items: center; padding: 6px 2px; cursor: pointer; position: relative; }
  .fx-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
  .btn { background: none; border: 1px solid var(--outline-color, rgba(127,127,127,.6)); color: inherit; border-radius: 18px;
    padding: 7px 14px; font: inherit; font-size: 13px; cursor: pointer; }
  .btn:disabled { opacity: .35; cursor: default; }
  .btn.danger { color: var(--error-color, #db4437); border-color: var(--error-color, #db4437); }
  .btn.danger.solid { background: var(--error-color, #db4437); color: #fff; }
  .btn.prim { color: var(--primary-color, #03a9f4); border-color: var(--primary-color, #03a9f4); font-weight: 500; }
  .addfx { display: block; width: 100%; margin: 10px 0 4px; border: 1.5px dashed var(--outline-color, rgba(127,127,127,.6)); border-radius: 12px;
    padding: 11px; text-align: center; color: var(--primary-color, #03a9f4); font: inherit; font-weight: 500; font-size: 14px; background: none; cursor: pointer; }
  .addgrid { margin: 6px 0 10px; }
  .empty { text-align: center; color: var(--secondary-text-color, #727272); font-size: 13px; padding: 10px 0; }
  /* 🔄 „Neue Version da“ – wie bei der Einkaufsliste */
  .updbar { margin: 8px 2px; padding: 8px 10px; border-radius: 12px; background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent); font-size: .88em; display: flex; align-items: center; gap: 8px; }
  .updbar b { flex: 1; font-weight: 500; }
  .convert { display: flex; align-items: center; gap: 12px; padding: 12px 4px; }
  .convert .txt { flex: 1; font-size: 13px; color: var(--secondary-text-color, #727272); line-height: 1.4; }
  .convert .txt b { color: var(--primary-text-color, #212121); font-weight: 500; font-size: 14.5px; display: flex; align-items: center; gap: 6px; }

  /* Bedingungen */
  .cond { background: var(--secondary-background-color, rgba(127,127,127,.12)); border-radius: 12px; margin: 6px 0; }
  .cond-row { display: flex; align-items: center; gap: 10px; padding: 9px 10px; cursor: pointer; }
  .cond-row .ci { font-size: 18px; width: 24px; text-align: center; flex: none; }
  .cond-row .ct { flex: 1; font-size: 14px; min-width: 0; }
  .cond-row .ct small { display: block; color: var(--secondary-text-color, #727272); font-size: 12px; margin-top: 1px; }
  .cond-row .ct small.err { color: var(--error-color, #db4437); }
  .x { background: none; border: none; color: var(--secondary-text-color, #727272); font-size: 15px; cursor: pointer; padding: 4px 6px; border-radius: 8px; font-family: inherit; }
  .x.ask { color: #fff; background: var(--error-color, #db4437); font-size: 12px; }
  .cond-form { padding: 0 10px 12px; }
  .cond-form .lbl { margin: 8px 2px 6px; font-size: 13px; }
  .grp { border-radius: 12px; margin: 8px 0; padding: 0 8px 6px; border: 1.5px solid; }
  .grp.or { border-color: rgba(33,150,243,.65); background: rgba(33,150,243,.06); }
  .grp.and { border-color: rgba(76,175,80,.65); background: rgba(76,175,80,.06); }
  .grp-head { display: flex; align-items: center; gap: 8px; padding: 8px 2px 2px; }
  .badge { border: none; border-radius: 8px; padding: 3px 9px; font: inherit; font-size: 12px; font-weight: 700; color: #fff; cursor: pointer; letter-spacing: .5px; }
  .grp.or > .grp-head .badge { background: #2196f3; }
  .grp.and > .grp-head .badge { background: #43a047; }
  .grp-head .gt { flex: 1; font-size: 12px; color: var(--secondary-text-color, #727272); }
  .addc { display: inline-flex; align-items: center; gap: 6px; color: var(--primary-color, #03a9f4); font: inherit; font-weight: 500; font-size: 13.5px;
    padding: 7px 4px; background: none; border: none; cursor: pointer; }
  .menu { background: var(--card-background-color, var(--ha-card-background, #fff)); border: 1px solid var(--divider-color, rgba(127,127,127,.25));
    border-radius: 14px; box-shadow: 0 6px 24px rgba(0,0,0,.25); padding: 6px; margin: 2px 0 8px; }
  .menu .it { display: flex; align-items: center; gap: 12px; padding: 8px 10px; border-radius: 10px; font: inherit; font-size: 14px;
    width: 100%; background: none; border: none; color: inherit; cursor: pointer; text-align: left; }
  .menu .it:hover { background: rgba(3,169,244,.12); }
  .menu .it .ci { font-size: 18px; width: 24px; text-align: center; flex: none; }
  .menu .it small { display: block; color: var(--secondary-text-color, #727272); font-size: 12px; }
  .menu .sep { height: 1px; background: var(--divider-color, rgba(127,127,127,.25)); margin: 4px 8px; }
  .menu .it.or .ci { color: #2196f3; } .menu .it.and .ci { color: #43a047; }
`;

/* ============================== ENGLISCH ============================== */
// 🇬🇧 Übersetzungen [Deutsch, Englisch] - genutzt von T() und TH() (oben bei
// SPRACHE). Ganze Sätze und Satzteile; längere Treffer gehen vor kürzeren.
const AOC_EN = [
  ["✨ Winter mit Funkelsternen: Unter den Eiszapfen funkeln kleine Sterne wie bei klarer Nacht statt der Glitzer-Kreuze", "✨ Winter with twinkling stars: small stars twinkle below the icicles like on a clear night instead of the glitter crosses"],
  ["✨ Winter: Unter den Eiszapfen funkeln jetzt kleine Sterne wie bei klarer Nacht statt der Glitzer-Kreuze. Sie blitzen sanft auf, verblassen und tauchen woanders wieder auf", "✨ Winter: small stars like on a clear night now twinkle below the icicles instead of the glitter crosses. They light up gently, fade and reappear somewhere else"],
  ["🎄 Adventskranz auch an Heiligabend und den Weihnachtstagen (24. – 26.12.) mit allen 4 brennenden Kerzen", "🎄 Advent wreath also on Christmas Eve and Christmas Day/Boxing Day (24 – 26 Dec) with all 4 candles burning"],
  ["🗑️ Müll-Waggon mit echten Rolltonnen wie auf dem Abfallkalender: schwarzer Korpus, Deckel in der Farbe der Müllart", "🗑️ Garbage wagon with real wheelie bins like on the waste calendar: black body, lid in the colour of the waste type"],
  ["🟡 Gelber Sack als Tonne mit gelbem Deckel, 🟤 Bio-Tonne mit braunem Deckel", "🟡 Yellow bag as a bin with a yellow lid, 🟤 organic bin with a brown lid"],
  ["🎅 Weihnachtsmann-Schlitten fliegt jedes Mal auf anderer Höhe und abwechselnd von rechts und links, Wunsch aus GitHub-Diskussion #7", "🎅 Santa's sleigh flies at a different height each time and alternately from right and left, request from GitHub discussion #7"],
  ["🎅 Weihnachtsmann-Schlitten fliegt bei jedem Durchflug auf einer anderen Höhe im oberen Drittel und kommt abwechselnd von rechts und von links, Wunsch aus GitHub-Diskussion #7", "🎅 Santa's sleigh flies at a different height in the upper third on every pass and comes alternately from the right and from the left, request from GitHub discussion #7"],
  ["📏 Größe der Feiertags-Symbole wählbar (Klein, Mittel, Groß), Wunsch aus GitHub-Diskussion #4", "📏 Size of the holiday symbols selectable (small, medium, large), request from GitHub discussion #4"],
  ["📐 Ecke für den Adventskranz wählbar, 👢 Nikolaus-Stiefel bleiben immer unten, Wunsch aus GitHub-Diskussion #4", "📐 Corner for the Advent wreath selectable, 👢 St. Nicholas boots always stay at the bottom, request from GitHub discussion #4"],
  ["🌙 Mond und ☀️ Sonne bei der Wetter-Automatik einzeln abschaltbar (moon / sun), Wunsch aus GitHub-Issue #5", "🌙 Moon and ☀️ sun in the weather automation can be switched off individually (moon / sun), request from GitHub issue #5"],
  ["🐶 GitHub-Baustein setup-node auf Version 7 (nur für die automatischen Tests)", "🐶 GitHub building block setup-node updated to version 7 (only for the automatic tests)"],
  ["👢 Nikolaus-Stiefel bleiben jetzt immer unten links und rechts, nur der 🕯️ Adventskranz wandert in die gewählte Ecke. Steht der Kranz unten links, rückt der linke Stiefel daneben", "👢 St. Nicholas boots now always stay bottom left and right, only the 🕯️ Advent wreath moves to the chosen corner. If the wreath is bottom left, the left boot moves next to it"],
  ["📐 Ecke für den Adventskranz", "📐 Corner for the Advent wreath"],
  ["In welcher Ecke der Adventskranz steht. Unten rechts = wie bisher. Nikolaus-Stiefel, Kürbisse, Ostereier und Osterhase bleiben unten am Rand.", "Which corner the Advent wreath stands in. Bottom right = as before. St. Nicholas boots, pumpkins, Easter eggs and Easter bunny stay at the bottom edge."],
  ["↙ Unten links", "↙ Bottom left"],
  ["↘ Unten rechts", "↘ Bottom right"],
  ["↖ Oben links", "↖ Top left"],
  ["↗ Oben rechts", "↗ Top right"],
  ["☀️ Sonne abschaltbar: Bei der 🌦️ Wetter-Automatik gibt's jetzt neben dem Mond auch den Schalter „Sonne“ (oder per sun: false), praktisch wenn eine Wetterkarte die Sonne schon zeigt. Sind Sonne und Mond beide aus, kann der 🕯️ Adventskranz nach oben rechts. Wunsch aus dem GitHub-Issue #5, danke!", "☀️ Sun can be switched off: next to the moon, the 🌦️ Weather automation now also has a “Sun” switch (or sun: false), handy if a weather card already shows the sun. If sun and moon are both off, the 🕯️ Advent wreath can go to the top right. Request from GitHub issue #5, thank you!"],
  ["🌙 Mond abschaltbar: Bei der 🌦️ Wetter-Automatik gibt's jetzt den Schalter „Mond“. Aus = nachts kein Mond oben rechts (oder per moon: false). Wunsch aus dem GitHub-Issue #5, danke!", "🌙 Moon can be switched off: the 🌦️ Weather automation now has a „Moon“ switch. Off = no moon at the top right at night (or with moon: false). Request from GitHub issue #5, thank you!"],
  ["📐 Ecke für den Adventskranz wählbar: Bei 🎉 Feiertage → 🎨 Aussehen unten links, unten rechts (wie bisher), oben links oder oben rechts. Oben rechts gibt's nur ohne 🌦️ Wetter-Automatik (da wohnen Sonne und Mond), oben links nur ohne 🦉 Eule & Vogelhaus. Wunsch aus der GitHub-Diskussion #4, danke!", "📐 Choose the corner for the Advent wreath: under 🎉 Holidays → 🎨 Appearance bottom left, bottom right (as before), top left or top right. Top right only without 🌦️ Weather automation (that's where sun and moon live), top left only without 🦉 Owl & birdhouse. Request from GitHub discussion #4, thank you!"],
  ["📏 Größe der Feiertags-Symbole", "📏 Size of the holiday symbols"],
  ["Wie groß Adventskranz, Nikolaus-Stiefel, Kürbisse, Ostereier und Osterhase sind. Mittel = wie bisher. Klein = verdeckt weniger von deinem Dashboard.", "How big the Advent wreath, St. Nicholas boots, pumpkins, Easter eggs and Easter bunny are. Medium = as before. Small = covers less of your dashboard."],
  ["Klein", "Small"],
  ["Groß", "Large"],
  ["📏 Größe der Feiertags-Symbole: Bei 🎉 Feiertage → 🎨 Aussehen lässt sich jetzt Klein, Mittel oder Groß wählen (Adventskranz, Nikolaus-Stiefel, Kürbisse, Ostereier und Osterhase). Klein verdeckt weniger vom Dashboard. Wunsch aus der GitHub-Diskussion #4, danke!", "📏 Size of the holiday symbols: under 🎉 Holidays → 🎨 Appearance you can now choose Small, Medium or Large (Advent wreath, St. Nicholas boots, pumpkins, Easter eggs and Easter bunny). Small covers less of the dashboard. Request from GitHub discussion #4, thank you!"],
  ["🐶 GitHub-Baustein actions/setup-node auf Version 7 aktualisiert (Dependabot), nur für die automatischen Tests", "🐶 GitHub building block actions/setup-node updated to version 7 (Dependabot), only for the automatic tests"],
  // kurze Wörter: nur wenn sie ganz allein stehen (siehe aocEnBuild)
  ["An", "On"],
  ["an", "on"],
  ["aus", "off"],
  ["ist", "is"],
  ["ist an", "is on"],
  ["ist aus", "is off"],
  ["Von", "From"],
  ["Bis", "To"],
  ["bis", "to"],
  ["über", "above"],
  ["unter", "below"],
  ["UND", "AND"],
  ["ODER", "OR"],
  ["alle", "all"],
  ["Mo", "Mon"],
  ["Di", "Tue"],
  ["Mi", "Wed"],
  ["Do", "Thu"],
  ["Fr", "Fri"],
  ["Sa", "Sat"],
  ["So", "Sun"],
  ["Gemacht von", "Made by"],
  ["– mit Hilfe von Claude 🤖", "– with help from Claude 🤖"],
  ["Ich versuche, Updates und Fehler-Korrekturen zeitnah zu erledigen.", "I try to deliver updates and bug fixes promptly."],
  ["Offiziell in HACS", "Official in HACS"],
  ["– seit 27.11.2026 im HACS-Verzeichnis (", "– in the HACS directory since 27 Nov 2026 ("],
  ["Antrag", "request"],
  ["📅 Neue offizielle Versionen kommen immer sonntags. An den anderen Tagen gibt es nur Test-Versionen (Beta) – die siehst du in HACS (ab Home Assistant 2026.11: Marketplace) unter „Beta-Versionen anzeigen“.", "📅 New official versions always come out on Sundays. On the other days there are only test versions (beta) – you can see them in HACS (from Home Assistant 2026.11: Marketplace) under “Show beta versions”."],
  ["⭐ Gefällt dir die Karte? Gib uns einen Stern", "⭐ Like the card? Give us a star"],
  ["Oben rechts auf GitHub auf „☆ Star“ tippen (GitHub-Konto nötig). So sehe ich, wie viele die Karte mögen. Beim Antippen öffnet sich nur GitHub im Browser; die Karte selbst schickt nichts ins Internet.", "Tap “☆ Star” at the top right on GitHub (GitHub account needed). That way I can see how many people like the card. Tapping only opens GitHub in your browser; the card itself sends nothing to the internet."],
  ["💡 Idee oder Wunsch", "💡 Idea or wish"],
  ["🐞 Fehler melden", "🐞 Report a bug"],
  ["Spenden mit PayPal", "Donate with PayPal"],
  ["Die Karte ist und bleibt kostenlos. Wenn sie dir gefällt, freue ich mich über eine kleine Spende – ganz freiwillig. Beim Antippen öffnet sich PayPal im Browser; vorher geht nichts ins Internet.", "The card is and will stay free. If you like it, I'm happy about a small donation – completely voluntary. Tapping opens PayPal in your browser; nothing is sent to the internet before that."],
  ["🔒 Datenschutz: Die Karte spricht nur mit deinem Home Assistant und schickt selbst nichts ins Internet.", "🔒 Privacy: the card only talks to your Home Assistant and sends nothing to the internet by itself."],
  ["Lizenz: MIT", "License: MIT"],
  ["Frühling", "Spring"],
  ["Blüten in Rosa, Weiß und Flieder", "Blossoms in pink, white and lilac"],
  ["Sommer", "Summer"],
  ["Bienen summen kreuz und quer", "Bees buzzing all over the place"],
  ["Herbst", "Autumn"],
  ["Laub weht ab und zu durchs Bild", "Leaves blow across the screen now and then"],
  ["Winzige Eiszapfen oben, Funkelsterne", "Tiny icicles at the top, twinkling stars"],
  ["29. – 31. Oktober oder Halloween-Schalter", "29 – 31 October or Halloween switch"],
  ["Martini", "St. Martin's Day"],
  ["10. – 11. November, Laternenumzug", "10 – 11 November, lantern parade"],
  ["Adventskranz", "Advent wreath"],
  ["An den 4 Advent-Sonntagen 1 – 4 Kerzen, an Weihnachten (24. – 26.12.) alle 4", "On the 4 Sundays of Advent 1 – 4 candles, at Christmas (Dec 24 – 26) all 4"],
  ["🟡 Gelber Sack fährt jetzt auch als Tonne mit gelbem Deckel mit (keine Säcke mehr), 🟤 Bio-Tonne ist schwarz mit braunem Deckel, also haben alle Tonnen den gleichen schwarzen Korpus", "🟡 Yellow bag (Gelber Sack) now also rides as a bin with a yellow lid (no more bags), 🟤 organic bin is black with a brown lid, so all bins share the same black body"],
  ["🗑️ Müll-Waggon mit echten Rolltonnen wie auf dem Abfallkalender: Deckel mit Griff, Rad hinten. schwarzer Korpus, nur der Deckel hat die Farbe der Müllart (die Grüne Tonne fährt jetzt auch richtig grün mit statt schwarz)", "🗑️ Bin wagon with real wheelie bins like on the waste calendar: lid with handle, wheel at the back. black body, only the lid has the colour of the waste type (the green bin now really rides along green instead of black)"],
  ["🎄 Adventskranz auch an Weihnachten: An Heiligabend, am 1. und am 2. Weihnachtstag (24. – 26.12.) steht der Kranz wieder da, mit allen 4 brennenden Kerzen. Gleicher Schalter wie bisher (🕯️ Adventskranz)", "🎄 Advent wreath at Christmas too: on Christmas Eve, Christmas Day and Boxing Day (Dec 24 – 26) the wreath is back, with all 4 candles burning. Same switch as before (🕯️ Advent wreath)"],
  ["Nikolaus", "St. Nicholas"],
  ["Nur am 6. Dezember, gefüllte Stiefel", "Only on 6 December, filled boots"],
  ["Weihnachtsmann", "Santa Claus"],
  ["Nur wenn der Weihnachts-Schalter an ist", "Only when the Christmas switch is on"],
  ["Silvester", "New Year's Eve"],
  ["31. Dezember – 1. Januar, Feuerwerk", "31 December – 1 January, fireworks"],
  ["Valentinstag", "Valentine's Day"],
  ["13. – 14. Februar, Herzen", "13 – 14 February, hearts"],
  ["Ostern", "Easter"],
  ["Palmsonntag – Ostermontag, Hase und Eier", "Palm Sunday – Easter Monday, bunny and eggs"],
  ["Januar", "January"],
  ["Februar", "February"],
  ["März", "March"],
  ["Mai", "May"],
  ["Juni", "June"],
  ["Juli", "July"],
  ["Oktober", "October"],
  ["Dezember", "December"],
  ["über dem Horizont", "above the horizon"],
  ["unter dem Horizont", "below the horizon"],
  ["nicht verfügbar", "unavailable"],
  ["unbekannt", "unknown"],
  ["spielt", "playing"],
  ["pausiert", "paused"],
  ["untätig", "idle"],
  ["puffert", "buffering"],
  ["öffnet", "opening"],
  ["schließt", "closing"],
  ["heizen", "heat"],
  ["kühlen", "cool"],
  ["blockiert", "jammed"],
  ["reinigt", "cleaning"],
  ["angedockt", "docked"],
  ["kehrt zurück", "returning"],
  ["Fehler", "Error"],
  ["offen", "open"],
  ["geschlossen", "closed"],
  ["verriegelt", "locked"],
  ["entriegelt", "unlocked"],
  ["sonnig", "sunny"],
  ["klare Nacht", "clear night"],
  ["bewölkt", "cloudy"],
  ["teilweise bewölkt", "partly cloudy"],
  ["Regen", "Rain"],
  ["Starkregen", "Heavy rain"],
  ["Schnee", "Snow"],
  ["Schneeregen", "Sleet"],
  ["Hagel", "Hail"],
  ["Gewitter", "Thunderstorm"],
  ["Gewitter mit Regen", "Thunderstorm with rain"],
  ["Nebel", "Fog"],
  ["windig", "windy"],
  ["windig und bewölkt", "windy and cloudy"],
  ["außergewöhnlich", "exceptional"],
  ["keine der ODER-Möglichkeiten trifft zu", "none of the OR options applies"],
  ["keine Entität gewählt", "no entity selected"],
  ["nicht gefunden", "not found"],
  ["ist keine Zahl", "is not a number"],
  ["(soll über", "(should be above"],
  ["(soll unter", "(should be below"],
  ["Sonne ist noch oben", "sun is still up"],
  ["Sonne ist schon unter", "sun has already set"],
  ["erst ab", "only from"],
  ["nur bis", "only until"],
  ["Zeitraum unvollständig", "period incomplete"],
  ["falsche Bildschirmgröße", "wrong screen size"],
  ["Bildschirm-Bedingung fehlerhaft", "screen condition faulty"],
  ["anderer Benutzer", "different user"],
  ["unbekannte Bedingung", "unknown condition"],
  ["UND-Regel", "AND rule"],
  ["ODER-Regel", "OR rule"],
  ["Uhrzeit", "Time"],
  ["Bildschirm", "Screen"],
  ["Benutzer", "User"],
  ["Bedingung", "Condition"],
  ["Bedingungen", "Conditions"],
  ["nur nachts", "only at night"],
  ["nur tagsüber", "only during the day"],
  ["Sonne", "Sun"],
  ["Neu laden", "Reload"],
  ["Für diese Version nicht mehr zeigen", "Don't show again for this version"],
  ["Neue Version", "New version"],
  ["ist da (hier läuft noch", "is available (this device still runs"],
  ["Auf dem Server liegt Version", "The server has version"],
  ["(hier läuft noch", "(this device still runs"],
  ["Wetter", "Weather"],
  ["Wetter-Automatik", "Weather automation"],
  ["Nacht", "Night"],
  ["Nachthimmel", "Night sky"],
  ["Geburtstag", "Birthday"],
  ["Jahreszeit", "Season"],
  ["Jahreszeiten", "Seasons"],
  ["Feiertage", "Holidays"],
  ["Zug", "Train"],
  ["Dampflok & Schnellzug", "Steam train & high-speed train"],
  ["Hund", "Dog"],
  ["Eule", "Owl"],
  ["Eule & Vogelhaus", "Owl & birdhouse"],
  ["Spinne", "Spider"],
  ["Aus", "Off"],
  ["⭘ Aus", "⭘ Off"],
  ["Luftballons", "Balloons"],
  ["Steigen von unten auf", "Rise from below"],
  ["Konfetti", "Confetti"],
  ["Rieselt von oben", "Trickles down from above"],
  ["Wimpelkette", "Bunting"],
  ["Oben, mit deinem Text", "At the top, with your text"],
  ["Lichterkette", "Fairy lights"],
  ["Blinkt am oberen Rand", "Twinkles along the top edge"],
  ["Sternschnuppen", "Shooting stars"],
  ["Huschen schräg übers Bild", "Dart diagonally across the screen"],
  ["Wunschstern", "Wishing star"],
  ["Funkelt und springt weiter", "Twinkles and hops along"],
  ["Komet", "Comet"],
  ["Selten, mit langem Schweif", "Rare, with a long tail"],
  ["Kürbisse", "Pumpkins"],
  ["Flackern unten in den Ecken", "Flicker in the bottom corners"],
  ["Gespenst", "Ghost"],
  ["Schwebt vorbei und ruft „Buh!“", "Floats by and shouts “Boo!”"],
  ["Hexe auf dem Besen", "Witch on a broomstick"],
  ["Verliert ab und zu den Hut", "Loses her hat now and then"],
  ["Spinnweben", "Cobwebs"],
  ["Oben in beiden Ecken", "In both top corners"],
  ["Fledermäuse", "Bats"],
  ["Flattern durchs Bild", "Flutter across the screen"],
  ["Zug jetzt losfahren lassen", "Send the train now"],
  ["Hund jetzt loslaufen lassen", "Send the dog now"],
  ["Jetzt vorbeiziehen lassen", "Let it pass now"],
  ["Jetzt vorbeifliegen lassen", "Let it fly past now"],
  ["Am 31. Oktober tragen vier Waggons automatisch Kürbisse, Hexenkessel, Sarg und Süßigkeiten. Ist dieser Schalter 'an', auch an anderen Tagen. Weihnachten und Abendessen haben Vorrang.", "On 31 October four wagons automatically carry pumpkins, a witch's cauldron, a coffin and sweets. If this switch is 'on', on other days too. Christmas and dinner take priority."],
  ["Am 31. Oktober trägt der Hund automatisch Teufelshörnchen und ein Halstuch. Ist dieser Schalter 'an', auch an anderen Tagen.", "On 31 October the dog automatically wears devil horns and a neckerchief. If this switch is 'on', on other days too."],
  ["Am 31. Oktober trägt die Eule nachts automatisch einen Hexenhut. Tagsüber steht ein Kürbis vor dem Vogelhäuschen, unterm Dach hängt eine Spinnwebe und der Vogel fliegt mit Hexenhut vorbei. Ist dieser Schalter 'an', auch an anderen Tagen.", "On 31 October the owl automatically wears a witch's hat at night. During the day a pumpkin sits in front of the birdhouse, a cobweb hangs under the roof and the bird flies by wearing a witch's hat. If this switch is 'on', on other days too."],
  ["Ist dieser Schalter 'an', läuft Halloween auch außerhalb vom 29. – 31. Oktober.", "If this switch is 'on', Halloween also runs outside 29 – 31 October."],
  ["Am 31. Oktober leuchtet der Mond automatisch orange - in seiner echten Mondphase. Ist dieser Schalter 'an', auch an anderen Tagen.", "On 31 October the moon automatically glows orange - in its real moon phase. If this switch is 'on', on other days too."],
  ["Nur nachts", "Only at night"],
  ["wenn die Sonne untergegangen ist", "when the sun has set"],
  ["Nur tagsüber", "Only during the day"],
  ["wenn die Sonne oben ist", "when the sun is up"],
  ["Zeitraum im Jahr", "Period of the year"],
  ["z. B. 17.10. – 2.11., jedes Jahr", "e.g. 17.10. – 2.11., every year"],
  ["Uhrzeit von – bis", "Time from – to"],
  ["z. B. 12:00 – 20:00, auch nur an bestimmten Tagen", "e.g. 12:00 – 20:00, also on certain days only"],
  ["Schalter ist an", "Switch is on"],
  ["ein Schalter / Helfer aus Home Assistant", "a switch / helper from Home Assistant"],
  ["Person ist zuhause", "Person is home"],
  ["oder unterwegs", "or away"],
  ["Wetter ist …", "Weather is …"],
  ["z. B. sonnig oder Regen", "e.g. sunny or rain"],
  ["Eigene Bedingung", "Custom condition"],
  ["beliebige Entität: ist / ist nicht", "any entity: is / is not"],
  ["mindestens eins davon muss stimmen", "at least one of them must match"],
  ["alles davon muss stimmen", "all of them must match"],
  ["ODER-Gruppe", "OR group"],
  ["UND-Gruppe", "AND group"],
  ["🇬🇧 Englisch: Steht Home Assistant nicht auf Deutsch, spricht der Editor jetzt Englisch: alle Schalter, ⓘ-Hilfen, Hinweise, Was ist neu und Credits. Mit deutschem Home Assistant bleibt alles wie gewohnt", "🇬🇧 English: if Home Assistant is not set to German, the editor now speaks English: all switches, ⓘ help texts, notices, What's new and credits. With a German Home Assistant everything stays as usual"],
  ["☃️ Schneedecke abschaltbar: Die Schneeschicht, die beim Schneien unten liegen bleibt, lässt sich jetzt im Editor bei den Wetter-Einstellungen ausschalten (oder per snow_accumulation: false). Wunsch aus der GitHub-Diskussion #2, danke!", "☃️ Snow layer can be switched off: the layer of snow that builds up at the bottom while it snows can now be turned off in the editor in the weather settings (or with snow_accumulation: false). Wish from GitHub discussion #2, thank you!"],
  ["🧪 Automatischer Browser-Test: Bei jedem Hochladen prüft GitHub jetzt in einem echten Browser, ob die Karte ohne Fehler lädt und Regen, Schnee, Zug, Feiertage und Editor erscheinen. Erst dann gibt es ein Release", "🧪 Automatic browser test: on every upload GitHub now checks in a real browser that the card loads without errors and that rain, snow, train, holidays and the editor appear. Only then is there a release"],
  ["🐶 Wachhund (Dependabot) meldet einmal im Monat veraltete GitHub-Bausteine", "🐶 Watchdog (Dependabot) reports outdated GitHub building blocks once a month"],
  ["🙈 Beispiel-Namen im Code neutral (Anna, Ben)", "🙈 Neutral example names in the code (Anna, Ben)"],
  ["🎄 Countdown-Waggon am Zug: Solange der Weihnachts-Schalter an ist, fährt ein kleines Schild mit, auf dem nur die Zahl der Tage bis Heiligabend steht, mit rot-blau blinkender Lichterkette rundherum (am 24.12. ein goldener Stern). Im Editor beim Zug abschaltbar", "🎄 Countdown wagon on the train: while the Christmas switch is on, a small sign rides along showing just the number of days until Christmas Eve, with red and blue blinking fairy lights around it (a golden star on 24.12.). Can be switched off in the editor under the train"],
  ["🕯️ Adventskranz etwas größer: 85 Pixel breit", "🕯️ Advent wreath a bit bigger: 85 pixels wide"],
  ["🕯️ Adventskranz kleiner (so groß wie Eule, Mond und Sonne) und ohne runden Lichtschein hinter den Flammen", "🕯️ Advent wreath smaller (as big as the owl, moon and sun) and without the round glow behind the flames"],
  ["🎄 Adventskranz neu gezeichnet: glänzende rote Kerzen mit großem, weichem Lichtschein, dichtes Tannengrün, Zapfen, goldene und rote Kugeln, Zimtstangen und große Schleife. Die Kerzen brennen von Advent zu Advent sichtbar runter. Der Kranz steht ganz rechts in der Ecke", "🎄 Advent wreath redrawn: shiny red candles with a big, soft glow, dense fir branches, cones, golden and red baubles, cinnamon sticks and a big bow. The candles visibly burn down from Advent to Advent. The wreath sits in the far right corner"],
  ["🕯️ Neu bei 🎉 Feiertage: Adventskranz unten rechts. Nur am 1., 2., 3. und 4. Advent-Sonntag, mit 1, 2, 3 oder 4 brennenden Kerzen, ganz ohne Sensor. Im Editor einzeln abschaltbar", "🕯️ New in 🎉 Holidays: Advent wreath at the bottom right. Only on the 1st, 2nd, 3rd and 4th Sunday of Advent, with 1, 2, 3 or 4 burning candles, no sensor needed. Can be switched off individually in the editor"],
  ["🌕 Supermond wird etwas größer, 🔴 bei einer Mondfinsternis färbt sich der Mond rötlich (total: kupferrot), alles aus dem Datum berechnet", "🌕 Supermoon gets a bit bigger, 🔴 during a lunar eclipse the moon turns reddish (total: copper red), all calculated from the date"],
  ["⭐ Stern-Knopf bei den Credits: öffnet nur die GitHub-Seite der Karte, nichts wird gezählt", "⭐ Star button in the credits: only opens the card's GitHub page, nothing is counted"],
  ["⠿ Effekte per Ziehen sortieren (Finger, Maus oder Tastatur), die ↑ ↓-Knöpfe sind weg", "⠿ Sort effects by dragging (finger, mouse or keyboard), the ↑ ↓ buttons are gone"],
  ["🇬🇧 Editor auf Englisch, wenn Home Assistant nicht auf Deutsch steht", "🇬🇧 Editor in English when Home Assistant is not set to German"],
  ["☃️ Schneedecke am Boden abschaltbar (snow_accumulation), Wunsch aus GitHub-Diskussion #2", "☃️ Snow layer on the ground can be switched off (snow_accumulation), request from GitHub discussion #2"],
  ["🎄 Countdown-Waggon am Zug: Tage bis Heiligabend mit rot-blauer Lichterkette (nur bei Weihnachts-Schalter an)", "🎄 Countdown wagon on the train: days until Christmas Eve with red-blue fairy lights (only while the Christmas switch is on)"],
  ["🕯️ Adventskranz an den 4 Advent-Sonntagen mit 1 – 4 Kerzen, die runterbrennen, ganz ohne Sensor; 👢 Nikolaus-Stiefel nur noch am 6.12.", "🕯️ Advent wreath on the 4 Advent Sundays with 1 – 4 candles that burn down, no sensor needed; 👢 St. Nicholas boots only on Dec 6"],
  ["🧪 Automatischer Browser-Test vor jedem Release, 🐶 Dependabot meldet veraltete GitHub-Bausteine", "🧪 Automatic browser test before every release, 🐶 Dependabot reports outdated GitHub building blocks"],
  ["🎉 Jetzt offiziell in HACS (ab Home Assistant 2026.11: Marketplace), einfach über die Suche finden", "🎉 Now official in HACS (from Home Assistant 2026.11: Marketplace), just find it via search"],
  ["🔒 Sicherheit: Namen aus Home Assistant (z. B. vom Müll-Kalender) werden im Editor sicher angezeigt. 🎨 Die Farbwahl ist weg, Farben passen sich jetzt immer automatisch an Hell/Dunkel an (alte color-Angaben werden ignoriert)", "🔒 Security: names from Home Assistant (e.g. from the waste calendar) are shown safely in the editor. 🎨 The colour picker is gone, colours now always adapt automatically to light/dark (old color settings are ignored)"],
  ["⚡ Weniger Last bei gleicher Optik, gut für schwache Geräte wie den Fire TV", "⚡ Less load with the same look, good for weak devices like the Fire TV"],
  ["🚦 Bahnübergang mit Ampel, Andreaskreuz, Schranken und Laternen; 📢 Dampflok ruft „TUUT“", "🚦 Level crossing with traffic light, crossbuck, barriers and lanterns; 📢 steam train calls “TOOT”"],
  ["🚂 Neuer Zug: blaue Dampflok und silberner Schnellzug mit eigenem Schriftzug, durchgehendes Gleis", "🚂 New train: blue steam locomotive and silver high-speed train with your own lettering, continuous track"],
  ["🗑️ Echte Tret-Mülleimer, je Müllart ein eigener Waggon", "🗑️ Real pedal bins, one wagon per type of waste"],
  ["❄️ Neuer Frost-Rand wie eine vereiste Scheibe, 🌫️ Morgentau als beschlagenes Fenster, 🪟 feste Reihenfolge der Ebenen", "❄️ New frosty edge like an iced-up window, 🌫️ morning dew as a misted-up window, 🪟 fixed order of the layers"],
  ["🌫️ Morgentau wieder entfernt (sah nicht schön aus)", "🌫️ Morning dew removed again (didn't look nice)"],
  ["🫧 Spritzer am Boden, 🔦 Zug nachts mit Licht, 🗑️ Müll-Waggon am Tag vor der Abholung", "🫧 Splashes on the ground, 🔦 train with lights at night, 🗑️ waste wagon on the day before collection"],
  ["🎄 Eule & Vogelhäuschen im Weihnachts-Look", "🎄 Owl & birdhouse in Christmas look"],
  ["🎅 Neuer Weihnachtsmann-Schlitten mit 4 Rentieren und Rudi mit roter Nase, so groß wie die Hexe", "🎅 New Santa sleigh with 4 reindeer and Rudolph with his red nose, as big as the witch"],
  ["🌧️ Echte Regenstärke, 🌬️ Wind, ☔ Regen-Sensor, 💧 Regen-Vorbote, ⚡ Blitzortung", "🌧️ Real rain intensity, 🌬️ wind, ☔ rain sensor, 💧 rain heads-up, ⚡ Blitzortung"],
  ["🔄 „Neue Version da“-Hinweis mit Knopf „Neu laden“", "🔄 “New version available” notice with a “Reload” button"],
  ["🍂 Jahreszeiten und 🎉 Feiertage (mit Sensor)", "🍂 Seasons and 🎉 holidays (with sensor)"],
  ["🔢 Höhe des Geburtstags-Schriftzugs per Zahl eingeben", "🔢 Enter the height of the birthday lettering as a number"],
  ["🎂 Höhe des Geburtstags-Schriftzugs einstellbar", "🎂 Height of the birthday lettering adjustable"],
  ["❄️ Frost-Ränder in der Wetter-Automatik, ⓘ zum Antippen im Editor", "❄️ Frosty edges in the weather automation, ⓘ to tap in the editor"],
  ["README aufgeräumt, Credits wie bei der Einkaufsliste", "README tidied up, credits like the shopping list card"],
  ["🧺 Alles in einer Karte", "🧺 Everything in one card"],
  ["✨ Neuer Editor", "✨ New editor"],
  ["Die letzten Neuerungen bis Version", "The latest changes up to version"],
  ["Solange bleibt der Wetter-Effekt leer (nur Mond und Frost laufen weiter).", "Until then the weather effect stays empty (only moon and frost keep running)."],
  ["Solange nimmt die Karte die Temperatur aus dem Wetter-Sensor.", "Until then the card takes the temperature from the weather sensor."],
  ["Solange bleibt der Effekt leer.", "Until then the effect stays empty."],
  ["Kein Problem: Solange entscheidet der Wetter-Sensor, ob es regnet.", "No problem: until then the weather sensor decides whether it's raining."],
  ["Kein Problem: Solange entscheidet der Wetter-Sensor, ob es blitzt.", "No problem: until then the weather sensor decides whether there is lightning."],
  ["Solange zählt er als „aus“.", "Until then it counts as “off”."],
  ["Solange zählt er als „aus“ (das Datum gilt trotzdem).", "Until then it counts as “off” (the date still applies)."],
  ["Solange gilt der Gäste-Text darunter.", "Until then the guest text below applies."],
  ["Solange fährt kein Müll-Waggon mit.", "Until then no waste wagon rides along."],
  ["Erklärung", "Explanation"],
  ["gibt es in Home Assistant nicht (mehr).", "does not exist in Home Assistant (anymore)."],
  ["ist gerade nicht verfügbar.", "is unavailable right now."],
  ["Diesen Effekt gibt es nicht mehr allein. Er steckt jetzt in", "This effect no longer exists on its own. It is now part of"],
  ["- einfach unten antippen.", "- just tap it below."],
  ["Effekt ändern", "Change effect"],
  ["Effekt", "Effect"],
  ["Alles ausgeschaltet - dann bleibt der Bildschirm leer.", "Everything switched off - the screen stays empty then."],
  ["🎃 Was gehört zu Halloween?", "🎃 What belongs to Halloween?"],
  ["Wähle, welche Teile an Halloween zu sehen sind.", "Choose which parts are shown at Halloween."],
  ["Text auf der Wimpelkette", "Text on the bunting"],
  ["Zum Beispiel „Happy Birthday, Max!“ für eine persönliche Note.", "For example “Happy Birthday, Max!” for a personal touch."],
  ["Höhe des Schriftzugs", "Height of the lettering"],
  ["Wie weit der Text vom oberen Rand entfernt steht. 26 Pixel = direkt unter der Wimpelkette (Standard). Größer = weiter nach unten, z. B. wenn oben etwas verdeckt wird. Die Wimpelkette bleibt oben.", "How far the text is from the top edge. 26 pixels = right below the bunting (default). Bigger = further down, e.g. if something at the top covers it. The bunting stays at the top."],
  ["jetzt", "now"],
  ["heute", "today"],
  ["Was soll gezeigt werden?", "What should be shown?"],
  ["Wenig", "Few"],
  ["Mittel", "Medium"],
  ["Viel", "Many"],
  ["Zart", "Subtle"],
  ["Dezent", "Moderate"],
  ["Kräftig", "Strong"],
  ["Ein Wert für ALLE automatisch erkannten Wetter-Effekte gemeinsam.", "One value for ALL automatically detected weather effects together."],
  ["Wie viele Teile gleichzeitig zu sehen sind.", "How many pieces are visible at the same time."],
  ["Anzahl / Häufigkeit", "Amount / frequency"],
  ["Deckkraft", "Opacity"],
  ["Zart = 30 %, Dezent = 60 %, Kräftig = 100 % (dann wird jeder Effekt spürbar kräftiger).", "Subtle = 30 %, Moderate = 60 %, Strong = 100 % (every effect gets noticeably stronger then)."],
  ["Aussehen", "Appearance"],
  ["🌦️ Wetter-Sensor", "🌦️ Weather sensor"],
  ["Diese Wetter-Entity bestimmt, welcher Effekt gerade läuft (regnet, schneit, …).", "This weather entity decides which effect is currently running (raining, snowing, …)."],
  ["Wetter suchen, z. B. weather.home", "Search weather, e.g. weather.home"],
  ["Wetter fehlt!", "Weather missing!"],
  ["Wetter nicht verfügbar!", "Weather unavailable!"],
  ["Frost-Ränder", "Frosty edges"],
  ["Unter 0 °C vereisen die Ränder vom Bildschirm - je kälter, desto stärker (ab -10 °C volle Stärke). Läuft bei jedem Wetter mit.", "Below 0 °C the edges of the screen ice over - the colder, the stronger (full strength from -10 °C). Runs along with any weather."],
  ["🌡️ Temperatur-Sensor (optional)", "🌡️ Temperature sensor (optional)"],
  ["Zum Beispiel die Außentemperatur deiner Wetterstation. Leer = die Temperatur aus dem Wetter-Sensor.", "For example the outdoor temperature of your weather station. Empty = the temperature from the weather sensor."],
  ["Sensor suchen, z. B. Außentemperatur", "Search sensor, e.g. outdoor temperature"],
  ["Echte Regenstärke", "Real rain intensity"],
  ["Nieselregen = wenige kurze, zarte Fäden. Starkregen = viele lange, schnelle Striche. Woher die Karte das weiß: eigener Regen-Sensor (mm/h), sonst die Regenmenge vom Wetter-Sensor bzw. seiner Vorhersage, sonst „Starkregen“ (pouring) vom Wetterdienst.", "Drizzle = a few short, delicate threads. Heavy rain = many long, fast streaks. Where the card gets this from: your own rain sensor (mm/h), otherwise the rain amount from the weather sensor or its forecast, otherwise “heavy rain” (pouring) from the weather service."],
  ["Niesel", "Drizzle"],
  ["Echter Wind", "Real wind"],
  ["Regen, Schnee und Hagel fallen schräg - je stärker der Wind laut Wetter-Sensor, desto schräger (ab ca. 10 km/h). Die Windrichtung bestimmt, ob nach links oder rechts. Das Laub gehört zu den 🍂 Jahreszeiten und kennt den Wind nicht.", "Rain, snow and hail fall at an angle - the stronger the wind according to the weather sensor, the steeper (from about 10 km/h). The wind direction decides whether to the left or right. The leaves belong to 🍂 Seasons and don't know about the wind."],
  ["Spritzer am Boden", "Splashes on the ground"],
  ["Ganz unten, wo die Tropfen auf den Boden kommen, spritzen kleine Ringe auf. Niesel = wenige, Starkregen = mehr und schnellere.", "At the very bottom, where the drops hit the ground, little rings splash up. Drizzle = few, heavy rain = more and faster."],
  ["Morgentau", "Morning dew"],
  ["Früh morgens (die Sonne ist gerade aufgegangen und noch tief) und bei mindestens 85 % Luftfeuchtigkeit beschlägt unten ein Streifen wie eine Fensterscheibe (oben fein, unten dicke Tropfen). Bei Frost gibt's stattdessen Eis, bei Regen ist eh alles nass.", "Early in the morning (the sun has just risen and is still low) and with at least 85 % humidity, a strip at the bottom mists up like a window pane (fine at the top, big drops at the bottom). With frost you get ice instead, with rain everything is wet anyway."],
  ["🌫️ Tau", "🌫️ Dew"],
  ["Schneedecke", "Snow layer"],
  ["Mond", "Moon"],
  ["Sonne", "Sun"],
  ["Tagsüber steht oben rechts die Sonne, wenn dein Wetter-Sensor „sonnig“ meldet. Aus = keine Sonne, alles andere (Morgentau, Frost-Ränder, Regen …) läuft weiter. Sind Sonne und Mond beide aus, ist oben rechts frei für den Adventskranz.", "During the day the sun shows at the top right when your weather sensor reports “sunny”. Off = no sun, everything else (morning dew, frost edges, rain …) keeps running. If sun and moon are both off, the top right corner is free for the Advent wreath."],
  ["Nachts, sobald die Sonne untergegangen ist, steht oben rechts der Mond in seiner echten Mondphase (bei Neumond nur als dunkle Scheibe). Aus = kein Mond, die Sonne kommt tagsüber trotzdem.", "At night, once the sun has set, the moon shows at the top right in its real moon phase (at new moon only as a dark disc). Off = no moon, the sun still shows during the day."],
  ["Schneit es eine Weile, bleibt unten langsam eine kleine Schneeschicht liegen. Aus = es schneit, aber unten bleibt nichts liegen.", "If it snows for a while, a thin layer of snow slowly builds up at the bottom. Off = it snows, but nothing piles up at the bottom."],
  ["☔ Eigener Regen-Sensor (optional)", "☔ Own rain sensor (optional)"],
  ["Zum Beispiel der Regenmelder im Garten (an/aus) oder die Regenrate deiner Wetterstation in mm/h. Er hat Vorrang vor dem Wetterdienst: nass = Regen, trocken = kein Regen. Leer, fehlt er oder ist er nicht verfügbar, entscheidet einfach der Wetter-Sensor - du musst also nichts einrichten.", "For example the rain detector in the garden (on/off) or the rain rate of your weather station in mm/h. It takes priority over the weather service: wet = rain, dry = no rain. If it's empty, missing or unavailable, the weather sensor simply decides - so you don't have to set anything up."],
  ["Sensor suchen, z. B. Regensensor", "Search sensor, e.g. rain sensor"],
  ["☔ nass", "☔ wet"],
  ["☔ trocken", "☔ dry"],
  ["Regen-Vorbote", "Rain heads-up"],
  ["Kommt laut stündlicher Vorhersage in den nächsten etwa 30 Minuten Regen, rinnen schon mal ein paar zarte Tropfen am linken und rechten Rand herunter. Braucht einen Wetter-Sensor mit stündlicher Vorhersage (z. B. Met.no, DWD, OpenWeatherMap).", "If the hourly forecast says rain is coming in the next 30 minutes or so, a few delicate drops already trickle down the left and right edges. Needs a weather sensor with an hourly forecast (e.g. Met.no, DWD, OpenWeatherMap)."],
  ["Dein Wetter-Sensor liefert keine stündliche Vorhersage - der Regen-Vorbote bleibt deshalb aus.", "Your weather sensor provides no hourly forecast - so the rain heads-up stays off."],
  ["💧 Regen bald", "💧 Rain soon"],
  ["⚡ Blitz-Sensor (optional)", "⚡ Lightning sensor (optional)"],
  ["Für die Integration „Blitzortung“: den Sensor „Lightning distance“ (Entfernung) wählen. Dann blitzt es NUR, wenn ein Blitz wirklich nah war (in den letzten 15 Minuten, näher als die Entfernung darunter) - egal was der Wetterdienst sagt. Leer oder nicht verfügbar = der Wetter-Sensor entscheidet.", "For the “Blitzortung” integration: choose the “Lightning distance” sensor. Then lightning ONLY flashes if a strike was really close (in the last 15 minutes, closer than the distance below) - whatever the weather service says. Empty or unavailable = the weather sensor decides."],
  ["Sensor suchen, z. B. Lightning distance", "Search sensor, e.g. Lightning distance"],
  ["Wie nah muss das Gewitter sein?", "How close must the thunderstorm be?"],
  ["Blitze, die weiter weg sind, zählen nicht. Standard: 15 km.", "Lightning further away doesn't count. Default: 15 km."],
  ["⚡ Gewitter nah", "⚡ Thunderstorm close"],
  ["⚡ kein Gewitter", "⚡ no thunderstorm"],
  ["🍂 Jahreszeiten-Sensor", "🍂 Season sensor"],
  ["Der Sensor der Home-Assistant-Integration „Season“ (meldet spring, summer, autumn, winter). Ohne Sensor bleibt der Effekt leer.", "The sensor of the Home Assistant “Season” integration (reports spring, summer, autumn, winter). Without a sensor the effect stays empty."],
  ["Sensor suchen, z. B. Jahreszeit", "Search sensor, e.g. season"],
  ["Sensor fehlt!", "Sensor missing!"],
  ["meldet keine Jahreszeit", "reports no season"],
  ["🎅 Weihnachts-Schalter", "🎅 Christmas switch"],
  ["Der Weihnachtsmann fliegt nur, solange dieser Schalter 'an' ist - ganz ohne festes Datum. Ohne Schalter kommt er gar nicht.", "Santa only flies while this switch is 'on' - no fixed date at all. Without a switch he doesn't come at all."],
  ["Schalter suchen, z. B. Weihnachten", "Search switch, e.g. Christmas"],
  ["Weihnachten", "Christmas"],
  ["🎄 Weihnachts-Schalter", "🎄 Christmas switch"],
  ["Ist er 'an', trägt die Eule nachts eine Nikolausmütze. Tagsüber liegt Schnee auf dem Vogelhäuschen, unterm Dach blinkt eine Lichterkette und der Vogel fliegt mit Mini-Mütze vorbei. Ganz ohne festes Datum. Halloween hat Vorrang.", "If it's 'on', the owl wears a Santa hat at night. During the day there is snow on the birdhouse, fairy lights twinkle under the roof and the bird flies by with a mini hat. No fixed date at all. Halloween takes priority."],
  ["🌦️ Wetter-Sensor (optional)", "🌦️ Weather sensor (optional)"],
  ["Meldet diese Wetter-Entity gerade Regen, schüttelt sich der Hund kurz.", "If this weather entity reports rain, the dog briefly shakes itself."],
  ["🚂 Welcher Zug?", "🚂 Which train?"],
  ["Abwechselnd = mal die blaue Dampflok mit allen Wagen, mal der silberne Schnellzug (nur mit Licht, ohne Ladung).Auch an Mülltagen abwechselnd (die Müll-Wagen fahren mit der Dampflok). Insgesamt kommt dabei nicht öfter ein Zug als bei „Anzahl“ eingestellt.", "Take turns = sometimes the blue steam train with all wagons, sometimes the silver high-speed train (lights only, no cargo). They also take turns on waste days (the waste wagons ride with the steam train). In total a train doesn't come more often than set under “Amount”."],
  ["Abwechselnd", "Take turns"],
  ["Nur Dampflok", "Steam train only"],
  ["Nur Schnellzug", "High-speed train only"],
  ["Dampflok", "Steam train"],
  ["Schnellzug", "High-speed train"],
  ["🚦 Bahnübergang", "🚦 Level crossing"],
  ["Mitten im Bild ein Bahnübergang mit Ampel, Andreaskreuz und Schranken. Kommt ein Zug, geht die Ampel auf Rot und die Schranken senken sich; ist der letzte Wagen durch, gehen sie wieder hoch.", "A level crossing in the middle of the screen with a traffic light, crossbuck and barriers. When a train comes, the light turns red and the barriers lower; once the last wagon has passed, they go up again."],
  ["Bahnübergang", "Level crossing"],
  ["✏️ Schriftzug am Schnellzug", "✏️ Lettering on the high-speed train"],
  ["Steht grau mitten auf dem Schnellzug (unter den Fenstern), der rote Streifen macht Platz dafür. Vorne und hinten steht immer „ICM“. Leer = in der Mitte kein Text. Höchstens 14 Zeichen.", "Shown in grey in the middle of the high-speed train (below the windows), the red stripe makes room for it. Front and back always say “ICM”. Empty = no text in the middle. At most 14 characters."],
  ["z. B. Familienexpress", "e.g. Family Express"],
  ["Ist er 'an', werden die Waggons festlich beladen: Schneemann, Weihnachtsmann, Geschenke und ein Geschenke-Sack.", "If it's 'on', the wagons get a festive load: snowman, Santa, presents and a sack of presents."],
  ["🎄 Countdown-Waggon", "🎄 Countdown wagon"],
  ["Solange der Weihnachts-Schalter an ist, fährt mitten zwischen den Weihnachts-Waggons ein Waggon mit kleinem Schild mit: Darauf steht nur die Zahl der Tage bis Heiligabend, rundherum blinkt eine rot-blaue Lichterkette wie die Schlusslampen (nur in den 60 Tagen davor). Am 24.12. steht ein goldener Stern drauf, ab dem 25.12. ist er weg. Nur an der Dampflok.", "While the Christmas switch is on, a wagon with a small sign rides in the middle of the Christmas wagons: it only shows the number of days until Christmas Eve, with red and blue fairy lights blinking around it like the tail lights (only in the 60 days before). On 24.12. it shows a golden star, from 25.12. it's gone. Steam train only."],
  ["🍽️ Abendessen-Schalter", "🍽️ Dinner switch"],
  ["Ist er 'an', tragen die Waggons Geschirr, Braten, Nachtisch und Getränke. Weihnachten hat Vorrang.", "If it's 'on', the wagons carry dishes, a roast, dessert and drinks. Christmas takes priority."],
  ["Schalter suchen, z. B. Abendessen", "Search switch, e.g. dinner"],
  ["Abendessen", "Dinner"],
  ["🗑️ Müll-Kalender", "🗑️ Waste calendar"],
  ["Am Tag vor der Abholung (ab 12 Uhr) bis zum Abholtag 12 Uhr fährt als vorletzter Wagen (vor dem Schlusswagen mit den Lampen) ein Müll-Waggon mit. Die Tonne passt zum Namen im Kalender: Gelber Sack/Gelbe Tonne/Wertstoff = Rolltonne mit gelbem Deckel, Grüne Tonne = grüner Deckel, Papier = blauer Deckel, Bio = brauner Deckel, Glas = ganz grün, sonst schwarze Restmüll-Tonne. Zwei Abholungen am selben Tag = je Müllart ein eigener Waggon. Geht auch mit einem an/aus-Schalter oder einem Sensor, der die Tage zählt (1 = morgen).", "From the day before collection (from 12 noon) until 12 noon on collection day, a waste wagon rides along as the second-to-last wagon (before the end wagon with the lamps). The bin matches the name in the calendar: yellow bag/yellow bin/recycling (Gelber Sack/Gelbe Tonne/Wertstoff) = wheelie bin with a yellow lid, green bin (Grüne Tonne) = green lid, paper (Papier) = blue lid, organic (Bio) = brown lid, glass (Glas) = all green, otherwise a black general waste bin. Two collections on the same day = one wagon per type of waste. Also works with an on/off switch or a sensor that counts the days (1 = tomorrow)."],
  ["Kalender suchen, z. B. Abfall", "Search calendar, e.g. waste"],
  ["Müll", "Waste"],
  ["🎃 Halloween-Schalter", "🎃 Halloween switch"],
  ["Schalter suchen, z. B. Halloween", "Search switch, e.g. Halloween"],
  ["👥 Wer zuhause ist, fährt mit", "👥 Whoever is home rides along"],
  ["Für jede ausgewählte Person, die gerade zuhause ist, hängt hinten ein Waggon mit Profilbild (oder Anfangsbuchstabe). Reihenfolge = Reihenfolge beim Antippen.", "For every selected person who is home right now, a wagon with their profile picture (or first letter) is attached at the back. Order = the order you tap them in."],
  ["🎟️ Gäste-Sensor", "🎟️ Guest sensor"],
  ["Ein Sensor mit Namen und Komma (z. B. „Oma, Opa“) - pro Name ein Waggon. Hat Vorrang vor dem Text darunter.", "A sensor with names separated by commas (e.g. “Grandma, Grandpa”) - one wagon per name. Takes priority over the text below."],
  ["Sensor suchen, z. B. Gäste", "Search sensor, e.g. guests"],
  ["✏️ Gäste als Text", "✏️ Guests as text"],
  ["Fester Text, falls kein Gäste-Sensor gewählt ist. Mehrere Namen mit Komma trennen.", "Fixed text if no guest sensor is selected. Separate several names with commas."],
  ["z. B. Oma, Opa", "e.g. Grandma, Grandpa"],
  ["Gäste", "Guests"],
  ["Einstellungen", "Settings"],
  ["nichts eingestellt", "nothing set"],
  ["Diese Bedingungen gelten für", "These conditions apply to"],
  ["Effekte. Stimmt hier etwas nicht, ist gar nichts zu sehen. Leer = immer.", "effects. If something here doesn't match, nothing is shown at all. Empty = always."],
  ["Leer = immer anzeigen. Stehen hier mehrere Bedingungen, müssen", "Empty = always show. If there are several conditions here,"],
  ["stimmen. Für „eins davon reicht“ nimm eine ODER-Gruppe.", "of them must match. For “one of them is enough” use an OR group."],
  ["Gilt für alle Effekte", "Applies to all effects"],
  ["Wann anzeigen?", "When to show?"],
  ["＋ Bedingung", "＋ Condition"],
  ["Entfernen", "Remove"],
  ["✓ stimmt gerade", "✓ matches right now"],
  ["Zeitraum", "Period"],
  ["Zahlen-Wert", "Numeric value"],
  ["ist nicht", "is not"],
  ["🌙 Nachts", "🌙 At night"],
  ["☀️ Tagsüber", "☀️ During the day"],
  ["Person suchen", "Search person"],
  ["Schalter suchen", "Search switch"],
  ["Sensor suchen", "Search sensor"],
  ["Entität suchen", "Search entity"],
  ["Gerade:", "Right now:"],
  ["Diese Bedingung („", "This condition (“"],
  ["“) wird ausgewertet, kann aber nur im YAML geändert werden.", "”) is evaluated, but can only be changed in YAML."],
  ["Erst oben ein Gerät wählen - dann kommen hier die Zustände zum Antippen.", "Choose a device above first - then the states will appear here to tap."],
  ["Zustand", "State"],
  ["eigener Wert, z. B. 21 oder Wohnzimmer", "own value, e.g. 21 or living room"],
  ["läuft", "running"],
  ["wartet", "waiting"],
  ["für alle:", "for all:"],
  ["Zum Verschieben ziehen", "Drag to reorder"],
  ["⠿ Effekte per Ziehen sortieren: In der Liste „Meine Effekte“ hat jede Zeile vorne einen ⠿-Anfasser. Daran ziehen = Reihenfolge ändern, am Handy genauso wie mit der Maus (am Rand scrollt die Liste mit). Am PC geht es auch per Tastatur: ⠿ anklicken, dann ↑ ↓. Die Knöpfe „↑ nach oben / ↓ nach unten“ im aufgeklappten Effekt sind dafür weg", "⠿ Reorder effects by dragging: in the “My effects” list every row has a ⠿ handle at the front. Drag it = change the order, on the phone just like with the mouse (the list scrolls along at the edge). On a PC it also works with the keyboard: click ⠿, then ↑ ↓. The “↑ move up / ↓ move down” buttons inside an opened effect are gone instead"],
  ["⠿ ziehen = Reihenfolge ändern · am PC: ⠿ anklicken, dann Pfeiltasten ↑ ↓", "⠿ drag = change order · on a PC: click ⠿, then arrow keys ↑ ↓"],
  ["⧉ kopieren", "⧉ copy"],
  ["🗑️ entfernen", "🗑️ remove"],
  ["Ja, entfernen", "Yes, remove"],
  ["Nein", "No"],
  ["Abbrechen", "Cancel"],
  ["＋ Effekt hinzufügen", "＋ Add effect"],
  ["Effekt an/aus", "Effect on/off"],
  ["ausgeschaltet", "switched off"],
  ["Noch kein Effekt drin - tipp auf „＋ Effekt hinzufügen“.", "No effect yet - tap “＋ Add effect”."],
  ["Meine Effekte", "My effects"],
  ["🔀 Mehrere Effekte in einer Karte?", "🔀 Several effects in one card?"],
  ["In Liste umwandeln", "Convert to list"],
  ["Macht aus dieser Karte eine Liste. Dieser Effekt bleibt mit allen Einstellungen drin, weitere kannst du dazunehmen - jeder mit eigenem „Wann anzeigen?“.", "Turns this card into a list. This effect stays in with all its settings, and you can add more - each with its own “When to show?”."],
  ["Was ist neu", "What's new"],
  ["Über die Karte", "About the card"],
  ["Live-Vorschau", "Live preview"],
  ["Bitte unter ⚙️ Einstellungen einen Wetter-Sensor wählen.", "Please choose a weather sensor under ⚙️ Settings."],
  ["ⓘ Der Wetter-Sensor ist gerade nicht verfügbar - siehe ⚙️ Einstellungen.", "ⓘ The weather sensor is unavailable right now - see ⚙️ Settings."],
  ["Gerade kein Wetter-Effekt (z. B. bewölkt am Tag).", "No weather effect right now (e.g. cloudy during the day)."],
  ["Heute kein Feiertag", "No holiday today"],
  ["Vorschau:", "Preview:"],
  ["Bitte unter ⚙️ Einstellungen den Jahreszeiten-Sensor wählen.", "Please choose the season sensor under ⚙️ Settings."],
  ["Keine Vorschau.", "No preview."],
  ["laufen gerade", "running right now"],
  ["laufen", "running"],
  ["Noch kein Effekt in der Liste.", "No effect in the list yet."],
  ["Gerade läuft nichts. Tipp einen Effekt an, um ihn trotzdem zu sehen.", "Nothing is running right now. Tap an effect to see it anyway."],
  ["Kein Effekt ausgewählt.", "No effect selected."],
  ["Diesen Effekt gibt es nicht mehr allein - siehe oben.", "This effect no longer exists on its own - see above."],
  ["Gerade ist nichts eingeschaltet.", "Nothing is switched on right now."],
  ["Wie oft der Komet vorbeizieht: Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min. Steuert gleichzeitig die Anzahl der Sternschnuppen (3 / 5 / 8).", "How often the comet passes: Few ≈ every 5-6 min., Medium ≈ every 3-4 min., Many ≈ every 1-2 min. Also controls the number of shooting stars (3 / 5 / 8)."],
  ["Wie oft der Labrador durchläuft: Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min. (keine Partikelmenge, da es nur einen Hund gibt).", "How often the Labrador runs through: Few ≈ every 5-6 min., Medium ≈ every 3-4 min., Many ≈ every 1-2 min. (no particle amount, since there is only one dog)."],
  ["Wie oft ein Zug vorbeifährt (Dampflok oder Schnellzug): Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min. (keine Partikelmenge, da es nur eine gibt).", "How often a train passes (steam or high-speed train): Few ≈ every 5-6 min., Medium ≈ every 3-4 min., Many ≈ every 1-2 min. (no particle amount, since there is only one)."],
  ["Wie oft tagsüber ein Vogel am Häuschen vorbeifliegt: Wenig ≈ alle 100 Sek., Mittel ≈ alle 60 Sek., Viel ≈ alle 30 Sek. (nachts sitzt dort die Eule, dann ohne Wirkung).", "How often a bird flies past the birdhouse during the day: Few ≈ every 100 sec., Medium ≈ every 60 sec., Many ≈ every 30 sec. (at night the owl sits there, then it has no effect)."],
  ["Frühling: Menge der Blüten · Sommer: Anzahl der Bienen · Herbst: wie oft ein Windstoß Laub bringt (Wenig ≈ alle 5-6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min.) · Winter: Anzahl der Funkelsterne.", "Spring: amount of blossoms · Summer: number of bees · Autumn: how often a gust of wind brings leaves (Few ≈ every 5-6 min., Medium ≈ every 3-4 min., Many ≈ every 1-2 min.) · Winter: number of twinkling stars."],
  ["Halloween: Anzahl Kürbisse und Fledermäuse, wie oft Hexe und Gespenst kommen · Martini: wie oft der Laternenumzug kommt (Wenig ≈ alle 6 Min., Mittel ≈ alle 3-4 Min., Viel ≈ alle 1-2 Min.) · Adventskranz: immer gleich · Nikolaus: Anzahl Sterne · Weihnachtsmann: wie oft er vorbeifliegt · Silvester: Anzahl Raketen · Valentinstag: Anzahl Herzen · Ostern: Anzahl Eier und wie oft der Hase hoppelt.", "Halloween: number of pumpkins and bats, how often the witch and ghost come · St. Martin's Day: how often the lantern parade comes (Few ≈ every 6 min., Medium ≈ every 3-4 min., Many ≈ every 1-2 min.) · Advent wreath: always the same · St. Nicholas: number of stars · Santa Claus: how often he flies by · New Year's Eve: number of rockets · Valentine's Day: number of hearts · Easter: number of eggs and how often the bunny hops."],
  ["An welchen Tagen?", "On which days?"],
  ["Keinen Tag gewählt = jeden Tag.", "No day selected = every day."],
  ["Mehrere gewählt = eins davon reicht.", "Several selected = one of them is enough."],
  ["Geht auch über Mitternacht, z. B. 22:00 bis 06:00.", "Also works across midnight, e.g. 22:00 to 06:00."],
  ["Antippen = ODER daraus machen", "Tap = turn into OR"],
  ["Antippen = UND daraus machen", "Tap = turn into AND"],
  ["zuhause", "home"],
  ["🏠 zuhause", "🏠 home"],
  ["unterwegs", "away"],
  ["🚗 unterwegs", "🚗 away"],
  ["immer", "always"],
  ["Regen / Schnee", "Rain / Snow"],
  ["Regen/Schnee", "Rain/Snow"],
  ["Wind", "Wind"],
  ["Stimmungsvolle Overlay-Effekte fürs Dashboard: Wetter, Himmel, Tiere, Deko und Anlässe - mit universellem Theme-Support.", "Atmospheric overlay effects for your dashboard: weather, sky, animals, decorations and occasions - with universal theme support."],
  ["Alles ausgeschaltet", "Everything switched off"],
];
// Diese Wörter nur übersetzen, wenn sie ganz allein stehen (sonst zu riskant)
const AOC_EN_EXACT_ONLY = new Set(["Wind", "läuft", "Zustand", "Nacht", "Sonne", "Effekt", "Wetter", "Müll", "Gäste", "Viel", "Hund", "Eule", "Zart"]);
// Texte mit Zahlen/Namen mittendrin
const AOC_EN_RULES = [
  [/\b(\d+) von (\d+)\b/g, "$1 of $2"],
  [/\b1 Person\b/g, "1 person"],
  [/\b(\d+) Personen\b/g, "$1 people"],
  [/\(ab (\d+\.\d+\.)\)/g, "(from $1)"],
  [/(\d+)\. (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|January|February|March|May|June|July|October|December)\b/g,
    (m, d, mo) => `${d} ${AOC_EN_MONTHS[mo] || mo}`],
  [/(^|[(\s,])(Mo|Di|Mi|Do|Fr|Sa|So)(?=[,)\s]|$)/g, (m, pre, d) => pre + AOC_EN_DAYS[d]],
  [/^nur (?=\w)/, "only "],
  [/ ist nicht /g, " is not "], [/ ist (?=\S)/g, " is "], [/ ist$/, " is"],
  [/ nicht (?=\S)/g, " not "], [/ und (?=\S)/g, " and "],
  [/ an( ·|$)/g, " on$1"], [/ aus( ·|$)/g, " off$1"],
];
const AOC_EN_MONTHS = { Januar: "January", Februar: "February", März: "March", April: "April", Mai: "May", Juni: "June", Juli: "July", August: "August", September: "September", Oktober: "October", November: "November", Dezember: "December" };
const AOC_EN_DAYS = { Mo: "Mon", Di: "Tue", Mi: "Wed", Do: "Thu", Fr: "Fri", Sa: "Sat", So: "Sun" };

class AmbientOverlayCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._open = null;           // welche Bereiche aufgeklappt sind
    this._hintsOpen = new Set(); // welche ⓘ-Hinweise offen sind
    this._openEntry = null;      // welcher Effekt der Liste aufgeklappt ist
    this._editing = new Set();   // welche Bedingungen gerade bearbeitet werden
    this._menu = null;           // wo das "+ Bedingung"-Menü offen ist
    this._askDel = null;         // Sicherheitsfrage beim Löschen
    this._kind = {};             // gewählter Baustein für noch leere Bedingungen
    this._addOpen = false;       // Kacheln für "+ Effekt hinzufügen"
    this.shadowRoot.addEventListener("click", (e) => this._onClick(e));
  }

  get _list() { return Array.isArray(this._config?.effects); }

  setConfig(config) {
    const isList = Array.isArray(config?.effects);
    // Frisch hinzugefügte Karte erkennen (nur die Standardwerte aus
    // getStubConfig) - dann ist die Effekt-Auswahl gleich aufgeklappt.
    if (this._open === null) {
      const stub = AmbientOverlayCard.getStubConfig();
      const keys = Object.keys(config || {}).filter((k) => k !== "type");
      const fresh = !isList && keys.every((k) => stub[k] === config[k]);
      this._open = {
        effekt: !isList && (fresh || !config?.event || config.event === "off"),
        teile: true,
        aussehen: true,
        einstellungen: true,
        wann: false,
        alle: false,
        effekte: true,
        ueber: false,
      };
    }
    // Liste: oben stehen nur die gemeinsamen Dinge, die Effekte bringen ihre
    // Standardwerte selbst mit (sonst würde das YAML unnötig lang).
    this._config = isList ? { ...config } : { ...EFFECT_DEFAULTS, ...config };
    if (this._suppressNextRender) {
      this._suppressNextRender = false;
      return;
    }
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    // 🇬🇧 Sprache von Home Assistant übernehmen - gewechselt? Dann neu aufbauen
    const langBefore = AOC_LANG;
    aocSetLang(hass);
    if (first || langBefore !== AOC_LANG) {
      this._render();
      return;
    }
    // Offene Suchfelder aktuell halten, ohne alles neu aufzubauen
    this.shadowRoot.querySelectorAll(".picker-slot > ha-selector, .picker-slot > ha-entity-picker, .state-slot > ha-selector")
      .forEach((el) => { el.hass = hass; });
    this._refreshIfChanged();
  }

  connectedCallback() {
    AOC_UPD.editors.add(this);
    AOC_UPD.start();
    this._render();
    this._loadHaPickers();
    // Uhrzeit/Zeitraum ändern sich ohne Zustandsänderung - alle 30 s prüfen
    if (!this._tick) this._tick = setInterval(() => this._refreshIfChanged(), 30000);
  }

  disconnectedCallback() {
    AOC_UPD.editors.delete(this);
    if (this._resizeObs) this._resizeObs.disconnect();
    if (this._tick) { clearInterval(this._tick); this._tick = null; }
  }

  // Punkte und Gründe neu zeichnen - aber nur, wenn sich wirklich etwas
  // geändert hat und gerade niemand in einem Feld tippt.
  _refreshIfChanged() {
    if (!this._config || !this._hass) return;
    const sig = this._statusSig();
    if (sig === this._lastSig) return;
    if (this.shadowRoot.activeElement) return;
    this._render();
  }

  _statusSig() {
    const c = this._config;
    const parts = [];
    const walk = (list) => (Array.isArray(list) ? list : []).forEach((x) => {
      parts.push(evalCondition(x, this._hass).ok ? 1 : 0);
      if (Array.isArray(x?.conditions)) walk(x.conditions);
    });
    walk(c.conditions);
    if (this._list) {
      c.effects.forEach((e) => {
        const s = entryStatus(e, c.conditions, this._hass);
        parts.push(s.on ? 1 : 0, s.reason);
        walk(e?.conditions);
      });
    }
    const st = this._hass?.states || {};
    for (const e of (this._list ? c.effects : [c])) {
      for (const k of PICKER_KEYS) if (e?.[k]) parts.push(st[e[k]] ? st[e[k]].state : "-");
      if (e?.event === "weather_auto") parts.push(weatherSig(e, this._hass));
    }
    parts.push(this._hass?.states?.["sun.sun"]?.state);
    return JSON.stringify(parts);
  }

  // Home Assistant lädt sein Suchfeld erst, wenn es irgendwo gebraucht wird.
  // Damit es im Editor sicher da ist, lassen wir HA einmal den Editor der
  // eingebauten "Entitäten"-Karte vorbereiten - der bringt es mit.
  async _loadHaPickers() {
    if (customElements.get("ha-selector") || customElements.get("ha-entity-picker")) return;
    try {
      if (!window.loadCardHelpers) return;
      const helpers = await window.loadCardHelpers();
      const card = await helpers.createCardElement({ type: "entities", entities: [] });
      if (card?.constructor?.getConfigElement) await card.constructor.getConfigElement();
    } catch (e) { /* kein Problem: dann bleibt das einfache Textfeld */ }
    if (customElements.get("ha-selector") || customElements.get("ha-entity-picker")) this._render();
  }

  /* ---------- Daten lesen und schreiben ---------- */

  // "root" = die Karte selbst, "e3" = der 4. Effekt der Liste
  _raw(scope) {
    if (scope === "root") return this._config;
    return this._config.effects?.[+scope.slice(1)] || {};
  }

  _cfg(scope) {
    if (scope === "root") return this._config;
    return { ...EFFECT_DEFAULTS, ...this._raw(scope) };
  }

  _commit(config, rerender) {
    this._suppressNextRender = true;
    // Alte Farb-Angaben (color / color_mode) gibt es seit 1.0.21 nicht mehr:
    // beim nächsten Speichern still aus dem YAML räumen.
    const dropColor = (o) => {
      if (!o || typeof o !== "object") return o;
      const { color, color_mode, ...rest } = o;
      return rest;
    };
    config = dropColor(config);
    if (Array.isArray(config.effects)) config.effects = config.effects.map(dropColor);
    this._config = config;
    fireEvent(this, "config-changed", { config: this._config });
    if (rerender) this._render();
    else this._updatePreview();
  }

  _set(scope, patch, rerender = true) {
    const clean = (obj) => {
      for (const k of Object.keys(patch)) if (patch[k] === undefined) delete obj[k];
      return obj;
    };
    if (scope === "root") {
      this._commit(clean({ ...this._config, ...patch }), rerender);
      return;
    }
    const i = +scope.slice(1);
    const effects = this._config.effects.slice();
    effects[i] = clean({ ...effects[i], ...patch });
    this._commit({ ...this._config, effects }, rerender);
  }

  // Für die alten Tests/Aufrufe: ändert die Karte (Einzel) bzw. nichts
  _update(key, value, rerender) { this._set("root", { [key]: value }, rerender); }
  _updateConfig(values, rerender) { this._set("root", values, rerender); }

  // Pfad einer Bedingung: "e2~1.0" = Effekt 3, Bedingung 2, darin Bedingung 1
  _decode(key) {
    const [scope, rest = ""] = String(key).split("~");
    return { scope, idxs: rest === "" ? [] : rest.split(".").map(Number) };
  }

  _listAt(list, idxs) {
    let l = list;
    for (const i of idxs) {
      if (!Array.isArray(l[i].conditions)) l[i].conditions = [];
      l = l[i].conditions;
    }
    return l;
  }

  _nodeAt(list, idxs) {
    return this._listAt(list, idxs.slice(0, -1))[idxs[idxs.length - 1]];
  }

  _editConds(scope, fn) {
    const raw = this._raw(scope).conditions;
    const list = Array.isArray(raw) ? JSON.parse(JSON.stringify(raw)) : [];
    fn(list);
    this._set(scope, { conditions: list.length ? list : undefined }, true);
  }

  _editLeaf(key, fn) {
    const { scope, idxs } = this._decode(key);
    this._editConds(scope, (list) => fn(this._nodeAt(list, idxs)));
  }

  // Nach Verschieben/Löschen stimmen gemerkte Pfade nicht mehr
  _forgetPaths() {
    this._editing.clear();
    this._menu = null;
    this._askDel = null;
    this._kind = {};
  }

  /* ---------- kleine Bausteine ---------- */

  _panel(id, icon, title, summary, body, warn = false, sub = false) {
    const open = this._open[id];
    return `
      <div class="panel ${sub ? "sub" : ""} ${open ? "open" : ""}" data-panel="${id}">
        <button class="head" type="button" data-toggle="${id}">
          <span class="ic">${icon}</span>${title}
          <span class="sum ${warn ? "warn" : ""}">${summary}</span>
          <span class="chev">▾</span>
        </button>
        <div class="body">${body}</div>
      </div>`;
  }

  _label(text, hintId, hintText) {
    if (!hintText) return `<div class="lbl">${text}</div>`;
    hintId = String(hintId).replace(/^root:/, "");
    return `
      <div class="lbl">${text}${this._info(hintId)}</div>
      ${this._hint(hintId, hintText)}`;
  }

  // ⓘ zum Antippen - und der Text, der dann aufklappt
  _info(hintId) {
    const on = this._hintsOpen.has(hintId);
    return `<button class="info ${on ? "on" : ""}" type="button" data-hint="${hintId}" aria-label="Erklärung">i</button>`;
  }

  _hint(hintId, hintText) {
    return `<div class="hint ${this._hintsOpen.has(hintId) ? "on" : ""}" data-hint-text="${hintId}">${hintText}</div>`;
  }

  _seg(scope, key, options, value) {
    return `<div class="seg">${options.map(([val, label]) =>
      `<button type="button" class="${value === val ? "on" : ""}" data-scope="${scope}" data-seg="${key}" data-val="${val}">${label}</button>`).join("")}</div>`;
  }

  _picker(scope, label, key, domains, hint, placeholder) {
    return `${this._label(label, `${scope}:${key}`, hint)}
      <div class="picker-slot" data-scope="${scope}" data-key="${key}" data-domains="${domains.join(",")}" data-placeholder="${escapeHtml(placeholder)}"></div>
      ${this._missHint(scope, key)}`;
  }

  // ⓘ Hinweis unter dem Suchfeld, wenn die gewählte Entität fehlt oder
  // gerade nicht verfügbar ist - mit dem, was die Karte dann macht
  _missHint(scope, key) {
    const eid = this._cfg(scope)[key];
    const t = entityTrouble(this._hass, eid, key);
    if (!t) return "";
    const what = t === "missing"
      ? `„${escapeHtml(eid)}“ gibt es in Home Assistant nicht (mehr).`
      : `„${escapeHtml(this._friendly(eid))}“ ist gerade nicht verfügbar.`;
    return `<div class="miss"><span class="info" aria-hidden="true">i</span><span>${what} ${MISSING_TEXT[key] || ""}</span></div>`;
  }

  _friendly(eid) {
    return this._hass?.states?.[eid]?.attributes?.friendly_name || eid;
  }

  _tile(ev) {
    return EFFECT_TILES.find((t) => t[0] === ev) || EFFECT_TILES[EFFECT_TILES.length - 1];
  }

  _dotClass(r) {
    return r.ok ? "ok" : (r.missing ? "err" : "");
  }

  /* ---------- Effekt-Einstellungen (Einzel-Karte UND jeder Listen-Eintrag) ---------- */

  _effectPanels(scope, withTiles) {
    const c = this._cfg(scope);
    const ev = c.event || "off";
    const sub = scope !== "root";
    const pid = (id) => (sub ? `${scope}:${id}` : id);
    const caps = EVENT_CAPABILITIES[ev] || { count: false, opacity: false, color: false };
    const tile = this._tile(ev);
    let html = "";

    // 1) Effekt
    if (withTiles) {
      const tiles = sub ? EFFECT_TILES.filter((t) => t[0] !== "off") : EFFECT_TILES;
      const body = `<div class="tiles">${tiles.map(([key, em, short]) =>
        `<button type="button" class="tile ${key === ev ? "sel" : ""}" data-scope="${scope}" data-event="${key}"><span class="em">${em}</span>${short}</button>`).join("")}</div>`;
      let effBody = body;
      if (RETIRED_EVENTS[ev]) {
        const to = this._tile(RETIRED_EVENTS[ev]);
        effBody = `<div class="hint on">Diesen Effekt gibt es nicht mehr allein. Er steckt jetzt in ${to[1]} „${to[3]}“ - einfach unten antippen.</div>` + body;
      }
      html += this._panel(pid("effekt"), "✨", sub ? "Effekt ändern" : "Effekt", `${tile[1]} ${tile[3]}`, effBody, !!RETIRED_EVENTS[ev], sub);
    }

    // 2) Teile (Geburtstag, Nachthimmel, Halloween)
    const parts = EFFECT_PARTS[ev];
    if (parts) {
      const onCount = parts.filter(([k]) => c[k] !== false).length;
      let body = parts.map(([key, em, name, small]) => `
        <label class="sw-row"><span class="em">${em}</span><span class="txt">${name}<small>${small}</small></span>
          <input type="checkbox" data-scope="${scope}" data-part="${key}" ${c[key] !== false ? "checked" : ""}/><span class="sw"></span></label>`).join("");
      if (onCount === 0) body += `<div class="hint on">Alles ausgeschaltet - dann bleibt der Bildschirm leer.</div>`;
      // 🎃 Halloween hat innerhalb der Feiertage noch eigene Teile
      if (ev === "holidays" && c.holiday_halloween !== false) {
        body += this._label("🎃 Was gehört zu Halloween?", `${scope}:halloween_parts`, "Wähle, welche Teile an Halloween zu sehen sind.")
          + HALLOWEEN_PARTS.map(([key, em, name, small]) => `
        <label class="sw-row"><span class="em">${em}</span><span class="txt">${name}<small>${small}</small></span>
          <input type="checkbox" data-scope="${scope}" data-part="${key}" ${c[key] !== false ? "checked" : ""}/><span class="sw"></span></label>`).join("");
      }
      if (ev === "birthday") {
        body += this._label("Text auf der Wimpelkette", `${scope}:birthday_text`, "Zum Beispiel „Happy Birthday, Max!“ für eine persönliche Note.")
          + `<input class="field" data-scope="${scope}" data-text="birthday_text" type="text" placeholder="Happy Birthday!" value="${escapeHtml(c.birthday_text || "")}"/>`;
        if (c.birthday_banner !== false) {
          const top = birthdayTextTop(c);
          body += this._label("Höhe des Schriftzugs", `${scope}:birthday_text_top`, "Wie weit der Text vom oberen Rand entfernt steht. 26 Pixel = direkt unter der Wimpelkette (Standard). Größer = weiter nach unten, z. B. wenn oben etwas verdeckt wird. Die Wimpelkette bleibt oben.")
            + `<div class="num-row"><input class="field" type="number" inputmode="numeric" min="0" max="${BIRTHDAY_TEXT_TOP_MAX}" step="1" data-scope="${scope}" data-num="birthday_text_top" value="${top}"/>`
            + `<span class="num-unit">px</span></div>`;
        }
      }
      let partSum = `${onCount} von ${parts.length}`;
      if (ev === "seasons") {
        const row = SEASONS.find((r) => r[0] === seasonNow(c, this._hass));
        if (row) partSum += ` · jetzt ${row[2]} ${row[3]}`;
      } else if (ev === "holidays") {
        const today = HOLIDAYS.filter((r) => c[`holiday_${r[0]}`] !== false && r[5](new Date(), c, this._hass));
        partSum += today.length ? ` · heute ${today.map((r) => r[2]).join(" ")}` : "";
      }
      html += this._panel(pid("teile"), "🧩", "Was soll gezeigt werden?", partSum, body, onCount === 0, sub);
    }

    // 3) Aussehen
    if (caps.count || caps.opacity) {
      const countLabels = { low: "Wenig", medium: "Mittel", high: "Viel" };
      const opLabels = { low: "Zart", medium: "Dezent", high: "Kräftig" };
      let body = "";
      const sum = [];
      if (caps.count) {
        const hint = ev === "weather_auto"
          ? "Ein Wert für ALLE automatisch erkannten Wetter-Effekte gemeinsam."
          : (COUNT_IS_INTERVAL_TEXT[ev] || "Wie viele Teile gleichzeitig zu sehen sind.");
        body += this._label("Anzahl / Häufigkeit", `${scope}:count`, hint) + this._seg(scope, "count_preset", [["low", "Wenig"], ["medium", "Mittel"], ["high", "Viel"]], c.count_preset || "medium");
        sum.push(countLabels[c.count_preset || "medium"]);
      }
      if (caps.opacity) {
        body += this._label("Deckkraft", `${scope}:opacity`, "Zart = 30 %, Dezent = 60 %, Kräftig = 100 % (dann wird jeder Effekt spürbar kräftiger).")
          + this._seg(scope, "opacity_preset", [["low", "Zart"], ["medium", "Dezent"], ["high", "Kräftig"]], c.opacity_preset || "medium");
        sum.push(opLabels[c.opacity_preset || "medium"]);
      }
      // 📏 Feiertage: Größe der Symbole (Kranz, Stiefel, Kürbisse, Ostern)
      if (ev === "holidays") {
        const sizeLabels = { small: "Klein", medium: "Mittel", large: "Groß" };
        body += this._label("📏 Größe der Feiertags-Symbole", `${scope}:holiday_size`, "Wie groß Adventskranz, Nikolaus-Stiefel, Kürbisse, Ostereier und Osterhase sind. Mittel = wie bisher. Klein = verdeckt weniger von deinem Dashboard.")
          + this._seg(scope, "holiday_size", [["small", "Klein"], ["medium", "Mittel"], ["large", "Groß"]], HOLIDAY_SIZE[c.holiday_size] ? c.holiday_size : "medium");
        sum.push(sizeLabels[HOLIDAY_SIZE[c.holiday_size] ? c.holiday_size : "medium"]);
        // 📐 Ecke: belegte Ecken (Sonne/Mond, Eule) werden gar nicht angeboten
        const blocked = blockedHolidayCorners(Array.isArray(this._config?.effects) ? this._config.effects : [this._config]);
        const corners = [["bottom_left", "↙ Unten links"], ["bottom_right", "↘ Unten rechts"], ["top_left", "↖ Oben links"], ["top_right", "↗ Oben rechts"]]
          .filter(([k]) => !blocked.includes(k));
        const cur = holidayCorner({ ...c, _blockedCorners: blocked });
        body += this._label("📐 Ecke für den Adventskranz", `${scope}:holiday_corner`, "In welcher Ecke der Adventskranz steht. Unten rechts = wie bisher. Nikolaus-Stiefel, Kürbisse, Ostereier und Osterhase bleiben unten am Rand.")
          + this._seg(scope, "holiday_corner", corners, cur);
        if (cur !== "bottom_right") sum.push(corners.find(([k]) => k === cur)[1]);
      }
      html += this._panel(pid("aussehen"), "🎨", "Aussehen", escapeHtml(sum.join(" · ")), body, false, sub);
    }

    // 4) Einstellungen (Sensoren, Schalter, Personen, Gäste)
    const B = ["input_boolean", "binary_sensor", "switch"];
    let set = "";
    const sum = [];
    let warn = false;
    if (ev === "weather_auto") {
      set += this._picker(scope, "🌦️ Wetter-Sensor", "weather_entity", ["weather"], "Diese Wetter-Entity bestimmt, welcher Effekt gerade läuft (regnet, schneit, …).", "Wetter suchen, z. B. weather.home");
      if (!c.weather_entity) { sum.push("Wetter fehlt!"); warn = true; }
      else if (entityTrouble(this._hass, c.weather_entity, "weather_entity")) { sum.push("Wetter nicht verfügbar!"); warn = true; }
      else sum.push(this._friendly(c.weather_entity));
      const frostOn = c.frost_edges !== false;
      const fid = `${scope}:frost`.replace(/^root:/, "");
      set += `
        <label class="sw-row" for="frost-${scope}"><span class="em">❄️</span><span class="txt" style="display:flex;align-items:center;gap:6px">Frost-Ränder${this._info(fid)}</span>
          <input type="checkbox" id="frost-${scope}" data-scope="${scope}" data-part="frost_edges" ${frostOn ? "checked" : ""}/><span class="sw"></span></label>
        ${this._hint(fid, "Unter 0 °C vereisen die Ränder vom Bildschirm - je kälter, desto stärker (ab -10 °C volle Stärke). Läuft bei jedem Wetter mit.")}`;
      if (frostOn) {
        set += this._picker(scope, "🌡️ Temperatur-Sensor (optional)", "temperature_entity", ["sensor"], "Zum Beispiel die Außentemperatur deiner Wetterstation. Leer = die Temperatur aus dem Wetter-Sensor.", "Sensor suchen, z. B. Außentemperatur");
        const t = readTemperatureC(c, this._hass);
        if (t !== null) sum.push(`${t.toFixed(1).replace(".", ",")} °C${t < 0 ? " ❄️" : ""}`);
      }
      // Kleine Schalter-Zeile mit ⓘ (gleich gebaut wie die Frost-Ränder)
      const swRow = (key, em, name, hint) => {
        const id = `${scope}:${key}`.replace(/^root:/, "");
        return `
        <label class="sw-row" for="${key}-${scope}"><span class="em">${em}</span><span class="txt" style="display:flex;align-items:center;gap:6px">${name}${this._info(id)}</span>
          <input type="checkbox" id="${key}-${scope}" data-scope="${scope}" data-part="${key}" ${c[key] !== false ? "checked" : ""}/><span class="sw"></span></label>
        ${this._hint(id, hint)}`;
      };
      const wx = weatherInfo(c, this._hass);
      set += swRow("rain_intensity", "🌧️", "Echte Regenstärke",
        "Nieselregen = wenige kurze, zarte Fäden. Starkregen = viele lange, schnelle Striche. Woher die Karte das weiß: eigener Regen-Sensor (mm/h), sonst die Regenmenge vom Wetter-Sensor bzw. seiner Vorhersage, sonst „Starkregen“ (pouring) vom Wetterdienst.");
      if (wx.rain) sum.push(["", "Niesel", "Regen", "Starkregen"][wx.rain]);
      set += swRow("wind_effects", "🌬️", "Echter Wind",
        "Regen, Schnee und Hagel fallen schräg - je stärker der Wind laut Wetter-Sensor, desto schräger (ab ca. 10 km/h). Die Windrichtung bestimmt, ob nach links oder rechts. Das Laub gehört zu den 🍂 Jahreszeiten und kennt den Wind nicht.");
      if (c.wind_effects !== false && wx.wind.lvl > 0) sum.push(`Wind ${"▮".repeat(wx.wind.lvl)}`);
      set += swRow("rain_puddles", "🫧", "Spritzer am Boden",
        "Ganz unten, wo die Tropfen auf den Boden kommen, spritzen kleine Ringe auf. Niesel = wenige, Starkregen = mehr und schnellere.");
      set += swRow("dew", "🌫️", "Morgentau",
        "Früh morgens (die Sonne ist gerade aufgegangen und noch tief) und bei mindestens 85 % Luftfeuchtigkeit beschlägt unten ein Streifen wie eine Fensterscheibe (oben fein, unten dicke Tropfen). Bei Frost gibt's stattdessen Eis, bei Regen ist eh alles nass.");
      if (wx.events.includes("dew")) sum.push("🌫️ Tau");
      set += swRow("snow_accumulation", "☃️", "Schneedecke",
        "Schneit es eine Weile, bleibt unten langsam eine kleine Schneeschicht liegen. Aus = es schneit, aber unten bleibt nichts liegen.");
      set += swRow("moon", "🌙", "Mond",
        "Nachts, sobald die Sonne untergegangen ist, steht oben rechts der Mond in seiner echten Mondphase (bei Neumond nur als dunkle Scheibe). Aus = kein Mond, die Sonne kommt tagsüber trotzdem.");
      set += swRow("sun", "☀️", "Sonne",
        "Tagsüber steht oben rechts die Sonne, wenn dein Wetter-Sensor „sonnig“ meldet. Aus = keine Sonne, alles andere (Morgentau, Frost-Ränder, Regen …) läuft weiter. Sind Sonne und Mond beide aus, ist oben rechts frei für den Adventskranz.");
      set += this._picker(scope, "☔ Eigener Regen-Sensor (optional)", "rain_entity", ["binary_sensor", "sensor", "input_boolean"],
        "Zum Beispiel der Regenmelder im Garten (an/aus) oder die Regenrate deiner Wetterstation in mm/h. Er hat Vorrang vor dem Wetterdienst: nass = Regen, trocken = kein Regen. Leer, fehlt er oder ist er nicht verfügbar, entscheidet einfach der Wetter-Sensor - du musst also nichts einrichten.",
        "Sensor suchen, z. B. Regensensor");
      const rs = rainSensorInfo(c, this._hass);
      if (rs) sum.push(rs.wet ? "☔ nass" : "☔ trocken");
      set += swRow("rain_hint", "💧", "Regen-Vorbote",
        "Kommt laut stündlicher Vorhersage in den nächsten etwa 30 Minuten Regen, rinnen schon mal ein paar zarte Tropfen am linken und rechten Rand herunter. Braucht einen Wetter-Sensor mit stündlicher Vorhersage (z. B. Met.no, DWD, OpenWeatherMap).");
      if (c.rain_hint !== false && c.weather_entity && this._hass?.states?.[c.weather_entity] && !forecastSupported(this._hass, c.weather_entity)) {
        set += `<div class="miss"><span class="info" aria-hidden="true">i</span><span>Dein Wetter-Sensor liefert keine stündliche Vorhersage - der Regen-Vorbote bleibt deshalb aus.</span></div>`;
      }
      if (wx.hint) sum.push("💧 Regen bald");
      set += this._picker(scope, "⚡ Blitz-Sensor (optional)", "lightning_entity", ["sensor"],
        "Für die Integration „Blitzortung“: den Sensor „Lightning distance“ (Entfernung) wählen. Dann blitzt es NUR, wenn ein Blitz wirklich nah war (in den letzten 15 Minuten, näher als die Entfernung darunter) - egal was der Wetterdienst sagt. Leer oder nicht verfügbar = der Wetter-Sensor entscheidet.",
        "Sensor suchen, z. B. Lightning distance");
      if (c.lightning_entity) {
        set += this._label("Wie nah muss das Gewitter sein?", `${scope}:lightning_km`, "Blitze, die weiter weg sind, zählen nicht. Standard: 15 km.")
          + `<div class="num-row"><input class="field" type="number" inputmode="numeric" min="1" max="100" step="1" data-scope="${scope}" data-num="lightning_km" value="${numOf(c.lightning_km) ?? 15}"/>`
          + `<span class="num-unit">km</span></div>`;
        const near = lightningNear(c, this._hass);
        if (near !== null) sum.push(near ? "⚡ Gewitter nah" : "⚡ kein Gewitter");
      }
    }
    if (ev === "seasons") {
      set += this._picker(scope, "🍂 Jahreszeiten-Sensor", "season_entity", ["sensor"], "Der Sensor der Home-Assistant-Integration „Season“ (meldet spring, summer, autumn, winter). Ohne Sensor bleibt der Effekt leer.", "Sensor suchen, z. B. Jahreszeit");
      const row = SEASONS.find((r) => r[0] === seasonNow(c, this._hass));
      if (!c.season_entity) { sum.push("Sensor fehlt!"); warn = true; }
      else {
        sum.push(this._friendly(c.season_entity));
        if (row) sum.push(`${row[2]} ${row[3]}`); else sum.push("meldet keine Jahreszeit");
      }
    }
    if (ev === "holidays" && c.holiday_christmas !== false) {
      set += this._picker(scope, "🎅 Weihnachts-Schalter", "santa_sensor", B, "Der Weihnachtsmann fliegt nur, solange dieser Schalter 'an' ist - ganz ohne festes Datum. Ohne Schalter kommt er gar nicht.", "Schalter suchen, z. B. Weihnachten");
      if (c.santa_sensor) sum.push("Weihnachten");
    }
    if (ev === "owl_birdhouse") {
      set += this._picker(scope, "🎄 Weihnachts-Schalter", "santa_sensor", B, "Ist er 'an', trägt die Eule nachts eine Nikolausmütze. Tagsüber liegt Schnee auf dem Vogelhäuschen, unterm Dach blinkt eine Lichterkette und der Vogel fliegt mit Mini-Mütze vorbei. Ganz ohne festes Datum. Halloween hat Vorrang.", "Schalter suchen, z. B. Weihnachten");
      if (c.santa_sensor) sum.push("Weihnachten");
    }
    if (ev === "dog") {
      set += this._picker(scope, "🌦️ Wetter-Sensor (optional)", "weather_entity", ["weather"], "Meldet diese Wetter-Entity gerade Regen, schüttelt sich der Hund kurz.", "Wetter suchen, z. B. weather.home");
      if (c.weather_entity) sum.push("Wetter");
    }
    if (ev === "train") {
      const ts = ["steam", "ice", "mix"].includes(c.train_style) ? c.train_style : "mix";
      set += this._label("🚂 Welcher Zug?", `${scope}:train_style`, "Abwechselnd = mal die blaue Dampflok mit allen Wagen, mal der silberne Schnellzug (nur mit Licht, ohne Ladung).Auch an Mülltagen abwechselnd (die Müll-Wagen fahren mit der Dampflok). Insgesamt kommt dabei nicht öfter ein Zug als bei „Anzahl“ eingestellt.")
        + this._seg(scope, "train_style", [["mix", "Abwechselnd"], ["steam", "Nur Dampflok"], ["ice", "Nur Schnellzug"]], ts);
      sum.push({ mix: "Abwechselnd", steam: "Dampflok", ice: "Schnellzug" }[ts]);
      set += this._label("🚦 Bahnübergang", `${scope}:crossing`, "Mitten im Bild ein Bahnübergang mit Ampel, Andreaskreuz und Schranken. Kommt ein Zug, geht die Ampel auf Rot und die Schranken senken sich; ist der letzte Wagen durch, gehen sie wieder hoch.")
        + this._seg(scope, "crossing", [["on", "An"], ["off", "Aus"]], c.crossing === "off" ? "off" : "on");
      if (c.crossing !== "off") sum.push("Bahnübergang");
      if (ts !== "steam") {
        set += this._label("✏️ Schriftzug am Schnellzug", `${scope}:ice_text`, "Steht grau mitten auf dem Schnellzug (unter den Fenstern), der rote Streifen macht Platz dafür. Vorne und hinten steht immer „ICM“. Leer = in der Mitte kein Text. Höchstens 14 Zeichen.")
          + `<input class="field" data-scope="${scope}" data-text="ice_text" type="text" maxlength="14" placeholder="z. B. Familienexpress" value="${escapeHtml(c.ice_text || "")}"/>`;
      }
      set += this._picker(scope, "🎅 Weihnachts-Schalter", "santa_sensor", B, "Ist er 'an', werden die Waggons festlich beladen: Schneemann, Weihnachtsmann, Geschenke und ein Geschenke-Sack.", "Schalter suchen, z. B. Weihnachten");
      if (c.santa_sensor) {
        set += this._label("🎄 Countdown-Waggon", `${scope}:train_countdown`, "Solange der Weihnachts-Schalter an ist, fährt mitten zwischen den Weihnachts-Waggons ein Waggon mit kleinem Schild mit: Darauf steht nur die Zahl der Tage bis Heiligabend, rundherum blinkt eine rot-blaue Lichterkette wie die Schlusslampen (nur in den 60 Tagen davor). Am 24.12. steht ein goldener Stern drauf, ab dem 25.12. ist er weg. Nur an der Dampflok.")
          + this._seg(scope, "train_countdown", [["on", "An"], ["off", "Aus"]], c.train_countdown === "off" ? "off" : "on");
      }
      set += this._picker(scope, "🍽️ Abendessen-Schalter", "dinner_sensor", B, "Ist er 'an', tragen die Waggons Geschirr, Braten, Nachtisch und Getränke. Weihnachten hat Vorrang.", "Schalter suchen, z. B. Abendessen");
      if (c.santa_sensor) sum.push(c.train_countdown === "off" ? "Weihnachten" : "Weihnachten 🎄");
      if (c.dinner_sensor) sum.push("Abendessen");
      set += this._picker(scope, "🗑️ Müll-Kalender", "garbage_entity", ["calendar", "binary_sensor", "input_boolean", "sensor"],
        "Am Tag vor der Abholung (ab 12 Uhr) bis zum Abholtag 12 Uhr fährt als vorletzter Wagen (vor dem Schlusswagen mit den Lampen) ein Müll-Waggon mit. Die Tonne passt zum Namen im Kalender: Gelber Sack/Gelbe Tonne/Wertstoff = Rolltonne mit gelbem Deckel, Grüne Tonne = grüner Deckel, Papier = blauer Deckel, Bio = brauner Deckel, Glas = ganz grün, sonst schwarze Restmüll-Tonne. Zwei Abholungen am selben Tag = je Müllart ein eigener Waggon. Geht auch mit einem an/aus-Schalter oder einem Sensor, der die Tage zählt (1 = morgen).",
        "Kalender suchen, z. B. Abfall");
      if (c.garbage_entity) {
        const gb = garbageList(c, this._hass);
        sum.push(gb.length ? `🗑️ ${gb.map((g) => g.name || "Müll").join(" + ")}` : "Müll");
      }
    }
    if (HALLOWEEN_HINTS[ev] && !(ev === "holidays" && c.holiday_halloween === false)) {
      set += this._picker(scope, "🎃 Halloween-Schalter", "halloween_sensor", B, HALLOWEEN_HINTS[ev], "Schalter suchen, z. B. Halloween");
      if (c.halloween_sensor) sum.push("Halloween");
    }
    if (ev === "train") {
      const people = this._hass?.states ? Object.keys(this._hass.states).filter((e) => e.startsWith("person.")).sort() : [];
      const chosen = (c.person_entities || "").split(",").map((s) => s.trim()).filter(Boolean);
      set += this._label("👥 Wer zuhause ist, fährt mit", `${scope}:persons`, "Für jede ausgewählte Person, die gerade zuhause ist, hängt hinten ein Waggon mit Profilbild (oder Anfangsbuchstabe). Reihenfolge = Reihenfolge beim Antippen.");
      if (people.length) {
        set += `<div class="chips">${people.map((eid) => {
          const st = this._hass.states[eid];
          const name = st?.attributes?.friendly_name || eid;
          const pic = st?.attributes?.entity_picture;
          const av = pic ? `<span class="av" style="background-image:url('${escapeHtml(pic)}')"></span>` : `<span class="av">${escapeHtml(name.trim().charAt(0).toUpperCase())}</span>`;
          return `<button type="button" class="chip ${chosen.includes(eid) ? "on" : ""}" data-scope="${scope}" data-person="${eid}">${av}${escapeHtml(name)}</button>`;
        }).join("")}</div>`;
      } else {
        set += `<input class="field" data-scope="${scope}" data-text="person_entities" type="text" placeholder="person.anna, person.ben" value="${escapeHtml(c.person_entities || "")}"/>`;
      }
      if (chosen.length) sum.push(`${chosen.length} ${chosen.length === 1 ? "Person" : "Personen"}`);
      set += this._picker(scope, "🎟️ Gäste-Sensor", "custom_wagon_entity", ["input_text", "input_select", "sensor"], "Ein Sensor mit Namen und Komma (z. B. „Oma, Opa“) - pro Name ein Waggon. Hat Vorrang vor dem Text darunter.", "Sensor suchen, z. B. Gäste");
      set += this._label("✏️ Gäste als Text", `${scope}:guest_text`, "Fester Text, falls kein Gäste-Sensor gewählt ist. Mehrere Namen mit Komma trennen.")
        + `<input class="field" data-scope="${scope}" data-text="custom_wagon_text" type="text" maxlength="60" placeholder="z. B. Oma, Opa" value="${escapeHtml(c.custom_wagon_text || "")}"/>`;
      if (c.custom_wagon_entity || c.custom_wagon_text) sum.push("Gäste");
    }
    if (set) {
      if (warn) this._open[pid("einstellungen")] = true;
      // Namen aus HA (Müll-Kalender, Sensoren …) sind fremder Text -> immer absichern
      html += this._panel(pid("einstellungen"), "⚙️", "Einstellungen", escapeHtml(sum.join(" · ") || "nichts eingestellt"), set, warn, sub);
    }

    // 5) Wann anzeigen?
    html += this._wannPanel(scope, pid("wann"), sub);
    return html;
  }

  /* ---------- "Wann anzeigen?" ---------- */

  _wannPanel(scope, id, sub) {
    const conds = this._raw(scope).conditions;
    const list = Array.isArray(conds) ? conds : [];
    const r = evalConditions(list, this._hass);
    const summary = `${escapeHtml(describeConditions(list, this._hass))}${list.length ? ` <span class="dot sm ${this._dotClass(r)}"></span>` : ""}`;
    const isAll = scope === "root" && this._list;
    const note = isAll
      ? "Diese Bedingungen gelten für <b>alle</b> Effekte. Stimmt hier etwas nicht, ist gar nichts zu sehen. Leer = immer."
      : "Leer = immer anzeigen. Stehen hier mehrere Bedingungen, müssen <b>alle</b> stimmen. Für „eins davon reicht“ nimm eine ODER-Gruppe.";
    const body = `${this._label("Bedingungen", `${scope}:wann`, note)}${this._condList(scope, [], list)}`;
    if (isAll) return this._panel(id, "🔒", "Gilt für alle Effekte", summary, body, r.missing);
    return this._panel(id, "🕒", "Wann anzeigen?", summary, body, r.missing, sub);
  }

  // Eine Liste von Bedingungen (oberste Ebene oder Inhalt einer Gruppe)
  _condList(scope, idxs, list) {
    const listKey = `${scope}~${idxs.join(".")}`;
    let html = list.map((c, i) => this._condNode(scope, idxs.concat(i), c)).join("");
    html += `<button type="button" class="addc" data-addmenu="${listKey}">＋ Bedingung</button>`;
    if (this._menu === listKey) html += this._condMenu(listKey);
    return html;
  }

  _condMenu(listKey) {
    const items = COND_BLOCKS.map(([kind, icon, name, small]) =>
      `<button type="button" class="it" data-addcond="${listKey}" data-kind="${kind}"><span class="ci">${icon}</span><span>${name}<small>${small}</small></span></button>`);
    items.splice(2, 0, `<div class="sep"></div>`);
    items.splice(9, 0, `<div class="sep"></div>`);
    items.push(`<div class="sep"></div>`);
    items.push(`<button type="button" class="it or" data-addcond="${listKey}" data-kind="or"><span class="ci">🔀</span><span>ODER-Gruppe<small>mindestens eins davon muss stimmen</small></span></button>`);
    items.push(`<button type="button" class="it and" data-addcond="${listKey}" data-kind="and"><span class="ci">🔗</span><span>UND-Gruppe<small>alles davon muss stimmen</small></span></button>`);
    return `<div class="menu">${items.join("")}</div>`;
  }

  _condType(c) {
    return c?.condition || (Array.isArray(c?.conditions) ? "and" : "state");
  }

  _condKind(c, key) {
    const type = this._condType(c);
    if (type === "and" || type === "or") return type;
    if (type === "numeric_state") return "numeric";
    if (type === "time" || type === "period") return type;
    if (type !== "state") return "other";
    const eid = condEntityId(c);
    if (!eid) return this._kind[key] || "custom";
    if (eid === "sun.sun") return asList(c.state)[0] === "above_horizon" ? "day" : "night";
    const dom = eid.split(".")[0];
    if (dom === "person") return "person";
    if (dom === "weather") return "weather";
    if (BOOL_DOMAINS.includes(dom) && this._kind[key] !== "custom") return "switch";
    return "custom";
  }

  _condNode(scope, idxs, c) {
    const key = `${scope}~${idxs.join(".")}`;
    const r = evalCondition(c, this._hass);
    const kind = this._condKind(c, key);
    const ask = this._askDel === key;
    const del = `<button type="button" class="x ${ask ? "ask" : ""}" data-cdel="${key}" title="Entfernen">${ask ? "Wirklich?" : "✕"}</button>`;

    if (kind === "and" || kind === "or") {
      const [name, small] = GROUP_TEXT[kind];
      const kids = Array.isArray(c.conditions) ? c.conditions : [];
      return `
        <div class="grp ${kind}">
          <div class="grp-head">
            <button type="button" class="badge" data-gtoggle="${key}" title="Antippen = ${kind === "or" ? "UND" : "ODER"} daraus machen">${name}</button>
            <span class="gt">${small}</span>
            <span class="dot sm ${this._dotClass(r)}"></span>${del}
          </div>
          ${kids.length ? "" : `<div class="note">Noch leer - leere Gruppen zählen als „stimmt“.</div>`}
          ${this._condList(scope, idxs, kids)}
        </div>`;
    }

    const block = COND_BLOCKS.find((b) => b[0] === kind);
    const icon = block ? block[1] : (kind === "numeric" ? "🔢" : "📋");
    const title = this._condTitle(c, kind);
    const small = r.ok ? "✓ stimmt gerade" : escapeHtml(r.reason);
    const editing = this._editing.has(key);
    return `
      <div class="cond">
        <div class="cond-row" data-cedit="${key}">
          <span class="ci">${icon}</span>
          <span class="ct">${title}<small class="${r.missing ? "err" : ""}">${small}</small></span>
          <span class="dot sm ${this._dotClass(r)}"></span>${del}
        </div>
        ${editing ? `<div class="cond-form">${this._condForm(c, kind, key)}</div>` : ""}
      </div>`;
  }

  _condTitle(c, kind) {
    const eid = condEntityId(c);
    const name = eid ? escapeHtml(entityName(this._hass, eid)) : "";
    const want = asList(c.state), not = asList(c.state_not);
    const vals = (l) => l.map((v) => escapeHtml(stateLabel(this._hass, eid, v))).join(" / ");
    switch (kind) {
      case "night": return "Nur nachts";
      case "day": return "Nur tagsüber";
      case "period": return `Zeitraum ${escapeHtml(fmtMD(c.from, true))} – ${escapeHtml(fmtMD(c.to, true))}`;
      case "time": return `Uhrzeit ${escapeHtml(describeCondition(c, this._hass))}`;
      case "person":
        if (!eid) return "Person ist zuhause";
        return not.includes("home") ? `${name} ist <b>unterwegs</b>` : `${name} ist <b>zuhause</b>`;
      case "numeric": return eid ? escapeHtml(describeCondition(c, this._hass)) : "Zahlen-Wert";
      case "other": return escapeHtml(describeCondition(c, this._hass));
      default: {
        if (!eid) return { switch: "Schalter ist an", weather: "Wetter ist …" }[kind] || "Eigene Bedingung";
        if (want.length) return `${name} <b>ist</b> ${vals(want)}`;
        if (not.length) return `${name} <b>ist nicht</b> ${vals(not)}`;
        return name;
      }
    }
  }

  // Das Bearbeiten-Feld unter einer Bedingung
  _condForm(c, kind, key) {
    const cseg = (field, options, value) => `<div class="seg">${options.map(([val, label]) =>
      `<button type="button" class="${value === val ? "on" : ""}" data-c="${key}" data-cseg="${field}" data-val="${val}">${label}</button>`).join("")}</div>`;
    const picker = (domains, placeholder) =>
      `<div class="picker-slot" data-c="${key}" data-domains="${domains.join(",")}" data-placeholder="${escapeHtml(placeholder)}"></div>`;
    const eid = condEntityId(c);
    const want = asList(c.state), not = asList(c.state_not);
    const isNot = !want.length && not.length > 0;
    const cur = (isNot ? not : want);

    if (kind === "night" || kind === "day") {
      return cseg("sun", [["below_horizon", "🌙 Nachts"], ["above_horizon", "☀️ Tagsüber"]], kind === "night" ? "below_horizon" : "above_horizon");
    }
    if (kind === "period") {
      const f = parseMD(c.from) || { m: 1, d: 1 }, t = parseMD(c.to) || { m: 12, d: 31 };
      const days = (sel) => Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}" ${sel === i + 1 ? "selected" : ""}>${i + 1}.</option>`).join("");
      const months = (sel) => MONTH_NAMES.map((n, i) => `<option value="${i + 1}" ${sel === i + 1 ? "selected" : ""}>${n}</option>`).join("");
      return `
        ${this._label("Zeitraum", `${key}:period`, "Wiederholt sich jedes Jahr. Geht auch über Silvester, z. B. 20. Dezember bis 6. Januar.")}
        <div class="row2"><span class="rl">Von</span><select class="field" data-c="${key}" data-cf="from_d">${days(f.d)}</select><select class="field" data-c="${key}" data-cf="from_m">${months(f.m)}</select></div>
        <div class="row2" style="margin-top:6px"><span class="rl">Bis</span><select class="field" data-c="${key}" data-cf="to_d">${days(t.d)}</select><select class="field" data-c="${key}" data-cf="to_m">${months(t.m)}</select></div>`;
    }
    if (kind === "time") {
      const wd = Array.isArray(c.weekdays) ? c.weekdays : [];
      const order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
      return `
        ${this._label("Uhrzeit", `${key}:time`, "Geht auch über Mitternacht, z. B. 22:00 bis 06:00.")}
        <div class="row2"><span class="rl">Von</span><input class="field" type="time" data-c="${key}" data-cf="after" value="${fmtHM(c.after)}"/>
          <span class="rl" style="text-align:center">bis</span><input class="field" type="time" data-c="${key}" data-cf="before" value="${fmtHM(c.before)}"/></div>
        ${this._label("An welchen Tagen?", `${key}:days`, "Keinen Tag gewählt = jeden Tag.")}
        <div class="chips">${order.map((d) => `<button type="button" class="chip day ${wd.includes(d) ? "on" : ""}" data-c="${key}" data-wd="${d}">${WEEKDAY_NAMES[d]}</button>`).join("")}</div>`;
    }
    if (kind === "person") {
      return picker(["person"], "Person suchen")
        + `<div style="margin-top:8px">${cseg("person", [["home", "🏠 zuhause"], ["away", "🚗 unterwegs"]], not.includes("home") ? "away" : "home")}</div>`;
    }
    if (kind === "switch") {
      return picker(BOOL_DOMAINS, "Schalter suchen")
        + `<div style="margin-top:8px">${cseg("bool", [["on", "ist an"], ["off", "ist aus"]], isNot ? (cur[0] === "on" ? "off" : "on") : (cur[0] || "on"))}</div>`;
    }
    if (kind === "weather") {
      return picker(["weather"], "Wetter suchen, z. B. weather.home")
        + `<div style="margin-top:8px">${cseg("mode", [["is", "ist"], ["not", "ist nicht"]], isNot ? "not" : "is")}</div>`
        + this._stateBox(c, key);
    }
    if (kind === "numeric") {
      return picker(["sensor", "input_number", "number"], "Sensor suchen")
        + `<div class="row2" style="margin-top:8px"><span class="rl">über</span><input class="field" type="number" step="any" data-c="${key}" data-cf="above" value="${escapeHtml(c.above ?? "")}"/>
           <span class="rl" style="text-align:center">unter</span><input class="field" type="number" step="any" data-c="${key}" data-cf="below" value="${escapeHtml(c.below ?? "")}"/></div>`;
    }
    if (kind === "custom") {
      const st = eid ? this._hass?.states?.[eid] : null;
      return picker([], "Entität suchen")
        + `<div style="margin-top:8px">${cseg("mode", [["is", "ist"], ["not", "ist nicht"]], isNot ? "not" : "is")}</div>`
        + this._stateBox(c, key)
        + (st ? `<div class="note" style="margin-top:6px">Gerade: <b>${escapeHtml(stateLabel(this._hass, eid, st.state))}</b> (${escapeHtml(st.state)})</div>` : "");
    }
    return `<div class="note">Diese Bedingung („${escapeHtml(this._condType(c))}“) wird ausgewertet, kann aber nur im YAML geändert werden.</div>`;
  }

  // Welche Zustände eine Entität haben kann (für die Knöpfe zum Antippen)
  _possibleStates(eid) {
    const dom = (eid || "").split(".")[0];
    const KNOWN = {
      media_player: ["off", "on", "playing", "paused", "idle", "standby", "buffering"],
      person: ["home", "not_home"], device_tracker: ["home", "not_home"],
      sun: ["above_horizon", "below_horizon"],
      cover: ["open", "closed", "opening", "closing"],
      lock: ["locked", "unlocked", "locking", "unlocking", "jammed"],
      climate: ["off", "heat", "cool", "heat_cool", "auto", "dry", "fan_only"],
      vacuum: ["cleaning", "docked", "returning", "idle", "paused", "error"],
      weather: WEATHER_STATE_LIST,
    };
    const list = new Set(KNOWN[dom] || (BOOL_DOMAINS.includes(dom) ? ["on", "off"] : []));
    const st = this._hass?.states?.[eid];
    (st?.attributes?.options || []).forEach((o) => list.add(String(o)));
    if (st) list.add(String(st.state));
    ["unavailable", "unknown"].forEach((x) => list.add(x));
    return [...list];
  }

  // Zustände auswählen: Original-Feld von HA (wird nachher eingesetzt),
  // sonst Knöpfe zum Antippen + Feld für eigene Werte
  _stateBox(c, key) {
    const eid = condEntityId(c);
    if (!eid) return `<div class="note" style="margin-top:8px">Erst oben ein Gerät wählen - dann kommen hier die Zustände zum Antippen.</div>`;
    const want = asList(c.state), not = asList(c.state_not);
    const cur = !want.length && not.length ? not : want;
    const all = this._possibleStates(eid);
    cur.forEach((v) => { if (!all.includes(v)) all.push(v); });
    return `
      <div class="state-slot" data-c="${key}" style="margin-top:8px">
        <div class="lbl" style="margin-top:0">Zustand${this._info(`${key}:state`)}</div>
        ${this._hint(`${key}:state`, "Mehrere gewählt = eins davon reicht.")}
        <div class="chips">${all.map((v) => `<button type="button" class="chip day ${cur.includes(v) ? "on" : ""}" data-c="${key}" data-st="${escapeHtml(v)}">${escapeHtml(stateLabel(this._hass, eid, v))}</button>`).join("")}</div>
        <input class="field" style="margin-top:8px" type="text" data-c="${key}" data-cf="addstate" placeholder="eigener Wert, z. B. 21 oder Wohnzimmer"/>
      </div>`;
  }

  // Zustände speichern - in "state" oder "state_not", je nach ist / ist nicht
  _setStates(c, list) {
    const val = list.length > 1 ? list : (list[0] ?? "");
    if (c.state_not !== undefined && c.state === undefined) c.state_not = val;
    else { c.state = val; delete c.state_not; }
  }

  _curStates(c) {
    const want = asList(c.state), not = asList(c.state_not);
    return !want.length && not.length ? not : want;
  }

  // Neue Bedingung aus einem Baustein
  _newCond(kind) {
    const pad = (n) => String(n).padStart(2, "0");
    switch (kind) {
      case "night": return { condition: "state", entity: "sun.sun", state: "below_horizon" };
      case "day": return { condition: "state", entity: "sun.sun", state: "above_horizon" };
      case "period": {
        const a = new Date(), b = new Date(Date.now() + 14 * 86400000);
        return { condition: "period", from: `${pad(a.getMonth() + 1)}-${pad(a.getDate())}`, to: `${pad(b.getMonth() + 1)}-${pad(b.getDate())}` };
      }
      case "time": return { condition: "time", after: "08:00:00", before: "20:00:00" };
      case "switch": return { condition: "state", entity: "", state: "on" };
      case "person": return { condition: "state", entity: "", state: "home" };
      case "weather": return { condition: "state", entity: "", state: "sunny" };
      case "or": return { condition: "or", conditions: [] };
      case "and": return { condition: "and", conditions: [] };
      default: return { condition: "state", entity: "", state: "on" };
    }
  }

  /* ---------- Liste der Effekte ---------- */

  _entryRow(i) {
    const raw = this._config.effects[i] || {};
    const cfg = this._cfg(`e${i}`);
    const tile = this._tile(cfg.event);
    const s = entryStatus(raw, this._config.conditions, this._hass);
    const open = this._openEntry === i;
    let small;
    if (s.off) small = "ausgeschaltet";
    else if (s.on) small = `läuft · ${escapeHtml(describeConditions(raw.conditions, this._hass))}`;
    else small = `wartet – ${s.global ? "für alle: " : ""}${escapeHtml(s.reason)}`;
    const dot = s.on ? "ok" : (s.missing && !s.off ? "err" : "");
    const n = this._config.effects.length;
    const ask = this._askDel === `fx${i}`;
    const body = open ? `
      ${this._effectPanels(`e${i}`, true)}
      <div class="fx-actions">
        <button type="button" class="btn" data-act="dup" data-i="${i}">⧉ kopieren</button>
        ${ask
          ? `<button type="button" class="btn danger solid" data-act="delyes" data-i="${i}">Ja, entfernen</button><button type="button" class="btn" data-act="delno">Nein</button>`
          : `<button type="button" class="btn danger" data-act="del" data-i="${i}">🗑️ entfernen</button>`}
      </div>` : "";
    return `
      <div class="fx ${open ? "open" : ""} ${s.off ? "off" : ""}" data-fx="${i}">
        <div class="fx-row" data-act="entry" data-i="${i}">
          ${n > 1 ? `<span class="grip" data-grip="${i}" tabindex="0" role="button" title="Zum Verschieben ziehen" aria-label="Zum Verschieben ziehen">⠿</span>` : ""}
          <span class="em">${tile[1]}</span>
          <span class="nm">${tile[3]}<small class="${dot === "err" ? "err" : ""}">${small}</small></span>
          <span class="dot ${dot}"></span>
          <label class="en" title="Effekt an/aus"><input type="checkbox" data-enable="${i}" ${raw.enabled === false ? "" : "checked"}/><span class="sw"></span></label>
          <span class="chev">▾</span>
        </div>
        ${body}
      </div>`;
  }

  _listPanels() {
    const effects = this._config.effects;
    let html = this._wannPanel("root", "alle", false);
    const running = effects.filter((e) => entryStatus(e, this._config.conditions, this._hass).on).length;
    let body = effects.length
      ? effects.map((_, i) => this._entryRow(i)).join("")
      : `<div class="empty">Noch kein Effekt drin - tipp auf „＋ Effekt hinzufügen“.</div>`;
    if (effects.length > 1) body += `<div class="griphint">⠿ ziehen = Reihenfolge ändern · am PC: ⠿ anklicken, dann Pfeiltasten ↑ ↓</div>`;
    const showAdd = this._addOpen || !effects.length;
    body += `<button type="button" class="addfx" data-act="add">${showAdd && effects.length ? "Abbrechen" : "＋ Effekt hinzufügen"}</button>`;
    if (showAdd) {
      body += `<div class="addgrid"><div class="tiles">${EFFECT_TILES.filter((t) => t[0] !== "off").map(([key, em, short]) =>
        `<button type="button" class="tile" data-addfx="${key}"><span class="em">${em}</span>${short}</button>`).join("")}</div></div>`;
    }
    html += this._panel("effekte", "✨", "Meine Effekte", `${running} von ${effects.length} laufen`, body);
    return html;
  }

  /* ---------- Aufbau ---------- */

  _render() {
    if (!this._config || !this._open) return;
    const c = this._config;
    let html;
    let playText = "Jetzt vorbeifliegen lassen";

    if (this._list) {
      html = this._listPanels();
      const ent = this._openEntry !== null ? this._config.effects[this._openEntry] : null;
      if (ent && PREVIEW_PLAY_TEXT[ent.event]) playText = PREVIEW_PLAY_TEXT[ent.event];
    } else {
      html = this._effectPanels("root", true);
      html += `
        <div class="panel"><div class="convert">
          <span class="txt"><b>🔀 Mehrere Effekte in einer Karte? ${this._info("convert")}</b></span>
          <button type="button" class="btn prim" data-act="convert">In Liste umwandeln</button>
        </div>${this._hint("convert", "Macht aus dieser Karte eine Liste. Dieser Effekt bleibt mit allen Einstellungen drin, weitere kannst du dazunehmen - jeder mit eigenem „Wann anzeigen?“.")}</div>`;
      if (PREVIEW_PLAY_TEXT[c.event]) playText = PREVIEW_PLAY_TEXT[c.event];
    }
    html += this._panel("neu", "🆕", "Was ist neu", `v${CARD_VERSION}`, newsHtml());
    html += this._panel("ueber", "💙", "Über die Karte", `v${CARD_VERSION} · Mister-M`, creditsHtml());

    // Beim Neuaufbau nicht springen: Höhe kurz festhalten und Scroll-Stelle merken
    const scroller = this._scroller();
    const keepTop = scroller ? scroller.scrollTop : null;
    if (this.isConnected && this.offsetHeight) this.style.minHeight = this.offsetHeight + "px";

    this.shadowRoot.innerHTML = TH(`
      <style>${EDITOR_CSS}</style>
      <div class="wrap">
        <div class="pv"${this._pvH ? ` style="height:${this._pvH}px"` : ""}>
          <div class="pv-stage"></div>
          <div class="pv-msg"></div>
          <span class="pv-tag">Live-Vorschau</span>
          <button class="play" type="button" data-act="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg><span>${playText}</span></button>
        </div>
        ${AOC_UPD.server ? `<div class="updbar">${AOC_UPD.text()}<button type="button" class="btn prim" data-act="aocreload">Neu laden</button></div>` : ""}
        ${html}
      </div>`);

    this._lastSig = this._hass ? this._statusSig() : null;
    this._afterRender(scroller, keepTop);
    this._wireResize();
    // Felder direkt anschließen (manche Ereignisse "blubbern" nicht hoch)
    this.shadowRoot.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("change", (e) => this._onChange(e));
      el.addEventListener("input", (e) => this._onInput(e));
    });
    this._mountPickers();
    this._wireGrips();
    this._updatePreview();
  }

  /* ---------- Nicht springen ---------- */

  // Das Fenster, in dem der Editor scrollt. Bei HA liegt es außerhalb der
  // Karte im Dialog - der Editor steckt dort in einem "Schlitz" (slot),
  // deshalb über assignedSlot weitergehen statt nur über parentElement.
  _scroller() {
    let n = this;
    for (let i = 0; i < 60 && n; i++) {
      n = n.assignedSlot || n.parentElement || n.getRootNode?.().host || null;
      if (!n || n === document.body || n === document.documentElement) break;
      const st = getComputedStyle(n);
      if (/(auto|scroll)/.test(st.overflowY) && n.scrollHeight > n.clientHeight) return n;
    }
    return document.scrollingElement || null;
  }

  // Das angetippte Teil merken, damit es danach an derselben Stelle steht.
  // Gezählt wird innerhalb des eigenen Effekts - klappt woanders etwas zu,
  // verschiebt das die Zählung nicht.
  _rememberAnchor(target) {
    const SEL = ".sw-row, .chip, .seg, .tile, .cond-row, .grp-head, .addc, .btn, .fx-row, .panel[data-panel]";
    const a = target.closest?.(SEL) || target.closest?.("[data-fx]");
    if (!a) { this._anchor = null; return; }
    const fx = a.closest("[data-fx]");
    const scope = fx || this.shadowRoot;
    this._anchor = {
      idx: a.matches(SEL) ? [...scope.querySelectorAll(SEL)].indexOf(a) : -1,
      fx: fx ? fx.dataset.fx : null,
      fxSel: fx ? `[data-fx="${fx.dataset.fx}"] .fx-row` : null,
      top: a.getBoundingClientRect().top,
      fxTop: fx ? fx.querySelector(".fx-row").getBoundingClientRect().top : null,
      t: Date.now(),
    };
  }

  _findAnchor(a) {
    if (a.idx < 0) return null;
    const SEL = ".sw-row, .chip, .seg, .tile, .cond-row, .grp-head, .addc, .btn, .fx-row, .panel[data-panel]";
    const scope = a.fx !== null && a.fx !== undefined ? this.shadowRoot.querySelector(`[data-fx="${a.fx}"]`) : this.shadowRoot;
    return scope ? [...scope.querySelectorAll(SEL)][a.idx] || null : null;
  }

  _fixScroll(scroller, a) {
    if (!scroller || !a) return;
    // Erst das angetippte Teil, sonst die Effekt-Zeile drumherum
    let el = this._findAnchor(a), top = a.top;
    if (a.fxSel && (!el || !el.isConnected)) { el = this.shadowRoot.querySelector(a.fxSel); top = a.fxTop; }
    if (!el) return;
    const diff = el.getBoundingClientRect().top - top;
    if (Math.abs(diff) > 1) scroller.scrollTop += diff;
  }

  _afterRender(scroller, keepTop) {
    const a = this._anchor && Date.now() - this._anchor.t < 1500 ? this._anchor : null;
    this._anchor = null;
    if (scroller && keepTop !== null) {
      scroller.scrollTop = keepTop;
      this._fixScroll(scroller, a);
    }
    // HA baut nach einer Änderung manchmal selbst noch etwas um und springt
    // dabei - deshalb kurz danach noch einmal geraderücken
    const later = () => {
      if (scroller && a) this._fixScroll(scroller, a);
    };
    const release = () => { this.style.minHeight = ""; };
    if (window.requestAnimationFrame) {
      Promise.resolve().then(later);
      requestAnimationFrame(() => { later(); requestAnimationFrame(() => { later(); release(); }); });
    } else release();
  }

  /* ---------- Bedienung (alles über einen gemeinsamen Klick-Empfänger) ---------- */

  _onClick(e) {
    const t = e.target;
    this._rememberAnchor(t);
    const root = this.shadowRoot;
    const el = (sel) => t.closest?.(sel);
    let b;

    if ((b = el("[data-toggle]"))) {
      const id = b.dataset.toggle;
      this._open[id] = !this._open[id];
      b.closest(".panel").classList.toggle("open", this._open[id]);
      return;
    }
    if ((b = el("[data-hint]"))) {
      e.preventDefault(); // ⓘ in einer Schalter-Zeile: nur Erklärung, nicht umschalten
      const id = b.dataset.hint;
      const on = !this._hintsOpen.has(id);
      if (on) this._hintsOpen.add(id); else this._hintsOpen.delete(id);
      b.classList.toggle("on", on);
      root.querySelector(`[data-hint-text="${CSS.escape(id)}"]`)?.classList.toggle("on", on);
      return;
    }
    if ((b = el("[data-event]"))) {
      const scope = b.dataset.scope || "root";
      const pid = scope === "root" ? "effekt" : `${scope}:effekt`;
      this._open[pid] = false; // nach der Auswahl zuklappen
      if (b.dataset.event !== this._cfg(scope).event) this._set(scope, { event: b.dataset.event }, true);
      else this._render();
      return;
    }
    if ((b = el("[data-seg]"))) {
      const scope = b.dataset.scope || "root";
      const key = b.dataset.seg, val = b.dataset.val;
      this._set(scope, { [key]: val }, true);
      return;
    }
    if ((b = el("[data-person]"))) {
      const scope = b.dataset.scope || "root";
      const current = (this._cfg(scope).person_entities || "").split(",").map((s) => s.trim()).filter(Boolean);
      const eid = b.dataset.person;
      const idx = current.indexOf(eid);
      if (idx === -1) current.push(eid); else current.splice(idx, 1);
      this._set(scope, { person_entities: current.join(", ") }, true);
      return;
    }

    // --- Bedingungen ---
    if ((b = el("[data-cdel]"))) {
      e.stopPropagation();
      const key = b.dataset.cdel;
      const { scope, idxs } = this._decode(key);
      const node = this._nodeAt(JSON.parse(JSON.stringify(this._raw(scope).conditions || [])), idxs);
      const isGroupWithKids = Array.isArray(node?.conditions) && node.conditions.length > 0;
      if (isGroupWithKids && this._askDel !== key) {
        this._askDel = key;
        this._render();
        return;
      }
      this._forgetPaths();
      this._editConds(scope, (list) => this._listAt(list, idxs.slice(0, -1)).splice(idxs[idxs.length - 1], 1));
      return;
    }
    if ((b = el("[data-gtoggle]"))) {
      this._editLeaf(b.dataset.gtoggle, (g) => { g.condition = this._condType(g) === "or" ? "and" : "or"; });
      return;
    }
    if ((b = el("[data-addmenu]"))) {
      const k = b.dataset.addmenu;
      this._menu = this._menu === k ? null : k;
      this._render();
      return;
    }
    if ((b = el("[data-addcond]"))) {
      const listKey = b.dataset.addcond, kind = b.dataset.kind;
      const { scope, idxs } = this._decode(listKey);
      const raw = this._raw(scope).conditions;
      const len = this._listAt(JSON.parse(JSON.stringify(Array.isArray(raw) ? raw : [])), idxs).length;
      const newKey = `${scope}~${idxs.concat(len).join(".")}`;
      this._menu = null;
      this._askDel = null;
      if (!["night", "day", "or", "and"].includes(kind)) this._editing.add(newKey);
      if (["switch", "custom", "person", "weather"].includes(kind)) this._kind[newKey] = kind;
      this._editConds(scope, (list) => this._listAt(list, idxs).push(this._newCond(kind)));
      return;
    }
    if ((b = el("[data-cseg]"))) {
      const f = b.dataset.cseg, val = b.dataset.val, key = b.dataset.c;
      this._editLeaf(key, (c) => {
        if (f === "sun") { c.state = val; delete c.state_not; }
        if (f === "person") {
          if (val === "home") { c.state = "home"; delete c.state_not; }
          else { c.state_not = "home"; delete c.state; }
        }
        if (f === "bool") { c.state = val; delete c.state_not; }
        if (f === "mode") {
          const cur = c.state !== undefined && asList(c.state).length ? c.state : c.state_not;
          delete c.state; delete c.state_not;
          if (val === "not") c.state_not = cur ?? ""; else c.state = cur ?? "";
        }
      });
      return;
    }
    if ((b = el("[data-st]"))) {
      const v = b.dataset.st;
      this._editLeaf(b.dataset.c, (c) => {
        const cur = this._curStates(c);
        const i = cur.indexOf(v);
        if (i === -1) cur.push(v); else cur.splice(i, 1);
        this._setStates(c, cur);
      });
      return;
    }
    if ((b = el("[data-wd]"))) {
      const d = b.dataset.wd;
      this._editLeaf(b.dataset.c, (c) => {
        const order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
        const set = new Set(Array.isArray(c.weekdays) ? c.weekdays : []);
        if (set.has(d)) set.delete(d); else set.add(d);
        if (set.size) c.weekdays = order.filter((x) => set.has(x)); else delete c.weekdays;
      });
      return;
    }
    if ((b = el("[data-cedit]"))) {
      if (el(".x")) return;
      const k = b.dataset.cedit;
      if (this._editing.has(k)) this._editing.delete(k); else this._editing.add(k);
      this._render();
      return;
    }

    // --- Liste der Effekte ---
    if ((b = el("[data-addfx]"))) {
      const effects = this._config.effects.concat([{ event: b.dataset.addfx }]);
      this._addOpen = false;
      this._openEntry = effects.length - 1;
      this._forgetPaths();
      this._commit({ ...this._config, effects }, true);
      return;
    }
    if (el(".en")) return; // Schalter im Effekt - erledigt "change"
    if (el(".grip")) return; // ⠿ Anfasser - erledigt das Ziehen/die Pfeiltasten
    if ((b = el("[data-act]"))) {
      const act = b.dataset.act, i = +b.dataset.i;
      if (act === "play") { this._playPreview(); return; }
      if (act === "aocreload") { AOC_UPD.reload(); return; }
      if (act === "entry") {
        this._openEntry = this._openEntry === i ? null : i;
        this._forgetPaths();
        this._render();
        return;
      }
      if (act === "add") { this._addOpen = !this._addOpen; this._render(); return; }
      if (act === "convert") { this._convertToList(); return; }
      const effects = this._config.effects.slice();
      if (act === "dup") {
        effects.splice(i + 1, 0, JSON.parse(JSON.stringify(effects[i])));
        this._shiftOpenKeys(i + 1, +1);
        this._openEntry = i + 1;
      } else if (act === "del") {
        this._askDel = `fx${i}`;
        this._render();
        return;
      } else if (act === "delno") {
        this._askDel = null;
        this._render();
        return;
      } else if (act === "delyes") {
        effects.splice(i, 1);
        this._shiftOpenKeys(i, -1);
        this._openEntry = null;
      } else {
        return;
      }
      this._forgetPaths();
      this._commit({ ...this._config, effects }, true);
    }
  }

  // Auf-/Zugeklappt-Zustand wandert beim Verschieben mit (Effekt von
  // Stelle "from" nach "to", alle dazwischen rücken eins weiter)
  _moveOpenKeys(from, to) {
    const map = (k) => (k === from ? to
      : from < to && k > from && k <= to ? k - 1
      : from > to && k >= to && k < from ? k + 1 : k);
    const moved = {};
    for (const k of Object.keys(this._open)) {
      const m = k.match(/^e(\d+):(.*)$/);
      if (!m) continue;
      moved[`e${map(+m[1])}:${m[2]}`] = this._open[k];
      delete this._open[k];
    }
    Object.assign(this._open, moved);
    if (this._openEntry !== null && this._openEntry !== undefined) this._openEntry = map(this._openEntry);
  }

  // Effekt von Stelle "from" nach "to" schieben und speichern
  _moveEffect(from, to, focusGrip) {
    const effects = this._config.effects.slice();
    if (from === to || to < 0 || to >= effects.length) return;
    const [it] = effects.splice(from, 1);
    effects.splice(to, 0, it);
    this._moveOpenKeys(from, to);
    this._askDel = null;
    this._anchor = null;
    this._forgetPaths();
    this._commit({ ...this._config, effects }, true);
    if (focusGrip) {
      const g = this.shadowRoot.querySelector(`[data-grip="${to}"]`);
      if (g) { g.classList.add("kbd"); g.focus({ preventScroll: false }); }
    }
  }

  // ⠿ Anfasser: Ziehen mit Finger/Maus (Pointer Events) und Pfeiltasten.
  // Während des Ziehens wird NICHT neu gezeichnet - nur verschoben
  // (transform). Erst beim Loslassen wird einmal gespeichert.
  _wireGrips() {
    this.shadowRoot.querySelectorAll("[data-grip]").forEach((g) => {
      g.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        e.stopPropagation();
        const i = +g.dataset.grip;
        this._moveEffect(i, e.key === "ArrowUp" ? i - 1 : i + 1, true);
      });
      g.addEventListener("blur", () => g.classList.remove("kbd"));
      g.addEventListener("pointerdown", (e) => this._dragStart(e, g));
    });
  }

  _dragStart(e, g) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault(); // kein Markieren, kein Scrollen
    g.focus({ preventScroll: true });
    const from = +g.dataset.grip;
    const items = [...this.shadowRoot.querySelectorAll(".fx[data-fx]")];
    const me = items[from];
    if (!me) return;
    try { g.setPointerCapture(e.pointerId); } catch (_) { /* egal */ }
    const scroller = this._scroller();
    const scrollTop0 = scroller ? scroller.scrollTop : 0;
    const rects = items.map((n) => n.getBoundingClientRect());
    const startY = e.clientY;
    const gap = items.length > 1 ? Math.max(0, rects[1].top - rects[0].bottom) : 0;
    const step = rects[from].height + gap;
    let y = startY, to = from, moved = false, raf = 0, ended = false;

    const place = () => {
      const scrolled = scroller ? scroller.scrollTop - scrollTop0 : 0;
      const dy = y - startY + scrolled;
      me.style.transform = `translateY(${dy}px)`;
      // Wohin gehört die Mitte des gezogenen Effekts?
      const mid = rects[from].top + rects[from].height / 2 + dy;
      // Neuer Platz = so viele andere Effekte, wie mit ihrer Mitte darüber liegen
      to = 0;
      for (let k = 0; k < rects.length; k++) if (k !== from && mid > rects[k].top + rects[k].height / 2) to++;
      items.forEach((n, k) => {
        if (k === from) return;
        let off = 0;
        if (from < to && k > from && k <= to) off = -step;
        if (from > to && k >= to && k < from) off = step;
        n.style.transform = off ? `translateY(${off}px)` : "";
      });
    };
    // Am Rand der Ansicht langsam weiterscrollen
    const tick = () => {
      raf = 0;
      if (ended || !scroller) return;
      const box = scroller === document.scrollingElement
        ? { top: 0, bottom: window.innerHeight } : scroller.getBoundingClientRect();
      const edge = 48;
      let v = 0;
      if (y < box.top + edge) v = -Math.ceil((box.top + edge - y) / 4);
      else if (y > box.bottom - edge) v = Math.ceil((y - (box.bottom - edge)) / 4);
      if (v) {
        const before = scroller.scrollTop;
        scroller.scrollTop = before + Math.max(-14, Math.min(14, v));
        if (scroller.scrollTop !== before) place();
        raf = requestAnimationFrame(tick);
      }
    };
    const move = (ev) => {
      y = ev.clientY;
      if (!moved) {
        if (Math.abs(y - startY) < 4) return;
        moved = true;
        me.classList.add("dragging");
        items.forEach((n, k) => { if (k !== from) n.classList.add("shift"); });
      }
      ev.preventDefault();
      place();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const end = () => {
      if (ended) return;
      ended = true;
      if (raf) cancelAnimationFrame(raf);
      g.removeEventListener("pointermove", move);
      g.removeEventListener("pointerup", end);
      g.removeEventListener("pointercancel", end);
      items.forEach((n) => { n.style.transform = ""; n.classList.remove("shift", "dragging"); });
      if (moved && to !== from) this._moveEffect(from, to, false);
    };
    g.addEventListener("pointermove", move);
    g.addEventListener("pointerup", end);
    g.addEventListener("pointercancel", end);
  }

  // Einfügen (delta +1) oder Löschen (delta -1) an Stelle "from"
  _shiftOpenKeys(from, delta) {
    const moved = {};
    for (const k of Object.keys(this._open)) {
      const m = k.match(/^e(\d+):(.*)$/);
      if (!m || +m[1] < from) continue;
      const n = +m[1];
      if (!(delta < 0 && n === from)) moved[`e${n + delta}:${m[2]}`] = this._open[k];
      delete this._open[k];
    }
    Object.assign(this._open, moved);
  }

  _onChange(e) {
    const t = e.target;
    if (t.dataset.enable !== undefined) {
      const i = +t.dataset.enable;
      this._set(`e${i}`, { enabled: t.checked ? undefined : false }, true);
      return;
    }
    if (t.dataset.part) {
      this._set(t.dataset.scope || "root", { [t.dataset.part]: t.checked }, true);
      return;
    }
    if (t.dataset.text) {
      const key = t.dataset.text;
      this._set(t.dataset.scope || "root", { [key]: key === "birthday_text" ? t.value : t.value.trim() }, false);
      return;
    }
    if (t.dataset.num) {
      this._setNum(t, true);
      return;
    }
    if (t.dataset.cf) {
      const f = t.dataset.cf, v = t.value;
      this._editLeaf(t.dataset.c, (c) => {
        const pad = (n) => String(n).padStart(2, "0");
        if (f === "after" || f === "before") {
          if (v) c[f] = `${v}:00`; else delete c[f];
        } else if (f === "above" || f === "below") {
          if (v === "") delete c[f]; else c[f] = Number(v);
        } else if (/^(from|to)_(d|m)$/.test(f)) {
          const [which, part] = f.split("_");
          const p = parseMD(c[which]) || (which === "from" ? { m: 1, d: 1 } : { m: 12, d: 31 });
          p[part] = +v;
          const max = new Date(2024, p.m, 0).getDate(); // Schaltjahr -> 29.2. möglich
          if (p.d > max) p.d = max;
          c[which] = `${pad(p.m)}-${pad(p.d)}`;
        } else if (f === "addstate") {
          const cur = this._curStates(c);
          v.split(",").map((x) => x.trim()).filter(Boolean).forEach((x) => { if (!cur.includes(x)) cur.push(x); });
          this._setStates(c, cur);
        } else if (f === "value") {
          const vals = v.split(",").map((s) => s.trim()).filter(Boolean);
          const val = vals.length > 1 ? vals : (vals[0] ?? "");
          if (c.state_not !== undefined && c.state === undefined) c.state_not = val; else { c.state = val; delete c.state_not; }
        }
      });
    }
  }

  _onInput(e) {
    const t = e.target;
    // Wimpel-Text sofort in der Vorschau zeigen
    if (t.dataset.text === "birthday_text") this._set(t.dataset.scope || "root", { birthday_text: t.value }, false);
    else if (t.dataset.num) this._setNum(t);
  }

  _setNum(t, final = false) {
    // Zahlenfeld (z. B. Höhe des Schriftzugs). Leer = Standard.
    // Beim Tippen nur gültige Zahlen übernehmen, beim Verlassen des
    // Feldes auf 0 bis Maximum begrenzen und die Zahl im Feld korrigieren.
    const scope = t.dataset.scope || "root";
    const key = t.dataset.num;
    if (t.value === "") {
      if (final) this._set(scope, { [key]: undefined }, false);
      return;
    }
    let v = Math.round(Number(t.value));
    if (!Number.isFinite(v)) return;
    const max = Number(t.max) || BIRTHDAY_TEXT_TOP_MAX;
    v = Math.min(max, Math.max(0, v));
    if (final && String(v) !== t.value) t.value = v;
    this._set(scope, { [key]: v }, false);
  }


  // Einzel-Karte -> Liste mit genau diesem einen Effekt
  _convertToList() {
    const c = this._config;
    const entry = {};
    for (const k of Object.keys(EFFECT_DEFAULTS)) {
      if (c[k] === undefined) continue;
      if (k !== "event" && JSON.stringify(c[k]) === JSON.stringify(EFFECT_DEFAULTS[k])) continue;
      entry[k] = c[k];
    }
    if (!entry.event) entry.event = c.event || "night_sky";
    if (Array.isArray(c.conditions) && c.conditions.length) entry.conditions = c.conditions;
    const root = {};
    for (const [k, v] of Object.entries(c)) {
      if (k in EFFECT_DEFAULTS || k === "conditions" || k === "count" || k === "opacity") continue;
      root[k] = v;
    }
    root.effects = entry.event === "off" ? [] : [entry];
    this._openEntry = root.effects.length ? 0 : null;
    this._open.effekte = true;
    this._forgetPaths();
    this._commit(root, true);
  }

  _wireResize() {
    // Vorschau an die Breite anpassen (auch wenn sich das Fenster ändert)
    const pv = this.shadowRoot.querySelector(".pv");
    if (this._resizeObs) this._resizeObs.disconnect();
    if (window.ResizeObserver && pv) {
      this._resizeObs = new ResizeObserver(() => this._fitPreview());
      this._resizeObs.observe(pv);
    }
  }

  _mountPickers() {
    // Zustände: Original-Auswahl von Home Assistant (wie bei der Sichtbarkeit)
    if (customElements.get("ha-selector") && this._hass) {
      this.shadowRoot.querySelectorAll(".state-slot").forEach((slot) => {
        const key = slot.dataset.c;
        const { scope, idxs } = this._decode(key);
        const raw = this._raw(scope).conditions;
        const node = this._nodeAt(JSON.parse(JSON.stringify(Array.isArray(raw) ? raw : [])), idxs);
        const eid = condEntityId(node);
        const el = document.createElement("ha-selector");
        el.hass = this._hass;
        el.selector = { state: { entity_id: eid, multiple: true } };
        el.value = this._curStates(node);
        el.label = T("Zustand");
        el.required = false;
        el.style.display = "block";
        el.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          const v = e.detail?.value;
          const list = (Array.isArray(v) ? v : (v ? [v] : [])).map(String);
          this._editLeaf(key, (c) => this._setStates(c, list));
        });
        slot.innerHTML = "";
        slot.appendChild(el);
      });
    }
    this.shadowRoot.querySelectorAll(".picker-slot").forEach((slot) => {
      const domains = slot.dataset.domains ? slot.dataset.domains.split(",").filter(Boolean) : [];
      let value, onValue, listId;
      if (slot.dataset.c) {
        // Entität in einer Bedingung
        const key = slot.dataset.c;
        const { scope, idxs } = this._decode(key);
        const raw = this._raw(scope).conditions;
        const node = this._nodeAt(JSON.parse(JSON.stringify(Array.isArray(raw) ? raw : [])), idxs);
        value = condEntityId(node);
        listId = "aoc-c-" + key.replace(/[^a-z0-9]/gi, "_");
        onValue = (v) => {
          const eid = (v || "").trim();
          if (eid === value) return;
          this._editLeaf(key, (c) => {
            c.entity = eid;
            delete c.entity_id;
            const dom = eid.split(".")[0];
            // Zur neuen Entität passenden Zustand vorschlagen
            if (this._condType(c) === "state" && this._kind[key] !== "custom") {
              if (dom === "person" && !asList(c.state).length && !asList(c.state_not).length) c.state = "home";
              if (BOOL_DOMAINS.includes(dom) && !["on", "off"].includes(asList(c.state)[0] || asList(c.state_not)[0])) { c.state = "on"; delete c.state_not; }
            }
          });
        };
      } else {
        const scope = slot.dataset.scope || "root";
        const key = slot.dataset.key;
        value = this._cfg(scope)[key] || "";
        listId = "aoc-list-" + scope + "-" + key;
        onValue = (v) => this._set(scope, { [key]: (v || "").trim() }, true);
      }

      // 1. Wahl: Original-Suchfeld von Home Assistant (mit Symbol + Name)
      if (customElements.get("ha-selector") && this._hass) {
        const el = document.createElement("ha-selector");
        el.hass = this._hass;
        el.selector = { entity: domains.length ? { domain: domains } : {} };
        el.value = value;
        el.required = false;
        el.style.display = "block";
        el.addEventListener("value-changed", (e) => { e.stopPropagation(); onValue(e.detail?.value); });
        slot.appendChild(el);
        return;
      }
      if (customElements.get("ha-entity-picker") && this._hass) {
        const el = document.createElement("ha-entity-picker");
        el.hass = this._hass;
        if (domains.length) el.includeDomains = domains;
        el.value = value;
        el.allowCustomEntity = true;
        el.style.display = "block";
        el.addEventListener("value-changed", (e) => { e.stopPropagation(); onValue(e.detail?.value); });
        slot.appendChild(el);
        return;
      }

      // Sicherung: Textfeld mit Vorschlägen zum Tippen (Browser-Suche)
      const matches = this._hass?.states
        ? Object.keys(this._hass.states).filter((eid) => !domains.length || domains.some((d) => eid.startsWith(d + "."))).sort()
        : [];
      slot.innerHTML = `
        <input class="field" type="search" list="${listId}" value="${escapeHtml(value)}" placeholder="${slot.dataset.placeholder}" autocomplete="off"/>
        <datalist id="${listId}">
          ${matches.map((eid) => `<option value="${escapeHtml(eid)}">${escapeHtml(this._friendly(eid))}</option>`).join("")}
        </datalist>`;
      const input = slot.querySelector("input");
      // eigener Weg, damit der gemeinsame "change"-Empfänger es nicht anfasst
      input.addEventListener("change", (e) => { e.stopPropagation(); onValue(e.target.value); });
      input.addEventListener("search", (e) => onValue(e.target.value));
    });
  }

  /* ---------- Vorschau ---------- */

  // Die Bühne ist so groß wie das echte Fenster und wird passend verkleinert,
  // damit nichts abgeschnitten wird (z. B. Zug und Kürbisse ganz unten).
  _fitPreview() {
    const pv = this.shadowRoot.querySelector(".pv");
    const stage = this.shadowRoot.querySelector(".pv-stage");
    if (!pv || !stage) return;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    const w = pv.clientWidth;
    if (!w) return;
    // Erst nach der Breite verkleinern. Würde die Vorschau dadurch zu hoch
    // (z. B. Handy im Hochformat), stattdessen nach der Höhe verkleinern und
    // mittig setzen - so ist immer das GANZE Bild zu sehen, nichts abgeschnitten.
    const MAX_H = 300;
    let s = w / vw;
    if (vh * s > MAX_H) s = MAX_H / vh;
    const left = Math.max(0, (w - vw * s) / 2);
    stage.style.width = vw + "px";
    stage.style.height = vh + "px";
    stage.style.left = left + "px";
    stage.style.transform = `scale(${s})`;
    pv.style.height = Math.round(vh * s) + "px";
    this._pvH = Math.round(vh * s);
  }

  // Ein Effekt-Eintrag -> CSS + HTML für die Vorschau
  _previewParts(cfg) {
    const out = [];
    for (const ev of eventsForConfig(cfg, this._hass)) {
      const renderer = RENDERERS[ev];
      if (!renderer) continue;
      // Die Vorschau hat immer einen dunklen Hintergrund. Bei "automatischer"
      // Farbe würde der Effekt sonst die Farbe des (evtl. hellen) Editor-
      // Fensters übernehmen und wäre unsichtbar - deshalb hier immer hell.
      const caps = EVENT_CAPABILITIES[cfg.event] || {};
      const c = (caps.color || cfg.event === "holidays") ? { ...cfg, color: PREVIEW_LIGHT_COLOR } : cfg;
      out.push(renderer(c, this._hass, this));
    }
    return out;
  }

  // Feiertage, aber heute ist keiner: dann zeigt die Vorschau den nächsten,
  // damit man trotzdem sieht, wie er aussieht
  _previewNextHoliday(cfg) {
    if (cfg?.event !== "holidays") return null;
    const next = nextHoliday(cfg);
    if (!next) return null;
    const [, event, em, name] = next.row;
    const c = { ...cfg, color: "#ffffff", _now: next.date };
    const when = `${next.date.getDate()}.${next.date.getMonth() + 1}.`;
    return { parts: [RENDERERS[event](c, this._hass, this)], label: `${em} ${name} (ab ${when})` };
  }

  // Warum zeigt die Vorschau beim Wetter nichts?
  _weatherEmpty(cfg) {
    if (!cfg.weather_entity) return "Bitte unter ⚙️ Einstellungen einen Wetter-Sensor wählen.";
    if (entityTrouble(this._hass, cfg.weather_entity, "weather_entity")) return "ⓘ Der Wetter-Sensor ist gerade nicht verfügbar - siehe ⚙️ Einstellungen.";
    return "Gerade kein Wetter-Effekt (z. B. bewölkt am Tag).";
  }

  _updatePreview() {
    const stage = this.shadowRoot.querySelector(".pv-stage");
    const msg = this.shadowRoot.querySelector(".pv-msg");
    const play = this.shadowRoot.querySelector(".play");
    const tag = this.shadowRoot.querySelector(".pv-tag");
    if (!stage || !msg) return;
    this._fitPreview();
    play.classList.remove("show");
    let parts = [];
    let empty = "";

    if (this._list) {
      const effects = this._config.effects;
      const i = this._openEntry;
      if (i !== null && effects[i]) {
        // Aufgeklappter Effekt: immer zeigen, auch wenn er gerade wartet
        const cfg = this._cfg(`e${i}`);
        parts = this._previewParts(cfg);
        tag.textContent = T(`Live-Vorschau · ${this._tile(cfg.event)[3]}`);
        const nx = !parts.length && this._previewNextHoliday(cfg);
        if (nx) { parts = nx.parts; tag.textContent = T(`Heute kein Feiertag · Vorschau: ${nx.label}`); }
        if (!parts.length) empty = cfg.event === "weather_auto"
          ? this._weatherEmpty(cfg)
          : (cfg.event === "seasons" && !cfg.season_entity) ? "Bitte unter ⚙️ Einstellungen den Jahreszeiten-Sensor wählen."
          : "Keine Vorschau.";
      } else {
        const active = effects.map((_, k) => k).filter((k) => entryStatus(effects[k], this._config.conditions, this._hass).on);
        active.forEach((k) => { parts = parts.concat(this._previewParts(this._cfg(`e${k}`))); });
        tag.textContent = T(`Live-Vorschau · ${active.length} von ${effects.length} laufen gerade`);
        if (!effects.length) empty = "Noch kein Effekt in der Liste.";
        else if (!parts.length) empty = "Gerade läuft nichts. Tipp einen Effekt an, um ihn trotzdem zu sehen.";
      }
    } else {
      const c = this._config;
      tag.textContent = T("Live-Vorschau");
      if (!c || c.event === "off") empty = "Kein Effekt ausgewählt.";
      else {
        parts = this._previewParts(c);
        const nx = !parts.length && this._previewNextHoliday(c);
        if (nx) { parts = nx.parts; tag.textContent = T(`Heute kein Feiertag · Vorschau: ${nx.label}`); }
        if (!parts.length && c.event === "weather_auto") {
          empty = this._weatherEmpty(c);
        } else if (!parts.length && RETIRED_EVENTS[c.event]) {
          empty = "Diesen Effekt gibt es nicht mehr allein - siehe oben.";
        } else if (!parts.length && c.event === "seasons" && !c.season_entity) {
          empty = "Bitte unter ⚙️ Einstellungen den Jahreszeiten-Sensor wählen.";
        } else if (!parts.length && (c.event === "seasons" || c.event === "holidays")) {
          empty = "Gerade ist nichts eingeschaltet.";
        }
      }
    }

    msg.textContent = T(empty);
    stage.innerHTML = parts.length
      ? `<style>${parts.map((p) => p.css).join("\n")}</style>${parts.map((p) => `<div>${p.html}</div>`).join("")}`
      : "";
    // Start-Knopf nur, wenn es Figuren gibt, die selten vorbeikommen
    play.classList.toggle("show", this._periodicAnims().length > 0);
  }

  // Alle "seltenen" Animationen der Vorschau (Zyklus ab 25 Sekunden)
  _periodicAnims() {
    const stage = this.shadowRoot.querySelector(".pv-stage");
    if (!stage || !stage.getAnimations) return [];
    return stage.getAnimations({ subtree: true }).filter((a) => {
      const d = a.effect?.getTiming?.().duration;
      return typeof d === "number" && d >= 25000;
    });
  }

  // ▶ Spult alle seltenen Figuren an den Anfang ihres Durchlaufs - sie
  // kommen dann sofort ins Bild statt erst in ein paar Minuten.
  _playPreview() {
    const anims = this._periodicAnims();
    // 🚄 Fahren Dampflok UND Schnellzug im Wechsel, schickt jeder Klick
    // abwechselnd nur EINEN los (erst die Dampflok) - der andere wartet
    // eine halbe Runde, damit sie nicht übereinander fahren.
    const STEAM = ["train-drive", "train-hoot-pop", "xing-arm-l", "xing-arm-r", "xing-red", "xing-green"];
    const both = anims.some((a) => a.animationName === "ice-drive") && anims.some((a) => a.animationName === "train-drive");
    if (both) this._pvTrainTurn = (this._pvTrainTurn || 0) + 1;
    const iceTurn = both && this._pvTrainTurn % 2 === 0;
    for (const a of anims) {
      const t = a.effect.getTiming();
      let ct = (((t.delay || 0) % t.duration) + t.duration) % t.duration;
      if (both && (a.animationName === "ice-drive" ? !iceTurn : (STEAM.includes(a.animationName) && iceTurn))) ct += t.duration / 2;
      a.currentTime = ct;
      a.play();
    }
  }
}

/* ============================== REGISTRIERUNG ============================== */

// 🌙 Zeigt in der Browser-Konsole, welche Version wirklich geladen ist
console.info(
  `%c 🌙 AMBIENT OVERLAY CARD %c v${CARD_VERSION} `,
  "color:#fde68a; background:#1e3a8a; font-weight:700;",
  "color:#1e3a8a; background:#fde68a; font-weight:700;"
);

if (!customElements.get("ambient-overlay-card")) {
  customElements.define("ambient-overlay-card", AmbientOverlayCard);
}
if (!customElements.get("ambient-overlay-card-editor")) {
  customElements.define("ambient-overlay-card-editor", AmbientOverlayCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "ambient-overlay-card",
  name: "Ambient Overlay Card",
  description: "Stimmungsvolle Overlay-Effekte fürs Dashboard: Wetter, Himmel, Tiere, Deko und Anlässe - mit universellem Theme-Support.",
  preview: false,
});
