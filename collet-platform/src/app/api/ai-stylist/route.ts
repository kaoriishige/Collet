import { NextRequest, NextResponse } from 'next/server';
import { AiStylistReply, DigitalKarte } from '@/types/collet';

interface RequestBody {
  question: string;
  budget?: string;
  scene?: string;
  imageName?: string;
  imageBase64?: string;
  karte?: DigitalKarte;
}

function buildDemoReply(body: RequestBody): AiStylistReply {
  const { question, budget, scene, imageName, karte } = body;
  const hasKarte = Boolean(karte && karte.firstSeason);
  const pc1 = karte?.firstSeason || '';
  const pc2 = karte?.secondSeason || '';
  const face = karte?.faceType || '';
  const skel = karte?.skeletonType || '';
  const q = question || '';

  const isWedding = /結婚式|ドレス|お呼ばれ|パーティ/.test(q + (scene || ''));
  const isKonkatsu = /婚活|お見合い|プロフィール|デート/.test(q + (scene || ''));
  const isWork = /仕事|オフィス|通勤|営業|好印象/.test(q + (scene || ''));
  const isCoat = /コート|冬|アウター/.test(q + (scene || ''));

  const photoPrefix = imageName
    ? `アップロードいただいたお写真（${imageName}）と、`
    : '';

  const summary = hasKarte
    ? `${photoPrefix}ご登録済みの診断結果（1st: ${pc1} / 2nd: ${pc2} / 顔タイプ: ${face} / 骨格: ${skel}）${
        budget ? `・ご予算（${budget}）` : ''
      }を踏まえたパーソナライズ提案です。${
        isWedding
          ? '結婚式・フォーマルシーンでは、華やかさと上品さのバランスを意識するとお顔立ちが一層引き立ちます。'
          : isKonkatsu
          ? '婚活・プロフィール撮影では、第一印象の「清潔感・親しみやすさ・透明感」を最大化する色とシルエットが鍵になります。'
          : isWork
          ? 'お仕事シーンでは、信頼感と洗練された柔らかさを両立する配色と素材選びが効果的です。'
          : isCoat
          ? '冬のアウターは面積が大きいため、得意な明度・色味と骨格に合う丈感・重心を合わせることで失敗を防げます。'
          : '日々のコーディネートに「似合う軸」を1〜2点取り入れるだけで、ぐっと垢抜けた印象に仕上がります。'
      }`
    : `${photoPrefix}ご入力いただいたご相談内容・着用シーン（${scene || '日常'}）${
        budget ? `・ご予算（${budget}）` : ''
      }をもとにした、一般的なスタイリングの方向性アドバイスです。※まだ対面診断カルテ（16タイプPC・顔タイプ・骨格）が未登録のため、特定の診断タイプを断定せずにお伝えしています。`;

  const bestColorNames = hasKarte && karte?.bestColors?.length
    ? karte.bestColors.slice(0, 3).map((c) => c.name).join('・')
    : 'オフホワイト・ソフトネイビー・肌馴染みの良い明るめトーン';

  const colorMatch = hasKarte
    ? `1st「${pc1}」の得意なトーン（${bestColorNames}など）をお顔周りに配置すると、血色感と透明感が自然にアップします。ベーシックカラーを使う場合も、重すぎる黒一色よりソフトネイビーや明るいグレージュ系を軸にすると洗練されます。`
    : `お顔周りに明るさと清潔感が出る色（オフホワイト・淡いニュアンスカラー等）を置くと、レフ板効果で第一印象が整いやすくなります。なお、黄み寄り（イエベ）か青み寄り（ブルベ）か、最適な明度・彩度は対面での16タイプパーソナルカラー診断で正確に特定できます。`;

  const silhouetteAdvice = !hasKarte
    ? `着用シーン（${scene || '日常'}）では、①肩のラインが合っているか ②ウエスト位置が下がりすぎていないか ③首元に程よい抜け感があるか、の3点を押さえると失敗しにくくなります。より精密な丈感・ネックラインは骨格診断＆顔タイプ診断で明確になります。`
    : skel.includes('ウェーブ')
    ? `骨格ウェーブ × 顔タイプ${face}の強みを活かすため、ウエスト位置を高めにマークしたXラインや、首元がすっきり開いたノーカラー・緩やかなラウンドネックが好相性です。`
    : skel.includes('ストレート')
    ? `骨格ストレート × 顔タイプ${face}の魅力を引き出すため、ジャストサイズのIラインや縦長を強調するVネック・きれいめテーラード設計がスタイルアップに直結します。`
    : `骨格${skel} × 顔タイプ${face}に合わせ、程よいゆとりと上品な落ち感のあるバランスを意識すると洗練された印象にまとまります。`;

  const materialAdvice =
    karte?.bestMaterials?.length
      ? `おすすめの素材は「${karte.bestMaterials.slice(0, 3).join(' / ')}」です。安っぽく見えやすい過度な光沢やゴワつく厚手生地は避け、肌馴染みの良い質感を選ぶと${budget ? `${budget}のご予算内でも` : ''}高見えします。`
      : 'シフォン・ハイゲージニット・軽やかなウールなど、上品で清潔感のある質感を選ぶと高見えします。';

  const coordExamples = isWedding
    ? [
        `【王道エレガント】${bestColorNames.split('・')[0]}系のとろみワンピース × パールネックレス × シルバーの華奢パンプス`,
        `【洗練ドレスアップ】ソフトネイビーのレース切替ドレス × オフホワイトのボレロ × ビジュークラッチ`,
      ]
    : isKonkatsu
    ? [
        `【プロフィール写真】オフホワイトまたは淡いピンク系のきれいめトップス × ミモレ丈フレアスカート（顔周りを最大限明るく）`,
        `【初対面デート】${bestColorNames.split('・')[0]}のハイゲージニット × 落ち感きれいなベージュ〜グレー系ボトムス`,
      ]
    : isWork
    ? [
        `【信頼感オフィス】オフホワイトのボウタイブラウス × ソフトネイビーのテーパードパンツ × きれいめパンプス`,
        `【好印象ジャケット】ライトグレーのノーカラージャケット × 淡色インナー × シンプルなAラインスカート`,
      ]
    : [
        `【デイリー洗練】${bestColorNames.split('・')[0]}の主役アイテム × オフホワイトのインナー × きれいめテーパードパンツ`,
        `【週末お出かけ】ニュアンスカラーのニット × 軽やかなミモレ丈スカート × 小ぶりのレザーバッグ`,
      ];

  const accessoryTips = `${face}の印象に合わせ、大ぶりすぎるカジュアル小物よりも、パール・シルバー系（または繊細なシャンパンゴールド）の揺れるイヤリングや華奢なネックレスが上品に調和します。`;

  const buyingCautions = `${
    budget ? `ご予算（${budget}）内で選ぶ際は、` : ''
  }①自然光のもとで顔映りがくすまないか ②肩幅・袖丈が合っているか（着られて見えないか） ③手持ちのボトムス2着以上と着回せるか の3点をご試着時にご確認ください。※本提案は登録済み診断データに基づく参考アドバイスであり、正式なパーソナルカラー・骨格診断の代替ではありません。`;

  return {
    summary,
    colorMatch,
    silhouetteAdvice,
    materialAdvice,
    coordExamples,
    accessoryTips,
    buyingCautions,
    mode: 'demo',
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as RequestBody;
    if (!body?.question?.trim()) {
      return NextResponse.json({ error: 'ご相談内容を入力してください。' }, { status: 400 });
    }

    // 本番環境：GEMINI_API_KEY がサーバー側環境変数に設定されている場合のみ Gemini API を呼び出し
    // フロントエンドへAPIキーは一切公開しません。
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey && process.env.NEXT_PUBLIC_DEMO_MODE !== 'true') {
      try {
        const prompt = `あなたは那須塩原市のイメージコンサルティングサロン「Styling Salon Collet」の専属AIスタイリストです。
重要な制約：あなたは正式なパーソナルカラー診断・骨格診断・顔タイプ診断を行いません。すでに大平めぐみ氏が診断・登録した以下の顧客カルテを前提に、上品で親身な日本語でコーディネートや買い物の助言を行ってください。

【顧客カルテ】
1st: ${body.karte?.firstSeason || '未登録'}
2nd: ${body.karte?.secondSeason || '未登録'}
顔タイプ: ${body.karte?.faceType || '未登録'}
骨格: ${body.karte?.skeletonType || '未登録'}
予算: ${body.budget || body.karte?.budgetRange || '指定なし'}
シーン: ${body.scene || '指定なし'}

【お客様のご相談】
${body.question}

必ず以下のJSON形式のみで返答してください：
{"summary":"","colorMatch":"","silhouetteAdvice":"","materialAdvice":"","coordExamples":["",""],"accessoryTips":"","buyingCautions":""}`;

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: 'application/json' },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawText) {
            const parsed = JSON.parse(rawText);
            return NextResponse.json({ ...parsed, mode: 'gemini' } satisfies AiStylistReply);
          }
        }
      } catch {
        // API接続失敗時はデモフォールバックへ安全に切替
      }
    }

    // デモモード回答（API未接続でも高品質な体験を提供）
    const demoReply = buildDemoReply(body);
    return NextResponse.json(demoReply);
  } catch {
    return NextResponse.json({ error: 'AIスタイリストの処理中にエラーが発生しました。' }, { status: 500 });
  }
}
