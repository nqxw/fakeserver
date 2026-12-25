// Every patch is installed once and looks at the settings when it runs, so a change applies without reloading
import { config, inviteCode, isTarget, PERKS, person, version } from "./config";
import { badgesOf, type Person } from "./data";

const bunny = (window as any).bunny;
const found = new Map<string, any>();
export const byStore = (name: string) => {
    if (!found.get(name)) try { found.set(name, bunny.metro.findByStoreName(name)); } catch { }
    return found.get(name);
};
export const byProps = (...names: string[]) => { try { return bunny.metro.findByProps(...names); } catch { return undefined; } };
const byName = (name: string) => { try { return bunny.metro.findByName(name, false); } catch { return undefined; } };

/** What was found and used, for the report in the settings */
export const report: Record<string, boolean> = {};
export const seen: Record<string, string> = {};
export const errors: string[] = [];
export function fail(where: string, e: any) {
    const line = `${where}: ${e?.message ?? e}`;
    if (errors.includes(line)) return;
    errors.push(line);
    errors.splice(0, errors.length - 8);
    vendetta.logger.warn("Fakeserver", line);
}

let unpatches: Array<() => unknown> = [];
let stores: any[] = [];
/** Which functions are already patched, and how often Discord has asked each one */
const patched = new WeakMap<object, Set<string>>();
let patchedOnce: object[] = [];
export const hits: Record<string, number> = {};
const sources = new Map<string, string>();

/** Changes what a function returns; if anything goes wrong, Discord's own answer is used */
export function change(label: string, target: any, fn: string, alter: (result: any, args: any[]) => any) {
    const ok = !!target && typeof target[fn] === "function";
    report[label] = ok;
    if (!ok) return;
    try {
        unpatches.push(vendetta.patcher.instead(fn, target, function (this: any, args: any[], original: any) {
            const result = original.apply(this, args);
            hits[label] = (hits[label] ?? 0) + 1;
            try { return alter(result, args); } catch (e) { fail(label, e); return result; }
        }));
        if (!patched.has(target)) { patched.set(target, new Set()); patchedOnce.push(target); }
        patched.get(target)!.add(fn);
        if (typeof target.emitChange === "function" && !stores.includes(target)) stores.push(target);
    } catch (e) { report[label] = false; fail(label, e); }
}

/**
 * The same answer for the same question until a setting changes. Discord redraws whenever a store hands back a new
 * object, so building a new one on every call would redraw forever.
 */
const memo = new WeakMap<object, Map<string, { at: number; value: any; }>>();
export function cached<T>(base: object, key: string, make: () => T): T {
    let entry = memo.get(base);
    if (!entry) memo.set(base, entry = new Map());
    let hit = entry.get(key);
    if (hit?.at !== version) entry.set(key, hit = { at: version, value: make() });
    return hit.value;
}
const made = new Map<string, any>();
const once = <T>(key: string, make: () => T): T => {
    if (!made.has(key)) made.set(key, make());
    return made.get(key);
};
const none = {};

/** A copy that keeps the class, so the object's own methods still work */
export const copy = (value: any) => Object.assign(Object.create(Object.getPrototypeOf(value)), value);
const isLink = (s: string) => /^https?:\/\//i.test(s);

// ---- the numbers -----------------------------------------------------------------------------------------------------
const added = (onlineOnly: boolean) => {
    const c = config();
    return c.membersEnabled ? c.people.filter(p => !onlineOnly || p.status !== "offline").length : 0;
};
/** The number typed in, or the real one plus the made-up people */
export const members = (real: any) => config().members ?? (typeof real === "number" ? real + added(false) : real);
export const online = (real: any) => config().online ?? (typeof real === "number" ? real + added(true) : real);

