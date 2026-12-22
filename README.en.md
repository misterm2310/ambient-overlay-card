<img src="docs/icon.png" width="96" align="right" alt="Icon">

# 🌙 Ambient Overlay Card for Home Assistant

🇩🇪 **Deutsch?** → [README auf Deutsch](README.md)

**Atmosphere for your dashboard.** The card lays small animations over the whole dashboard: real weather, moon and stars, a steam train with your family as wagons, a Labrador, an owl, birthday balloons and much more. Everything runs on CSS, is easy on the battery and pauses when the dashboard is in the background.

One click opens it right in your Home Assistant: [![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=misterm2310&repository=ambient-overlay-card&category=plugin)

> ✅ **Official in HACS** (since 27 Nov 2026): just search HACS for **Ambient Overlay Card**, no custom repository needed any more. 🎉

> ℹ️ The editor speaks **English** as soon as your Home Assistant is set to any language other than German (a German Home Assistant gets the German editor). This page uses the English labels.

![Preview – night with owl, moon, stars and steam train; day with birdhouse, sun, bees and Labrador](docs/screenshot.png)

<details><summary>🎂 See the birthday mode</summary>

![Birthday mode with bunting, fairy lights, balloons and confetti](docs/screenshot-geburtstag.png)

</details>

<details><summary>🧺 See the “all in one card” editor</summary>

<img src="docs/screenshot-liste.png" width="420" alt="Editor with the effect list, green and grey dots and “When to show?”">
<img src="docs/screenshot-gruppen.png" width="420" alt="“When to show?” with an OR group">

</details>

---

## ✨ What can it do?

- 🌦️ **Real weather** from your `weather.*` entity: rain, snow, lightning, fog, sun – plus a 🌙 moon with the real moon phase, real rain intensity, slanted rain in the wind, a rain heads-up and ⚡ Blitzortung.
- 🚂 **Steam train** with your family on flat wagons (only who is home), guests and a tail car – taking turns with a 🚄 silver high-speed train.
- 🐕 **Animals:** Labrador, 🦉 owl & birdhouse, 🕷️ spider.
- 🍂 **Seasons** by themselves: blossoms, bees, leaves, tiny icicles.
- 🎉 **Holidays** by themselves: Halloween, St. Martin, Advent wreath, St. Nicholas, Santa, New Year’s Eve, Valentine’s Day, Easter – plus 🎂 birthday and 🌠 night sky.
- 🧺 **All in one card** with “🕒 When to show?” to tap instead of YAML.
- 🔋 **Battery-friendly** via CSS, pauses in the background, light & dark by itself.

**9 effects to choose from** plus the weather automation with 10 more (rain, snow, hail, lightning, fog, storm, clouds, stars, sun, moon). Either everything in **one card** as a list – or one card per effect as before, e.g. weather automation **and** steam train **and** owl on the same view.

<details><summary>📋 All features in detail</summary>

| Feature | How it works |
|---|---|
| 🌦️ **Weather automation** | The card watches your `weather.*` entity and shows the matching effect by itself: rain, snow, hail, lightning, fog, storm, clouds, stars or sun. With “snowy-rainy” you get snow **and** rain at once, with “lightning-rainy” lightning **and** rain. |
| 🌙 **Moon with real moon phase** | Appears top right as soon as the sun is down – also together with rain or snow. The phase is calculated from the date, no sensor needed. 🌕 On a supermoon (full moon very close to Earth) it gets a bit bigger, during a 🔴 lunar eclipse it turns reddish (total: copper red). During the day, on “sunny”, the ☀️ sun sits there instead. Switch off: `moon: false` or `sun: false`, or in the editor in the weather settings. |
| 🚂 **Steam train** | Drives along the bottom: blue engine with tender, steam and a “TOOT”, behind it ONE orange passenger coach, everything else rides on flat wagons. Four flat wagons with everyday cargo – switchable to 🎅 Christmas or 🍽️ dinner. Very rarely the steam turns into a heart. At night (after sunset) it runs with 🔦 lights: a light beam in front of the engine, a warmly glowing cab and passenger coach, brighter tail lights. |
| 🛤️ **Track** | A continuous track across the whole screen that the steam train and the high-speed train run on. |
| ✨ **Light outline** | All dark train parts (wheels, frames, roofs, chimney, couplings), the track and the level crossing have a thin light outline, so they stay visible on dark backgrounds. |
| 🚦 **Level crossing** | In the middle of the screen by the track, in front of the train (like waiting at the barrier in a car): lights, St Andrew’s cross, green box and red-white barriers. While the way is clear the lower light is green. When a train comes, the light turns red and the barriers come down; after the last wagon they go up again. At night two lamps on top of the signal posts light up the road, barriers and track. The steam engine calls “TUUT” twice 2 seconds before it gets there. Switch off with `crossing: off`. |
| 🚄 **High-speed train** | Twice as fast as the steam train. Long silver high-speed train (as tall as the coach) with pointed noses, a red stripe running into the nose tip and “ICM” on the front and rear (only hints of wheels underneath) that simply runs with lights: glowing windows, headlights in front, red tail lights, a light beam at night. No cargo. With `train_style` (editor: “Which train?”): `mix` = taking turns with the steam train (default), `steam` = steam train only, `ice` = high-speed train only. Set your own lettering in the middle with `ice_text` (editor: “Lettering on the high-speed train”). They also take turns on waste days; the bin wagons ride with the steam train. Overall a train never comes more often than set under “amount”. |
| 🗑️ **Bin wagon** | Pick your waste calendar (`garbage_entity`): from 12:00 the day before collection until 12:00 on collection day a wagon with the matching bin rides as the second-to-last wagon (in front of the end wagon with the lamps) – wheelie bins with lid and wheel like on a waste calendar: yellow bag/yellow bin/recycling (Gelber Sack/Gelbe Tonne/Wertstoff) = black bin with a yellow lid, green bin (Grüne Tonne) = green lid, paper = blue lid, bio = brown lid, glass = all green, otherwise black (general waste). Two collections on the same day (e.g. yellow bag + bio)? Then each kind gets its own wagon. Also works with an on/off switch or a sensor counting the days (1 = tomorrow). |
| 👥 **Family on the train** | Every selected person who is currently **at home** gets their own wagon with their profile picture. Plus 🎟️ guest wagons from a sensor (e.g. “Grandma, Grandpa”) and a 🚦 blinking last wagon. |
| 🐕 **Golden Labrador** | Walks with real leg movement, wags, sniffs for a moment and leaves paw prints. If your weather entity says rain, he shakes himself dry. |
| 🦉🐦 **Owl & birdhouse** | Top left: the birdhouse with visitors during the day, at night the owl that blinks and turns its head. Switches via `sun.sun`. |
| 🌠 **Night sky** | Shooting stars, a wishing star and a rare comet – each part can be switched on or off. |
| 🎂 **Birthday mode** | Balloons, confetti, bunting with your own text (adjustable height) and fairy lights – each part can be switched on or off. |
| 🍂 **Seasons** | Changes by itself: 🌸 spring = blossoms in pink, white and lilac · 🐝 summer = bees · 🍂 autumn = leaves blowing through now and then · 🧊 winter = tiny icicles along the top (with drops) and small twinkling stars like on a clear night. The season comes from the sensor of the HA “Season” integration – without a sensor the effect stays empty. Each season can be switched off. |
| 🎉 **Holidays** | Each holiday only on its days, each one can be switched off: 🎃 Halloween (Oct 29–31 or via a switch: pumpkins, ghost, witch, cobwebs, bats – each part on its own) · 🏮 St. Martin (Nov 10–11: lantern parade at the bottom, behind the train) · 🕯️ Advent wreath (only on the 1st, 2nd, 3rd and 4th Sunday of Advent itself, no sensor needed: a dense fir wreath with pine cones, gold and red baubles, cinnamon sticks and a big red bow right in the bottom right corner, about the size of the owl, moon and sun, 1, 2, 3 or 4 glossy red candles burn with a gentle flicker, and the candles visibly burn down from one Sunday of Advent to the next; on the Monday after it is gone again. On Christmas Eve, Christmas Day and Boxing Day (Dec 24–26) it is back once more, with all 4 candles. If the 2nd Sunday of Advent falls on St. Nicholas, the right boot moves next to the wreath) · 👢 St. Nicholas (only on Dec 6: filled boots in the bottom corners) · 🎅 Santa (only while your Christmas switch is on: red sleigh piled with presents and 4 reindeer in a row, Rudi with his glowing red nose in front, now and then a present falls out; every pass at a different height in the upper third, alternately from the right and from the left) · 🎆 New Year’s Eve (Dec 31–Jan 1: fireworks in the upper half) · 💕 Valentine’s Day (Feb 13–14: rising hearts) · 🐰 Easter (Palm Sunday to Easter Monday, calculated by the card: grass with eggs and a hopping bunny, behind the train). 📏 The symbols at the bottom (wreath, boots, pumpkins, eggs, bunny) come in small, medium or large; 📐 the Advent wreath can go into any free corner. |
| 🎄 **Christmas look** | As long as your Christmas switch (`santa_sensor`) is on: Santa’s sleigh in the holidays, the steam train with festive cargo and a countdown wagon (days to go until Christmas Eve with fairy lights), the owl with a Santa hat, the birdhouse with snow and blinking fairy lights (the bird wears a tiny Santa hat). No fixed date. |
| 👻 **Halloween look** | On 31 October all by itself (or via a switch): train with pumpkins, cauldron, coffin and sweets, Labrador with little devil horns, owl with a witch’s hat, birdhouse with a pumpkin and a cobweb (the bird wears a tiny witch’s hat) and an orange moon (in its real moon phase). |
| 🕷️ **Spider** | A spider in its web (loses its grip for a moment and then acts as if nothing happened). |
| ☃️ **Growing snow layer** | If it snows for a while, a thin layer of snow slowly builds up at the bottom. Switch off: `snow_accumulation: false` or in the editor in the weather settings. |
| 🌫️ **Morning dew** | Early in the morning (the sun has just risen and is still low) and with at least 85 % humidity from the weather entity, a strip along the bottom mists up like a window pane: fine mist on top, big drops and a few run marks below. It stands still, so it costs almost no power. Frost gives ice instead, rain makes everything wet anyway. Switch off: `dew: false`. |
| 🫧 **Splashes on the ground** | When it rains, little rings splash up at the very bottom where the drops hit the ground (drizzle = few, heavy rain = more and faster). Switch off: `rain_puddles: false`. |
| 🥶 **Frosty edges** | Below 0 °C outside, the edges of the screen ice over like a frozen window: dense white ice grains at the edge, looser towards the middle, big ice crystals in the corners, the centre stays clear – the colder, the deeper (at most 15 % into the picture, narrower than the morning-dew mist). It stands still, so it costs almost no power. Runs in the weather automation whatever the weather. |
| 🪟 **Fixed order** | Like looking through a window, back to front: sky (sun, moon, stars, clouds, lanterns, boots, Easter) · on the ground (train, dog, owl & birdhouse, bees, spider, Santa, birthday) · in the air in front of the train (snow, rain, hail, leaves, blossoms, fog, lightning, hearts, fireworks) · on the glass (morning dew, frosty edges, icicles). No matter which effect starts first. |
| 🌧️ **Real rain intensity** | Drizzle = a few short, delicate threads. Heavy rain = lots of long, fast streaks. Source: your own rain sensor (mm/h), else the precipitation of the weather entity or its hourly forecast, else "pouring" from the weather service. |
| 🌬️ **Real wind** | Rain, snow and hail fall at an angle – the stronger the wind according to the weather entity, the steeper (from about 10 km/h). The wind direction decides left or right. |
| ☔ **Own rain sensor** | Optional, e.g. the rain detector in the garden (on/off) or the rain rate of your weather station (mm/h). It wins: wet = rain, dry = no rain. No sensor or unavailable? Then the weather entity decides as before – nothing to set up. |
| 💧 **Rain heads-up** | If the hourly forecast says rain within about 30 minutes, a few delicate drops already run down the left and right edges. Needs a weather entity with hourly forecast (e.g. Met.no, DWD). |
| ⚡ **Thunderstorm nearby** | Optional with the "Blitzortung" integration: pick the "Lightning distance" sensor. Then it only flashes if a strike within the last 15 minutes was closer than 15 km (adjustable) – whatever the weather service says. No sensor or unavailable = the weather entity decides. |
| ⓘ **Sensor missing?** | If a chosen sensor is gone or "unavailable", the editor shows an orange ⓘ note right below it, saying what the card does now. In the list you get a red dot. |
| 🌫️ **Soft, not hard** | When the weather changes by itself, the old effect fades out gently. |
| 🧺 **All in one card** | All effects in one single card, each with its own **“🕒 When to show?”** – tap instead of YAML: only at night, period of the year, time of day, switch, person at home, weather … plus OR/AND groups. Green and grey dots show what is running right now and why something is waiting. |
| 🇬🇧 **German or English** | The editor speaks English whenever Home Assistant is set to a language other than German – switches, ⓘ help texts, notices, “What's new” and credits. A German Home Assistant gets the German editor. |
| 👁️ **Editor with live preview** | Effects as tiles to tap, collapsible sections, toggle switches and the same entity search as in Home Assistant. A preview at the top with a “▶ Let it fly past now” button – no need to wait minutes for the witch, train or dog. |
| 🌗 **Light & dark** | The card detects the theme by itself, even if it is only set on a single dashboard view. |
| 🔋 **Battery friendly** | Almost everything runs on CSS (GPU). When the tab is in the background, the animations pause. |
| 🎯 **Always on top** | The effects live in their own layer above everything – even above other cards with their own animations. |

</details>

---

## 📦 Installation

1. Open **HACS** (from Home Assistant 2026.11: **Settings → Marketplace**) and search for **Ambient Overlay Card**. Or simply tap “Open in HACS” above.
2. **Download**.
3. Reload the dashboard (`Ctrl` + `F5`).
4. Dashboard → **Edit → Add card → Ambient Overlay Card**. 🎉

```yaml
type: custom:ambient-overlay-card
effects:
  - event: weather_auto
    weather_entity: weather.home
  - event: owl_birdhouse
```

> 💡 Everything looks the same after an update? That is almost always the browser cache. In the app, pull down once; in the browser press `Ctrl` + `Shift` + `R`.

<details><summary>Plan B: Ambient Overlay Card not showing up for you yet? (as a custom repository)</summary>

In HACS open **⋮ → Custom repositories** at the top right, add `https://github.com/misterm2310/ambient-overlay-card`, type **Dashboard** (formerly “Lovelace”), **Add**. Then continue with step 1.
</details>

> 🧪 **Testing beta versions:** New official versions always come out on **Sundays**. In HACS (from Home Assistant 2026.11: Marketplace), switch on **“Show beta versions”** for the card. HACS will then also offer pre-releases (e.g. `1.0.10-beta.1`). If you leave it off, you only get finished versions.

<details><summary>Without HACS (manually)</summary>

1. Download `ambient-overlay-card.js` from the latest [release](https://github.com/misterm2310/ambient-overlay-card/releases).
2. Copy it to `/config/www/ambient-overlay-card.js`.
3. **Settings → Dashboards → ⋮ → Resources → Add resource**: URL `/local/ambient-overlay-card.js`, type **JavaScript module**.
4. Reload the dashboard.
</details>

<details><summary>🔄 Switching from the old “Weather & Event Overlay Card”</summary>

The card used to be called **Weather & Event Overlay Card** (`weather-event-overlay-card`). Change three things:

1. **Resource:** remove the old URL (`/local/weather-event-overlay-card.js`) and add the new one (`/local/ambient-overlay-card.js`). With HACS, remove the old repository and add the new one.
2. **Cards:** change `type: custom:weather-event-overlay-card` to `type: custom:ambient-overlay-card`.
3. **Reload:** `Ctrl` + `Shift` + `R`.

All other options (`event`, `count_preset`, `person_entities` …) stay the same.

**Merged effects** – the old `event` values no longer work:

| Old | New |
|---|---|
| `owl`, `birdhouse` | `owl_birdhouse` (switches by itself with the sun) |
| `shooting_stars`, `wishstar`, `comet` | `night_sky` (parts can be switched off one by one) |
| `balloons`, `lights` | `birthday` (parts can be switched off one by one) |
| `rain`, `snow`, `hail`, `lightning`, `fog`, `storm`, `clouds` | `weather_auto` – only run via the weather automation |
| `gnome_door` | removed |
</details>

---

## 👆 Setting it up

<details><summary>The editor step by step: preview, effect, look, settings – <i>expand</i></summary>

Add card → **Ambient Overlay Card** → in the editor. A new card starts with **one** effect. If you want several, tap **“🔀 Convert to list”** at the bottom – see “All in one card” right below.

1. **▶ Live preview:** at the top you see the effect live. If a figure only comes by rarely (witch, train, dog, Santa …), send it off right away with **“▶ Let it fly past now”**.
2. **✨ Effect (Effekt):** tap a tile – the selection then closes by itself. Tapping the row opens it again. The pure weather effects are deliberately not listed one by one – the **🌦️ weather** automation does that.
3. **🧩 What to show? (Was soll gezeigt werden?)** (birthday, night sky, seasons and holidays): every part has its own toggle. For the birthday you also enter the bunting text here and get a number field for the height of the text (in pixels). For the holidays, the Halloween parts follow below. If today is no holiday, the preview shows the next one.
4. **🎨 Appearance (Aussehen):** amount (Wenig/Mittel/Viel = low/medium/high), opacity (Zart/Dezent/Kräftig = soft/subtle/strong). The colour always adjusts automatically to light/dark mode.
5. **⚙️ Settings** – depending on the effect:
   * **🌦️ Weather:** your `weather.*` entity (without it the section shows a red “Weather missing!”). Plus switches for frosty edges, rain intensity, wind, 🫧 splashes on the ground, 🌫️ morning dew, ☃️ snow layer and the rain heads-up.
   * **🐕 Labrador:** optionally the weather entity for shaking in the rain.
   * **🚂 Steam train:** “Which train?” (take turns, steam only, high-speed only), Christmas, dinner and Halloween switches, people to tap, guest sensor or fixed guest text and the 🗑️ waste calendar. If several switches are on: Christmas beats dinner beats Halloween.
   * **🍂 Seasons:** the season sensor (“Season” integration, reports `spring`/`summer`/`autumn`/`winter`). Without it the section shows a red “Sensor missing!” and the effect stays empty.
   * **🎉 Holidays:** the Christmas switch (without it Santa never comes) and the Halloween switch (Halloween also outside Oct 29–31).
   * **🎃 Halloween switch** also exists for the steam train, Labrador, owl & birdhouse and the weather automation (for the moon). Without a switch the Halloween look only appears on 31 October. Found are `input_boolean.`, `binary_sensor.` and `switch.`.
6. **🕒 When to show? (Wann anzeigen?)** When the effect is visible (empty = always) – building blocks see below.
7. **💙 About the card (Über die Karte):** version, links and donate button.

Next to many settings there is a small **ⓘ** – tap it for a short explanation. On the right of every row you see a summary, even when the section is closed.

Good to know:
* For **dog, steam train, birdhouse and comet**, “amount” does not mean *how many* but *how often* something comes by.
* For **seasons and holidays** it depends on the part: leaves, lantern parade, Easter bunny, Santa, witch and ghost = *how often*; blossoms, bees, twinkling stars in winter, pumpkins, bats, rockets, hearts, eggs and stars = *how many*.
* For **clouds and birthday**, “amount” is a normal quantity.
* There is only one **spider**, so it has no amount setting.
* **Colour:** can no longer be set since 1.0.21. Night sky, spider web and weather effects adapt automatically to light/dark mode, all other effects have fixed colours. If your YAML still contains `color:` or `color_mode:`, no problem: the card ignores it, and it disappears on its own the next time you save in the editor.

</details>

<details><summary><b>🧺 All in one card (list) with “When to show?”</b></summary>

Instead of creating a separate card with visibility rules for every effect, you put **all effects into one single card**. On a single card, tap **“🔀 Convert to list”** at the bottom – your effect stays in with all its settings.

* **✨ My effects:** every row is one effect with a **green dot** (running right now) or a **grey dot** plus the reason (“waiting – sun is still up”). The switch turns it off without deleting it. Tapping it opens it: inside are the same sections as on a single card, plus copy and remove (with a safety question). **Change the order:** drag the **⠿** handle at the front of the row (finger or mouse, the list scrolls along at the edge). On a PC you can also click ⠿ and then use the arrow keys ↑ ↓.
* **🕒 When to show? (Wann anzeigen?)** – per effect. Empty = always. Ready-made building blocks to tap: *only at night (Nur nachts), only during the day (Nur tagsüber), period of the year (Zeitraum im Jahr, e.g. 17 Oct – 2 Nov, every year), time from–to (Uhrzeit von–bis, also only on certain weekdays), switch is on (Schalter ist an), person is at home (Person ist zuhause), weather is … (Wetter ist …)* and *custom condition (Eigene Bedingung)* for any entity.
* **Groups:** several conditions below each other must **all** be true. For “one of them is enough” there is the blue **OR** group, the green **AND** group means “all of them”. Groups can be nested; tapping OR/AND switches between them.
* **🔒 Applies to all effects:** conditions for the whole card – e.g. “only when the TV is on”. If something here is not true, nothing is shown at all.
* **Choosing a state:** for “custom condition” and “weather is …” you get Home Assistant’s own picker with all states of the device (several = one of them is enough). If HA does not load it, the states appear as buttons to tap.
* **Preview:** shows everything that is running right now (“5 of 11 running right now”) – or only the effect you opened, even if it is waiting.
* If an entity is missing (renamed, deleted), only that effect pauses and shows a red **“⚠️ … not found”**. Everything else keeps running.

The conditions use the same format as Home Assistant’s visibility (`state`, `numeric_state`, `time`, `screen`, `user`, `and`, `or`) – so you can copy your old visibility rules 1:1. New is `period` for a period of the year.

```yaml
type: custom:ambient-overlay-card
conditions:                      # 🔒 applies to all effects
  - condition: state
    entity: input_boolean.deco_effects
    state: "on"
effects:
  - event: weather_auto
    weather_entity: weather.home
  - event: holidays
    conditions:                  # 🕒 When to show?
      - condition: state         # only at night
        entity: sun.sun
        state: below_horizon
  - event: train
    person_entities: person.anna, person.ben
    conditions:
      - condition: or            # one of them is enough
        conditions:
          - condition: state
            entity: sun.sun
            state: above_horizon
          - condition: time
            after: "12:00:00"
            before: "20:00:00"
  - event: dog
    enabled: false               # switched off for now
```

**And my old cards?** They keep working exactly as before – you don’t have to change anything. The single card now also has “🕒 When to show?”.

</details>

<details><summary><b>🚃 Order of the wagons</b></summary>

From front to back: **engine** → the **four fixed wagons** → the **people** (in the order you selected them) → the **guests** (as the names are in the sensor) → at the very end the **last wagon** with the blinking lights.

</details>

<details><summary><b>🌦️ What the weather automation shows</b></summary>

| Weather in Home Assistant | Effect |
|---|---|
| `rainy`, `pouring` | 🌧️ Rain |
| `snowy` | ❄️ Snow (with growing snow layer) |
| `snowy-rainy` | ❄️ Snow **+** 🌧️ rain |
| `hail` | 🧊 Hail |
| `lightning` | ⚡ Lightning |
| `lightning-rainy` | ⚡ Lightning **+** 🌧️ rain |
| `fog` | 🌫️ Fog |
| `windy`, `windy-variant` | 💨 Storm |
| `cloudy`, `partlycloudy` | 🌤️ Drifting clouds |
| `clear-night` | ✨ Starry sky |
| `sunny` | ☀️ Sun (only during the day) |
| anything else | off |

**Always on top of that:** once the sun has set (`sun.sun` = `below_horizon`), the 🌙 moon is added – whatever the weather. The sun then disappears, even if the weather entity still says “sunny” (both sit in the same spot).

**And when it freezes:** below 0 °C the 🥶 screen edges ice over – whatever the weather. The colder, the wider the ice (4 steps: down to -3 °C, -6 °C, -10 °C, below that full strength). The temperature comes from the weather entity or from your own `temperature_entity` (e.g. your weather station). To switch it off: `frost_edges: false`, or in the editor under ⚙️ Settings → “Frosty edges”.

Amount and opacity apply to **all** weather effects together in the automation. Animals and decoration do not run via the automation – just add them as another effect to the list.

</details>

---

## 🧩 The effects

| `event` | What happens |
|---|---|
| `off` | No effect (default) |
| `weather_auto` | 🌦️ Automatic, based on the real weather (see above) |
| `night_sky` | 🌠 Shooting stars, wishing star and comet |
| `owl_birdhouse` | 🦉🐦 Birdhouse by day, owl by night |
| `birthday` | 🎂 Balloons, confetti, bunting with text, fairy lights |
| `seasons` | 🍂 Seasons: blossoms, bees, leaves, icicles – changes by itself |
| `holidays` | 🎉 Holidays: Halloween, St. Martin, Advent wreath, St. Nicholas, Santa, New Year’s Eve, Valentine’s Day, Easter |
| `train` | 🚂 Steam train with wagons, family, guests and last wagon |
| `dog` | 🐕 Golden Labrador (optionally shaking in the rain) |
| `spider` | 🕷️ Spider in its web with red eyes |

> **⚠️ Switching over from version 1.0.19:** `leaves`, `bee`, `halloween` and `santa` no longer exist as effects of their own. If your card still uses one of them, it stays empty. Leaves and bees now live in **🍂 Seasons** (`seasons`), Halloween and Santa in **🎉 Holidays** (`holidays`). In the editor just tap the new tile – your Halloween parts (`halloween_bats` etc.) and your Christmas switch (`santa_sensor`) still apply.

<details><summary>📋 YAML examples</summary>

**Steam train with family, guests and holiday switches**
```yaml
type: custom:ambient-overlay-card
event: train
count_preset: medium
opacity_preset: high
santa_sensor: input_boolean.christmas_time
dinner_sensor: input_boolean.dinner
person_entities: person.anna, person.ben
custom_wagon_entity: input_text.guests
```

**Steam train with fixed guest wagons (no sensor)**
```yaml
type: custom:ambient-overlay-card
event: train
custom_wagon_text: Grandma, Grandpa
```

**Labrador who shakes himself in the rain**
```yaml
type: custom:ambient-overlay-card
event: dog
opacity_preset: high
weather_entity: weather.home
```

**Owl & birdhouse** (`count_preset` = how often a bird flies by)
```yaml
type: custom:ambient-overlay-card
event: owl_birdhouse
opacity_preset: high
santa_sensor: input_boolean.christmas_time   # optional: 🎄 Christmas look
```

**Birthday with your own text**
```yaml
type: custom:ambient-overlay-card
event: birthday
birthday_text: "Happy Birthday, Max!"
birthday_text_top: 120   # text a bit further down
opacity_preset: high
```

**Holidays – with Christmas switch, Halloween without bats, no Valentine’s Day**
```yaml
type: custom:ambient-overlay-card
event: holidays
opacity_preset: high
santa_sensor: input_boolean.christmas_time
halloween_bats: false
holiday_valentin: false
```

**Seasons with the Season sensor, but without summer bees**
```yaml
type: custom:ambient-overlay-card
event: seasons
season_entity: sensor.season
season_summer: false
```

**Halloween train from mid-October (via a switch)**
```yaml
type: custom:ambient-overlay-card
event: train
halloween_sensor: input_boolean.halloween
```

**Night sky – only the comet**
```yaml
type: custom:ambient-overlay-card
event: night_sky
count_preset: low
opacity_preset: high
night_shooting_stars: false
night_wishstar: false
night_comet: true
```

**Spider**
```yaml
type: custom:ambient-overlay-card
event: spider
```

**Autumn leaves with your own colours** (YAML only)
```yaml
type: custom:ambient-overlay-card
event: seasons
leaf_colors:
  - "#c9a227"
  - "#a83232"
  - "#d9812c"
```
</details>

---

## 🎛️ Card options

<details><summary>Everything works in the editor – this is for YAML fans – <i>expand</i></summary>

| Option | Default | What does it do? |
|---|---|---|
| `event` | `off` | Which effect runs (see table above) |
| `count_preset` | `medium` | `low`, `medium` or `high` – how many or how often |
| `opacity_preset` | `medium` | `low`, `medium` or `high` – how strong. With `high` every effect gets noticeably stronger |
| `weather_entity` | – | `weather.*` entity for the automation, and for the dog’s shaking |
| `frost_edges` | `true` | Weather automation: 🥶 frosty edges below 0 °C on/off |
| `temperature_entity` | – | Weather automation: your own temperature sensor for the frost (°C or °F). Empty = temperature from `weather_entity` |
| `rain_intensity` | `true` | Weather automation: 🌧️ real rain intensity (drizzle/rain/heavy) on/off |
| `wind_effects` | `true` | Weather automation: 🌬️ rain, snow and hail slant with the wind |
| `rain_entity` | – | Weather automation: ☔ own rain sensor (`binary_sensor`/`input_boolean` on/off or `sensor` in mm/h). Missing or unavailable = `weather_entity` decides |
| `rain_hint` | `true` | Weather automation: 💧 rain heads-up (needs hourly forecast) |
| `rain_puddles` | `true` | Weather automation: 🫧 splashes on the ground when it rains |
| `dew` | `true` | Weather automation: 🌫️ morning dew (mornings, from 85 % humidity) |
| `moon` | `true` | Weather automation: 🌙 moon at the top right at night on/off |
| `sun` | `true` | Weather automation: ☀️ sun during the day on “sunny” on/off (dew, frost etc. keep running) |
| `snow_accumulation` | `true` | ☃️ Snow layer at the bottom while it snows on/off (weather automation and effect `snow`) |
| `lightning_entity` | – | Weather automation: ⚡ "Lightning distance" sensor of the Blitzortung integration. Set = flashes only for a nearby storm. Unavailable = `weather_entity` decides |
| `lightning_km` | `15` | How close a strike has to be (km) |
| `birthday_text` | `Happy Birthday!` | Text on the bunting (protected against malicious code) |
| `birthday_text_top` | `26` | Height of the text: distance from the top edge in pixels (0–600). The bunting stays at the top |
| `birthday_balloons` / `birthday_confetti` / `birthday_banner` / `birthday_lights` | `true` | Parts of the birthday mode on/off |
| `night_shooting_stars` / `night_wishstar` / `night_comet` | `true` | Parts of the night sky on/off |
| `season_entity` | – | Seasons: sensor of the “Season” integration (`spring`/`summer`/`autumn`/`winter`). Required – without a sensor the effect stays empty |
| `season_spring` / `season_summer` / `season_autumn` / `season_winter` | `true` | Seasons on/off one by one |
| `holiday_halloween` / `holiday_martini` / `holiday_advent` / `holiday_nikolaus` / `holiday_christmas` / `holiday_silvester` / `holiday_valentin` / `holiday_easter` | `true` | Holidays on/off one by one |
| `holiday_size` | `medium` | 📏 Size of the holiday symbols at the bottom (Advent wreath, St. Nicholas boots, pumpkins, Easter eggs, Easter bunny): `small`, `medium` (as before), `large`. In the editor under 🎨 Appearance |
| `holiday_corner` | `bottom_right` | 📐 Corner for the Advent wreath: `bottom_right` (as before), `bottom_left`, `top_left`, `top_right`. The St. Nicholas boots always stay bottom left and right (if the wreath is at the bottom, the boot on its side moves next to it). `top_right` only works without the weather automation or if sun and moon are both off there, `top_left` only without owl & birdhouse, otherwise bottom right applies. In the editor under 🎨 Appearance |
| `santa_sensor` | – | Switch (`input_boolean`/`binary_sensor`/`switch`): on = Christmas cargo on the train, Santa flies in the holidays, Christmas look for owl & birdhouse |
| `dinner_sensor` | – | Switch: on = dinner cargo on the train (Christmas wins) |
| `crossing` | `on` | Train: 🚦 level crossing in the middle of the screen (`off` = hidden) |
| `train_countdown` | `on` | Train: 🎄 countdown wagon until Christmas Eve (small sign with just the number of days, red-and-blue blinking fairy lights around it) while `santa_sensor` is on (only in the 60 days before, on Dec 24 a golden star, gone from Dec 25; steam train only; `off` = hidden) |
| `ice_text` | – | Train: your own lettering in the middle of the high-speed train (max. 14 characters, “ICM” is always on the front and rear) |
| `train_style` | `mix` | Train: `mix` = steam and high-speed train take turns (also on waste days), `steam` = steam train only, `ice` = high-speed train only |
| `garbage_entity` | – | Train: 🗑️ waste calendar (or on/off switch, or sensor with days until collection) – bin wagon from 12:00 the day before until 12:00 on collection day, one wagon per kind |
| `halloween_pumpkins` / `halloween_ghost` / `halloween_witch` / `halloween_webs` / `halloween_bats` | `true` | Holidays: Halloween parts on/off one by one |
| `halloween_sensor` | – | Switch: on = Halloween look for train, dog, owl and moon (otherwise only on 31 October); for holidays: Halloween also outside Oct 29–31 |
| `person_entities` | – | `person.` entities separated by commas – whoever is at home rides along (tap to select in the editor) |
| `custom_wagon_entity` | – | Sensor with names separated by commas, e.g. `input_text.guests` – one wagon per name. Empty, `unknown` or `unavailable` = no guest wagons. Wins over the fixed text |
| `custom_wagon_text` | – | fixed text for guest wagons, e.g. `Grandma, Grandpa` |
| `leaf_colors` | `["#c9a227", "#a83232", "#d9812c"]` | three hex colours for the leaves (YAML only) |
| `leaf_shape` | built-in shape | your own leaf shape as an SVG path (YAML only, checked for safety) |
| `conditions` | – | 🕒 When to show? A list of conditions (same format as HA visibility, plus `period` with `from`/`to` as `"MM-DD"`). In a list card: at the top = applies to all, inside an effect = only for that one |
| `effects` | – | turns the card into a list: each entry has the same options as above, plus `conditions` and `enabled: false` to switch it off |

</details>

---

## ❓ FAQ

**Can I switch off the Halloween look on 31 October?** Not at the moment – on that day it comes automatically. The Halloween decoration with pumpkins, witch & co. only comes with **🎉 Holidays** – there you can switch Halloween off completely.

**Where does the season sensor come from?** From the Home Assistant **“Season”** integration (Settings → Devices & services → Add integration → “Season”). Choose “meteorological” (changes on 1 March, 1 June …) or “astronomical” (on the 20th/21st). Without a sensor the effect shows nothing.

**Can I have several effects at the same time?** Yes – easiest with **“all in one card”** (see above). Several single cards still work too.

**How do I hide all effects at once?** In a list card via **🔒 Applies to all effects**, e.g. with an `input_boolean`. The card’s normal **visibility** in Home Assistant works as well.

**🔄 What is the blue "New version available" bar?** Every now and then (2 minutes after loading, then at most every 6 hours) the card checks your Home Assistant for a newer version of itself, e.g. after a HACS update. If there is one, a bar appears at the bottom: tap **"Neu laden"** (reload) and you're done. No Home Assistant restart needed. **✕** hides it for that version. The card only asks your own Home Assistant, not the internet.

**Is it heavy on my tablet?** Hardly. Almost everything runs on CSS, and in background tabs everything pauses. On very weak devices just use `low` for `count_preset`.

**Is it safe?** The birthday text and custom leaf shapes are checked before they are shown. The card sends nothing to the internet.

**Is there an English editor?** Not yet – the editor is in German. This page translates every label so you can find your way around.

**⏳ When will the next beta come?** To be honest: I build these integrations with the help of Claude (AI). How fast new betas come depends on how much Claude quota (tokens) is available. Once it is used up, I have to wait until it is refilled – no tokens, no betas. 😅 Thank you for your patience and understanding! 🙏

---

## 💙 Do you like the card?

It is and stays **free**. If you like, you can send me a small donation via PayPal – completely voluntary: [paypal.me/MarcoStrickmann](https://paypal.me/MarcoStrickmann). The link is also in the card editor under 💙 Über die Karte (About the card). Thank you! 🙏

⭐ **Give us a star!** Tap **☆ Star** at the top right of this GitHub page (GitHub account needed). That shows me how many people like the card. The button “⭐ Gefällt dir die Karte? Gib uns einen Stern” (Like the card? Give us a star) is also in the card editor under 💙 Über die Karte (About the card). The card counts nothing and sends nothing to the internet.

[![GitHub stars](https://img.shields.io/github/stars/misterm2310/ambient-overlay-card?style=flat&logo=github&label=Stars)](https://github.com/misterm2310/ambient-overlay-card/stargazers) [![PayPal](https://img.shields.io/badge/PayPal-Donate-0070BA?logo=paypal&logoColor=white)](https://paypal.me/MarcoStrickmann)

---

## 💡 Ideas, wishes and bugs

- **Idea or wish?** Post it in the [discussions](https://github.com/misterm2310/ambient-overlay-card/discussions). Everyone can agree with 👍 and join in.
- **Something doesn’t work?** Open an [issue](https://github.com/misterm2310/ambient-overlay-card/issues). Helpful: your version, which effect, which device, what you did and what happened.

---

License: [MIT](LICENSE) – free to use, change and share, also commercially. Only the license text with the copyright notice has to stay with it.
