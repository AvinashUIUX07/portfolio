import type { ReactNode } from "react";
import Image from "next/image";
import type { Photo as PhotoData, VisualKind } from "../content";

const INK = "#1b1b27";
const LINE = "#e6e7ef";

function Bar({ x, y, w, h = 5, fill = "#c9cbd8" }: { x: number; y: number; w: number; h?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 6)} fill={fill} />;
}

function Label({ x, y, size = 10, fill = INK, weight = 700, anchor, children }: {
  x: number; y: number; size?: number; fill?: string; weight?: number; anchor?: "middle" | "end"; children: ReactNode;
}) {
  return <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor}>{children}</text>;
}

type Screen = "list" | "upload" | "home" | "chat" | "listing" | "filters" | "grid";

/** One 122 x 262 phone. */
function Phone({ x, y, screen, accent, opacity = 1 }: { x: number; y: number; screen: Screen; accent: string; opacity?: number }) {
  const soft = `${accent}22`;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <rect width="122" height="262" rx="15" fill="#15151a" />
      <rect x="3" y="3" width="116" height="256" rx="12" fill="#fff" />
      <circle cx="61" cy="11" r="3" fill="#15151a" />
      <Label x={11} y={14} size={6}>9:41</Label>
      {screen === "list" && <>
        <Label x={11} y={33} size={9}>Products</Label>
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(9 ${42 + i * 45})`}>
          <rect width="104" height="39" rx="5" fill="#f7f7fb" />
          <rect x="5" y="5" width="28" height="29" rx="4" fill={["#ffd27a", "#ffb3a8", "#a9d8c4", "#b8c4ff"][i]} />
          <Bar x={39} y={8} w={42} fill={INK} /><Bar x={39} y={18} w={28} /><Bar x={39} y={28} w={20} />
          <rect x="84" y="24" width="14" height="8" rx="4" fill={i % 2 ? "#d5d7e0" : "#23b26d"} />
          <circle cx={i % 2 ? 88 : 94} cy="28" r="3" fill="#fff" />
        </g>)}
        <rect x="9" y="229" width="104" height="20" rx="5" fill={accent} /><Label x={61} y={242} size={7} fill="#fff" anchor="middle">Add product</Label>
      </>}
      {screen === "upload" && <>
        <Label x={11} y={33} size={9}>Add Product</Label>
        <path d="M18 48h86" stroke={LINE} strokeWidth="2" /><path d="M18 48h30" stroke={accent} strokeWidth="2" />
        {[18, 47, 76, 104].map((cx, i) => <circle key={cx} cx={cx} cy="48" r="4" fill={i < 2 ? accent : "#d5d7e0"} />)}
        <rect x="9" y="62" width="104" height="66" rx="6" fill="#f7f7fb" stroke="#d9dbe6" strokeDasharray="3 3" />
        <path d="M61 98V82m-7 7 7-7 7 7" stroke={accent} strokeWidth="2.500" fill="none" />
        <rect x="42" y="106" width="38" height="13" rx="4" fill={accent} /><Label x={61} y={115} size={6} fill="#fff" anchor="middle">Browse</Label>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(9 ${138 + i * 29})`}>
          <rect width="22" height="22" rx="4" fill={["#cfd3dc", "#b7a7a0", "#6fbf8f"][i]} />
          <Bar x={28} y={4} w={34} fill={INK} /><Bar x={28} y={13} w={22} /><rect x="78" y="5" width="26" height="12" rx="3" fill={soft} />
        </g>)}
        <rect x="9" y="229" width="104" height="20" rx="5" fill={accent} /><Label x={61} y={242} size={7} fill="#fff" anchor="middle">NEXT</Label>
      </>}
      {screen === "home" && <>
        <circle cx="16" cy="31" r="6" fill={accent} /><Label x={26} y={34} size={8}>Hello there!</Label>
        <rect x="9" y="45" width="104" height="82" rx="6" fill={soft} />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(18 ${57 + i * 19})`}>
          <circle r="4" fill={i < 3 ? accent : "#d5d7e0"} /><Bar x={10} y={-4} w={46} fill={INK} h={4} /><Bar x={10} y={3} w={64} h={3} />
        </g>)}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(9 ${137 + i * 25})`}>
          <rect width="104" height="20" rx="4" fill="#f7f7fb" /><rect x="6" y="5" width="10" height="10" rx="2" fill={["#f6b82e", "#3e63f5", "#23b26d"][i]} /><Bar x={23} y={8} w={46} />
        </g>)}
        <path d="M3 222h116" stroke={LINE} />
        {[20, 47, 75, 102].map((cx, i) => <circle key={cx} cx={cx} cy="236" r="5" fill={i ? "#d5d7e0" : accent} />)}
      </>}
      {screen === "chat" && <>
        <Label x={11} y={33} size={9}>Support</Label>
        {[[9, 44, 70], [43, 80, 70], [9, 116, 58], [35, 152, 78]].map(([bx, by, w], i) => <g key={by}>
          <rect x={bx} y={by} width={w} height="29" rx="7" fill={i % 2 ? accent : "#f0f1f6"} />
          <Bar x={bx + 8} y={by + 8} w={w - 20} h={4} fill={i % 2 ? "#ffffffcc" : "#b9bccb"} /><Bar x={bx + 8} y={by + 17} w={w - 34} h={4} fill={i % 2 ? "#ffffff99" : "#d0d2dd"} />
        </g>)}
        <rect x="9" y="229" width="104" height="20" rx="10" fill="#f0f1f6" /><circle cx="103" cy="239" r="7" fill={accent} />
      </>}
      {screen === "listing" && <>
        <rect x="3" y="20" width="116" height="88" fill="#a8cdf0" /><path d="M3 88h116v20H3z" fill="#4ea3b8" />
        <path d="M14 58h62v30H14zM52 42h56v18H52zM76 60h28v28H76z" fill="#fff" /><path d="M20 64h20v18H20zM45 64h24v18H45zM58 47h42v9H58zM81 66h18v18H81z" fill="#53657a" />
        <Label x={11} y={123} size={8}>2 Bed Apartment</Label><Bar x={11} y={130} w={56} /><Label x={111} y={123} size={8} anchor="end" fill={accent}>$900</Label>
        {[0, 1, 2].map((i) => <rect key={i} x={11 + i * 34} y="143" width="30" height="14" rx="4" fill="#f0f1f6" />)}
        <Label x={11} y={175} size={7}>Property details</Label>{[0, 1, 2].map((i) => <Bar key={i} x={11} y={183 + i * 11} w={76 - i * 12} />)}
        <rect x="9" y="229" width="49" height="20" rx="5" fill="#fff" stroke={accent} /><rect x="64" y="229" width="49" height="20" rx="5" fill={accent} />
        <Label x={33} y={242} size={6} fill={accent} anchor="middle">Contact</Label><Label x={88} y={242} size={6} fill="#fff" anchor="middle">Visit</Label>
      </>}
      {screen === "filters" && <>
        <Label x={11} y={33} size={9}>Filters</Label>
        <rect x="9" y="42" width="104" height="18" rx="9" fill="#f0f1f6" /><rect x="9" y="42" width="38" height="18" rx="9" fill={soft} /><Label x={28} y={54} size={7} fill={accent} anchor="middle">Rent</Label>
        <Label x={11} y={78} size={7}>Search area</Label><rect x="9" y="84" width="104" height="19" rx="9" fill="#fff" stroke={accent} />
        <Label x={11} y={122} size={7}>Budget range</Label><path d="M14 138h94" stroke={LINE} strokeWidth="3" /><path d="M38 138h42" stroke={accent} strokeWidth="3" />
        {[38, 80].map((cx) => <circle key={cx} cx={cx} cy="138" r="5" fill="#fff" stroke={accent} strokeWidth="2" />)}
        <Label x={11} y={164} size={7}>Safety</Label>{[0, 1, 2].map((i) => <rect key={i} x="9" y={171 + i * 17} width={74 - i * 9} height="13" rx="4" fill={soft} />)}
        <rect x="9" y="229" width="104" height="20" rx="5" fill={accent} /><Label x={61} y={242} size={7} fill="#fff" anchor="middle">Show results</Label>
      </>}
      {screen === "grid" && <>
        <rect x="3" y="20" width="116" height="62" fill={accent} /><Label x={11} y={38} size={9} fill="#fff">Discover</Label><rect x="11" y="46" width="100" height="16" rx="8" fill="#fff" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={22 + i * 26} cy="98" r="9" fill={["#ffe0b8", "#d7e4ff", "#ffd5dd", "#d6f3e2"][i]} />)}
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${9 + (i % 2) * 54} ${116 + (i > 1 ? 68 : 0)})`}>
          <rect width="50" height="62" rx="5" fill="#f7f7fb" /><rect width="50" height="38" rx="5" fill={["#f6c667", "#8fb4ff", "#ff9db0", "#8fd6b2"][i]} /><circle cx="25" cy="19" r="10" fill="#fff" opacity=".7" /><Bar x={5} y={44} w={32} fill={INK} h={4} /><Bar x={5} y={53} w={20} h={4} />
        </g>)}
      </>}
    </g>
  );
}

function PhoneWall({ accent, screens, fade }: { accent: string; screens: Screen[]; fade?: boolean }) {
  const tops = [-72, 16, -178, -96, -10];
  return <>
    {tops.flatMap((top, col) => [0, 1, 2].map((row) => (
      <Phone key={`${col}-${row}`} x={-22 + col * 148} y={top + row * 284} accent={accent}
        screen={screens[(col * 2 + row) % screens.length]}
        opacity={fade && !((col === 1 || col === 2 || col === 3) && row < 2) ? 0.3 : 1} />
    )))}
  </>;
}

function Dashboard({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const p = "#6a2cf0";
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect width="480" height="300" rx="12" fill="#fff" />
      <rect x="14" y="16" width="26" height="26" rx="7" fill={p} /><Label x={48} y={33} size={11}>Workspace</Label>
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{i === 0 && <rect x="12" y="58" width="96" height="22" rx="6" fill={INK} />}<Bar x={36} y={66 + i * 28} w={50} fill={i ? "#c9cbd8" : "#fff"} /><circle cx="24" cy={69 + i * 28} r="4" fill={i ? "#c9cbd8" : "#fff"} /></g>)}
      <path d="M120 0v300" stroke={LINE} /><Label x={136} y={34} size={15}>Good evening, team!</Label>
      <g transform="translate(136 52)">
        <rect width="196" height="108" rx="10" fill="#f8f7fd" /><Label x={12} y={22} size={10}>Income</Label><Label x={12} y={56} size={20}>$48,200</Label><Bar x={12} y={70} w={54} fill="#23b26d" />
        {[34, 52, 28, 64, 44].map((h, i) => <rect key={i} x={98 + i * 19} y={94 - h} width="13" height={h} rx="3" fill={i === 3 ? p : "#d7cbfb"} />)}
      </g>
      <g transform="translate(344 52)">
        <rect width="122" height="108" rx="10" fill="#f8f7fd" /><Label x={12} y={22} size={10}>Progress</Label>
        <path d="M25 84a36 36 0 0 1 72 0" fill="none" stroke="#e3dcfa" strokeWidth="13" /><path d="M25 84a36 36 0 0 1 58-28" fill="none" stroke={p} strokeWidth="13" /><Label x={61} y={82} size={14} anchor="middle">75%</Label>
      </g>
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${136 + i * 112} 172)`}>
        <rect width="106" height="112" rx="10" fill="#f8f7fd" /><Label x={12} y={22} size={10}>{["Tasks", "Team", "Meetings"][i]}</Label>
        <Label x={12} y={50} size={18}>{["12/40", "8", "3"][i]}</Label>{[0, 1, 2].map((j) => <Bar key={j} x={12} y={64 + j * 14} w={76 - j * 16} fill={j ? "#dcdde6" : p} />)}
      </g>)}
    </g>
  );
}

