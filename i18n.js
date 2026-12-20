// HAN ana sayfası: çok dilli arayüz (8 dil) ve sol alt bayraklı dil seçici.
(function () {
    "use strict";

    var FLAGS = {
        tr: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#E30A17"/><circle cx="10" cy="8" r="4.2" fill="#fff"/><circle cx="11.1" cy="8" r="3.35" fill="#E30A17"/><polygon points="15.2,8 16.4,8.4 15.65,9.4 15.7,8.1 14.5,7.4 15.8,7.3 16.3,6.1 16.6,7.4 17.8,7.5 16.7,8.2" fill="#fff" transform="translate(-1.3,0)"/></svg>',
        en: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#012169"/><path d="M0 0L24 16M24 0L0 16" stroke="#fff" stroke-width="3"/><path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.5"/><path d="M12 0V16M0 8H24" stroke="#fff" stroke-width="4.4"/><path d="M12 0V16M0 8H24" stroke="#C8102E" stroke-width="2.5"/></svg>',
        de: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#111"/><rect y="5.33" width="24" height="5.34" fill="#DD0000"/><rect y="10.66" width="24" height="5.34" fill="#FFCE00"/></svg>',
        fr: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="8" height="16" fill="#0055A4"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" fill="#EF4135"/></svg>',
        es: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/></svg>',
        ru: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0039A6"/><rect y="10.66" width="24" height="5.34" fill="#D52B1E"/></svg>',
        ja: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/><circle cx="12" cy="8" r="4.5" fill="#BC002D"/></svg>',
        ko: '<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/><g transform="translate(12 8)"><path d="M-3.8 0a3.8 3.8 0 0 1 7.6 0a1.9 1.9 0 0 1-3.8 0a1.9 1.9 0 0 0-3.8 0z" fill="#CD2E3A"/><path d="M3.8 0a3.8 3.8 0 0 1-7.6 0a1.9 1.9 0 0 1 3.8 0a1.9 1.9 0 0 0 3.8 0z" fill="#0047A0"/></g><g stroke="#111" stroke-width="0.9" stroke-linecap="square"><path d="M4.2 4.6l2-2M5 5.4l2-2M5.8 6.2l2-2"/><path d="M16.2 2.6l2 2M17 3.4l2 2M17.8 4.2l2 2"/><path d="M4.2 11.4l2 2M5 10.6l2 2M5.8 9.8l2 2"/><path d="M16.2 13.4l2-2M17 12.6l2-2M17.8 11.8l2-2"/></g></svg>'
    };

    var LANGS = [
        { code: "tr", label: "Türkçe" },
        { code: "en", label: "English" },
        { code: "de", label: "Deutsch" },
        { code: "fr", label: "Français" },
        { code: "es", label: "Español" },
        { code: "ru", label: "Русский" },
        { code: "ja", label: "日本語" },
        { code: "ko", label: "한국어" }
    ];

    var T = {
        tr: {
            docsUrl: "/docs/tr/",
            fabUrl: "/fab.html",
            supportUrl: "/docs/tr/support/",
            navGames: "Oyunlar",
            navDocs: "Dokümanlar",
            navRoadmap: "Yol haritası",
            navConsole: "Konsol",
            navDocsHub: "Dokümantasyon",
            navFabStore: "Fab Mağazası",
            navContact: "İletişim",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "Bursa'da bağımsız bir oyun stüdyosu. Kendi oyunlarımızı geliştiriyor, Unreal Engine için Blueprint dersleri yayınlıyoruz.",
            heroDocBtn: "Dokümanlar",
            heroMoreBtn: "Neler var?",
            padHint: "Tuşlara basın — sesi açın.",
            gamesH2: "Oyunlarımız",
            gamesSub: "Yapım aşamasında.",
            gamesLead: "Görselleri hazır olduğunda paylaşacağız. Kutup ve labirent oyunları Mart 2027 Steam Next Fest'te.",
            g1Small: "İsim yakında · Tasarım aşamasında",
            g1Title: "Co-op kutup oyunu",
            g1Desc: "Dört kişilik co-op: bütün kutbu birlikte eritmeye çalışıyorsunuz.",
            g1When: "Steam Next Fest · Mart 2027",
            g2Small: "İsim yakında",
            g2Title: "Labirent strateji oyunu",
            g2Desc: "Labirentlerin içinde solucan çiftliği kurduğun bir strateji oyunu. FPS, TPS ve stratejik kamerayla oynanır.",
            g2When: "Steam Next Fest · Mart 2027",
            g3Small: "Hayatta kalma",
            g3Title: "Erzurum Remastered",
            g3Desc: "2070'lerin Erzurum'unda geçen, gerçekçi bir hayatta kalma oyunu.",
            g3When: "Tarih yakında",
            g4Small: "İsim yakında",
            g4Title: "Uzay oyunu",
            g4Desc: "Yapım aşamasında bir uzay oyunu. Ayrıntılar yakında.",
            g4When: "Yaz 2027",
            earlyTitle: "İlk projelerimiz",
            earlySub: "Öğrenme ve deneme projeleri. Steam sayfaları açık, demoları yok.",
            barzakhSub: "Atmosferik bulmaca macerası",
            truckSub: "Araç savaşlı hayatta kalma",
            steamPage: "Steam sayfası ↗",
            docsH2: "Dokümanlar",
            docsSub: "Dersler ve kılavuzlar.",
            docsLead: "Unreal Engine Blueprint dersleri ve Fab ürün kılavuzları.",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "HAN Dokümantasyon Merkezi",
            docWideDesc: "100 Temel Blueprint Node serisi, Fab ürün kılavuzları ve tarayıcı içi Blueprint Kodlayıcı.",
            docWideCta: "Dokümanları aç",
            fabWideKicker: "FAB MARKETPLACE · CANLI KATALOG",
            fabWideTitle: "HAN Fab Ürünleri",
            fabWideDesc: "Unreal Engine, Blender ve Unity için geliştirdiğimiz güncel eklentiler, kitler ve 3D paketler.",
            fabWideCta: "Fab ürünlerini gör",
            fabStripSub: "Fab mağazasındaki güncel ürünler.",
            fabStripAll: "Tüm ürünler →",
            ytSub: "Kanalın son videoları.",
            ytAll: "Tüm videolar ↗",
            mapH2: "Yol haritası",
            mapSub: "Tek bir yol değil, ayrılan rotalar.",
            mapLead: "Haritayı sürükleyip çevirin; oyunlara ve gizemli duraklara tıklayın.",
            mapBadgeFrom: "HAN Stüdyo",
            mapBadgeTo: "→ Oyunlar ve gizli rotalar",
            hereTitle: "Buradasınız",
            conH2: "Diskte ne var?",
            conSub: "Şu an geliştirdiğimiz oyunlar.",
            conLead: "Diske tıklayın; oklarla diğer oyunlara geçin.",
            discTip: "Diske tıklayın",
            vHint: "Sürükleyerek çevirin · ← → diğer disk · Esc kapat",
            footGames: "Oyunlar",
            footTeam: "Ekip",
            footPitch: "Pitch",
            footFab: "Fab",
            footDocs: "Dokümanlar",
            footPrivacy: "Gizlilik",
            footTerms: "Şartlar",
            langAria: "Dil seç",
            stops: {
                start: { label: "HAN Stüdyo", sub: "Bursa", small: "Başlangıç", title: "HAN Stüdyo, Bursa", text: "Stüdyomuz Bursa'da açıldı. Tüm yollar buradan ayrılıyor.", when: "Bursa", step: "Ana rota" },
                barzakh: { label: "Barzakh", sub: "Steam sayfası", small: "Ayrılan yol · Oyun", title: "Barzakh: Star Gardener", text: "Atmosferik bulmaca macerası. Steam sayfası yayında.", when: "Steam'de", step: "Kuzey kolu", linkLabel: "Steam sayfası" },
                truckup: { label: "Truck Up", sub: "Steam sayfası", small: "Ayrılan yol · Oyun", title: "Truck Up: Catch Me If You Can", text: "Araç savaşlı hayatta kalma oyunu. Steam sayfası yayında.", when: "Steam'de", step: "Güney kolu", linkLabel: "Steam sayfası" },
                nextfest: { label: "Steam Next Fest", sub: "Mart 2027", small: "Sıradaki", title: "Steam Next Fest", text: "Co-op kutup oyunu ve labirent strateji oyunu birlikte.", when: "Mart 2027", step: "Ana rota" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "Sonraki oyun", title: "Erzurum Remastered", text: "2070'lerin Erzurum'unda geçen, gerçekçi bir hayatta kalma oyunu. Çıkış tarihi şimdilik gizli.", when: "??.??.202?", step: "Ana rota" },
                mnorth: { label: "Gizemli ürün", sub: "??.??.202?", small: "Gizemli ürün", title: "Proje ???", text: "Ayrı bir yoldan büyüyen, henüz duyurulmamış bir HAN ürünü. Zamanı gelince bu durak açılacak.", when: "??.??.202?", step: "Gizli kol" },
                meast: { label: "Proje ???", sub: "Tarih gizli", small: "Gizemli ürün", title: "Kod adı: ???", text: "Oyunların yanında hazırlanan duyurulmamış bir ürün. Tarih ve ayrıntılar şimdilik gizli.", when: "Tarih gizli", step: "Doğu kolu" },
                space: { label: "Uzay oyunu", sub: "Yaz 2027", small: "Sonraki oyun", title: "Uzay oyunu", text: "Yapım aşamasında bir uzay oyunu. İsmi ve ayrıntıları yakında.", when: "Yaz 2027", step: "Ana rota" },
                goal: { label: "???", sub: "??.??.20??", small: "Gizemli durak", title: "??? · Büyük Proje", text: "Yolun ilerisinde bekleyen, adı ve tarihi şimdilik gizli tutulan büyük proje.", when: "??.??.20??", step: "Bilinmeyen hedef" }
            },
            pois: {
                ev: { label: "Ev", small: "Önemli yer", title: "Ev", text: "Gece mesailerinin yapıldığı yer. Kahve makinesi hiç kapanmaz.", when: "Ev", step: "Önemli yer" },
                studyo: { label: "HAN Stüdyo", small: "Bugün", title: "HAN Stüdyo", text: "Bugünkü stüdyomuz. Yol haritası buradan başlıyor.", when: "Bursa", step: "Bugün" },
                ulucami: { label: "Ulu Cami", small: "Bursa'dan selam", title: "Ulu Cami", text: "Bursa'nın simgesi. Stüdyomuzun şehrine selam olsun.", when: "Cami", step: "Bursa'dan selam" },
                cami1: { label: "Mahalle camisi", small: "Cami", title: "Mahalle camisi", text: "Ezan vakti mola verilir.", when: "Cami", step: "Cami" },
                cami2: { label: "Mahalle camisi", small: "Cami", title: "Mahalle camisi", text: "Şehrin kuzeyinde kısa bir mola yeri.", when: "Cami", step: "Cami" },
                kebap: { label: "İskenderci", small: "Dükkân", title: "İskenderci", text: "Bursa'dayız, olmazsa olmaz. Lansman yemekleri burada.", when: "Açık", step: "Dükkân" },
                cay: { label: "Çay ocağı", small: "Dükkân", title: "Çay ocağı", text: "Sınırsız çay. Toplantıların yarısı burada yapılır.", when: "Açık", step: "Dükkân" },
                yatirimci: { label: "Yatırımcı dükkânı", small: "Dükkân", title: "Yatırımcı dükkânı", text: "Oyunlarımıza yatırım yapmak isteyenler için kapı açık.", when: "Açık", step: "Dükkân", linkLabel: "Pitch'e git" },
                fab: { label: "Fab Market", small: "Dükkân", title: "Fab Market", text: "Unreal Engine ve Unity araçlarımız: Tiny Mover Kit, GraphKit, BodycamKit, Blood for GASP ve Mover Bodycam Shooter Kit.", when: "Açık", step: "Dükkân", linkLabel: "Ürünlere bak" },
                kutuphane: { label: "Dokümantasyon kütüphanesi", small: "Kütüphane", title: "Dokümantasyon kütüphanesi", text: "Blueprint dersleri ve Fab ürünlerimizin kılavuzları.", when: "Açık", step: "Kütüphane", linkLabel: "Dokümanlara git" },
                bug: { label: "Bug tamircisi", small: "Servis", title: "Bug tamircisi", text: "7/24 açık. Hata bildirimleri kabul edilir.", when: "7/24", step: "Servis", linkLabel: "Destek" },
                ekip: { label: "Ekip lokali", small: "Ekip", title: "Ekip lokali", text: "Oyunları yapan ekip burada toplanıyor.", when: "Ekip", step: "Ekip", linkLabel: "Ekibi tanı" },
                solucan: { label: "Solucan çiftliği", small: "Oyun", title: "Solucan çiftliği", text: "Labirent strateji oyunumuzdan bir köşe: labirentin içinde bir solucan çiftliği.", when: "Mart 2027", step: "Oyun" },
                buz: { label: "Buz pisti", small: "Oyun", title: "Buz pisti", text: "Co-op kutup oyunumuz için ısınma turu.", when: "Mart 2027", step: "Oyun" }
            }
        },
        en: {
            docsUrl: "/docs/",
            fabUrl: "/en/fab.html",
            supportUrl: "/docs/support/",
            navGames: "Games",
            navDocs: "Docs",
            navRoadmap: "Roadmap",
            navConsole: "Console",
            navDocsHub: "Documentation",
            navFabStore: "Fab Store",
            navContact: "Contact",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "An independent game studio in Bursa. We make our own games and publish Blueprint lessons for Unreal Engine.",
            heroDocBtn: "Docs",
            heroMoreBtn: "See more",
            padHint: "Press the buttons — sound on.",
            gamesH2: "Our games",
            gamesSub: "In development.",
            gamesLead: "We will share visuals when they are ready. The polar and maze games at Steam Next Fest, March 2027.",
            g1Small: "Name coming soon · In design",
            g1Title: "Co-op polar game",
            g1Desc: "Four-player co-op: together you try to melt the entire pole.",
            g1When: "Steam Next Fest · March 2027",
            g2Small: "Name coming soon",
            g2Title: "Maze strategy game",
            g2Desc: "A strategy game where you build a worm farm inside mazes. Played in FPS, TPS and a strategic camera.",
            g2When: "Steam Next Fest · March 2027",
            g3Small: "Survival",
            g3Title: "Erzurum Remastered",
            g3Desc: "A realistic survival game set in Erzurum in the 2070s.",
            g3When: "Date TBA",
            g4Small: "Name coming soon",
            g4Title: "Space game",
            g4Desc: "A space game in development. Details coming soon.",
            g4When: "Summer 2027",
            earlyTitle: "Our first projects",
            earlySub: "Learning and practice projects. Their Steam pages are live; there are no demos.",
            barzakhSub: "Atmospheric puzzle adventure",
            truckSub: "Vehicle combat survival",
            steamPage: "Steam page ↗",
            docsH2: "Docs",
            docsSub: "Lessons and guides.",
            docsLead: "Unreal Engine Blueprint lessons and Fab product guides.",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "HAN Documentation Hub",
            docWideDesc: "100 Essential Blueprint Nodes series, Fab product manuals and the in-browser Blueprint Sandbox.",
            docWideCta: "Open docs",
            fabWideKicker: "FAB MARKETPLACE · LIVE CATALOG",
            fabWideTitle: "HAN Fab Products",
            fabWideDesc: "Live plugins, kits and 3D asset packs we publish for Unreal Engine, Blender and Unity.",
            fabWideCta: "Browse Fab products",
            fabStripSub: "Live listings from our Fab store.",
            fabStripAll: "All products →",
            ytSub: "Latest videos from the channel.",
            ytAll: "All videos ↗",
            mapH2: "Roadmap",
            mapSub: "Not a single path, but branching routes.",
            mapLead: "Drag and turn the map; click the games and mystery stops.",
            mapBadgeFrom: "HAN Studio",
            mapBadgeTo: "→ Games & hidden routes",
            hereTitle: "You are here",
            conH2: "What's in the disc?",
            conSub: "The games we are making now.",
            conLead: "Click the disc; use the arrows to see the other games.",
            discTip: "Click the disc",
            vHint: "Drag to turn · ← → other disc · Esc to close",
            footGames: "Games",
            footTeam: "Team",
            footPitch: "Pitch",
            footFab: "Fab",
            footDocs: "Docs",
            footPrivacy: "Privacy",
            footTerms: "Terms",
            langAria: "Select language",
            stops: {
                start: { label: "HAN Studio", sub: "Bursa", small: "Start", title: "HAN Studio, Bursa", text: "Our studio opened in Bursa. All routes branch out from here.", when: "Bursa", step: "Main route" },
                barzakh: { label: "Barzakh", sub: "Steam page", small: "Side route · Game", title: "Barzakh: Star Gardener", text: "Atmospheric puzzle adventure. Steam page is live.", when: "On Steam", step: "North branch", linkLabel: "Steam page" },
                truckup: { label: "Truck Up", sub: "Steam page", small: "Side route · Game", title: "Truck Up: Catch Me If You Can", text: "Vehicle combat survival game. Steam page is live.", when: "On Steam", step: "South branch", linkLabel: "Steam page" },
                nextfest: { label: "Steam Next Fest", sub: "March 2027", small: "Next", title: "Steam Next Fest", text: "The co-op polar game and the maze strategy game, together.", when: "March 2027", step: "Main route" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "Next game", title: "Erzurum Remastered", text: "A realistic survival game set in Erzurum in the 2070s. Release date kept under wraps for now.", when: "??.??.202?", step: "Main route" },
                mnorth: { label: "Mystery product", sub: "??.??.202?", small: "Mystery product", title: "Project ???", text: "An unannounced HAN product growing along its own path. This stop will open when the time is right.", when: "??.??.202?", step: "Hidden branch" },
                meast: { label: "Project ???", sub: "Date classified", small: "Mystery product", title: "Codename: ???", text: "An unannounced product taking shape alongside our games. Date and details remain classified for now.", when: "Date classified", step: "East branch" },
                space: { label: "Space game", sub: "Summer 2027", small: "Next game", title: "Space game", text: "A space game in development. Name and details coming soon.", when: "Summer 2027", step: "Main route" },
                goal: { label: "???", sub: "??.??.20??", small: "Mystery stop", title: "??? · Major Project", text: "A major project waiting further down the road — title and date kept under wraps for now.", when: "??.??.20??", step: "Unknown destination" }
            },
            pois: {
                ev: { label: "Home", small: "Landmark", title: "Home", text: "Where the late-night shifts happen. The coffee machine never turns off.", when: "Home", step: "Landmark" },
                studyo: { label: "HAN Studio", small: "Today", title: "HAN Studio", text: "Our studio today. The roadmap starts here.", when: "Bursa", step: "Today" },
                ulucami: { label: "Grand Mosque", small: "Greetings from Bursa", title: "Grand Mosque", text: "The symbol of Bursa, our studio's home town.", when: "Mosque", step: "Greetings from Bursa" },
                cami1: { label: "Neighbourhood mosque", small: "Mosque", title: "Neighbourhood mosque", text: "A short break at prayer time.", when: "Mosque", step: "Mosque" },
                cami2: { label: "Neighbourhood mosque", small: "Mosque", title: "Neighbourhood mosque", text: "A quiet break on the north side of town.", when: "Mosque", step: "Mosque" },
                kebap: { label: "Iskender house", small: "Shop", title: "Iskender house", text: "We are in Bursa, so this is a must. Launch dinners happen here.", when: "Open", step: "Shop" },
                cay: { label: "Tea house", small: "Shop", title: "Tea house", text: "Bottomless tea. Half of our meetings happen here.", when: "Open", step: "Shop" },
                yatirimci: { label: "Investor shop", small: "Shop", title: "Investor shop", text: "The door is open for anyone who wants to invest in our games.", when: "Open", step: "Shop", linkLabel: "See the pitch" },
                fab: { label: "Fab Market", small: "Shop", title: "Fab Market", text: "Our Unreal Engine & Unity tools: Tiny Mover Kit, GraphKit, BodycamKit, Blood for GASP and Mover Bodycam Shooter Kit.", when: "Open", step: "Shop", linkLabel: "See the products" },
                kutuphane: { label: "Documentation library", small: "Library", title: "Documentation library", text: "Blueprint lessons and the guides for our Fab products.", when: "Open", step: "Library", linkLabel: "Go to the docs" },
                bug: { label: "Bug repair shop", small: "Service", title: "Bug repair shop", text: "Open 24/7. Bug reports welcome.", when: "24/7", step: "Service", linkLabel: "Support" },
                ekip: { label: "Team lounge", small: "Team", title: "Team lounge", text: "Where the team behind the games gets together.", when: "Team", step: "Team", linkLabel: "Meet the team" },
                solucan: { label: "Worm farm", small: "Game", title: "Worm farm", text: "A corner of our maze strategy game: a worm farm inside the maze.", when: "March 2027", step: "Game" },
                buz: { label: "Ice rink", small: "Game", title: "Ice rink", text: "A warm-up lap for our co-op polar game.", when: "March 2027", step: "Game" }
            }
        },
        de: {
            docsUrl: "/docs/",
            fabUrl: "/en/fab.html",
            supportUrl: "/docs/support/",
            navGames: "Spiele",
            navDocs: "Docs",
            navRoadmap: "Roadmap",
            navConsole: "Konsole",
            navDocsHub: "Dokumentation",
            navFabStore: "Fab Store",
            navContact: "Kontakt",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "Ein unabhängiges Spielestudio in Bursa. Wir entwickeln eigene Spiele und veröffentlichen Unreal-Engine-Blueprint-Lektionen.",
            heroDocBtn: "Docs",
            heroMoreBtn: "Mehr dazu",
            padHint: "Tasten drücken — Ton an.",
            gamesH2: "Unsere Spiele",
            gamesSub: "In Entwicklung.",
            gamesLead: "Sobald die Bilder fertig sind, teilen wir sie. Polar- und Labyrinthspiel beim Steam Next Fest im März 2027.",
            g1Small: "Name folgt · In Planung",
            g1Title: "Co-op-Polarspiel",
            g1Desc: "Vier-Spieler-Koop: Gemeinsam versucht ihr, den gesamten Pol zu schmelzen.",
            g1When: "Steam Next Fest · März 2027",
            g2Small: "Name folgt",
            g2Title: "Labyrinth-Strategiespiel",
            g2Desc: "Ein Strategiespiel, in dem du eine Wurmfarm in Labyrinthen aufbaust — spielbar in FPS, TPS und Strategiekamera.",
            g2When: "Steam Next Fest · März 2027",
            g3Small: "Survival",
            g3Title: "Erzurum Remastered",
            g3Desc: "Ein realistisches Survival-Spiel im Erzurum der 2070er Jahre.",
            g3When: "Termin folgt",
            g4Small: "Name folgt",
            g4Title: "Weltraumspiel",
            g4Desc: "Ein Weltraumspiel in Entwicklung. Details folgen bald.",
            g4When: "Sommer 2027",
            earlyTitle: "Unsere ersten Projekte",
            earlySub: "Lern- und Übungsprojekte. Steam-Seiten sind online, ohne Demos.",
            barzakhSub: "Atmosphärisches Rätsel-Abenteuer",
            truckSub: "Fahrzeugkampf-Survival",
            steamPage: "Steam-Seite ↗",
            docsH2: "Docs",
            docsSub: "Lektionen & Guides.",
            docsLead: "Unreal-Engine-Blueprint-Lektionen und Fab-Produkthandbücher.",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "HAN Dokumentationszentrum",
            docWideDesc: "100 zentrale Blueprint-Nodes, Fab-Produkthandbücher und die Blueprint-Sandbox im Browser.",
            docWideCta: "Docs öffnen",
            fabWideKicker: "FAB MARKETPLACE · LIVE-KATALOG",
            fabWideTitle: "HAN Fab-Produkte",
            fabWideDesc: "Aktuelle Plugins, Kits und 3D-Pakete für Unreal Engine, Blender und Unity.",
            fabWideCta: "Fab-Produkte ansehen",
            fabStripSub: "Aktuelle Produkte aus unserem Fab-Store.",
            fabStripAll: "Alle Produkte →",
            ytSub: "Neueste Videos vom Kanal.",
            ytAll: "Alle Videos ↗",
            mapH2: "Roadmap",
            mapSub: "Nicht nur ein Weg, sondern verzweigte Routen.",
            mapLead: "Karte ziehen und drehen; Spiele und geheime Stationen anklicken.",
            mapBadgeFrom: "HAN Studio",
            mapBadgeTo: "→ Spiele & geheime Routen",
            hereTitle: "Du bist hier",
            conH2: "Was ist auf der Disc?",
            conSub: "Die Spiele, an denen wir arbeiten.",
            conLead: "Disc anklicken; mit den Pfeilen zu weiteren Spielen wechseln.",
            discTip: "Disc anklicken",
            vHint: "Zum Drehen ziehen · ← → nächste Disc · Esc schließen",
            footGames: "Spiele",
            footTeam: "Team",
            footPitch: "Pitch",
            footFab: "Fab",
            footDocs: "Docs",
            footPrivacy: "Datenschutz",
            footTerms: "AGB",
            langAria: "Sprache wählen",
            stops: {
                start: { label: "HAN Studio", sub: "Bursa", small: "Start", title: "HAN Studio, Bursa", text: "Unser Studio startete in Bursa. Von hier verzweigen sich alle Wege.", when: "Bursa", step: "Hauptroute" },
                barzakh: { label: "Barzakh", sub: "Steam-Seite", small: "Seitenweg · Spiel", title: "Barzakh: Star Gardener", text: "Atmosphärisches Rätsel-Abenteuer. Die Steam-Seite ist online.", when: "Auf Steam", step: "Nordzweig", linkLabel: "Steam-Seite" },
                truckup: { label: "Truck Up", sub: "Steam-Seite", small: "Seitenweg · Spiel", title: "Truck Up: Catch Me If You Can", text: "Fahrzeugkampf-Survival. Die Steam-Seite ist online.", when: "Auf Steam", step: "Südzweig", linkLabel: "Steam-Seite" },
                nextfest: { label: "Steam Next Fest", sub: "März 2027", small: "Als Nächstes", title: "Steam Next Fest", text: "Das Co-op-Polarspiel und das Labyrinth-Strategiespiel zusammen.", when: "März 2027", step: "Hauptroute" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "Nächstes Spiel", title: "Erzurum Remastered", text: "Ein realistisches Survival-Spiel im Erzurum der 2070er Jahre. Termin bleibt geheim.", when: "??.??.202?", step: "Hauptroute" },
                mnorth: { label: "Geheimes Produkt", sub: "??.??.202?", small: "Geheimes Produkt", title: "Projekt ???", text: "Ein unangekündigtes HAN-Produkt auf eigenem Weg. Wird enthüllt, wenn es soweit ist.", when: "??.??.202?", step: "Geheimzweig" },
                meast: { label: "Projekt ???", sub: "Termin geheim", small: "Geheimes Produkt", title: "Codename: ???", text: "Ein unangekündigtes Produkt neben unseren Spielen. Datum und Details bleiben geheim.", when: "Termin geheim", step: "Ostzweig" },
                space: { label: "Weltraumspiel", sub: "Sommer 2027", small: "Nächstes Spiel", title: "Weltraumspiel", text: "Ein Weltraumspiel in Entwicklung. Name und Details folgen bald.", when: "Sommer 2027", step: "Hauptroute" },
                goal: { label: "???", sub: "??.??.20??", small: "Geheimes Ziel", title: "??? · Großprojekt", text: "Ein großes Projekt weiter vorn auf der Route — Titel und Datum bleiben geheim.", when: "??.??.20??", step: "Unbekanntes Ziel" }
            },
            pois: {
                ev: { label: "Zuhause", small: "Ort", title: "Zuhause", text: "Hier laufen die Nachtschichten. Die Kaffeemaschine geht nie aus.", when: "Zuhause", step: "Ort" },
                studyo: { label: "HAN Studio", small: "Heute", title: "HAN Studio", text: "Unser heutiges Studio. Hier beginnt die Roadmap.", when: "Bursa", step: "Heute" },
                ulucami: { label: "Große Moschee", small: "Grüße aus Bursa", title: "Große Moschee", text: "Das Wahrzeichen unserer Heimatstadt Bursa.", when: "Moschee", step: "Grüße aus Bursa" },
                cami1: { label: "Nachbarschaftsmoschee", small: "Moschee", title: "Nachbarschaftsmoschee", text: "Eine kurze Pause zur Gebetszeit.", when: "Moschee", step: "Moschee" },
                cami2: { label: "Nachbarschaftsmoschee", small: "Moschee", title: "Nachbarschaftsmoschee", text: "Ein ruhiger Halt im Norden der Stadt.", when: "Moschee", step: "Moschee" },
                kebap: { label: "Iskender-Haus", small: "Lokal", title: "Iskender-Haus", text: "In Bursa ein Muss. Hier feiern wir Releases.", when: "Offen", step: "Lokal" },
                cay: { label: "Teehaus", small: "Lokal", title: "Teehaus", text: "Endlos Tee. Die Hälfte unserer Meetings findet hier statt.", when: "Offen", step: "Lokal" },
                yatirimci: { label: "Investoren-Büro", small: "Büro", title: "Investoren-Büro", text: "Unsere Tür steht offen für Partner und Investoren.", when: "Offen", step: "Büro", linkLabel: "Zum Pitch" },
                fab: { label: "Fab Market", small: "Shop", title: "Fab Market", text: "Unsere Unreal-Engine-Tools: GraphKit, BodycamKit, Blood for GASP und Mover Bodycam Shooter Kit.", when: "Offen", step: "Shop", linkLabel: "Produkte ansehen" },
                kutuphane: { label: "Dokumentations-Bibliothek", small: "Bibliothek", title: "Dokumentations-Bibliothek", text: "Blueprint-Lektionen und Handbücher für unsere Fab-Produkte.", when: "Offen", step: "Bibliothek", linkLabel: "Zu den Docs" },
                bug: { label: "Bug-Werkstatt", small: "Service", title: "Bug-Werkstatt", text: "Rund um die Uhr offen. Fehlerberichte willkommen.", when: "24/7", step: "Service", linkLabel: "Support" },
                ekip: { label: "Team-Lounge", small: "Team", title: "Team-Lounge", text: "Hier trifft sich das Team hinter den Spielen.", when: "Team", step: "Team", linkLabel: "Team ansehen" },
                solucan: { label: "Wurmfarm", small: "Spiel", title: "Wurmfarm", text: "Ein Einblick in unser Labyrinth-Strategiespiel.", when: "März 2027", step: "Spiel" },
                buz: { label: "Eisbahn", small: "Spiel", title: "Eisbahn", text: "Eine Aufwärmrunde für unser Co-op-Polarspiel.", when: "März 2027", step: "Spiel" }
            }
        },
        fr: {
            docsUrl: "/docs/",
            fabUrl: "/en/fab.html",
            supportUrl: "/docs/support/",
            navGames: "Jeux",
            navDocs: "Docs",
            navRoadmap: "Feuille de route",
            navConsole: "Console",
            navDocsHub: "Documentation",
            navFabStore: "Boutique Fab",
            navContact: "Contact",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "Un studio indépendant à Bursa. Nous créons nos propres jeux et publions des cours Blueprint pour Unreal Engine.",
            heroDocBtn: "Docs",
            heroMoreBtn: "Découvrir",
            padHint: "Appuyez sur les boutons — activez le son.",
            gamesH2: "Nos jeux",
            gamesSub: "En développement.",
            gamesLead: "Nous partagerons les visuels dès qu'ils seront prêts. Les jeux polaire et labyrinthe au Steam Next Fest en mars 2027.",
            g1Small: "Titre bientôt · En conception",
            g1Title: "Jeu polaire co-op",
            g1Desc: "Co-op à quatre : ensemble, vous tentez de faire fondre tout le pôle.",
            g1When: "Steam Next Fest · Mars 2027",
            g2Small: "Titre bientôt",
            g2Title: "Jeu de stratégie labyrinthe",
            g2Desc: "Construisez une ferme de vers dans des labyrinthes. Jouable en FPS, TPS et vue stratégique.",
            g2When: "Steam Next Fest · Mars 2027",
            g3Small: "Survie",
            g3Title: "Erzurum Remastered",
            g3Desc: "Un jeu de survie réaliste se déroulant à Erzurum dans les années 2070.",
            g3When: "Date à venir",
            g4Small: "Titre bientôt",
            g4Title: "Jeu spatial",
            g4Desc: "Un jeu spatial en cours de développement. Détails bientôt.",
            g4When: "Été 2027",
            earlyTitle: "Nos premiers projets",
            earlySub: "Projets d'apprentissage. Pages Steam en ligne, sans démo.",
            barzakhSub: "Aventure énigme atmosphérique",
            truckSub: "Survie et combat de véhicules",
            steamPage: "Page Steam ↗",
            docsH2: "Docs",
            docsSub: "Cours et guides.",
            docsLead: "Cours Blueprint Unreal Engine et guides des produits Fab.",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "Centre de documentation HAN",
            docWideDesc: "Série 100 Blueprint Nodes, guides des produits Fab et Blueprint Sandbox dans le navigateur.",
            docWideCta: "Ouvrir les docs",
            fabWideKicker: "FAB MARKETPLACE · CATALOGUE LIVE",
            fabWideTitle: "Produits Fab HAN",
            fabWideDesc: "Plugins, kits et packs 3D actuels publiés pour Unreal Engine, Blender et Unity.",
            fabWideCta: "Voir les produits Fab",
            fabStripSub: "Produits actuels de notre boutique Fab.",
            fabStripAll: "Tous les produits →",
            ytSub: "Dernières vidéos de la chaîne.",
            ytAll: "Toutes les vidéos ↗",
            mapH2: "Feuille de route",
            mapSub: "Pas un seul chemin, mais des routes ramifiées.",
            mapLead: "Faites glisser et pivoter la carte ; cliquez sur les jeux et étapes mystères.",
            mapBadgeFrom: "HAN Studio",
            mapBadgeTo: "→ Jeux et routes secrètes",
            hereTitle: "Vous êtes ici",
            conH2: "Sur le disque",
            conSub: "Les jeux en cours de création.",
            conLead: "Cliquez sur le disque ; utilisez les flèches pour parcourir les jeux.",
            discTip: "Cliquer sur le disque",
            vHint: "Glisser pour tourner · ← → autre disque · Échap fermer",
            footGames: "Jeux",
            footTeam: "Équipe",
            footPitch: "Pitch",
            footFab: "Fab",
            footDocs: "Docs",
            footPrivacy: "Confidentialité",
            footTerms: "Conditions",
            langAria: "Choisir la langue",
            stops: {
                start: { label: "HAN Studio", sub: "Bursa", small: "Départ", title: "HAN Studio, Bursa", text: "Notre studio a ouvert à Bursa. Toutes les routes partent d'ici.", when: "Bursa", step: "Route principale" },
                barzakh: { label: "Barzakh", sub: "Page Steam", small: "Voie annexe · Jeu", title: "Barzakh: Star Gardener", text: "Aventure énigme atmosphérique. La page Steam est en ligne.", when: "Sur Steam", step: "Branche nord", linkLabel: "Page Steam" },
                truckup: { label: "Truck Up", sub: "Page Steam", small: "Voie annexe · Jeu", title: "Truck Up: Catch Me If You Can", text: "Survie et combat de véhicules. La page Steam est en ligne.", when: "Sur Steam", step: "Branche sud", linkLabel: "Page Steam" },
                nextfest: { label: "Steam Next Fest", sub: "Mars 2027", small: "À venir", title: "Steam Next Fest", text: "Le jeu polaire co-op et le jeu de stratégie labyrinthe ensemble.", when: "Mars 2027", step: "Route principale" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "Prochain jeu", title: "Erzurum Remastered", text: "Jeu de survie réaliste dans l'Erzurum des années 2070. Date secrète.", when: "??.??.202?", step: "Route principale" },
                mnorth: { label: "Produit mystère", sub: "??.??.202?", small: "Produit mystère", title: "Projet ???", text: "Un produit HAN non annoncé sur sa propre voie. Révélation au moment venu.", when: "??.??.202?", step: "Branche secrète" },
                meast: { label: "Projet ???", sub: "Date secrète", small: "Produit mystère", title: "Nom de code : ???", text: "Un produit non annoncé aux côtés de nos jeux. Date et détails gardés secrets.", when: "Date secrète", step: "Branche est" },
                space: { label: "Jeu spatial", sub: "Été 2027", small: "Prochain jeu", title: "Jeu spatial", text: "Un jeu spatial en développement. Nom et détails bientôt.", when: "Été 2027", step: "Route principale" },
                goal: { label: "???", sub: "??.??.20??", small: "Étape mystère", title: "??? · Grand Projet", text: "Un grand projet plus loin sur la route — titre et date encore secrets.", when: "??.??.20??", step: "Destination inconnue" }
            },
            pois: {
                ev: { label: "Maison", small: "Lieu", title: "Maison", text: "Là où se font les nuits blanches. La cafetière ne s'arrête jamais.", when: "Maison", step: "Lieu" },
                studyo: { label: "HAN Studio", small: "Aujourd'hui", title: "HAN Studio", text: "Notre studio aujourd'hui. La feuille de route commence ici.", when: "Bursa", step: "Aujourd'hui" },
                ulucami: { label: "Grande Mosquée", small: "Salut de Bursa", title: "Grande Mosquée", text: "Le symbole de Bursa, la ville de notre studio.", when: "Mosquée", step: "Salut de Bursa" },
                cami1: { label: "Mosquée de quartier", small: "Mosquée", title: "Mosquée de quartier", text: "Une courte pause à l'heure de la prière.", when: "Mosquée", step: "Mosquée" },
                cami2: { label: "Mosquée de quartier", small: "Mosquée", title: "Mosquée de quartier", text: "Une halte calme au nord de la ville.", when: "Mosquée", step: "Mosquée" },
                kebap: { label: "Maison Iskender", small: "Boutique", title: "Maison Iskender", text: "Nous sommes à Bursa, c'est incontournable. Nos dîners de lancement.", when: "Ouvert", step: "Boutique" },
                cay: { label: "Salon de thé", small: "Boutique", title: "Salon de thé", text: "Thé à volonté. La moitié de nos réunions ont lieu ici.", when: "Ouvert", step: "Boutique" },
                yatirimci: { label: "Espace investisseurs", small: "Boutique", title: "Espace investisseurs", text: "La porte est ouverte à ceux qui veulent investir dans nos jeux.", when: "Ouvert", step: "Boutique", linkLabel: "Voir le pitch" },
                fab: { label: "Fab Market", small: "Boutique", title: "Fab Market", text: "Nos outils Unreal Engine : GraphKit, BodycamKit, Blood for GASP et Mover Bodycam Shooter Kit.", when: "Ouvert", step: "Boutique", linkLabel: "Voir les produits" },
                kutuphane: { label: "Bibliothèque docs", small: "Bibliothèque", title: "Bibliothèque docs", text: "Cours Blueprint et guides de nos produits Fab.", when: "Ouvert", step: "Bibliothèque", linkLabel: "Ouvrir les docs" },
                bug: { label: "Atelier bugs", small: "Service", title: "Atelier bugs", text: "Ouvert 24/7. Rapports de bugs bienvenus.", when: "24/7", step: "Service", linkLabel: "Support" },
                ekip: { label: "Club équipe", small: "Équipe", title: "Club équipe", text: "Là où l'équipe derrière les jeux se rassemble.", when: "Équipe", step: "Équipe", linkLabel: "Voir l'équipe" },
                solucan: { label: "Ferme de vers", small: "Jeu", title: "Ferme de vers", text: "Un aperçu de notre jeu de stratégie labyrinthe.", when: "Mars 2027", step: "Jeu" },
                buz: { label: "Patinoire", small: "Jeu", title: "Patinoire", text: "Échauffement pour notre jeu polaire co-op.", when: "Mars 2027", step: "Jeu" }
            }
        },
        es: {
            docsUrl: "/docs/",
            fabUrl: "/en/fab.html",
            supportUrl: "/docs/support/",
            navGames: "Juegos",
            navDocs: "Docs",
            navRoadmap: "Hoja de ruta",
            navConsole: "Consola",
            navDocsHub: "Documentación",
            navFabStore: "Tienda Fab",
            navContact: "Contacto",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "Un estudio independiente de videojuegos en Bursa. Creamos nuestros propios juegos y publicamos lecciones de Blueprint para Unreal Engine.",
            heroDocBtn: "Docs",
            heroMoreBtn: "Ver más",
            padHint: "Pulsa los botones — activa el sonido.",
            gamesH2: "Nuestros juegos",
            gamesSub: "En desarrollo.",
            gamesLead: "Compartiremos imágenes cuando estén listas. Los juegos polar y de laberinto en Steam Next Fest, marzo 2027.",
            g1Small: "Nombre pronto · En diseño",
            g1Title: "Juego polar cooperativo",
            g1Desc: "Cooperativo para cuatro jugadores: juntos intentan derretir todo el polo.",
            g1When: "Steam Next Fest · Marzo 2027",
            g2Small: "Nombre pronto",
            g2Title: "Juego de estrategia en laberinto",
            g2Desc: "Construye una granja de gusanos dentro de laberintos. Jugable en FPS, TPS y cámara estratégica.",
            g2When: "Steam Next Fest · Marzo 2027",
            g3Small: "Supervivencia",
            g3Title: "Erzurum Remastered",
            g3Desc: "Un juego de supervivencia realista ambientado en el Erzurum de los años 2070.",
            g3When: "Fecha por anunciar",
            g4Small: "Nombre pronto",
            g4Title: "Juego espacial",
            g4Desc: "Un juego espacial en desarrollo. Detalles pronto.",
            g4When: "Verano 2027",
            earlyTitle: "Primeros proyectos",
            earlySub: "Proyectos de aprendizaje y práctica. Sus páginas de Steam están activas, sin demo.",
            barzakhSub: "Aventura atmosférica de puzles",
            truckSub: "Supervivencia y combate vehicular",
            steamPage: "Página de Steam ↗",
            docsH2: "Docs",
            docsSub: "Lecciones y guías.",
            docsLead: "Lecciones de Blueprint en Unreal Engine y guías de productos Fab.",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "Centro de Documentación HAN",
            docWideDesc: "Serie 100 Blueprint Nodes, manuales de productos Fab y Blueprint Sandbox en el navegador.",
            docWideCta: "Abrir docs",
            fabWideKicker: "FAB MARKETPLACE · CATÁLOGO EN VIVO",
            fabWideTitle: "Productos Fab de HAN",
            fabWideDesc: "Plugins, kits y paquetes 3D actuales publicados para Unreal Engine, Blender y Unity.",
            fabWideCta: "Ver productos Fab",
            fabStripSub: "Productos actuales en nuestra tienda Fab.",
            fabStripAll: "Todos los productos →",
            ytSub: "Últimos vídeos del canal.",
            ytAll: "Todos los vídeos ↗",
            mapH2: "Hoja de ruta",
            mapSub: "No un solo camino, sino rutas ramificadas.",
            mapLead: "Arrastra y gira el mapa; haz clic en los juegos y paradas misteriosas.",
            mapBadgeFrom: "HAN Studio",
            mapBadgeTo: "→ Juegos y rutas ocultas",
            hereTitle: "Estás aquí",
            conH2: "¿Qué hay en el disco?",
            conSub: "Los juegos que desarrollamos ahora.",
            conLead: "Haz clic en el disco; usa las flechas para ver los demás juegos.",
            discTip: "Haz clic en el disco",
            vHint: "Arrastra para girar · ← → otro disco · Esc cerrar",
            footGames: "Juegos",
            footTeam: "Equipo",
            footPitch: "Pitch",
            footFab: "Fab",
            footDocs: "Docs",
            footPrivacy: "Privacidad",
            footTerms: "Términos",
            langAria: "Elegir idioma",
            stops: {
                start: { label: "HAN Studio", sub: "Bursa", small: "Inicio", title: "HAN Studio, Bursa", text: "Nuestro estudio abrió en Bursa. Todas las rutas parten de aquí.", when: "Bursa", step: "Ruta principal" },
                barzakh: { label: "Barzakh", sub: "Página de Steam", small: "Desvío · Juego", title: "Barzakh: Star Gardener", text: "Aventura atmosférica de puzles. Página de Steam disponible.", when: "En Steam", step: "Rama norte", linkLabel: "Página de Steam" },
                truckup: { label: "Truck Up", sub: "Página de Steam", small: "Desvío · Juego", title: "Truck Up: Catch Me If You Can", text: "Supervivencia con combate vehicular. Página de Steam disponible.", when: "En Steam", step: "Rama sur", linkLabel: "Página de Steam" },
                nextfest: { label: "Steam Next Fest", sub: "Marzo 2027", small: "Siguiente", title: "Steam Next Fest", text: "El juego polar cooperativo y el de estrategia en laberinto juntos.", when: "Marzo 2027", step: "Ruta principal" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "Próximo juego", title: "Erzurum Remastered", text: "Supervivencia realista en el Erzurum de los 2070. Fecha aún secreta.", when: "??.??.202?", step: "Ruta principal" },
                mnorth: { label: "Producto misterioso", sub: "??.??.202?", small: "Producto misterioso", title: "Proyecto ???", text: "Un producto de HAN aún no anunciado en su propia ruta. Se revelará a su tiempo.", when: "??.??.202?", step: "Rama oculta" },
                meast: { label: "Proyecto ???", sub: "Fecha secreta", small: "Producto misterioso", title: "Nombre clave: ???", text: "Un producto no anunciado junto a nuestros juegos. Fecha y detalles clasificados.", when: "Fecha secreta", step: "Rama este" },
                space: { label: "Juego espacial", sub: "Verano 2027", small: "Próximo juego", title: "Juego espacial", text: "Un juego espacial en desarrollo. Nombre y detalles pronto.", when: "Verano 2027", step: "Ruta principal" },
                goal: { label: "???", sub: "??.??.20??", small: "Parada misteriosa", title: "??? · Gran Proyecto", text: "Un gran proyecto más adelante en la ruta — título y fecha aún en secreto.", when: "??.??.20??", step: "Destino desconocido" }
            },
            pois: {
                ev: { label: "Casa", small: "Lugar", title: "Casa", text: "Donde ocurren las jornadas nocturnas. La cafetera nunca se apaga.", when: "Casa", step: "Lugar" },
                studyo: { label: "HAN Studio", small: "Hoy", title: "HAN Studio", text: "Nuestro estudio hoy. La hoja de ruta empieza aquí.", when: "Bursa", step: "Hoy" },
                ulucami: { label: "Gran Mezquita", small: "Saludos desde Bursa", title: "Gran Mezquita", text: "El símbolo de Bursa, la ciudad de nuestro estudio.", when: "Mezquita", step: "Saludos desde Bursa" },
                cami1: { label: "Mezquita del barrio", small: "Mezquita", title: "Mezquita del barrio", text: "Una breve pausa a la hora de la oración.", when: "Mezquita", step: "Mezquita" },
                cami2: { label: "Mezquita del barrio", small: "Mezquita", title: "Mezquita del barrio", text: "Un descanso tranquilo al norte de la ciudad.", when: "Mezquita", step: "Mezquita" },
                kebap: { label: "Casa Iskender", small: "Local", title: "Casa Iskender", text: "Estamos en Bursa, es imprescindible. Aquí celebramos lanzamientos.", when: "Abierto", step: "Local" },
                cay: { label: "Casa de té", small: "Local", title: "Casa de té", text: "Té sin fin. La mitad de nuestras reuniones son aquí.", when: "Abierto", step: "Local" },
                yatirimci: { label: "Tienda inversores", small: "Local", title: "Tienda inversores", text: "Puerta abierta para quienes quieran invertir en nuestros juegos.", when: "Abierto", step: "Local", linkLabel: "Ver el pitch" },
                fab: { label: "Fab Market", small: "Tienda", title: "Fab Market", text: "Nuestras herramientas Unreal Engine: GraphKit, BodycamKit, Blood for GASP y Mover Bodycam Shooter Kit.", when: "Abierto", step: "Tienda", linkLabel: "Ver productos" },
                kutuphane: { label: "Biblioteca docs", small: "Biblioteca", title: "Biblioteca docs", text: "Lecciones Blueprint y guías de nuestros productos Fab.", when: "Abierto", step: "Biblioteca", linkLabel: "Ir a los docs" },
                bug: { label: "Taller de bugs", small: "Servicio", title: "Taller de bugs", text: "Abierto 24/7. Aceptamos reportes de errores.", when: "24/7", step: "Servicio", linkLabel: "Soporte" },
                ekip: { label: "Club del equipo", small: "Equipo", title: "Club del equipo", text: "Donde se reúne el equipo detrás de los juegos.", when: "Equipo", step: "Equipo", linkLabel: "Conocer al equipo" },
                solucan: { label: "Granja de gusanos", small: "Juego", title: "Granja de gusanos", text: "Un rincón de nuestro juego de estrategia en laberinto.", when: "Marzo 2027", step: "Juego" },
                buz: { label: "Pista de hielo", small: "Juego", title: "Pista de hielo", text: "Calentamiento para nuestro juego polar cooperativo.", when: "Marzo 2027", step: "Juego" }
            }
        },
        ru: {
            docsUrl: "/docs/",
            fabUrl: "/en/fab.html",
            supportUrl: "/docs/support/",
            navGames: "Игры",
            navDocs: "Docs",
            navRoadmap: "Дорожная карта",
            navConsole: "Консоль",
            navDocsHub: "Документация",
            navFabStore: "Магазин Fab",
            navContact: "Контакты",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "Независимая игровая студия в Бурсе. Мы создаём собственные игры и публикуем уроки по Unreal Engine Blueprint.",
            heroDocBtn: "Docs",
            heroMoreBtn: "Подробнее",
            padHint: "Нажимайте кнопки — включите звук.",
            gamesH2: "Наши игры",
            gamesSub: "В разработке.",
            gamesLead: "Мы покажем кадры, когда они будут готовы. Полярная игра и стратегия-лабиринт на Steam Next Fest в марте 2027.",
            g1Small: "Название скоро · Дизайн",
            g1Title: "Кооперативная полярная игра",
            g1Desc: "Кооператив на четверых: вместе вы пытаетесь растопить весь полюс.",
            g1When: "Steam Next Fest · Март 2027",
            g2Small: "Название скоро",
            g2Title: "Стратегия в лабиринте",
            g2Desc: "Стратегия, где вы строите ферму червей в лабиринтах. Камера FPS, TPS и стратегический вид.",
            g2When: "Steam Next Fest · Март 2027",
            g3Small: "Выживание",
            g3Title: "Erzurum Remastered",
            g3Desc: "Реалистичное выживание в Эрзуруме 2070-х годов.",
            g3When: "Дата скоро",
            g4Small: "Название скоро",
            g4Title: "Космическая игра",
            g4Desc: "Космическая игра в разработке. Подробности скоро.",
            g4When: "Лето 2027",
            earlyTitle: "Первые проекты",
            earlySub: "Учебные и экспериментальные проекты. Страницы в Steam открыты, демо-версий нет.",
            barzakhSub: "Атмосферная головоломка-приключение",
            truckSub: "Выживание и бои на машинах",
            steamPage: "Страница Steam ↗",
            docsH2: "Docs",
            docsSub: "Уроки и гайды.",
            docsLead: "Уроки по Unreal Engine Blueprint и руководства по продуктам Fab.",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "Центр документации HAN",
            docWideDesc: "Серия 100 Blueprint Nodes, руководства по продуктам Fab и браузерный Blueprint Sandbox.",
            docWideCta: "Открыть docs",
            fabWideKicker: "FAB MARKETPLACE · ЖИВОЙ КАТАЛОГ",
            fabWideTitle: "Продукты HAN в Fab",
            fabWideDesc: "Актуальные плагины, наборы и 3D-ассеты для Unreal Engine, Blender и Unity.",
            fabWideCta: "Смотреть продукты Fab",
            fabStripSub: "Актуальные товары нашего магазина Fab.",
            fabStripAll: "Все продукты →",
            ytSub: "Последние видео канала.",
            ytAll: "Все видео ↗",
            mapH2: "Дорожная карта",
            mapSub: "Не один путь, а расходящиеся маршруты.",
            mapLead: "Вращайте и перетаскивайте карту; нажимайте на игры и тайные точки.",
            mapBadgeFrom: "HAN Studio",
            mapBadgeTo: "→ Игры и скрытые маршруты",
            hereTitle: "Вы здесь",
            conH2: "Что на диске?",
            conSub: "Игры, которые мы делаем сейчас.",
            conLead: "Нажмите на диск; стрелками переключайтесь между играми.",
            discTip: "Нажмите на диск",
            vHint: "Тяните для вращения · ← → другой диск · Esc закрыть",
            footGames: "Игры",
            footTeam: "Команда",
            footPitch: "Pitch",
            footFab: "Fab",
            footDocs: "Docs",
            footPrivacy: "Конфиденциальность",
            footTerms: "Условия",
            langAria: "Выбрать язык",
            stops: {
                start: { label: "HAN Studio", sub: "Бурса", small: "Старт", title: "HAN Studio, Бурса", text: "Наша студия открылась в Бурсе. Отсюда расходятся все маршруты.", when: "Бурса", step: "Основной путь" },
                barzakh: { label: "Barzakh", sub: "Страница Steam", small: "Ветка · Игра", title: "Barzakh: Star Gardener", text: "Атмосферная головоломка-приключение. Страница в Steam открыта.", when: "В Steam", step: "Северная ветка", linkLabel: "Страница Steam" },
                truckup: { label: "Truck Up", sub: "Страница Steam", small: "Ветка · Игра", title: "Truck Up: Catch Me If You Can", text: "Выживание и бои на машинах. Страница в Steam открыта.", when: "В Steam", step: "Южная ветка", linkLabel: "Страница Steam" },
                nextfest: { label: "Steam Next Fest", sub: "Март 2027", small: "Далее", title: "Steam Next Fest", text: "Кооперативная полярная игра и стратегия в лабиринте вместе.", when: "Март 2027", step: "Основной путь" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "Следующая игра", title: "Erzurum Remastered", text: "Реалистичное выживание в Эрзуруме 2070-х. Дата пока засекречена.", when: "??.??.202?", step: "Основной путь" },
                mnorth: { label: "Секретный продукт", sub: "??.??.202?", small: "Секретный продукт", title: "Проект ???", text: "Неанонсированный продукт HAN на отдельной ветке. Откроется в своё время.", when: "??.??.202?", step: "Скрытая ветка" },
                meast: { label: "Проект ???", sub: "Дата скрыта", small: "Секретный продукт", title: "Кодовое имя: ???", text: "Неанонсированный продукт рядом с нашими играми. Дата и детали скрыты.", when: "Дата скрыта", step: "Восточная ветка" },
                space: { label: "Космическая игра", sub: "Лето 2027", small: "Следующая игра", title: "Космическая игра", text: "Космическая игра в разработке. Название и детали скоро.", when: "Лето 2027", step: "Основной путь" },
                goal: { label: "???", sub: "??.??.20??", small: "Тайная точка", title: "??? · Крупный проект", text: "Крупный проект впереди по маршруту — название и дата пока держатся в тайне.", when: "??.??.20??", step: "Неизвестная цель" }
            },
            pois: {
                ev: { label: "Дом", small: "Место", title: "Дом", text: "Здесь проходят ночные смены. Кофеварка никогда не выключается.", when: "Дом", step: "Место" },
                studyo: { label: "HAN Studio", small: "Сегодня", title: "HAN Studio", text: "Наша студия сегодня. Отсюда начинается путь.", when: "Бурса", step: "Сегодня" },
                ulucami: { label: "Большая мечеть", small: "Привет из Бурсы", title: "Большая мечеть", text: "Символ Бурсы, родного города нашей студии.", when: "Мечеть", step: "Привет из Бурсы" },
                cami1: { label: "Местная мечеть", small: "Мечеть", title: "Местная мечеть", text: "Короткий перерыв во время молитвы.", when: "Мечеть", step: "Мечеть" },
                cami2: { label: "Местная мечеть", small: "Мечеть", title: "Местная мечеть", text: "Тихая остановка на севере города.", when: "Мечеть", step: "Мечеть" },
                kebap: { label: "Искендер", small: "Заведение", title: "Искендер", text: "Мы в Бурсе — без этого никак. Здесь отмечаем релизы.", when: "Открыто", step: "Заведение" },
                cay: { label: "Чайная", small: "Заведение", title: "Чайная", text: "Бесконечный чай. Половина встреч проходит здесь.", when: "Открыто", step: "Заведение" },
                yatirimci: { label: "Офис инвесторов", small: "Офис", title: "Офис инвесторов", text: "Дверь открыта для тех, кто хочет инвестировать в наши игры.", when: "Открыто", step: "Офис", linkLabel: "Смотреть pitch" },
                fab: { label: "Fab Market", small: "Магазин", title: "Fab Market", text: "Наши инструменты Unreal Engine: GraphKit, BodycamKit, Blood for GASP и Mover Bodycam Shooter Kit.", when: "Открыто", step: "Магазин", linkLabel: "Смотреть продукты" },
                kutuphane: { label: "Библиотека docs", small: "Библиотека", title: "Библиотека docs", text: "Уроки Blueprint и руководства по продуктам Fab.", when: "Открыто", step: "Библиотека", linkLabel: "Перейти в docs" },
                bug: { label: "Ремонт багов", small: "Сервис", title: "Ремонт багов", text: "Открыто 24/7. Сообщения об ошибках приветствуются.", when: "24/7", step: "Сервис", linkLabel: "Поддержка" },
                ekip: { label: "Клуб команды", small: "Команда", title: "Клуб команды", text: "Место сбора команды, создающей игры.", when: "Команда", step: "Команда", linkLabel: "О команде" },
                solucan: { label: "Ферма червей", small: "Игра", title: "Ферма червей", text: "Уголок нашей стратегии в лабиринте.", when: "Март 2027", step: "Игра" },
                buz: { label: "Каток", small: "Игра", title: "Каток", text: "Разминка перед кооперативной полярной игрой.", when: "Март 2027", step: "Игра" }
            }
        },
        ja: {
            docsUrl: "/docs/",
            fabUrl: "/en/fab.html",
            supportUrl: "/docs/support/",
            navGames: "ゲーム",
            navDocs: "Docs",
            navRoadmap: "ロードマップ",
            navConsole: "コンソール",
            navDocsHub: "ドキュメント",
            navFabStore: "Fabストア",
            navContact: "お問い合わせ",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "ブルサ拠点のインディーゲームスタジオ。自社ゲームを開発し、Unreal EngineのBlueprint講座を公開しています。",
            heroDocBtn: "Docs",
            heroMoreBtn: "詳しく見る",
            padHint: "ボタンを押してみてください（音声オン）。",
            gamesH2: "開発中のゲーム",
            gamesSub: "制作中。",
            gamesLead: "準備ができ次第ビジュアルを公開します。極地と迷宮の2作は2027年3月のSteam Next Festに出展予定。",
            g1Small: "タイトル未定 · 設計中",
            g1Title: "協力型・極地ゲーム",
            g1Desc: "4人協力プレイ：みんなで協力して極地すべてを溶かそう。",
            g1When: "Steam Next Fest · 2027年3月",
            g2Small: "タイトル未定",
            g2Title: "迷宮ストラテジー",
            g2Desc: "迷宮の中でワーム農場を築くストラテジー。FPS・TPS・戦略カメラでプレイ可能。",
            g2When: "Steam Next Fest · 2027年3月",
            g3Small: "サバイバル",
            g3Title: "Erzurum Remastered",
            g3Desc: "2070年代のエルズルムを舞台にしたリアルなサバイバルゲーム。",
            g3When: "時期未定",
            g4Small: "タイトル未定",
            g4Title: "宇宙ゲーム",
            g4Desc: "開発中の宇宙ゲーム。詳細は近日公開。",
            g4When: "2027年夏",
            earlyTitle: "初期プロジェクト",
            earlySub: "学習・実験プロジェクト。Steamページ公開中（デモ版なし）。",
            barzakhSub: "アトモスフェリック・パズルアドベンチャー",
            truckSub: "車両バトル・サバイバル",
            steamPage: "Steamページ ↗",
            docsH2: "Docs",
            docsSub: "講座とガイド。",
            docsLead: "Unreal Engine Blueprint講座とFab製品ドキュメント。",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "HAN ドキュメントハブ",
            docWideDesc: "基本Blueprintノード100選、Fab製品マニュアル、ブラウザ版Blueprintサンドボックス。",
            docWideCta: "ドキュメントを開く",
            fabWideKicker: "FAB MARKETPLACE · ライブカタログ",
            fabWideTitle: "HAN Fab製品一覧",
            fabWideDesc: "Unreal Engine・Blender・Unity向けに公開中の最新プラグイン、キット、3Dアセット。",
            fabWideCta: "Fab製品を見る",
            fabStripSub: "Fabストアの最新ラインナップ。",
            fabStripAll: "すべての製品 →",
            ytSub: "チャンネルの最新動画。",
            ytAll: "すべての動画 ↗",
            mapH2: "ロードマップ",
            mapSub: "一本道ではなく、分岐するルート。",
            mapLead: "マップをドラッグして回転し、ゲームや謎の地点をクリックしてください。",
            mapBadgeFrom: "HAN Studio",
            mapBadgeTo: "→ ゲームと秘密のルート",
            hereTitle: "現在地",
            conH2: "ディスクの中身",
            conSub: "現在開発中のゲーム。",
            conLead: "ディスクをクリックし、矢印で他のゲームを切り替えられます。",
            discTip: "ディスクをクリック",
            vHint: "ドラッグで回転 · ← → 他のディスク · Esc 閉じる",
            footGames: "ゲーム",
            footTeam: "チーム",
            footPitch: "ピッチ",
            footFab: "Fab",
            footDocs: "Docs",
            footPrivacy: "プライバシー",
            footTerms: "利用規約",
            langAria: "言語を選択",
            stops: {
                start: { label: "HAN Studio", sub: "ブルサ", small: "出発点", title: "HAN Studio, ブルサ", text: "ブルサでスタジオを設立。すべての道はここから分岐します。", when: "ブルサ", step: "メインルート" },
                barzakh: { label: "Barzakh", sub: "Steamページ", small: "分岐ルート · ゲーム", title: "Barzakh: Star Gardener", text: "アトモスフェリック・パズルアドベンチャー。Steamページ公開中。", when: "Steam公開中", step: "北ルート", linkLabel: "Steamページ" },
                truckup: { label: "Truck Up", sub: "Steamページ", small: "分岐ルート · ゲーム", title: "Truck Up: Catch Me If You Can", text: "車両バトル・サバイバル。Steamページ公開中。", when: "Steam公開中", step: "南ルート", linkLabel: "Steamページ" },
                nextfest: { label: "Steam Next Fest", sub: "2027年3月", small: "次期予定", title: "Steam Next Fest", text: "協力型・極地ゲームと迷宮ストラテジーを同時出展。", when: "2027年3月", step: "メインルート" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "次期ゲーム", title: "Erzurum Remastered", text: "2070年代エルズルムのリアル・サバイバル。発売時期は現在非公開。", when: "??.??.202?", step: "メインルート" },
                mnorth: { label: "謎のプロダクト", sub: "??.??.202?", small: "謎のプロダクト", title: "プロジェクト ???", text: "別ルートで進行中の未発表HANプロダクト。時期が来たら公開されます。", when: "??.??.202?", step: "秘密ルート" },
                meast: { label: "プロジェクト ???", sub: "時期非公開", small: "謎のプロダクト", title: "コードネーム: ???", text: "ゲームと並行して開発中の未発表プロダクト。詳細は非公開です。", when: "時期非公開", step: "東ルート" },
                space: { label: "宇宙ゲーム", sub: "2027年夏", small: "次期ゲーム", title: "宇宙ゲーム", text: "開発中の宇宙ゲーム。タイトルと詳細は近日公開。", when: "2027年夏", step: "メインルート" },
                goal: { label: "???", sub: "??.??.20??", small: "謎の地点", title: "??? · 大型プロジェクト", text: "ルートの先で待つ大型プロジェクト。タイトルと時期は現在秘密です。", when: "??.??.20??", step: "未知の目的地" }
            },
            pois: {
                ev: { label: "自宅", small: "スポット", title: "自宅", text: "深夜開発の拠点。コーヒーメーカーは常に稼働中。", when: "自宅", step: "スポット" },
                studyo: { label: "HAN Studio", small: "現在", title: "HAN Studio", text: "現在のスタジオ。ロードマップはここから始まります。", when: "ブルサ", step: "現在" },
                ulucami: { label: "ウル・ジャーミィ", small: "ブルサから", title: "ウル・ジャーミィ", text: "スタジオの拠点ブルサの象徴。", when: "モスク", step: "ブルサから" },
                cami1: { label: "地域のモスク", small: "モスク", title: "地域のモスク", text: "礼拝の時間にひと休み。", when: "モスク", step: "モスク" },
                cami2: { label: "地域のモスク", small: "モスク", title: "地域のモスク", text: "街の北側にある静かな休憩場所。", when: "モスク", step: "モスク" },
                kebap: { label: "イスケンデル店", small: "ショップ", title: "イスケンデル店", text: "ブルサ名物。リリース祝いはここで。", when: "営業中", step: "ショップ" },
                cay: { label: "チャイ屋", small: "ショップ", title: "チャイ屋", text: "おかわり自由の紅茶。打ち合わせの半分はここ。", when: "営業中", step: "ショップ" },
                yatirimci: { label: "投資家窓口", small: "ショップ", title: "投資家窓口", text: "ゲームへの投資・協業のご相談はこちらから。", when: "営業中", step: "ショップ", linkLabel: "ピッチを見る" },
                fab: { label: "Fab Market", small: "ショップ", title: "Fab Market", text: "Unreal Engineツール：GraphKit、BodycamKit、Blood for GASP、Mover Bodycam Shooter Kit。", when: "営業中", step: "ショップ", linkLabel: "製品を見る" },
                kutuphane: { label: "ドキュメント図書館", small: "図書館", title: "ドキュメント図書館", text: "Blueprint講座とFab製品のガイド。", when: "営業中", step: "図書館", linkLabel: "Docsへ" },
                bug: { label: "バグ修理所", small: "サービス", title: "バグ修理所", text: "24時間対応。バグ報告を受付中。", when: "24/7", step: "サービス", linkLabel: "サポート" },
                ekip: { label: "チームラウンジ", small: "チーム", title: "チームラウンジ", text: "ゲームを作るチームが集まる場所。", when: "チーム", step: "チーム", linkLabel: "チーム紹介" },
                solucan: { label: "ワーム農場", small: "ゲーム", title: "ワーム農場", text: "迷宮ストラテジーの世界観を覗くスポット。", when: "2027年3月", step: "ゲーム" },
                buz: { label: "アイスリンク", small: "ゲーム", title: "アイスリンク", text: "協力型・極地ゲームのウォームアップ。", when: "2027年3月", step: "ゲーム" }
            }
        },
        ko: {
            docsUrl: "/docs/",
            fabUrl: "/en/fab.html",
            supportUrl: "/docs/support/",
            navGames: "게임",
            navDocs: "Docs",
            navRoadmap: "로드맵",
            navConsole: "콘솔",
            navDocsHub: "문서",
            navFabStore: "Fab 스토어",
            navContact: "문의",
            headerDoc: "Docs",
            headerFab: "Fab",
            heroLead: "부르사 기반 인디 게임 스튜디오. 자체 게임을 개발하고 Unreal Engine 블루프린트 강좌를 공개합니다.",
            heroDocBtn: "Docs",
            heroMoreBtn: "자세히 보기",
            padHint: "버튼을 눌러보세요 — 사운드 켜기.",
            gamesH2: "우리의 게임",
            gamesSub: "개발 중.",
            gamesLead: "비주얼이 준비되면 공개합니다. 극지 협동 게임과 미로 전략 게임은 2027년 3월 Steam Next Fest 참가 예정.",
            g1Small: "제목 미정 · 기획 중",
            g1Title: "협동 극지 게임",
            g1Desc: "4인 협동: 함께 극지 전체를 녹이기 위해 도전합니다.",
            g1When: "Steam Next Fest · 2027년 3월",
            g2Small: "제목 미정",
            g2Title: "미로 전략 게임",
            g2Desc: "미로 속에서 벌레 농장을 짓는 전략 게임. FPS, TPS 및 전략 카메라 지원.",
            g2When: "Steam Next Fest · 2027년 3월",
            g3Small: "서바이벌",
            g3Title: "Erzurum Remastered",
            g3Desc: "2070년대 에르주룸을 배경으로 한 리얼 서바이벌 게임.",
            g3When: "일정 미정",
            g4Small: "제목 미정",
            g4Title: "우주 게임",
            g4Desc: "개발 중인 우주 게임. 자세한 내용은 곧 공개됩니다.",
            g4When: "2027년 여름",
            earlyTitle: "초기 프로젝트",
            earlySub: "학습 및 실험 프로젝트. Steam 페이지는 열려 있으며 데모는 없습니다.",
            barzakhSub: "분위기 있는 퍼즐 어드벤처",
            truckSub: "차량 전투 서바이벌",
            steamPage: "Steam 페이지 ↗",
            docsH2: "Docs",
            docsSub: "강좌와 가이드.",
            docsLead: "Unreal Engine 블루프린트 강좌와 Fab 제품 가이드.",
            docWideKicker: "BLUEPRINT · FAB · SANDBOX",
            docWideTitle: "HAN 문서 허브",
            docWideDesc: "100가지 핵심 블루프린트 노드, Fab 제품 매뉴얼, 브라우저 기반 블루프린트 샌드박스.",
            docWideCta: "문서 열기",
            fabWideKicker: "FAB MARKETPLACE · 실시간 카탈로그",
            fabWideTitle: "HAN Fab 제품",
            fabWideDesc: "Unreal Engine, Blender, Unity용으로 출시된 최신 플러그인, 키트 및 3D 에셋 팩.",
            fabWideCta: "Fab 제품 보기",
            fabStripSub: "Fab 스토어의 최신 제품.",
            fabStripAll: "전체 제품 →",
            ytSub: "채널의 최신 영상.",
            ytAll: "모든 영상 ↗",
            mapH2: "로드맵",
            mapSub: "하나의 길이 아닌, 갈라지는 루트.",
            mapLead: "지도를 드래그해 회전하고 게임과 비밀 지점을 클릭해 보세요.",
            mapBadgeFrom: "HAN Studio",
            mapBadgeTo: "→ 게임 및 비밀 루트",
            hereTitle: "현재 위치",
            conH2: "디스크 안에 무엇이?",
            conSub: "지금 만들고 있는 게임들.",
            conLead: "디스크를 클릭하고 화살표로 다른 게임을 살펴보세요.",
            discTip: "디스크 클릭",
            vHint: "드래그하여 회전 · ← → 다른 디스크 · Esc 닫기",
            footGames: "게임",
            footTeam: "팀",
            footPitch: "피치",
            footFab: "Fab",
            footDocs: "Docs",
            footPrivacy: "개인정보",
            footTerms: "약관",
            langAria: "언어 선택",
            stops: {
                start: { label: "HAN Studio", sub: "부르사", small: "시작", title: "HAN Studio, 부르사", text: "부르사에서 스튜디오를 시작했습니다. 모든 루트가 여기서 갈라집니다.", when: "부르사", step: "메인 루트" },
                barzakh: { label: "Barzakh", sub: "Steam 페이지", small: "분기 루트 · 게임", title: "Barzakh: Star Gardener", text: "분위기 있는 퍼즐 어드벤처. Steam 페이지 공개 중.", when: "Steam 공개", step: "북쪽 갈래", linkLabel: "Steam 페이지" },
                truckup: { label: "Truck Up", sub: "Steam 페이지", small: "분기 루트 · 게임", title: "Truck Up: Catch Me If You Can", text: "차량 전투 서바이벌 게임. Steam 페이지 공개 중.", when: "Steam 공개", step: "남쪽 갈래", linkLabel: "Steam 페이지" },
                nextfest: { label: "Steam Next Fest", sub: "2027년 3월", small: "다음 일정", title: "Steam Next Fest", text: "협동 극지 게임과 미로 전략 게임을 함께 선보입니다.", when: "2027년 3월", step: "메인 루트" },
                erzurum: { label: "Erzurum Remastered", sub: "??.??.202?", small: "차기작", title: "Erzurum Remastered", text: "2070년대 에르주룸의 리얼 서바이벌. 출시일은 아직 비공개입니다.", when: "??.??.202?", step: "메인 루트" },
                mnorth: { label: "미스터리 제품", sub: "??.??.202?", small: "미스터리 제품", title: "프로젝트 ???", text: "독자적인 루트로 준비 중인 미공개 HAN 제품. 때가 되면 공개됩니다.", when: "??.??.202?", step: "비밀 갈래" },
                meast: { label: "프로젝트 ???", sub: "일정 비공개", small: "미스터리 제품", title: "코드명: ???", text: "게임과 함께 준비 중인 미공개 제품. 일정과 세부 내용은 비공개입니다.", when: "일정 비공개", step: "동쪽 갈래" },
                space: { label: "우주 게임", sub: "2027년 여름", small: "차기작", title: "우주 게임", text: "개발 중인 우주 게임. 제목과 상세 정보는 곧 공개됩니다.", when: "2027년 여름", step: "메인 루트" },
                goal: { label: "???", sub: "??.??.20??", small: "미스터리 지점", title: "??? · 대형 프로젝트", text: "길 끝에서 기다리는 대형 프로젝트 — 제목과 일정은 아직 비밀입니다.", when: "??.??.20??", step: "미지의 목적지" }
            },
            pois: {
                ev: { label: "집", small: "장소", title: "집", text: "밤샘 작업이 이어지는 곳. 커피 머신은 쉬지 않습니다.", when: "집", step: "장소" },
                studyo: { label: "HAN Studio", small: "오늘", title: "HAN Studio", text: "오늘의 스튜디오. 로드맵이 여기서 시작됩니다.", when: "부르사", step: "오늘" },
                ulucami: { label: "울루 모스크", small: "부르사의 인사", title: "울루 모스크", text: "스튜디오의 고향 부르사의 상징.", when: "모스크", step: "부르사의 인사" },
                cami1: { label: "동네 모스크", small: "모스크", title: "동네 모스크", text: "기도 시간에 잠시 쉬어가는 곳.", when: "모스크", step: "모스크" },
                cami2: { label: "동네 모스크", small: "모스크", title: "동네 모스크", text: "도시 북쪽의 조용한 쉼터.", when: "모스크", step: "모스크" },
                kebap: { label: "이스켄데르 식당", small: "상점", title: "이스켄데르 식당", text: "부르사의 필수 코스. 출시 기념 식사 장소.", when: "영업 중", step: "상점" },
                cay: { label: "찻집", small: "상점", title: "찻집", text: "끝없는 차. 회의의 절반이 여기서 열립니다.", when: "영업 중", step: "상점" },
                yatirimci: { label: "투자자 라운지", small: "상점", title: "투자자 라운지", text: "우리 게임에 투자하고 싶은 분들께 문이 열려 있습니다.", when: "영업 중", step: "상점", linkLabel: "피치 보기" },
                fab: { label: "Fab Market", small: "상점", title: "Fab Market", text: "Unreal Engine 도구: GraphKit, BodycamKit, Blood for GASP, Mover Bodycam Shooter Kit.", when: "영업 중", step: "상점", linkLabel: "제품 보기" },
                kutuphane: { label: "문서 도서관", small: "도서관", title: "문서 도서관", text: "블루프린트 강좌와 Fab 제품 가이드.", when: "영업 중", step: "도서관", linkLabel: "문서로 이동" },
                bug: { label: "버그 수리소", small: "서비스", title: "버그 수리소", text: "24시간 운영. 버그 제보를 환영합니다.", when: "24/7", step: "서비스", linkLabel: "지원" },
                ekip: { label: "팀 라운지", small: "팀", title: "팀 라운지", text: "게임을 만드는 팀이 모이는 공간.", when: "팀", step: "팀", linkLabel: "팀 소개" },
                solucan: { label: "벌레 농장", small: "게임", title: "벌레 농장", text: "미로 전략 게임의 한 장면.", when: "2027년 3월", step: "게임" },
                buz: { label: "아이스 링크", small: "게임", title: "아이스 링크", text: "협동 극지 게임을 위한 워밍업.", when: "2027년 3월", step: "게임" }
            }
        }
    };

    function applyLang(code, save) {
        var d = T[code] || T.tr;
        if (!T[code]) code = "tr";
        document.documentElement.lang = code;
        if (save) {
            try { localStorage.setItem("han-lang", code); } catch (e) {}
        }

        // Metin düğümleri
        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var k = el.getAttribute("data-i18n");
            if (d[k] !== undefined) el.textContent = d[k];
        });

        // Hap menü bölüm adları (data-name)
        document.querySelectorAll(".pill-list a[data-i18n-name]").forEach(function (el) {
            var k = el.getAttribute("data-i18n-name");
            if (d[k] !== undefined) el.setAttribute("data-name", d[k]);
        });

        // Doküman, Fab ve destek bağlantıları (TR → /docs/tr/ & /fab.html, diğer diller → /docs/ & /en/fab.html)
        document.querySelectorAll("[data-doc-href]").forEach(function (el) {
            el.href = el.getAttribute("data-doc-href") === "support" ? d.supportUrl : d.docsUrl;
        });
        document.querySelectorAll("[data-fab-href]").forEach(function (el) {
            if (d.fabUrl) el.href = d.fabUrl;
        });

        // Harita durakları ve simge yerler
        document.querySelectorAll("[data-stop-id]").forEach(function (pin) {
            var id = pin.getAttribute("data-stop-id");
            var s = d.stops && d.stops[id];
            if (!s) return;
            var cur = {};
            try { cur = JSON.parse(pin.getAttribute("data-stop") || "{}"); } catch (e) {}
            cur.small = s.small;
            cur.title = s.title;
            cur.text = s.text;
            cur.when = s.when;
            cur.step = s.step;
            if (s.linkLabel) cur.linkLabel = s.linkLabel;
            pin.setAttribute("data-stop", JSON.stringify(cur));
            pin.setAttribute("aria-label", s.title);
            var b = pin.querySelector("b");
            if (b) {
                var sm = b.querySelector("small");
                if (sm) {
                    if (b.firstChild && b.firstChild.nodeType === 3) b.firstChild.nodeValue = s.label;
                    sm.textContent = s.sub;
                } else {
                    b.textContent = s.label;
                }
            }
        });

        document.querySelectorAll("[data-lm]").forEach(function (pin) {
            var id = pin.getAttribute("data-lm");
            var s = d.pois && d.pois[id];
            if (!s) return;
            var cur = {};
            try { cur = JSON.parse(pin.getAttribute("data-stop") || "{}"); } catch (e) {}
            cur.small = s.small;
            cur.title = s.title;
            cur.text = s.text;
            cur.when = s.when;
            cur.step = s.step;
            if (s.linkLabel) cur.linkLabel = s.linkLabel;
            if (id === "kutuphane") cur.link = d.docsUrl;
            if (id === "fab" && d.fabUrl) cur.link = d.fabUrl;
            if (id === "bug") cur.link = d.supportUrl;
            pin.setAttribute("data-stop", JSON.stringify(cur));
            pin.setAttribute("aria-label", s.title);
            var b = pin.querySelector("b");
            if (b) b.textContent = s.label;
        });

        // Aktif harita kartını anlık güncelle
        var activePin = document.querySelector(".map3d .m-pin.on");
        var mcard = document.querySelector(".map3d .m-card");
        if (activePin && mcard) {
            try {
                var ad = JSON.parse(activePin.getAttribute("data-stop") || "{}");
                var setC = function (k, v) { var n = mcard.querySelector('[data-c="' + k + '"]'); if (n && v !== undefined) n.textContent = v; };
                setC("small", ad.small);
                setC("title", ad.title);
                setC("text", ad.text);
                setC("state", ad.when);
                setC("step", ad.step);
                var ml = mcard.querySelector('[data-c="link"]');
                if (ml) {
                    ml.hidden = !ad.link;
                    if (ad.link) {
                        var isExt = /^https?:/.test(ad.link);
                        ml.href = ad.link;
                        ml.textContent = ad.linkLabel + (isExt ? " ↗" : " →");
                    }
                }
            } catch (e) {}
        }

        var here = document.querySelector(".map3d .m-here");
        if (here) here.title = d.hereTitle;

        // Dil seçici düğmesini güncelle
        var fab = document.querySelector(".lang-fab");
        if (fab) {
            var flag = fab.querySelector(".lang-trigger .lang-flag");
            var codeEl = fab.querySelector(".lang-trigger .lang-code");
            var trig = fab.querySelector(".lang-trigger");
            if (flag) flag.innerHTML = FLAGS[code];
            if (codeEl) codeEl.textContent = code.toUpperCase();
            if (trig) trig.setAttribute("aria-label", d.langAria);
            fab.querySelectorAll(".lang-opt").forEach(function (btn) {
                var on = btn.getAttribute("data-lang") === code;
                btn.classList.toggle("is-active", on);
                btn.setAttribute("aria-checked", String(on));
            });
        }

        // Hap menü etiketini yenile
        window.dispatchEvent(new Event("resize"));
    }

    function mountSwitcher(initial) {
        if (document.querySelector(".lang-fab")) return;
        var wrap = document.createElement("div");
        wrap.className = "lang-fab";
        wrap.innerHTML =
            '<div class="lang-menu" role="menu">' +
            LANGS.map(function (l) {
                return '<button type="button" class="lang-opt" role="menuitemradio" data-lang="' + l.code + '">' +
                    '<span class="lang-flag">' + FLAGS[l.code] + '</span>' +
                    '<span>' + l.label + '</span>' +
                    '<span class="lang-opt-code">' + l.code + '</span>' +
                    '</button>';
            }).join("") +
            '</div>' +
            '<button type="button" class="lang-trigger" aria-haspopup="menu" aria-expanded="false">' +
            '<span class="lang-flag">' + FLAGS[initial] + '</span>' +
            '<span class="lang-code">' + initial.toUpperCase() + '</span>' +
            '<svg class="lang-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>' +
            '</button>';
        document.body.appendChild(wrap);

        var trig = wrap.querySelector(".lang-trigger");
        var setOpen = function (v) {
            wrap.classList.toggle("is-open", v);
            trig.setAttribute("aria-expanded", String(v));
        };
        trig.addEventListener("click", function (e) {
            e.stopPropagation();
            setOpen(!wrap.classList.contains("is-open"));
        });
        wrap.querySelectorAll(".lang-opt").forEach(function (btn) {
            btn.addEventListener("click", function () {
                applyLang(btn.getAttribute("data-lang"), true);
                setOpen(false);
            });
        });
        document.addEventListener("click", function (e) {
            if (!e.target.closest(".lang-fab")) setOpen(false);
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") setOpen(false);
        });
    }

    // Doğrudan TR/EN geçiş bağlantıları tıklandığında tercihi eşitle
    document.querySelectorAll('a[href="/en/"], a[href="/"]').forEach(function (a) {
        a.addEventListener("click", function () {
            try { localStorage.setItem("han-lang", a.getAttribute("href") === "/en/" ? "en" : "tr"); } catch (e) {}
        });
    });

    var pageLang = (document.documentElement.lang || "tr").slice(0, 2).toLowerCase();
    var saved = null;
    try { saved = localStorage.getItem("han-lang"); } catch (e) {}
    var initial = (saved && T[saved]) ? saved : (T[pageLang] ? pageLang : "tr");

    mountSwitcher(initial);
    applyLang(initial, false);
})();
