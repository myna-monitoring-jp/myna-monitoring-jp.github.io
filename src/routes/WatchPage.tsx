import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SectionTitle } from '@/components/common/Primitives';

/**
 * 「政策・世論ウォッチ」画面。
 *
 * public/ に置いた2つの単一HTML（毎朝ローカルのツールが更新して push する）を、
 * ポータルの中でタブを切り替えて見られるようにする。HTMLは同じオリジンなので iframe で埋め込む。
 * 選んだタブは ?tab= に持たせ、共有・再読み込みでも同じタブが開くようにする。
 */
const TABS = [
  {
    key: 'policy',
    label: '政策の行き先ウォッチ',
    path: 'policy-watch/',
    note: '政府の会議・審議会・大臣会見・国会に新しく載った資料の要約と、そのラジオ。',
  },
  {
    key: 'opinion',
    label: '世論・炎上ウォッチ',
    path: 'opinion-watch/',
    note: 'マイナ関連の今朝のニュース、団体・自治体の声、批判の動きのまとめと、そのラジオ。',
  },
] as const;

type TabKey = (typeof TABS)[number]['key'];

export function WatchPage() {
  const [params, setParams] = useSearchParams();
  const active: TabKey = params.get('tab') === 'opinion' ? 'opinion' : 'policy';
  const tab = TABS.find((t) => t.key === active) ?? TABS[0];
  const base = import.meta.env.BASE_URL || '/';
  const src = `${base.endsWith('/') ? base : `${base}/`}${tab.path}`;

  useEffect(() => {
    document.title = `${tab.label}｜行政・マイナ関連 モニタリングポータル`;
  }, [tab.label]);

  const select = (key: TabKey) => setParams(key === 'policy' ? {} : { tab: key }, { replace: true });

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    select(active === 'policy' ? 'opinion' : 'policy');
  };

  return (
    <>
      <SectionTitle
        title="政策・世論ウォッチ"
        description="毎朝更新する2つのまとめを、タブで切り替えて見られます。どちらもAIによる要約で、政府の公式の情報ではありません。"
      />
      <div className="category-tabs" role="tablist" aria-label="ウォッチの切り替え" onKeyDown={handleKeyDown}>
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`watch-tab-${t.key}`}
            aria-selected={t.key === active}
            aria-controls="watch-panel"
            tabIndex={t.key === active ? 0 : -1}
            className="category-tab"
            onClick={() => select(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="watch-panel" role="tabpanel" aria-labelledby={`watch-tab-${active}`} className="watch-panel">
        <p className="note">
          {tab.note}{' '}
          <a href={src} target="_blank" rel="noopener noreferrer">
            別のタブで開く ↗
          </a>
        </p>
        <iframe key={tab.key} className="watch-frame" title={tab.label} src={src} loading="lazy" />
      </div>
    </>
  );
}
