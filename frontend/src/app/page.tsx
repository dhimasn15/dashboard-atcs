import {
  AddCircleLinear,
  CameraBold,
  CloudSunBold,
  DangerTriangleBold,
  FilterBold,
  GPSBold,
  InfoCircleBold,
  LayersMinimalisticBold,
  MinusCircleLinear,
  PlayBold,
  RouteBold,
  SettingsBold,
  PlaybackSpeedBold,
} from "solar-icon-set";

const metricCards = [
  { label: "Total Kendaraan", value: "287.245", note: "↑ 12.5% dari kemarin", icon: RouteBold, color: "blue", noteColor: "text-emerald-400" },
  { label: "Kepadatan Lalu Lintas", value: "Sedang", note: "Indeks 62 / 100", icon: RouteBold, color: "yellow", noteColor: "text-slate-300" },
  { label: "Rata-rata Kecepatan", value: "42 km/h", note: "↓ 5.3% dari kemarin", icon: PlaybackSpeedBold, color: "blue", noteColor: "text-emerald-400" },
  { label: "Insiden Hari Ini", value: "7", note: "↓ 2 dari kemarin", icon: DangerTriangleBold, color: "red", noteColor: "text-red-300" },
];

const cctvPins = [
  { name: "Dago", x: "48%", y: "18%", tone: "green" },
  { name: "Cikapayang", x: "60%", y: "18%", tone: "green" },
  { name: "Surya Sumantri", x: "40%", y: "29%", tone: "green" },
  { name: "Pasteur", x: "58%", y: "40%", tone: "red" },
  { name: "Asia Afr", x: "32%", y: "40%", tone: "yellow" },
  { name: "Cibeunying", x: "70%", y: "36%", tone: "green" },
  { name: "Buah Toha", x: "64%", y: "64%", tone: "yellow" },
  { name: "Banceuy", x: "38%", y: "69%", tone: "yellow" },
  { name: "Soekarno Hatta", x: "50%", y: "83%", tone: "green" },
  { name: "Buah Batu", x: "77%", y: "51%", tone: "yellow" },
];

const intersections = [
  ["Pasteur - Surya Sumantri", "Tinggi", "18 km/h"],
  ["Cihampelas - Tamansari", "Tinggi", "20 km/h"],
  ["Gedebage - Soekarno Hatta", "Sedang", "32 km/h"],
  ["Dago - Diponegoro", "Sedang", "34 km/h"],
  ["Asia Afrika - Banceuy", "Rendah", "48 km/h"],
];

const vehicleComposition = [
  ["Motor", "63%", "181.368", "bg-emerald-400"],
  ["Mobil", "28%", "80.436", "bg-blue-500"],
  ["Truk", "6%", "17.244", "bg-yellow-400"],
  ["Bus", "3%", "8.197", "bg-violet-500"],
];

const incidents = [
  ["Kendaraan Berhenti", "Pasteur - Surya Sumantri", "14:28", "Tinggi", "red"],
  ["Kepadatan Tinggi", "Cihampelas - Tamansari", "14:25", "Sedang", "yellow"],
  ["CCTV Offline", "Gedebage - Soekarno Hatta", "14:20", "Rendah", "blue"],
];

const chartLines = [
  { color: "#4ade80", points: "0,138 44,138 88,128 132,104 176,72 220,44 264,48 308,68 352,60 396,72 440,76 484,84 528,112 572,132" },
  { color: "#3b82f6", points: "0,176 44,170 88,150 132,124 176,98 220,78 264,80 308,92 352,86 396,100 440,106 484,112 528,116 572,138" },
  { color: "#facc15", points: "0,202 44,198 88,192 132,174 176,158 220,150 264,152 308,154 352,156 396,166 440,172 484,176 528,180 572,188" },
  { color: "#8b5cf6", points: "0,220 44,218 88,216 132,214 176,212 220,210 264,211 308,210 352,212 396,211 440,210 484,211 528,212 572,214" },
];

function pinClass(tone: string) {
  if (tone === "red") return "from-red-500 to-red-700 shadow-red-500/50 ring-red-400/30";
  if (tone === "yellow") return "from-yellow-400 to-amber-700 shadow-yellow-500/50 ring-yellow-300/30";
  return "from-emerald-400 to-emerald-700 shadow-emerald-400/50 ring-emerald-300/30";
}

