// HAN ana sayfası: 3D oyun kolu (giriş) ve 3D konsol (alt bilgi).
// Modeller tamamen kodla üretilir; dışarıdan model dosyası indirilmez.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { MapControls } from "three/addons/controls/MapControls.js";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const api = (window.HAN3D = window.HAN3D || {});

// ---------------------------------------------------------------------------
// Ortak yardımcılar
// ---------------------------------------------------------------------------
function makeRenderer(canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    return renderer;
}

function makeEnvironment(renderer, scene) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    const key = new THREE.DirectionalLight("#ffffff", 1.6);
    key.position.set(-3, 8, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight("#fff4e6", 0.6);
    rim.position.set(5, 3, -4);
    scene.add(rim);
}

// Yumuşak temas gölgesi: radyal gradyanlı bir düzlem
function contactShadow(width, depth, opacity) {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, `rgba(0,0,0,${opacity})`);
    grad.addColorStop(0.55, `rgba(0,0,0,${opacity * 0.45})`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(width, depth),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
    );
    mesh.rotation.x = -Math.PI / 2;
    return mesh;
}

function plastic(color, opts = {}) {
    return new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.4, ...opts });
}

// logo.svg'yi düz bir 3D şekle çevirir
async function logoMesh(url, width, color) {
    const text = await fetch(url).then((r) => r.text());
    const data = new SVGLoader().parse(text);
    const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
    const geo = new THREE.ShapeGeometry(shapes, 12);
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const s = width / (bb.max.x - bb.min.x);
    geo.translate(-(bb.max.x + bb.min.x) / 2, -(bb.max.y + bb.min.y) / 2, 0);
    geo.scale(s, -s, 1);
    geo.rotateX(-Math.PI / 2);
    return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.6, side: THREE.DoubleSide }));
}

function textPlane(text, w, h, color) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const g = c.getContext("2d");
    g.fillStyle = color;
    g.font = "500 30px Geist, Inter, system-ui, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 128, 34);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    return m;
}

function toPage(vec, camera, canvas) {
    const v = vec.clone().project(camera);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + window.scrollX + ((v.x + 1) / 2) * r.width, y: r.top + window.scrollY + ((1 - v.y) / 2) * r.height };
}

// Oyun kolu sesleri: dosya yok, tarayıcının ses motoruyla anlık üretilir
let audioCtx = null;
const NOTES = [523.25, 659.25, 783.99, 880.0]; // Do, Mi, Sol, La
function padSound(kind, i = 0) {
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        return;
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const t = audioCtx.currentTime;
    const out = audioCtx.createGain();
    out.gain.value = 0.18;
    out.connect(audioCtx.destination);
    const blip = (freq, type, start, dur, vol, slide) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, t + start);
        if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + start + dur);
        g.gain.setValueAtTime(0.0001, t + start);
        g.gain.exponentialRampToValueAtTime(vol, t + start + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + start + dur);
        o.connect(g);
        g.connect(out);
        o.start(t + start);
        o.stop(t + start + dur + 0.02);
    };
    // Plastik tuşun mekanik tıkı
    blip(2400, "square", 0, 0.012, 0.25, 0.4);
    if (kind === "note") { blip(NOTES[i % 4], "triangle", 0.005, 0.32, 0.9); blip(NOTES[i % 4] * 2, "sine", 0.005, 0.18, 0.2); }
    else if (kind === "dpad") blip(220, "square", 0.004, 0.05, 0.35, 0.6);
    else if (kind === "home") { blip(659.25, "sine", 0.005, 0.25, 0.7); blip(987.77, "sine", 0.09, 0.35, 0.6); }
    else blip(1200, "sine", 0.004, 0.06, 0.4);
}

function onVisible(el, cb) {
    if (!("IntersectionObserver" in window)) return cb(true);
    new IntersectionObserver((e) => cb(e[0].isIntersecting), { rootMargin: "120px" }).observe(el);
}

