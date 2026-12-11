// External Itinerary Data for 2027 European Sabbatical PWA
// Matches ITINERARY_STOPS and DEFAULT_ITINERARY_HTML schemas in index.html

const ITINERARY_STOPS = [
  { id: "budapest", city: "Budapest", country: "Hungary", dateLabel: "Jun 3–5", startMD: 602, endMD: 605, lat: 47.4979, lon: 19.0402, zoom: 13, currency: "HUF", langLabel: "Hungarian", voiceCode: "hu-HU" },
  { id: "vienna", city: "Vienna", country: "Austria", dateLabel: "Jun 5–7", startMD: 605, endMD: 607, lat: 48.2082, lon: 16.3738, zoom: 13, currency: "EUR", langLabel: "German", voiceCode: "de-DE" },
  { id: "ljubljana", city: "Ljubljana", country: "Slovenia", dateLabel: "Jun 7–9", startMD: 607, endMD: 609, lat: 46.0569, lon: 14.5058, zoom: 13, currency: "EUR", langLabel: "Slovenian", voiceCode: "sl-SI" },
  { id: "porec", city: "Poreč", country: "Croatia", dateLabel: "Jun 9–11", startMD: 609, endMD: 611, lat: 45.2272, lon: 13.5947, zoom: 13, currency: "EUR", langLabel: "Croatian", voiceCode: "hr-HR" },
  { id: "venice", city: "Venice", country: "Italy", dateLabel: "Jun 11–13", startMD: 611, endMD: 613, lat: 45.4408, lon: 12.3155, zoom: 13, currency: "EUR", langLabel: "Italian", voiceCode: "it-IT" },
  { id: "dolomites", city: "Cortina d'Ampezzo (Dolomites)", country: "Italy", dateLabel: "Jun 13–16", startMD: 613, endMD: 616, lat: 46.5405, lon: 12.1357, zoom: 12, currency: "EUR", langLabel: "Italian / German", voiceCode: "it-IT" },
  { id: "garda", city: "Desenzano del Garda", country: "Italy", dateLabel: "Jun 16–17", startMD: 616, endMD: 617, lat: 45.4694, lon: 10.5387, zoom: 13, currency: "EUR", langLabel: "Italian", voiceCode: "it-IT" },
  { id: "aosta", city: "Aosta Valley", country: "Italy", dateLabel: "Jun 17–18", startMD: 617, endMD: 618, lat: 45.7349, lon: 7.3131, zoom: 12, currency: "EUR", langLabel: "Italian / French", voiceCode: "it-IT" },
  { id: "courmayeur", city: "Courmayeur", country: "Italy", dateLabel: "Jun 18–19", startMD: 618, endMD: 619, lat: 45.7969, lon: 6.9689, zoom: 13, currency: "EUR", langLabel: "Italian / French", voiceCode: "it-IT" },
  { id: "chamonix", city: "Chamonix (Hôtel de l'Arve #11M89K)", country: "France", dateLabel: "Jun 19–21 & Jul 3–5", startMD: 619, endMD: 621, lat: 45.9248, lon: 6.8705, zoom: 14, currency: "EUR", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-miage", city: "TMB Day 2: Refuge de Miage", country: "France", dateLabel: "Jun 22", startMD: 622, endMD: 622, lat: 45.8261, lon: 6.7586, zoom: 13, currency: "EUR", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-pres", city: "TMB Day 3: Refuge des Prés", country: "France", dateLabel: "Jun 23", startMD: 623, endMD: 623, lat: 45.7753, lon: 6.7214, zoom: 13, currency: "EUR", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-bsm", city: "TMB Day 4: Base Camp Lodge (Bourg-St-Maurice)", country: "France", dateLabel: "Jun 24", startMD: 624, endMD: 624, lat: 45.6167, lon: 6.7689, zoom: 13, currency: "EUR", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-combal", city: "TMB Day 5: Cabane du Combal (Val Veny)", country: "Italy", dateLabel: "Jun 25", startMD: 625, endMD: 625, lat: 45.7686, lon: 6.8858, zoom: 13, currency: "EUR", langLabel: "Italian / French", voiceCode: "it-IT" },
  { id: "tmb-courmayeur", city: "TMB Days 6–7: Hotel Bouton d'Or (Courmayeur)", country: "Italy", dateLabel: "Jun 26–27", startMD: 626, endMD: 627, lat: 45.7915, lon: 6.9682, zoom: 14, currency: "EUR", langLabel: "Italian / French", voiceCode: "it-IT" },
  { id: "tmb-elena", city: "TMB Day 8: Rifugio Elena (Val Ferret)", country: "Italy", dateLabel: "Jun 28", startMD: 628, endMD: 628, lat: 45.8825, lon: 7.0583, zoom: 13, currency: "EUR", langLabel: "Italian / French", voiceCode: "it-IT" },
  { id: "tmb-lafouly", city: "TMB Day 9: Hôtel Edelweiss (La Fouly)", country: "Switzerland", dateLabel: "Jun 29", startMD: 629, endMD: 629, lat: 45.9328, lon: 7.0989, zoom: 13, currency: "CHF", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-arpette", city: "TMB Day 10: Relais d'Arpette (Champex-Lac)", country: "Switzerland", dateLabel: "Jun 30", startMD: 630, endMD: 630, lat: 46.0319, lon: 7.0911, zoom: 13, currency: "CHF", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-trient", city: "TMB Day 11: Auberge La Grande Ourse (Trient)", country: "Switzerland", dateLabel: "Jul 1", startMD: 701, endMD: 701, lat: 46.0561, lon: 6.9953, zoom: 13, currency: "CHF", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-boerne", city: "TMB Day 12: Gîte Auberge la Boerne (Tré-le-Champ)", country: "France", dateLabel: "Jul 2", startMD: 702, endMD: 702, lat: 45.9958, lon: 6.9269, zoom: 13, currency: "EUR", langLabel: "French", voiceCode: "fr-FR" },
  { id: "tmb-finish", city: "TMB Finish & Recovery: Hôtel de l'Arve", country: "France", dateLabel: "Jul 3–5", startMD: 703, endMD: 705, lat: 45.9248, lon: 6.8705, zoom: 14, currency: "EUR", langLabel: "French", voiceCode: "fr-FR" },
  { id: "geneva", city: "Geneva", country: "Switzerland", dateLabel: "Jul 5–10", startMD: 705, endMD: 710, lat: 46.2044, lon: 6.1432, zoom: 13, currency: "CHF", langLabel: "French", voiceCode: "fr-FR" }
];

const DEFAULT_ITINERARY_HTML = `
  <h3>Phase 1: Central Europe &amp; Adriatic Crossing (Jun 2–13, 2027)</h3>
  <ul>
    <li><strong>Wed, Jun 2:</strong> Depart Charlotte (CLT) → Overnight transatlantic flight to Budapest (BUD).</li>
    <li><strong>Thu, Jun 3 – Sat, Jun 5 (2 Nights):</strong> <strong>Budapest, Hungary</strong> (Currency: HUF). Thermal baths, Buda Castle, Parliament, Danube evening.</li>
    <li><strong>Sat, Jun 5 – Mon, Jun 7 (2 Nights):</strong> <strong>Vienna, Austria</strong> (Currency: EUR). Morning Railjet train (~2.5 hrs); historic core, palaces, coffeehouses.</li>
    <li><strong>Mon, Jun 7 – Wed, Jun 9 (2 Nights):</strong> <strong>Ljubljana, Slovenia</strong> (Currency: EUR). Scenic EuroCity train (~6 hrs); Old Town, Castle Hill, Lake Bled option.</li>
    <li><strong>Wed, Jun 9 – Fri, Jun 11 (2 Nights):</strong> <strong>Poreč, Croatia</strong> (Currency: EUR). Private door-to-door transfer (~2–2.5 hrs via GoOpti/Daytrip); Euphrasian Basilica &amp; Roman ruins.</li>
    <li><strong>Fri, Jun 11 – Sun, Jun 13 (2 Nights):</strong> <strong>Venice, Italy</strong> (Currency: EUR). ~07:00 AM high-speed catamaran ferry across the Adriatic (~3.5 hrs into San Basilio).</li>
  </ul>
  <h3>Phase 2: Northern Italy &amp; The Alps Road Segment (Jun 13–21, 2027)</h3>
  <ul>
    <li><strong>Sun, Jun 13 – Wed, Jun 16 (3 Nights):</strong> <strong>Cortina d'Ampezzo, Dolomites</strong> (Currency: EUR). Pick up rental car at Venice Piazzale Roma; drive north (~2 hrs) for Tre Cime &amp; alpine passes.</li>
    <li><strong>Wed, Jun 16 – Thu, Jun 17 (1 Night):</strong> <strong>Desenzano del Garda, Lake Garda</strong> (Currency: EUR). Drive south past Brenta Dolomites (~3 hrs).</li>
    <li><strong>Thu, Jun 17 – Fri, Jun 18 (1 Night):</strong> <strong>Aosta Valley, Italy</strong> (Currency: EUR). Drive west through Lombardy &amp; Piedmont (~3 hrs); Roman ruins &amp; vineyards.</li>
    <li><strong>Fri, Jun 18 – Sat, Jun 19 (1 Night):</strong> <strong>Courmayeur, Italy</strong> (Currency: EUR). Short drive up valley (~35 min); drop rental car in Courmayeur/Aosta to avoid cross-border drop fees.</li>
    <li><strong>Sat, Jun 19 – Mon, Jun 21 (2 Nights):</strong> <strong>Chamonix, France — Hôtel de l'Arve (Confirmed #11M89K)</strong>, 60 Impasse des Anémones. Early Mont Blanc Tunnel bus (~45 min). Link #11M89K with Jun 21 tour booking.</li>
  </ul>
  <h3>Phase 3: Tour du Mont Blanc Trek (Jun 21 – Jul 4, 2027)</h3>
  <ul>
    <li><strong>Day 1 (Mon, Jun 21):</strong> <strong>Hôtel de l'Arve</strong>, Chamonix, FR — Standard Double, Breakfast + Tax (<em>Confirmed</em>). Store non-trekking bags at hotel.</li>
    <li><strong>Day 2 (Tue, Jun 22):</strong> <strong>Refuge de Miage</strong>, Les Contamines/Miage, FR — Chalet Double, Half Board (<em>Requested</em>). Bring EUR cash for onsite city tax.</li>
    <li><strong>Day 3 (Wed, Jun 23):</strong> <strong>Refuge des Prés</strong>, Les Contamines/Balme, FR — Small Dormitory, Half Board + Tax (<em>Confirmed</em>).</li>
    <li><strong>Day 4 (Thu, Jun 24):</strong> <strong>Base Camp Lodge</strong>, Bourg-Saint-Maurice, FR (off-trail) — Versant Sud Double, Breakfast + Tax (<em>Confirmed Alt</em>). Shuttle from Les Chapieux; dinner in town.</li>
    <li><strong>Day 5 (Fri, Jun 25):</strong> <strong>Cabane du Combal</strong>, Val Veny, IT — Shared Quad (2 beds), Half Board + Tax (<em>Confirmed</em>). Morning bus back to Les Chapieux.</li>
    <li><strong>Days 6–7 (Sat, Jun 26 – Sun, Jun 27):</strong> <strong>Hotel Bouton d'Or</strong>, Courmayeur, IT — 2 Nights, Standard Double, Breakfast + Tax (<em>Confirmed</em>). Includes Sun Jun 27 rest day.</li>
    <li><strong>Day 8 (Mon, Jun 28):</strong> <strong>Rifugio Elena</strong>, Val Ferret, IT — Dormitory, Half Board + Tax (<em>Confirmed Backup</em>; outfitter still monitoring Rifugio Bonatti).</li>
    <li><strong>Day 9 (Tue, Jun 29):</strong> <strong>Hôtel Edelweiss</strong>, La Fouly, CH (CHF) — Standard Twin w/ Balcony, Half Board + Tax (<em>Confirmed</em>).</li>
    <li><strong>Day 10 (Wed, Jun 30):</strong> <strong>Relais d'Arpette</strong>, Champex-Lac/Arpette, CH (CHF) — Standard Double (Shared Bath), Half Board + Tax (<em>Confirmed Alt Room</em>; $54 USD credit applied).</li>
    <li><strong>Day 11 (Thu, Jul 1):</strong> <strong>Auberge La Grande Ourse</strong>, Trient, CH (CHF) — Private Double (Shared Bath), Half Board + Tax (<em>Confirmed</em>).</li>
    <li><strong>Day 12 (Fri, Jul 2):</strong> <strong>Gîte Auberge la Boerne</strong>, Tré-le-Champ, FR — 2-Bed Dormitory, Half Board + Tax (<em>Confirmed</em>).</li>
    <li><strong>Day 13 (Sat, Jul 3):</strong> <strong>Hôtel de l'Arve</strong>, Chamonix, FR — Standard Double, Breakfast + Tax (<em>Queued</em> awaiting 2027 public rate release).</li>
  </ul>
  <h3>Phase 4: Recovery, Geneva &amp; Return Flight (Jul 4–10, 2027)</h3>
  <ul>
    <li><strong>Sun, Jul 4 – Mon, Jul 5 (1 Night):</strong> <strong>Chamonix, France</strong> — Complete final TMB stage on Sun Jul 4; recovery night &amp; celebration dinner.</li>
    <li><strong>Mon, Jul 5 – Fri, Jul 9 (4 Nights):</strong> <strong>Geneva, Switzerland</strong> (Currency: CHF). Shuttle or train from Chamonix (~1.5 hrs); Lake Geneva, Old Town, Montreux/Lausanne day trip.</li>
    <li><strong>Fri, Jul 9 – Sat, Jul 10:</strong> Depart Geneva (GVA) Fri, Jul 9 → Arrive Charlotte (CLT) Sat, Jul 10, 2027.</li>
  </ul>
`;
