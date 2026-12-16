/**
 * 「世論・炎上ウォッチ（公開版）」への導線。
 *
 * 毎朝の2本のレポート（ニュース・炎上ウォッチ）を1本に統合し、公表された事実だけを残した
 * 日別の単一HTMLと、その日のラジオ（公開版）を `public/opinion-watch/` に置く。
 * ローカルの「世論・炎上ウォッチ公開版」ツールが毎朝このフォルダだけを更新して push する。
 * Vite のルーティング外なので、SPA内リンクではなく通常のリンクで開く。
 */
export function OpinionWatchLink() {
  // サブディレクトリ配信でも壊れないよう、ベースパスは BASE_URL から作る
  const base = import.meta.env.BASE_URL || '/';
  const href = `${base.endsWith('/') ? base : `${base}/`}opinion-watch/`;

  return (
    <section className="reportlink" data-testid="opinion-watch-link">
      <div>
        <p className="reportlink-title">世論・炎上ウォッチ（ニュースと世論のまとめ・ラジオつき）</p>
        <p className="note">
          マイナ保険証・マイナンバー制度の今朝のニュース、団体・自治体の声、批判の動きを1ページにまとめ、2人の掛け合いのラジオでも聞けるページです。公表された事実だけを載せ、個人のSNS投稿は載せていません。
        </p>
      </div>
      <a className="action source" href={href} target="_blank" rel="noopener noreferrer">
        世論・炎上ウォッチを開く
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