// ---------------------------------------------------------------------------
// 1) Oyun kolu: iki tutamaklı, iki analog çubuklu modern bir kol
//    (dokunmatik panel, ışık şeridi). Marka sembolü yok; tuşlar renkli halkalı.
// ---------------------------------------------------------------------------
async function gamepad(canvas) {
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    makeEnvironment(renderer, scene);
    const camera = new THREE.PerspectiveCamera(24, 1.45, 0.1, 100);
    const BASE_ASPECT = 1.45;

    const pad = new THREE.Group();
    scene.add(pad);

    // Gövde: sağ yarının dış hattı, sol yarı aynalanır
    const R = [[0, 1.02], [0.7, 1.08], [1.45, 1.06], [2.05, 0.94], [2.5, 0.64], [2.74, 0.08], [2.8, -0.66], [2.74, -1.42], [2.55, -2.0], [2.22, -2.27], [1.88, -2.19], [1.64, -1.76], [1.4, -1.2], [1.08, -0.88], [0.6, -0.76], [0, -0.74]];
    const ring = R.concat(R.slice(1, -1).reverse().map(([x, y]) => [-x, y]));
    const shape = new THREE.Shape();
    shape.moveTo(ring[0][0], ring[0][1]);
    shape.splineThru(ring.slice(1).concat([ring[0]]).map(([x, y]) => new THREE.Vector2(x, y)));
    const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.18, bevelSegments: 12, curveSegments: 240 });
    bodyGeo.rotateX(-Math.PI / 2);
    const TOP = 0.62;
    pad.add(new THREE.Mesh(bodyGeo, plastic("#f4f3f0", { roughness: 0.5, clearcoat: 0.25, sheen: 0.5, sheenColor: new THREE.Color("#ffffff") })));

    const dark = (c = "#2a2a2d", o = {}) => plastic(c, { roughness: 0.5, clearcoat: 0.3, ...o });

    // Omuz tuşları
    [-1, 1].forEach((s) => {
        const sh = new THREE.Mesh(new RoundedBoxGeometry(1.05, 0.2, 0.34, 4, 0.08), plastic("#e9e8e4"));
        sh.position.set(s * 1.85, 0.32, -1.06);
        sh.rotation.y = -s * 0.12;
        pad.add(sh);
    });

    // Dokunmatik panel ve iki yanındaki ışık şeridi
    const touch = new THREE.Mesh(new RoundedBoxGeometry(1.62, 0.07, 0.92, 4, 0.06), dark("#2b2b2e", { roughness: 0.75, clearcoat: 0.1 }));
    touch.position.set(0, TOP + 0.015, -0.4);
    pad.add(touch);
    const lightMat = new THREE.MeshStandardMaterial({ color: "#7fa3ff", emissive: "#4f7bff", emissiveIntensity: 1.4, roughness: 0.3 });
    [-1, 1].forEach((s) => {
        const bar = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.04, 0.78, 2, 0.02), lightMat);
        bar.position.set(s * 0.9, TOP + 0.01, -0.4);
        pad.add(bar);
    });

    const keys = [];
    const addKey = (mesh, data) => { mesh.userData = { kind: "key", base: mesh.position.y, group: mesh, ...data }; keys.push(mesh); pad.add(mesh); };

    // Yön tuşları: dört ayrı parça
    const dirs = [["up", 0, -0.27], ["down", 0, 0.27], ["left", -0.27, 0], ["right", 0.27, 0]];
    dirs.forEach(([dir, dx, dz]) => {
        const horiz = dx !== 0;
        const k = new THREE.Mesh(new RoundedBoxGeometry(horiz ? 0.3 : 0.22, 0.12, horiz ? 0.22 : 0.3, 4, 0.05), dark());
        k.position.set(-1.78 + dx, TOP + 0.05, -0.28 + dz);
        addKey(k, { dir });
        const tri = new THREE.Mesh(new THREE.CircleGeometry(0.045, 3), new THREE.MeshStandardMaterial({ color: "#8b8b90", roughness: 0.6 }));
        tri.rotation.set(-Math.PI / 2, 0, { up: Math.PI / 2, down: -Math.PI / 2, left: Math.PI, right: 0 }[dir]);
        tri.position.set(0, 0.062, 0);
        k.add(tri);
    });
    const dWell = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.02, 64), plastic("#e7e6e2", { roughness: 0.6 }));
    dWell.position.set(-1.78, TOP + 0.002, -0.28);
    pad.add(dWell);

    // Eylem tuşları: koyu kapaklar, üstlerinde klasik konsol sembolleri
    // (üstte üçgen, sağda daire, altta çarpı, solda kare)
    const fWell = dWell.clone();
    fWell.position.x = 1.78;
    pad.add(fWell);
    const buttons = JSON.parse(canvas.dataset.buttons);
    const spots = { top: [0, -0.3], right: [0.3, 0], bottom: [0, 0.3], left: [-0.3, 0] };
    const glyphShape = (kind) => {
        const s = new THREE.Shape();
        const poly = (path, pts) => pts.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
        // İçi boş çokgen: dış hat ve aynı biçimde küçültülmüş delik
        const outline = (pts, inner) => {
            poly(s, pts);
            s.closePath();
            const h = new THREE.Path();
            poly(h, pts.map(([x, y]) => [x * inner, y * inner]).reverse());
            h.closePath();
            s.holes.push(h);
        };
        if (kind === "circle") {
            s.absarc(0, 0, 0.072, 0, Math.PI * 2, false);
            const h = new THREE.Path();
            h.absarc(0, 0, 0.05, 0, Math.PI * 2, true);
            s.holes.push(h);
        } else if (kind === "triangle") {
            const r = 0.085;
            outline([0, 1, 2].map((i) => [Math.cos(Math.PI / 2 + (i * 2 * Math.PI) / 3) * r, Math.sin(Math.PI / 2 + (i * 2 * Math.PI) / 3) * r - 0.012]), 0.6);
        } else if (kind === "square") {
            const a = 0.062;
            outline([[-a, a], [a, a], [a, -a], [-a, -a]], 0.66);
        } else {
            // Çarpı: 45° döndürülmüş ince artı
            const a = 0.013, l = 0.082, c = Math.SQRT1_2;
            poly(s, [[-a, l], [a, l], [a, a], [l, a], [l, -a], [a, -a], [a, -l], [-a, -l], [-a, -a], [-l, -a], [-l, a], [-a, a]].map(([x, y]) => [(x - y) * c, (x + y) * c]));
            s.closePath();
        }
        const g = new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false, curveSegments: 32 });
        g.rotateX(-Math.PI / 2);
        return g;
    };
    const GLYPHS = { top: "triangle", right: "circle", bottom: "cross", left: "square" };
    const GLYPH_COLORS = { top: "#3fd6a4", right: "#ff5f6d", bottom: "#7aa7ff", left: "#ff8fd2" };
    buttons.forEach((b, bi) => {
        const [dx, dz] = spots[b.at];
        const k = new THREE.Group();
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 48), dark("#232326", { roughness: 0.45, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.5 }));
        const gc = GLYPH_COLORS[b.at];
        const glyph = new THREE.Mesh(glyphShape(GLYPHS[b.at]), new THREE.MeshBasicMaterial({ color: gc, toneMapped: false }));
        glyph.position.y = 0.05;
        k.add(cap, glyph);
        k.position.set(1.78 + dx, TOP + 0.05, -0.28 + dz);
        k.userData = { kind: "key", note: bi, base: k.position.y, group: k };
        cap.userData = k.userData;
        keys.push(cap);
        pad.add(k);
    });

    // Analog çubuklar: fareye doğru eğilir
    const sticks = [];
    [-1, 1].forEach((s) => {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 64), dark("#1e1e20", { roughness: 0.6 }));
        base.position.set(s * 0.82, TOP + 0.005, 0.55);
        pad.add(base);
        const stick = new THREE.Group();
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.22, 32), dark("#1f1f21"));
        neck.position.y = 0.11;
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.08, 64), dark("#262629", { roughness: 0.7, clearcoat: 0 }));
        top.position.y = 0.25;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 16, 64), dark("#303034", { roughness: 0.6 }));
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.29;
        stick.add(neck, top, rim);
        stick.position.set(s * 0.82, TOP + 0.02, 0.55);
        pad.add(stick);
        sticks.push(stick);
    });

    // Orta tuş (HAN) ve iki küçük tuş
    const home = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.05, 40), dark("#232326", { clearcoat: 0.8 }));
    home.position.set(0, TOP + 0.02, 0.48);
    addKey(home, { home: true });
    const logo = await logoMesh(document.querySelector('meta[name="han-logo"]').content, 0.42, "#cfcec9");
    logo.position.set(0, TOP + 0.002, 0.82);
    pad.add(logo);
    JSON.parse(canvas.dataset.pills).forEach((p, i) => {
        const s = i === 0 ? -1 : 1;
        const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.14, 6, 16), dark("#29292c"));
        m.rotation.x = Math.PI / 2;
        m.position.set(s * 1.08, TOP + 0.03, -0.78);
        addKey(m, { pill: true });
        const label = textPlane(p.label, 0.5, 0.125, "#a09f9a");
        label.position.set(s * 1.08, TOP + 0.002, -0.52);
        pad.add(label);
    });

    // Kablonun bağlandığı nokta gövdenin arkasında kalır (görünmez); kablo alt kenardan çıkar
    const portTip = new THREE.Vector3(0, 0.3, 0.5);

    // Etkileşim
    const ray = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    let hover = null, mx = 0, my = 0, tx = 0, ty = 0;
    const pick = (e) => {
        const r = canvas.getBoundingClientRect();
        ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ptr, camera);
        return ray.intersectObjects(keys, false)[0] || null;
    };
    canvas.addEventListener("pointermove", (e) => {
        const r = canvas.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        const hit = pick(e);
        hover = hit ? hit.object.userData.group : null;
        canvas.style.cursor = hover ? "pointer" : "default";
    });
    canvas.addEventListener("pointerleave", () => { hover = null; tx = ty = 0; });
    // Tuşlar sadece basılır ve ses çıkarır; sayfada hiçbir şeyi değiştirmez
    canvas.addEventListener("pointerdown", (e) => {
        const hit = pick(e);
        if (!hit) return;
        const d = hit.object.userData;
        d.group.userData.press = 1;
        if (d.dir) padSound("dpad");
        else if (d.note !== undefined) padSound("note", d.note);
        else if (d.home) padSound("home");
        else padSound("tick");
    });

    const resize = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const f = Math.max(1, BASE_ASPECT / camera.aspect);
        camera.position.set(0, 7.9 * f, 8.3 * f);
        camera.lookAt(0, 0, 0.45);
        camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    api.heroPort = () => { pad.updateMatrixWorld(); return toPage(pad.localToWorld(portTip.clone()), camera, canvas); };

    let running = false;
    const clock = new THREE.Clock();
    const frame = () => {
        if (!running) return;
        requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        mx += (tx - mx) * (1 - Math.exp(-dt * 5));
        my += (ty - my) * (1 - Math.exp(-dt * 5));
        pad.rotation.y = mx * 0.14 + (reduced ? 0 : Math.sin(t * 0.5) * 0.02);
        pad.rotation.x = my * 0.07;
        pad.position.y = reduced ? 0 : Math.sin(t * 0.9) * 0.025;
        sticks.forEach((s) => { s.rotation.z += (-mx * 0.35 - s.rotation.z) * 0.15; s.rotation.x += (my * 0.35 - s.rotation.x) * 0.15; });
        lightMat.emissiveIntensity = 1.1 + Math.sin(t * 1.6) * 0.35;
        keys.forEach((k) => {
            const g = k.userData.group;
            const d = g.userData;
            d.press = Math.max(0, (d.press || 0) - dt * 5);
            const target = d.base - (d.press > 0 ? 0.04 : 0) + (hover === g ? 0.015 : 0);
            g.position.y += (target - g.position.y) * 0.35;
        });
        renderer.render(scene, camera);
    };
    onVisible(canvas, (v) => {
        if (v && !running) { running = true; clock.getDelta(); frame(); }
        else if (!v) running = false;
    });
    renderer.render(scene, camera);
    canvas.classList.add("is-ready");
}