function densityClass(value: string) {
  if (value === "Tinggi") return "bg-red-500/20 text-red-300";
  if (value === "Sedang") return "bg-yellow-500/20 text-yellow-300";
  return "bg-emerald-500/20 text-emerald-300";
}

function incidentIconColor(color: string) {
  if (color === "red") return "text-red-400";
  if (color === "yellow") return "text-yellow-300";
  return "text-blue-300";
}

function GlassPanel({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <section className={`rounded-2xl border border-sky-200/10 bg-[#071728]/82 shadow-2xl shadow-black/30 backdrop-blur-xl ${className}`}>{children}</section>;
}

export default function DashboardPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020915] text-white">
      <div className="relative min-h-screen p-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_38%,rgba(20,184,166,0.18),transparent_24%),radial-gradient(circle_at_80%_18%,rgba(37,99,235,0.18),transparent_28%),linear-gradient(180deg,rgba(2,6,23,0.45),#020915_88%)]" />
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(56,189,248,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />

        <MapStage />

        <div className="relative z-20 grid min-h-[calc(100vh-40px)] grid-cols-1 gap-5 xl:grid-cols-[550px_1fr_500px]">
          <LeftColumn />

          <section className="pointer-events-none relative hidden min-h-[720px] xl:block">
            <HeaderCenter />
            <MapControls />
          </section>

          <RightColumn />
        </div>

        <TopHeader />
        <Timeline />
      </div>
    </main>
  );
}