function DarkSite({ x, y, w, h, small }: { x: number; y: number; w: number; h: number; small?: boolean }) {
  const cx = small ? w / 2 : w * 0.76;
  const cy = small ? h * 0.62 : h * 0.36;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx="12" fill="#050507" stroke="#fff" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={w * 0.2} fill="#5c2382" opacity=".5" /><circle cx={cx} cy={cy - 18} r={w * 0.075} fill="#cda184" />
      <path d={`M${cx - w * 0.15} ${cy + 46}c0-54 ${w * 0.3}-54 ${w * 0.3} 0z`} fill="#24242e" />
      <rect x={w - 54} y="12" width="40" height="13" rx="3" fill="#22e9dc" /><Bar x={14} y={16} w={40} fill="#fff" />
      <Label x={16} y={54} size={small ? 12 : 15} fill="#fff">Hello, I solve</Label><Label x={16} y={small ? 70 : 74} size={small ? 12 : 15} fill="#22e9dc">pixel puzzles.</Label>
      {!small && <><Bar x={16} y={88} w={w * 0.36} fill="#55555f" /><Bar x={16} y={99} w={w * 0.28} fill="#55555f" /><rect x="16" y="116" width="62" height="16" rx="3" fill="#22e9dc" />
        <rect y={h * 0.62} width={w} height="24" fill="#1a1a20" />{[0, 1, 2, 3].map((i) => <Label key={i} x={w * (0.16 + i * 0.22)} y={h * 0.86} size={14} fill="#22e9dc" anchor="middle">{["3+", "6+", "2+", "1"][i]}</Label>)}</>}
    </g>
  );
}

