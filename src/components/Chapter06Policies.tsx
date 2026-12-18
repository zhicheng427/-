import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import policiesRaw from '../data/policies_and_quiz.json';
import proposalsRaw from '../data/proposals.json';
import {
  PoliciesAndQuizData,
  PolicyCategoryId,
  PolicyItem,
  PolicyStatus,
  ProposalsData,
} from '../types/data';
import { ResearchNote } from './ResearchNote';
import { PendingField } from './PendingField';

const policiesData = policiesRaw as PoliciesAndQuizData;
const proposalsData = proposalsRaw as ProposalsData;

const ALL_STATUSES: Array<{
  status: PolicyStatus;
  markerClass: string;
  textClass: string;
  desc: string;
}> = [
  {
    status: '目前已實施',
    markerClass: 'bg-[#202522]',
    textClass: 'text-[#202522]',
    desc: '現行可依法申請之政府措施',
  },
  {
    status: '已公布但尚未實施',
    markerClass: 'bg-[#508BA2]',
    textClass: 'text-[#386E84]',
    desc: '已宣布方案但尚未屆正式上路日',
  },
  {
    status: '研議中',
    markerClass: 'bg-[#88799B]',
    textClass: 'text-[#6F6082]',
    desc: '主管機關討論評估階段，尚未定案',
  },
  {
    status: '民眾提案',
    markerClass: 'border border-[#CE8351] bg-[#CE8351]/15',
    textClass: 'text-[#B56C3C]',
    desc: '公民於平台提出之訴求，非官方現行政策',
  },
];

function getStatusStyle(status: PolicyStatus) {
  return ALL_STATUSES.find((s) => s.status === status) ?? ALL_STATUSES[0];
}

// Optional cross-reference from category to related citizen proposals (strictly marked as 民眾提案)
const CATEGORY_RELATED_PROPOSALS: Partial<Record<PolicyCategoryId, string[]>> = {
  economic: ['A'],
  childcare: ['A'],
  housing: ['B'],
  health: ['B'],
  workplace: ['C'],
};

