// Badge pictures and the made-up people. No Discord Staff, Partner or Moderator marks.

const CDN = "https://cdn.discordapp.com/";
const badge = (hash: string) => `${CDN}badge-icons/${hash}.png`;
const content = (hash: string) => `${CDN}assets/content/${hash}.png`;

/** key: [profile flag, label, picture] */
export const BADGES: Record<string, [number, string, string]> = {
    hypesquad: [4, "HypeSquad Events", badge("bf01d1073931f921909045f3a39fd264")],
    bravery: [64, "HypeSquad Bravery", badge("8a88d63823d8a71cd5e390baa45efa02")],
    brilliance: [128, "HypeSquad Brilliance", badge("011940fd013da3f7fb926e4a1cd2e618")],
    balance: [256, "HypeSquad Balance", badge("3aa41de486fa12454c3761e8e223442e")],
    early: [512, "Early Supporter", badge("7060786766c9c840eb3019e725d2b358")],
    bughunter1: [8, "Bug Hunter Level 1", badge("2717692c7dca7289b35297368a940dd0")],
    bughunter2: [16384, "Bug Hunter Level 2", badge("848f79194d4be5ff5f81505cbd0ce1e6")],
    verifieddev: [131072, "Early Verified Bot Developer", badge("6df5892e0f35b051f8b61eace34f4967")],
    activedev: [4194304, "Active Developer", badge("6bdc42827a38498929a4920da12695d9")],
};
/** Only these profile flags are ever given to a made-up person */
export const ALLOWED_FLAGS = Object.values(BADGES).reduce((all, [flag]) => all | flag, 0);

export const EXTRAS: Record<string, [string, string]> = {
    oldname: ["Old username", badge("6de6d34650760ba5551a79732e98ed60")],
    quest: ["Completed a quest", badge("7d9ae358c8c5e118768335dbe68b4fb8")],
    meadow: ["Last Meadow Online", badge("ca105ad9cfc8580c765101d17bbb2323")],
    orbs: ["Orbs — Apprentice", badge("83d8a1eb09a8d64e59233eec5d4d5c2d")],
    gift_patron: ["Gifting — Patron", content("5a2c578f82445956549c6454a2d65f8ba35b53f59120a4aa55855098ce5a653d")],
    gift_champion: ["Gifting — Champion", content("ac865fd339fbaa75d77278cd695936f168cd9b88dbbd72fdaeb76174bc0039d3")],
    gift_luminary: ["Gifting — Luminary", content("35885be90179a2b4cc4e29aaf1285fe561c837f037aa805df40e921fd8db4867")],
    gift_icon: ["Gifting — Icon", content("70b46c1ea400bc57e2d5ac937c70b7ef25599feb1c62d7817c257f19051f1460")],
    gift_hero: ["Gifting — Hero", content("779d517e251fd2f6c4d64b4bf5839ea20cc5e061a2f971c7811ab2486ccf4553")],
    gift_legendary: ["Gifting — Legendary", content("eb5ce89c01c7884a614b5be0ebadb0d86215b61b55c04a01d27cffb131b4a070")],
};

