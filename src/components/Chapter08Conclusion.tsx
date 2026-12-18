import populationRaw from '../data/population.json';
import researchRaw from '../data/research.json';
import { PopulationData, ResearchData } from '../types/data';

const population = populationRaw as PopulationData;
const research = researchRaw as ResearchData;

const KEY_FINDINGS = [
  {
    index: '01',
    title: '新生人口十年減半',
    detail: `2015 至 2025 年出生數由 ${population.births[0].count.toLocaleString('en-US')} 人降至 ${population.births[population.births.length - 1].count.toLocaleString('en-US')} 人（${population.decline2015To2025Pct}%），2025 參考總生育率為 ${population.tfr2025Ref}。`,
  },
  {
    index: '02',
    title: '「不想生」與「不敢生」關切分歧',
    detail: `描述性比較顯示，「不想生」（n=${research.topicComparison.不想生.n}）過半聚焦個人價值（57.8%）；「不敢生」（n=${research.topicComparison.不敢生.n}）集中於經濟（57.4%）與居住（25.9%）。`,
  },
  {
    index: '03',
    title: '平台語境與情緒張力各有不同',
    detail: `Threads 偏個人自述，YouTube 與 Dcard 多宏觀評論；負向情緒由不想生（56.6%，含 1 筆缺值）升至不敢生（74.1%）與兩者並陳（90.9%，n=11）。`,
  },
  {
    index: '04',
    title: '外部補助與內在價值的結構邊界',
    detail: '現行政策與提案多回應經濟、居住與托育門檻，較難涵蓋重視生活品質與自我實現的個人選擇。',
  },
];

const EVALUATION_DIRECTIONS = [
  {
    num: '01',
    title: '經濟與生活成本可預期性',
    desc: '檢視長期稅制與津貼是否實質減輕可支配所得壓力，而非僅止於一次性補助。',
  },
  {
    num: '02',
    title: '居住穩定與成家門檻',
    desc: '評估租金補貼、社宅與購屋負擔對居住安全感的助益，回應「不敢生」核心顧慮。',
  },
  {
    num: '03',
    title: '托育品質與照顧後援',
    desc: '檢視公托名額、兩歲專班銜接與托育監管透明度，降低雙薪家庭照顧焦慮。',
  },
  {
    num: '04',
    title: '職場工時與育嬰留停友善度',
    desc: '關注企業對請假、接送與彈性留停的實質接納度，區分已上路與待實施措施。',
  },
  {
    num: '05',
    title: '多元生育觀與選擇尊重',
    desc: '同步保障願生者的支持權益與不生者的生活尊嚴，跳脫單一人口數字框架。',
  },
];

export function Chapter08Conclusion() {
  return (
    <section
      id="chapter-08"
      className="scroll-mt-16 py-16 sm:py-24 border-b border-[#D8D2C7]"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="font-num text-xs tracking-[0.16em] text-[#5A605C]">
            CHAPTER 08 · 研究總結與政策評估視角
          </p>
          <h2 className="mt-3 font-editorial text-balance text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.25] text-[#202522]">
            不生，不只是一道選擇題
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.8] text-[#202522]/80 max-w-[60ch]">
            統整核心描述性差異與五大政策檢視方向，不作因果推論，也不宣稱單一政策必能逆轉生育率。
          </p>
        </div>

        {/* Core Descriptive Findings */}
        <div className="mt-12">
          <p className="font-num text-[11px] tracking-[0.14em] text-[#5A605C] mb-4">
            CORE DESCRIPTIVE FINDINGS · 核心研究發現
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#D8D2C7]">
            {KEY_FINDINGS.map((item, idx) => (
              <article
                key={item.index}
                className={`py-7 border-b border-[#D8D2C7] ${
                  idx % 2 === 0 ? 'md:pr-8 md:border-r' : 'md:pl-8'
                }`}
              >
                <span className="font-num text-xs tracking-[0.14em] text-[#508BA2] font-semibold">
                  FINDING {item.index}
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold leading-snug text-[#202522]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.85] text-[#5A605C]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Five Policy Evaluation Directions */}
        <div className="mt-16">
          <div className="max-w-2xl">
            <p className="font-num text-[11px] tracking-[0.14em] text-[#5A605C]">
              FIVE EVALUATION LENSES · 五大政策評估方向
            </p>
            <h3 className="mt-2 font-editorial text-2xl sm:text-[28px] font-semibold text-[#202522]">
              檢視少子化對策的五個切面
            </h3>
            <p className="mt-2 text-xs text-[#5A605C]">
              依樣本顧慮歸納之政策檢視架構，非保證提升生育率之處方。
            </p>
          </div>

          <ol className="mt-8 border-t border-[#D8D2C7] divide-y divide-[#D8D2C7]">
            {EVALUATION_DIRECTIONS.map((dir) => (
              <li
                key={dir.num}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="font-num text-xs tracking-[0.12em] text-[#CE8351] font-semibold shrink-0">
                    {dir.num}
                  </span>
                  <h4 className="font-editorial text-lg font-semibold text-[#202522]">
                    {dir.title}
                  </h4>
                </div>
                <p className="md:col-span-8 text-sm leading-[1.85] text-[#5A605C]">
                  {dir.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Designated Humanist Closing Statement */}
        <figure className="mt-20 sm:mt-24 py-14 sm:py-20 border-y border-[#202522]/25 paper-grain px-6 sm:px-12 text-center">
          <p className="font-num text-[11px] tracking-[0.2em] text-[#8B8F8C]">
            CLOSING QUESTION
          </p>
          <blockquote className="mt-6 mx-auto max-w-3xl font-editorial text-balance text-2xl sm:text-3xl lg:text-[40px] font-medium leading-[1.55] tracking-[-0.01em] text-[#202522]">
            「我們能否建立一個讓人有能力選擇生育，也能安心選擇不生育的社會？」
          </blockquote>
          <figcaption className="mt-7 text-xs tracking-[0.14em] text-[#5A605C]">
            淡江大學大眾傳播學系「光宗耀組」 · 專題結語
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