// ---- the server ------------------------------------------------------------------------------------------------------
export function fakeGuild(guild: any) {
    if (!guild?.id || !isTarget(guild.id)) return guild;
    const c = config();
    const hasLook = c.name || c.description || c.vanity || c.icon || c.banner || c.splash || c.tag || c.features.length || c.boosts !== null || c.boostLevel !== null;
    if (!hasLook) return guild;
    // Saving in Server Settings sends these back to Discord, so while it's open the real ones are used
    const Settings = byStore("GuildSettingsStore");
    const saving = (Settings?.getGuildId?.() ?? Settings?.getProps?.()?.guild?.id) === guild.id;
    return cached(guild, saving ? "guild in settings" : "guild", () => {
        const g = copy(guild);
        if (!saving) {
            if (c.name) g.name = c.name;
            if (c.description) g.description = c.description;
            // A link is drawn by the icon patches below; the field only has to be filled in. Without them it's left alone
            const picture = (value: string, patch: string) => !isLink(value) ? value : report[patch] ? "fakeserver" : "";
            if (picture(c.icon, "icon link")) g.icon = picture(c.icon, "icon link");
            if (picture(c.banner, "banner link")) g.banner = picture(c.banner, "banner link");
            if (picture(c.splash, "splash link")) g.splash = picture(c.splash, "splash link");
        }
        if (c.vanity) g.vanityURLCode = c.vanity;
        if (c.tag) g.profile = { ...guild.profile, tag: c.tag, badge: tagBadge(guild.profile?.badge) };
        if (c.unlockPerks) {
            const have = guild.premiumFeatures?.features;
            const all = new Set([...(have ?? []), ...PERKS]);
            g.premiumFeatures = {
                ...guild.premiumFeatures, features: Array.isArray(have) ? [...all] : all,
                additionalEmojiSlots: 200, additionalStickerSlots: 55, additionalSoundSlots: 40,
            };
        }
        if (c.boosts !== null) g.premiumSubscriberCount = c.boosts;
        if (c.boostLevel !== null) g.premiumTier = c.boostLevel;
        // Features are only ever added; taking real ones away hides channels
        if (c.features.length) {
            const features = new Set([...(guild.features ?? []), ...c.features]);
            g.features = Array.isArray(guild.features) ? [...features] : features;
        }
        return g;
    });
}

/** The tag's badge: yours when it can be drawn, else the server's own */
function tagBadge(real?: string) {
    const mine = config().tagBadge;
    if (!mine) return real ?? "";
    return !isLink(mine) ? mine : report["tag badge link"] ? "fakeserver" : real ?? "";
}

function patchTag() {
    const picture = (asSource: boolean) => (result: any, args: any[]) => {
        const uri = config().tagBadge;
        const guildId = args[0]?.guildId ?? args[0]?.id ?? args[0];
        const mine = isLink(uri) && (isTarget(guildId) || args.includes("fakeserver") || args[0]?.badge === "fakeserver");
        return mine ? asSource ? { uri } : uri : result;
    };
    for (const name of ["getGuildTagBadgeURL", "getGuildTagBadgeSource", "getClanBadgeURL", "getClanBadgeSource", "getGuildBadgeURL", "getGuildBadgeSource"]) {
        const module = byProps(name);
        if (!module) continue;
        change(name, module, name, picture(name.endsWith("Source")));
        report["tag badge link"] = true;
    }
    report["tag badge link"] ??= false;

    const Users = byStore("UserStore");
    const identity = () => {
        const c = config();
        if (!c.enabled || !c.wearTag || !c.tag || !c.guildId) return undefined;
        const guild = byStore("GuildStore")?.getGuild?.(c.guildId);
        return { identityGuildId: c.guildId, identityEnabled: true, tag: c.tag, badge: guild?.profile?.badge ?? tagBadge() };
    };
    const wear = (user: any) => {
        const mine = user && identity();
        return !mine ? user : cached(user, "tag", () => Object.assign(copy(user), { primaryGuild: mine }));
    };
    change("own tag", Users, "getCurrentUser", wear);
    change("own tag by ID", Users, "getUser", user => user && user.id === Users.getCurrentUser?.()?.id ? wear(user) : user);
}

