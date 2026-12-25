// Discord's boost and count screens ask stores whose function names differ between versions, so they're looked for by
// name while the app runs. Only answers about the chosen server are changed, and only values that are already there.
import { config, isTarget } from "./config";
import { byProps, byStore, cached, change, copy, isPatched, members, online, scans } from "./patches";

const bunny = (window as any).bunny;
/** Stores worth listing in the report, with their functions */
export const listed: Record<string, string> = {};
const BOOSTS = /boost|powerup|premiumguild/i;
const COUNTS = /MemberCount|OnlineCount|PresenceCount|GuildPopout|GuildProfile|GuildPreview/i;
const KNOWN = ["GuildBoostSlotStore", "AppliedGuildBoostStore", "GuildBoostingStore", "GuildPowerupStore", "GuildPowerupsStore",
    "PremiumGuildSubscriptionStore", "GuildPopoutStore", "GuildOnlineMemberCountStore", "GuildSettingsVanityURLStore"];

function allStores(): any[] {
    let all: any[] = [];
    try { all = (bunny.metro.common.Flux ?? byProps("Store", "connectStores"))?.Store?.getAll?.() ?? []; } catch { }
    return [...new Set([...all, ...KNOWN.map(byStore).filter(Boolean)])];
}
const nameOf = (store: any) => { try { return String(store.getName?.() ?? store.constructor?.displayName ?? store.constructor?.name ?? ""); } catch { return ""; } };
const methodsOf = (store: any) => [...new Set([...Object.getOwnPropertyNames(Object.getPrototypeOf(store) ?? {}), ...Object.keys(store)])]
    .filter(n => /^(get|is|has|can)[A-Z]/.test(n) && n !== "getName" && typeof store[n] === "function");

/** What a number called `name` should say, or nothing to leave it */
function numberFor(name: string, real: number, boosts: boolean): number | undefined {
    const c = config();
    if (/online|presence/i.test(name) && /count|online/i.test(name)) return online(real);
    if (/member/i.test(name) && /count|total/i.test(name)) return members(real);
    if (!boosts) return undefined;
    // "unallocated" has to be tried before "allocated"
    if (/available|unallocated|unused|remaining/i.test(name)) return c.boosts === null ? undefined : Math.max(0, c.boosts - (c.spent ?? 0));
    if (/spent|allocated|used/i.test(name)) return c.spent ?? undefined;
    if (/total|applied|subscri|boost/i.test(name) && !/level|tier|cost|price|required|threshold|slot/i.test(name)) return c.boosts ?? undefined;
    return undefined;
}

const targetOf = (args: any[]) => { const a = args[0]; return typeof a === "string" ? a : a?.guildId ?? a?.guild_id ?? a?.id; };

/** A list of boosts, made as long as the total */
function boostList(list: any[], guildId: string) {
    const total = config().boosts;
    if (total === null) return list;
    return cached(list, `boosts|${guildId}`, () => {
        const me = byStore("UserStore")?.getCurrentUser?.()?.id;
        const size = Math.min(total, 500);
        const more = Array.from({ length: Math.max(0, size - list.length) }, (_, i) =>
            ({ userId: me, guildId, ended: false, ...list[0], id: `9100000000000000${100 + i}` }));
        return [...list.slice(0, size), ...more];
    });
}

function alter(method: string, boosts: boolean) {
    return (result: any, args: any[]) => {
        const guildId = targetOf(args);
        if (!isTarget(guildId)) return result;
        if (typeof result === "number") return numberFor(method, result, boosts) ?? result;
        if (typeof result === "boolean") return boosts && config().unlockPerks && /unlock|powerup|perk/i.test(method) && !/loading|fetch|pending/i.test(method) ? true : result;
        if (!result || typeof result !== "object" || result instanceof Set || result instanceof Map) return result;
        if (Array.isArray(result)) return boosts && /applied|boostsfor|subscriptionsfor|guildboosts/i.test(method) ? boostList(result, guildId) : result;
        return cached(result, `values|${method}|${guildId}`, () => {
            let out = result;
            for (const key of Object.keys(result)) {
                const real = result[key];
                const value = typeof real === "number" ? numberFor(key, real, boosts) : undefined;
                if (value !== undefined && value !== real) (out === result ? out = copy(result) : out)[key] = value;
            }
            return out;
        });
    };
}

/** The vanity link screen keeps its own copy of the code */
function vanity(result: any) {
    const c = config();
    if (!c.enabled || !c.vanity || !result || typeof result !== "object") return result;
    return cached(result, "vanity", () => {
        const out = copy(result);
        for (const key of ["code", "vanityURLCode", "originalCode", "originalVanityURLCode"]) if (typeof out[key] === "string" || out[key] === null) out[key] = c.vanity;
        return out;
    });
}

function scan() {
    for (const store of allStores()) {
        const name = nameOf(store);
        const boosts = BOOSTS.test(name);
        const isVanity = /vanity/i.test(name);
        if (!boosts && !isVanity && !COUNTS.test(name)) continue;
        const methods = methodsOf(store);
        listed[name] = methods.join(", ");
        for (const method of methods) {
            if (isPatched(store, method)) continue;
            if (isVanity) { if (method === "getProps") change(`${name}.${method}`, store, method, vanity); }
            else change(`${name}.${method}`, store, method, alter(method, boosts));
        }
    }
}

export function startScanning() {
    if (!scans.includes(scan)) scans.push(scan);
    scan();
}
export { scan };
