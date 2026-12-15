/**
 * 「政策の行き先ウォッチ」への導線。
 *
 * 政府の会議・審議会の公表資料を要約した単一HTMLで、`public/policy-watch/index.html` に置かれる。
 * 別リポジトリではなく、ローカルの「政策の行き先ウォッチ」ツールが毎朝このフォルダだけを更新して push する。
 * Vite のルーティング外なので、SPA内リンクではなく通常のリンクで開く。
 */
export function PolicyWatchLink() {
  // サブディレクトリ配信でも壊れないよう、ベースパスは BASE_URL から作る
  const base = import.meta.env.BASE_URL || '/';
  const href = `${base.endsWith('/') ? base : `${base}/`}policy-watch/`;

  return (
    <section className="reportlink" data-testid="policy-watch-link">
      <div>
        <p className="reportlink-title">政策の行き先ウォッチ（公表資料の要約）</p>
        <p className="note">
          成長戦略・社会保障・規制改革・デジタルなど、政府の会議・審議会に新しく載った資料を毎朝確認し、何が新しく示されたか・何が変わったかをまとめたページです。
        </p>
      </div>
      <a className="action source" href={href} target="_blank" rel="noopener noreferrer">
        政策の行き先ウォッチを開く
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