function patchGuild() {
    const GuildStore = byStore("GuildStore");
    change("GuildStore.getGuild", GuildStore, "getGuild", fakeGuild);
    change("GuildStore.getGuilds", GuildStore, "getGuilds", all => !all || !config().enabled ? all : cached(all, "guilds", () => {
        let out = all;
        for (const id of config().applyAll ? Object.keys(all) : [config().guildId]) {
            const fake = all[id] && fakeGuild(all[id]);
            if (fake && fake !== all[id]) (out === all ? out = { ...all } : out)[id] = fake;
        }
        return out;
    }));

    const Counts = byStore("GuildMemberCountStore");
    change("member count", Counts, "getMemberCount", (n, [id]) => isTarget(id) ? members(n) : n);
    change("all member counts", Counts, "getMemberCounts", all => !all || !config().enabled ? all : cached(all, "counts", () => {
        const out = { ...all };
        for (const id in out) if (isTarget(id)) out[id] = members(out[id]);
        return out;
    }));
    const Online = typeof Counts?.getOnlineCount === "function" ? Counts : byStore("GuildOnlineCountStore") ?? byProps("getOnlineCount");
    change("online count", Online, "getOnlineCount", (n, [id]) => isTarget(id) ? online(n) : n);

    // The server's profile sheet keeps its own copy of the numbers
    change("server profile", byStore("GuildProfileStore"), "getProfile", (profile, [id]) => !profile || !isTarget(id) ? profile : cached(profile, "profile", () => {
        const c = config(), out = copy(profile);
        if (c.name) out.name = c.name;
        if (c.description) out.description = c.description;
        if (c.members !== null) out.memberCount = c.members;
        if (c.tag) { out.tag = c.tag; out.features = c.features; }
        if (c.online !== null) out.onlineCount = c.online;
        if (c.boosts !== null) out.premiumSubscriptionCount = c.boosts;
        return out;
    }));

    const Icons = byProps("getGuildIconURL", "getGuildBannerURL") ?? byProps("getGuildIconURL");
    const picture = (which: "icon" | "banner" | "splash", asSource = false) => (result: any, [first]: any[]) => {
        const uri = config()[which];
        return isTarget(first?.id) && isLink(uri) ? asSource ? { uri } : uri : result;
    };
    change("icon link", Icons, "getGuildIconURL", picture("icon"));
    if (typeof Icons?.getGuildIconSource === "function") change("icon source", Icons, "getGuildIconSource", picture("icon", true));
    change("banner link", Icons, "getGuildBannerURL", picture("banner"));
    if (typeof Icons?.getGuildSplashURL === "function") change("splash link", Icons, "getGuildSplashURL", picture("splash"));
    change("avatar link", Icons, "getUserAvatarURL", (url, [user]) => person(user?.id)?.avatar ?? url);
    if (typeof Icons?.getUserAvatarSource === "function") change("avatar source", Icons, "getUserAvatarSource", (source, [user]) => {
        const uri = person(user?.id)?.avatar;
        return uri ? { uri } : source;
    });
    if (typeof Icons?.getUserBannerURL === "function") change("user banner", Icons, "getUserBannerURL", (url, [user]) => person(user?.id)?.banner ?? url);
}

// ---- made-up people --------------------------------------------------------------------------------------------------
/** A real user record for a made-up person, so everything Discord calls on a user is there */
function userOf(p: Person) {
    return once(`user|${version}|${p.id}`, () => {
        const c = config();
        const tag = c.wearTag && c.tag && c.guildId ? { identityGuildId: c.guildId, identityEnabled: true, tag: c.tag, badge: tagBadge() } : null;
        const raw = {
            id: p.id, username: p.username, global_name: p.globalName, globalName: p.globalName, discriminator: "0", avatar: null,
            bot: p.bot, system: false, public_flags: p.flags, publicFlags: p.flags, flags: p.flags,
            premium_type: p.nitroMonths !== null ? 2 : 0, premiumType: p.nitroMonths !== null ? 2 : 0,
        };
        const me = byStore("UserStore")?.getCurrentUser?.();
        let user: any;
        try { user = new (me.constructor)(raw); } catch (e) {
            fail("user record", e);
            user = Object.assign(Object.create(me ? Object.getPrototypeOf(me) : Object.prototype), raw);
        }
        if (tag) user.primaryGuild = tag;
        if (p.avatar) user.getAvatarURL = () => p.avatar;
        if (p.avatar) user.getAvatarSource = () => ({ uri: p.avatar });
        return user;
    });
}
const memberOf = (p: Person, guildId: string) => once(`member|${version}|${guildId}|${p.id}`, () => ({
    userId: p.id, guildId, nick: p.nick, roles: [], joinedAt: new Date().toISOString(), premiumSince: null, isPending: false,
    flags: 0, avatar: null, colorString: null, communicationDisabledUntil: null,
}));
const listed = (guildId: unknown) => isTarget(guildId) && config().membersEnabled && config().people.length > 0;