function PolicyAccordionCard({
  policy,
  categoryLabel,
}: {
  policy: PolicyItem;
  categoryLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const statusInfo = getStatusStyle(policy.status);

  return (
    <article className="border border-[#D8D2C7] bg-[#F7F5F0]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#EAE6DF]/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#508BA2]"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className={`inline-flex items-center gap-1.5 font-semibold ${statusInfo.textClass}`}>
              <span
                aria-hidden="true"
                className={`inline-block h-2.5 w-2.5 shrink-0 ${statusInfo.markerClass}`}
              />
              {policy.status}
            </span>
            <span aria-hidden="true" className="text-[#D8D2C7]">
              ·
            </span>
            <span className="text-[#5A605C]">{categoryLabel}</span>
            <span aria-hidden="true" className="text-[#D8D2C7]">
              ·
            </span>
            <span className="text-[#5A605C]">{policy.agency}</span>
          </div>
          <h4 className="mt-2 font-editorial text-xl font-semibold text-[#202522]">
            {policy.name}
          </h4>
          <p className="mt-1 text-sm text-[#5A605C] line-clamp-2">{policy.target}</p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#202522] shrink-0 self-start sm:self-center">
          <span>{open ? '收合內容' : '展開詳情'}</span>
          {open ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {open && (
        <div className="border-t border-[#D8D2C7] px-5 sm:px-6 py-5 bg-[#F7F5F0]">
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-[13.5px] leading-[1.75]">
            <div>
              <dt className="text-[11px] tracking-[0.12em] text-[#8B8F8C] mb-1">適用對象</dt>
              <dd>
                <PendingField value={policy.target} />
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.12em] text-[#8B8F8C] mb-1">補助內容</dt>
              <dd>
                <PendingField value={policy.benefit} />
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.12em] text-[#8B8F8C] mb-1">申請資格</dt>
              <dd>
                <PendingField value={policy.eligibility} />
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.12em] text-[#8B8F8C] mb-1">申請方式</dt>
              <dd>
                <PendingField value={policy.howToApply} />
              </dd>
            </div>
            <div className="md:col-span-2 border-t border-[#EAE6DF] pt-4">
              <dt className="text-[11px] tracking-[0.12em] text-[#8B8F8C] mb-1">
                限制與注意事項
              </dt>
              <dd>
                <PendingField value={policy.limits} />
              </dd>
            </div>
          </dl>

          <div className="mt-5 pt-4 border-t border-[#EAE6DF] flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-num text-[#8B8F8C]">
              主管機關：{policy.agency} · 查核基準：{policiesData.lastChecked}
            </span>
            <a
              href={policy.officialUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-medium text-[#508BA2] hover:text-[#202522] transition-colors py-1 min-h-[36px]"
            >
              <span>前往官方網站查詢最新公告</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </article>
  );
}

export function Chapter06Policies() {
  const [activeCategory, setActiveCategory] = useState<'all' | PolicyCategoryId>('all');

  const categoryMap = useMemo(() => {
    const map = new Map<PolicyCategoryId, { label: string; statNote: string }>();
    policiesData.categories.forEach((cat) => {
      map.set(cat.id, { label: cat.label, statNote: cat.statNote });
    });
    return map;
  }, []);

  const filteredPolicies = useMemo(() => {
    if (activeCategory === 'all') return policiesData.policies;
    return policiesData.policies.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeCategoryMeta =
    activeCategory === 'all' ? null : categoryMap.get(activeCategory) ?? null;

  const relatedProposals = useMemo(() => {
    if (activeCategory === 'all') return [];
    const ids = CATEGORY_RELATED_PROPOSALS[activeCategory] ?? [];
    return proposalsData.proposals.filter((p) => ids.includes(p.id));
  }, [activeCategory]);

  return (
    <section
      id="chapter-06"
      className="scroll-mt-16 py-16 sm:py-24 border-b border-[#D8D2C7]"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Chapter Header */}
        <div className="max-w-3xl">
          <p className="font-num text-xs tracking-[0.16em] text-[#5A605C]">
            CHAPTER 06 · 現行生育與家庭支持盤點
          </p>
          <h2 className="mt-3 font-editorial text-balance text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.25] text-[#202522]">
            政府已經做了什麼？
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.8] text-[#202522]/80 max-w-[60ch]">
            依七大分類盤點現行生育支持措施，並明確區分已實施、待上路、研議中與民眾提案四種狀態。
          </p>
        </div>

        {/* Compact 4-Status Taxonomy Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#D8D2C7] py-3.5 text-xs">
          {ALL_STATUSES.map((item) => (
            <span key={item.status} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`inline-block h-2.5 w-2.5 shrink-0 ${item.markerClass}`}
              />
              <strong className={`font-semibold ${item.textClass}`}>{item.status}</strong>
              <span className="text-[#8B8F8C]">（{item.desc}）</span>
            </span>
          ))}
        </div>

        {/* Interactive Policy Directory Panel */}
        <div className="mt-10 border border-[#D8D2C7] bg-[#EAE6DF]/55 p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[#D8D2C7]">
            <div>
              <p className="font-num text-[11px] tracking-[0.14em] text-[#5A605C]">
                SEVEN POLICY DIMENSIONS
              </p>
              <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-semibold text-[#202522]">
                七大支持面向分類索引
              </h3>
            </div>
            <span className="font-num text-xs text-[#5A605C]">
              最近查核日期：{policiesData.lastChecked}
            </span>
          </div>

          {/* Category Tabs (All + 7 Categories) */}
          <div
            role="tablist"
            aria-label="政府政策七大分類"
            className="mt-5 flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-2 min-h-[40px] text-xs font-medium border whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#508BA2] ${
                activeCategory === 'all'
                  ? 'border-[#202522] bg-[#202522] text-[#F7F5F0]'
                  : 'border-[#D8D2C7] bg-[#F7F5F0] text-[#5A605C] hover:text-[#202522] hover:border-[#202522]/40'
              }`}
            >
              全部已收錄（<span className="font-num">{policiesData.policies.length}</span>）
            </button>

            {policiesData.categories.map((cat) => {
              const count = policiesData.policies.filter((p) => p.category === cat.id).length;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-medium border whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#508BA2] ${
                    isSelected
                      ? 'border-[#202522] bg-[#202522] text-[#F7F5F0]'
                      : 'border-[#D8D2C7] bg-[#F7F5F0] text-[#5A605C] hover:text-[#202522] hover:border-[#202522]/40'
                  }`}
                >
                  {cat.label}
                  <span className={`ml-1 font-num ${isSelected ? 'text-[#EAE6DF]' : 'text-[#A0A0A0]'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Research Stat Context */}
          {activeCategoryMeta && (
            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border border-[#D8D2C7] bg-[#F7F5F0] px-4 py-3 text-xs">
              <span className="font-semibold text-[#202522]">
                分類焦點：{activeCategoryMeta.label}
              </span>
              <span className="font-num text-[#5A605C]">
                對應研究脈絡：{activeCategoryMeta.statNote}
              </span>
            </div>
          )}

          {/* Policy Cards List */}
          <div className="mt-6 space-y-4">
            {filteredPolicies.length > 0 ? (
              filteredPolicies.map((policy) => (
                <PolicyAccordionCard
                  key={policy.id}
                  policy={policy}
                  categoryLabel={categoryMap.get(policy.category)?.label ?? policy.category}
                />
              ))
            ) : (
              <div className="border border-dashed border-[#B9B2A6] bg-[#F7F5F0] p-5 sm:p-6">
                <p className="font-editorial text-base font-semibold text-[#202522]">
                  {activeCategory === 'autonomy'
                    ? '此面向關乎人生自主與文化期待，較無單一補助方案涵蓋'
                    : `「${activeCategoryMeta?.label ?? ''}」細項條目查核中`}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A605C] max-w-2xl">
                  {activeCategory === 'autonomy'
                    ? '「個人價值」於不想生群組提及率達 57.8%，非單純經濟補貼能回應。'
                    : '目前資料檔尚未收錄此分類細項；為嚴守事實查核原則，不自行編造金額或條文。'}
                </p>
              </div>
            )}

            {/* Related Citizen Proposal Reference (explicitly labeled 民眾提案, never conflated with official policy) */}
            {relatedProposals.length > 0 && (
              <div className="pt-2">
                <p className="text-[11px] tracking-[0.12em] text-[#5A605C] mb-3">
                  相關公民提案對照（以下屬「民眾提案」，非政府已實施政策）
                </p>
                <div className="space-y-3">
                  {relatedProposals.map((proposal) => (
                    <div
                      key={proposal.id}
                      className="border border-[#CE8351]/45 bg-[#F7F5F0] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#B56C3C]">
                            <span
                              aria-hidden="true"
                              className="inline-block h-2.5 w-2.5 border border-[#CE8351] bg-[#CE8351]/15"
                            />
                            民眾提案
                          </span>
                          <span aria-hidden="true" className="text-[#D8D2C7]">
                            ·
                          </span>
                          <span className="font-num text-[#5A605C]">提案 {proposal.id}</span>
                        </div>
                        <div className="mt-1.5 font-editorial text-base font-semibold text-[#202522]">
                          <PendingField value={proposal.title} />
                        </div>
                        <div className="mt-1 text-xs text-[#5A605C]">
                          <PendingField value={proposal.background} className="text-[#5A605C]" />
                        </div>
                      </div>
                      <a
                        href={proposal.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#508BA2] hover:text-[#202522] transition-colors shrink-0 py-1.5 min-h-[36px]"
                      >
                        <span>查看平台提案</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <ResearchNote
            sampleSize={`7 大支持分類，目前收錄 ${policiesData.policies.length} 筆代表政策`}
            denominator="對照數據援引自不想生 n = 83、不敢生 n = 54"
            source="衛福部、教育部、勞動部、內政部公開資訊（policies_and_quiz.json）"
            takeaways={[
              '點選各政策卡片即可展開對象、補助、資格、申請方式與限制。',
              '嚴格區分政府現行政策與公民平台「民眾提案」，避免混淆狀態。',
            ]}
            limitations={[
              '各項補助金額與新制上路日隨年度滾動調整，請以主管機關最新公告為準。',
              '標示「待查核」欄位不臆測補填金額，請直接透過官方連結查詢最新公告。',
            ]}
          />
        </div>
      </div>
    </section>
  );
}
