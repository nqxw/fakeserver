// Fakeserver 3 by sy. Changes how a server looks on your own screen; nothing is sent to Discord or to anyone else.
import { config, invalidate, setDefaults, store, SWITCHES, TEXTS } from "./config";
import { BADGES, makePerson, readList, STATUSES } from "./data";
import { errors, hits, patch, redraw, report, seen, unpatch } from "./patches";
import { listed, scan, startScanning } from "./scan";
import { bunny, React, ReactNative, Stack, TableRow, TableRowGroup, TableSwitchRow, Text, TextInput } from "./ui";

const BUILD = "3.1.0 · 2026-12-23";
let timer: any;
let late: any;

function apply() {
    clearTimeout(timer);
    timer = setTimeout(redraw, 300);
}
/** Saves a setting; it applies at once */
function set(key: string, value: string | boolean) {
    store[key] = value;
    invalidate();
    apply();
}

function toast(message: string) {
    try { bunny.ui?.toasts?.showToast?.(message); } catch { }
}

/** A text box that keeps what's typed itself, so letters aren't lost while the setting saves */
function Field({ label, name, note }: { label: string; name: string; note?: string; }) {
    const saved = String(store[name] ?? "");
    const [text, setText] = React.useState(saved);
    const mine = React.useRef(saved);
    React.useEffect(() => {
        if (saved !== mine.current) { mine.current = saved; setText(saved); }
    }, [saved]);
    return <Stack spacing={4}>
        <Text variant="text-sm/semibold">{label}</Text>
        <TextInput value={text} onChange={(v: string) => { mine.current = String(v ?? ""); setText(mine.current); set(name, mine.current); }} />
        {note ? <Text variant="text-sm/medium" color="text-muted">{note}</Text> : null}
    </Stack>;
}

const Switch = ({ name, label, sub }: { name: string; label: string; sub?: string; }) =>
    <TableSwitchRow label={label} subLabel={sub} value={!!store[name]} onValueChange={(v: boolean) => set(name, v)} />;

function useCurrentServer() {
    const id = bunny.metro.findByStoreName("SelectedGuildStore")?.getGuildId?.();
    if (!id) return toast("Open a server first, then come back here");
    set("guildId", String(id));
    toast("Server chosen");
}
function useCurrentVoice() {
    const id = bunny.metro.findByStoreName("SelectedChannelStore")?.getVoiceChannelId?.();
    if (!id) return toast("Join a voice channel first, or paste its ID");
    set("vcChannelId", String(id));
    toast("Voice channel chosen");
}

/** The list as objects, whichever way it was written */
const items = () => readList(String(store.vcProfiles ?? "")).items.map(i => typeof i === "string" ? { username: i } : i);
const writeItems = (list: any[]) => set("vcProfiles", list.length ? JSON.stringify(list) : "");

const EMPTY = { username: "", avatar: "", banner: "", bio: "", status: "online", badges: "", nitroMonths: "", boostMonths: "", badgeImage: "", badgeLabel: "" };

function AddPerson() {
    const [form, setForm] = React.useState(EMPTY);
    const input = (key: keyof typeof EMPTY, label: string) => <Stack spacing={4}>
        <Text variant="text-sm/semibold">{label}</Text>
        <TextInput value={form[key]} onChange={(v: string) => setForm((f: typeof EMPTY) => ({ ...f, [key]: String(v ?? "") }))} />
    </Stack>;
    return <Stack spacing={12}>
        {input("username", "Name")}
        {input("avatar", "Avatar picture link")}
        {input("bio", "About me")}
        {input("banner", "Banner picture link")}
        {input("badges", `Badges, separated by spaces: ${Object.keys(BADGES).join(" ")}`)}
        {input("nitroMonths", "Nitro months (blank for none)")}
        {input("boostMonths", "Boosting months (blank for none)")}
        {input("badgeImage", "Your own badge picture link")}
        {input("badgeLabel", "Your own badge's text")}
        <TableRowGroup title="Add">
            <TableRow label={`Status: ${form.status}`} subLabel="Tap to change" onPress={() => setForm((f: typeof EMPTY) => ({ ...f, status: STATUSES[(STATUSES.indexOf(f.status) + 1) % STATUSES.length] }))} />
            <TableRow label="Add this person" onPress={() => {
                const person = Object.fromEntries(Object.entries(form as Record<string, string>).filter(([, v]) => v.trim()).map(([k, v]) => [k, v.trim()]));
                if (!makePerson(person, 0)) return toast("Give them a name");
                writeItems([...items(), person]);
                setForm(EMPTY);
                toast("Added");
            }} />
        </TableRowGroup>
    </Stack>;
}

function reportText() {
    try { scan(); } catch { }
    const found = Object.entries(report).map(([name, ok]) => `${ok ? "✓" : "✗"} ${name}${ok ? ` (asked ${hits[name] ?? 0})` : ""}`);
    return [`Fakeserver ${BUILD}`, ...found, ...Object.entries(seen).map(([k, v]) => `${k}: ${v}`), ...Object.entries(listed).map(([k, v]) => `${k} has: ${v}`), ...errors].join("\n");
}