function patchPeople() {
    const Users = byStore("UserStore");
    change("users", Users, "getUser", (user, [id]) => { const p = person(id); return p ? userOf(p) : user; });

    const Members = byStore("GuildMemberStore");
    change("member", Members, "getMember", (member, [guildId, userId]) => {
        const p = person(userId);
        return !member && p && isTarget(guildId) ? memberOf(p, guildId) : member;
    });
    // These two are lists, so people are added to the end of them
    change("member list data", Members, "getMembers", (list, [guildId]) => !Array.isArray(list) || !listed(guildId) ? list
        : cached(list, `members|${guildId}`, () => [...list, ...config().people.map(p => memberOf(p, guildId))]));
    change("member IDs", Members, "getMemberIds", (ids, [guildId]) => !Array.isArray(ids) || !listed(guildId) ? ids
        : cached(ids, `ids|${guildId}`, () => [...ids, ...config().people.map(p => p.id)]));

    change("status", byStore("PresenceStore"), "getStatus", (status, [id]) => person(id)?.status ?? status);

    // The member list on screen. A real row is copied for each person, so it matches what this Discord version draws
    change("member list", byStore("ChannelMemberStore"), "getProps", (props, [guildId]) => {
        const rows = props?.rows;
        if (!Array.isArray(rows) || !listed(guildId)) return props;
        const template = rows.find((r: any) => r?.type === "MEMBER" && (r.user || r.userId));
        if (!template) {
            seen["member rows"] = rows.slice(0, 3).map((r: any) => `${r?.type}(${Object.keys(r ?? {}).join(",")})`).join(" ") || "none";
            return props;
        }
        seen["member rows"] = `copied (${Object.keys(template).join(",")})`;
        return cached(props, `list|${guildId}`, () => {
            const added = config().people.filter(p => p.status !== "offline").map(p => {
                const row = copy(template);
                const values: Record<string, unknown> = { ...memberOf(p, guildId), user: userOf(p), userId: p.id, key: p.id, name: p.nick ?? p.globalName, status: p.status, isOwner: false, activities: [] };
                for (const key in values) if (key === "key" || key in template) row[key] = values[key];
                return row;
            });
            // The group they're added under counts them too
            let group = -1;
            rows.forEach((r: any, i: number) => { if (r?.type === "GROUP") group = i; });
            const out = [...rows, ...added];
            let groups = props.groups;
            if (group >= 0) {
                out[group] = { ...rows[group], count: (rows[group].count ?? 0) + added.length };
                if (Array.isArray(groups)) groups = groups.map((g: any) => g.id === rows[group].id ? { ...g, count: (g.count ?? 0) + added.length } : g);
            }
            return { ...props, rows: out, groups };
        });
    });

    const fetchers = byProps("fetchProfile");
    report["profile requests"] = typeof fetchers?.fetchProfile === "function";
    if (report["profile requests"]) {
        // Discord has nothing on a made-up ID, so it isn't asked
        unpatches.push(vendetta.patcher.instead("fetchProfile", fetchers, function (this: any, args: any[], original: any) {
            return person(args[0]) ? Promise.resolve() : original.apply(this, args);
        }));
    }
}

