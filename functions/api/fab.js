// HAN Fab mağazasındaki (Han Interactive Entertaiment) güncel ürünleri Fab genel arama uç noktasından çeker.
// Sonuç Cloudflare önbelleğinde 15 dakika tutulur; Fab'a ulaşılamazsa /data/fab-products.json yedeğine düşer.
const SELLER_NAME = "Han Interactive Entertaiment";
const SELLER_URL = "https://www.fab.com/sellers/Han%20Interactive%20Entertaiment";
const API_BASE = "https://www.fab.com/i/listings/search";
const TTL = 900;

function parseTierUsd(tier) {
    if (!tier) return null;
    const raw = typeof tier === "string" ? tier : (tier.priceTierId || "");
    if (!raw || typeof raw !== "string") return null;
    const m = raw.match(/_USD_(\d+)_/);
    return m ? Number(m[1]) / 100 : null;
}

function pickThumb(thumbnails, minWidth) {
    if (!Array.isArray(thumbnails) || !thumbnails.length) return "";
    const t0 = thumbnails[0] || {};
    const imgs = Array.isArray(t0.images) ? [...t0.images].sort((a, b) => (a.width || 0) - (b.width || 0)) : [];
    let best = "";
    for (const im of imgs) {
        if (im && im.url) {
            best = im.url;
            if ((im.width || 0) >= minWidth) return im.url;
        }
    }
    return best || t0.mediaUrl || "";
}

function normalizeItem(it) {
    const sp = it.startingPrice || {};
    const tierUsd = parseTierUsd(sp.priceTierId || sp);
    const rawPrice = typeof sp.price === "number" ? sp.price : null;
    const basePrice = (sp.currencyCode && sp.currencyCode !== "USD" && tierUsd !== null)
        ? tierUsd
        : (rawPrice !== null ? rawPrice : tierUsd);
    const isFree = Boolean(it.isFree || basePrice === 0);

    let proPrice = null;
    if (Array.isArray(it.licenses)) {
        for (const lic of it.licenses) {
            if (lic && String(lic.name || "").toLowerCase() === "professional") {
                proPrice = parseTierUsd(lic.priceTier);
            }
        }
    }

    const formats = Array.isArray(it.assetFormats)
        ? it.assetFormats.map((af) => {
            const ft = af.assetFormatType || {};
            const ts = af.technicalSpecs || {};
            const rawVers = Array.isArray(ts.unrealEngineEngineVersions) ? ts.unrealEngineEngineVersions : [];
            return {
                name: ft.name || ft.code || "",
                versions: rawVers.map((v) => String(v).replace(/^UE_/, "")),
                method: ts.unrealEngineDistributionMethod || "",
                platforms: Array.isArray(ts.unrealEngineTargetPlatforms) ? ts.unrealEngineTargetPlatforms : [],
            };
        }).filter((f) => f.name)
        : [];

    const tags = Array.isArray(it.tags)
        ? it.tags.map((t) => t && t.name).filter(Boolean).slice(0, 10)
        : [];

    const cat = it.category || {};
    const rat = it.ratings || {};
    const t0 = (Array.isArray(it.thumbnails) && it.thumbnails[0]) || {};

    return {
        uid: it.uid || "",
        title: it.title || "",
        url: it.uid ? "https://www.fab.com/listings/" + encodeURIComponent(it.uid) : SELLER_URL,
        thumb: pickThumb(it.thumbnails, 1280),
        thumb640: pickThumb(it.thumbnails, 640),
        mediaUrl: t0.mediaUrl || "",
        price: isFree ? 0 : basePrice,
        proPrice,
        currency: "USD",
        isFree,
        isDiscounted: Boolean(it.isDiscounted || it.hasEffectiveDiscounts),
        listingType: it.listingType || it.productType || "",
        category: {
            name: cat.name || "",
            slug: cat.slug || "",
        },
        formats,
        tags,
        rating: {
            average: typeof rat.averageRating === "number" ? rat.averageRating : 0,
            total: typeof rat.total === "number" ? rat.total : 0,
        },
        publishedAt: it.publishedAt || "",
    };
}

async function fetchLiveFab() {
    const rawItems = [];
    let seller = null;
    let cursor = "";

    for (let page = 0; page < 5; page++) {
        const u = new URL(API_BASE);
        u.searchParams.set("seller", SELLER_NAME);
        u.searchParams.set("currency", "USD");
        if (cursor) u.searchParams.set("cursor", cursor);

        const r = await fetch(u.toString(), {
            headers: {
                "Accept": "application/json",
                "Accept-Language": "en-US,en;q=0.9",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            },
            cf: { cacheTtl: TTL },
        });
        if (!r.ok) throw new Error("fab_http_" + r.status);
        const data = await r.json();
        const results = Array.isArray(data.results) ? data.results : [];
        for (const item of results) {
            if (!seller && item && item.user) {
                seller = {
                    name: item.user.sellerName || SELLER_NAME,
                    sellerId: item.user.sellerId || "",
                    url: SELLER_URL,
                    avatar: item.user.profileImageUrl || "",
                    cover: item.user.coverImageUrl || "",
                };
            }
            if (!item || item.visibilityStatus === "PRIVATE") continue;
            rawItems.push(item);
        }
        const nextCursor = data.cursors && data.cursors.next;
        if (!nextCursor) break;
        cursor = nextCursor;
    }

    if (!rawItems.length) throw new Error("fab_empty");

    rawItems.sort((a, b) => String(b.publishedAt || "").localeCompare(String(a.publishedAt || "")));
    const items = rawItems.map(normalizeItem);

    return {
        seller: seller || { name: SELLER_NAME, sellerId: "", url: SELLER_URL, avatar: "", cover: "" },
        updatedAt: new Date().toISOString(),
        source: "live",
        count: items.length,
        items,
    };
}

export async function onRequestGet(ctx) {
    const cache = caches.default;
    const cacheKey = new Request(new URL("/api/fab", ctx.request.url).toString());
    const hit = await cache.match(cacheKey);
    if (hit) return hit;

    try {
        const payload = await fetchLiveFab();
        const res = new Response(JSON.stringify(payload), {
            headers: {
                "Content-Type": "application/json; charset=utf-8",
                "Cache-Control": "public, max-age=" + TTL + ", stale-while-revalidate=3600",
                "X-Fab-Source": "live",
            },
        });
        ctx.waitUntil(cache.put(cacheKey, res.clone()));
        return res;
    } catch (err) {
        try {
            if (ctx.env && ctx.env.ASSETS) {
                const snapReq = new Request(new URL("/data/fab-products.json", ctx.request.url).toString());
                const snap = await ctx.env.ASSETS.fetch(snapReq);
                if (snap && snap.ok) {
                    return new Response(await snap.text(), {
                        headers: {
                            "Content-Type": "application/json; charset=utf-8",
                            "Cache-Control": "public, max-age=300",
                            "X-Fab-Source": "snapshot",
                        },
                    });
                }
            }
        } catch (_) {}
        return new Response(JSON.stringify({ items: [], count: 0, source: "error" }), {
            status: 502,
            headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
        });
    }
}
