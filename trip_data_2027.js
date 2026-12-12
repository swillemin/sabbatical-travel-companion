// 2027 European Sabbatical Itinerary Data (June 2 - July 7, 2027)
// Complete 22-stop route (matching map dropdown) + Budapest notes + Points of Interest.

const ITINERARY_STOPS = [
    {
        "id": "budapest",
        "city": "Budapest",
        "country": "Hungary",
        "dateLabel": "Jun 3–5",
        "startMD": 601,
        "endMD": 604,
        "lat": 47.4979,
        "lon": 19.0402,
        "zoom": 13,
        "currency": "HUF",
        "langLabel": "Hungarian",
        "voiceCode": "hu-HU",
        "hotel": "voco Budapest D8 by IHG (Dorottya utca 8, Pest)",
        "pointsOfInterest": [
            "Hotel Base: voco Budapest D8 by IHG (Pest) - Dorottya utca 8, central Pest near Parliament, restaurants & shopping",
            "Buda Side & Fisherman's Bastion (Halászbástya) - Hilly/historic side; great to walk and hike around",
            "Hungarian Parliament Building (Országház) - Iconic landmark on the Pest side",
            "Nighttime Danube Canal/River Cruise - Evening boat sightseeing past illuminated bridges and Parliament",
            "St. Stephen's Basilica - Grand neoclassical basilica in Pest",
            "Shoes on the Danube Bank - Poignant riverside memorial on the Pest promenade",
            "Great Market Hall (Nagyvásárcsarnok) - Must-go historic covered market for local food and crafts",
            "Ruin Bars (Szimpla Kert / Jewish Quarter) - Historic courtyard nightlife in Pest",
            "Food: Mama Goulash (Dob utca 31) - Must have: Goulash, Chicken Paprikash, and Cucumber Salad (Uborkasaláta)",
            "Food: Retro Lángos (Vécsey utca 3 / Bajcsy-Zsilinszky út 25) - Must have: Lángos with cheese, sour cream, and garlic"
        ]
    },
    {
        "id": "vienna",
        "city": "Vienna",
        "country": "Austria",
        "dateLabel": "Jun 5–7",
        "startMD": 605,
        "endMD": 606,
        "lat": 48.2082,
        "lon": 16.3738,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "German",
        "voiceCode": "de-DE",
        "pointsOfInterest": [
            "Schönbrunn Palace - Imperial summer residence and formal gardens",
            "St. Stephen's Cathedral (Stephansdom) - Gothic landmark in the historic center",
            "Belvedere Palace - Baroque museum complex holding Gustav Klimt's 'The Kiss'",
            "Hofburg Palace - Imperial winter palace, Spanish Riding School & National Library",
            "Ringstraße & Vienna State Opera - Historic grand boulevard & architectural gems",
            "Naschmarkt - Vibrant open-air food market with traditional Austrian & international stalls"
        ]
    },
    {
        "id": "ljubljana",
        "city": "Ljubljana",
        "country": "Slovenia",
        "dateLabel": "Jun 7–9",
        "startMD": 607,
        "endMD": 608,
        "lat": 46.0569,
        "lon": 14.5058,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Slovenian",
        "voiceCode": "sl-SI",
        "pointsOfInterest": [
            "Ljubljana Castle - Medieval hilltop fortress reached via funicular",
            "Triple Bridge (Tromostovje) & Prešeren Square - Architect Jože Plečnik's pedestrian hub",
            "Ljubljanica River Banks & Central Market - Cafe-lined pedestrian paths and open-air market",
            "Dragon Bridge (Zmajski Most) - Famous Art Nouveau bridge",
            "Tivoli Park - Expansive central park and Jakopič Promenade",
            "Lake Bled Day Trip - Scenic alpine lake with island church and clifftop castle (~45m north)"
        ]
    },
    {
        "id": "porec",
        "city": "Poreč",
        "country": "Croatia",
        "dateLabel": "Jun 9–11",
        "startMD": 609,
        "endMD": 610,
        "lat": 45.2272,
        "lon": 13.5944,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Croatian",
        "voiceCode": "hr-HR",
        "pointsOfInterest": [
            "Euphrasian Basilica - 6th-century UNESCO World Heritage site with Byzantine mosaics",
            "Poreč Old Town (Stari Grad) - Roman street plan (Decumanus & Cardo) and Venetian palaces",
            "Poreč Waterfront Promenade (Riva) - Coastal walk overlooking the Adriatic and Sveti Nikola island",
            "Roman Square (Marafor) - Remains of ancient Roman temples",
            "Baredine Cave (Jama Baredine) - Subterranean cavern with stalactites and cave fauna (~10m drive)",
            "Lim Fjord / Rovinj Day Trip - Scenic Istrian fjord and historic fishing port nearby"
        ]
    },
    {
        "id": "venice",
        "city": "Venice",
        "country": "Italy",
        "dateLabel": "Jun 11–13",
        "startMD": 611,
        "endMD": 612,
        "lat": 45.4408,
        "lon": 12.3155,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Piazza San Marco & St. Mark's Basilica - Famous square, Byzantine gold mosaics, campanile",
            "Doge's Palace (Palazzo Ducale) & Bridge of Sighs - Gothic palace of Venetian rulers",
            "Grand Canal & Vaporetto Ride - Venice's main aquatic thoroughfare",
            "Rialto Bridge (Ponte di Rialto) - Historic stone bridge spanning the Grand Canal",
            "Scuola Grande di San Rocco & Frari Church - Renaissance masterpieces and Titian works",
            "Dorsoduro & Peggy Guggenheim Collection - Artistic neighborhood and modern art museum"
        ]
    },
    {
        "id": "dolomites",
        "city": "Cortina d'Ampezzo",
        "country": "Italy",
        "dateLabel": "Jun 13–16",
        "startMD": 613,
        "endMD": 615,
        "lat": 46.5405,
        "lon": 12.1357,
        "zoom": 12,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Tre Cime di Lavaredo - Iconic three peaks circuit hike",
            "Cinque Torri & Open-Air WWI Museum - Unique rock towers and historic trails",
            "Lago di Braies (Pragser Wildsee) - Spectacular emerald alpine lake",
            "Corso Italia & Cortina Town Center - Pedestrian alpine village, shops, and cafes",
            "Passo Giau - High mountain pass with panoramic alpine views",
            "Lagazuoi Cable Car & Tunnels - Historic mountain viewpoints and WWI military tunnels"
        ]
    },
    {
        "id": "garda",
        "city": "Desenzano del Garda",
        "country": "Italy",
        "dateLabel": "Jun 16–17",
        "startMD": 616,
        "endMD": 616,
        "lat": 45.4694,
        "lon": 10.5346,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Sirmione Scaliger Castle & Grotte di Catullo - Lakeside fortress and Roman villa ruins on peninsula",
            "Desenzano Harbor (Porto Vecchio) & Promenade - Classic lakefront walk, cafes, and boats",
            "Desenzano Castle (Castello) - Hilltop medieval fortress with Lake Garda panorama",
            "Piazza Malvezzi & Roman Villa (Villa Romana) - Historic center and 4th-century mosaics",
            "Lake Garda Ferry / Boat Excursion - Direct boat links to Garda towns"
        ]
    },
    {
        "id": "aosta",
        "city": "Aosta Valley",
        "country": "Italy",
        "dateLabel": "Jun 17–18",
        "startMD": 617,
        "endMD": 617,
        "lat": 45.735,
        "lon": 7.3131,
        "zoom": 12,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Roman Theater & Arch of Augustus - Ancient Roman ruins in historic Aosta",
            "Aosta Old Town & Cathedral - Medieval alleys, Roman walls, and cloister",
            "Fénis Castle or Fort Bard - Spectacular medieval fortresses of the valley",
            "Gran Paradiso National Park - Mountain vistas, wildlife, and alpine hiking nearby",
            "Pont d'Aël - Ancient Roman aqueduct-bridge in the Cogne valley"
        ]
    },
    {
        "id": "courmayeur",
        "city": "Courmayeur",
        "country": "Italy",
        "dateLabel": "Jun 18–19",
        "startMD": 618,
        "endMD": 618,
        "lat": 45.7969,
        "lon": 6.9689,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Skyway Monte Bianco - Panoramic rotating cable car to Punta Helbronner (3,466 m)",
            "Via Roma & Alpine Village Center - Pedestrian street, historic stone buildings, guides' museum",
            "Val Ferret & Val Veny - Spectacular alpine valleys flanking Mont Blanc",
            "Pre-Saint-Didier Thermal Baths - Historic alpine thermal spa just down the valley",
            "Mont Blanc Tunnel Portal - Scenic mountain passage linking Italy to France"
        ]
    },
    {
        "id": "chamonix",
        "city": "Chamonix (Hôtel de l'Arve)",
        "country": "France",
        "dateLabel": "Jun 19–21 & Jul 3–4",
        "startMD": 619,
        "endMD": 621,
        "lat": 45.9237,
        "lon": 6.8694,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Aiguille du Midi Cable Car - High-alpine viewpoint (3,842 m) facing Mont Blanc",
            "Montenvers Mer de Glace Railway - Historic cog railway to France's largest glacier",
            "Hôtel de l'Arve - Central base camp along the Arve river (Conf: #11M89K)",
            "Chamonix Town Center & Alpine Museum - Lively pedestrian hub, gear shops, and history",
            "Le Brévent Cable Car - Panoramic viewpoint looking directly across at the Mont Blanc massif"
        ]
    },
    {
        "id": "tmb-miage",
        "city": "TMB Day 2: Refuge de Miage",
        "country": "France",
        "dateLabel": "Jun 22",
        "startMD": 622,
        "endMD": 622,
        "lat": 45.8172,
        "lon": 6.7755,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Col de Tricot (2,120 m) - Dramatic high pass overlooking the Miage Glacier",
            "Refuge de Miage - Traditional alpine refuge in the Miage pasture bowl"
        ]
    },
    {
        "id": "tmb-pres",
        "city": "TMB Day 3: Refuge des Prés",
        "country": "France",
        "dateLabel": "Jun 23",
        "startMD": 623,
        "endMD": 623,
        "lat": 45.7745,
        "lon": 6.7261,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Les Contamines-Montjoie - Trail supply village and Notre-Dame de la Gorge chapel",
            "Refuge des Prés - Quiet mountain refuge above the Roman road"
        ]
    },
    {
        "id": "tmb-bsm",
        "city": "TMB Day 4: Bourg-St-Maurice",
        "country": "France",
        "dateLabel": "Jun 24",
        "startMD": 624,
        "endMD": 624,
        "lat": 45.6186,
        "lon": 6.7689,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Col du Bonhomme & Col de la Croix du Bonhomme (2,479 m) - High alpine pass",
            "Base Camp Lodge, Bourg-St-Maurice - Valley town rest and gear resupply"
        ]
    },
    {
        "id": "tmb-combal",
        "city": "TMB Day 5: Cabane du Combal",
        "country": "Italy",
        "dateLabel": "Jun 25",
        "startMD": 625,
        "endMD": 625,
        "lat": 45.7685,
        "lon": 6.8902,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Col de la Seigne (2,516 m) - France/Italy border crossing into Val Veny",
            "Cabane du Combal - Scenic refuge beside Lac Combal and Miage moraine"
        ]
    },
    {
        "id": "tmb-courmayeur",
        "city": "TMB Days 6–7: Courmayeur",
        "country": "Italy",
        "dateLabel": "Jun 26–27",
        "startMD": 626,
        "endMD": 627,
        "lat": 45.7969,
        "lon": 6.9689,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Hotel Bouton d'Or, Courmayeur - Two-night TMB midpoint rest stop",
            "Via Roma & Gelaterias - Rest day stroll, laundry, and Italian dining"
        ]
    },
    {
        "id": "tmb-elena",
        "city": "TMB Day 8: Rifugio Elena",
        "country": "Italy",
        "dateLabel": "Jun 28",
        "startMD": 628,
        "endMD": 628,
        "lat": 45.8856,
        "lon": 7.0658,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "Italian",
        "voiceCode": "it-IT",
        "pointsOfInterest": [
            "Val Ferret Balcony Trail (Rifugio Bertone to Bonatti) - Iconic views of Grandes Jorasses",
            "Rifugio Elena (2,062 m) - Head of Italian Val Ferret below Pré de Bar Glacier"
        ]
    },
    {
        "id": "tmb-lafouly",
        "city": "TMB Day 9: La Fouly",
        "country": "Switzerland",
        "dateLabel": "Jun 29",
        "startMD": 629,
        "endMD": 629,
        "lat": 45.9325,
        "lon": 7.0975,
        "zoom": 13,
        "currency": "CHF",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Grand Col Ferret (2,537 m) - Italy/Switzerland border pass",
            "Hôtel Edelweiss, La Fouly - Swiss Val Ferret village stop"
        ]
    },
    {
        "id": "tmb-arpette",
        "city": "TMB Day 10: Champex-Lac",
        "country": "Switzerland",
        "dateLabel": "Jun 30",
        "startMD": 630,
        "endMD": 630,
        "lat": 46.0264,
        "lon": 7.0928,
        "zoom": 13,
        "currency": "CHF",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Champex-Lac - Picturesque Swiss alpine lake",
            "Relais d'Arpette - Trailhead lodge at the base of the Fenêtre d'Arpette"
        ]
    },
    {
        "id": "tmb-trient",
        "city": "TMB Day 11: Trient",
        "country": "Switzerland",
        "dateLabel": "Jul 1",
        "startMD": 701,
        "endMD": 701,
        "lat": 46.0561,
        "lon": 6.9936,
        "zoom": 13,
        "currency": "CHF",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Fenêtre d'Arpette (2,665 m) or Bovine Route - High pass / panoramic Rhone Valley traverse",
            "Auberge La Grande Ourse, Trient - Pink church and Trient Valley inn"
        ]
    },
    {
        "id": "tmb-boerne",
        "city": "TMB Day 12: Tré-le-Champ",
        "country": "France",
        "dateLabel": "Jul 2",
        "startMD": 702,
        "endMD": 702,
        "lat": 45.9958,
        "lon": 6.9242,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Col de Balme (2,191 m) - Switzerland/France border pass with full Mont Blanc massif panorama",
            "Gîte Auberge la Boerne, Tré-le-Champ - Historic hamlet refuge before final day"
        ]
    },
    {
        "id": "chamonix-finish",
        "city": "Chamonix (Finish TMB & Recover)",
        "country": "France",
        "dateLabel": "Jul 3–4",
        "startMD": 703,
        "endMD": 703,
        "lat": 45.9237,
        "lon": 6.8694,
        "zoom": 13,
        "currency": "EUR",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Lac Blanc & La Flégère - Final TMB balcony traverse overlooking Mont Blanc",
            "Hôtel de l'Arve (Conf: #11M89K) - Retrieve stored city bags, shower & repack"
        ]
    },
    {
        "id": "geneva",
        "city": "Geneva",
        "country": "Switzerland",
        "dateLabel": "Jul 4–7",
        "startMD": 704,
        "endMD": 731,
        "lat": 46.2044,
        "lon": 6.1432,
        "zoom": 13,
        "currency": "CHF",
        "langLabel": "French",
        "voiceCode": "fr-FR",
        "pointsOfInterest": [
            "Jet d'Eau - Iconic 140-meter water fountain in Lake Geneva",
            "Geneva Old Town (Vieille Ville) & St. Pierre Cathedral - Historic cobblestone alleys & scenic tower",
            "Lake Geneva Promenade & Bains des Pâquis - Waterfront walking paths and lake baths",
            "Palais des Nations & Broken Chair - United Nations European headquarters and memorial plaza",
            "CERN Science Gateway - World's leading particle physics research center",
            "Patek Philippe Museum or Reformation Wall - Horology history and Park des Bastions",
            "Geneva Boat Cruise - Scenic lake cruise with views of the Swiss & French Alps"
        ]
    }
];