// ---------------------------------------------------------------------------
// 2) Konsol: sayfanın en altında kalın bir şerit (alt bilginin kendisi).
//    Aşağı inince disk yuvadan çıkar; diske tıklayınca disk yükselir,
//    ekrana döner ve dönerek havada kalır. Tekrar tıklayınca yerine iner.
// ---------------------------------------------------------------------------
async function consoleScene(canvas) {
    const renderer = makeRenderer(canvas);
    const scene = new THREE.Scene();
    makeEnvironment(renderer, scene);
    const camera = new THREE.PerspectiveCamera(22, 2.6, 0.1, 200);
    const BASE_ASPECT = 2.6;

    const unit = new THREE.Group();
    scene.add(unit);
    const W = 9.2, H = 1.5, D = 3.8;
    const body = new THREE.Mesh(new RoundedBoxGeometry(W, H, D, 10, 0.34), plastic("#f4f3f0", { roughness: 0.5, clearcoat: 0.25 }));
    unit.add(body);

    // Üst yüzey: ince ayrım çizgisi, havalandırma, logo
    const groove = new THREE.Mesh(new THREE.BoxGeometry(W - 0.8, 0.012, 0.03), new THREE.MeshStandardMaterial({ color: "#dad9d4", roughness: 0.8 }));
    groove.position.set(0, H / 2 + 0.003, 0.9);
    unit.add(groove);
    for (let i = 0; i < 14; i++) {
        const v = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.014, 1.2), new THREE.MeshStandardMaterial({ color: "#dddcd7", roughness: 0.8 }));
        v.position.set(2.4 + i * 0.13, H / 2 + 0.003, -0.5);
        unit.add(v);
    }
    const logo = await logoMesh(document.querySelector('meta[name="han-logo"]').content, 1.2, "#c3c2bd");
    logo.position.set(-3.1, H / 2 + 0.004, -0.5);
    unit.add(logo);

    // Ön yüz: disk yuvası, güç tuşu ve ışık
    const slot = new THREE.Mesh(new RoundedBoxGeometry(3.0, 0.1, 0.08, 3, 0.04), new THREE.MeshStandardMaterial({ color: "#141415", roughness: 0.4 }));
    slot.position.set(0, 0.3, D / 2 - 0.01);
    unit.add(slot);
    // Basılabilir tuşlar: güç (diski açar/kapatır) ve çıkar (diski yuvadan çıkarır / içeri alır)
    const FRONT = D / 2 + 0.01;
    const power = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.07, 48), plastic("#e8e7e3"));
    power.rotation.x = Math.PI / 2;
    power.position.set(W / 2 - 0.75, 0.25, FRONT);
    unit.add(power);
    const powerIcon = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 8, 32, Math.PI * 1.6), new THREE.MeshBasicMaterial({ color: "#9a9a96" }));
    powerIcon.rotation.z = Math.PI / 2 + Math.PI * 0.2;
    powerIcon.position.set(W / 2 - 0.75, 0.25, FRONT + 0.04);
    unit.add(powerIcon);
    const powerBar = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.07, 0.01), new THREE.MeshBasicMaterial({ color: "#9a9a96" }));
    powerBar.position.set(W / 2 - 0.75, 0.29, FRONT + 0.04);
    unit.add(powerBar);
    const eject = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.13, 0.08, 3, 0.04), plastic("#e8e7e3"));
    eject.position.set(1.95, 0.3, FRONT);
    unit.add(eject);
    const ejectIcon = new THREE.Group();
    const ejTri = new THREE.Mesh(new THREE.CircleGeometry(0.045, 3), new THREE.MeshBasicMaterial({ color: "#9a9a96" }));
    ejTri.rotation.z = Math.PI / 2;
    ejTri.position.y = 0.012;
    const ejBar = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.014), new THREE.MeshBasicMaterial({ color: "#9a9a96" }));
    ejBar.position.y = -0.035;
    ejectIcon.add(ejTri, ejBar);
    ejectIcon.position.set(1.95, 0.3, FRONT + 0.045);
    unit.add(ejectIcon);
    const pressables = [
        { mesh: power, parts: [power, powerIcon, powerBar], kind: "power", t: 0 },
        { mesh: eject, parts: [eject, ejectIcon], kind: "eject", t: 0 },
    ];
    pressables.forEach((b) => (b.z = b.parts.map((p) => p.position.z)));
    const ledMat = new THREE.MeshStandardMaterial({ color: "#bcbcb8", emissive: "#000000", roughness: 0.3 });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 8), ledMat);
    led.position.set(W / 2 - 1.25, 0.25, D / 2 + 0.01);
    unit.add(led);

    // Kablo konsola arkadan, yukarıdan girer; bağlantı noktası gövdenin arkasında kalır
    const portTip = new THREE.Vector3(W / 2 - 1.3, -0.1, -D / 2 + 0.45);

    // Disk
    // Konsoldaki disk: inceleme ekranındaki ilk diskle aynı baskı
    const discTex = await discTexture(JSON.parse(canvas.dataset.discJson));
    // Disk baskısı ışıktan etkilenmez (parlamaz); alt yüz ve kenar hafif metalik
    const discTop = new THREE.MeshBasicMaterial({ map: discTex, color: "#ededeb", transparent: true, alphaTest: 0.5, toneMapped: false, side: THREE.DoubleSide });
    const discSide = new THREE.MeshPhysicalMaterial({ color: "#cfd3d8", metalness: 0.5, roughness: 0.45 });
    const discBottom = discBackMaterial();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.03, 128), [discSide, discTop, discBottom]);
    const holder = new THREE.Group();
    holder.add(disc);
    holder.position.set(0, 0.3, 0);
    unit.add(holder);

    // Üzerine gelince disk yumuşakça yükselir ve yavaşlar; tıklayınca kalkar ve inceleme ekranı açılır
    let open = 0, openTarget = 0, hoverV = 0, hover = false, away = 0, awayTarget = 0;
    let powered = true, ejectedByHand = null;
    api.setConsoleOpen = (v) => {
        // Kullanıcı tuşla değiştirdiyse kaydırma onu ezmesin
        if (!powered) return;
        if (ejectedByHand !== null) { openTarget = ejectedByHand ? 1 : 0; start(); return; }
        openTarget = v ? 1 : 0;
        start();
    };
    // Disk geri döndü: hemen görünür, dönüşü ise yavaşça yeniden hızlanır
    api.discBack = () => { awayTarget = 0; start(); };

    const ray = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    const hitDisc = (e) => {
        const r = canvas.getBoundingClientRect();
        ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ptr, camera);
        return open > 0.6 && away < 0.1 && ray.intersectObject(disc, false).length > 0;
    };
    const tip = document.querySelector("[data-disc-tip]");
    const hitButton = (e) => {
        const r = canvas.getBoundingClientRect();
        ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ptr, camera);
        const hits = ray.intersectObjects(pressables.flatMap((b) => b.parts), true);
        if (!hits.length) return null;
        return pressables.find((b) => b.parts.some((p) => p === hits[0].object || p.children.includes(hits[0].object))) || null;
    };
    canvas.addEventListener("pointerdown", (e) => {
        const b = hitButton(e);
        if (!b) return;
        b.t = 1;
        if (b.kind === "power") {
            powered = !powered;
            padSound(powered ? "home" : "dpad");
            if (!powered) { openTarget = 0; ejectedByHand = null; }
            else openTarget = 1;
        } else if (powered) {
            padSound("tick");
            ejectedByHand = openTarget < 0.5;
            openTarget = ejectedByHand ? 1 : 0;
        } else {
            padSound("dpad");
        }
        start();
    });
    canvas.addEventListener("pointermove", (e) => {
        hover = hitDisc(e);
        canvas.style.cursor = hover || hitButton(e) ? "pointer" : "default";
        if (tip) {
            tip.classList.toggle("is-on", hover);
            const r = canvas.getBoundingClientRect();
            tip.style.left = e.clientX - r.left + "px";
            tip.style.top = e.clientY - r.top + "px";
        }
        start();
    });
    canvas.addEventListener("pointerleave", () => { hover = false; if (tip) tip.classList.toggle("is-on", false); start(); });
    // Diskin ekrandaki yeri, boyutu ve eğimi: inceleme ekranı diski tam buradan alır, buraya bırakır
    const discOnScreen = () => {
        holder.updateMatrixWorld();
        const c = holder.localToWorld(new THREE.Vector3(0, 0, 0));
        const r = canvas.getBoundingClientRect();
        const px = (v) => { const p = v.clone().project(camera); return { x: r.left + ((p.x + 1) / 2) * r.width, y: r.top + ((1 - p.y) / 2) * r.height }; };
        const cc = px(c);
        const side = px(holder.localToWorld(new THREE.Vector3(1.3, 0, 0)));
        const near = px(holder.localToWorld(new THREE.Vector3(0, 0, 1.3)));
        const radius = Math.hypot(side.x - cc.x, side.y - cc.y);
        // spin: diskin kendi ekseni etrafındaki açısı; inceleme ekranı baskıyı bu açıdan alır, bu açıya bırakır
        return { x: cc.x, y: cc.y, r: radius, squish: Math.min(1, Math.abs(near.y - cc.y) / Math.max(1, radius)), spin: disc.rotation.y };
    };
    canvas.addEventListener("click", (e) => {
        if (!hitDisc(e) || !api.openViewer) return;
        hover = false;
        hoverV = 0;
        if (tip) tip.classList.toggle("is-on", false);
        const from = discOnScreen();
        away = awayTarget = 1;
        start();
        api.openViewer(0, from);
    });
    api.discOnScreen = discOnScreen;

    const resize = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const f = Math.max(1, BASE_ASPECT / camera.aspect);
        camera.position.set(0, 5.6 * f, 12.2 * f);
        camera.lookAt(0, 0.55, 1.2);
        camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    api.consolePort = () => { unit.updateMatrixWorld(); return toPage(unit.localToWorld(portTip.clone()), camera, canvas); };

    let running = false, visible = false;
    const clock = new THREE.Clock();
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const frame = () => {
        if (!running) return;
        requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        open += (openTarget - open) * (1 - Math.exp(-dt * (openTarget ? 1.8 : 4)));
        hoverV += ((hover ? 1 : 0) - hoverV) * (1 - Math.exp(-dt * 6));
        away += (awayTarget - away) * (1 - Math.exp(-dt * 7));
        const e = ease(Math.min(1, open));
        const hv = hoverV * hoverV * (3 - 2 * hoverV);
        // Yuvadan çıkış; üzerine gelince hafif kalkıp öne eğilir; tıklayınca yukarı kalkıp kaybolur
        holder.position.z = THREE.MathUtils.lerp(0, D / 2 + 1.1, e) + hv * 0.18 * e;
        holder.position.y = 0.3 + hv * 0.26 * e;
        holder.rotation.x = hv * 0.26 * e;
        holder.scale.setScalar(1);
        holder.visible = awayTarget === 0;
        disc.rotation.y += dt * (0.5 + e * 1.0) * (1 - hv * 0.8) * (1 - away);
        // Basılan tuş kısa süre içeri girer
        let pressing = false;
        pressables.forEach((b) => {
            b.t = Math.max(0, b.t - dt * 6);
            const depth = Math.sin(Math.min(1, b.t) * Math.PI) * 0.045;
            b.parts.forEach((p, i) => (p.position.z = b.z[i] - depth));
            if (b.t > 0) pressing = true;
        });
        const on = powered;
        ledMat.emissive.set(on ? "#2bd46f" : "#000000");
        ledMat.emissiveIntensity = 1.6;
        ledMat.color.set(on ? "#2bd46f" : "#bcbcb8");
        renderer.render(scene, camera);
        const settled = !pressing && Math.abs(open - openTarget) < 0.002 && Math.abs(away - awayTarget) < 0.002 && Math.abs(hoverV - (hover ? 1 : 0)) < 0.002;
        // Disk inceleme ekranındayken (awayTarget = 1) konsolda hareket eden bir şey yok:
        // çizimi durdur ki aynı anda iki 3D sahne çizilmesin.
        if ((!visible || awayTarget === 1) && settled) running = false;
    };
    const start = () => { if (!running) { running = true; clock.getDelta(); frame(); } };
    onVisible(canvas, (v) => { visible = v; if (v) start(); });
    renderer.render(scene, camera);
    canvas.classList.add("is-ready");
}