// ---- voice -----------------------------------------------------------------------------------------------------------
/** People sit in one voice channel: the one chosen, or the server's first */
function voiceChannel(guildId: string): string | undefined {
    const c = config();
    if (!c.vcEnabled || !c.people.length || !isTarget(guildId)) return undefined;
    const Channels = byStore("ChannelStore");
    if (c.vcChannelId && Channels?.getChannel?.(c.vcChannelId)?.guild_id === guildId) return c.vcChannelId;
    if (c.vcChannelId) return undefined;
    return byStore("GuildChannelStore")?.getChannels?.(guildId)?.VOCAL?.[0]?.channel?.id;
}
const guildOf = (channelId: string) => byStore("ChannelStore")?.getChannel?.(channelId)?.guild_id as string | undefined;
const voiceState = (p: Person, channelId: string) => once(`voice|${version}|${channelId}|${p.id}`, () => ({
    userId: p.id, channelId, sessionId: `fakeserver-${p.id}`, deaf: false, mute: false, selfDeaf: false, selfMute: false, selfVideo: false,
    selfStream: false, suppress: false, requestToSpeakTimestamp: null, isVoiceMuted: () => false, isVoiceDeafened: () => false,
}));
const withStates = (states: any, channelId: string) => ({ ...states, ...Object.fromEntries(config().people.map(p => [p.id, voiceState(p, channelId)])) });
/** An entry of the on-screen voice list */
const voiceEntry = (p: Person, guildId: string, channelId: string, template: any) => ({
    ...template, user: userOf(p), member: memberOf(p, guildId), voiceState: voiceState(p, channelId), nick: p.nick ?? p.globalName,
    comparator: p.globalName.toLowerCase(),
});

function patchVoice() {
    const Voice = byStore("VoiceStateStore");
    change("voice states", Voice, "getVoiceStatesForChannel", (states, [channel]) => {
        const channelId = typeof channel === "string" ? channel : channel?.id;
        const guildId = guildOf(channelId);
        if (!guildId || voiceChannel(guildId) !== channelId || Array.isArray(states)) return states;
        return cached(states ?? none, `vc|${channelId}`, () => withStates(states, channelId));
    });
    // Everyone in the server's voice channels, by user ID
    change("server voice states", Voice, "getVoiceStates", (states, [guildId]) => {
        const channelId = voiceChannel(guildId);
        return channelId ? cached(states ?? none, `vcs|${channelId}`, () => withStates(states, channelId)) : states;
    });
    change("own voice state", Voice, "getVoiceStateForUser", (state, [userId]) => {
        const p = person(userId), guildId = config().guildId;
        const channelId = p && voiceChannel(guildId);
        return p && channelId ? voiceState(p, channelId) : state;
    });

    const Sorted = byStore("SortedVoiceStateStore");
    change("voice list", Sorted, "getVoiceStates", (byChannel, [guildId]) => {
        const channelId = voiceChannel(guildId);
        if (!channelId || !byChannel) return byChannel;
        return cached(byChannel, `sorted|${channelId}`, () => {
            const now = byChannel[channelId] ?? [];
            const template = now[0] ?? Object.values(byChannel).flat()[0];
            return { ...byChannel, [channelId]: [...now, ...config().people.map(p => voiceEntry(p, guildId, channelId, template))] };
        });
    });
    change("voice channel list", Sorted, "getVoiceStatesForChannel", (list, [channel]) => {
        const channelId = typeof channel === "string" ? channel : channel?.id;
        const guildId = guildOf(channelId);
        if (!guildId || voiceChannel(guildId) !== channelId || !Array.isArray(list)) return list;
        return cached(list, `sortedc|${channelId}`, () => [...list, ...config().people.map(p => voiceEntry(p, guildId, channelId, list[0]))]);
    });
}

// ---- profiles and badges ---------------------------------------------------------------------------------------------
function profileOf(p: Person, profile: any) {
    return once(`profile|${version}|${p.id}`, () => ({
        ...profile, userId: p.id, bio: p.bio ?? "", pronouns: p.pronouns ?? "", banner: null, accentColor: p.color,
        themeColors: p.color === null ? undefined : [p.color, p.color2 ?? p.color], premiumType: p.nitroMonths !== null ? 2 : 0,
        badges: [], connectedAccounts: [], profileEffectId: undefined,
    }));
}