/** [months, label, picture] */
const NITRO: Array<[number, string, string]> = [
    [0, "Nitro", badge("2ba85e8026a8614b640c2837bcdfe21b")],
    [1, "Bronze Nitro", badge("4f33c4a9c64ce221936bd256c356f91f")],
    [3, "Silver Nitro", badge("4514fab914bdbfb4ad2fa23df76121a6")],
    [6, "Gold Nitro", badge("2895086c18d5531d499862e41d1155a6")],
    [12, "Platinum Nitro", badge("0334688279c8359120922938dcb1d6f8")],
    [24, "Diamond Nitro", badge("0d61871f72bb9a33a7ae568c1fb4f20a")],
    [36, "Emerald Nitro", badge("11e2d339068b55d3a506cff34d3780f3")],
    [60, "Ruby Nitro", badge("cd5e2cfd9d7f27a8cdcd3e8a8d5dc9f4")],
    [72, "Opal Nitro", badge("5b154df19c53dce2af92c9b61e6be5e2")],
];
const BOOST: Array<[number, string]> = [
    [1, "51040c70d4f20a921ad6674ff86fc95c"], [2, "0e4080d1d333bc7ad29ef6528b6f2fb7"], [3, "72bed924410c304dbe3d00a6e593ff59"],
    [6, "df199d2050d3ed4ebf84d64ae83989f8"], [9, "996b3e870e8a22ce519b3a50e6bdd52f"], [12, "991c9f39ee33d7537d9f408c3e53141e"],
    [15, "cb3ae83c15e970e8f3d410bc62cb8b99"], [18, "7142225d31238f6387d9f09efaa02759"], [24, "ec92202290b48d0879b7413d2dde3bab"],
];
const TIERED: Record<string, [string, string]> = {
    account_age: [content("8da9339b9d405f0194947e607c839b1bd43436211e5bf07fe7f4ce005578e9e4"), content("1930d04a8a1d0aba6f97b19b7e7b87158ab154ebffd5468d6ada66671285968b")],
    streaming: [content("571a6f607289dfc034d5735ea020bb53f29e9d53dcc54ee852f9f070538ff73a"), content("dd20ac476f0bb7ea9a553abc699c0d6b9854a3f802187e3bf9bf2e45c37a766a")],
    game_time: [content("c2844b37da74241525c1001c2ae5dd2719beb0095af8f88dcb35a37ceb0e1892"), content("8a62ba720addf7584d3e7f82170104e6a2b35aea4aba5ffc7260cfd706f40c37")],
    game_variety: [content("cbd75cae9bca1c49b35eb0d9c189af4c8604b4f69a1de17ae550db9f03cbd371"), content("4731855cd51c1d45fd14dc088b80815ea0562a353b48db369092019fbcb44ec7")],
};

export const STATUSES = ["online", "idle", "dnd", "offline"];
export const MAX_PEOPLE = 150;

export interface Person {
    id: string;
    username: string;
    globalName: string;
    nick: string | null;
    avatar: string | null;
    banner: string | null;
    bio: string | null;
    pronouns: string | null;
    status: string;
    color: number | null;
    color2: number | null;
    flags: number;
    nitroMonths: number | null;
    boostMonths: number | null;
    extras: string[];
    badgeImage: string | null;
    badgeLabel: string | null;
    oldName: string | null;
    tiered: Record<string, number>;
    bot: boolean;
}

/**
 * IDs for made-up people. They're kept as text (a number this long loses digits) and sit decades in the future of
 * Discord's ID scheme, so no real account can have one.
 */
export const personId = (index: number) => `900000000000000${1000 + index}`;

const text = (v: unknown) => typeof v === "string" && v.trim() ? v.trim() : null;
const link = (v: unknown) => { const s = text(v); return s && /^https?:\/\/\S+$/i.test(s) ? s.replace(/^https?/i, m => m.toLowerCase()) : null; };
const color = (v: unknown) => {
    if (typeof v === "number" && v >= 0 && v <= 0xffffff) return Math.floor(v);
    const hex = /^#?([0-9a-f]{6})$/i.exec(String(v ?? "").trim())?.[1];
    return hex ? parseInt(hex, 16) : null;
};
const months = (v: unknown) => { if (v === null || v === undefined || v === "") return null; const n = Number(v); return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null; };
const list = (v: unknown) => (Array.isArray(v) ? v : String(v ?? "").split(/[,\s]+/)).map(x => String(x).trim().toLowerCase()).filter(Boolean);
const flagsOf = (names: unknown) => list(names).reduce((f, n) => f | (BADGES[n]?.[0] ?? 0), 0);

