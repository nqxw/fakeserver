(()=>{function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
var fakeserver = (()=>{
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __export = (target, all)=>{
        for(var name in all)__defProp(target, name, {
            get: all[name],
            enumerable: true
        });
    };
    var __copyProps = (to, from, except, desc)=>{
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop = function(key) {
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: ()=>from[key],
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for (var key of __getOwnPropNames(from))_loop(key);
        }
        return to;
    };
    var __toCommonJS = (mod)=>__copyProps(__defProp({}, "__esModule", {
            value: true
        }), mod);
    // src/index.tsx
    var index_exports = {};
    __export(index_exports, {
        default: ()=>index_default
    });
    // src/data.ts
    var CDN = "https://cdn.discordapp.com/";
    var badge = (hash)=>"".concat(CDN, "badge-icons/").concat(hash, ".png");
    var content = (hash)=>"".concat(CDN, "assets/content/").concat(hash, ".png");
    var BADGES = {
        hypesquad: [
            4,
            "HypeSquad Events",
            badge("bf01d1073931f921909045f3a39fd264")
        ],
        bravery: [
            64,
            "HypeSquad Bravery",
            badge("8a88d63823d8a71cd5e390baa45efa02")
        ],
        brilliance: [
            128,
            "HypeSquad Brilliance",
            badge("011940fd013da3f7fb926e4a1cd2e618")
        ],
        balance: [
            256,
            "HypeSquad Balance",
            badge("3aa41de486fa12454c3761e8e223442e")
        ],
        early: [
            512,
            "Early Supporter",
            badge("7060786766c9c840eb3019e725d2b358")
        ],
        bughunter1: [
            8,
            "Bug Hunter Level 1",
            badge("2717692c7dca7289b35297368a940dd0")
        ],
        bughunter2: [
            16384,
            "Bug Hunter Level 2",
            badge("848f79194d4be5ff5f81505cbd0ce1e6")
        ],
        verifieddev: [
            131072,
            "Early Verified Bot Developer",
            badge("6df5892e0f35b051f8b61eace34f4967")
        ],
        activedev: [
            4194304,
            "Active Developer",
            badge("6bdc42827a38498929a4920da12695d9")
        ]
    };
    var ALLOWED_FLAGS = Object.values(BADGES).reduce((all, param)=>{
        var [flag] = param;
        return all | flag;
    }, 0);
    var EXTRAS = {
        oldname: [
            "Old username",
            badge("6de6d34650760ba5551a79732e98ed60")
        ],
        quest: [
            "Completed a quest",
            badge("7d9ae358c8c5e118768335dbe68b4fb8")
        ],
        meadow: [
            "Last Meadow Online",
            badge("ca105ad9cfc8580c765101d17bbb2323")
        ],
        orbs: [
            "Orbs \u2014 Apprentice",
            badge("83d8a1eb09a8d64e59233eec5d4d5c2d")
        ],
        gift_patron: [
            "Gifting \u2014 Patron",
            content("5a2c578f82445956549c6454a2d65f8ba35b53f59120a4aa55855098ce5a653d")
        ],
        gift_champion: [
            "Gifting \u2014 Champion",
            content("ac865fd339fbaa75d77278cd695936f168cd9b88dbbd72fdaeb76174bc0039d3")
        ],
        gift_luminary: [
            "Gifting \u2014 Luminary",
            content("35885be90179a2b4cc4e29aaf1285fe561c837f037aa805df40e921fd8db4867")
        ],
        gift_icon: [
            "Gifting \u2014 Icon",
            content("70b46c1ea400bc57e2d5ac937c70b7ef25599feb1c62d7817c257f19051f1460")
        ],
        gift_hero: [
            "Gifting \u2014 Hero",
            content("779d517e251fd2f6c4d64b4bf5839ea20cc5e061a2f971c7811ab2486ccf4553")
        ],
        gift_legendary: [
            "Gifting \u2014 Legendary",
            content("eb5ce89c01c7884a614b5be0ebadb0d86215b61b55c04a01d27cffb131b4a070")
        ]
    };
    var NITRO = [
        [
            0,
            "Nitro",
            badge("2ba85e8026a8614b640c2837bcdfe21b")
        ],
        [
            1,
            "Bronze Nitro",
            badge("4f33c4a9c64ce221936bd256c356f91f")
        ],
        [
            3,
            "Silver Nitro",
            badge("4514fab914bdbfb4ad2fa23df76121a6")
        ],
        [
            6,
            "Gold Nitro",
            badge("2895086c18d5531d499862e41d1155a6")
        ],
        [
            12,
            "Platinum Nitro",
            badge("0334688279c8359120922938dcb1d6f8")
        ],
        [
            24,
            "Diamond Nitro",
            badge("0d61871f72bb9a33a7ae568c1fb4f20a")
        ],
        [
            36,
            "Emerald Nitro",
            badge("11e2d339068b55d3a506cff34d3780f3")
        ],
        [
            60,
            "Ruby Nitro",
            badge("cd5e2cfd9d7f27a8cdcd3e8a8d5dc9f4")
        ],
        [
            72,
            "Opal Nitro",
            badge("5b154df19c53dce2af92c9b61e6be5e2")
        ]
    ];
    var BOOST = [
        [
            1,
            "51040c70d4f20a921ad6674ff86fc95c"
        ],
        [
            2,
            "0e4080d1d333bc7ad29ef6528b6f2fb7"
        ],
        [
            3,
            "72bed924410c304dbe3d00a6e593ff59"
        ],
        [
            6,
            "df199d2050d3ed4ebf84d64ae83989f8"
        ],
        [
            9,
            "996b3e870e8a22ce519b3a50e6bdd52f"
        ],
        [
            12,
            "991c9f39ee33d7537d9f408c3e53141e"
        ],
        [
            15,
            "cb3ae83c15e970e8f3d410bc62cb8b99"
        ],
        [
            18,
            "7142225d31238f6387d9f09efaa02759"
        ],
        [
            24,
            "ec92202290b48d0879b7413d2dde3bab"
        ]
    ];
    var TIERED = {
        account_age: [
            content("8da9339b9d405f0194947e607c839b1bd43436211e5bf07fe7f4ce005578e9e4"),
            content("1930d04a8a1d0aba6f97b19b7e7b87158ab154ebffd5468d6ada66671285968b")
        ],
        streaming: [
            content("571a6f607289dfc034d5735ea020bb53f29e9d53dcc54ee852f9f070538ff73a"),
            content("dd20ac476f0bb7ea9a553abc699c0d6b9854a3f802187e3bf9bf2e45c37a766a")
        ],
        game_time: [
            content("c2844b37da74241525c1001c2ae5dd2719beb0095af8f88dcb35a37ceb0e1892"),
            content("8a62ba720addf7584d3e7f82170104e6a2b35aea4aba5ffc7260cfd706f40c37")
        ],
        game_variety: [
            content("cbd75cae9bca1c49b35eb0d9c189af4c8604b4f69a1de17ae550db9f03cbd371"),
            content("4731855cd51c1d45fd14dc088b80815ea0562a353b48db369092019fbcb44ec7")
        ]
    };
    var STATUSES = [
        "online",
        "idle",
        "dnd",
        "offline"
    ];
    var MAX_PEOPLE = 150;
    var personId = (index)=>"900000000000000".concat(1e3 + index);
    var text = (v)=>typeof v === "string" && v.trim() ? v.trim() : null;
    var link = (v)=>{
        var s = text(v);
        return s && /^https?:\/\/\S+$/i.test(s) ? s.replace(/^https?/i, (m)=>m.toLowerCase()) : null;
    };
    var color = (v)=>{
        var _exec;
        if (typeof v === "number" && v >= 0 && v <= 16777215) return Math.floor(v);
        var hex = (_exec = /^#?([0-9a-f]{6})$/i.exec(String(v !== null && v !== void 0 ? v : "").trim())) === null || _exec === void 0 ? void 0 : _exec[1];
        return hex ? parseInt(hex, 16) : null;
    };
    var months = (v)=>{
        if (v === null || v === void 0 || v === "") return null;
        var n = Number(v);
        return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
    };
    var list = (v)=>(Array.isArray(v) ? v : String(v !== null && v !== void 0 ? v : "").split(/[,\s]+/)).map((x)=>String(x).trim().toLowerCase()).filter(Boolean);
    var flagsOf = (names)=>list(names).reduce((f, n)=>{
            var _BADGES_n;
            var _BADGES_n_;
            return f | ((_BADGES_n_ = (_BADGES_n = BADGES[n]) === null || _BADGES_n === void 0 ? void 0 : _BADGES_n[0]) !== null && _BADGES_n_ !== void 0 ? _BADGES_n_ : 0);
        }, 0);
    function makePerson(item, index) {
        var _NITRO_Number;
        var raw = typeof item === "string" ? {
            username: item
        } : item;
        var _text;
        var username = (_text = text(raw === null || raw === void 0 ? void 0 : raw.username)) !== null && _text !== void 0 ? _text : text(raw === null || raw === void 0 ? void 0 : raw.name);
        if (!username) return null;
        var badgeNames = list(raw.badges);
        var _text1, _ref, _text2, _raw_accentColor, _NITRO_Number_, _months, _raw_customBadgeIds;
        return {
            // An "id" in the list is ignored on purpose: it would put made-up details on a real account
            id: personId(index),
            username: username.slice(0, 32),
            globalName: ((_ref = (_text1 = text(raw.globalName)) !== null && _text1 !== void 0 ? _text1 : text(raw.displayName)) !== null && _ref !== void 0 ? _ref : username).slice(0, 32),
            nick: text(raw.nick),
            avatar: link(raw.avatar),
            banner: link(raw.banner),
            bio: (_text2 = text(raw.bio)) !== null && _text2 !== void 0 ? _text2 : text(raw.about),
            pronouns: text(raw.pronouns),
            status: STATUSES.includes(raw.status) ? raw.status : "online",
            color: color((_raw_accentColor = raw.accentColor) !== null && _raw_accentColor !== void 0 ? _raw_accentColor : raw.accent),
            color2: color(raw.accentColor2),
            flags: ((Number(raw.badgeFlags) || 0) | flagsOf(badgeNames)) & ALLOWED_FLAGS,
            nitroMonths: (_months = months(raw.nitroMonths)) !== null && _months !== void 0 ? _months : raw.nitroLevel != null ? (_NITRO_Number_ = (_NITRO_Number = NITRO[Number(raw.nitroLevel)]) === null || _NITRO_Number === void 0 ? void 0 : _NITRO_Number[0]) !== null && _NITRO_Number_ !== void 0 ? _NITRO_Number_ : null : raw.nitro ? 0 : null,
            boostMonths: months(raw.boostMonths),
            extras: list((_raw_customBadgeIds = raw.customBadgeIds) !== null && _raw_customBadgeIds !== void 0 ? _raw_customBadgeIds : raw.specialBadges).concat(badgeNames).filter((k)=>EXTRAS[k]),
            badgeImage: link(raw.badgeImage),
            badgeLabel: text(raw.badgeLabel),
            oldName: text(raw.oldName),
            tiered: raw.tieredBadges && typeof raw.tieredBadges === "object" ? raw.tieredBadges : {},
            bot: !!(raw.bot || raw.appTag)
        };
    }
    function readList(raw) {
        var s = raw.trim();
        if (!s) return {
            items: []
        };
        if (s[0] === "[" || s[0] === "{") {
            try {
                var json = JSON.parse(s);
                return {
                    items: Array.isArray(json) ? json : [
                        json
                    ]
                };
            } catch (e) {
                var _e_message;
                return {
                    items: [],
                    error: "The list isn't valid JSON: ".concat((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e)
                };
            }
        }
        return {
            items: s.split(/\n+/).map((line)=>line.trim()).filter(Boolean).flatMap((line)=>{
                if (!line.includes("|")) return line.split(",").map((n)=>n.trim()).filter(Boolean);
                var [username, avatar, bio, badges] = line.split("|");
                return [
                    {
                        username: username.trim(),
                        avatar,
                        bio,
                        badges
                    }
                ];
            })
        };
    }
    function badgesOf(p) {
        var out = [];
        var add = (key, description, uri)=>out.push({
                id: "fakeserver-".concat(key, "-").concat(p.id),
                description,
                uri
            });
        if (p.nitroMonths !== null) {
            var _reverse_find;
            var [, label, uri] = (_reverse_find = [
                ...NITRO
            ].reverse().find((param)=>{
                var [m] = param;
                return p.nitroMonths >= m;
            })) !== null && _reverse_find !== void 0 ? _reverse_find : NITRO[0];
            add("nitro", label, uri);
        }
        for (var [key, [flag, label1, uri1]] of Object.entries(BADGES))if (p.flags & flag) add(key, label1, uri1);
        if (p.boostMonths !== null && p.boostMonths >= 1) {
            var [m, hash] = [
                ...BOOST
            ].reverse().find((param)=>{
                var [m2] = param;
                return p.boostMonths >= m2;
            });
            add("boost", "Server Boost: ".concat(m, " month").concat(m > 1 ? "s" : ""), badge(hash));
        }
        var gift = false;
        for (var key1 of new Set(p.extras)){
            if (key1.startsWith("gift_")) {
                if (gift) continue;
                gift = true;
            }
            var [label2, uri2] = EXTRAS[key1];
            add(key1, key1 === "oldname" && p.oldName ? "Originally known as ".concat(p.oldName) : label2, uri2);
        }
        for (var [key2, tier] of Object.entries(p.tiered))if (TIERED[key2]) add(key2, "".concat(key2.replace(/_/g, " "), " \xb7 tier ").concat(Number(tier) || 0), TIERED[key2][Number(tier) >= 1 ? 1 : 0]);
        var _p_badgeLabel;
        if (p.badgeImage) add("custom", (_p_badgeLabel = p.badgeLabel) !== null && _p_badgeLabel !== void 0 ? _p_badgeLabel : "Custom", p.badgeImage);
        return out;
    }
    // src/config.ts
    var store = vendetta.plugin.storage;
    var TEXTS = [
        "guildId",
        "members",
        "online",
        "boosts",
        "boostLevel",
        "vanity",
        "name",
        "description",
        "guildIcon",
        "guildBanner",
        "guildSplash",
        "vcChannelId",
        "vcCount",
        "vcProfiles",
        "injectMax",
        "boostsSpent",
        "serverTag",
        "serverTagBadge"
    ];
    var SWITCHES = {
        enabled: true,
        applyAll: false,
        vanityResolve: true,
        membersEnabled: false,
        vcEnabled: false,
        profilesEnabled: false,
        featureCommunity: false,
        featureDiscoverable: false,
        featureVanity: false,
        featureBanner: false,
        featureAnimatedBanner: false,
        featureAnimatedIcon: false,
        unlockPerks: false,
        wearTag: false
    };
    function setDefaults() {
        for (var key of TEXTS)if (typeof store[key] !== "string") store[key] = store[key] == null ? "" : String(store[key]);
        for(var key1 in SWITCHES)if (typeof store[key1] !== "boolean") store[key1] = SWITCHES[key1];
    }
    function count(value) {
        var m = /^(\d+(?:\.\d+)?)([km])?$/i.exec(String(value !== null && value !== void 0 ? value : "").replace(/[,\s_]/g, ""));
        if (!m) return null;
        var n = Math.floor(Number(m[1]) * (m[2] ? m[2].toLowerCase() === "k" ? 1e3 : 1e6 : 1));
        return Number.isSafeInteger(n) ? n : null;
    }
    var PERKS = [
        "ANIMATED_ICON",
        "ANIMATED_BANNER",
        "BANNER",
        "INVITE_SPLASH",
        "VANITY_URL",
        "MORE_EMOJI",
        "MORE_STICKERS",
        "MORE_SOUNDBOARD",
        "STAGE_CHANNEL_VIEWERS_50",
        "STAGE_CHANNEL_VIEWERS_150",
        "STAGE_CHANNEL_VIEWERS_300",
        "ENHANCED_ROLE_COLORS",
        "ROLE_ICONS",
        "GUILD_TAGS"
    ];
    var inviteCode = (input)=>{
        var _String_trim_replace_replace_split_pop;
        return (_String_trim_replace_replace_split_pop = String(input !== null && input !== void 0 ? input : "").trim().replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop()) !== null && _String_trim_replace_replace_split_pop !== void 0 ? _String_trim_replace_replace_split_pop : "";
    };
    function read() {
        var s = (k)=>{
            var _store_k;
            return String((_store_k = store[k]) !== null && _store_k !== void 0 ? _store_k : "").trim();
        };
        var on = (k)=>typeof store[k] === "boolean" ? store[k] : SWITCHES[k];
        var { items: items2, error } = readList(s("vcProfiles"));
        var limit = Math.min(MAX_PEOPLE, count(s("injectMax")) || 50);
        var people = items2.map(makePerson).filter(Boolean);
        var _count;
        if (!people.length && !error) people = Array.from({
            length: Math.min(limit, (_count = count(s("vcCount"))) !== null && _count !== void 0 ? _count : 0)
        }, (_, i)=>makePerson("Member".concat(i + 1), i));
        people = people.slice(0, limit);
        var boostLevel = count(s("boostLevel"));
        var level = boostLevel === null ? null : Math.min(3, boostLevel);
        var vanity2 = inviteCode(s("vanity"));
        var tag = Array.from(s("serverTag")).slice(0, 4).join("").toUpperCase();
        var unlockPerks = on("unlockPerks");
        var features = [];
        var feature = (name, wanted)=>{
            if (wanted) features.push(name);
        };
        feature("COMMUNITY", on("featureCommunity"));
        feature("DISCOVERABLE", on("featureDiscoverable"));
        feature("VANITY_URL", on("featureVanity") || !!vanity2);
        feature("BANNER", on("featureBanner") || !!s("guildBanner"));
        feature("ANIMATED_ICON", on("featureAnimatedIcon") || /\.gif(\?|$)/i.test(s("guildIcon")));
        feature("ANIMATED_BANNER", on("featureAnimatedBanner") || /\.gif(\?|$)/i.test(s("guildBanner")));
        feature("GUILD_TAGS", !!tag);
        if (unlockPerks) {
            for (var name of PERKS)if (!features.includes(name)) features.push(name);
        }
        return {
            unlockPerks,
            wearTag: on("wearTag"),
            tag,
            tagBadge: s("serverTagBadge"),
            spent: count(s("boostsSpent")),
            enabled: on("enabled"),
            applyAll: on("applyAll"),
            vanityResolve: on("vanityResolve"),
            membersEnabled: on("membersEnabled"),
            vcEnabled: on("vcEnabled"),
            profilesEnabled: on("profilesEnabled"),
            guildId: s("guildId").replace(/\D/g, ""),
            vcChannelId: s("vcChannelId").replace(/\D/g, ""),
            members: count(s("members")),
            online: count(s("online")),
            boosts: count(s("boosts")),
            boostLevel: level !== null && level !== void 0 ? level : unlockPerks ? 3 : null,
            name: s("name").slice(0, 100),
            description: s("description").slice(0, 300),
            vanity: vanity2,
            icon: s("guildIcon"),
            banner: s("guildBanner"),
            splash: s("guildSplash"),
            features,
            people,
            byId: new Map(people.map((p)=>[
                    p.id,
                    p
                ])),
            error
        };
    }
    var cached;
    var version = 0;
    var config = ()=>cached !== null && cached !== void 0 ? cached : cached = read();
    function invalidate() {
        cached = void 0;
        version++;
    }
    function isTarget(guildId) {
        var c = config();
        return c.enabled && !!guildId && (c.applyAll || !!c.guildId && String(guildId) === c.guildId);
    }
    function person(id) {
        var c = config();
        return c.enabled && (c.membersEnabled || c.vcEnabled || c.profilesEnabled) && typeof id === "string" ? c.byId.get(id) : void 0;
    }
    // src/patches.ts
    var bunny = window.bunny;
    var found = /* @__PURE__ */ new Map();
    var byStore = (name)=>{
        if (!found.get(name)) try {
            found.set(name, bunny.metro.findByStoreName(name));
        } catch (e) {}
        return found.get(name);
    };
    var byProps = function() {
        for(var _len = arguments.length, names = new Array(_len), _key = 0; _key < _len; _key++){
            names[_key] = arguments[_key];
        }
        try {
            return bunny.metro.findByProps(...names);
        } catch (e) {
            return void 0;
        }
    };
    var byName = (name)=>{
        try {
            return bunny.metro.findByName(name, false);
        } catch (e) {
            return void 0;
        }
    };
    var report = {};
    var seen = {};
    var errors = [];
    function fail(where, e) {
        var _e_message;
        var line = "".concat(where, ": ").concat((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e);
        if (errors.includes(line)) return;
        errors.push(line);
        errors.splice(0, errors.length - 8);
        vendetta.logger.warn("Fakeserver", line);
    }
    var unpatches = [];
    var stores = [];
    var patched = /* @__PURE__ */ new WeakMap();
    var patchedOnce = [];
    var hits = {};
    var sources = /* @__PURE__ */ new Map();
    function change(label, target, fn, alter2) {
        var ok = !!target && typeof target[fn] === "function";
        report[label] = ok;
        if (!ok) return;
        try {
            unpatches.push(vendetta.patcher.instead(fn, target, function(args, original) {
                var result = original.apply(this, args);
                var _hits_label;
                hits[label] = ((_hits_label = hits[label]) !== null && _hits_label !== void 0 ? _hits_label : 0) + 1;
                try {
                    return alter2(result, args);
                } catch (e) {
                    fail(label, e);
                    return result;
                }
            }));
            if (!patched.has(target)) {
                patched.set(target, /* @__PURE__ */ new Set());
                patchedOnce.push(target);
            }
            patched.get(target).add(fn);
            if (typeof target.emitChange === "function" && !stores.includes(target)) stores.push(target);
        } catch (e) {
            report[label] = false;
            fail(label, e);
        }
    }
    var memo = /* @__PURE__ */ new WeakMap();
    function cached2(base, key, make) {
        var entry = memo.get(base);
        if (!entry) memo.set(base, entry = /* @__PURE__ */ new Map());
        var hit = entry.get(key);
        if ((hit === null || hit === void 0 ? void 0 : hit.at) !== version) entry.set(key, hit = {
            at: version,
            value: make()
        });
        return hit.value;
    }
    var made = /* @__PURE__ */ new Map();
    var once = (key, make)=>{
        if (!made.has(key)) made.set(key, make());
        return made.get(key);
    };
    var none = {};
    var copy = (value)=>Object.assign(Object.create(Object.getPrototypeOf(value)), value);
    var isLink = (s)=>/^https?:\/\//i.test(s);
    var added = (onlineOnly)=>{
        var c = config();
        return c.membersEnabled ? c.people.filter((p)=>!onlineOnly || p.status !== "offline").length : 0;
    };
    var members = (real)=>{
        var _config_members;
        return (_config_members = config().members) !== null && _config_members !== void 0 ? _config_members : typeof real === "number" ? real + added(false) : real;
    };
    var online = (real)=>{
        var _config_online;
        return (_config_online = config().online) !== null && _config_online !== void 0 ? _config_online : typeof real === "number" ? real + added(true) : real;
    };
    function fakeGuild(guild) {
        var _Settings2_getGuildId, _Settings2_getProps_guild, _Settings2_getProps, _Settings2_getProps1;
        if (!(guild === null || guild === void 0 ? void 0 : guild.id) || !isTarget(guild.id)) return guild;
        var c = config();
        var hasLook = c.name || c.description || c.vanity || c.icon || c.banner || c.splash || c.tag || c.features.length || c.boosts !== null || c.boostLevel !== null;
        if (!hasLook) return guild;
        var Settings2 = byStore("GuildSettingsStore");
        var _Settings2_getGuildId1;
        var saving = ((_Settings2_getGuildId1 = Settings2 === null || Settings2 === void 0 ? void 0 : (_Settings2_getGuildId = Settings2.getGuildId) === null || _Settings2_getGuildId === void 0 ? void 0 : _Settings2_getGuildId.call(Settings2)) !== null && _Settings2_getGuildId1 !== void 0 ? _Settings2_getGuildId1 : Settings2 === null || Settings2 === void 0 ? void 0 : (_Settings2_getProps1 = Settings2.getProps) === null || _Settings2_getProps1 === void 0 ? void 0 : (_Settings2_getProps = _Settings2_getProps1.call(Settings2)) === null || _Settings2_getProps === void 0 ? void 0 : (_Settings2_getProps_guild = _Settings2_getProps.guild) === null || _Settings2_getProps_guild === void 0 ? void 0 : _Settings2_getProps_guild.id) === guild.id;
        return cached2(guild, saving ? "guild in settings" : "guild", ()=>{
            var _guild_profile;
            var g = copy(guild);
            if (!saving) {
                if (c.name) g.name = c.name;
                if (c.description) g.description = c.description;
                var picture = (value, patch2)=>!isLink(value) ? value : report[patch2] ? "fakeserver" : "";
                if (picture(c.icon, "icon link")) g.icon = picture(c.icon, "icon link");
                if (picture(c.banner, "banner link")) g.banner = picture(c.banner, "banner link");
                if (picture(c.splash, "splash link")) g.splash = picture(c.splash, "splash link");
            }
            if (c.vanity) g.vanityURLCode = c.vanity;
            if (c.tag) g.profile = _object_spread_props(_object_spread({}, guild.profile), {
                tag: c.tag,
                badge: tagBadge((_guild_profile = guild.profile) === null || _guild_profile === void 0 ? void 0 : _guild_profile.badge)
            });
            if (c.unlockPerks) {
                var _guild_premiumFeatures;
                var have = (_guild_premiumFeatures = guild.premiumFeatures) === null || _guild_premiumFeatures === void 0 ? void 0 : _guild_premiumFeatures.features;
                var all = /* @__PURE__ */ new Set([
                    ...have !== null && have !== void 0 ? have : [],
                    ...PERKS
                ]);
                g.premiumFeatures = _object_spread_props(_object_spread({}, guild.premiumFeatures), {
                    features: Array.isArray(have) ? [
                        ...all
                    ] : all,
                    additionalEmojiSlots: 200,
                    additionalStickerSlots: 55,
                    additionalSoundSlots: 40
                });
            }
            if (c.boosts !== null) g.premiumSubscriberCount = c.boosts;
            if (c.boostLevel !== null) g.premiumTier = c.boostLevel;
            if (c.features.length) {
                var _guild_features;
                var features = /* @__PURE__ */ new Set([
                    ...(_guild_features = guild.features) !== null && _guild_features !== void 0 ? _guild_features : [],
                    ...c.features
                ]);
                g.features = Array.isArray(guild.features) ? [
                    ...features
                ] : features;
            }
            return g;
        });
    }
    function tagBadge(real) {
        var mine = config().tagBadge;
        if (!mine) return real !== null && real !== void 0 ? real : "";
        return !isLink(mine) ? mine : report["tag badge link"] ? "fakeserver" : real !== null && real !== void 0 ? real : "";
    }
    function patchTag() {
        var picture = (asSource)=>(result, args)=>{
                var _args_, _args_1, _args_2;
                var uri = config().tagBadge;
                var _args__guildId, _ref;
                var guildId = (_ref = (_args__guildId = (_args_ = args[0]) === null || _args_ === void 0 ? void 0 : _args_.guildId) !== null && _args__guildId !== void 0 ? _args__guildId : (_args_1 = args[0]) === null || _args_1 === void 0 ? void 0 : _args_1.id) !== null && _ref !== void 0 ? _ref : args[0];
                var mine = isLink(uri) && (isTarget(guildId) || args.includes("fakeserver") || ((_args_2 = args[0]) === null || _args_2 === void 0 ? void 0 : _args_2.badge) === "fakeserver");
                return mine ? asSource ? {
                    uri
                } : uri : result;
            };
        for (var name of [
            "getGuildTagBadgeURL",
            "getGuildTagBadgeSource",
            "getClanBadgeURL",
            "getClanBadgeSource",
            "getGuildBadgeURL",
            "getGuildBadgeSource"
        ]){
            var module = byProps(name);
            if (!module) continue;
            change(name, module, name, picture(name.endsWith("Source")));
            report["tag badge link"] = true;
        }
        var _report_tagbadgelink;
        (_report_tagbadgelink = report["tag badge link"]) !== null && _report_tagbadgelink !== void 0 ? _report_tagbadgelink : report["tag badge link"] = false;
        var Users = byStore("UserStore");
        var identity = ()=>{
            var _byStore_getGuild, _byStore, _guild_profile;
            var c = config();
            if (!c.enabled || !c.wearTag || !c.tag || !c.guildId) return void 0;
            var guild = (_byStore = byStore("GuildStore")) === null || _byStore === void 0 ? void 0 : (_byStore_getGuild = _byStore.getGuild) === null || _byStore_getGuild === void 0 ? void 0 : _byStore_getGuild.call(_byStore, c.guildId);
            var _guild_profile_badge;
            return {
                identityGuildId: c.guildId,
                identityEnabled: true,
                tag: c.tag,
                badge: (_guild_profile_badge = guild === null || guild === void 0 ? void 0 : (_guild_profile = guild.profile) === null || _guild_profile === void 0 ? void 0 : _guild_profile.badge) !== null && _guild_profile_badge !== void 0 ? _guild_profile_badge : tagBadge()
            };
        };
        var wear = (user)=>{
            var mine = user && identity();
            return !mine ? user : cached2(user, "tag", ()=>Object.assign(copy(user), {
                    primaryGuild: mine
                }));
        };
        change("own tag", Users, "getCurrentUser", wear);
        change("own tag by ID", Users, "getUser", (user)=>{
            var _Users_getCurrentUser, _Users_getCurrentUser1;
            return user && user.id === ((_Users_getCurrentUser1 = Users.getCurrentUser) === null || _Users_getCurrentUser1 === void 0 ? void 0 : (_Users_getCurrentUser = _Users_getCurrentUser1.call(Users)) === null || _Users_getCurrentUser === void 0 ? void 0 : _Users_getCurrentUser.id) ? wear(user) : user;
        });
    }
    function patchGuild() {
        var GuildStore = byStore("GuildStore");
        change("GuildStore.getGuild", GuildStore, "getGuild", fakeGuild);
        change("GuildStore.getGuilds", GuildStore, "getGuilds", (all)=>!all || !config().enabled ? all : cached2(all, "guilds", ()=>{
                var out = all;
                for (var id of config().applyAll ? Object.keys(all) : [
                    config().guildId
                ]){
                    var fake = all[id] && fakeGuild(all[id]);
                    if (fake && fake !== all[id]) (out === all ? out = _object_spread({}, all) : out)[id] = fake;
                }
                return out;
            }));
        var Counts = byStore("GuildMemberCountStore");
        change("member count", Counts, "getMemberCount", (n, param)=>{
            var [id] = param;
            return isTarget(id) ? members(n) : n;
        });
        change("all member counts", Counts, "getMemberCounts", (all)=>!all || !config().enabled ? all : cached2(all, "counts", ()=>{
                var out = _object_spread({}, all);
                for(var id in out)if (isTarget(id)) out[id] = members(out[id]);
                return out;
            }));
        var _byStore;
        var Online = typeof (Counts === null || Counts === void 0 ? void 0 : Counts.getOnlineCount) === "function" ? Counts : (_byStore = byStore("GuildOnlineCountStore")) !== null && _byStore !== void 0 ? _byStore : byProps("getOnlineCount");
        change("online count", Online, "getOnlineCount", (n, param)=>{
            var [id] = param;
            return isTarget(id) ? online(n) : n;
        });
        change("server profile", byStore("GuildProfileStore"), "getProfile", (profile, param)=>{
            var [id] = param;
            return !profile || !isTarget(id) ? profile : cached2(profile, "profile", ()=>{
                var c = config(), out = copy(profile);
                if (c.name) out.name = c.name;
                if (c.description) out.description = c.description;
                if (c.members !== null) out.memberCount = c.members;
                if (c.tag) {
                    out.tag = c.tag;
                    out.features = c.features;
                }
                if (c.online !== null) out.onlineCount = c.online;
                if (c.boosts !== null) out.premiumSubscriptionCount = c.boosts;
                return out;
            });
        });
        var _byProps;
        var Icons = (_byProps = byProps("getGuildIconURL", "getGuildBannerURL")) !== null && _byProps !== void 0 ? _byProps : byProps("getGuildIconURL");
        var picture = function(which) {
            var asSource = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
            return (result, param)=>{
                var [first] = param;
                var uri = config()[which];
                return isTarget(first === null || first === void 0 ? void 0 : first.id) && isLink(uri) ? asSource ? {
                    uri
                } : uri : result;
            };
        };
        change("icon link", Icons, "getGuildIconURL", picture("icon"));
        if (typeof (Icons === null || Icons === void 0 ? void 0 : Icons.getGuildIconSource) === "function") change("icon source", Icons, "getGuildIconSource", picture("icon", true));
        change("banner link", Icons, "getGuildBannerURL", picture("banner"));
        if (typeof (Icons === null || Icons === void 0 ? void 0 : Icons.getGuildSplashURL) === "function") change("splash link", Icons, "getGuildSplashURL", picture("splash"));
        change("avatar link", Icons, "getUserAvatarURL", (url, param)=>{
            var [user] = param;
            var _person;
            var _person_avatar;
            return (_person_avatar = (_person = person(user === null || user === void 0 ? void 0 : user.id)) === null || _person === void 0 ? void 0 : _person.avatar) !== null && _person_avatar !== void 0 ? _person_avatar : url;
        });
        if (typeof (Icons === null || Icons === void 0 ? void 0 : Icons.getUserAvatarSource) === "function") change("avatar source", Icons, "getUserAvatarSource", (source, param)=>{
            var [user] = param;
            var _person;
            var uri = (_person = person(user === null || user === void 0 ? void 0 : user.id)) === null || _person === void 0 ? void 0 : _person.avatar;
            return uri ? {
                uri
            } : source;
        });
        if (typeof (Icons === null || Icons === void 0 ? void 0 : Icons.getUserBannerURL) === "function") change("user banner", Icons, "getUserBannerURL", (url, param)=>{
            var [user] = param;
            var _person;
            var _person_banner;
            return (_person_banner = (_person = person(user === null || user === void 0 ? void 0 : user.id)) === null || _person === void 0 ? void 0 : _person.banner) !== null && _person_banner !== void 0 ? _person_banner : url;
        });
    }
    function userOf(p) {
        return once("user|".concat(version, "|").concat(p.id), ()=>{
            var _byStore_getCurrentUser, _byStore;
            var c = config();
            var tag = c.wearTag && c.tag && c.guildId ? {
                identityGuildId: c.guildId,
                identityEnabled: true,
                tag: c.tag,
                badge: tagBadge()
            } : null;
            var raw = {
                id: p.id,
                username: p.username,
                global_name: p.globalName,
                globalName: p.globalName,
                discriminator: "0",
                avatar: null,
                bot: p.bot,
                system: false,
                public_flags: p.flags,
                publicFlags: p.flags,
                flags: p.flags,
                premium_type: p.nitroMonths !== null ? 2 : 0,
                premiumType: p.nitroMonths !== null ? 2 : 0
            };
            var me = (_byStore = byStore("UserStore")) === null || _byStore === void 0 ? void 0 : (_byStore_getCurrentUser = _byStore.getCurrentUser) === null || _byStore_getCurrentUser === void 0 ? void 0 : _byStore_getCurrentUser.call(_byStore);
            var user;
            try {
                user = new me.constructor(raw);
            } catch (e) {
                fail("user record", e);
                user = Object.assign(Object.create(me ? Object.getPrototypeOf(me) : Object.prototype), raw);
            }
            if (tag) user.primaryGuild = tag;
            if (p.avatar) user.getAvatarURL = ()=>p.avatar;
            if (p.avatar) user.getAvatarSource = ()=>({
                    uri: p.avatar
                });
            return user;
        });
    }
    var memberOf = (p, guildId)=>once("member|".concat(version, "|").concat(guildId, "|").concat(p.id), ()=>({
                userId: p.id,
                guildId,
                nick: p.nick,
                roles: [],
                joinedAt: /* @__PURE__ */ new Date().toISOString(),
                premiumSince: null,
                isPending: false,
                flags: 0,
                avatar: null,
                colorString: null,
                communicationDisabledUntil: null
            }));
    var listed = (guildId)=>isTarget(guildId) && config().membersEnabled && config().people.length > 0;
    function patchPeople() {
        var Users = byStore("UserStore");
        change("users", Users, "getUser", (user, param)=>{
            var [id] = param;
            var p = person(id);
            return p ? userOf(p) : user;
        });
        var Members = byStore("GuildMemberStore");
        change("member", Members, "getMember", (member, param)=>{
            var [guildId, userId] = param;
            var p = person(userId);
            return !member && p && isTarget(guildId) ? memberOf(p, guildId) : member;
        });
        change("member list data", Members, "getMembers", (list2, param)=>{
            var [guildId] = param;
            return !Array.isArray(list2) || !listed(guildId) ? list2 : cached2(list2, "members|".concat(guildId), ()=>[
                    ...list2,
                    ...config().people.map((p)=>memberOf(p, guildId))
                ]);
        });
        change("member IDs", Members, "getMemberIds", (ids, param)=>{
            var [guildId] = param;
            return !Array.isArray(ids) || !listed(guildId) ? ids : cached2(ids, "ids|".concat(guildId), ()=>[
                    ...ids,
                    ...config().people.map((p)=>p.id)
                ]);
        });
        change("status", byStore("PresenceStore"), "getStatus", (status, param)=>{
            var [id] = param;
            var _person;
            var _person_status;
            return (_person_status = (_person = person(id)) === null || _person === void 0 ? void 0 : _person.status) !== null && _person_status !== void 0 ? _person_status : status;
        });
        change("member list", byStore("ChannelMemberStore"), "getProps", (props, param)=>{
            var [guildId] = param;
            var rows = props === null || props === void 0 ? void 0 : props.rows;
            if (!Array.isArray(rows) || !listed(guildId)) return props;
            var template = rows.find((r)=>(r === null || r === void 0 ? void 0 : r.type) === "MEMBER" && (r.user || r.userId));
            if (!template) {
                seen["member rows"] = rows.slice(0, 3).map((r)=>"".concat(r === null || r === void 0 ? void 0 : r.type, "(").concat(Object.keys(r !== null && r !== void 0 ? r : {}).join(","), ")")).join(" ") || "none";
                return props;
            }
            seen["member rows"] = "copied (".concat(Object.keys(template).join(","), ")");
            return cached2(props, "list|".concat(guildId), ()=>{
                var added2 = config().people.filter((p)=>p.status !== "offline").map((p)=>{
                    var row = copy(template);
                    var _p_nick;
                    var values = _object_spread_props(_object_spread({}, memberOf(p, guildId)), {
                        user: userOf(p),
                        userId: p.id,
                        key: p.id,
                        name: (_p_nick = p.nick) !== null && _p_nick !== void 0 ? _p_nick : p.globalName,
                        status: p.status,
                        isOwner: false,
                        activities: []
                    });
                    for(var key in values)if (key === "key" || key in template) row[key] = values[key];
                    return row;
                });
                var group = -1;
                rows.forEach((r, i)=>{
                    if ((r === null || r === void 0 ? void 0 : r.type) === "GROUP") group = i;
                });
                var out = [
                    ...rows,
                    ...added2
                ];
                var groups = props.groups;
                if (group >= 0) {
                    var _rows_group_count;
                    out[group] = _object_spread_props(_object_spread({}, rows[group]), {
                        count: ((_rows_group_count = rows[group].count) !== null && _rows_group_count !== void 0 ? _rows_group_count : 0) + added2.length
                    });
                    if (Array.isArray(groups)) groups = groups.map((g)=>{
                        var _g_count;
                        return g.id === rows[group].id ? _object_spread_props(_object_spread({}, g), {
                            count: ((_g_count = g.count) !== null && _g_count !== void 0 ? _g_count : 0) + added2.length
                        }) : g;
                    });
                }
                return _object_spread_props(_object_spread({}, props), {
                    rows: out,
                    groups
                });
            });
        });
        var fetchers = byProps("fetchProfile");
        report["profile requests"] = typeof (fetchers === null || fetchers === void 0 ? void 0 : fetchers.fetchProfile) === "function";
        if (report["profile requests"]) {
            unpatches.push(vendetta.patcher.instead("fetchProfile", fetchers, function(args, original) {
                return person(args[0]) ? Promise.resolve() : original.apply(this, args);
            }));
        }
    }
    function voiceChannel(guildId) {
        var _Channels_getChannel, _Channels_getChannel1, _byStore_getChannels_VOCAL__channel, _byStore_getChannels_VOCAL_, _byStore_getChannels_VOCAL, _byStore_getChannels, _byStore_getChannels1, _byStore;
        var c = config();
        if (!c.vcEnabled || !c.people.length || !isTarget(guildId)) return void 0;
        var Channels = byStore("ChannelStore");
        if (c.vcChannelId && (Channels === null || Channels === void 0 ? void 0 : (_Channels_getChannel1 = Channels.getChannel) === null || _Channels_getChannel1 === void 0 ? void 0 : (_Channels_getChannel = _Channels_getChannel1.call(Channels, c.vcChannelId)) === null || _Channels_getChannel === void 0 ? void 0 : _Channels_getChannel.guild_id) === guildId) return c.vcChannelId;
        if (c.vcChannelId) return void 0;
        return (_byStore = byStore("GuildChannelStore")) === null || _byStore === void 0 ? void 0 : (_byStore_getChannels1 = _byStore.getChannels) === null || _byStore_getChannels1 === void 0 ? void 0 : (_byStore_getChannels = _byStore_getChannels1.call(_byStore, guildId)) === null || _byStore_getChannels === void 0 ? void 0 : (_byStore_getChannels_VOCAL = _byStore_getChannels.VOCAL) === null || _byStore_getChannels_VOCAL === void 0 ? void 0 : (_byStore_getChannels_VOCAL_ = _byStore_getChannels_VOCAL[0]) === null || _byStore_getChannels_VOCAL_ === void 0 ? void 0 : (_byStore_getChannels_VOCAL__channel = _byStore_getChannels_VOCAL_.channel) === null || _byStore_getChannels_VOCAL__channel === void 0 ? void 0 : _byStore_getChannels_VOCAL__channel.id;
    }
    var guildOf = (channelId)=>{
        var _byStore_getChannel, _byStore_getChannel1, _byStore;
        return (_byStore = byStore("ChannelStore")) === null || _byStore === void 0 ? void 0 : (_byStore_getChannel1 = _byStore.getChannel) === null || _byStore_getChannel1 === void 0 ? void 0 : (_byStore_getChannel = _byStore_getChannel1.call(_byStore, channelId)) === null || _byStore_getChannel === void 0 ? void 0 : _byStore_getChannel.guild_id;
    };
    var voiceState = (p, channelId)=>once("voice|".concat(version, "|").concat(channelId, "|").concat(p.id), ()=>({
                userId: p.id,
                channelId,
                sessionId: "fakeserver-".concat(p.id),
                deaf: false,
                mute: false,
                selfDeaf: false,
                selfMute: false,
                selfVideo: false,
                selfStream: false,
                suppress: false,
                requestToSpeakTimestamp: null,
                isVoiceMuted: ()=>false,
                isVoiceDeafened: ()=>false
            }));
    var withStates = (states, channelId)=>_object_spread({}, states, Object.fromEntries(config().people.map((p)=>[
                p.id,
                voiceState(p, channelId)
            ])));
    var voiceEntry = (p, guildId, channelId, template)=>{
        var _p_nick;
        return _object_spread_props(_object_spread({}, template), {
            user: userOf(p),
            member: memberOf(p, guildId),
            voiceState: voiceState(p, channelId),
            nick: (_p_nick = p.nick) !== null && _p_nick !== void 0 ? _p_nick : p.globalName,
            comparator: p.globalName.toLowerCase()
        });
    };
    function patchVoice() {
        var Voice = byStore("VoiceStateStore");
        change("voice states", Voice, "getVoiceStatesForChannel", (states, param)=>{
            var [channel] = param;
            var channelId = typeof channel === "string" ? channel : channel === null || channel === void 0 ? void 0 : channel.id;
            var guildId = guildOf(channelId);
            if (!guildId || voiceChannel(guildId) !== channelId || Array.isArray(states)) return states;
            return cached2(states !== null && states !== void 0 ? states : none, "vc|".concat(channelId), ()=>withStates(states, channelId));
        });
        change("server voice states", Voice, "getVoiceStates", (states, param)=>{
            var [guildId] = param;
            var channelId = voiceChannel(guildId);
            return channelId ? cached2(states !== null && states !== void 0 ? states : none, "vcs|".concat(channelId), ()=>withStates(states, channelId)) : states;
        });
        change("own voice state", Voice, "getVoiceStateForUser", (state, param)=>{
            var [userId] = param;
            var p = person(userId), guildId = config().guildId;
            var channelId = p && voiceChannel(guildId);
            return p && channelId ? voiceState(p, channelId) : state;
        });
        var Sorted = byStore("SortedVoiceStateStore");
        change("voice list", Sorted, "getVoiceStates", (byChannel, param)=>{
            var [guildId] = param;
            var channelId = voiceChannel(guildId);
            if (!channelId || !byChannel) return byChannel;
            return cached2(byChannel, "sorted|".concat(channelId), ()=>{
                var _byChannel_channelId;
                var now = (_byChannel_channelId = byChannel[channelId]) !== null && _byChannel_channelId !== void 0 ? _byChannel_channelId : [];
                var _now_;
                var template = (_now_ = now[0]) !== null && _now_ !== void 0 ? _now_ : Object.values(byChannel).flat()[0];
                return _object_spread_props(_object_spread({}, byChannel), {
                    [channelId]: [
                        ...now,
                        ...config().people.map((p)=>voiceEntry(p, guildId, channelId, template))
                    ]
                });
            });
        });
        change("voice channel list", Sorted, "getVoiceStatesForChannel", (list2, param)=>{
            var [channel] = param;
            var channelId = typeof channel === "string" ? channel : channel === null || channel === void 0 ? void 0 : channel.id;
            var guildId = guildOf(channelId);
            if (!guildId || voiceChannel(guildId) !== channelId || !Array.isArray(list2)) return list2;
            return cached2(list2, "sortedc|".concat(channelId), ()=>[
                    ...list2,
                    ...config().people.map((p)=>voiceEntry(p, guildId, channelId, list2[0]))
                ]);
        });
    }
    function profileOf(p, profile) {
        return once("profile|".concat(version, "|").concat(p.id), ()=>{
            var _p_bio, _p_pronouns, _p_color2;
            return _object_spread_props(_object_spread({}, profile), {
                userId: p.id,
                bio: (_p_bio = p.bio) !== null && _p_bio !== void 0 ? _p_bio : "",
                pronouns: (_p_pronouns = p.pronouns) !== null && _p_pronouns !== void 0 ? _p_pronouns : "",
                banner: null,
                accentColor: p.color,
                themeColors: p.color === null ? void 0 : [
                    p.color,
                    (_p_color2 = p.color2) !== null && _p_color2 !== void 0 ? _p_color2 : p.color
                ],
                premiumType: p.nitroMonths !== null ? 2 : 0,
                badges: [],
                connectedAccounts: [],
                profileEffectId: void 0
            });
        });
    }
    function patchProfiles() {
        var Profiles = byStore("UserProfileStore");
        var give = (profile, param)=>{
            var [id] = param;
            var p = config().profilesEnabled ? person(id) : void 0;
            return p ? profileOf(p, profile) : profile;
        };
        change("profile", Profiles, "getUserProfile", give);
        change("server member profile", Profiles, "getGuildMemberProfile", give);
        var useBadges = byName("useBadges");
        change("badges", useBadges, "default", (result, param)=>{
            var [first] = param;
            var _first_userId, _ref;
            var p = config().profilesEnabled ? person((_ref = (_first_userId = first === null || first === void 0 ? void 0 : first.userId) !== null && _first_userId !== void 0 ? _first_userId : first === null || first === void 0 ? void 0 : first.id) !== null && _ref !== void 0 ? _ref : first) : void 0;
            if (!p || !Array.isArray(result)) return result;
            return [
                ...result,
                ...badgesOf(p).map((b)=>{
                    sources.set(b.id, b.uri);
                    return {
                        id: b.id,
                        description: b.description,
                        icon: "dummy",
                        iconSrc: b.uri
                    };
                })
            ];
        });
        var withSource = (props)=>{
            var uri = (props === null || props === void 0 ? void 0 : props.id) && sources.get(props.id);
            return uri ? _object_spread_props(_object_spread({}, props), {
                source: {
                    uri
                }
            }) : props;
        };
        var ProfileBadge = byName("ProfileBadge");
        report["badge pictures"] = typeof (ProfileBadge === null || ProfileBadge === void 0 ? void 0 : ProfileBadge.default) === "function";
        if (report["badge pictures"]) {
            unpatches.push(vendetta.patcher.before("default", ProfileBadge, (args)=>void (args[0] = withSource(args[0]))));
        } else {
            var runtime = byProps("jsx", "jsxs");
            var check = (args)=>{
                var _type_type;
                var type = args[0];
                var _type_name;
                if (((_type_name = type === null || type === void 0 ? void 0 : type.name) !== null && _type_name !== void 0 ? _type_name : type === null || type === void 0 ? void 0 : (_type_type = type.type) === null || _type_type === void 0 ? void 0 : _type_type.name) === "ProfileBadge") args[1] = withSource(args[1]);
            };
            if (runtime) {
                unpatches.push(vendetta.patcher.before("jsx", runtime, check), vendetta.patcher.before("jsxs", runtime, check));
                report["badge pictures"] = true;
            }
        }
        var ids = byProps("resolveProfileBadgeId");
        for (var key of [
            "resolveProfileBadgeId",
            "toProfileBadgeLegacyId"
        ]){
            if (typeof (ids === null || ids === void 0 ? void 0 : ids[key]) === "function") unpatches.push(vendetta.patcher.instead(key, ids, function(args, original) {
                return typeof args[0] === "string" && sources.has(args[0]) ? args[0] : original.apply(this, args);
            }));
        }
    }
    function fakeInvite(code) {
        var _byStore_getGuild, _byStore;
        var c = config();
        if (!c.enabled || !c.vanityResolve || !c.vanity || !c.guildId || inviteCode(code).toLowerCase() !== c.vanity.toLowerCase()) return void 0;
        var guild = (_byStore = byStore("GuildStore")) === null || _byStore === void 0 ? void 0 : (_byStore_getGuild = _byStore.getGuild) === null || _byStore_getGuild === void 0 ? void 0 : _byStore_getGuild.call(_byStore, c.guildId);
        if (!guild) return void 0;
        return once("invite|".concat(version, "|").concat(c.vanity), ()=>{
            var _byStore_getDefaultChannel, _byStore_getDefaultChannel1, _byStore, _byStore_getMemberCount, _byStore1;
            var _byStore_getDefaultChannel_id, _c_members, _ref, _c_online;
            return {
                code: c.vanity,
                type: 0,
                state: "RESOLVED",
                guild,
                inviter: null,
                expires_at: null,
                channel: {
                    id: (_byStore_getDefaultChannel_id = (_byStore = byStore("GuildChannelStore")) === null || _byStore === void 0 ? void 0 : (_byStore_getDefaultChannel1 = _byStore.getDefaultChannel) === null || _byStore_getDefaultChannel1 === void 0 ? void 0 : (_byStore_getDefaultChannel = _byStore_getDefaultChannel1.call(_byStore, c.guildId)) === null || _byStore_getDefaultChannel === void 0 ? void 0 : _byStore_getDefaultChannel.id) !== null && _byStore_getDefaultChannel_id !== void 0 ? _byStore_getDefaultChannel_id : c.guildId,
                    name: "general",
                    type: 0
                },
                approximate_member_count: (_ref = (_c_members = c.members) !== null && _c_members !== void 0 ? _c_members : (_byStore1 = byStore("GuildMemberCountStore")) === null || _byStore1 === void 0 ? void 0 : (_byStore_getMemberCount = _byStore1.getMemberCount) === null || _byStore_getMemberCount === void 0 ? void 0 : _byStore_getMemberCount.call(_byStore1, c.guildId)) !== null && _ref !== void 0 ? _ref : 0,
                approximate_presence_count: (_c_online = c.online) !== null && _c_online !== void 0 ? _c_online : 0
            };
        });
    }
    function patchInvites() {
        change("invite", byStore("InviteStore"), "getInvite", (invite, param)=>{
            var [code] = param;
            var _fakeInvite;
            return (_fakeInvite = fakeInvite(code)) !== null && _fakeInvite !== void 0 ? _fakeInvite : invite;
        });
        var resolver = byProps("resolveInvite");
        report["invite lookup"] = typeof (resolver === null || resolver === void 0 ? void 0 : resolver.resolveInvite) === "function";
        if (report["invite lookup"]) {
            unpatches.push(vendetta.patcher.instead("resolveInvite", resolver, function(args, original) {
                var invite = fakeInvite(args[0]);
                return invite ? Promise.resolve({
                    invite,
                    code: invite.code
                }) : original.apply(this, args);
            }));
        }
    }
    function patch() {
        for (var [name, run] of Object.entries({
            server: patchGuild,
            tag: patchTag,
            people: patchPeople,
            voice: patchVoice,
            profiles: patchProfiles,
            invites: patchInvites
        })){
            try {
                run();
            } catch (e) {
                fail(name, e);
            }
        }
    }
    var scans = [];
    var isPatched = (target, fn)=>{
        var _patched_get;
        return !!((_patched_get = patched.get(target)) === null || _patched_get === void 0 ? void 0 : _patched_get.has(fn));
    };
    function redraw() {
        var scan2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
        made.clear();
        if (scan2) for (var run of scans)try {
            run();
        } catch (e) {
            fail("scan", e);
        }
        for (var store2 of stores)try {
            store2.emitChange();
        } catch (e) {
            fail("redraw", e);
        }
    }
    function unpatch() {
        for (var u of unpatches.reverse())try {
            u();
        } catch (e) {}
        unpatches = [];
        redraw(false);
        stores = [];
        for (var target of patchedOnce)patched.delete(target);
        patchedOnce = [];
        found.clear();
        sources.clear();
    }
    // src/scan.ts
    var bunny2 = window.bunny;
    var listed2 = {};
    var BOOSTS = /boost|powerup|premiumguild/i;
    var COUNTS = /MemberCount|OnlineCount|PresenceCount|GuildPopout|GuildProfile|GuildPreview/i;
    var KNOWN = [
        "GuildBoostSlotStore",
        "AppliedGuildBoostStore",
        "GuildBoostingStore",
        "GuildPowerupStore",
        "GuildPowerupsStore",
        "PremiumGuildSubscriptionStore",
        "GuildPopoutStore",
        "GuildOnlineMemberCountStore",
        "GuildSettingsVanityURLStore"
    ];
    function allStores() {
        var all = [];
        try {
            var _Store_getAll, _Store, _this;
            var _bunny2_metro_common_Flux, _Store_getAll1;
            all = (_Store_getAll1 = (_this = (_bunny2_metro_common_Flux = bunny2.metro.common.Flux) !== null && _bunny2_metro_common_Flux !== void 0 ? _bunny2_metro_common_Flux : byProps("Store", "connectStores")) === null || _this === void 0 ? void 0 : (_Store = _this.Store) === null || _Store === void 0 ? void 0 : (_Store_getAll = _Store.getAll) === null || _Store_getAll === void 0 ? void 0 : _Store_getAll.call(_Store)) !== null && _Store_getAll1 !== void 0 ? _Store_getAll1 : [];
        } catch (e) {}
        return [
            .../* @__PURE__ */ new Set([
                ...all,
                ...KNOWN.map(byStore).filter(Boolean)
            ])
        ];
    }
    var nameOf = (store2)=>{
        try {
            var _store2_getName, _store2_constructor, _store2_constructor1;
            var _store2_getName1, _ref, _ref1;
            return String((_ref1 = (_ref = (_store2_getName1 = (_store2_getName = store2.getName) === null || _store2_getName === void 0 ? void 0 : _store2_getName.call(store2)) !== null && _store2_getName1 !== void 0 ? _store2_getName1 : (_store2_constructor = store2.constructor) === null || _store2_constructor === void 0 ? void 0 : _store2_constructor.displayName) !== null && _ref !== void 0 ? _ref : (_store2_constructor1 = store2.constructor) === null || _store2_constructor1 === void 0 ? void 0 : _store2_constructor1.name) !== null && _ref1 !== void 0 ? _ref1 : "");
        } catch (e) {
            return "";
        }
    };
    var methodsOf = (store2)=>{
        var _Object_getPrototypeOf;
        return [
            .../* @__PURE__ */ new Set([
                ...Object.getOwnPropertyNames((_Object_getPrototypeOf = Object.getPrototypeOf(store2)) !== null && _Object_getPrototypeOf !== void 0 ? _Object_getPrototypeOf : {}),
                ...Object.keys(store2)
            ])
        ].filter((n)=>/^(get|is|has|can)[A-Z]/.test(n) && n !== "getName" && typeof store2[n] === "function");
    };
    function numberFor(name, real, boosts) {
        var c = config();
        if (/online|presence/i.test(name) && /count|online/i.test(name)) return online(real);
        if (/member/i.test(name) && /count|total/i.test(name)) return members(real);
        if (!boosts) return void 0;
        var _c_spent;
        if (/available|unallocated|unused|remaining/i.test(name)) return c.boosts === null ? void 0 : Math.max(0, c.boosts - ((_c_spent = c.spent) !== null && _c_spent !== void 0 ? _c_spent : 0));
        var _c_spent1;
        if (/spent|allocated|used/i.test(name)) return (_c_spent1 = c.spent) !== null && _c_spent1 !== void 0 ? _c_spent1 : void 0;
        var _c_boosts;
        if (/total|applied|subscri|boost/i.test(name) && !/level|tier|cost|price|required|threshold|slot/i.test(name)) return (_c_boosts = c.boosts) !== null && _c_boosts !== void 0 ? _c_boosts : void 0;
        return void 0;
    }
    var targetOf = (args)=>{
        var a = args[0];
        var _a_guildId, _ref;
        return typeof a === "string" ? a : (_ref = (_a_guildId = a === null || a === void 0 ? void 0 : a.guildId) !== null && _a_guildId !== void 0 ? _a_guildId : a === null || a === void 0 ? void 0 : a.guild_id) !== null && _ref !== void 0 ? _ref : a === null || a === void 0 ? void 0 : a.id;
    };
    function boostList(list2, guildId) {
        var total = config().boosts;
        if (total === null) return list2;
        return cached2(list2, "boosts|".concat(guildId), ()=>{
            var _byStore_getCurrentUser, _byStore_getCurrentUser1, _byStore;
            var me = (_byStore = byStore("UserStore")) === null || _byStore === void 0 ? void 0 : (_byStore_getCurrentUser1 = _byStore.getCurrentUser) === null || _byStore_getCurrentUser1 === void 0 ? void 0 : (_byStore_getCurrentUser = _byStore_getCurrentUser1.call(_byStore)) === null || _byStore_getCurrentUser === void 0 ? void 0 : _byStore_getCurrentUser.id;
            var size = Math.min(total, 500);
            var more = Array.from({
                length: Math.max(0, size - list2.length)
            }, (_, i)=>_object_spread_props(_object_spread({
                    userId: me,
                    guildId,
                    ended: false
                }, list2[0]), {
                    id: "9100000000000000".concat(100 + i)
                }));
            return [
                ...list2.slice(0, size),
                ...more
            ];
        });
    }
    function alter(method, boosts) {
        return (result, args)=>{
            var guildId = targetOf(args);
            if (!isTarget(guildId)) return result;
            var _numberFor;
            if (typeof result === "number") return (_numberFor = numberFor(method, result, boosts)) !== null && _numberFor !== void 0 ? _numberFor : result;
            if (typeof result === "boolean") return boosts && config().unlockPerks && /unlock|powerup|perk/i.test(method) && !/loading|fetch|pending/i.test(method) ? true : result;
            if (!result || typeof result !== "object" || result instanceof Set || result instanceof Map) return result;
            if (Array.isArray(result)) return boosts && /applied|boostsfor|subscriptionsfor|guildboosts/i.test(method) ? boostList(result, guildId) : result;
            return cached2(result, "values|".concat(method, "|").concat(guildId), ()=>{
                var out = result;
                for (var key of Object.keys(result)){
                    var real = result[key];
                    var value = typeof real === "number" ? numberFor(key, real, boosts) : void 0;
                    if (value !== void 0 && value !== real) (out === result ? out = copy(result) : out)[key] = value;
                }
                return out;
            });
        };
    }
    function vanity(result) {
        var c = config();
        if (!c.enabled || !c.vanity || !result || typeof result !== "object") return result;
        return cached2(result, "vanity", ()=>{
            var out = copy(result);
            for (var key of [
                "code",
                "vanityURLCode",
                "originalCode",
                "originalVanityURLCode"
            ])if (typeof out[key] === "string" || out[key] === null) out[key] = c.vanity;
            return out;
        });
    }
    function scan() {
        for (var store2 of allStores()){
            var name = nameOf(store2);
            var boosts = BOOSTS.test(name);
            var isVanity = /vanity/i.test(name);
            if (!boosts && !isVanity && !COUNTS.test(name)) continue;
            var methods = methodsOf(store2);
            listed2[name] = methods.join(", ");
            for (var method of methods){
                if (isPatched(store2, method)) continue;
                if (isVanity) {
                    if (method === "getProps") change("".concat(name, ".").concat(method), store2, method, vanity);
                } else change("".concat(name, ".").concat(method), store2, method, alter(method, boosts));
            }
        }
    }
    function startScanning() {
        if (!scans.includes(scan)) scans.push(scan);
        scan();
    }
    // src/ui.tsx
    var bunny3 = window.bunny;
    var { React, ReactNative } = bunny3.metro.common;
    var RN = ReactNative;
    var parts = bunny3.metro.common.components;
    var unwrap = function(c) {
        var depth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        if (!c || depth > 4) return null;
        if (typeof c === "string") return c;
        var tag = c.$$typeof;
        if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
        var _tag_description;
        var name = String((_tag_description = tag === null || tag === void 0 ? void 0 : tag.description) !== null && _tag_description !== void 0 ? _tag_description : tag);
        if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
        if (name.includes("memo")) {
            var inner = unwrap(c.type, depth + 1);
            return inner ? React.memo(inner, c.compare) : null;
        }
        return null;
    };
    var resolved = {};
    function part(name, fallback) {
        if (name in resolved) return resolved[name];
        var real = null;
        try {
            real = unwrap(parts === null || parts === void 0 ? void 0 : parts[name]);
        } catch (e) {
            var _vendetta_logger_warn, _vendetta_logger;
            (_vendetta_logger_warn = (_vendetta_logger = vendetta.logger).warn) === null || _vendetta_logger_warn === void 0 ? void 0 : _vendetta_logger_warn.call(_vendetta_logger, "Fakeserver: ".concat(name, " unavailable"), e);
        }
        return resolved[name] = real !== null && real !== void 0 ? real : fallback;
    }
    var fbText = (p)=>{
        var _p_variant_startsWith, _p_variant, _p_variant_includes, _p_variant1, _p_variant_includes1, _p_variant2;
        return /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#dbdee1",
                fontSize: ((_p_variant = p.variant) === null || _p_variant === void 0 ? void 0 : (_p_variant_startsWith = _p_variant.startsWith) === null || _p_variant_startsWith === void 0 ? void 0 : _p_variant_startsWith.call(_p_variant, "heading")) ? 20 : 14,
                fontWeight: ((_p_variant1 = p.variant) === null || _p_variant1 === void 0 ? void 0 : (_p_variant_includes = _p_variant1.includes) === null || _p_variant_includes === void 0 ? void 0 : _p_variant_includes.call(_p_variant1, "bold")) || ((_p_variant2 = p.variant) === null || _p_variant2 === void 0 ? void 0 : (_p_variant_includes1 = _p_variant2.includes) === null || _p_variant_includes1 === void 0 ? void 0 : _p_variant_includes1.call(_p_variant2, "semibold")) ? "600" : "400"
            },
            selectable: p.selectable
        }, p.children);
    };
    var fbStack = (p)=>{
        var _p_spacing;
        return /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                gap: (_p_spacing = p.spacing) !== null && _p_spacing !== void 0 ? _p_spacing : 8
            }
        }, p.children);
    };
    var fbGroup = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                marginVertical: 8
            }
        }, p.title ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12,
                marginBottom: 4,
                marginHorizontal: 16
            }
        }, p.title) : null, p.children);
    var fbRow = (p)=>/* @__PURE__ */ React.createElement(RN.Pressable, {
            onPress: p.onPress,
            style: {
                padding: 14
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null);
    var fbSwitch = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }
        }, /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                flex: 1,
                paddingRight: 8
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null), /* @__PURE__ */ React.createElement(RN.Switch, {
            value: !!p.value,
            onValueChange: p.onValueChange
        }));
    var fbInput = (p)=>/* @__PURE__ */ React.createElement(RN.TextInput, {
            value: p.value,
            onChangeText: p.onChange,
            style: {
                color: "#f2f3f5",
                backgroundColor: "#1e1f22",
                borderRadius: 8,
                padding: 10
            },
            placeholderTextColor: "#949ba4",
            autoCapitalize: "none",
            autoCorrect: false
        });
    function wrap(name, fallback) {
        var Wrapped = (props)=>{
            var C = part(name, fallback);
            return /* @__PURE__ */ React.createElement(C, _object_spread({}, props));
        };
        Wrapped.displayName = "Fakeserver".concat(name);
        return Wrapped;
    }
    var Text = wrap("Text", fbText);
    var Stack = wrap("Stack", fbStack);
    var TableRowGroup = wrap("TableRowGroup", fbGroup);
    var TableRow = wrap("TableRow", fbRow);
    var TableSwitchRow = wrap("TableSwitchRow", fbSwitch);
    var TextInput = wrap("TextInput", fbInput);
    // src/index.tsx
    var BUILD = "3.1.0 \xB7 2026-12-23";
    var timer;
    var late;
    function apply() {
        clearTimeout(timer);
        timer = setTimeout(redraw, 300);
    }
    function set(key, value) {
        store[key] = value;
        invalidate();
        apply();
    }
    function toast(message) {
        try {
            var _bunny3_ui_toasts_showToast, _bunny3_ui_toasts, _bunny3_ui;
            (_bunny3_ui = bunny3.ui) === null || _bunny3_ui === void 0 ? void 0 : (_bunny3_ui_toasts = _bunny3_ui.toasts) === null || _bunny3_ui_toasts === void 0 ? void 0 : (_bunny3_ui_toasts_showToast = _bunny3_ui_toasts.showToast) === null || _bunny3_ui_toasts_showToast === void 0 ? void 0 : _bunny3_ui_toasts_showToast.call(_bunny3_ui_toasts, message);
        } catch (e) {}
    }
    function Field(param) {
        var { label, name, note } = param;
        var _store_name;
        var saved = String((_store_name = store[name]) !== null && _store_name !== void 0 ? _store_name : "");
        var [text2, setText] = React.useState(saved);
        var mine = React.useRef(saved);
        React.useEffect(()=>{
            if (saved !== mine.current) {
                mine.current = saved;
                setText(saved);
            }
        }, [
            saved
        ]);
        return /* @__PURE__ */ React.createElement(Stack, {
            spacing: 4
        }, /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/semibold"
        }, label), /* @__PURE__ */ React.createElement(TextInput, {
            value: text2,
            onChange: (v)=>{
                mine.current = String(v !== null && v !== void 0 ? v : "");
                setText(mine.current);
                set(name, mine.current);
            }
        }), note ? /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium",
            color: "text-muted"
        }, note) : null);
    }
    var Switch = (param)=>{
        var { name, label, sub } = param;
        return /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label,
            subLabel: sub,
            value: !!store[name],
            onValueChange: (v)=>set(name, v)
        });
    };
    function useCurrentServer() {
        var _bunny3_metro_findByStoreName_getGuildId, _bunny3_metro_findByStoreName;
        var id = (_bunny3_metro_findByStoreName = bunny3.metro.findByStoreName("SelectedGuildStore")) === null || _bunny3_metro_findByStoreName === void 0 ? void 0 : (_bunny3_metro_findByStoreName_getGuildId = _bunny3_metro_findByStoreName.getGuildId) === null || _bunny3_metro_findByStoreName_getGuildId === void 0 ? void 0 : _bunny3_metro_findByStoreName_getGuildId.call(_bunny3_metro_findByStoreName);
        if (!id) return toast("Open a server first, then come back here");
        set("guildId", String(id));
        toast("Server chosen");
    }
    function useCurrentVoice() {
        var _bunny3_metro_findByStoreName_getVoiceChannelId, _bunny3_metro_findByStoreName;
        var id = (_bunny3_metro_findByStoreName = bunny3.metro.findByStoreName("SelectedChannelStore")) === null || _bunny3_metro_findByStoreName === void 0 ? void 0 : (_bunny3_metro_findByStoreName_getVoiceChannelId = _bunny3_metro_findByStoreName.getVoiceChannelId) === null || _bunny3_metro_findByStoreName_getVoiceChannelId === void 0 ? void 0 : _bunny3_metro_findByStoreName_getVoiceChannelId.call(_bunny3_metro_findByStoreName);
        if (!id) return toast("Join a voice channel first, or paste its ID");
        set("vcChannelId", String(id));
        toast("Voice channel chosen");
    }
    var items = ()=>{
        var _store_vcProfiles;
        return readList(String((_store_vcProfiles = store.vcProfiles) !== null && _store_vcProfiles !== void 0 ? _store_vcProfiles : "")).items.map((i)=>typeof i === "string" ? {
                username: i
            } : i);
    };
    var writeItems = (list2)=>set("vcProfiles", list2.length ? JSON.stringify(list2) : "");
    var EMPTY = {
        username: "",
        avatar: "",
        banner: "",
        bio: "",
        status: "online",
        badges: "",
        nitroMonths: "",
        boostMonths: "",
        badgeImage: "",
        badgeLabel: ""
    };
    function AddPerson() {
        var [form, setForm] = React.useState(EMPTY);
        var input = (key, label)=>/* @__PURE__ */ React.createElement(Stack, {
                spacing: 4
            }, /* @__PURE__ */ React.createElement(Text, {
                variant: "text-sm/semibold"
            }, label), /* @__PURE__ */ React.createElement(TextInput, {
                value: form[key],
                onChange: (v)=>setForm((f)=>_object_spread_props(_object_spread({}, f), {
                            [key]: String(v !== null && v !== void 0 ? v : "")
                        }))
            }));
        return /* @__PURE__ */ React.createElement(Stack, {
            spacing: 12
        }, input("username", "Name"), input("avatar", "Avatar picture link"), input("bio", "About me"), input("banner", "Banner picture link"), input("badges", "Badges, separated by spaces: ".concat(Object.keys(BADGES).join(" "))), input("nitroMonths", "Nitro months (blank for none)"), input("boostMonths", "Boosting months (blank for none)"), input("badgeImage", "Your own badge picture link"), input("badgeLabel", "Your own badge's text"), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Add"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Status: ".concat(form.status),
            subLabel: "Tap to change",
            onPress: ()=>setForm((f)=>_object_spread_props(_object_spread({}, f), {
                        status: STATUSES[(STATUSES.indexOf(f.status) + 1) % STATUSES.length]
                    }))
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Add this person",
            onPress: ()=>{
                var person2 = Object.fromEntries(Object.entries(form).filter((param)=>{
                    var [, v] = param;
                    return v.trim();
                }).map((param)=>{
                    var [k, v] = param;
                    return [
                        k,
                        v.trim()
                    ];
                }));
                if (!makePerson(person2, 0)) return toast("Give them a name");
                writeItems([
                    ...items(),
                    person2
                ]);
                setForm(EMPTY);
                toast("Added");
            }
        })));
    }
    function reportText() {
        try {
            scan();
        } catch (e) {}
        var found2 = Object.entries(report).map((param)=>{
            var [name, ok] = param;
            var _hits_name;
            return "".concat(ok ? "\u2713" : "\u2717", " ").concat(name).concat(ok ? " (asked ".concat((_hits_name = hits[name]) !== null && _hits_name !== void 0 ? _hits_name : 0, ")") : "");
        });
        return [
            "Fakeserver ".concat(BUILD),
            ...found2,
            ...Object.entries(seen).map((param)=>{
                var [k, v] = param;
                return "".concat(k, ": ").concat(v);
            }),
            ...Object.entries(listed2).map((param)=>{
                var [k, v] = param;
                return "".concat(k, " has: ").concat(v);
            }),
            ...errors
        ].join("\n");
    }
    function Settings() {
        var _bunny3_metro_findByStoreName_getGuild, _bunny3_metro_findByStoreName_getGuild1, _bunny3_metro_findByStoreName, _bunny3_metro_findByStoreName_getChannel, _bunny3_metro_findByStoreName_getChannel1, _bunny3_metro_findByStoreName1;
        vendetta.storage.useProxy(store);
        var [adding, setAdding] = React.useState(false);
        var c = config();
        var missing = Object.values(report).filter((ok)=>!ok).length;
        var _bunny3_metro_findByStoreName_getGuild_name, _bunny3_metro_findByStoreName_getChannel_name;
        return /* @__PURE__ */ React.createElement(ReactNative.ScrollView, {
            contentContainerStyle: {
                padding: 16,
                paddingBottom: 160
            },
            keyboardShouldPersistTaps: "handled"
        }, /* @__PURE__ */ React.createElement(Stack, {
            spacing: 16
        }, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Fakeserver ".concat(BUILD)
        }, /* @__PURE__ */ React.createElement(Switch, {
            name: "enabled",
            label: "Enable",
            sub: "Only your screen changes"
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Use the server I'm in",
            subLabel: c.guildId ? "Chosen: ".concat((_bunny3_metro_findByStoreName_getGuild_name = (_bunny3_metro_findByStoreName = bunny3.metro.findByStoreName("GuildStore")) === null || _bunny3_metro_findByStoreName === void 0 ? void 0 : (_bunny3_metro_findByStoreName_getGuild1 = _bunny3_metro_findByStoreName.getGuild) === null || _bunny3_metro_findByStoreName_getGuild1 === void 0 ? void 0 : (_bunny3_metro_findByStoreName_getGuild = _bunny3_metro_findByStoreName_getGuild1.call(_bunny3_metro_findByStoreName, c.guildId)) === null || _bunny3_metro_findByStoreName_getGuild === void 0 ? void 0 : _bunny3_metro_findByStoreName_getGuild.name) !== null && _bunny3_metro_findByStoreName_getGuild_name !== void 0 ? _bunny3_metro_findByStoreName_getGuild_name : c.guildId) : "No server chosen yet, so nothing changes",
            onPress: useCurrentServer
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "applyAll",
            label: "Change every server"
        })), /* @__PURE__ */ React.createElement(Field, {
            label: "Server ID",
            name: "guildId"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Server name",
            name: "name"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Description",
            name: "description"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Icon picture link",
            name: "guildIcon"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Banner picture link",
            name: "guildBanner"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Invite background picture link",
            name: "guildSplash"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Members",
            name: "members",
            note: "12000, 12,000 and 12k all work"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Online",
            name: "online"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Boosts (total)",
            name: "boosts"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Boosts spent",
            name: "boostsSpent",
            note: "Available is total minus spent: 100 and 14 shows 86"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Boost level (0 to 3)",
            name: "boostLevel"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Vanity link ending",
            name: "vanity"
        }), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Server perks (added, never removed)"
        }, /* @__PURE__ */ React.createElement(Switch, {
            name: "unlockPerks",
            label: "Every boost perk",
            sub: "Looks unlocked at Level 3. Uploads, sound and stream quality don't change"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "featureCommunity",
            label: "Community"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "featureDiscoverable",
            label: "Discoverable"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "featureVanity",
            label: "Vanity link"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "featureBanner",
            label: "Banner"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "featureAnimatedBanner",
            label: "Animated banner"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "featureAnimatedIcon",
            label: "Animated icon"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "vanityResolve",
            label: "Draw my vanity link's invite card"
        })), /* @__PURE__ */ React.createElement(Field, {
            label: "Server tag (up to 4 characters)",
            name: "serverTag"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Tag badge picture link",
            name: "serverTagBadge"
        }), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Server tag"
        }, /* @__PURE__ */ React.createElement(Switch, {
            name: "wearTag",
            label: "Wear the tag",
            sub: "Shows next to your name on your screen only"
        })), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Made-up people (".concat(c.people.length, ")")
        }, /* @__PURE__ */ React.createElement(Switch, {
            name: "membersEnabled",
            label: "In the member list"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "vcEnabled",
            label: "In a voice channel"
        }), /* @__PURE__ */ React.createElement(Switch, {
            name: "profilesEnabled",
            label: "Profiles and badges"
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Use the voice channel I'm in",
            subLabel: c.vcChannelId ? "Chosen: ".concat((_bunny3_metro_findByStoreName_getChannel_name = (_bunny3_metro_findByStoreName1 = bunny3.metro.findByStoreName("ChannelStore")) === null || _bunny3_metro_findByStoreName1 === void 0 ? void 0 : (_bunny3_metro_findByStoreName_getChannel1 = _bunny3_metro_findByStoreName1.getChannel) === null || _bunny3_metro_findByStoreName_getChannel1 === void 0 ? void 0 : (_bunny3_metro_findByStoreName_getChannel = _bunny3_metro_findByStoreName_getChannel1.call(_bunny3_metro_findByStoreName1, c.vcChannelId)) === null || _bunny3_metro_findByStoreName_getChannel === void 0 ? void 0 : _bunny3_metro_findByStoreName_getChannel.name) !== null && _bunny3_metro_findByStoreName_getChannel_name !== void 0 ? _bunny3_metro_findByStoreName_getChannel_name : c.vcChannelId) : "Blank: the server's first voice channel",
            onPress: useCurrentVoice
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: adding ? "Close the form" : "Add a person",
            onPress: ()=>setAdding(!adding)
        }), items().map((p, i)=>{
            var _p_username, _p_username1, _ref;
            return /* @__PURE__ */ React.createElement(TableRow, {
                key: "".concat(i).concat((_p_username = p.username) !== null && _p_username !== void 0 ? _p_username : p.name),
                label: String((_ref = (_p_username1 = p.username) !== null && _p_username1 !== void 0 ? _p_username1 : p.name) !== null && _ref !== void 0 ? _ref : "?"),
                subLabel: "Tap to remove",
                onPress: ()=>{
                    var _p_username;
                    return ReactNative.Alert.alert("Remove ".concat((_p_username = p.username) !== null && _p_username !== void 0 ? _p_username : p.name, "?"), void 0, [
                        {
                            text: "Cancel",
                            style: "cancel"
                        },
                        {
                            text: "Remove",
                            style: "destructive",
                            onPress: ()=>writeItems(items().filter((_, at)=>at !== i))
                        }
                    ]);
                }
            });
        })), adding ? /* @__PURE__ */ React.createElement(AddPerson, null) : null, /* @__PURE__ */ React.createElement(Field, {
            label: "Voice channel ID",
            name: "vcChannelId"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Or just how many people (when the list is empty)",
            name: "vcCount"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "Most people to add (up to 150)",
            name: "injectMax",
            note: "Blank means 50"
        }), /* @__PURE__ */ React.createElement(Field, {
            label: "The list, to paste or copy (JSON, or one per line: name|avatar link|bio|badges)",
            name: "vcProfiles",
            note: c.error
        }), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "If something doesn't show"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Copy report",
            subLabel: missing ? "Open the screen that looks wrong first. ".concat(missing, " parts weren't found") : "Open the screen that looks wrong first, then tap this",
            onPress: ()=>{
                try {
                    bunny3.metro.common.clipboard.setString(reportText());
                    toast("Copied");
                } catch (e) {
                    ReactNative.Alert.alert("Report", reportText());
                }
            }
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Reset everything",
            onPress: ()=>ReactNative.Alert.alert("Reset Fakeserver?", "Clears every field and person.", [
                    {
                        text: "Cancel",
                        style: "cancel"
                    },
                    {
                        text: "Reset",
                        style: "destructive",
                        onPress: ()=>{
                            for (var key of TEXTS)set(key, "");
                            for(var key1 in SWITCHES)set(key1, SWITCHES[key1]);
                        }
                    }
                ])
        }))));
    }
    var index_default = {
        onLoad () {
            setDefaults();
            invalidate();
            patch();
            startScanning();
            redraw();
            late = setTimeout(redraw, 8e3);
        },
        onUnload () {
            clearTimeout(timer);
            clearTimeout(late);
            unpatch();
        },
        settings: Settings
    };
    return __toCommonJS(index_exports);
})();

return fakeserver;})()