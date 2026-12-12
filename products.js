// ===== DATENQUELLE – nur recherchierte Angebote =====
// Preise mit checked-Datum wurden am 12.12.2026 auf der Shopseite gelesen. price:null = Produkt existiert im Shop,
// der Preis war nicht auslesbar (Shop lädt Preise per JavaScript) -> "Preis im Shop ansehen". Kein Preis ist geschätzt.
const CATEGORIES=["Griffkraft","Schwingen","Balance","Klettern","Ninja-Spezial","Zubehör"];
const SHOPS={
 "Toroz":{url:"https://toroz.eu/de/shop/",info:"Polnischer Ninja- & OCR-Spezialshop, Lieferung in die EU, Preise inkl. MwSt."},
 "x-climb":{url:"https://www.x-climb.de/ninja-sport",info:"Ninja-Sport-Sortiment (Cali-Cube), 6 € Versand DE, ab 100 € frei"},
 "Cali-Cube":{url:"https://shop.technische-systeme.eu/collections/ninja-sport-zubehoer",info:"Hersteller-Shop der Cali-Cube Ninja-Griffe"}
};
const D="2026-12-12",TZ="https://toroz.eu/de/product/",XC="https://www.x-climb.de/";
const T=(slug,price,note)=>({shop:"Toroz",price,ship:null,url:TZ+slug+"/",checked:D,available:true,note});
const X=(path,note)=>({shop:"x-climb",price:null,ship:6,url:XC+path,checked:null,available:null,note});
const C=(url,note)=>({shop:"Cali-Cube",price:null,ship:null,url,checked:null,available:null,note});
const CCU="https://shop.technische-systeme.eu/products/";
const RAW=[ // [Name, Kategorie, Emoji, Beschreibung, Beliebtheit, Angebote[]]
["Kugelgriff 8 cm (Cannonball Grip)","Griffkraft","⚫","8-cm-Kugel zum Hangeln, wie bei Cannonball Alley.",100,[T("ball-ultra-grip-8-cm",22,"ab, Varianten"),X("klettergriffe/kugel-8cm-klettergriff-hangeltraining-ninja-sport-griffkraft-trainer-ball-grip-strength/a-13301")]],
["Kugelgriff 7 cm (Cannonball Grip)","Griffkraft","⚫","Etwas kleinere Kugel für mehr Griffkraft-Anspruch.",90,[T("ball-ultra-grip-7-cm",21,"ab, Varianten")]],
["Kugelgriff 10 cm","Griffkraft","🔵","Große Kugel für fortgeschrittenes Hangeln.",70,[T("ball-10-cm-ultra-grip",28,"ab, Varianten")]],
["Halbkugel-Griff 17 cm (Globe Grip)","Ninja-Spezial","🌐","Riesiger Halbball-Griff (Globe).",60,[T("ball-giant-ultra-grip-halfball-17-cm",36,"ab, Varianten")]],
["Melone Kugelgriff 14 cm","Ninja-Spezial","🍈","Große Kugel mit 14 cm Durchmesser.",50,[X("klettergriffe/die-melone-kugel-14cm-klettergriff-hangeltraining-ninja-sport-griffkraft-trainer-ball-grip-strength/a-13305")]],
["Nunchaku-Griff","Ninja-Spezial","🥋","Zylindergriff zum Anhängen an Seil oder Kette.",85,[T("nunchako-ultra-grip",27,"1.0, Varianten"),C(CCU+"ninja-obstacle-zubehoer-nunchaku-holz-rundstab-klettergriff-hangeltraining-griffkraft-trainer-grip-strength-cc-zk-201-cali-cube","Holz, Ø 4,5 cm")]],
["Dicker Nunchaku-Griff 2.0","Ninja-Spezial","🥋","Dickere Variante für stärkeren Griff-Anspruch.",55,[T("thick-nunchako-ultra-grip",29,"ab, Varianten")]],
["Scheibengriff / UFO Grip","Ninja-Spezial","🛸","Flache Scheibe zum Festhalten.",75,[T("disc-ultra-grip",28,"Disc 1.0, Varianten"),X("klettergriffe/ufo-30cm-klettergriff-hangeltraining-ninja-sport-griffkraft-trainer-ball-grip-strength/a-13302","UFO 30 cm")]],
["Bananengriff","Griffkraft","🍌","Gebogener Griff für Hangel-Strecken.",65,[T("banana-ultra-grip",27),X("klettergriffe/banane-hangeltraining-ninja-sport-griffkraft-trainer-banana-grip-strength19cm/a-13297","19 cm")]],
["Kegelgriff","Griffkraft","🔺","Konischer Griff, Training für Handkraft.",45,[T("cone-ultra-grip",25,"ab, Varianten")]],
["Käse-Griff","Griffkraft","🧀","Keilförmiger Griff.",40,[T("cheese-ultra-grip",26),X("klettergriffe/der-kaese-klettergriff-hangeltraining-ninja-sport-griffkraft-trainer-piston-grip-strength/a-13310")]],
["Birnen-Griff","Griffkraft","🍐","Birnenform, gut greifbar.",40,[T("pear-ultra-grip",22,"ab, Varianten"),X("klettergriffe/die-birne-klettergriff-hangeltraining-ninja-sport-griffkraft-piston-grip-strength/a-13313")]],
["Stern-Griff","Griffkraft","⭐","Sterngriff für Fingerkraft.",35,[T("star-ultra-grip",25),X("klettergriffe/superstar-klettergriff-hangeltraining-ninja-sport-griffkraft-trainer-stern-grip-strength/a-13311","Superstar")]],
["T-Griff","Griffkraft","🔧","Griff in T-Form.",35,[T("t-grip-ultra-grip",24,"1.0, Varianten")]],
["T-Griffe mit Haken","Schwingen","🪝","T-Griffe mit Haken zum Einhängen.",45,[T("t-grip-with-a-hook",59,"ab, Varianten")]],
["Thor Hammer","Ninja-Spezial","🔨","Hammerförmiger Griff.",30,[T("thor-hammer",55)]],
["Ballleiter (hängende Bälle)","Schwingen","🔴","Hängende Bälle als Hangel-Hindernis.",50,[T("ball-ladder",20,"20–80 € je Variante")]],
["Holzring (Ninja Ring)","Griffkraft","⭕","Holzring 28,7 cm zum Hangeln.",70,[X("ninja-sport/holzring-medium-28-7cm/a-13340","medium"),C(CCU+"ninja-obstacle-zubehoer-ring-scheibe-holzl-klettergriff-hangeltraining-griffkraft-trainer-grip-strength-cc-zk-204-cali-cube","Ring Alien")]],
["Salmon-Ladder-Elemente (2x, 4 Sprossen)","Ninja-Spezial","🐟","Himmelsleiter-Elemente aus Multiplex (Stange nicht enthalten).",95,[X("ninja-sport/2x-himmelsleiter-mit-4-sprossen-salmonladder/a-13346","ohne Stange")]],
["Salmon-Ladder-Stange 135 cm","Ninja-Spezial","➖","Stange für die Himmelsleiter.",60,[X("himmelsleiterstange-regular-135cm-stange-fuer-salmonladder/trainingsboards/a-13352","Regular")]],
["Griptape 5 cm x 4 m","Zubehör","🧻","Griptape für Salmon-Ladder-Stange.",30,[X("griptape-5cm-x-4m-himmelleiterstange-und-ninja-hindernisse/trainingsboards/a-13355")]],
["Steckbrett (Pegboard) Holz","Griffkraft","🔩","Holz-Pegboard, vertikal oder horizontal.",80,[T("peg-board-wood-vertical",179,"vertikal")]],
["Holzstifte für Pegboard","Zubehör","📍","Runde Holzstifte (Pegs).",25,[T("wooden-pegs",5)]],
["Holz-Cliffhanger lang","Ninja-Spezial","🧗","Cliffhanger aus Holz.",45,[T("wooden-cliffhanger-long",150)]],
["Hangel-Leiste (Campusleiste 20 mm)","Griffkraft","🖐️","Leiste zum Hangeln und Fingertraining.",40,[X("klettergriffe/die-leiste-20mm-gerade-campusleiste-fingertraining-hangeltraining-klettergriff-ninja-sport-griffkraft-piston-grip-strength/a-13318")]],
["Trapez-Griff","Griffkraft","➖","Trapezgriff für Hangel-Training.",30,[X("klettergriffe/trapez-klettergriff-hangeltraining-ninja-sport-griffkraft-trainer/a-13299")]],
["Switchboard-Griff","Ninja-Spezial","🔀","Wechselgriff, Hangeltraining.",30,[X("klettergriffe/das-switchboard-hangeltraining-klettergriff-ninja-sport-griffkraft-piston-grip-strength/a-13315")]],
["Vertical Limit Hangleiste","Ninja-Spezial","📏","Hangleiste/Rails für Ninja-Training.",30,[X("ninja-sport/vertical-limit-hangleiste-rails-ninja-warrior/a-13335")]],
["Twisterwirbel (Drehglied)","Schwingen","🌀","Wirbel für drehbare Hindernisse.",30,[X("klettergriffe/twisterwirbel-drehglied-fuer-ninja-obstacles/a-13316")]],
["Karabiner-Haken (350 kg)","Zubehör","🔗","Schraub-Karabiner für Ninja-Geräte.",50,[X("klettergriffe/haken-karabiner-schraubglied-passend-fuer-ninja-sport-geraete-350kg/a-13300","350 kg")]],
["Handschuhe Elite Pro","Zubehör","🧤","Handschuhe für Ninja- und OCR-Training.",30,[T("gloves-elite-pro",29,"ab, Varianten")]],
["Trainingsgriffe-Set Winter","Griffkraft","🎁","Griffe-Set.",20,[T("set-of-training-grips-winter",77,"Angebotspreis")]]
];
const PRODUCTS=RAW.map(([name,cat,emoji,desc,pop,offers])=>({id:name.toLowerCase().replace(/[^a-z0-9]+/g,"-"),name,cat,emoji,desc,pop,offers}));
// Nicht gefunden (kein Spezialshop verifiziert): Flying Bar, Rope Swing, Slackline, Balance-Elemente, Cargo Net, Fallschutzmatten -> bei Bedarf in RAW ergänzen.