function Settings() {
    vendetta.storage.useProxy(store);
    const [adding, setAdding] = React.useState(false);
    const c = config();
    const missing = Object.values(report).filter(ok => !ok).length;
    return <ReactNative.ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 160 }} keyboardShouldPersistTaps="handled">
        <Stack spacing={16}>
            <TableRowGroup title={`Fakeserver ${BUILD}`}>
                <Switch name="enabled" label="Enable" sub="Only your screen changes" />
                <TableRow label="Use the server I'm in" subLabel={c.guildId ? `Chosen: ${bunny.metro.findByStoreName("GuildStore")?.getGuild?.(c.guildId)?.name ?? c.guildId}` : "No server chosen yet, so nothing changes"} onPress={useCurrentServer} />
                <Switch name="applyAll" label="Change every server" />
            </TableRowGroup>
            <Field label="Server ID" name="guildId" />

            <Field label="Server name" name="name" />
            <Field label="Description" name="description" />
            <Field label="Icon picture link" name="guildIcon" />
            <Field label="Banner picture link" name="guildBanner" />
            <Field label="Invite background picture link" name="guildSplash" />
            <Field label="Members" name="members" note="12000, 12,000 and 12k all work" />
            <Field label="Online" name="online" />
            <Field label="Boosts (total)" name="boosts" />
            <Field label="Boosts spent" name="boostsSpent" note="Available is total minus spent: 100 and 14 shows 86" />
            <Field label="Boost level (0 to 3)" name="boostLevel" />
            <Field label="Vanity link ending" name="vanity" />
            <TableRowGroup title="Server perks (added, never removed)">
                <Switch name="unlockPerks" label="Every boost perk" sub="Looks unlocked at Level 3. Uploads, sound and stream quality don't change" />
                <Switch name="featureCommunity" label="Community" />
                <Switch name="featureDiscoverable" label="Discoverable" />
                <Switch name="featureVanity" label="Vanity link" />
                <Switch name="featureBanner" label="Banner" />
                <Switch name="featureAnimatedBanner" label="Animated banner" />
                <Switch name="featureAnimatedIcon" label="Animated icon" />
                <Switch name="vanityResolve" label="Draw my vanity link's invite card" />
            </TableRowGroup>

            <Field label="Server tag (up to 4 characters)" name="serverTag" />
            <Field label="Tag badge picture link" name="serverTagBadge" />
            <TableRowGroup title="Server tag">
                <Switch name="wearTag" label="Wear the tag" sub="Shows next to your name on your screen only" />
            </TableRowGroup>

            <TableRowGroup title={`Made-up people (${c.people.length})`}>
                <Switch name="membersEnabled" label="In the member list" />
                <Switch name="vcEnabled" label="In a voice channel" />
                <Switch name="profilesEnabled" label="Profiles and badges" />
                <TableRow label="Use the voice channel I'm in" subLabel={c.vcChannelId ? `Chosen: ${bunny.metro.findByStoreName("ChannelStore")?.getChannel?.(c.vcChannelId)?.name ?? c.vcChannelId}` : "Blank: the server's first voice channel"} onPress={useCurrentVoice} />
                <TableRow label={adding ? "Close the form" : "Add a person"} onPress={() => setAdding(!adding)} />
                {items().map((p: any, i: number) => <TableRow key={`${i}${p.username ?? p.name}`} label={String(p.username ?? p.name ?? "?")} subLabel="Tap to remove"
                    onPress={() => ReactNative.Alert.alert(`Remove ${p.username ?? p.name}?`, undefined, [{ text: "Cancel", style: "cancel" }, { text: "Remove", style: "destructive", onPress: () => writeItems(items().filter((_, at) => at !== i)) }])} />)}
            </TableRowGroup>
            {adding ? <AddPerson /> : null}
            <Field label="Voice channel ID" name="vcChannelId" />
            <Field label="Or just how many people (when the list is empty)" name="vcCount" />
            <Field label="Most people to add (up to 150)" name="injectMax" note="Blank means 50" />
            <Field label="The list, to paste or copy (JSON, or one per line: name|avatar link|bio|badges)" name="vcProfiles" note={c.error} />

            <TableRowGroup title="If something doesn't show">
                <TableRow label="Copy report" subLabel={missing ? `Open the screen that looks wrong first. ${missing} parts weren't found` : "Open the screen that looks wrong first, then tap this"} onPress={() => {
                    try { bunny.metro.common.clipboard.setString(reportText()); toast("Copied"); } catch { ReactNative.Alert.alert("Report", reportText()); }
                }} />
                <TableRow label="Reset everything" onPress={() => ReactNative.Alert.alert("Reset Fakeserver?", "Clears every field and person.", [{ text: "Cancel", style: "cancel" }, {
                    text: "Reset", style: "destructive", onPress: () => {
                        for (const key of TEXTS) set(key, "");
                        for (const key in SWITCHES) set(key, SWITCHES[key]);
                    },
                }])} />
            </TableRowGroup>
        </Stack>
    </ReactNative.ScrollView>;
}

export default {
    onLoad() {
        setDefaults();
        invalidate();
        patch();
        startScanning();
        redraw();
        late = setTimeout(redraw, 8000);
    },
    onUnload() {
        clearTimeout(timer);
        clearTimeout(late);
        unpatch();
    },
    settings: Settings,
};
