// HAN Fab Mağazası istemcisi: /api/fab üzerinden güncel Fab ürünlerini çeker
// (yerelde veya bağlantı hatasında /data/fab-products.json yedeğini kullanır).
(function () {
    "use strict";

    var STORE_URL = "https://www.fab.com/sellers/Han%20Interactive%20Entertaiment";

    // Bilinen HAN dokümantasyon sayfaları ve kısa açıklamalar (yeni ürünler dokümansız da otomatik çalışır)
    var KNOWN_META = [
        {
            uids: ["c4bff843-cc56-48a3-b6b0-90a496e175c9"],
            match: /modular rockets/i,
            docsSlug: "modularrockets",
            localCover: "/img/docs/modularrockets/cover.jpg?v=20261226",
            descTr: "226 modüler uzay aracı parçası, 14 hazır roket, 18 uydu, Use animasyonlu 63 riglenmiş mekanizma, 387 parçalık hangar, fırlatma rampası ve 131 soket.",
            descEn: "226 modular spacecraft models, 14 ready rockets, 18 satellites, 63 rigged parts with Use animations, 387-piece hangar, launch pad and 131 sockets."
        },
        {
            uids: ["d2ed3e9c-1bcd-4002-9f46-46b7c1b0d3e0"],
            match: /provisions|farm to market/i,
            docsSlug: "farmtomarket",
            localCover: "/img/docs/farmtomarket/cover.jpg?v=20261226",
            descTr: "Çiftlikten pazara uzanan 378 Nanite 3D model: meyve, sebze, fidan, sera, kasa, yarı saydam kavanoz, süt ürünleri ve baharat çarşısı (UE 5.8–5.9 & Blender 5.3).",
            descEn: "378 Nanite 3D models from orchard and nursery to market stall: produce, crates, translucent glass jars, dairy and spice bazaar props (UE 5.8–5.9 & Blender 5.3)."
        },
        {
            uids: ["0ce086ee-9308-4042-aeda-b8c7e5eb3066"],
            match: /toy engineering bricks/i,
            docsSlug: "toyengineeringbricks",
            localCover: "/img/docs/toyengineeringbricks/cover.jpg?v=20261226",
            descTr: "208 mekanik yapım parçası, 37 kablo, 470 pim/aks soketi ve BP_TE_Machine ile çalışan 17 hareketli makine dahil 18 Blueprint yapı (UE 5.8 & Blender 5.3).",
            descEn: "208 technical construction parts, 37 cords, 470 pin/axle sockets and 18 Blueprint builds including 17 animated working machines via BP_TE_Machine."
        },
        {
            uids: [],
            match: /living nature/i,
            docsSlug: "livingnature",
            localCover: "/img/docs/livingnature/cover.jpg?v=20261228",
            descTr: "Su, hava, bitki örtüsü, zemin ve ıslanma tek plugin'de, birlikte yaşayan tek bir dünya olarak.",
            descEn: "Water, weather, foliage, ground and wetness in one plugin that works as one living world."
        },
        {
            uids: [],
            match: /living water/i,
            docsSlug: "livingwater",
            localCover: "/img/docs/livingwater/cover.jpg?v=20261228",
            descTr: "Karakterlere ve nesnelere tepki veren göller, nehirler, şelaleler ve deniz. 23 preset, yüzme, yüzen nesneler ve buz.",
            descEn: "Lakes, rivers, waterfalls and sea that react to characters and objects. 23 presets, swimming, floating objects and ice."
        },
        {
            uids: [],
            match: /living weather/i,
            docsSlug: "livingweather",
            localCover: "/img/docs/livingweather/cover.jpg?v=20261228",
            descTr: "Gece gündüz döngüsüyle yağmur, kar, dolu, sis ve fırtına. 11 preset, hava bölgeleri, ıslanan ve karlanan zemin.",
            descEn: "Rain, snow, hail, fog and storms with day and night. 11 presets, weather zones and a wet or snowy ground."
        },
        {
            uids: [],
            match: /living foliage/i,
            docsSlug: "livingfoliage",
            localCover: "/img/docs/livingfoliage/cover.jpg?v=20261228",
            descTr: "Karakterlerin çevresinde eğilen çimen ve çiçekler, dal dal hareket eden ağaçlar ve 5 preset'li rüzgâr.",
            descEn: "Grass and flowers that bend around characters, trees that move branch by branch, and wind with 5 presets."
        },
        {
            uids: [],
            match: /living ground/i,
            docsSlug: "livingground",
            localCover: "/img/docs/livingground/cover.jpg?v=20261228",
            descTr: "10 zemin setli otomatik landscape materyali, iz tutan çamur ve gerçek derinlikli kar.",
            descEn: "An automatic landscape material with 10 ground sets, mud that takes prints and snow with real depth."
        },
        {
            uids: [],
            match: /dynamic wetness/i,
            docsSlug: "dynamicwetness",
            localCover: "/img/docs/dynamicwetness/cover.jpg?v=20261228",
            descTr: "Karakterler, kıyafetler ve nesneler suya değdikleri yerden ıslanır, sonra kurur. Kurulum ve materyal değişikliği gerekmez.",
            descEn: "Characters, clothing and props get wet where they touch water, then dry. No setup and no material changes needed."
        },
        {
            uids: ["49701096-c67c-468e-851a-79afb589512b"],
            match: /modular toy bricks/i,
            docsSlug: "modulartoybricks",
            localCover: "/img/docs/modulartoybricks/cover.jpg?v=20261226",
            descTr: "1 cm / 0,5 cm ızgarada 135 modüler oyuncak yapım bloğu, 415 Stud/Top soketi, 32 materyal (opak, şeffaf, fosforlu) ve 24 ISM Blueprint yapısı.",
            descEn: "135 modular toy bricks on a 1 cm / 0.5 cm grid with 415 Stud/Top sockets, 32 materials (opaque, clear, glow) and 24 ISM Blueprint builds."
        },
        {
            uids: ["c2d0cdeb-625e-4b4c-9987-2f6da32c70e8"],
            match: /gym weights/i,
            docsSlug: "gymweights",
            localCover: "/img/docs/gymweights/cover.jpg?v=20261226",
            descTr: "Ø50 mm olimpik soket sistemli 109 ağırlık ve spor ekipmanı modeli (327 varyasyon), açık delikli plakalar, riglenmiş klipsler ve 6 dolu Blueprint.",
            descEn: "109 strength-training models and 327 variants with Ø50 mm Olympic socket snapping, open-bore weight plates, rigged collars and 6 loaded Blueprints."
        },
        {
            uids: ["4d78e79f-c171-4615-8938-3ea91db026cb"],
            match: /water bottles/i,
            docsSlug: "waterbottles",
            localCover: "/img/docs/waterbottles/cover.jpg?v=20261226",
            descTr: "107 su şişesi, çelik termos, spor matara, sürahi, 19 L damacana ve sebil (263 varyasyon); 21 riglenmiş Use animasyonu ve 9 yarı saydam materyal.",
            descEn: "107 water bottles, insulated flasks, shakers, carafes, 19 L jugs and dispensers (263 variants) with 21 rigged Use animations and 9 translucent MIs."
        },
        {
            uids: ["21f9e887-00f5-4c15-97a3-d709819dcda3"],
            match: /blood for gasp/i,
            docsSlug: "bloodforgasp",
            localCover: "/img/docs/bloodforgasp/cover.jpg?v=20261220",
            descTr: "Game Animation Sample için mermi kanı: yara fışkırması, düştüğü yerde leke bırakan damlalar, kanama ve büyüyen kan gölü.",
            descEn: "Bullet blood for the Game Animation Sample: wound sprays, droplets that leave splats where they land, bleeding and growing pools."
        },
        {
            uids: ["290b1d4d-c2a5-46f8-9d35-9a9554816b50"],
            match: /mover bodycam/i,
            docsSlug: "moverbodycam",
            localCover: "/img/docs/moverbodycam/cover.jpg?v=20261220",
            descTr: "Game Animation Sample için bodycam ve gerçek birinci şahıs görünüm, silahlar, eklentiler, envanter, ekipman, HUD ve entegre kan sistemi.",
            descEn: "Bodycam and true first-person view, weapons, attachments, inventory, gear, HUD and integrated blood system for the Game Animation Sample."
        },
        {
            uids: ["df5caee8-bb9b-4c37-93b2-28f73f999d76"],
            match: /bodycam for gasp|bodycamkit/i,
            docsSlug: "bodycamkit",
            localCover: "/img/docs/bodycamkit/cover.jpg?v=20261220",
            descTr: "Game Animation Sample için ücretsiz gerçek birinci şahıs bodycam kamera ve nişan çözücüsü. Eklentiyi açın, Play'e ve F'ye basın.",
            descEn: "Free true first-person bodycam camera and view solver for the Game Animation Sample. Enable the plugin, press Play, press F."
        },
        {
            uids: ["cf720fda-b8b1-48a1-9c07-0ef04714cc88"],
            match: /graphkit/i,
            docsSlug: "graphkit",
            localCover: "/img/docs/graphkit/cover.jpg?v=20261220",
            descTr: "Unreal Engine graf editörlerine fizikli ve RGB kablolar, modern node görünümü ve Shift + F ile tek tuşla otomatik düzen getirir.",
            descEn: "Brings physics & RGB cables, modern node styling and one-key auto layout (Shift + F) to Unreal Engine graph editors."
        },
        {
            uids: [],
            match: /meshmelt/i,
            docsSlug: "meshmelt",
            localCover: "/img/docs/meshmelt/cover.jpg?v=20261225",
            descTr: "Kayaları, gövdeleri ve duvarları araziyle ve birbirleriyle kaynaştırır: materyal değişikliği yok, 10 preset, tek volume ile bütün alan.",
            descEn: "Blends rocks, trunks and walls with the terrain and with each other: no material changes, 10 presets, one volume for a whole area."
        },
        {
            uids: [],
            match: /verdant ivy/i,
            docsSlug: "verdantivy",
            localCover: "/img/docs/verdantivy/cover.jpg?v=20261225",
            descTr: "Level'ınıza sarmaşık, çiçek ve liana boyayan editör modu: 16 preset, büyüme, mevsimler ve ip fizikli lianalar.",
            descEn: "Editor mode that paints ivy, creepers, blossoms and lianas onto your level: 16 presets, growth, seasons and lianas with rope physics."
        },
        {
            uids: [],
            match: /tiny mover/i,
            docsSlug: "tinymoverkit",
            localCover: "/img/docs/tinymoverkit/cover.jpg?v=20261220",
            descTr: "Unity 6 için bağımsız fizikli eller, uzayan IK kollar, taşıma/fırlatma, tırmanma ve Netcode tabanlı online co-op karakter kiti.",
            descEn: "Physics character kit for Unity 6 with independent grabbing hands, stretchy IK arms, carry & throw, climbing and Netcode online co-op."
        }
    ];

    var COPY = {
        tr: {
            free: "Ücretsiz",
            from: "Başlangıç",
            pro: "Pro",
            viewFab: "Fab'da aç ↗",
            docs: "Dokümantasyon",
            typePlugin: "Araç & Plugin",
            type3d: "3D Model",
            typeAsset: "Varlık",
            methodPlugin: "Kod Eklentisi",
            methodProject: "Tam Proje",
            methodPack: "Varlık Paketi",
            liveStatus: "Fab mağazasıyla senkronize",
            snapshotStatus: "Fab katalog verisi",
            countUnit: "ürün yayında",
            empty: "Aramanızla eşleşen Fab ürünü bulunamadı.",
            catMap: {
                "Spacecraft": "Uzay Araçları",
                "Uzay Gemileri": "Uzay Araçları",
                "Food & Drink": "Gıda & Pazar",
                "Yiyecek ve İçecek": "Gıda & Pazar",
                "Beverages": "İçecek & Su",
                "İçecekler": "İçecek & Su",
                "Toys": "Oyuncak & Mekanik",
                "Oyuncaklar": "Oyuncak & Mekanik",
                "Sports": "Spor & Ekipman",
                "Spor": "Spor & Ekipman",
                "Game Mechanics": "Oyun Mekaniği",
                "Oyun Mekanikleri": "Oyun Mekaniği",
                "Engine Tools": "Motor Araçları",
                "Motor Araçları": "Motor Araçları"
            }
        },
        en: {
            free: "Free",
            from: "From",
            pro: "Pro",
            viewFab: "View on Fab ↗",
            docs: "Documentation",
            typePlugin: "Tool & Plugin",
            type3d: "3D Model",
            typeAsset: "Asset",
            methodPlugin: "Code Plugin",
            methodProject: "Complete Project",
            methodPack: "Asset Pack",
            liveStatus: "Synced with Fab store",
            snapshotStatus: "Fab catalog feed",
            countUnit: "products live",
            empty: "No Fab products match your filter.",
            catMap: {
                "Uzay Gemileri": "Spacecraft",
                "Yiyecek ve İçecek": "Food & Drink",
                "İçecekler": "Beverages",
                "Oyuncaklar": "Toys",
                "Spor": "Sports",
                "Oyun Mekanikleri": "Game Mechanics",
                "Motor Araçları": "Engine Tools"
            }
        }
    };

    function getLang() {
        var l = (document.documentElement.lang || "tr").slice(0, 2).toLowerCase();
        return l === "tr" ? "tr" : "en";
    }

    function findMeta(item) {
        for (var i = 0; i < KNOWN_META.length; i++) {
            var m = KNOWN_META[i];
            if (item.uid && m.uids.indexOf(item.uid) !== -1) return m;
            if (item.title && m.match.test(item.title)) return m;
        }
        return null;
    }

    function esc(s) {
        return String(s == null ? "" : s)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function formatPrice(val) {
        if (typeof val !== "number") return "";
        return "$" + val.toFixed(2).replace(/\.00$/, "");
    }

    function formatDate(iso, lang) {
        if (!iso) return "";
        var d = new Date(iso);
        if (isNaN(d.getTime())) return iso.slice(0, 10);
        try {
            return d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            });
        } catch (e) {
            return iso.slice(0, 10);
        }
    }

    function formatBadges(item, c) {
        var badges = [];
        (item.formats || []).forEach(function (f) {
            if (!f || !f.name) return;
            var label = f.name;
            if (f.versions && f.versions.length) {
                var v = f.versions;
                label += " " + (v.length > 1 ? v[0] + "–" + v[v.length - 1] : v[0]);
            }
            badges.push(label);
            if (f.method === "code_plugin") badges.push(c.methodPlugin);
            else if (f.method === "complete_project") badges.push(c.methodProject);
            else if (f.method === "asset_pack") badges.push(c.methodPack);
        });
        if (item.category && item.category.name) {
            badges.push(c.catMap[item.category.name] || item.category.name);
        }
        return badges.filter(function (b, idx) { return b && badges.indexOf(b) === idx; });
    }

    function loadCatalog() {
        var isLocal = location.hostname === "127.0.0.1" || location.hostname === "localhost";
        if (isLocal) {
            return fetch("/data/fab-products.json").then(function (r) { return r.json(); });
        }
        return fetch("/api/fab")
            .then(function (r) {
                if (!r.ok) throw new Error("api_" + r.status);
                return r.json();
            })
            .then(function (d) {
                if (!d || !Array.isArray(d.items) || !d.items.length) throw new Error("empty");
                return d;
            })
            .catch(function () {
                return fetch("/data/fab-products.json").then(function (r) { return r.json(); });
            });
    }

    // Ana sayfadaki Fab vitrin kartını (varsa) güncel ürün sayısı ve mini önizlemelerle besler
    function hydrateHomeWidget(data) {
        var items = (data && data.items) || [];
        if (!items.length) return;

        document.querySelectorAll("[data-fab-count]").forEach(function (el) {
            el.textContent = String(items.length);
        });

        var strip = document.querySelector("[data-fab-strip]");
        if (strip) {
            strip.innerHTML = items.slice(0, 4).map(function (it) {
                var meta = findMeta(it);
                var img = (meta && meta.localCover) || it.thumb640 || it.thumb || "";
                var priceTxt = it.isFree ? (getLang() === "tr" ? "Ücretsiz" : "Free") : formatPrice(it.price);
                return '<a class="fab-mini" href="' + esc(it.url || STORE_URL) + '" target="_blank" rel="noopener noreferrer">' +
                    '<span class="fab-mini-thumb"><img src="' + esc(img) + '" alt="' + esc(it.title) + '" loading="lazy"></span>' +
                    '<span class="fab-mini-meta"><b>' + esc(it.title) + '</b><small>' + esc(priceTxt) + '</small></span>' +
                    '</a>';
            }).join("");
        }
    }

    // /fab.html ve /en/fab.html üzerindeki tam mağaza görünümünü oluşturur
    function hydrateStorePage(root, data) {
        var items = (data && data.items) || [];
        var seller = (data && data.seller) || {};
        var state = { filter: "all", sort: "newest", query: "" };

        var avatarEl = root.querySelector("[data-fab-avatar]");
        if (avatarEl && seller.avatar) {
            avatarEl.src = seller.avatar;
            avatarEl.hidden = false;
        }

        var statusEl = root.querySelector("[data-fab-status]");
        var totalEl = root.querySelector("[data-fab-total]");
        var gridEl = root.querySelector("[data-fab-grid]");
        var upcomingEl = root.querySelector("[data-fab-upcoming]");
        var searchInput = root.querySelector("[data-fab-search]");
        var sortSelect = root.querySelector("[data-fab-sort]");
        var filterBtns = [].slice.call(root.querySelectorAll("[data-fab-filter]"));

        // Yakında bölümündeki herhangi bir ürün Fab'da yayına girerse kartını otomatik gizle
        if (upcomingEl) {
            var liveSlugs = {};
            items.forEach(function (it) {
                var m = findMeta(it);
                if (m && m.docsSlug) liveSlugs[m.docsSlug] = true;
            });
            var upCards = [].slice.call(upcomingEl.querySelectorAll("[data-upcoming-slug]"));
            var visibleCount = 0;
            upCards.forEach(function (card) {
                var slug = card.getAttribute("data-upcoming-slug");
                var isLive = Boolean(slug && liveSlugs[slug]);
                card.hidden = isLive;
                if (!isLive) visibleCount++;
            });
            if (upCards.length > 0) {
                upcomingEl.hidden = (visibleCount === 0);
            }
        }

        function updateCounts() {
            var counts = {
                all: items.length,
                plugin: items.filter(function (x) { return x.listingType === "tool-and-plugin"; }).length,
                model: items.filter(function (x) { return x.listingType !== "tool-and-plugin"; }).length,
                free: items.filter(function (x) { return x.isFree; }).length
            };
            filterBtns.forEach(function (btn) {
                var key = btn.getAttribute("data-fab-filter");
                var badge = btn.querySelector("span");
                if (badge && counts[key] !== undefined) badge.textContent = String(counts[key]);
            });
        }

        function render() {
            var lang = getLang();
            var c = COPY[lang] || COPY.en;

            if (statusEl) {
                statusEl.textContent = data && data.source === "live" ? c.liveStatus : c.snapshotStatus;
            }
            if (totalEl) {
                totalEl.textContent = items.length + " " + c.countUnit;
            }

            var q = state.query.trim().toLowerCase();
            var filtered = items.filter(function (it) {
                if (state.filter === "plugin" && it.listingType !== "tool-and-plugin") return false;
                if (state.filter === "model" && it.listingType === "tool-and-plugin") return false;
                if (state.filter === "free" && !it.isFree) return false;
                if (!q) return true;
                var meta = findMeta(it);
                var hay = [
                    it.title,
                    meta ? (lang === "tr" ? meta.descTr : meta.descEn) : "",
                    it.category && it.category.name,
                    (it.tags || []).join(" "),
                    (it.formats || []).map(function (f) { return f.name + " " + (f.versions || []).join(" "); }).join(" ")
                ].join(" ").toLowerCase();
                return hay.indexOf(q) !== -1;
            });

            filtered.sort(function (a, b) {
                if (state.sort === "price-asc") return (a.price || 0) - (b.price || 0);
                if (state.sort === "price-desc") return (b.price || 0) - (a.price || 0);
                return String(b.publishedAt || "").localeCompare(String(a.publishedAt || ""));
            });

            if (!filtered.length) {
                gridEl.innerHTML = '<div class="fab-empty">' + esc(c.empty) + '</div>';
                return;
            }

            var docsPrefix = lang === "tr" ? "/docs/tr/fab/" : "/docs/fab/";

            gridEl.innerHTML = filtered.map(function (it) {
                var meta = findMeta(it);
                var img = (meta && meta.localCover) || it.thumb || it.mediaUrl || "";
                var fallbackAttr = (it.thumb && meta && meta.localCover) ? ' onerror="this.onerror=null;this.src=\'' + esc(it.thumb) + '\'"' : "";
                var accent = it.isFree ? "#a3c96f" : (it.listingType === "3d-model" ? "#8fd3ff" : "#b39cff");
                var typeLabel = it.listingType === "tool-and-plugin" ? c.typePlugin : (it.listingType === "3d-model" ? c.type3d : c.typeAsset);
                var priceLabel = it.isFree ? c.free : formatPrice(it.price);
                var proNote = (!it.isFree && typeof it.proPrice === "number") ? (c.pro + " " + formatPrice(it.proPrice)) : "";
                var badges = formatBadges(it, c);
                var desc = meta ? (lang === "tr" ? meta.descTr : meta.descEn) : "";
                var docsUrl = (meta && meta.docsSlug) ? (docsPrefix + meta.docsSlug + "/") : "";
                var ratingHtml = (it.rating && it.rating.total > 0)
                    ? '<span class="fab-rating" aria-label="Rating">★ ' + Number(it.rating.average).toFixed(1) + ' <em>(' + it.rating.total + ')</em></span>'
                    : "";
                var tagsHtml = (it.tags && it.tags.length)
                    ? '<div class="fab-tags">' + it.tags.slice(0, 5).map(function (t) { return '<span>#' + esc(t) + '</span>'; }).join("") + '</div>'
                    : "";

                return '<article class="fab-card" style="--c:' + accent + '">' +
                    '<a class="fab-shot" href="' + esc(it.url || STORE_URL) + '" target="_blank" rel="noopener noreferrer">' +
                        '<img src="' + esc(img) + '" alt="' + esc(it.title) + '" loading="lazy" width="1280" height="720"' + fallbackAttr + '>' +
                        '<span class="fab-type-pill">' + esc(typeLabel) + '</span>' +
                        '<span class="fab-price-pill' + (it.isFree ? " is-free" : "") + '">' + esc(priceLabel) + '</span>' +
                    '</a>' +
                    '<div class="fab-body">' +
                        '<div class="fab-meta-row">' +
                            '<div class="fab-badges">' + badges.map(function (b) { return '<span class="fab-badge">' + esc(b) + '</span>'; }).join("") + '</div>' +
                            ratingHtml +
                        '</div>' +
                        '<h2><a href="' + esc(it.url || STORE_URL) + '" target="_blank" rel="noopener noreferrer">' + esc(it.title) + '</a></h2>' +
                        (desc ? '<p class="fab-desc">' + esc(desc) + '</p>' : '') +
                        tagsHtml +
                        '<div class="fab-foot">' +
                            '<div class="fab-foot-info">' +
                                '<span class="fab-date">' + esc(formatDate(it.publishedAt, lang)) + '</span>' +
                                (proNote ? '<span class="fab-tier">' + esc(proNote) + '</span>' : '') +
                            '</div>' +
                            '<div class="fab-actions">' +
                                (docsUrl ? '<a class="fab-btn ghost" href="' + esc(docsUrl) + '">' + esc(c.docs) + '</a>' : '') +
                                '<a class="fab-btn primary" href="' + esc(it.url || STORE_URL) + '" target="_blank" rel="noopener noreferrer">' + esc(c.viewFab) + '</a>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</article>';
            }).join("");
        }

        filterBtns.forEach(function (btn) {
            btn.addEventListener("click", function () {
                state.filter = btn.getAttribute("data-fab-filter") || "all";
                filterBtns.forEach(function (b) {
                    var on = b === btn;
                    b.classList.toggle("is-active", on);
                    b.setAttribute("aria-pressed", String(on));
                });
                render();
            });
        });

        if (searchInput) {
            searchInput.addEventListener("input", function () {
                state.query = searchInput.value || "";
                render();
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener("change", function () {
                state.sort = sortSelect.value || "newest";
                render();
            });
        }

        updateCounts();
        render();
    }

    var storeRoot = document.querySelector("[data-fab-store]");
    var hasHomeWidget = document.querySelector("[data-fab-count], [data-fab-strip]");
    if (!storeRoot && !hasHomeWidget) return;

    loadCatalog().then(function (data) {
        if (hasHomeWidget) hydrateHomeWidget(data);
        if (storeRoot) hydrateStorePage(storeRoot, data);
    }).catch(function () {});
})();