function TopHeader() {
  return (
    <header className="pointer-events-none absolute left-5 right-5 top-5 z-30 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
      <div className="pointer-events-auto flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-300 via-emerald-500 to-blue-700 shadow-lg shadow-emerald-500/20">
          <span className="text-xs font-black text-white">BDG</span>
        </div>
        <div>
          <h1 className="text-xl font-black tracking-wide">ATCS KOTA BANDUNG</h1>
          <p className="text-sm text-slate-300">Smart Traffic Management System</p>
        </div>
      </div>

      <div className="pointer-events-auto hidden gap-3 lg:flex">
        <GlassPanel className="flex h-16 min-w-80 items-center divide-x divide-white/10 px-6">
          <div className="pr-6">
            <p className="text-xl font-black">14:32:45</p>
            <p className="text-xs text-slate-300">14 Juli 2026, Senin</p>
          </div>
          <div className="flex items-center gap-3 px-6">
            <CloudSunBold className="text-yellow-300" size={32} />
            <div>
              <p className="font-bold">28°C</p>
              <p className="text-xs text-slate-300">Cerah</p>
            </div>
          </div>
        </GlassPanel>
        <GlassPanel className="flex h-16 items-center divide-x divide-white/10 px-6">
          <div className="flex items-center gap-3 pr-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-emerald-400 text-emerald-300" />
            <div>
              <p className="text-xs font-semibold">CCTV Online</p>
              <p className="text-xl font-black">128</p>
            </div>
          </div>
          <div className="flex items-center gap-3 pl-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-red-400 text-red-300" />
            <div>
              <p className="text-xs font-semibold">CCTV Offline</p>
              <p className="text-xl font-black">4</p>
            </div>
          </div>
        </GlassPanel>
      </div>

      <div className="pointer-events-auto flex justify-start gap-3 lg:justify-end">
        <button className="flex h-12 items-center gap-3 rounded-xl border border-sky-200/10 bg-blue-500/15 px-5 text-sm font-bold shadow-xl shadow-black/20 backdrop-blur-xl">
          <FilterBold className="text-blue-300" size={18} />
          Filter Peta
        </button>
        <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-200/10 bg-[#071728]/85 shadow-xl shadow-black/20 backdrop-blur-xl" aria-label="Settings">
          <SettingsBold size={22} />
        </button>
      </div>
    </header>
  );
}

function HeaderCenter() {
  return <div className="absolute inset-x-0 top-24 h-px" />;
}

function LeftColumn() {
  return (
    <aside className="z-20 mt-24 space-y-5 lg:mt-20 xl:pt-16">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {metricCards.map((item) => {
          const Icon = item.icon;
          return (
            <GlassPanel className="p-5" key={item.label}>
              <div className="flex items-center gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-${item.color}-500/15 text-${item.color}-300 shadow-lg`}>
                  <Icon size={32} />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-300">{item.label}</p>
                  <p className={`mt-1 text-2xl font-black ${item.value === "Sedang" ? "text-yellow-300" : "text-white"}`}>{item.value}</p>
                  <p className={`mt-1 text-xs ${item.noteColor}`}>{item.note}</p>
                </div>
              </div>
            </GlassPanel>
          );
        })}
      </div>

      <GlassPanel className="p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-black uppercase">Trend Kendaraan <span className="text-blue-300">(Hari Ini)</span></h2>
          <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-blue-200">Per Jam</button>
        </div>
        <div className="mb-4 flex gap-7 text-xs text-slate-300">
          <Legend color="bg-emerald-400" label="Motor" />
          <Legend color="bg-blue-500" label="Mobil" />
          <Legend color="bg-yellow-400" label="Truk" />
          <Legend color="bg-violet-500" label="Bus" />
        </div>
        <svg className="h-60 w-full overflow-visible" viewBox="0 0 620 240" role="img" aria-label="Vehicle trend chart">
          {[40, 88, 136, 184, 232].map((y) => <line key={y} x1="28" x2="608" y1={y} y2={y} stroke="rgba(148,163,184,0.13)" />)}
          {[0, 1, 2, 3, 4].map((i) => <text key={i} x="0" y={232 - i * 48} fill="#94a3b8" fontSize="12">{i * 2}K</text>)}
          {chartLines.map((line) => (
            <polyline key={line.color} fill="none" points={line.points} stroke={line.color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" transform="translate(32 0)" />
          ))}
          {chartLines.map((line) =>
            line.points.split(" ").map((point, index) => {
              const [x, y] = point.split(",");
              return <circle cx={Number(x) + 32} cy={Number(y)} fill={line.color} key={`${line.color}-${index}`} r="3" />;
            }),
          )}
          {["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"].map((label, index) => (
            <text fill="#94a3b8" fontSize="12" key={label} x={32 + index * 92} y="236">{label}</text>
          ))}
        </svg>
      </GlassPanel>

      <GlassPanel className="p-5">
        <h2 className="mb-5 text-base font-black uppercase">5 Persimpangan Terpadat</h2>
        <div className="grid grid-cols-[36px_1fr_110px_92px] gap-3 px-2 pb-3 text-xs text-slate-400">
          <span />
          <span>Lokasi</span>
          <span>Kepadatan</span>
          <span>Kecepatan</span>
        </div>
        <div className="space-y-3">
          {intersections.map(([name, density, speed], index) => (
            <div className="grid grid-cols-[36px_1fr_110px_92px] items-center gap-3 text-sm" key={name}>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-600/70 font-bold">{index + 1}</span>
              <span className="font-semibold">{name}</span>
              <span className={`w-fit rounded-lg px-3 py-1 text-xs font-bold ${densityClass(density)}`}>{density}</span>
              <span>{speed}</span>
            </div>
          ))}
        </div>
      </GlassPanel>
    </aside>
  );
}

function RightColumn() {
  return (
    <aside className="z-20 mt-0 space-y-5 xl:mt-24 xl:pt-12">
      <GlassPanel className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black uppercase text-blue-200">Live CCTV</h2>
            <p className="mt-2 text-lg font-black">Pasteur - Surya Sumantri</p>
          </div>
          <span className="flex items-center gap-2 text-sm font-bold"><span className="h-3 w-3 rounded-full bg-emerald-400" />Live</span>
        </div>
        <div className="relative h-64 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(34,197,94,0.35)_0_18%,transparent_18%_100%),linear-gradient(20deg,transparent_0_42%,rgba(71,85,105,0.9)_42%_59%,transparent_59%_100%),radial-gradient(circle_at_70%_20%,rgba(148,163,184,0.65),transparent_20%),linear-gradient(#334155,#0f172a)]" />
          <div className="absolute left-[42%] top-0 h-full w-24 skew-x-[-14deg] bg-slate-700/80" />
          {Array.from({ length: 11 }).map((_, i) => <span className="absolute h-5 w-9 rounded bg-slate-200/80 shadow" key={i} style={{ left: `${34 + (i % 4) * 10}%`, top: `${20 + i * 7}%` }} />)}
          <div className="absolute bottom-3 left-4 rounded-lg bg-black/55 px-3 py-2 text-sm">FPS: 30</div>
          <div className="absolute bottom-3 right-4 rounded-lg bg-black/55 px-3 py-2 text-sm">AI Aktif <span className="ml-1 inline-block h-2 w-2 rounded-full bg-emerald-400" /></div>
        </div>
      </GlassPanel>

      <GlassPanel className="p-5">
        <h2 className="mb-4 text-base font-black uppercase">Komposisi Kendaraan <span className="text-slate-300">(Hari Ini)</span></h2>
        <div className="flex items-center gap-8">
          <div className="relative h-48 w-48 rounded-full bg-[conic-gradient(#34d399_0_63%,#3b82f6_63%_91%,#facc15_91%_97%,#8b5cf6_97%_100%)] shadow-[0_0_40px_rgba(52,211,153,0.22)]">
            <div className="absolute inset-11 flex flex-col items-center justify-center rounded-full bg-[#071728]">
              <span className="text-2xl font-black">287.245</span>
              <span className="text-sm text-slate-300">Total</span>
            </div>
          </div>
          <div className="flex-1 space-y-4">
            {vehicleComposition.map(([name, percent, total, color]) => (
              <div className="grid grid-cols-[1fr_48px_78px] items-center gap-4 text-sm" key={name}>
                <span className="flex items-center gap-2"><span className={`h-3 w-3 rounded ${color}`} />{name}</span>
                <span className="font-bold">{percent}</span>
                <span className="text-right text-slate-300">{total}</span>
              </div>
            ))}
          </div>
        </div>
      </GlassPanel>

      <GlassPanel className="p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-black uppercase">Insiden Terbaru</h2>
          <a className="text-sm text-blue-300" href="#">Lihat Semua</a>
        </div>
        <div className="space-y-4">
          {incidents.map(([title, place, time, level, color]) => (
            <div className="grid grid-cols-[38px_1fr_62px] items-center gap-3" key={title}>
              {color === "blue" ? <InfoCircleBold className={incidentIconColor(color)} size={28} /> : <DangerTriangleBold className={incidentIconColor(color)} size={28} />}
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-slate-300">{place}</p>
              </div>
              <div className="text-right text-sm">
                <p>{time}</p>
                <p className={level === "Tinggi" ? "text-red-300" : level === "Sedang" ? "text-yellow-300" : "text-emerald-300"}>{level}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>
    </aside>
  );
}

function MapStage() {
  return (
    <section className="absolute inset-0 z-10 overflow-hidden">
      <div className="absolute inset-x-[22%] bottom-[8%] top-[10%] hidden xl:block">
        <div className="absolute inset-0 rounded-[48px] bg-[radial-gradient(circle_at_52%_48%,rgba(59,130,246,0.2),transparent_34%),radial-gradient(circle_at_50%_50%,rgba(15,23,42,0.15),rgba(2,6,23,0.65)_70%)]" />
        <div className="absolute inset-0 scale-110 rotate-x-[56deg] rotate-z-[-29deg] transform-gpu">
          <div className="absolute inset-[5%] rounded-[52px] bg-[linear-gradient(135deg,rgba(30,41,59,0.88),rgba(15,23,42,0.62)),repeating-linear-gradient(90deg,transparent_0_58px,rgba(56,189,248,0.1)_58px_61px),repeating-linear-gradient(0deg,transparent_0_58px,rgba(56,189,248,0.08)_58px_61px)] shadow-[0_70px_160px_rgba(0,0,0,0.72)]" />
          <Road className="left-[13%] top-[50%] h-8 w-[76%] -rotate-3 bg-emerald-400 shadow-emerald-400/70" />
          <Road className="left-[20%] top-[62%] h-8 w-[65%] rotate-12 bg-emerald-400 shadow-emerald-400/70" />
          <Road className="left-[22%] top-[31%] h-8 w-[58%] rotate-[33deg] bg-yellow-300 shadow-yellow-300/70" />
          <Road className="left-[43%] top-[18%] h-8 w-[46%] rotate-[86deg] bg-emerald-400 shadow-emerald-400/70" />
          <Road className="left-[52%] top-[30%] h-8 w-[38%] rotate-[84deg] bg-red-400 shadow-red-400/80" />
          <Road className="left-[25%] top-[42%] h-8 w-[33%] rotate-[70deg] bg-red-400 shadow-red-400/80" />
          <Road className="left-[34%] top-[75%] h-8 w-[36%] -rotate-[24deg] bg-emerald-400 shadow-emerald-400/70" />
          {Array.from({ length: 58 }).map((_, index) => {
            const left = 8 + (index % 12) * 7.4;
            const top = 12 + Math.floor(index / 12) * 16;
            const height = 26 + (index % 5) * 15;
            return <div className="absolute rounded-md border border-sky-200/10 bg-gradient-to-br from-slate-500/45 to-slate-950/80 shadow-[14px_16px_24px_rgba(0,0,0,0.36)]" key={index} style={{ height, left: `${left}%`, top: `${top}%`, width: `${3.6 + (index % 3) * 1.3}%` }} />;
          })}
        </div>
        {cctvPins.map((pin) => <CctvPin key={pin.name} {...pin} />)}
      </div>
    </section>
  );
}

function Road({ className }: { className: string }) {
  return <div className={`absolute rounded-full opacity-80 blur-[1px] shadow-[0_0_24px_currentColor] ${className}`} />;
}

function CctvPin({ name, x, y, tone }: { name: string; x: string; y: string; tone: string }) {
  return (
    <div className="absolute z-20" style={{ left: x, top: y }}>
      <div className="relative -translate-x-1/2 -translate-y-1/2">
        <span className={`absolute left-1/2 top-12 h-5 w-5 -translate-x-1/2 rounded-full bg-white/80 blur-md ${tone === "red" ? "shadow-red-400" : tone === "yellow" ? "shadow-yellow-300" : "shadow-emerald-300"}`} />
        <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-2xl ring-8 ${pinClass(tone)}`}>
          <CameraBold size={25} />
        </div>
        <div className={`mx-auto h-8 w-1.5 bg-gradient-to-b ${tone === "red" ? "from-red-400" : tone === "yellow" ? "from-yellow-300" : "from-emerald-300"} to-transparent`} />
        <div className="absolute left-12 top-2 whitespace-nowrap rounded-full bg-slate-950/70 px-3 py-1 text-xs font-bold shadow-lg backdrop-blur-md">{name}</div>
      </div>
    </div>
  );
}

function MapControls() {
  return (
    <div className="pointer-events-auto absolute bottom-24 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4">
      <button className="h-14 rounded-2xl bg-blue-600 px-5 text-xl font-black shadow-2xl shadow-blue-600/40">3D</button>
      <button className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#071728]/80 backdrop-blur-xl"><LayersMinimalisticBold size={24} /></button>
      <button className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#071728]/80 backdrop-blur-xl"><GPSBold className="text-blue-300" size={24} /></button>
      <div className="flex overflow-hidden rounded-2xl border border-white/10 bg-[#071728]/80 backdrop-blur-xl">
        <button className="flex h-14 w-14 items-center justify-center border-r border-white/10"><MinusCircleLinear size={24} /></button>
        <button className="flex h-14 w-14 items-center justify-center"><AddCircleLinear size={24} /></button>
      </div>
    </div>
  );
}

function Timeline() {
  return (
    <GlassPanel className="absolute bottom-5 left-5 right-5 z-30 hidden p-5 xl:block xl:right-[520px]">
      <h2 className="mb-4 text-sm font-black uppercase">Timeline Kepadatan</h2>
      <div className="flex items-center gap-7">
        <button className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-500/25 text-blue-200 shadow-[0_0_26px_rgba(59,130,246,0.55)]"><PlayBold size={26} /></button>
        <div className="flex-1">
          <div className="relative h-4 overflow-hidden rounded-full bg-slate-800">
            <div className="absolute inset-y-0 left-0 w-[78%] rounded-full bg-gradient-to-r from-emerald-400 via-yellow-400 to-red-500" />
            <div className="absolute left-[73%] top-1/2 h-7 w-3 -translate-y-1/2 rounded-full bg-white shadow-lg" />
            <span className="absolute left-[72%] -top-9 rounded-md bg-slate-950 px-2 py-1 text-xs">14:30</span>
          </div>
          <div className="mt-4 grid grid-cols-6 text-sm text-slate-300">
            <span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>20:00</span><span className="text-right">24:00</span>
          </div>
        </div>
        <span className="rounded-full bg-blue-600 px-4 py-1 text-sm font-black shadow-lg shadow-blue-500/40">Live</span>
      </div>
    </GlassPanel>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return <span className="flex items-center gap-2"><span className={`h-2.5 w-3 rounded ${color}`} />{label}</span>;
}
