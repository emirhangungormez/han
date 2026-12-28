// Documentation Engine: Search, Dynamic Routing & Theme Management
document.addEventListener('DOMContentLoaded', () => {
    const isTurkish = window.location.pathname.includes('/docs/tr');

    // Theme Switcher (System / Light / Dark)
    const themeButtons = document.querySelectorAll('.docs-theme-btn');
    const savedTheme = localStorage.getItem('docs-theme') || 'light';

    function applyTheme(theme) {
        if (theme === 'system') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
        }

        themeButtons.forEach(btn => {
            if (btn.getAttribute('data-theme') === theme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    applyTheme(savedTheme);

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.getAttribute('data-theme');
            localStorage.setItem('docs-theme', theme);
            applyTheme(theme);
        });
    });

    // System theme observer
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (localStorage.getItem('docs-theme') === 'system') {
            applyTheme('system');
        }
    });

    // Language Dropdown Toggle
    const langPill = document.querySelector('.docs-lang-pill');
    const langDropdown = document.querySelector('.docs-lang-dropdown');

    if (langPill && langDropdown) {
        langPill.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!langDropdown.contains(e.target) && !langPill.contains(e.target)) {
                langDropdown.classList.remove('open');
            }
        });
    }

    // Mobile Drawer Toggle
    const menuBtn = document.querySelector('.docs-menu-toggle');
    const sidebar = document.querySelector('.docs-sidebar');
    
    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !menuBtn.contains(e.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        });
    }

    // --- Central Unified Sidebar Engine ---
    const SIDEBAR_CONFIG = {
        en: [
            {
                title: 'Documentation',
                items: [
                    { title: 'Welcome', href: '/docs/' },
                    { title: 'Studio & Vision', href: '/docs/intro/' },
                    { title: 'Support & Inquiries', href: '/docs/support/' }
                ]
            },
            {
                title: 'YouTube Series',
                folders: [
                    {
                        title: '100 Essential Blueprint Nodes',
                        items: [
                            { title: 'Overview (Index)', href: '/docs/blueprint/' },
                            { title: '01. Branch', href: '/docs/blueprint/flow-control/branch/' },
                            { title: '02. Sequence', href: '/docs/blueprint/flow-control/sequence/' },
                            { title: '03. Do Once', href: '/docs/blueprint/flow-control/do-once/' },
                            { title: '04. Delay', href: '/docs/blueprint/timers/delay/' },
                            { title: '05. Do N', href: '/docs/blueprint/flow-control/do-n/' },
                            { title: '06. Gate', href: '/docs/blueprint/flow-control/gate/' },
                            { title: 'Blueprint Encoder', href: '/docs/blueprint/sandbox/' }
                        ]
                    }
                ]
            },
            {
                title: 'Fab Products',
                folders: [
                    {
                        title: 'Guides & Integration',
                        items: [
                            { title: 'Download & Setup', href: '/docs/fab/getting-started/' },
                            { title: 'Unreal Engine 5', href: '/docs/fab/unreal-engine/' },
                            { title: 'Unity Engine', href: '/docs/fab/unity/' },
                            { title: 'Optimization Guide', href: '/docs/fab/optimization/' }
                        ]
                    },
                    {
                        title: 'GraphKit',
                        items: [
                            { title: 'Overview', href: '/docs/fab/graphkit/' },
                            { title: 'Cables', href: '/docs/fab/graphkit/cables/' },
                            { title: 'Node Look', href: '/docs/fab/graphkit/nodes/' },
                            { title: 'Format Graph', href: '/docs/fab/graphkit/format-graph/' },
                            { title: 'Settings & Compatibility', href: '/docs/fab/graphkit/settings/' },
                            { title: 'Changelog', href: '/docs/fab/graphkit/changelog/' }
                        ]
                    },
                    {
                        title: 'BodycamKit',
                        items: [
                            { title: 'Overview', href: '/docs/fab/bodycamkit/' },
                            { title: 'Setup', href: '/docs/fab/bodycamkit/setup/' },
                            { title: 'Settings & Compatibility', href: '/docs/fab/bodycamkit/settings/' },
                            { title: 'Blueprint & Console', href: '/docs/fab/bodycamkit/blueprint/' },
                            { title: 'Changelog', href: '/docs/fab/bodycamkit/changelog/' }
                        ]
                    },
                    {
                        title: 'Mover Bodycam Shooter Kit',
                        items: [
                            { title: 'Overview', href: '/docs/fab/moverbodycam/' },
                            { title: 'Setup', href: '/docs/fab/moverbodycam/setup/' },
                            { title: 'Controls', href: '/docs/fab/moverbodycam/controls/' },
                            { title: 'Classes & Console', href: '/docs/fab/moverbodycam/classes/' },
                            { title: 'Changelog', href: '/docs/fab/moverbodycam/changelog/' }
                        ]
                    },
                    {
                        title: 'Living Nature',
                        items: [
                            { title: 'Living Nature', href: '/docs/fab/livingnature/' },
                            { title: 'Living Water', href: '/docs/fab/livingwater/' },
                            { title: 'Living Weather', href: '/docs/fab/livingweather/' },
                            { title: 'Living Foliage', href: '/docs/fab/livingfoliage/' },
                            { title: 'Living Ground', href: '/docs/fab/livingground/' },
                            { title: 'Dynamic Wetness', href: '/docs/fab/dynamicwetness/' }
                        ]
                    },
                    {
                        title: 'MeshMelt',
                        items: [
                            { title: 'Overview', href: '/docs/fab/meshmelt/' },
                            { title: 'Setup & Use', href: '/docs/fab/meshmelt/setup/' },
                            { title: 'Settings & Limits', href: '/docs/fab/meshmelt/settings/' },
                            { title: 'Blueprint & Console', href: '/docs/fab/meshmelt/blueprint/' },
                            { title: 'Changelog', href: '/docs/fab/meshmelt/changelog/' }
                        ]
                    },
                    {
                        title: 'Verdant Ivy',
                        items: [
                            { title: 'Overview', href: '/docs/fab/verdantivy/' },
                            { title: 'Setup & Tools', href: '/docs/fab/verdantivy/setup/' },
                            { title: 'Presets & Settings', href: '/docs/fab/verdantivy/settings/' },
                            { title: 'Blueprint & Lianas', href: '/docs/fab/verdantivy/blueprint/' },
                            { title: 'Changelog', href: '/docs/fab/verdantivy/changelog/' }
                        ]
                    },
                    {
                        title: 'Blood for GASP',
                        items: [
                            { title: 'Overview', href: '/docs/fab/bloodforgasp/' },
                            { title: 'Setup', href: '/docs/fab/bloodforgasp/setup/' },
                            { title: 'Settings & Console', href: '/docs/fab/bloodforgasp/settings/' },
                            { title: 'Changelog', href: '/docs/fab/bloodforgasp/changelog/' }
                        ]
                    },
                    {
                        title: 'Tiny Mover Kit (Unity)',
                        items: [
                            { title: 'Overview', href: '/docs/fab/tinymoverkit/' },
                            { title: 'Setup & Install', href: '/docs/fab/tinymoverkit/setup/' },
                            { title: 'How to Play & Controls', href: '/docs/fab/tinymoverkit/controls/' },
                            { title: 'Co-op & Components', href: '/docs/fab/tinymoverkit/coop/' },
                            { title: 'Changelog', href: '/docs/fab/tinymoverkit/changelog/' }
                        ]
                    }
                ],
                customLinks: [
                    {
                        title: 'Fab Store',
                        href: 'https://www.fab.com/sellers/Han%20Interactive%20Entertaiment',
                        badge: 'Store',
                        external: true
                    }
                ]
            }
        ],
        tr: [
            {
                title: 'Dokümantasyon',
                items: [
                    { title: 'Giriş', href: '/docs/tr/' },
                    { title: 'Stüdyo & Vizyon', href: '/docs/tr/intro/' },
                    { title: 'Destek & İletişim', href: '/docs/tr/support/' }
                ]
            },
            {
                title: 'YouTube Serileri',
                folders: [
                    {
                        title: '100 Temel Blueprint Node',
                        items: [
                            { title: 'Genel Bakış (İndeks)', href: '/docs/tr/blueprint/' },
                            { title: '01. Branch', href: '/docs/tr/blueprint/flow-control/branch/' },
                            { title: '02. Sequence', href: '/docs/tr/blueprint/flow-control/sequence/' },
                            { title: '03. Do Once', href: '/docs/tr/blueprint/flow-control/do-once/' },
                            { title: '04. Delay', href: '/docs/tr/blueprint/timers/delay/' },
                            { title: '05. Do N', href: '/docs/tr/blueprint/flow-control/do-n/' },
                            { title: '06. Gate', href: '/docs/tr/blueprint/flow-control/gate/' },
                            { title: 'Blueprint Kodlayıcı', href: '/docs/tr/blueprint/sandbox/' }
                        ]
                    }
                ]
            },
            {
                title: 'Fab Ürünleri',
                folders: [
                    {
                        title: 'Kılavuzlar & Entegrasyon',
                        items: [
                            { title: 'İndirme ve Kurulum', href: '/docs/tr/fab/getting-started/' },
                            { title: 'Unreal Engine 5', href: '/docs/tr/fab/unreal-engine/' },
                            { title: 'Unity Motoru', href: '/docs/tr/fab/unity/' },
                            { title: 'Optimizasyon Kılavuzu', href: '/docs/tr/fab/optimization/' }
                        ]
                    },
                    {
                        title: 'GraphKit',
                        items: [
                            { title: 'Genel Bakış', href: '/docs/tr/fab/graphkit/' },
                            { title: 'Kablolar', href: '/docs/tr/fab/graphkit/cables/' },
                            { title: 'Node Görünümü', href: '/docs/tr/fab/graphkit/nodes/' },
                            { title: 'Format Graph', href: '/docs/tr/fab/graphkit/format-graph/' },
                            { title: 'Ayarlar ve Uyumluluk', href: '/docs/tr/fab/graphkit/settings/' },
                            { title: 'Değişiklik Günlüğü', href: '/docs/tr/fab/graphkit/changelog/' }
                        ]
                    },
                    {
                        title: 'BodycamKit',
                        items: [
                            { title: 'Genel Bakış', href: '/docs/tr/fab/bodycamkit/' },
                            { title: 'Kurulum', href: '/docs/tr/fab/bodycamkit/setup/' },
                            { title: 'Ayarlar ve Uyumluluk', href: '/docs/tr/fab/bodycamkit/settings/' },
                            { title: 'Blueprint ve Konsol', href: '/docs/tr/fab/bodycamkit/blueprint/' },
                            { title: 'Değişiklik Günlüğü', href: '/docs/tr/fab/bodycamkit/changelog/' }
                        ]
                    },
                    {
                        title: 'Mover Bodycam Shooter Kit',
                        items: [
                            { title: 'Genel Bakış', href: '/docs/tr/fab/moverbodycam/' },
                            { title: 'Kurulum', href: '/docs/tr/fab/moverbodycam/setup/' },
                            { title: 'Kontroller', href: '/docs/tr/fab/moverbodycam/controls/' },
                            { title: 'Sınıflar ve Konsol', href: '/docs/tr/fab/moverbodycam/classes/' },
                            { title: 'Değişiklik Günlüğü', href: '/docs/tr/fab/moverbodycam/changelog/' }
                        ]
                    },
                    {
                        title: 'Living Nature',
                        items: [
                            { title: 'Living Nature', href: '/docs/tr/fab/livingnature/' },
                            { title: 'Living Water', href: '/docs/tr/fab/livingwater/' },
                            { title: 'Living Weather', href: '/docs/tr/fab/livingweather/' },
                            { title: 'Living Foliage', href: '/docs/tr/fab/livingfoliage/' },
                            { title: 'Living Ground', href: '/docs/tr/fab/livingground/' },
                            { title: 'Dynamic Wetness', href: '/docs/tr/fab/dynamicwetness/' }
                        ]
                    },
                    {
                        title: 'MeshMelt',
                        items: [
                            { title: 'Genel Bakış', href: '/docs/tr/fab/meshmelt/' },
                            { title: 'Kurulum ve Kullanım', href: '/docs/tr/fab/meshmelt/setup/' },
                            { title: 'Ayarlar ve Sınırlar', href: '/docs/tr/fab/meshmelt/settings/' },
                            { title: 'Blueprint ve Konsol', href: '/docs/tr/fab/meshmelt/blueprint/' },
                            { title: 'Değişiklik Günlüğü', href: '/docs/tr/fab/meshmelt/changelog/' }
                        ]
                    },
                    {
                        title: 'Verdant Ivy',
                        items: [
                            { title: 'Genel Bakış', href: '/docs/tr/fab/verdantivy/' },
                            { title: 'Kurulum ve Araçlar', href: '/docs/tr/fab/verdantivy/setup/' },
                            { title: 'Preset\'ler ve Ayarlar', href: '/docs/tr/fab/verdantivy/settings/' },
                            { title: 'Blueprint ve Lianalar', href: '/docs/tr/fab/verdantivy/blueprint/' },
                            { title: 'Değişiklik Günlüğü', href: '/docs/tr/fab/verdantivy/changelog/' }
                        ]
                    },
                    {
                        title: 'Blood for GASP',
                        items: [
                            { title: 'Genel Bakış', href: '/docs/tr/fab/bloodforgasp/' },
                            { title: 'Kurulum', href: '/docs/tr/fab/bloodforgasp/setup/' },
                            { title: 'Ayarlar ve Konsol', href: '/docs/tr/fab/bloodforgasp/settings/' },
                            { title: 'Değişiklik Günlüğü', href: '/docs/tr/fab/bloodforgasp/changelog/' }
                        ]
                    },
                    {
                        title: 'Tiny Mover Kit (Unity)',
                        items: [
                            { title: 'Genel Bakış', href: '/docs/tr/fab/tinymoverkit/' },
                            { title: 'Yükleme ve Kurulum', href: '/docs/tr/fab/tinymoverkit/setup/' },
                            { title: 'Nasıl Oynanır ve Kontroller', href: '/docs/tr/fab/tinymoverkit/controls/' },
                            { title: 'Co-op ve Bileşenler', href: '/docs/tr/fab/tinymoverkit/coop/' },
                            { title: 'Değişiklik Günlüğü', href: '/docs/tr/fab/tinymoverkit/changelog/' }
                        ]
                    }
                ],
                customLinks: [
                    {
                        title: 'Fab Mağazası',
                        href: 'https://www.fab.com/sellers/Han%20Interactive%20Entertaiment',
                        badge: 'Mağaza',
                        external: true
                    }
                ]
            }
        ]
    };

    function renderUnifiedSidebar() {
        const sidebarTop = document.querySelector('.docs-sidebar-top');
        if (!sidebarTop) return;

        const currentPath = window.location.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
        const config = isTurkish ? SIDEBAR_CONFIG.tr : SIDEBAR_CONFIG.en;

        let html = '';
        config.forEach(section => {
            html += `<div class="docs-sidebar-section">`;
            html += `<div class="docs-sidebar-section-title">${section.title}</div>`;

            if (section.items) {
                section.items.forEach(item => {
                    const itemPath = item.href.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
                    const isActive = currentPath === itemPath;
                    html += `<a href="${item.href}" class="docs-sidebar-link${isActive ? ' active' : ''}">${item.title}</a>`;
                });
            }

            if (section.folders) {
                section.folders.forEach(folder => {
                    html += `<div class="docs-sidebar-folder">`;
                    html += `  <div class="docs-sidebar-folder-title">`;
                    html += `    <span>${folder.title}</span>`;
                    html += `    <span class="docs-sidebar-chevron"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></span>`;
                    html += `  </div>`;
                    html += `  <div class="docs-sidebar-nested">`;

                    folder.items.forEach(item => {
                        const itemPath = item.href.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
                        const isActive = currentPath === itemPath;
                        html += `<a href="${item.href}" class="docs-sidebar-link${isActive ? ' active' : ''}">${item.title}</a>`;
                    });

                    html += `  </div>`;
                    html += `</div>`;
                });
            }

            if (section.customLinks) {
                section.customLinks.forEach(link => {
                    html += `<a href="${link.href}" ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="docs-sidebar-link">`;
                    html += `  <span>${link.title}</span>`;
                    if (link.badge) {
                        html += `  <span class="docs-sidebar-badge">${link.badge} ↗</span>`;
                    }
                    html += `</a>`;
                });
            }

            html += `</div>`;
        });

        sidebarTop.innerHTML = html;

        // Re-bind accordion clicks
        const folders = sidebarTop.querySelectorAll('.docs-sidebar-folder');
        folders.forEach(folder => {
            const title = folder.querySelector('.docs-sidebar-folder-title');
            if (title) {
                title.addEventListener('click', () => {
                    folder.classList.toggle('collapsed');
                });
            }
        });

        // Sync Language Dropdown links automatically based on current page
        syncLanguageSwitcher(currentPath);
    }

    function syncLanguageSwitcher(currentPath) {
        const langDropdown = document.querySelector('.docs-lang-dropdown');
        if (!langDropdown) return;

        let enPath, trPath;
        if (currentPath.startsWith('/docs/tr/')) {
            trPath = currentPath;
            enPath = currentPath.replace(/^\/docs\/tr\//, '/docs/');
        } else if (currentPath.startsWith('/docs/')) {
            enPath = currentPath;
            trPath = currentPath.replace(/^\/docs\//, '/docs/tr/');
        } else {
            enPath = '/docs/';
            trPath = '/docs/tr/';
        }

        langDropdown.innerHTML = `
            <a href="${enPath}" class="docs-lang-option${!isTurkish ? ' active' : ''}"><span>English</span></a>
            <a href="${trPath}" class="docs-lang-option${isTurkish ? ' active' : ''}"><span>Türkçe</span></a>
        `;
    }

    // Run unified sidebar rendering
    renderUnifiedSidebar();

    // Keep English docs home/brand links inside /en/
    if (!isTurkish) {
        document.querySelectorAll('.docs-brand[href="/"], .docs-breadcrumb a[href="/"], .docs-pagination a[href="/"]').forEach(a => {
            a.setAttribute('href', '/en/');
        });
    }

    // TOC: Copy Page Action
    document.addEventListener('click', async (e) => {
        const btn = e.target.closest('.docs-copy-page-btn');
        if (!btn) return;
        try {
            await navigator.clipboard.writeText(window.location.href);
            const span = btn.querySelector('span');
            const originalText = span ? span.textContent : '';
            btn.classList.add('copied');
            if (span) span.textContent = isTurkish ? 'Bağlantı Kopyalandı' : 'Link Copied';
            setTimeout(() => {
                btn.classList.remove('copied');
                if (span) span.textContent = originalText;
            }, 2000);
        } catch (err) {
            console.error('Kopyalama hatası:', err);
        }
    });

    // Centered Search Modal (⌘K / Ctrl+K)
    // Deduplicate any accidentally repeated search modals in older static pages
    const allModals = Array.from(document.querySelectorAll('.docs-modal-backdrop'));
    if (allModals.length > 1) {
        allModals.slice(1).forEach(m => m.remove());
    }
    const modalBackdrop = allModals[0] || document.getElementById('docs-search-modal');
    if (modalBackdrop && modalBackdrop.parentElement !== document.body) {
        document.body.appendChild(modalBackdrop);
    }
    const searchInput = modalBackdrop ? modalBackdrop.querySelector('.docs-modal-input') : null;
    const resultsContainer = modalBackdrop ? modalBackdrop.querySelector('.docs-modal-results') : null;
    const escBadge = modalBackdrop ? modalBackdrop.querySelector('.docs-modal-input-wrap .docs-kbd') : null;
    let activeResultIndex = -1;

    // Comprehensive Search Index
    const searchData = isTurkish ? [
        { title: 'Hoş Geldiniz', desc: 'HAN Interactive Entertainment dokümantasyon ana sayfası.', href: '/docs/tr/' },
        { title: '100 Temel Blueprint Node (UE5)', desc: 'YouTube serisi: Unreal Engine 5 temel blueprint düğümleri indeksi.', href: '/docs/tr/blueprint/' },
        { title: 'Branch (Koşul Dalı)', desc: 'Boolean mantıksal koşula göre yürütme akışını ayıran temel node (if-else).', href: '/docs/tr/blueprint/flow-control/branch/' },
        { title: 'Sequence (Sıralı Akış)', desc: 'Birden fazla çıkışı aynı karede sırayla ve senkron çalıştıran node.', href: '/docs/tr/blueprint/flow-control/sequence/' },
        { title: 'Do Once (Bir Kez Çalıştır)', desc: 'Akışı yalnızca tek bir kez geçiren, Reset pini ile sıfırlanabilen flow control makrosu.', href: '/docs/tr/blueprint/flow-control/do-once/' },
        { title: 'Delay (Gecikme)', desc: 'İş parçacığını dondurmadan akışı belirli süre duraklatan latent (asenkron) zamanlayıcı düğümü.', href: '/docs/tr/blueprint/timers/delay/' },
        { title: 'Do N (N Kez Çalıştır)', desc: 'Yürütme akışını belirlenen N adet sınırıyla kısıtlayan ve sayaç tutan flow control düğümü.', href: '/docs/tr/blueprint/flow-control/do-n/' },
        { title: 'Gate (Kapı)', desc: 'Akışı Open, Close ve Toggle pinleri ile kontrol eden, yürütme akış kapısı.', href: '/docs/tr/blueprint/flow-control/gate/' },
        { title: 'Canlı Blueprint Kodlayıcı (Playground)', desc: 'Panodan kopyalanan Unreal Engine blueprint kodlarını canlı grafik olarak render eden araç.', href: '/docs/tr/blueprint/sandbox/' },
        { title: 'Giriş & Vizyon', desc: 'Stüdyomuz, üretim felsefemiz ve dijital deneyimler.', href: '/docs/tr/intro/' },
        { title: 'Destek & İletişim', desc: 'Teknik destek, ortaklıklar ve doğrudan iletişim kanalları.', href: '/docs/tr/support/' },
        { title: 'Fab: İndirme ve Kurulum', desc: 'Fab mağazasından edinilen paketlerin indirme ve proje kurulumu.', href: '/docs/tr/fab/getting-started/' },
        { title: 'Fab: Unreal Engine 5 Entegrasyonu', desc: 'UE5 Nanite, Lumen ve proje entegrasyon kılavuzu.', href: '/docs/tr/fab/unreal-engine/' },
        { title: 'Fab: Unity Motoru Entegrasyonu', desc: 'Unity URP/HDRP varlık aktarım ve materyal kılavuzu.', href: '/docs/tr/fab/unity/' },
        { title: 'Fab: Optimizasyon Kılavuzu', desc: 'Gerçek zamanlı performans, LOD ve bellek optimizasyon önerileri.', href: '/docs/tr/fab/optimization/' },
        { title: 'GraphKit', desc: 'Unreal Engine graf editörleri için fizikli kablolar, modern node görünümü ve tek tuşla düzen.', href: '/docs/tr/fab/graphkit/' },
        { title: 'GraphKit: Kablolar', desc: 'Fizikli kablolar, zip tie, Draw as One Cable ve RGB kablolar.', href: '/docs/tr/fab/graphkit/cables/' },
        { title: 'GraphKit: Node Görünümü', desc: 'Modern node kartları, fonksiyon etiketleri, yorum stilleri.', href: '/docs/tr/fab/graphkit/nodes/' },
        { title: 'GraphKit: Format Graph', desc: 'Shift + F ile grafı soldan sağa düzenleme.', href: '/docs/tr/fab/graphkit/format-graph/' },
        { title: 'GraphKit: Ayarlar ve Uyumluluk', desc: 'Editor Preferences ayarları, UE 5.8, Windows.', href: '/docs/tr/fab/graphkit/settings/' },
        { title: 'GraphKit: Değişiklik Günlüğü', desc: 'GraphKit sürüm geçmişi ve güncellemeler.', href: '/docs/tr/fab/graphkit/changelog/' },
        { title: 'BodycamKit', desc: 'Game Animation Sample için ücretsiz gerçek birinci şahıs bodycam plugin\'i.', href: '/docs/tr/fab/bodycamkit/' },
        { title: 'BodycamKit: Kurulum', desc: 'Projeye eklenenler, görüş çözücü, kendi karakteriniz ve paketleme.', href: '/docs/tr/fab/bodycamkit/setup/' },
        { title: 'BodycamKit: Ayarlar ve Uyumluluk', desc: 'Bileşen ayarları, proje ayarları, UE 5.8, Windows.', href: '/docs/tr/fab/bodycamkit/settings/' },
        { title: 'BodycamKit: Blueprint ve Konsol', desc: 'Blueprint fonksiyonları, olaylar ve konsol komutları.', href: '/docs/tr/fab/bodycamkit/blueprint/' },
        { title: 'BodycamKit: Değişiklik Günlüğü', desc: 'BodycamKit sürüm geçmişi ve güncellemeler.', href: '/docs/tr/fab/bodycamkit/changelog/' },
        { title: 'Living Nature', desc: 'Living Nature; suyu, havayı, bitki örtüsünü, zemini ve ıslanmayı tek plugin\'de toplayan bir Unreal Engine plugin\'idir.', href: '/docs/tr/fab/livingnature/' },
        { title: 'Living Water', desc: 'Living Water; göl, gölet, nehir, dere, şelale ve deniz getiren, oyun sırasında tepki veren bir Unreal Engine plugin\'idir.', href: '/docs/tr/fab/livingwater/' },
        { title: 'Living Weather', desc: 'Living Weather; yağmur, kar, dolu, sis, fırtına ve gece gündüz döngülü gökyüzü getiren bir Unreal Engine plugin\'idir.', href: '/docs/tr/fab/livingweather/' },
        { title: 'Living Foliage', desc: 'Living Foliage; karakterlerin çevresinde eğilen çimen ve çiçekler, fizikli ağaçlar ve rüzgâr getiren bir Unreal Engine plugin\'idir.', href: '/docs/tr/fab/livingfoliage/' },
        { title: 'Living Ground', desc: 'Living Ground; otomatik landscape materyali, zemin doku setleri, çamur, ayak izleri ve gerçek derinlikli kar getiren bir Unreal Engine plugin\'idir.', href: '/docs/tr/fab/livingground/' },
        { title: 'Dynamic Wetness', desc: 'Dynamic Wetness; karakterleri, kıyafetleri ve nesneleri suya değdikleri yerden ıslatan ve yeniden kurutan bir Unreal Engine plugin\'idir.', href: '/docs/tr/fab/dynamicwetness/' },
        { title: 'MeshMelt', desc: 'MeshMelt, mesh\'leri landscape ile ve birbirleriyle kaynaştıran bir Unreal Engine plugin\'idir. Materyal değiştirmek gerekmez.', href: '/docs/tr/fab/meshmelt/' },
        { title: 'MeshMelt: Kurulum ve Kullanım', desc: 'MeshMelt kurulumu, tek nesneleri ve bütün alanları kaynaştırma, açık/kapalı karşılaştırma ve sorun çözme.', href: '/docs/tr/fab/meshmelt/setup/' },
        { title: 'MeshMelt: Ayarlar ve Sınırlar', desc: 'MeshMelt\'in karışım ayarları, preset\'leri, bileşen, volume ve proje ayarları, Substrate ve sınırlar.', href: '/docs/tr/fab/meshmelt/settings/' },
        { title: 'MeshMelt: Blueprint ve Konsol', desc: 'MeshMelt\'in Blueprint ve C++ fonksiyonları, konsol değişkenleri, çalışma biçimi ve maliyeti.', href: '/docs/tr/fab/meshmelt/blueprint/' },
        { title: 'MeshMelt: Değişiklik Günlüğü', desc: 'MeshMelt sürüm geçmişi ve güncellemeler.', href: '/docs/tr/fab/meshmelt/changelog/' },
        { title: 'Verdant Ivy', desc: 'Verdant Ivy, level\'ınızdaki geometriye sarmaşık, çiçek ve liana boyayan bir Unreal Engine editör modudur.', href: '/docs/tr/fab/verdantivy/' },
        { title: 'Verdant Ivy: Kurulum ve Araçlar', desc: 'Verdant Ivy kurulumu, ilk bitki, beş araç, Overgrow ve diğer işlemler.', href: '/docs/tr/fab/verdantivy/setup/' },
        { title: 'Verdant Ivy: Preset\'ler ve Ayarlar', desc: 'Verdant Ivy\'nin 16 preset\'i, büyüme ayarları, kendi yapraklarınız, mevsimler, rüzgâr, performans ve bake.', href: '/docs/tr/fab/verdantivy/settings/' },
        { title: 'Verdant Ivy: Blueprint ve Lianalar', desc: 'Verdant Ivy\'nin Blueprint ve Python fonksiyonları, oyun sırasında büyütme ve ip fizikli lianalar.', href: '/docs/tr/fab/verdantivy/blueprint/' },
        { title: 'Verdant Ivy: Değişiklik Günlüğü', desc: 'Verdant Ivy sürüm geçmişi ve güncellemeler.', href: '/docs/tr/fab/verdantivy/changelog/' },
        { title: 'Blood for GASP', desc: 'Game Animation Sample için mermi kanı: yara fışkırması, damlalar, lekeler, kanama ve kan gölü.', href: '/docs/tr/fab/bloodforgasp/' },
        { title: 'Blood for GASP: Kurulum', desc: 'Kurulum, nokta hasarı ve GASP atışına bağlama.', href: '/docs/tr/fab/bloodforgasp/setup/' },
        { title: 'Blood for GASP: Ayarlar ve Konsol', desc: 'Bileşen ayarları, konsol değişkenleri, içerik ve uyumluluk.', href: '/docs/tr/fab/bloodforgasp/settings/' },
        { title: 'Blood for GASP: Değişiklik Günlüğü', desc: 'Blood for GASP sürüm geçmişi ve güncellemeler.', href: '/docs/tr/fab/bloodforgasp/changelog/' },
        { title: 'Mover Bodycam Shooter Kit', desc: 'Game Animation Sample için bodycam, silahlar, envanter ve kan.', href: '/docs/tr/fab/moverbodycam/' },
        { title: 'Mover Bodycam Shooter Kit: Kurulum', desc: 'Kurulum, gereksinimler, silah, eşya, aksesuar, NPC ve dil.', href: '/docs/tr/fab/moverbodycam/setup/' },
        { title: 'Mover Bodycam Shooter Kit: Kontroller', desc: 'Klavye ve gamepad kontrolleri.', href: '/docs/tr/fab/moverbodycam/controls/' },
        { title: 'Mover Bodycam Shooter Kit: Sınıflar ve Konsol', desc: 'Ana sınıflar, konsol komutları ve notlar.', href: '/docs/tr/fab/moverbodycam/classes/' },
        { title: 'Mover Bodycam Shooter Kit: Değişiklik Günlüğü', desc: 'Mover Bodycam Shooter Kit sürüm geçmişi ve güncellemeler.', href: '/docs/tr/fab/moverbodycam/changelog/' },
        { title: 'Tiny Mover Kit (Unity)', desc: 'Unity 6 için fizikli eller, esnek kollar, taşıma/fırlatma, tırmanma ve Netcode online co-op karakter kiti.', href: '/docs/tr/fab/tinymoverkit/' },
        { title: 'Tiny Mover Kit: Yükleme ve Kurulum', desc: 'Unity Hub kurulumu, kendi URP projenize yükleme, klasör yapısı ve sorun giderme.', href: '/docs/tr/fab/tinymoverkit/setup/' },
        { title: 'Tiny Mover Kit: Nasıl Oynanır ve Kontroller', desc: 'Klavye/fare ve gamepad kontrolleri, sol/sağ el tutma, arkadaş fırlatma, tırmanma ve oyun alanı.', href: '/docs/tr/fab/tinymoverkit/controls/' },
        { title: 'Tiny Mover Kit: Co-op ve Bileşenler', desc: 'Host yönetimli Netcode for GameObjects co-op, komut satırı testleri ve C# bileşenleri.', href: '/docs/tr/fab/tinymoverkit/coop/' },
        { title: 'Tiny Mover Kit: Değişiklik Günlüğü', desc: 'Tiny Mover Kit sürüm geçmişi ve güncellemeler.', href: '/docs/tr/fab/tinymoverkit/changelog/' }
    ] : [
        { title: 'Welcome', desc: 'Main hub for HAN Interactive Entertainment official documentation.', href: '/docs/' },
        { title: '100 Essential Blueprint Nodes (UE5)', desc: 'YouTube series: Unreal Engine 5 core blueprint nodes index and reference.', href: '/docs/blueprint/' },
        { title: 'Branch', desc: 'Conditional execution node evaluating boolean expressions.', href: '/docs/blueprint/flow-control/branch/' },
        { title: 'Sequence', desc: 'Linear multi-execution node running pins consecutively in same frame.', href: '/docs/blueprint/flow-control/sequence/' },
        { title: 'Do Once', desc: 'Flow control macro that allows execution to fire only once until explicitly reset.', href: '/docs/blueprint/flow-control/do-once/' },
        { title: 'Delay', desc: 'Latent action node that pauses execution for a specified duration without blocking the main game thread.', href: '/docs/blueprint/timers/delay/' },
        { title: 'Do N', desc: 'Flow control macro that limits execution to N times before blocking until reset.', href: '/docs/blueprint/flow-control/do-n/' },
        { title: 'Gate', desc: 'Controllable execution gate with Open, Close, and Toggle inputs.', href: '/docs/blueprint/flow-control/gate/' },
        { title: 'Live Blueprint Sandbox', desc: 'Interactive visualizer parsing UE clipboard text.', href: '/docs/blueprint/sandbox/' },
        { title: 'Introduction & Vision', desc: 'Studio overview, creative philosophy and digital experiences.', href: '/docs/intro/' },
        { title: 'Support & Inquiries', desc: 'Direct technical assistance, commercial licensing and partnerships.', href: '/docs/support/' },
        { title: 'Fab: Download & Setup', desc: 'Downloading and installing Fab packages into your project.', href: '/docs/fab/getting-started/' },
        { title: 'Fab: Unreal Engine 5 Integration', desc: 'UE5 Nanite, Lumen and project integration workflow.', href: '/docs/fab/unreal-engine/' },
        { title: 'Fab: Unity Engine Integration', desc: 'Unity URP/HDRP asset import and material setup guide.', href: '/docs/fab/unity/' },
        { title: 'Fab: Optimization Guide', desc: 'Real-time performance, LOD and memory optimization tips.', href: '/docs/fab/optimization/' },
        { title: 'GraphKit', desc: 'Physics cables, modern node look and one-key layout for Unreal Engine graph editors.', href: '/docs/fab/graphkit/' },
        { title: 'GraphKit: Cables', desc: 'Physics cables, zip ties, Draw as One Cable and RGB cables.', href: '/docs/fab/graphkit/cables/' },
        { title: 'GraphKit: Node Look', desc: 'Modern node cards, function badges, comment styles.', href: '/docs/fab/graphkit/nodes/' },
        { title: 'GraphKit: Format Graph', desc: 'Arrange a graph from left to right with Shift + F.', href: '/docs/fab/graphkit/format-graph/' },
        { title: 'GraphKit: Settings & Compatibility', desc: 'Editor Preferences settings, UE 5.8, Windows.', href: '/docs/fab/graphkit/settings/' },
        { title: 'GraphKit: Changelog', desc: 'GraphKit release history and updates.', href: '/docs/fab/graphkit/changelog/' },
        { title: 'BodycamKit', desc: 'Free true first person bodycam plugin for the Game Animation Sample.', href: '/docs/fab/bodycamkit/' },
        { title: 'BodycamKit: Setup', desc: 'What it adds, the view solver, your own character and packaging.', href: '/docs/fab/bodycamkit/setup/' },
        { title: 'BodycamKit: Settings & Compatibility', desc: 'Component settings, project settings, UE 5.8, Windows.', href: '/docs/fab/bodycamkit/settings/' },
        { title: 'BodycamKit: Blueprint & Console', desc: 'Blueprint functions, events and console commands.', href: '/docs/fab/bodycamkit/blueprint/' },
        { title: 'BodycamKit: Changelog', desc: 'BodycamKit release history and updates.', href: '/docs/fab/bodycamkit/changelog/' },
        { title: 'Living Nature', desc: 'Living Nature is an Unreal Engine plugin that brings water, weather, foliage, ground and wetness together in one plugin.', href: '/docs/fab/livingnature/' },
        { title: 'Living Water', desc: 'Living Water is an Unreal Engine plugin with lakes, ponds, rivers, creeks, waterfalls and sea that react while you play.', href: '/docs/fab/livingwater/' },
        { title: 'Living Weather', desc: 'Living Weather is an Unreal Engine plugin with rain, snow, hail, fog, storms and a sky with day and night.', href: '/docs/fab/livingweather/' },
        { title: 'Living Foliage', desc: 'Living Foliage is an Unreal Engine plugin with grass and flowers that bend around characters, trees with physics, and wind.', href: '/docs/fab/livingfoliage/' },
        { title: 'Living Ground', desc: 'Living Ground is an Unreal Engine plugin with an automatic landscape material, ground texture sets, mud, footprints and snow with real depth.', href: '/docs/fab/livingground/' },
        { title: 'Dynamic Wetness', desc: 'Dynamic Wetness is an Unreal Engine plugin that makes characters, clothing and props wet where they touch water, and dries them again.', href: '/docs/fab/dynamicwetness/' },
        { title: 'MeshMelt', desc: 'MeshMelt is an Unreal Engine plugin that blends meshes with the landscape and with each other, without changing any material.', href: '/docs/fab/meshmelt/' },
        { title: 'MeshMelt: Setup & Use', desc: 'Installing MeshMelt, blending single objects and whole areas, comparing on and off, and solving problems.', href: '/docs/fab/meshmelt/setup/' },
        { title: 'MeshMelt: Settings & Limits', desc: 'Blend settings, presets, component, volume and project settings of MeshMelt, Substrate and the limits.', href: '/docs/fab/meshmelt/settings/' },
        { title: 'MeshMelt: Blueprint & Console', desc: 'Blueprint and C++ functions and console variables of MeshMelt, how the blend works and what it costs.', href: '/docs/fab/meshmelt/blueprint/' },
        { title: 'MeshMelt: Changelog', desc: 'MeshMelt release history and updates.', href: '/docs/fab/meshmelt/changelog/' },
        { title: 'Verdant Ivy', desc: 'Verdant Ivy is an Unreal Engine editor mode that paints ivy, creepers, blossoms and lianas onto the geometry in your level.', href: '/docs/fab/verdantivy/' },
        { title: 'Verdant Ivy: Setup & Tools', desc: 'Installing Verdant Ivy, painting the first plant, the five tools, Overgrow and the other actions.', href: '/docs/fab/verdantivy/setup/' },
        { title: 'Verdant Ivy: Presets & Settings', desc: 'The 16 presets of Verdant Ivy, growth settings, your own leaves, seasons, wind, performance and baking.', href: '/docs/fab/verdantivy/settings/' },
        { title: 'Verdant Ivy: Blueprint & Lianas', desc: 'Blueprint and Python functions of Verdant Ivy, growing plants in a running game and lianas with rope physics.', href: '/docs/fab/verdantivy/blueprint/' },
        { title: 'Verdant Ivy: Changelog', desc: 'Verdant Ivy release history and updates.', href: '/docs/fab/verdantivy/changelog/' },
        { title: 'Blood for GASP', desc: 'Bullet blood for the Game Animation Sample: wound sprays, droplets, splats, bleeding and pools.', href: '/docs/fab/bloodforgasp/' },
        { title: 'Blood for GASP: Setup', desc: 'Installing, point damage and connecting the GASP shot.', href: '/docs/fab/bloodforgasp/setup/' },
        { title: 'Blood for GASP: Settings & Console', desc: 'Component settings, console variables, content and compatibility.', href: '/docs/fab/bloodforgasp/settings/' },
        { title: 'Blood for GASP: Changelog', desc: 'Blood for GASP release history and updates.', href: '/docs/fab/bloodforgasp/changelog/' },
        { title: 'Mover Bodycam Shooter Kit', desc: 'Bodycam, weapons, inventory and blood for the Game Animation Sample.', href: '/docs/fab/moverbodycam/' },
        { title: 'Mover Bodycam Shooter Kit: Setup', desc: 'Installing, requirements, weapons, pickups, attachments, NPCs and languages.', href: '/docs/fab/moverbodycam/setup/' },
        { title: 'Mover Bodycam Shooter Kit: Controls', desc: 'Keyboard and gamepad controls.', href: '/docs/fab/moverbodycam/controls/' },
        { title: 'Mover Bodycam Shooter Kit: Classes & Console', desc: 'Main classes, console commands and notes.', href: '/docs/fab/moverbodycam/classes/' },
        { title: 'Mover Bodycam Shooter Kit: Changelog', desc: 'Mover Bodycam Shooter Kit release history and updates.', href: '/docs/fab/moverbodycam/changelog/' },
        { title: 'Tiny Mover Kit (Unity)', desc: 'Physics character kit for Unity 6 with independent hands, stretchy arms, carry & throw, climbing and Netcode online co-op.', href: '/docs/fab/tinymoverkit/' },
        { title: 'Tiny Mover Kit: Setup & Install', desc: 'Unity Hub setup, installing into your own URP project, folder structure and troubleshooting.', href: '/docs/fab/tinymoverkit/setup/' },
        { title: 'Tiny Mover Kit: How to Play & Controls', desc: 'Keyboard/mouse & gamepad controls, left/right hand grabbing, tossing friends, climbing and playground.', href: '/docs/fab/tinymoverkit/controls/' },
        { title: 'Tiny Mover Kit: Co-op & Components', desc: 'Host-authoritative Netcode for GameObjects co-op, CLI test flags and C# components.', href: '/docs/fab/tinymoverkit/coop/' },
        { title: 'Tiny Mover Kit: Changelog', desc: 'Tiny Mover Kit release history and updates.', href: '/docs/fab/tinymoverkit/changelog/' }
    ];

    function normText(s) {
        return (s || '').toLocaleLowerCase(isTurkish ? 'tr-TR' : 'en-US');
    }

    function setActiveResult(idx) {
        if (!resultsContainer) return;
        const items = Array.from(resultsContainer.querySelectorAll('.docs-modal-item'));
        if (!items.length) { activeResultIndex = -1; return; }
        activeResultIndex = ((idx % items.length) + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('active', i === activeResultIndex));
        items[activeResultIndex].scrollIntoView({ block: 'nearest' });
    }

    function openSearch() {
        if (!modalBackdrop) return;
        modalBackdrop.classList.add('open');
        modalBackdrop.setAttribute('aria-hidden', 'false');
        document.documentElement.classList.add('docs-modal-open');
        if (searchInput) {
            searchInput.value = '';
            renderSearchResults('');
            setTimeout(() => searchInput.focus(), 30);
        }
    }

    function closeSearch() {
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('open');
        modalBackdrop.setAttribute('aria-hidden', 'true');
        document.documentElement.classList.remove('docs-modal-open');
        activeResultIndex = -1;
    }

    function renderSearchResults(query) {
        if (!resultsContainer) return;
        const q = normText(query).trim();
        const filtered = q ? searchData.filter(d => normText(d.title).includes(q) || normText(d.desc).includes(q)) : searchData;

        if (filtered.length === 0) {
            activeResultIndex = -1;
            resultsContainer.innerHTML = `<div class="docs-modal-empty">${isTurkish ? 'Sonuç bulunamadı.' : 'No matching results found.'}</div>`;
            return;
        }

        resultsContainer.innerHTML = filtered.map((item, i) => `
            <a href="${item.href}" class="docs-modal-item${i === 0 ? ' active' : ''}">
                <span class="docs-modal-item-title">${item.title}</span>
                <span class="docs-modal-item-desc">${item.desc}</span>
            </a>
        `).join('');
        activeResultIndex = 0;

        resultsContainer.querySelectorAll('.docs-modal-item').forEach((el, i) => {
            el.addEventListener('mouseenter', () => {
                activeResultIndex = i;
                resultsContainer.querySelectorAll('.docs-modal-item').forEach((n, k) => n.classList.toggle('active', k === i));
            });
            el.addEventListener('click', () => closeSearch());
        });
    }

    // Global Search trigger (clicks on any search button or trigger)
    document.addEventListener('click', (e) => {
        if (e.target.closest('.docs-search-btn') || e.target.closest('[data-open-search]')) {
            e.preventDefault();
            openSearch();
        }
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }

    if (escBadge) {
        escBadge.addEventListener('click', () => closeSearch());
    }

    document.addEventListener('click', (e) => {
        if (modalBackdrop && modalBackdrop.classList.contains('open') && e.target === modalBackdrop) {
            closeSearch();
        }
    });

    document.addEventListener('keydown', (e) => {
        const isModalOpen = modalBackdrop && modalBackdrop.classList.contains('open');
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (isModalOpen) closeSearch();
            else openSearch();
            return;
        }
        if (isModalOpen) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveResult(activeResultIndex + 1);
                return;
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveResult(activeResultIndex - 1);
                return;
            }
            if (e.key === 'Enter' && resultsContainer) {
                const active = resultsContainer.querySelector('.docs-modal-item.active');
                if (active) {
                    e.preventDefault();
                    closeSearch();
                    window.location.href = active.getAttribute('href');
                }
                return;
            }
        }
        if (e.key === 'Escape') {
            closeSearch();
            if (sidebar) sidebar.classList.remove('open');
            if (langDropdown) langDropdown.classList.remove('open');
        }
    });

    // Dynamic Headings Anchor Links (# on hover)
    const articleHeadings = Array.from(document.querySelectorAll('.docs-article h1[id], .docs-article h2[id], .docs-article h3[id]'));
    articleHeadings.forEach(h => {
        if (!h.querySelector('.docs-heading-anchor')) {
            const anchor = document.createElement('a');
            anchor.className = 'docs-heading-anchor';
            anchor.href = '#' + h.id;
            anchor.setAttribute('aria-label', isTurkish ? 'Bu başlığa git' : 'Jump to this heading');
            anchor.textContent = '#';
            h.appendChild(anchor);
        }
    });

    // Dynamic TOC (Table of Contents) Scroll Spy & Smooth Scroll
    const tocLinks = Array.from(document.querySelectorAll('.docs-toc-link'));
    if (articleHeadings.length > 0 && tocLinks.length > 0) {
        const headerOffset = 75;
        let ticking = false;

        function setActiveTOC(id) {
            if (!id) return;
            tocLinks.forEach(link => {
                const href = link.getAttribute('href');
                if (href === '#' + id) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }

        function updateActiveTOC() {
            const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            // Near bottom of page -> activate last heading
            if (scrollPos + windowHeight >= documentHeight - 60) {
                const last = articleHeadings[articleHeadings.length - 1];
                if (last) {
                    setActiveTOC(last.id);
                    ticking = false;
                    return;
                }
            }

            let currentId = articleHeadings[0] ? articleHeadings[0].id : null;
            const triggerOffset = 130;

            for (let i = 0; i < articleHeadings.length; i++) {
                const rect = articleHeadings[i].getBoundingClientRect();
                if (rect.top <= triggerOffset) {
                    currentId = articleHeadings[i].id;
                }
            }

            setActiveTOC(currentId);
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateActiveTOC);
                ticking = true;
            }
        }, { passive: true });

        window.addEventListener('resize', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateActiveTOC);
                ticking = true;
            }
        }, { passive: true });

        // Initial sync
        updateActiveTOC();

        // Smooth scroll for TOC links
        tocLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    const targetEl = document.querySelector(targetId);
                    if (targetEl) {
                        e.preventDefault();
                        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
                        const top = targetEl.getBoundingClientRect().top + scrollY - headerOffset;
                        window.scrollTo({
                            top: top,
                            behavior: 'smooth'
                        });
                        history.pushState(null, null, targetId);
                        setActiveTOC(targetId.substring(1));
                    }
                }
            });
        });
    }
});
