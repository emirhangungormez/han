// HAN ana sayfası: kablo, oyun kutusu, yol haritası ve gezinme.
(function () {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var $ = function (s, r) { return (r || document).querySelector(s); };
    var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var NS = "http://www.w3.org/2000/svg";

    // Bölüme kaydır ya da sayfaya git (3D oyun kolu da bunu kullanır)
    window.HANgo = function (target) {
        if (!target) return;
        if (target.charAt(0) === "#") {
            var el = document.querySelector(target);
            if (target === "#top") window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
            else if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        } else {
            window.location.href = target;
        }
    };


    // ======================================================================
    // ORTADAKİ HAP MENÜ: bulunulan bölümün adı, ilerleme halkası, açılır liste
    // ======================================================================
    var pill = $(".pill");
    if (pill) {
        var label = $(".pill-label", pill);
        var icon = $(".pill-icon", pill);
        var links = $$(".pill-list a[data-sec]", pill);
        var secs = links.map(function (x) { return { id: x.getAttribute("data-sec"), link: x, el: document.getElementById(x.getAttribute("data-sec")) }; });
        var CIRC = 2 * Math.PI * 7;
        var current = "";
        var updateNav = function () {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var prog = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
            var now = secs[0];
            secs.forEach(function (x) { if (x.el && x.el.getBoundingClientRect().top <= window.innerHeight * 0.35) now = x; });
            var open = pill.classList.contains("is-open");
            var text = open ? pill.getAttribute("data-brand") : now.link.getAttribute("data-name");
            if (text !== current) {
                current = text;
                label.textContent = text;
                label.style.animation = "none";
                void label.offsetWidth;
                label.style.animation = "";
            }
            links.forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-sec") === now.id); });
            if (open) icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>';
            else if (now === secs[0]) icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
            else icon.innerHTML = '<svg class="pill-ring" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2"/><circle cx="10" cy="10" r="7" fill="none" stroke="#a3c96f" stroke-width="2" stroke-linecap="round" stroke-dasharray="' + CIRC.toFixed(2) + '" stroke-dashoffset="' + (CIRC * (1 - prog)).toFixed(2) + '"/></svg>';
        };
        var setOpen = function (v) {
            pill.classList.toggle("is-open", v);
            pill.style.height = v ? 44 + $(".pill-list", pill).scrollHeight + "px" : "44px";
            $(".pill-bar", pill).setAttribute("aria-expanded", String(v));
            current = "";
            updateNav();
        };
        $(".pill-bar", pill).addEventListener("click", function () { setOpen(!pill.classList.contains("is-open")); });
        $$(".pill-list a", pill).forEach(function (x) { x.addEventListener("click", function () { setOpen(false); }); });
        document.addEventListener("click", function (e) { if (!e.target.closest(".pill")) setOpen(false); });
        window.addEventListener("scroll", updateNav, { passive: true });
        window.addEventListener("resize", updateNav);
        updateNav();
    }

    // Bölümler ekrana girince yumuşakça belirir
    var reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
        var ro = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); } });
        }, { rootMargin: "0px 0px -10% 0px" });
        reveals.forEach(function (el) { ro.observe(el); });
    } else reveals.forEach(function (el) { el.classList.add("is-in"); });

    // ======================================================================
    // OYUNLAR: 16:9 film kareleri dönen bir kutunun yüzleri
    // ======================================================================
    var reel = $(".reel");
    var box = $(".box");
    var faces = $$(".face");
    var infoEl = $(".reel-info");
    var dotEls = $$(".reel-dots i");
    var data = faces.map(function (f) { return JSON.parse(f.getAttribute("data-info")); });
    var pos = 0, vpos = 0, active = -1;
    var rx = 0, ry = 0, trx = 0, try_ = 0;

    var setActive = function (i) {
        if (i === active) return;
        active = i;
        dotEls.forEach(function (d, k) { d.classList.toggle("on", k === i); });
        faces.forEach(function (f, k) {
            var v = $("video", f);
            if (!v) return;
            if (k === i) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else v.pause();
        });
        if (!infoEl) return;
        infoEl.classList.add("is-swapping");
        setTimeout(function () {
            var g = data[i];
            $("[data-r=index]").textContent = String(i + 1).padStart(2, "0") + " — " + String(data.length).padStart(2, "0");
            $("[data-r=title]").textContent = g.title;
            $("[data-r=genre]").textContent = g.genre;
            $("[data-r=desc]").textContent = g.desc;
            $("[data-r=meta]").innerHTML = g.meta.map(function (m) { return '<span class="tag"><i style="background:' + m[1] + '"></i>' + m[0] + "</span>"; }).join("");
            $("[data-r=links]").innerHTML = g.links.map(function (l, k) {
                var ext = /^https?:/.test(l[1]);
                return '<a class="' + (k === 0 ? "strong" : "") + '" href="' + l[1] + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + l[0] + (ext ? " ↗" : " →") + "</a>";
            }).join("");
            infoEl.classList.remove("is-swapping");
        }, 220);
    };

    var reelTarget = function () {
        var r = reel.getBoundingClientRect();
        var span = reel.offsetHeight - window.innerHeight;
        var p = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
        var raw = p * (faces.length - 1);
        var i = Math.min(faces.length - 2, Math.floor(raw));
        var f = raw - i;
        var e = clamp((f - 0.22) / 0.56, 0, 1);
        e = e * e * (3 - 2 * e);
        return raw >= faces.length - 1 ? faces.length - 1 : i + e;
    };

    if (reel) {
        reel.addEventListener("pointermove", function (e) {
            var r = box.getBoundingClientRect();
            trx = clamp((e.clientY - (r.top + r.height / 2)) / r.height, -1, 1);
            try_ = clamp((e.clientX - (r.left + r.width / 2)) / r.width, -1, 1);
        });
        reel.addEventListener("pointerleave", function () { trx = try_ = 0; });
    }

    var reelTick = function (now) {
        requestAnimationFrame(reelTick);
        if (!reel) return;
        var r = reel.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        var target = reelTarget();
        // Yay: hedefe biraz esneyerek oturur
        var dt = 1 / 60;
        vpos += (target - pos) * 120 * dt;
        vpos *= Math.exp(-15 * dt);
        pos += vpos * dt;
        if (reduced) pos = target;
        rx += (trx - rx) * 0.08;
        ry += (try_ - ry) * 0.08;
        var h = faces[0].offsetHeight;
        box.style.setProperty("--h", h + "px");
        box.style.transform = "translateZ(" + (-h / 2).toFixed(1) + "px) rotateX(" + (pos * 90 - rx * 4).toFixed(3) + "deg) rotateY(" + (ry * 6).toFixed(3) + "deg)";
        faces.forEach(function (f, k) {
            var ang = (pos - k) * 90;
            var lit = Math.cos((ang * Math.PI) / 180);
            var shade = $(".face-shade", f);
            if (shade) shade.style.opacity = String(clamp(1 - lit, 0, 1) * 0.85);
        });
        setActive(Math.round(clamp(pos, 0, faces.length - 1)));
    };
    if (reel) {
        faces.forEach(function (f, k) {
            f.style.setProperty("--k", k);
        });
        requestAnimationFrame(reelTick);
    }

    // ======================================================================
    // YOL HARİTASI: şehir haritası. Sürüklenir, + / − ile yakınlaşır,
    // duraklara tıklayınca alttaki kart o durağı gösterir.
    // ======================================================================
    var gmap = $(".gmap");
    if (gmap) {
        var layer = $(".gmap-layer", gmap);
        var card = $(".gmap-card", gmap);
        var pinsEl = $$(".g-pin", gmap);
        var MW = 1200, MH = 700;
        var z = 1, minZ = 1, maxZ = 2.4, ox = 0, oy = 0;
        var apply = function () {
            var r = gmap.getBoundingClientRect();
            ox = clamp(ox, r.width - MW * z, 0);
            oy = clamp(oy, r.height - MH * z, 0);
            layer.style.transform = "translate(" + ox.toFixed(1) + "px," + oy.toFixed(1) + "px) scale(" + z.toFixed(4) + ")";
            layer.style.setProperty("--inv", (1 / z).toFixed(4));
        };
        var fit = function () {
            var r = gmap.getBoundingClientRect();
            minZ = Math.max(r.width / MW, r.height / MH);
            z = Math.max(z, minZ);
            if (!gmap.dataset.ready) {
                z = Math.max(minZ, Math.min(maxZ, r.width < 700 ? minZ * 1.25 : minZ * 1.02));
                var focus = JSON.parse(gmap.getAttribute("data-focus"));
                ox = r.width / 2 - focus[0] * z;
                oy = r.height / 2 - focus[1] * z;
                gmap.dataset.ready = "1";
            }
            apply();
        };
        var zoomBy = function (f, cx, cy) {
            var r = gmap.getBoundingClientRect();
            if (cx === undefined) { cx = r.width / 2; cy = r.height / 2; }
            var nz = clamp(z * f, minZ, maxZ);
            ox = cx - ((cx - ox) / z) * nz;
            oy = cy - ((cy - oy) / z) * nz;
            z = nz;
            layer.style.transition = "transform .35s cubic-bezier(.2,.8,.2,1)";
            apply();
            setTimeout(function () { layer.style.transition = ""; }, 360);
        };
        $$("[data-zoom]", gmap).forEach(function (btn) {
            btn.addEventListener("click", function (e) { e.stopPropagation(); zoomBy(btn.getAttribute("data-zoom") === "in" ? 1.35 : 1 / 1.35); });
        });
        var drag = null;
        gmap.addEventListener("pointerdown", function (e) {
            if (e.target.closest("button, .gmap-card, .g-pin")) return;
            drag = { x: e.clientX, y: e.clientY, ox: ox, oy: oy };
            gmap.classList.add("is-dragging");
            gmap.setPointerCapture(e.pointerId);
        });
        gmap.addEventListener("pointermove", function (e) {
            if (!drag) return;
            ox = drag.ox + e.clientX - drag.x;
            oy = drag.oy + e.clientY - drag.y;
            apply();
        });
        var endDrag = function () { drag = null; gmap.classList.remove("is-dragging"); };
        gmap.addEventListener("pointerup", endDrag);
        gmap.addEventListener("pointercancel", endDrag);
        gmap.addEventListener("wheel", function (e) {
            if (!e.ctrlKey && !e.metaKey) return;
            e.preventDefault();
            var r = gmap.getBoundingClientRect();
            zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - r.left, e.clientY - r.top);
        }, { passive: false });

        var showStop = function (pin) {
            pinsEl.forEach(function (x) { x.classList.toggle("on", x === pin); });
            var d = JSON.parse(pin.getAttribute("data-stop"));
            card.classList.add("is-swapping");
            setTimeout(function () {
                $("[data-c=small]", card).textContent = d.small;
                $("[data-c=title]", card).textContent = d.title;
                $("[data-c=text]", card).textContent = d.text;
                $("[data-c=state]", card).textContent = d.when;
                $("[data-c=step]", card).textContent = d.step;
                card.classList.remove("is-swapping");
            }, 120);
        };
        pinsEl.forEach(function (x) { x.addEventListener("click", function () { showStop(x); }); });
        window.addEventListener("resize", fit);
        fit();
    }

    // 3D harita: durak etiketine tıklayınca bilgi kartı o durağı gösterir
    var m3 = $(".map3d");
    if (m3) {
        var mcard = $(".m-card", m3);
        var mpins = $$(".m-pin", m3);
        // eski tarayıcılarda (overflow: clip yoksa) odaklanan etiket haritayı kaydırmasın
        m3.addEventListener("scroll", function () { m3.scrollLeft = 0; m3.scrollTop = 0; });
        mpins.forEach(function (pin) {
            pin.addEventListener("click", function () {
                mpins.forEach(function (x) { x.classList.toggle("on", x === pin); });
                var d = JSON.parse(pin.getAttribute("data-stop"));
                mcard.classList.add("is-swapping");
                setTimeout(function () {
                    $("[data-c=small]", mcard).textContent = d.small;
                    $("[data-c=title]", mcard).textContent = d.title;
                    $("[data-c=text]", mcard).textContent = d.text;
                    $("[data-c=state]", mcard).textContent = d.when;
                    $("[data-c=step]", mcard).textContent = d.step;
                    // simge yerlerin bir kısmı ilgili sayfaya bağlanır (Fab Market → Fab, yatırımcı → Pitch, oyunlar → Steam)
                    var ml = $("[data-c=link]", mcard);
                    if (ml) {
                        ml.hidden = !d.link;
                        if (d.link) {
                            var isExt = /^https?:/.test(d.link);
                            ml.href = d.link;
                            ml.textContent = d.linkLabel + (isExt ? " ↗" : " →");
                            if (isExt) { ml.target = "_blank"; ml.rel = "noopener noreferrer"; }
                            else { ml.removeAttribute("target"); ml.removeAttribute("rel"); }
                        }
                    }
                    mcard.classList.toggle("is-swapping", false);
                }, 120);
            });
        });
    }

    // ======================================================================
    // KONSOL: alt kısma gelince disk çıkar
    // ======================================================================
    var conSection = $("#console3d");
    var conOpen = null;
    var checkConsole = function () {
        if (!conSection || !window.HAN3D || !window.HAN3D.setConsoleOpen) return;
        var r = conSection.getBoundingClientRect();
        var seen = (Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) / Math.max(1, r.height);
        var open = seen > 0.55;
        if (open !== conOpen) {
            conOpen = open;
            window.HAN3D.setConsoleOpen(open);
        }
    };
    window.addEventListener("scroll", checkConsole, { passive: true });
    window.addEventListener("resize", checkConsole);
    window.addEventListener("han3d:ready", checkConsole);

    // ======================================================================
    // YOUTUBE: @han23studio son videoları (/api/videos yayında otomatik günceller)
    // ======================================================================
    var ytRow = $("[data-yt-feed]");
    if (ytRow && window.fetch && location.hostname !== "127.0.0.1" && location.hostname !== "localhost") {
        fetch("/api/videos").then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
            if (!list || !list.length) return;
            var tpl = $(".yt-card", ytRow);
            if (!tpl) return;
            ytRow.innerHTML = "";
            list.forEach(function (v) {
                var a = tpl.cloneNode(true);
                a.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(v.id);
                var img = $("img", a);
                if (img) img.src = "https://i.ytimg.com/vi/" + encodeURIComponent(v.id) + "/hqdefault.jpg";
                var title = $("b", a);
                if (title) title.textContent = v.title;
                var date = $("small", a);
                if (date) date.textContent = v.date;
                ytRow.appendChild(a);
            });
        }).catch(function () {});
    }

    // ======================================================================
    if (faces.length) setActive(0);
})();

// Açılıştaki oyun videosu yalnızca ekrandayken oynar; aşağıdaki 3D sahnelerle
// (konsol, disk inceleme) işlemci ve ekran kartı için yarışmasın.
(function () {
    var video = document.querySelector(".hero-video video");
    if (!video || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
            else video.pause();
        });
    }).observe(video);
})();
