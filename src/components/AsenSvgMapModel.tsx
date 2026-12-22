import React, { useState } from 'react';
import { Volume2, MapPin, Compass, Sparkles, Globe } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { speakText } from '../utils/speech';

interface CountryData {
  id: string;
  name: string;
  group: 'mainland' | 'insular';
  groupName: string;
  color: string;
  hoverColor: string;
  cx: number;
  cy: number;
  features: string;
  description: string;
}

const COUNTRIES: CountryData[] = [
  // Mainland (6)
  {
    id: 'myanmar',
    name: 'เมียนมา',
    group: 'mainland',
    groupName: 'ภาคพื้นแผ่นดินใหญ่ (Mainland)',
    color: '#3b82f6', // blue-500
    hoverColor: '#2563eb',
    cx: 120,
    cy: 140,
    features: 'เขตที่ราบสูงตะวันออก, ลุ่มแม่น้ำอิรวดี, ทิวเขาหิมะตอนเหนือ',
    description: 'ตั้งอยู่ทางตะวันตกเฉียงเหนือสุดของภูมิภาค มีทรัพยากรป่าไม้และอัญมณีอุดมสมบูรณ์'
  },
  {
    id: 'thailand',
    name: 'ไทย',
    group: 'mainland',
    groupName: 'ภาคพื้นแผ่นดินใหญ่ (Mainland)',
    color: '#06b6d4', // cyan-500
    hoverColor: '#0891b2',
    cx: 180,
    cy: 180,
    features: 'ที่ราบลุ่มแม่น้ำเจ้าพระยา, ทิวเขาสลับซับซ้อนทางเหนือ',
    description: 'ตั้งอยู่กึ่งกลางแผ่นดินใหญ่ เป็นศูนย์กลางการคมนาคมและเกษตรกรรมสำคัญ'
  },
  {
    id: 'laos',
    name: 'ลาว',
    group: 'mainland',
    groupName: 'ภาคพื้นแผ่นดินใหญ่ (Mainland)',
    color: '#3b82f6',
    hoverColor: '#2563eb',
    cx: 230,
    cy: 160,
    features: 'พื้นที่ภูเขาสูง, ที่ราบลุ่มแม่น้ำโขง, ไม่มีทางออกสู่ทะเล',
    description: 'ประเทศเพื่อนบ้านที่มีวัฒนธรรมผูกพันกับแม่น้ำโขงและพระพุทธศาสนาอย่างลึกซึ้ง'
  },
  {
    id: 'cambodia',
    name: 'กัมพูชา',
    group: 'mainland',
    groupName: 'ภาคพื้นแผ่นดินใหญ่ (Mainland)',
    color: '#06b6d4',
    hoverColor: '#0891b2',
    cx: 210,
    cy: 230,
    features: 'ที่รอบทะเลสาบเขมร (โตนเลสาบ), ที่ราบลุ่มแม่น้ำโขง',
    description: 'ดินแดนอารยธรรมขอมโบราณ มีมรดกโลกคือนครวัดและนครธม'
  },
  {
    id: 'vietnam',
    name: 'เวียดนาม',
    group: 'mainland',
    groupName: 'ภาคพื้นแผ่นดินใหญ่ (Mainland)',
    color: '#3b82f6',
    hoverColor: '#2563eb',
    cx: 280,
    cy: 170,
    features: 'รูปตัว S ยาว, สามเหลี่ยมปากแม่น้ำแดงและแม่น้ำโขง, ชายฝั่งทะเลยาว',
    description: 'มีชายฝั่งทะเลยาวเหยียด ได้รับอารยธรรมจีนและมีการเติบโตทางเศรษฐกิจรวดเร็ว'
  },
  {
    id: 'malaysia_west',
    name: 'มาเลเซีย (ตะวันตก)',
    group: 'mainland',
    groupName: 'ภาคพื้นแผ่นดินใหญ่ (Mainland)',
    color: '#06b6d4',
    hoverColor: '#0891b2',
    cx: 195,
    cy: 285,
    features: 'คาบสมุทรมาลายู, ช่องแคบมะละกา',
    description: 'ตั้งอยู่บนปลายคาบสมุทร เป็นจุดยุทธศาสตร์การค้าทางทะเลระดับโลก'
  },

  // Insular (5)
  {
    id: 'singapore',
    name: 'สิงคโปร์',
    group: 'insular',
    groupName: 'เกาะและหมู่เกาะ (Insular)',
    color: '#f97316', // orange-500
    hoverColor: '#ea580c',
    cx: 205,
    cy: 320,
    features: 'เกาะขนาดเล็กบริเวณปลายคาบสมุทร, ท่าเรือน้ำลึกระดับโลก',
    description: 'ศูนย์กลางการเงิน การค้า และเทคโนโลยีที่ก้าวหน้าที่สุดแห่งหนึ่งของโลก'
  },
  {
    id: 'brunei',
    name: 'บรูไน',
    group: 'insular',
    groupName: 'เกาะและหมู่เกาะ (Insular)',
    color: '#eab308', // yellow-500
    hoverColor: '#ca8a04',
    cx: 340,
    cy: 280,
    features: 'ชายฝั่งตอนเหนือของเกาะบอร์เนียว, อุดมด้วยน้ำมันดิบ',
    description: 'ประเทศที่มีความมั่งคั่งสูงด้วยทรัพยากรน้ำมันและแก๊สธรรมชาติ ปกครองด้วยระบอบสมบูรณาญาสิทธิราชย์'
  },
  {
    id: 'malaysia_east',
    name: 'มาเลเซีย (ตะวันออก)',
    group: 'insular',
    groupName: 'เกาะและหมู่เกาะ (Insular)',
    color: '#f97316',
    hoverColor: '#ea580c',
    cx: 310,
    cy: 290,
    features: 'รัฐซาบาห์และซาราวักบนเกาะบอร์เนียว',
    description: 'ดินแดนส่วนของมาเลเซียที่ตั้งอยู่บนเกาะบอร์เนียว มีป่าไม้และทรัพยากรอุดมสมบูรณ์'
  },
  {
    id: 'indonesia',
    name: 'อินโดนีเซีย',
    group: 'insular',
    groupName: 'เกาะและหมู่เกาะ (Insular)',
    color: '#eab308',
    hoverColor: '#ca8a04',
    cx: 290,
    cy: 370,
    features: 'หมู่เกาะใหญ่ที่สุดในโลก (สุมาตรา ชวา บอร์เนียว สุลาเวสี ปาปัว)',
    description: 'ประเทศหมู่เกาะขนาดใหญ่ มีประชากรมุสลิมมากที่สุดในโลกและมีความหลากหลายทางวัฒนธรรม'
  },
  {
    id: 'philippines',
    name: 'ฟิลิปปินส์',
    group: 'insular',
    groupName: 'เกาะและหมู่เกาะ (Insular)',
    color: '#f97316',
    hoverColor: '#ea580c',
    cx: 390,
    cy: 160,
    features: 'หมู่เกาะกว่า 7,000 เกาะในมหาสมุทรแปซิฟิก',
    description: 'ได้รับอารยธรรมตะวันตก (สเปนและสหรัฐอเมริกา) อย่างลึกซึ้ง ประชากรส่วนใหญ่นับถือคริสต์ศาสนา'
  },
  {
    id: 'timor_leste',
    name: 'ติมอร์-เลสเต',
    group: 'insular',
    groupName: 'เกาะและหมู่เกาะ (Insular)',
    color: '#eab308',
    hoverColor: '#ca8a04',
    cx: 395,
    cy: 420,
    features: 'เกาะทางตะวันออกสุดของหมู่เกาะอินโดนีเซีย',
    description: 'ประเทศเกิดใหม่ล่าสุดในภูมิภาค ได้รับเอกราชเมื่อพ.ศ. 2545'
  }
];

