import { ArrowDown } from 'lucide-react';
import populationRaw from '../data/population.json';
import researchRaw from '../data/research.json';
import { PopulationData, ResearchData, SEMANTIC_COLORS } from '../types/data';
import { useReducedMotion } from '../hooks/useReducedMotion';

const population = populationRaw as PopulationData;
const research = researchRaw as ResearchData;

export function Chapter01Hero() {
  const reducedMotion = useReducedMotion();

  const handleExplore = () => {
    const target = document.getElementById('chapter-02');
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  // Build normalized polyline coordinates directly from population.json (2015–2025)
  const births = population.births;
  const maxCount = Math.max(...births.map((b) => b.count));
  const minCount = Math.min(...births.map((b) => b.count));
  const range = maxCount - minCount || 1;

  const curvePoints = births
    .map((item, idx) => {
      const x = 60 + (idx / (births.length - 1)) * 1080;
      const normalized = (item.count - minCount) / range;
      const y = 390 - normalized * 240;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  const firstBirth = births[0];
  const lastBirth = births[births.length - 1];

  return (
    <section
      id="chapter-01"
      className="relative min-h-[100svh] flex flex-col justify-between paper-grain pt-20 sm:pt-24 pb-10 sm:pb-14 overflow-hidden border-b border-[#D8D2C7]"
    >
      {/* Subtle geometric editorial data-line backdrop derived from 2015–2025 birth trajectory */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <svg
          viewBox="0 0 1200 540"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-75"
        >
          {/* Editorial horizontal measure hairlines */}
          <line x1="0" y1="150" x2="1200" y2="150" stroke="#D8D2C7" strokeWidth="0.75" strokeDasharray="3 6" />
          <line x1="0" y1="270" x2="1200" y2="270" stroke="#D8D2C7" strokeWidth="0.75" strokeDasharray="3 6" />
          <line x1="0" y1="390" x2="1200" y2="390" stroke="#D8D2C7" strokeWidth="0.75" strokeDasharray="3 6" />

          {/* Secondary subtle parallel contour lines */}
          <polyline
            fill="none"
            stroke="#508BA2"
            strokeOpacity="0.14"
            strokeWidth="1"
            points={curvePoints}
            transform="translate(0, -24)"
          />
          <polyline
            fill="none"
            stroke="#CE8351"
            strokeOpacity="0.16"
            strokeWidth="1"
            points={curvePoints}
            transform="translate(0, 26)"
          />
          <polyline
            fill="none"
            stroke="#202522"
            strokeOpacity="0.18"
            strokeWidth="1.25"
            points={curvePoints}
          />

          {/* Subtle year tick nodes along the editorial line */}
          {births.map((item, idx) => {
            const x = 60 + (idx / (births.length - 1)) * 1080;
            const normalized = (item.count - minCount) / range;
            const y = 390 - normalized * 240;
            const isEndpoint = idx === 0 || idx === births.length - 1;
            return (
              <g key={item.year}>
                <circle
                  cx={x}
                  cy={y}
                  r={isEndpoint ? 4 : 2.2}
                  fill={idx === births.length - 1 ? '#CE8351' : '#508BA2'}
                  fillOpacity={isEndpoint ? 0.55 : 0.25}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Top Editorial Broadsheet Masthead Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-[#D8D2C7] py-3 text-xs text-[#5A605C]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-num tracking-[0.14em] text-[#202522] font-medium">
              CHAPTER 01
            </span>
            <span aria-hidden="true" className="text-[#A0A0A0]">
              ·
            </span>
            <span>淡江大學大眾傳播學系「光宗耀組」</span>
            <span aria-hidden="true" className="text-[#A0A0A0]">
              ·
            </span>
            <span>互動式資料新聞專題</span>
          </div>
          <div className="font-num text-[#5A605C] tracking-wide">
            {firstBirth.year}–{lastBirth.year} 人口趨勢 ／ {research.sampleSummary.totalRaw} 則跨平台社群樣本
          </div>
        </div>
      </div>

      {/* Center Hero Typographic Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs sm:text-sm tracking-[0.16em] text-[#5A605C] mb-5">
              台灣少子化世代的真實語境
            </p>
            <h1 className="font-editorial text-balance text-[2.5rem] leading-[1.18] sm:text-[3.5rem] lg:text-[4.5rem] font-semibold tracking-[-0.02em] text-[#202522]">
              不生，是
              <span className="text-[#508BA2]">不想</span>
              ，
              <br className="hidden sm:inline" />
              還是
              <span className="text-[#CE8351]">不敢</span>
              ？
            </h1>
            <p className="mt-6 sm:mt-8 font-editorial text-lg sm:text-xl lg:text-[22px] leading-[1.6] text-[#202522]/85 max-w-2xl">
              台灣新生兒十年減半。我們分析{' '}
              <span className="font-num font-semibold text-[#202522]">
                {research.sampleSummary.totalRaw}
              </span>{' '}
              則跨平台留言，拆解世代不生是自主選擇，還是現實受限。
            </p>
          </div>

          {/* Right Editorial Margin Lede */}
          <div className="lg:col-span-4 border-t border-[#D8D2C7] pt-6 lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#D8D2C7] lg:pl-8">
            <p className="text-[15px] leading-[1.85] text-[#202522]/80">
              「買不起房」不是唯一答案。{' '}
              <span className="font-num font-medium text-[#202522]">
                {research.sampleSummary.valid}
              </span>{' '}
              則有效留言揭示兩條分歧路徑：有人被現實門檻擋在門外，也有人單純重視個人生活。
            </p>

            {/* Fixed Semantic Palette Key (Zero-Pill clean typographic strip) */}
            <div className="mt-6 pt-5 border-t border-[#D8D2C7]">
              <p className="text-[11px] tracking-[0.14em] text-[#8B8F8C] mb-3">
                全站語意色標（中性分類，無價值優劣暗示）
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#202522]/85">
                {(
                  [
                    ['不想生', SEMANTIC_COLORS.不想生],
                    ['不敢生', SEMANTIC_COLORS.不敢生],
                    ['兩者並陳', SEMANTIC_COLORS.兩者並陳],
                    ['中性資訊', SEMANTIC_COLORS.中性資訊],
                  ] as const
                ).map(([label, hex]) => (
                  <li key={label} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-block h-[3px] w-5 shrink-0"
                      style={{ backgroundColor: hex }}
                    />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Explore Prompt */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D8D2C7] pt-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#5A605C] font-num">
            <span>
              2015：{firstBirth.count.toLocaleString()} 人
            </span>
            <span aria-hidden="true" className="text-[#D8D2C7]">
              /
            </span>
            <span>
              2025：{lastBirth.count.toLocaleString()} 人
            </span>
            <span aria-hidden="true" className="text-[#D8D2C7]">
              /
            </span>
            <span>
              十年變動：{population.decline2015To2025Pct}%
            </span>
          </div>

          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2.5 self-start sm:self-auto px-4 py-2.5 min-h-[44px] border border-[#202522] bg-[#202522] text-[#F7F5F0] text-sm font-medium tracking-wide hover:bg-[#F7F5F0] hover:text-[#202522] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#508BA2]"
          >
            <span>向下探索數據</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