// ---------------------------------------------------------------------------
// 2b) Disk inceleme ekranı: disk ekranın ortasına gelir, arka plan kararır.
//     Sürükleyerek çevrilir (iki yüzü de görünür); oklarla diğer oyunun diskine geçilir.
// ---------------------------------------------------------------------------
const loadImage = (src, cors) => new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    if (cors) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
});

// CD'nin arka yüzü: gümüş veri alanı, ince halkalar, gökkuşağı yansıması,
// şeffafımsı plastik göbek ve ortada delik. Tüm disklerde aynı malzeme kullanılır.
let discBackCache = null;
function discBackMaterial() {
    if (discBackCache) return discBackCache;
    const S = 1024, C = S / 2;
    const c = document.createElement("canvas");
    c.width = c.height = S;
    const g = c.getContext("2d");
    const ringFill = (r0, r1, fill) => {
        g.beginPath();
        g.arc(C, C, r1, 0, Math.PI * 2);
        g.arc(C, C, r0, 0, Math.PI * 2, true);
        g.fillStyle = fill;
        g.fill();
    };
    // Veri alanı: gümüş zemin
    const silver = g.createRadialGradient(C, C, 170, C, C, 512);
    silver.addColorStop(0, "#c9ccd2");
    silver.addColorStop(0.5, "#e3e5e9");
    silver.addColorStop(1, "#cfd2d8");
    ringFill(176, 506, silver);
    // Gökkuşağı yansıması (açıya göre değişen renk bantları)
    if (g.createConicGradient) {
        const rb = g.createConicGradient(0, C, C);
        ["#ffb3c7", "#ffe3a1", "#b9f5c8", "#a8d8ff", "#d6b8ff", "#ffb3c7", "#ffe3a1", "#b9f5c8", "#a8d8ff", "#d6b8ff", "#ffb3c7"].forEach((col, i, a) => rb.addColorStop(i / (a.length - 1), col));
        g.globalAlpha = 0.38;
        ringFill(176, 506, rb);
        g.globalAlpha = 1;
    }
    // Veri izleri: çok ince eş merkezli halkalar
    for (let r = 180; r < 504; r += 3) {
        g.beginPath();
        g.arc(C, C, r, 0, Math.PI * 2);
        g.strokeStyle = r % 2 ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.05)";
        g.lineWidth = 1;
        g.stroke();
    }
    // Dış kenar ve veri alanının iç sınırı
    ringFill(506, 512, "#b9bdc4");
    ringFill(168, 176, "#aeb2b9");
    // Göbek: şeffafımsı plastik, birkaç ince halka
    ringFill(76, 168, "#dfe2e6");
    [150, 132, 104].forEach((r) => { g.beginPath(); g.arc(C, C, r, 0, Math.PI * 2); g.strokeStyle = "rgba(0,0,0,0.08)"; g.lineWidth = 2; g.stroke(); });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    // Saydamlık: sadece ortadaki delik ve dış köşeler
    const a = document.createElement("canvas");
    a.width = a.height = S;
    const ag = a.getContext("2d");
    ag.fillStyle = "#000";
    ag.fillRect(0, 0, S, S);
    ag.beginPath();
    ag.arc(C, C, 512, 0, Math.PI * 2);
    ag.arc(C, C, 72, 0, Math.PI * 2, true);
    ag.fillStyle = "#fff";
    ag.fill();
    const alpha = new THREE.CanvasTexture(a);
    discBackCache = new THREE.MeshPhysicalMaterial({
        map: tex, alphaMap: alpha, transparent: true, alphaTest: 0.5,
        metalness: 0.85, roughness: 0.22, iridescence: 0.7, iridescenceIOR: 1.6, iridescenceThicknessRange: [250, 800], envMapIntensity: 0.9,
    });
    return discBackCache;
}