function patchProfiles() {
    const Profiles = byStore("UserProfileStore");
    const give = (profile: any, [id]: any[]) => { const p = config().profilesEnabled ? person(id) : undefined; return p ? profileOf(p, profile) : profile; };
    change("profile", Profiles, "getUserProfile", give);
    change("server member profile", Profiles, "getGuildMemberProfile", give);

    const useBadges = byName("useBadges");
    change("badges", useBadges, "default", (result, [first]) => {
        const p = config().profilesEnabled ? person(first?.userId ?? first?.id ?? first) : undefined;
        if (!p || !Array.isArray(result)) return result;
        return [...result, ...badgesOf(p).map(b => {
            sources.set(b.id, b.uri);
            return { id: b.id, description: b.description, icon: "dummy", iconSrc: b.uri };
        })];
    });
    const withSource = (props: any) => {
        const uri = props?.id && sources.get(props.id);
        return uri ? { ...props, source: { uri } } : props;
    };
    const ProfileBadge = byName("ProfileBadge");
    report["badge pictures"] = typeof ProfileBadge?.default === "function";
    if (report["badge pictures"]) {
        unpatches.push(vendetta.patcher.before("default", ProfileBadge, (args: any[]) => void (args[0] = withSource(args[0]))));
    } else {
        const runtime = byProps("jsx", "jsxs");
        const check = (args: any[]) => {
            const type = args[0];
            if ((type?.name ?? type?.type?.name) === "ProfileBadge") args[1] = withSource(args[1]);
        };
        if (runtime) {
            unpatches.push(vendetta.patcher.before("jsx", runtime, check), vendetta.patcher.before("jsxs", runtime, check));
            report["badge pictures"] = true;
        }
    }
    // Discord maps badge ids to its own; these keep theirs
    const ids = byProps("resolveProfileBadgeId");
    for (const key of ["resolveProfileBadgeId", "toProfileBadgeLegacyId"]) {
        if (typeof ids?.[key] === "function") unpatches.push(vendetta.patcher.instead(key, ids, function (this: any, args: any[], original: any) {
            return typeof args[0] === "string" && sources.has(args[0]) ? args[0] : original.apply(this, args);
        }));
    }
}

// ---- your vanity link ------------------------------------------------------------------------------------------------
/** The card for your own made-up vanity link, built from the server you're changing */
function fakeInvite(code: string) {
    const c = config();
    if (!c.enabled || !c.vanityResolve || !c.vanity || !c.guildId || inviteCode(code).toLowerCase() !== c.vanity.toLowerCase()) return undefined;
    const guild = byStore("GuildStore")?.getGuild?.(c.guildId);
    if (!guild) return undefined;
    return once(`invite|${version}|${c.vanity}`, () => ({
        code: c.vanity, type: 0, state: "RESOLVED", guild, inviter: null, expires_at: null,
        channel: { id: byStore("GuildChannelStore")?.getDefaultChannel?.(c.guildId)?.id ?? c.guildId, name: "general", type: 0 },
        approximate_member_count: c.members ?? byStore("GuildMemberCountStore")?.getMemberCount?.(c.guildId) ?? 0,
        approximate_presence_count: c.online ?? 0,
    }));
}

function patchInvites() {
    change("invite", byStore("InviteStore"), "getInvite", (invite, [code]) => fakeInvite(code) ?? invite);
    const resolver = byProps("resolveInvite");
    report["invite lookup"] = typeof resolver?.resolveInvite === "function";
    if (report["invite lookup"]) {
        unpatches.push(vendetta.patcher.instead("resolveInvite", resolver, function (this: any, args: any[], original: any) {
            const invite = fakeInvite(args[0]);
            return invite ? Promise.resolve({ invite, code: invite.code }) : original.apply(this, args);
        }));
    }
}

// ----------------------------------------------------------------------------------------------------------------------
export function patch() {
    for (const [name, run] of Object.entries({ server: patchGuild, tag: patchTag, people: patchPeople, voice: patchVoice, profiles: patchProfiles, invites: patchInvites })) {
        try { run(); } catch (e) { fail(name, e); }
    }
}

/** Looks for parts of Discord that only load once their screen has been opened */
export const scans: Array<() => void> = [];

/** Whether something already changes this function, so the scan leaves it alone */
export const isPatched = (target: object, fn: string) => !!patched.get(target)?.has(fn);

/** Has the screens already open draw again */
export function redraw(scan = true) {
    made.clear();
    if (scan) for (const run of scans) try { run(); } catch (e) { fail("scan", e); }
    for (const store of stores) try { store.emitChange(); } catch (e) { fail("redraw", e); }
}

export function unpatch() {
    for (const u of unpatches.reverse()) try { u(); } catch { }
    unpatches = [];
    redraw(false);
    stores = [];
    for (const target of patchedOnce) patched.delete(target);
    patchedOnce = [];
    found.clear();
    sources.clear();
}
