import { makePerson, MAX_PEOPLE, type Person, readList } from "./data";

export const store = vendetta.plugin.storage as any;

export const TEXTS = ["guildId", "members", "online", "boosts", "boostLevel", "vanity", "name", "description", "guildIcon", "guildBanner", "guildSplash", "vcChannelId", "vcCount", "vcProfiles", "injectMax", "boostsSpent", "serverTag", "serverTagBadge"];
/** Switches and what they are at first */
export const SWITCHES: Record<string, boolean> = {
    enabled: true, applyAll: false, vanityResolve: true, membersEnabled: false, vcEnabled: false, profilesEnabled: false,
    featureCommunity: false, featureDiscoverable: false, featureVanity: false, featureBanner: false, featureAnimatedBanner: false, featureAnimatedIcon: false, unlockPerks: false, wearTag: false,
};

/** Fills in what's missing. The app's storage throws on a null, so nothing is ever written as one */
export function setDefaults() {
    for (const key of TEXTS) if (typeof store[key] !== "string") store[key] = store[key] == null ? "" : String(store[key]);
    for (const key in SWITCHES) if (typeof store[key] !== "boolean") store[key] = SWITCHES[key];
}

export interface Config {
    enabled: boolean; applyAll: boolean; vanityResolve: boolean; membersEnabled: boolean; vcEnabled: boolean; profilesEnabled: boolean;
    guildId: string; vcChannelId: string;
    members: number | null; online: number | null; boosts: number | null; boostLevel: number | null;
    name: string; description: string; vanity: string; icon: string; banner: string; splash: string;
    features: string[];
    unlockPerks: boolean; wearTag: boolean; tag: string; tagBadge: string; spent: number | null;
    people: Person[];
    byId: Map<string, Person>;
    error?: string;
}

/** A whole number; commas, spaces and k/m are understood ("12,000", "1.5k") */
export function count(value: unknown): number | null {
    const m = /^(\d+(?:\.\d+)?)([km])?$/i.exec(String(value ?? "").replace(/[,\s_]/g, ""));
    if (!m) return null;
    const n = Math.floor(Number(m[1]) * (m[2] ? m[2].toLowerCase() === "k" ? 1e3 : 1e6 : 1));
    return Number.isSafeInteger(n) ? n : null;
}

/**
 * What the boost perks look like when unlocked. Sound, stream quality and upload size are left out: those are paid
 * features rather than looks.
 */
export const PERKS = ["ANIMATED_ICON", "ANIMATED_BANNER", "BANNER", "INVITE_SPLASH", "VANITY_URL", "MORE_EMOJI", "MORE_STICKERS",
    "MORE_SOUNDBOARD", "STAGE_CHANNEL_VIEWERS_50", "STAGE_CHANNEL_VIEWERS_150", "STAGE_CHANNEL_VIEWERS_300", "ENHANCED_ROLE_COLORS", "ROLE_ICONS", "GUILD_TAGS"];

/** The code at the end of an invite or vanity link */
export const inviteCode = (input: unknown) => String(input ?? "").trim().replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop() ?? "";

function read(): Config {
    const s = (k: string) => String(store[k] ?? "").trim();
    const on = (k: string) => typeof store[k] === "boolean" ? store[k] as boolean : SWITCHES[k];
    const { items, error } = readList(s("vcProfiles"));
    const limit = Math.min(MAX_PEOPLE, count(s("injectMax")) || 50);
    let people = items.map(makePerson).filter(Boolean) as Person[];
    if (!people.length && !error) people = Array.from({ length: Math.min(limit, count(s("vcCount")) ?? 0) }, (_, i) => makePerson(`Member${i + 1}`, i)!);
    people = people.slice(0, limit);

    const boostLevel = count(s("boostLevel"));
    const level = boostLevel === null ? null : Math.min(3, boostLevel);
    const vanity = inviteCode(s("vanity"));
    const tag = Array.from(s("serverTag")).slice(0, 4).join("").toUpperCase();
    const unlockPerks = on("unlockPerks");
    const features: string[] = [];
    const feature = (name: string, wanted: boolean) => { if (wanted) features.push(name); };
    feature("COMMUNITY", on("featureCommunity"));
    feature("DISCOVERABLE", on("featureDiscoverable"));
    feature("VANITY_URL", on("featureVanity") || !!vanity);
    feature("BANNER", on("featureBanner") || !!s("guildBanner"));
    feature("ANIMATED_ICON", on("featureAnimatedIcon") || /\.gif(\?|$)/i.test(s("guildIcon")));
    feature("ANIMATED_BANNER", on("featureAnimatedBanner") || /\.gif(\?|$)/i.test(s("guildBanner")));

    feature("GUILD_TAGS", !!tag);
    if (unlockPerks) for (const name of PERKS) if (!features.includes(name)) features.push(name);

    return {
        unlockPerks, wearTag: on("wearTag"), tag, tagBadge: s("serverTagBadge"), spent: count(s("boostsSpent")),
        enabled: on("enabled"), applyAll: on("applyAll"), vanityResolve: on("vanityResolve"),
        membersEnabled: on("membersEnabled"), vcEnabled: on("vcEnabled"), profilesEnabled: on("profilesEnabled"),
        guildId: s("guildId").replace(/\D/g, ""), vcChannelId: s("vcChannelId").replace(/\D/g, ""),
        members: count(s("members")), online: count(s("online")), boosts: count(s("boosts")), boostLevel: level ?? (unlockPerks ? 3 : null),
        name: s("name").slice(0, 100), description: s("description").slice(0, 300), vanity,
        icon: s("guildIcon"), banner: s("guildBanner"), splash: s("guildSplash"),
        features, people, byId: new Map(people.map(p => [p.id, p])), error,
    };
}

// The stores are asked for these constantly, so they're worked out once per change
let cached: Config | undefined;
export let version = 0;
export const config = () => cached ??= read();
export function invalidate() { cached = undefined; version++; }

/** Whether this server is the one being changed */
export function isTarget(guildId: unknown) {
    const c = config();
    return c.enabled && !!guildId && (c.applyAll || !!c.guildId && String(guildId) === c.guildId);
}
/** A made-up person, when this is one of their IDs */
export function person(id: unknown) {
    const c = config();
    return c.enabled && (c.membersEnabled || c.vcEnabled || c.profilesEnabled) && typeof id === "string" ? c.byId.get(id) : undefined;
}