const DEFAULT_ITINERARY_HTML = "<h3>Phase 1: Central Europe &amp; Adriatic Coast (Jun 2–11)</h3>\n<ul>\n    <li><strong>Wed, Jun 2:</strong> Depart Charlotte (CLT) &rarr; Overnight flight to Budapest (BUD)</li>\n    <li><strong>Thu, Jun 3 &ndash; Sat, Jun 5 (2 nights):</strong> Budapest, Hungary (HUF) &mdash; Stay in <strong>Pest</strong> at <strong>voco Budapest D8 by IHG</strong> (Dorottya utca 8)\n        <br><small><em>Buda (Hilly / Historic):</em> Great to walk/hike around &mdash; head up to Fisherman's Bastion.</small>\n        <br><small><em>Pest (Parliament, Restaurants &amp; Shopping):</em> Nighttime Danube Canal Cruise, St. Stephen's Basilica, Shoes on the Danube Bank, Great Market Hall (must go), Ruin Bars.</small>\n        <br><small><em>Food &amp; Must-Haves:</em> <strong>Mama Goulash</strong> (Dob utca 31) &amp; <strong>Retro L&aacute;ngos</strong> (V&eacute;csey utca 3 / Bajcsy-Zsilinszky &uacute;t 25) &mdash; Cucumber salad, Goulash, Chicken Paprikash, and L&aacute;ngos (cheese, sour cream with garlic).</small></li>\n    <li><strong>Sat, Jun 5 &ndash; Mon, Jun 7 (2 nights):</strong> Vienna, Austria (EUR)\n        <br><small><em>Points of Interest:</em> Sch&ouml;nbrunn Palace, St. Stephen's Cathedral, Belvedere, Hofburg, Naschmarkt</small></li>\n    <li><strong>Mon, Jun 7 &ndash; Wed, Jun 9 (2 nights):</strong> Ljubljana, Slovenia (EUR)\n        <br><small><em>Points of Interest:</em> Ljubljana Castle, Triple Bridge, River Banks, Lake Bled day trip</small></li>\n    <li><strong>Wed, Jun 9 &ndash; Fri, Jun 11 (2 nights):</strong> Pore&#269;, Croatia (EUR)\n        <br><small><em>Points of Interest:</em> Euphrasian Basilica (UNESCO), Pore&#269; Old Town, Waterfront Promenade, Marafor Square</small></li>\n</ul>\n\n<h3>Phase 2: Venice &amp; Northern Italy Road Trip (Jun 11–19)</h3>\n<ul>\n    <li><strong>Fri, Jun 11 &ndash; Sun, Jun 13 (2 nights):</strong> Venice, Italy (EUR) &mdash; Morning high-speed ferry from Pore&#269; (~3h 15m)\n        <br><small><em>Points of Interest:</em> Piazza San Marco, St. Mark's Basilica, Doge's Palace, Grand Canal, Rialto Bridge</small></li>\n    <li><strong>Sun, Jun 13 &ndash; Wed, Jun 16 (3 nights):</strong> Cortina d'Ampezzo, Dolomites (EUR) &mdash; Pick up rental car leaving Venice\n        <br><small><em>Points of Interest:</em> Tre Cime di Lavaredo, Cinque Torri Open-Air Museum, Lago di Braies, Passo Giau</small></li>\n    <li><strong>Wed, Jun 16 &ndash; Thu, Jun 17 (1 night):</strong> Desenzano del Garda, Lake Garda (EUR)\n        <br><small><em>Points of Interest:</em> Sirmione Scaliger Castle &amp; Grotte di Catullo, Desenzano Harbor, Lake Garda Ferry</small></li>\n    <li><strong>Thu, Jun 17 &ndash; Fri, Jun 18 (1 night):</strong> Aosta Valley, Italy (EUR)\n        <br><small><em>Points of Interest:</em> Roman Theater, Arch of Augustus, Aosta Old Town, Gran Paradiso National Park</small></li>\n    <li><strong>Fri, Jun 18 &ndash; Sat, Jun 19 (1 night):</strong> Courmayeur, Italy (EUR)\n        <br><small><em>Points of Interest:</em> Skyway Monte Bianco (Punta Helbronner), Via Roma, Val Ferret &amp; Val Veny</small></li>\n</ul>\n\n<h3>Phase 3: Chamonix &amp; 13-Day Tour du Mont Blanc (Jun 19 &ndash; Jul 4)</h3>\n<ul>\n    <li><strong>Sat, Jun 19 &ndash; Mon, Jun 21 (2 nights):</strong> Chamonix, France &mdash; <strong>H&ocirc;tel de l'Arve</strong> (Conf: <code>#11M89K</code>)\n        <br><small><em>Points of Interest:</em> Aiguille du Midi, Montenvers Mer de Glace, Chamonix Town Center, Le Br&eacute;vent</small></li>\n    <li><strong>Mon, Jun 21 (TMB Day 1):</strong> Start Tour du Mont Blanc &mdash; Les Houches &rarr; Col de Voza &rarr; Refuge</li>\n    <li><strong>Tue, Jun 22 (TMB Day 2):</strong> Refuge de Miage (France)</li>\n    <li><strong>Wed, Jun 23 (TMB Day 3):</strong> Refuge des Pr&eacute;s (France)</li>\n    <li><strong>Thu, Jun 24 (TMB Day 4):</strong> Base Camp Lodge, Bourg-St-Maurice (France)</li>\n    <li><strong>Fri, Jun 25 (TMB Day 5):</strong> Cabane du Combal, Val Veny (Italy)</li>\n    <li><strong>Sat, Jun 26 &ndash; Sun, Jun 27 (TMB Days 6&ndash;7, 2 nights):</strong> Hotel Bouton d'Or, Courmayeur (Italy)</li>\n    <li><strong>Mon, Jun 28 (TMB Day 8):</strong> Rifugio Elena, Val Ferret (Italy)</li>\n    <li><strong>Tue, Jun 29 (TMB Day 9):</strong> H&ocirc;tel Edelweiss, La Fouly (Switzerland)</li>\n    <li><strong>Wed, Jun 30 (TMB Day 10):</strong> Relais d'Arpette, Champex-Lac (Switzerland)</li>\n    <li><strong>Thu, Jul 1 (TMB Day 11):</strong> Auberge La Grande Ourse, Trient (Switzerland)</li>\n    <li><strong>Fri, Jul 2 (TMB Day 12):</strong> G&icirc;te Auberge la Boerne, Tr&eacute;-le-Champ (France)</li>\n    <li><strong>Sat, Jul 3 (TMB Day 13 / Finish, 1 night):</strong> Hike Tr&eacute;-le-Champ &rarr; Chamonix; check back into <strong>H&ocirc;tel de l'Arve</strong> (Conf: <code>#11M89K</code>), retrieve stored city bags, shower &amp; repack.</li>\n</ul>\n\n<h3>Phase 4: Geneva &amp; Return Flight (Jul 4&ndash;7)</h3>\n<ul>\n    <li><strong>Sun, Jul 4 &ndash; Wed, Jul 7 (3 nights):</strong> Geneva, Switzerland (CHF) &mdash; Morning shuttle bus from Chamonix\n        <br><small><em>Points of Interest:</em> Jet d'Eau, Geneva Old Town &amp; St. Pierre Cathedral, Lake Geneva Promenade, Palais des Nations, CERN</small></li>\n    <li><strong>Wed, Jul 7:</strong> Fly Geneva (GVA) &rarr; Charlotte (CLT) &mdash; End of 35-night sabbatical!</li>\n</ul>";