function Browser({ x, y, w, h, bar = "#fff", children }: { x: number; y: number; w: number; h: number; bar?: string; children?: ReactNode }) {
  return <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx="10" fill={bar} stroke={LINE} />{children}</g>;
}

const art: Record<VisualKind, () => ReactNode> = {
  seller: () => <PhoneWall accent="#8b1fd6" screens={["list", "upload", "home", "chat"]} />,
  homes: () => <PhoneWall accent="#1c35d8" screens={["filters", "listing", "home"]} fade />,
  shop: () => <PhoneWall accent="#1b78b8" screens={["grid", "list", "chat"]} />,
  dashboard: () => <><Dashboard x={34} y={28} /><g><rect x="256" y="172" width="396" height="224" rx="12" fill="#101014" /><Dashboard x={266} y={182} scale={0.784} /><path d="M218 396h472l-20 18H238z" fill="#3b3e47" /></g></>,
  darksite: () => <><DarkSite x={136} y={28} w={356} h={400} /><DarkSite x={34} y={146} w={122} h={290} small /><DarkSite x={376} y={152} w={270} h={290} /></>,
  system: () => <>
    <Browser x={176} y={12} w={324} h={210}><Label x={162} y={40} size={15} anchor="middle">Badge</Label>{Array.from({ length: 36 }, (_, i) => <rect key={i} x={24 + (i % 9) * 31} y={64 + Math.floor(i / 9) * 26} width="24" height="11" rx="5" fill={["#2447f0", "#8b1fd6", "#23b26d", "#e5a50a", "#e0314b", "#777"][i % 6]} opacity={1 - Math.floor(i / 9) * 0.2} />)}</Browser>
    <Browser x={28} y={62} w={170} h={250}><Label x={85} y={34} size={15} anchor="middle">Grid</Label>{[0, 1, 2, 3].map((i) => <rect key={i} x={24 + i * 32} y="62" width="25" height="170" fill="#f9d9f2" />)}</Browser>
    <Browser x={386} y={102} w={260} h={200}><Label x={130} y={34} size={15} anchor="middle">Typography</Label><Label x={26} y={92} size={42}>Aa</Label>{[0, 1, 2, 3].map((i) => <Bar key={i} x={100} y={66 + i * 24} w={126 - i * 20} h={12 - i * 2} />)}</Browser>
    <Browser x={112} y={206} w={336} h={214}><Label x={22} y={34} size={15}>Color palette</Label>{["#23b26d", "#2447f0", "#8b1fd6", "#e0314b", "#e5a50a", "#333"].map((c, r) => <g key={c}>{[1, 0.8, 0.6, 0.4, 0.25, 0.12].map((o, i) => <rect key={o} x={22 + i * 49} y={52 + r * 24} width="47" height="19" fill={c} opacity={o} />)}</g>)}</Browser>
    <Browser x={430} y={262} w={240} h={170}><Label x={22} y={34} size={15}>Input Fields</Label>{[0, 1, 2, 3].map((i) => <rect key={i} x={22 + (i % 2) * 102} y={54 + Math.floor(i / 2) * 44} width="92" height="28" rx="5" fill="#fff" stroke={i === 1 ? "#2447f0" : i === 2 ? "#e0314b" : "#d5d7e0"} />)}</Browser>
  </>,
  animation: () => <>
    <rect width="676" height="420" fill="#0b0b0d" /><rect y="26" width="122" height="394" fill="#17171b" /><rect x="554" y="26" width="122" height="394" fill="#17171b" /><rect y="26" width="122" height="15" fill="#22bdf0" />
    {Array.from({ length: 13 }, (_, i) => <Bar key={i} x={14 + (i % 3) * 9} y={56 + i * 21} w={56} fill="#4c4c55" />)}{Array.from({ length: 11 }, (_, i) => <g key={i}><rect x="566" y={56 + i * 25} width="10" height="10" fill={["#2447f0", "#fff", "#8be32d", "#ffd23c"][i % 4]} /><Bar x={584} y={58 + i * 25} w={54} fill="#4c4c55" /></g>)}
    <rect x="216" y="92" width="244" height="236" fill="#dff5ff" /><path d="M216 290q60-26 122-6t122-8v52H216z" fill="#7be32d" />
    <g className="walker" strokeLinecap="round" fill="none"><path className="leg-a" d="M338 226v66h11" stroke="#1b1b27" strokeWidth="15" /><path className="leg-b" d="M338 226v66h11" stroke="#1b1b27" strokeWidth="15" /><path d="M338 176v46" stroke="#20c4dc" strokeWidth="34" /><path className="leg-b" d="M338 176v44" stroke="#ffd23c" strokeWidth="10" /><circle cx="340" cy="136" r="21" fill="#ffd23c" /><path d="M319 128q18-24 42 0h10" stroke="#e0314b" strokeWidth="8" /></g>
    <path d="M122 360h432" stroke="#333" />{[0, 1, 2].map((i) => <rect key={i} x={150 + i * 90} y={372 + i * 14} width={120} height="6" rx="3" fill="#22bdf0" opacity={1 - i * 0.25} />)}
  </>,
  prototype: () => <>
    <rect width="676" height="420" fill="#dcdfe6" /><rect width="112" height="420" fill="#fff" /><rect x="574" width="102" height="420" fill="#fff" />{Array.from({ length: 15 }, (_, i) => <Bar key={i} x={14 + (i % 4) * 6} y={24 + i * 25} w={56} />)}
    <Phone x={150} y={72} screen="grid" accent="#1b1b27" /><Phone x={292} y={118} screen="list" accent="#1b1b27" /><Phone x={434} y={72} screen="upload" accent="#1b1b27" />
    <path d="M272 180q10 60 20 60M414 240q10-60 20-60" stroke="#2f7bff" strokeWidth="2" fill="none" />{Array.from({ length: 6 }, (_, i) => <rect key={i} x="586" y={26 + i * 44} width="76" height="28" rx="4" fill={i === 1 ? "#1b1b27" : "#f0f1f6"} />)}
  </>,
  website: () => <>
    <Browser x={24} y={40} w={330} h={220}><Label x={165} y={32} size={16} fill="#1c6ff0" anchor="middle">Design Philosophy</Label>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={18 + i * 76} y="58" width="66" height="70" rx="8" fill="#f4f8ff" /><circle cx={51 + i * 76} cy="80" r="10" fill={["#1c6ff0", "#f6b82e", "#23b26d", "#8b5cf6"][i]} /></g>)}</Browser>
    <Browser x={386} y={66} w={266} h={200} bar="#1c62e8"><Label x={133} y={32} size={14} fill="#fff" anchor="middle">Impact</Label>{["25+", "100+", "50+", "10+"].map((n, i) => <g key={n}><rect x={14 + i * 61} y="52" width="54" height="58" rx="7" fill="#4b88ff" /><Label x={41 + i * 61} y={86} size={14} fill="#fff" anchor="middle">{n}</Label></g>)}</Browser>
    <Browser x={136} y={152} w={330} h={240}><circle cx="165" cy="50" r="30" fill="#1c8ff0" /><circle cx="165" cy="54" r="23" fill="#fff" /><circle cx="157" cy="47" r="4" fill={INK} /><circle cx="173" cy="47" r="4" fill={INK} /><path d="M153 62q12 12 24 0" stroke={INK} fill="none" strokeWidth="2" /><Label x={165} y={116} size={26} fill="#1c6ff0" anchor="middle">Your Name</Label><Label x={165} y={140} size={14} anchor="middle">Product Designer</Label><rect x="70" y="170" width="88" height="26" rx="13" fill="#1c6ff0" /><rect x="172" y="170" width="88" height="26" rx="13" fill="#fff" stroke="#1c6ff0" /></Browser>
    <Browser x={24} y={296} w={220} h={150} bar="#101c3c"><Label x={110} y={34} size={14} fill="#fff" anchor="middle">Let’s Connect</Label>{[0, 1, 2].map((i) => <Bar key={i} x={24} y={54 + i * 22} w={170} h={14} fill="#26375f" />)}</Browser>
  </>,
  verify: () => <>
    {[{ x: 26, y: 88, t: "Verify Your Phone" }, { x: 442, y: 60, t: "You’re All Set" }, { x: 172, y: 32, t: "Let’s Get Verified" }, { x: 452, y: 250, t: "Add Signature" }].map((c, i) => <Browser key={c.t} x={c.x} y={c.y} w={i === 2 ? 300 : 206} h={i === 2 ? 360 : 260}>
      <path d={`M${i === 2 ? 150 : 103} 20l15 6v12q0 12-15 18-15-6-15-18V26z`} fill="#eaf0ff" stroke="#2447f0" strokeWidth="2" /><Label x={i === 2 ? 150 : 103} y={82} size={i === 2 ? 18 : 13} anchor="middle">{c.t}</Label>
      {[0, 1, 2, 3].map((j) => <g key={j}><rect x="22" y={104 + j * 48} width={i === 2 ? 256 : 162} height="38" rx="6" fill="#f7f8fc" /><circle cx="42" cy={123 + j * 48} r="8" fill="#cbd6ff" /><Bar x={60} y={115 + j * 48} w={90} fill={INK} /><Bar x={60} y={127 + j * 48} w={70} /></g>)}
      {i === 2 && <><rect x="22" y="310" width="256" height="30" rx="6" fill="#2447f0" /><Label x={150} y={329} size={11} fill="#fff" anchor="middle">Start Verification</Label></>}
    </Browser>)}
  </>,
};