async function discTexture(d) {
    const [art, logo, photo] = await Promise.all([loadImage(d.img, /^https?:/.test(d.img)), loadImage(d.logo, false), loadImage(d.photo, true)]);
    const c = document.createElement("canvas");
    c.width = c.height = 1024;
    const g = c.getContext("2d");
    g.beginPath();
    g.arc(512, 512, 512, 0, Math.PI * 2);
    g.clip();
    g.fillStyle = d.bg || (d.colors ? d.colors[2] : "#1b1b1d");
    g.fillRect(0, 0, 1024, 1024);
    // Görseli olmayan oyunlar: atmosferine uygun bulanık renk lekeleri ve oyunun adı
    if (d.colors) {
        if (photo) {
            // Atmosfer fotoğrafı: seçilebilir ama hafif bulanık, yazı için koyulaştırılmış
            const s = Math.max(1024 / photo.width, 1024 / photo.height) * 1.08;
            g.filter = "blur(7px) saturate(1.1)";
            g.drawImage(photo, 512 - (photo.width * s) / 2, 512 - (photo.height * s) / 2, photo.width * s, photo.height * s);
            g.filter = "none";
            const shade = g.createLinearGradient(0, 0, 0, 1024);
            shade.addColorStop(0, "rgba(0,0,0,0.15)");
            shade.addColorStop(1, "rgba(0,0,0,0.6)");
            g.fillStyle = shade;
            g.fillRect(0, 0, 1024, 1024);
        } else {
            g.filter = "blur(70px)";
            [[300, 330, 360, d.colors[0]], [720, 700, 420, d.colors[1]], [760, 260, 220, d.colors[0]]].forEach(([x, y, r, col]) => {
                g.beginPath();
                g.arc(x, y, r, 0, Math.PI * 2);
                g.fillStyle = col;
                g.fill();
            });
            g.filter = "none";
        }
        const dark = photo || parseInt(d.colors[2].slice(1, 3), 16) < 128;
        g.fillStyle = dark ? "rgba(255,255,255,0.95)" : "rgba(20,20,22,0.9)";
        g.textAlign = "center";
        g.font = "600 64px Geist, Inter, system-ui, sans-serif";
        const words = d.title.split(" ");
        const lines = words.length > 2 ? [words.slice(0, 2).join(" "), words.slice(2).join(" ")] : [d.title];
        lines.forEach((ln, i) => g.fillText(ln, 512, 690 + i * 70));
        g.font = "500 30px Geist, Inter, system-ui, sans-serif";
        g.globalAlpha = 0.75;
        g.fillText(d.when || "", 512, 690 + lines.length * 70 + 10);
        g.globalAlpha = 1;
        g.font = "600 34px Geist, Inter, system-ui, sans-serif";
        g.fillText("HAN", 512, 300);
    }
    if (art) {
        const s = Math.max(1024 / art.width, 1024 / art.height);
        const ah = art.height * s;
        const ay = Math.min(0, Math.max(1024 - ah, 512 - ah * (d.focusY || 0.5)));
        g.drawImage(art, 512 - (art.width * s) / 2, ay, art.width * s, ah);
    }
    if (logo) {
        const w = 560, h = (logo.height / logo.width) * w;
        g.drawImage(logo, 512 - w / 2, art ? 700 - h / 2 : 512 + 150 - h / 2, w, h);
    }
    g.globalCompositeOperation = "destination-out";
    g.beginPath();
    g.arc(512, 512, 72, 0, Math.PI * 2);
    g.fill();
    g.globalCompositeOperation = "source-over";
    g.strokeStyle = "rgba(255,255,255,0.85)";
    g.lineWidth = 12;
    g.beginPath();
    g.arc(512, 512, 165, 0, Math.PI * 2);
    g.stroke();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI / 2;
    t.repeat.set(1, 1);
    return t;
}

