// Discord components with plain React Native stand-ins, so the settings screen always draws
const bunny = (window as any).bunny;
const { React, ReactNative } = bunny.metro.common;
const RN = ReactNative;
const parts = bunny.metro.common.components;

// Discord's components arrive as lazy proxies. React calls a proxy like a function, which fails ("target is not callable")
// when the real component is a memo/forwardRef object, or is missing. Each one is therefore unwrapped when first drawn,
// and swapped for a plain React Native stand-in if it can't be used.
const unwrap = (c: any, depth = 0): any => {
    if (!c || depth > 4) return null;
    if (typeof c === "string") return c;
    const tag = c.$$typeof;
    if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
    const name = String(tag?.description ?? tag);
    if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
    if (name.includes("memo")) { const inner = unwrap(c.type, depth + 1); return inner ? React.memo(inner, c.compare) : null; }
    return null;
};
const resolved: Record<string, any> = {};
function part(name: string, fallback: any): any {
    if (name in resolved) return resolved[name];
    let real: any = null;
    try { real = unwrap(parts?.[name]); } catch (e) { vendetta.logger.warn?.(`Fakeserver: ${name} unavailable`, e); }
    return resolved[name] = real ?? fallback;
}
const fbText = (p: any) => <RN.Text style={{ color: "#dbdee1", fontSize: p.variant?.startsWith?.("heading") ? 20 : 14, fontWeight: p.variant?.includes?.("bold") || p.variant?.includes?.("semibold") ? "600" : "400" }} selectable={p.selectable}>{p.children}</RN.Text>;
const fbStack = (p: any) => <RN.View style={{ gap: p.spacing ?? 8 }}>{p.children}</RN.View>;
const fbGroup = (p: any) => <RN.View style={{ marginVertical: 8 }}>
    {p.title ? <RN.Text style={{ color: "#949ba4", fontSize: 12, marginBottom: 4, marginHorizontal: 16 }}>{p.title}</RN.Text> : null}
    {p.children}
</RN.View>;
const fbRow = (p: any) => <RN.Pressable onPress={p.onPress} style={{ padding: 14 }}>
    <RN.Text style={{ color: "#f2f3f5", fontSize: 16 }}>{p.label}</RN.Text>
    {p.subLabel ? <RN.Text style={{ color: "#949ba4", fontSize: 12 }}>{p.subLabel}</RN.Text> : null}
</RN.Pressable>;
const fbSwitch = (p: any) => <RN.View style={{ padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
    <RN.View style={{ flex: 1, paddingRight: 8 }}>
        <RN.Text style={{ color: "#f2f3f5", fontSize: 16 }}>{p.label}</RN.Text>
        {p.subLabel ? <RN.Text style={{ color: "#949ba4", fontSize: 12 }}>{p.subLabel}</RN.Text> : null}
    </RN.View>
    <RN.Switch value={!!p.value} onValueChange={p.onValueChange} />
</RN.View>;
const fbInput = (p: any) => <RN.TextInput value={p.value} onChangeText={p.onChange} style={{ color: "#f2f3f5", backgroundColor: "#1e1f22", borderRadius: 8, padding: 10 }} placeholderTextColor="#949ba4" autoCapitalize="none" autoCorrect={false} />;

// Each wrapper picks the real component the first time it is drawn, so a failure never reaches React as a broken element type
function wrap(name: string, fallback: any) {
    const Wrapped = (props: any) => { const C = part(name, fallback); return <C {...props} />; };
    (Wrapped as any).displayName = `Fakeserver${name}`;
    return Wrapped;
}
export const Text: any = wrap("Text", fbText);
export const Stack: any = wrap("Stack", fbStack);
export const TableRowGroup: any = wrap("TableRowGroup", fbGroup);
export const TableRow: any = wrap("TableRow", fbRow);
export const TableSwitchRow: any = wrap("TableSwitchRow", fbSwitch);
export const TextInput: any = wrap("TextInput", fbInput);
export { bunny, React, ReactNative };