export function Visual({ kind, image, alt, wide }: { kind: VisualKind; image?: string; alt: string; wide?: boolean }) {
  if (image) return <div className="visual"><Image src={image} alt={alt} fill sizes={wide ? "100vw" : "(max-width: 809px) 100vw, 50vw"} /></div>;
  return <div className="visual"><svg viewBox="0 0 676 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="676" height="420" fill="#f7f7fc" />{art[kind]()}</svg></div>;
}

const scenes = [
  ["#e9c79c", "#b8733e", "#2a2d3d"], ["#a9c4e8", "#4a6fb0", "#1d2438"], ["#f0b9a0", "#c2533f", "#2c1f2b"],
  ["#b9d6c2", "#4c8a6c", "#1c2e2a"], ["#cfc0ee", "#6d51bd", "#241c3d"],
];

/** Illustrated stand-in for an event photo until a real one is supplied. */
export function Photo({ photo, seed, sizes }: { photo: PhotoData; seed: number; sizes: string }) {
  if (photo.image) return <Image src={photo.image} alt={photo.alt} fill sizes={sizes} />;
  const [wall, floor, dark] = scenes[seed % scenes.length];
  const skin = ["#8d5a3c", "#c68d65", "#a56f4a", "#e0ac84"];
  const people = 3 + (seed % 3);
  return (
    <svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="280" fill={wall} /><path d="M0 210h400v70H0z" fill={floor} />
      {seed % 2 ? <rect x="110" y="34" width="180" height="100" rx="4" fill="#fff" opacity=".8" /> : [30, 160, 290].map((x) => <rect key={x} x={x} y="24" width="84" height="116" fill="#fff" opacity=".38" />)}
      {[90, 200, 310].map((x) => <circle key={x} cx={x} cy="10" r="7" fill="#fff" opacity=".85" />)}
      {Array.from({ length: people }, (_, i) => {
        const x = (400 / people) * (i + 0.5);
        const y = 146 + ((i + seed) % 2) * 16;
        return <g key={i}><path d={`M${x - 40} 280v-50q0-44 40-44t40 44v50z`} fill={(i + seed) % 3 ? dark : "#f4f1ea"} /><rect x={x - 8} y={y + 16} width="16" height="30" fill={skin[(i + seed) % 4]} /><circle cx={x} cy={y} r="23" fill={skin[(i + seed) % 4]} /><path d={`M${x - 25} ${y}q0-29 25-29t25 29q-12-14-28-12-14 0-22 12z`} fill="#1a1517" /></g>;
      })}
    </svg>
  );
}

export function Portrait({ src, alt, sizes }: { src?: string; alt: string; sizes: string }) {
  if (src) return <Image src={src} alt={alt} fill sizes={sizes} />;
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="400" fill="#4c66f6" /><circle cx="200" cy="330" r="230" fill="#8d9dfb" /><circle cx="90" cy="370" r="90" fill="#c3cbff" /><circle cx="320" cy="370" r="100" fill="#c3cbff" />
      {[[70, 90], [330, 150], [110, 180]].map(([x, y]) => <path key={x} d={`M${x} ${y - 14}q2 12 14 14-12 2-14 14-2-12-14-14 12-2 14-14z`} fill="#fff" />)}
      <path d="M70 400q0-120 130-120t130 120z" fill="#15151d" /><path d="M170 240h60v55q-30 30-60 0z" fill="#b97d58" /><rect x="142" y="112" width="116" height="150" rx="56" fill="#c98f69" />
      <path d="M134 172q-12-88 66-88t66 88q-14-32-40-36-46 12-74-4-14 12-18 40z" fill="#17131a" />
    </svg>
  );
}