async function discViewer(root) {
    const canvas = root.querySelector("canvas");
    const discs = JSON.parse(root.dataset.discs);
    const renderer = makeRenderer(canvas);
    renderer.toneMappingExposure = 0.85;
    const scene = new THREE.Scene();
    makeEnvironment(renderer, scene);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 9.5);

    const groups = await Promise.all(discs.map(async (d) => {
        const tex = await discTexture(d);
        // Konsoldaki diskle aynı ton: geçişte baskının rengi atlamasın
        const top = new THREE.MeshBasicMaterial({ map: tex, color: "#ededeb", transparent: true, alphaTest: 0.5, toneMapped: false });
        const side = new THREE.MeshPhysicalMaterial({ color: "#d9dde3", metalness: 0.9, roughness: 0.25 });
        const bottom = discBackMaterial();
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.04, 160), [side, top, bottom]);
        mesh.rotation.x = Math.PI / 2;
        const g = new THREE.Group();
        g.add(mesh);
        g.visible = false;
        scene.add(g);
        return g;
    }));

    // Isınma: dokuları ekran kartına yükle ve gölgelendiricileri derle.
    // Yoksa bunlar diske tıklanan ilk karede yapılır ve animasyon takılır.
    groups.forEach((g) => (g.visible = true));
    scene.traverse((o) => {
        if (!o.material) return;
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.map && renderer.initTexture(m.map));
    });
    renderer.compile(scene, camera);
    groups.forEach((g) => (g.visible = false));

    const info = (k) => root.querySelector(`[data-v="${k}"]`);
    const dots = root.querySelector(".v-dots");
    dots.innerHTML = discs.map(() => "<i></i>").join("");
    let index = 0, isOpen = false, appear = 0, appearTarget = 0, slide = 0, prevIndex = -1, slideDir = 1;
    let rotX = 0, rotY = 0, vX = 0, vY = 0, dragging = false, lastX = 0, lastY = 0;

    const fill = () => {
        const d = discs[index];
        info("when").textContent = d.when;
        info("title").textContent = d.title;
        info("genre").textContent = d.genre;
        const link = info("link");
        link.hidden = !d.link;
        link.textContent = d.linkLabel + " ↗";
        link.href = d.link;
        [...dots.children].forEach((x, i) => x.classList.toggle("on", i === index));
        root.querySelector(".v-info").classList.remove("is-swapping");
    };

    const go = (dir) => {
        if (discs.length < 2) return;
        prevIndex = index;
        slideDir = dir;
        index = (index + dir + discs.length) % discs.length;
        slide = 1;
        rotX = rotY = vX = vY = 0;
        root.querySelector(".v-info").classList.add("is-swapping");
        setTimeout(fill, 200);
    };

    // Konsoldaki diskin ekrandaki yerini bu sahnedeki 3D konuma, boyuta ve eğime çevirir
    const REST = new THREE.Vector3(0, 0.45, 0);
    let fly = 0, flyDir = 0, flyFrom = null;
    const toWorld = (f) => {
        const r = canvas.getBoundingClientRect();
        const p = new THREE.Vector3(((f.x - r.left) / r.width) * 2 - 1, -((f.y - r.top) / r.height) * 2 + 1, 0.5).unproject(camera);
        const dir = p.sub(camera.position).normalize();
        const pos = camera.position.clone().add(dir.multiplyScalar(-camera.position.z / dir.z));
        const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        // Baskının açısı: konsoldaki dönüşe en kısa yoldan bağlanır (tam tur atlaması olmaz)
        const spin = Math.atan2(Math.sin(f.spin || 0), Math.cos(f.spin || 0));
        return { pos, scale: (f.r * (visH / r.height)) / 1.7, rotX: -(Math.PI / 2 - Math.asin(Math.min(0.999, f.squish))), spin };
    };
    const fallbackFrom = () => ({ pos: new THREE.Vector3(0, -5, 0), scale: 0.4, rotX: -1.2, spin: 0 });

    const openV = (i, from) => {
        index = i || 0;
        prevIndex = -1;
        slide = 0;
        rotX = -0.2; rotY = 0; vX = vY = 0;
        fill();
        root.hidden = false;
        resize();
        flyFrom = from ? toWorld(from) : fallbackFrom();
        fly = 0;
        flyDir = 1;
        document.documentElement.classList.add("viewer-open");
        requestAnimationFrame(() => root.classList.add("is-open"));
        isOpen = true;
        clock.getDelta();
        frame();
    };
    const closeV = () => {
        if (!isOpen || flyDir === -1) return;
        const f = api.discOnScreen && api.discOnScreen();
        flyFrom = f ? toWorld(f) : fallbackFrom();
        // Diğer diske geçildiyse önce ilk diske dönülür; konsolda o disk var
        if (index !== 0) { prevIndex = -1; index = 0; slide = 0; }
        rotY = Math.atan2(Math.sin(rotY), Math.cos(rotY));
        vX = vY = 0;
        flyDir = -1;
        root.classList.remove("is-open");
        document.documentElement.classList.remove("viewer-open");
    };
    api.openViewer = openV;

    root.querySelector(".v-prev").addEventListener("click", () => go(-1));
    root.querySelector(".v-next").addEventListener("click", () => go(1));
    root.querySelector(".v-close").addEventListener("click", closeV);
    root.querySelector(".v-bg").addEventListener("click", closeV);
    document.addEventListener("keydown", (e) => {
        if (!isOpen) return;
        if (e.key === "Escape") closeV();
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
    });

    canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        vY = (e.clientX - lastX) * 0.012;
        vX = (e.clientY - lastY) * 0.012;
        rotY += vY;
        rotX += vX;
        lastX = e.clientX;
        lastY = e.clientY;
    });
    const endDrag = () => { dragging = false; };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    let lastW = 0, lastH = 0;
    const resize = () => {
        const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
        // Boyut değişmediyse çizim tamponunu yeniden oluşturma (her açılışta takılmaya yol açıyordu)
        if (w === lastW && h === lastH) return;
        lastW = w; lastH = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w / h < 0.8 ? 15.5 : 11.5;
        camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", () => { if (isOpen) resize(); });

    const clock = new THREE.Clock();
    const frame = () => {
        if (!isOpen) return;
        requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        // Konsoldan ortaya ve ortadan konsola: aynı yol, yumuşak hızlanıp yavaşlayarak
        if (flyDir) {
            fly = Math.min(1, Math.max(0, fly + (flyDir * dt) / 0.9));
            if (flyDir > 0 && fly >= 1) flyDir = 0;
            if (flyDir < 0 && fly <= 0) {
                flyDir = 0;
                isOpen = false;
                // Önce konsoldaki disk görünür; bu ekrandaki disk bir kare sonra kaybolur.
                // Böylece iki disk aynı yerde üst üste biner, arada boş kare kalmaz.
                api.discBack && api.discBack();
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    if (isOpen) return;
                    groups.forEach((g) => (g.visible = false));
                    renderer.render(scene, camera);
                    root.hidden = true;
                }));
                return;
            }
        }
        const k = fly < 0.5 ? 4 * fly * fly * fly : 1 - Math.pow(-2 * fly + 2, 3) / 2;
        slide += (0 - slide) * (1 - Math.exp(-dt * 6));
        if (!dragging && !flyDir) {
            rotY += vY;
            rotX += vX;
            vY *= Math.exp(-dt * 3);
            vX *= Math.exp(-dt * 3);
            // Bırakınca hafifçe kendi açısına yerleşir ve yavaşça süzülür
            rotX += (-0.2 + Math.sin(t * 0.6) * 0.04 - rotX) * (1 - Math.exp(-dt * 1.2)) * (Math.abs(vX) < 0.002 ? 1 : 0);
        }
        groups.forEach((g, i) => {
            const cur = i === index, prev = i === prevIndex && slide > 0.01;
            g.visible = cur || prev;
            if (!g.visible) return;
            const x = cur ? slide * slideDir * 5 : -(1 - slide) * slideDir * 5;
            if (cur) {
                g.position.lerpVectors(flyFrom.pos, REST, k).x += x * k;
                g.scale.setScalar(THREE.MathUtils.lerp(flyFrom.scale, 1, k));
                g.rotation.set(THREE.MathUtils.lerp(flyFrom.rotX, rotX, k), rotY * k, 0);
                // Baskı, konsoldaki açıdan dik duruşa (ve dönüşte geri) yumuşakça döner
                g.children[0].rotation.y = flyFrom.spin * (1 - k);
            } else {
                g.position.set(x, REST.y, 0);
                g.scale.setScalar(1);
                g.rotation.set(0, 0, 0);
                g.children[0].rotation.y = 0;
            }
        });
        renderer.render(scene, camera);
    };
}