export function makePerson(item: any, index: number): Person | null {
    const raw = typeof item === "string" ? { username: item } : item;
    const username = text(raw?.username) ?? text(raw?.name);
    if (!username) return null;
    const badgeNames = list(raw.badges);
    return {
        // An "id" in the list is ignored on purpose: it would put made-up details on a real account
        id: personId(index),
        username: username.slice(0, 32),
        globalName: (text(raw.globalName) ?? text(raw.displayName) ?? username).slice(0, 32),
        nick: text(raw.nick),
        avatar: link(raw.avatar),
        banner: link(raw.banner),
        bio: text(raw.bio) ?? text(raw.about),
        pronouns: text(raw.pronouns),
        status: STATUSES.includes(raw.status) ? raw.status : "online",
        color: color(raw.accentColor ?? raw.accent),
        color2: color(raw.accentColor2),
        flags: ((Number(raw.badgeFlags) || 0) | flagsOf(badgeNames)) & ALLOWED_FLAGS,
        nitroMonths: months(raw.nitroMonths) ?? (raw.nitroLevel != null ? NITRO[Number(raw.nitroLevel)]?.[0] ?? null : raw.nitro ? 0 : null),
        boostMonths: months(raw.boostMonths),
        extras: list(raw.customBadgeIds ?? raw.specialBadges).concat(badgeNames).filter(k => EXTRAS[k]),
        badgeImage: link(raw.badgeImage),
        badgeLabel: text(raw.badgeLabel),
        oldName: text(raw.oldName),
        tiered: raw.tieredBadges && typeof raw.tieredBadges === "object" ? raw.tieredBadges : {},
        bot: !!(raw.bot || raw.appTag),
    };
}

/** Reads the list: JSON, or one person per line as name|avatar link|bio|badges */
export function readList(raw: string): { items: any[]; error?: string; } {
    const s = raw.trim();
    if (!s) return { items: [] };
    if (s[0] === "[" || s[0] === "{") {
        try {
            const json = JSON.parse(s);
            return { items: Array.isArray(json) ? json : [json] };
        } catch (e: any) {
            return { items: [], error: `The list isn't valid JSON: ${e?.message ?? e}` };
        }
    }
    return {
        items: s.split(/\n+/).map(line => line.trim()).filter(Boolean).flatMap((line): any[] => {
            if (!line.includes("|")) return line.split(",").map(n => n.trim()).filter(Boolean);
            const [username, avatar, bio, badges] = line.split("|");
            return [{ username: username.trim(), avatar, bio, badges }];
        }),
    };
}

export function badgesOf(p: Person) {
    const out: Array<{ id: string; description: string; uri: string; }> = [];
    const add = (key: string, description: string, uri: string) => out.push({ id: `fakeserver-${key}-${p.id}`, description, uri });
    if (p.nitroMonths !== null) {
        const [, label, uri] = [...NITRO].reverse().find(([m]) => p.nitroMonths! >= m) ?? NITRO[0];
        add("nitro", label, uri);
    }
    for (const [key, [flag, label, uri]] of Object.entries(BADGES)) if (p.flags & flag) add(key, label, uri);
    if (p.boostMonths !== null && p.boostMonths >= 1) {
        const [m, hash] = [...BOOST].reverse().find(([m]) => p.boostMonths! >= m)!;
        add("boost", `Server Boost: ${m} month${m > 1 ? "s" : ""}`, badge(hash));
    }
    let gift = false;
    for (const key of new Set(p.extras)) {
        if (key.startsWith("gift_")) { if (gift) continue; gift = true; }
        const [label, uri] = EXTRAS[key];
        add(key, key === "oldname" && p.oldName ? `Originally known as ${p.oldName}` : label, uri);
    }
    for (const [key, tier] of Object.entries(p.tiered)) if (TIERED[key]) add(key, `${key.replace(/_/g, " ")} · tier ${Number(tier) || 0}`, TIERED[key][Number(tier) >= 1 ? 1 : 0]);
    if (p.badgeImage) add("custom", p.badgeLabel ?? "Custom", p.badgeImage);
    return out;
}