export const AsenSvgMapModel: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<CountryData>(COUNTRIES[1]); // Default to Thailand
  const [filterMode, setFilterMode] = useState<'all' | 'mainland' | 'insular'>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleSelectCountry = (country: CountryData) => {
    soundManager.playClickSound();
    setSelectedCountry(country);
    speakText(`${country.name}, ${country.groupName}. ${country.description}`);
  };

  const filteredCountries = COUNTRIES.filter(c => {
    if (filterMode === 'mainland') return c.group === 'mainland';
    if (filterMode === 'insular') return c.group === 'insular';
    return true;
  });

  return (
    <div className="my-6 p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl border border-indigo-500/30 shadow-2xl space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/20 px-3.5 py-1 rounded-full border border-indigo-400/30 inline-flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5" />
          Interactive SVG Map Model (แผนที่โต้ตอบ 11 ประเทศ)
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          สำรวจทำเลที่ตั้งและอาณาเขตภูมิภาคอาเซียน
        </h3>
        <p className="text-xs sm:text-sm text-indigo-200 max-w-xl mx-auto">
          คลิกปุ่มกรองด้านบน หรือคลิกเลือกประเทศบนแผนที่เวกเตอร์เพื่อดูข้อมูลเชิงลึก
        </p>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => { soundManager.playClickSound(); setFilterMode('all'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterMode === 'all' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/10 text-indigo-200 hover:bg-white/20'
            }`}
          >
            ทั้งหมด (11 ประเทศ)
          </button>
          <button
            type="button"
            onClick={() => { soundManager.playClickSound(); setFilterMode('mainland'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterMode === 'mainland' ? 'bg-blue-600 text-white shadow-lg' : 'bg-white/10 text-indigo-200 hover:bg-white/20'
            }`}
          >
            ภาคพื้นแผ่นดินใหญ่ (6 ประเทศ)
          </button>
          <button
            type="button"
            onClick={() => { soundManager.playClickSound(); setFilterMode('insular'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterMode === 'insular' ? 'bg-amber-600 text-white shadow-lg' : 'bg-white/10 text-indigo-200 hover:bg-white/20'
            }`}
          >
            เกาะ/หมู่เกาะ (5 ประเทศ)
          </button>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: SVG Map (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950/60 p-4 rounded-2xl border border-slate-800 relative flex flex-col items-center justify-center min-h-[420px]">
          <div className="absolute top-3 left-3 text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            📍 แผนที่เวกเตอร์ภูมิภาคเอเชียตะวันออกเฉียงใต้
          </div>

          <svg viewBox="0 0 500 480" className="w-full h-auto max-h-[420px] drop-shadow-xl select-none">
            {/* Background Map Grid & Compass */}
            <g opacity="0.15" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 4">
              <line x1="100" y1="50" x2="100" y2="450" />
              <line x1="250" y1="50" x2="250" y2="450" />
              <line x1="400" y1="50" x2="400" y2="450" />
              <line x1="50" y1="100" x2="450" y2="100" />
              <line x1="50" y1="250" x2="450" y2="250" />
              <line x1="50" y1="400" x2="450" y2="400" />
            </g>

            {/* Stylized Mainland connecting landmass */}
            <path
              d="M 90 100 Q 150 80 200 110 T 310 140 Q 280 220 220 280 T 170 300 Z"
              fill="#1e293b"
              opacity="0.4"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* Render Country Nodes */}
            {COUNTRIES.map((c) => {
              const isFilteredOut = filterMode !== 'all' && c.group !== filterMode;
              const isSelected = selectedCountry.id === c.id;
              const isHovered = hoveredId === c.id;

              return (
                <g
                  key={c.id}
                  onClick={() => handleSelectCountry(c)}
                  onMouseEnter={() => setHoveredId(c.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="cursor-pointer transition-transform duration-200"
                  style={{ opacity: isFilteredOut ? 0.25 : 1, transform: isHovered || isSelected ? 'scale(1.12)' : 'scale(1)', transformOrigin: `${c.cx}px ${c.cy}px` }}
                >
                  {/* Outer pulse ring if selected */}
                  {isSelected && (
                    <circle
                      cx={c.cx}
                      cy={c.cy}
                      r="22"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                      className="animate-spin-slow"
                    />
                  )}

                  {/* Country Node Circle */}
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={isSelected ? 16 : 13}
                    fill={c.color}
                    stroke="#ffffff"
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all shadow-md"
                  />

                  {/* Country Label */}
                  <text
                    x={c.cx}
                    y={c.cy + 26}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    className="drop-shadow-md pointer-events-none"
                  >
                    {c.name}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="absolute bottom-3 right-3 text-[10px] text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-md border border-slate-800">
            💡 คลิกที่หมุดประเทศเพื่อดูข้อมูล
          </div>
        </div>

        {/* Right Column: Info Panel & Legend (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Selected Country Details Card */}
          <div className="bg-white/10 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-2xl border border-indigo-500/30 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: selectedCountry.color }} />
                <h4 className="font-extrabold text-lg text-white">{selectedCountry.name}</h4>
              </div>
              <button
                type="button"
                onClick={() => handleSelectCountry(selectedCountry)}
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-1.5 text-xs font-bold"
                title="ฟังเสียงอ่าน"
              >
                <Volume2 className="w-4 h-4" />
                <span>ฟังเสียง</span>
              </button>
            </div>

            <div className="space-y-3 text-xs text-indigo-100">
              <div>
                <span className="text-indigo-300 font-semibold uppercase tracking-wider block text-[10px]">กลุ่มพื้นที่ภูมิศาสตร์</span>
                <p className="font-bold text-white text-sm mt-0.5">{selectedCountry.groupName}</p>
              </div>

              <div>
                <span className="text-indigo-300 font-semibold uppercase tracking-wider block text-[10px]">ลักษณะภูมิประเทศเด่น</span>
                <p className="mt-0.5 text-slate-200">{selectedCountry.features}</p>
              </div>

              <div>
                <span className="text-indigo-300 font-semibold uppercase tracking-wider block text-[10px]">รายละเอียดสำคัญ</span>
                <p className="mt-0.5 leading-relaxed text-slate-200">{selectedCountry.description}</p>
              </div>
            </div>
          </div>

          {/* Legend Box */}
          <div className="bg-white/10 dark:bg-slate-800/80 backdrop-blur-md p-5 rounded-2xl border border-slate-700 space-y-3">
            <h5 className="font-bold text-xs uppercase tracking-wider text-slate-300">คำอธิบายสัญลักษณ์ (Legend)</h5>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 bg-blue-500/10 p-2.5 rounded-xl border border-blue-500/30">
                <span className="w-4 h-4 rounded-full bg-blue-500 shrink-0" />
                <div>
                  <p className="font-bold text-white">Mainland</p>
                  <p className="text-[10px] text-blue-200">ภาคพื้นแผ่นดินใหญ่ (6 ประเทศ)</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/30">
                <span className="w-4 h-4 rounded-full bg-amber-500 shrink-0" />
                <div>
                  <p className="font-bold text-white">Insular</p>
                  <p className="text-[10px] text-amber-200">เกาะและหมู่เกาะ (5 ประเทศ)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