// ---------------------------------------------------------------------------
// 3) Yol haritası: 3D şehir (Apple Haritalar'ın 3D görünümü gibi).
//    Kıvrımlı yollar, nehir, park, ağaçlar ve 3D binalar kodla üretilir.
//    Rota ana caddeden geçer; duraklar ekranda etiket olarak gösterilir.
// ---------------------------------------------------------------------------
async function mapScene(box) {
    const canvas = box.querySelector("canvas");
    const renderer = makeRenderer(canvas);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    // Koyu harita: sitenin koyu kimliğiyle aynı zemin
    scene.background = new THREE.Color("#121214");
    scene.fog = new THREE.Fog("#121214", 800, 1700);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    scene.add(new THREE.HemisphereLight("#c9ccd4", "#121214", 0.7));
    const sun = new THREE.DirectionalLight("#ffffff", 1.2);
    sun.position.set(-260, 420, 220);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -620, right: 620, top: 420, bottom: -420, near: 50, far: 1200 });
    sun.shadow.bias = -0.0006;
    sun.shadow.radius = 4;
    scene.add(sun);

    const camera = new THREE.PerspectiveCamera(34, 2, 1, 4000);
    const controls = new MapControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = false;
    // Harita sınırlı: hafif eğme ve çevirme, kenara kaçmayan kaydırma
    controls.minPolarAngle = 0.32;
    controls.maxPolarAngle = 0.95;
    controls.minAzimuthAngle = -0.5;
    controls.maxAzimuthAngle = 0.5;
    controls.rotateSpeed = 0.6;
    controls.panSpeed = 0.8;
    controls.screenSpacePanning = false;

    const data = JSON.parse(box.dataset.map);
    const SX = 520, SZ = 340;
    const v3 = ([x, z], y = 0) => new THREE.Vector3(x, y, z);

    // Zemin
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(SX * 4, SZ * 4), new THREE.MeshStandardMaterial({ color: "#161618", roughness: 1 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Bir eğri boyunca düz şerit (yol, nehir, rota)
    const ribbon = (curve, width, y, material, segments = 400) => {
        const pos = [], idx = [];
        for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            const p = curve.getPointAt(t);
            const tan = curve.getTangentAt(t);
            const n = new THREE.Vector3(-tan.z, 0, tan.x).normalize().multiplyScalar(width / 2);
            pos.push(p.x + n.x, y, p.z + n.z, p.x - n.x, y, p.z - n.z);
            if (i < segments) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setIndex(idx);
        g.computeVertexNormals();
        material.side = THREE.DoubleSide;
        const m = new THREE.Mesh(g, material);
        m.receiveShadow = true;
        scene.add(m);
        return m;
    };
    const curveOf = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => v3(p)), false, "centripetal");

    const roadMat = new THREE.MeshStandardMaterial({ color: "#2e2e33", roughness: 0.9 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: "#1e1e22", roughness: 1 });
    const waterMat = new THREE.MeshStandardMaterial({ color: "#1a2430", roughness: 0.35, metalness: 0.05 });
    const parkMat = new THREE.MeshStandardMaterial({ color: "#18211a", roughness: 1 });

    // Nehir ve parklar
    const river = curveOf(data.river);
    ribbon(river, 46, 0.05, waterMat);
    const parks = data.parks.map(([x, z, rx, rz]) => {
        const p = new THREE.Mesh(new THREE.CircleGeometry(1, 64), parkMat);
        p.rotation.x = -Math.PI / 2;
        p.scale.set(rx, rz, 1);
        p.position.set(x, 0.08, z);
        p.receiveShadow = true;
        scene.add(p);
        return { x, z, rx, rz };
    });

    // Yollar
    const roads = data.roads.map((r) => ({ curve: curveOf(r.pts), w: r.w }));
    roads.forEach((r) => { ribbon(r.curve, r.w + 3, 0.12, edgeMat); ribbon(r.curve, r.w, 0.16, roadMat); });

    // Örnek noktalar: binaların yollara ve nehre çarpmaması için
    const samples = [];
    roads.forEach((r) => { for (let i = 0; i <= 300; i++) { const p = r.curve.getPointAt(i / 300); samples.push([p.x, p.z, r.w / 2 + 7]); } });
    for (let i = 0; i <= 300; i++) { const p = river.getPointAt(i / 300); samples.push([p.x, p.z, 34]); }
    const blocked = (x, z, rad) => {
        if (Math.abs(x) > SX || Math.abs(z) > SZ) return true;
        for (const [sx, sz, r] of samples) if ((sx - x) ** 2 + (sz - z) ** 2 < (r + rad) ** 2) return true;
        for (const p of parks) if (((x - p.x) / (p.rx + rad)) ** 2 + ((z - p.z) / (p.rz + rad)) ** 2 < 1) return true;
        return false;
    };
    const nearestTangent = (x, z) => {
        let best = null, bd = Infinity;
        roads.forEach((r) => { for (let i = 0; i <= 60; i++) { const t = i / 60; const p = r.curve.getPointAt(t); const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; best = r.curve.getTangentAt(t); } } });
        return Math.atan2(best.x, best.z);
    };

    // Binalar: kademeli ızgarada, en yakın yola dönük; merkeze yakın olanlar daha yüksek
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const lots = [];
    const occupied = [];
    const center = data.downtown;
    for (let x = -SX + 14; x < SX; x += 24) {
        for (let z = -SZ + 14; z < SZ; z += 24) {
            if (rnd() < 0.22) continue;
            const px = x + (rnd() - 0.5) * 8, pz = z + (rnd() - 0.5) * 8;
            const w = 8 + rnd() * 9, d = 8 + rnd() * 8;
            const rad = Math.max(w, d) * 0.55;
            if (blocked(px, pz, rad * 0.6)) continue;
            if (occupied.some(([ox, oz, or]) => (ox - px) ** 2 + (oz - pz) ** 2 < (or + rad) ** 2 * 0.62)) continue;
            occupied.push([px, pz, rad]);
            const dc = Math.hypot(px - center[0], pz - center[1]);
            const tall = Math.exp(-(dc * dc) / (2 * 170 * 170));
            const h = 3 + rnd() * 6 + tall * (8 + rnd() * 34);
            lots.push({ px, pz, w, d, h, rot: nearestTangent(px, pz) });
        }
    }
    const shades = ["#2b2b2f", "#26262a", "#232327", "#2f2f34", "#202024"].map((c) => new THREE.Color(c));
    const bld = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 }), lots.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p3 = new THREE.Vector3();
    lots.forEach((b, i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.rot);
        bld.setMatrixAt(i, m4.compose(p3.set(b.px, b.h / 2, b.pz), q, s.set(b.w, b.h, b.d)));
        bld.setColorAt(i, shades[i % shades.length]);
    });
    bld.castShadow = true;
    bld.receiveShadow = true;
    scene.add(bld);

    // Ağaçlar (parklarda ve rastgele sokak kenarlarında)
    const trees = [];
    parks.forEach((p) => { for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 0.9; trees.push([p.x + Math.cos(a) * p.rx * r, p.z + Math.sin(a) * p.rz * r]); } });
    for (let i = 0; i < 260; i++) { const x = (rnd() * 2 - 1) * SX, z = (rnd() * 2 - 1) * SZ; if (!blocked(x, z, 3) && !occupied.some(([ox, oz, or]) => (ox - x) ** 2 + (oz - z) ** 2 < (or + 3) ** 2)) trees.push([x, z]); }
    const tree = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ color: "#26331f", roughness: 1, flatShading: true }), trees.length);
    trees.forEach(([x, z], i) => { const r = 3 + rnd() * 2.5; tree.setMatrixAt(i, m4.compose(p3.set(x, r * 0.9, z), q.identity(), s.set(r, r * 1.1, r))); });
    tree.castShadow = true;
    scene.add(tree);

    // Rota: ana caddenin üzerinden; geçilen kısım vurgu rengi, kalan kısım sönük vurgu
    const route = curveOf(data.route);
    const routeMatDone = new THREE.MeshBasicMaterial({ color: "#ff5a1f" });
    const routeMatNext = new THREE.MeshBasicMaterial({ color: "#6e3320" });
    const hereT = data.here;
    const part = (from, to) => new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => route.getPointAt(from + ((to - from) * i) / 79)));
    ribbon(part(hereT, 1), 9, 0.3, routeMatNext, 300);
    const doneRibbon = ribbon(part(0, hereT), 11, 0.34, routeMatDone, 200);
    doneRibbon.geometry.setDrawRange(0, 0);

    // Duraklar: ekranda HTML etiket olarak
    const pins = [...box.querySelectorAll("[data-t]")].map((el) => ({ el, pos: route.getPointAt(parseFloat(el.dataset.t)).setY(4) }));
    const here = box.querySelector(".m-here");
    const herePos = route.getPointAt(hereT).setY(1);

    // Kamera, ekrana girince yukarıdan süzülerek gelir
    const homeTarget = new THREE.Vector3(...data.focus);
    const homeOffset = new THREE.Vector3(...data.cam);
    controls.target.copy(homeTarget);
    camera.position.copy(homeTarget).add(homeOffset.clone().multiplyScalar(1.9)).add(new THREE.Vector3(0, 260, 0));
    let flyT = reduced ? 1 : 0;
    const HOME_D = homeOffset.length();
    const MIN_D = HOME_D * 0.42, MAX_D = HOME_D * 1.15;
    // giriş uçuşu sürerken sürükleme kapalı; yoksa kamera ile hedef birbirinden kopar
    controls.enabled = flyT >= 1;
    let drawT = reduced ? 1 : 0;

    const clampTarget = () => {
        // rota her zaman görünür kalsın: hedef, başlangıç noktasının yakınında
        controls.target.x = THREE.MathUtils.clamp(controls.target.x, homeTarget.x - SX * 0.32, homeTarget.x + SX * 0.32);
        controls.target.z = THREE.MathUtils.clamp(controls.target.z, homeTarget.z - SZ * 0.3, homeTarget.z + SZ * 0.3);
        controls.target.y = 0;
        // giriş uçuşu bitince kamera mesafesi de sınırlı
        if (flyT >= 1) {
            const off = camera.position.clone().sub(controls.target);
            const len = THREE.MathUtils.clamp(off.length(), MIN_D, MAX_D);
            if (len !== off.length()) camera.position.copy(controls.target).add(off.setLength(len));
        }
    };
    const zoom = (f) => {
        if (flyT < 1) return;
        const off = camera.position.clone().sub(controls.target);
        const len = THREE.MathUtils.clamp(off.length() * f, MIN_D, MAX_D);
        camera.position.copy(controls.target).add(off.setLength(len));
    };
    box.querySelectorAll("[data-zoom]").forEach((b) => b.addEventListener("click", () => zoom(b.dataset.zoom === "in" ? 0.78 : 1.28)));
    box.querySelector("[data-reset]")?.addEventListener("click", () => {
        controls.target.copy(homeTarget);
        camera.position.copy(homeTarget).add(homeOffset);
    });
    canvas.addEventListener("wheel", (e) => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        zoom(e.deltaY < 0 ? 0.92 : 1.08);
    }, { passive: false });

    const resize = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const place = (el, v) => {
        const p = v.clone().project(camera);
        const visible = p.z < 1 && Math.abs(p.x) < 1.1 && Math.abs(p.y) < 1.1;
        el.style.opacity = visible ? "" : "0";
        el.style.transform = `translate(${((p.x + 1) / 2) * canvas.clientWidth}px, ${((1 - p.y) / 2) * canvas.clientHeight}px)`;
    };

    let running = false, started = false;
    const clock = new THREE.Clock();
    const frame = () => {
        if (!running) return;
        requestAnimationFrame(frame);
        const dt = Math.min(clock.getDelta(), 0.05);
        if (started && flyT < 1) {
            flyT = Math.min(1, flyT + dt / 2.6);
            const e = 1 - Math.pow(1 - flyT, 3);
            const from = homeTarget.clone().add(homeOffset.clone().multiplyScalar(1.9)).add(new THREE.Vector3(0, 260, 0));
            controls.target.copy(homeTarget);
            camera.position.lerpVectors(from, homeTarget.clone().add(homeOffset), e);
            if (flyT >= 1) controls.enabled = true;
        }
        if (started && drawT < 1) {
            drawT = Math.min(1, drawT + dt / 2.2);
            const e = drawT * drawT * (3 - 2 * drawT);
            doneRibbon.geometry.setDrawRange(0, Math.floor(e * 200) * 6);
        }
        controls.update();
        clampTarget();
        pins.forEach((p) => place(p.el, p.pos));
        if (here) place(here, herePos);
        renderer.render(scene, camera);
    };
    onVisible(box, (v) => {
        if (v) { started = true; if (!running) { running = true; clock.getDelta(); frame(); } }
        else running = false;
    });
    renderer.render(scene, camera);
    box.classList.add("is-ready");
}

// ---------------------------------------------------------------------------
try {
    const pad = document.getElementById("pad3d");
    const con = document.getElementById("console3d");
    const map = document.querySelector(".map3d");
    const viewer = document.querySelector(".viewer");
    await Promise.all([pad && gamepad(pad), con && consoleScene(con), map && mapScene(map), viewer && discViewer(viewer)]);
    document.documentElement.classList.add("has-3d");
    window.dispatchEvent(new Event("han3d:ready"));
} catch (err) {
    document.documentElement.classList.add("no-3d");
    window.dispatchEvent(new Event("han3d:ready"));
    console.warn("3D sahneler başlatılamadı", err);
}
