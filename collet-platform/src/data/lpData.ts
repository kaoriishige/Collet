import { LpSlug } from '@/types/collet';

export interface LpQuestion {
  id: string;
  question: string;
  options: { label: string; tag: string; score: number }[];
}

export interface LpTheme {
  heroImage: string;
  pageBg: string;
  mainColor: string;      // 25% メイン世界観カラー
  mainSoft: string;       // セクション背景のニュアンスカラー
  accentCta: string;      // 5% 強いCTAアクセントカラー
  accentCtaHover: string;
  darkSurface: string;    // 高級感を引き締めるディープカラー
  goldAccent: string;     // 上品なゴールド系
  swatches: { name: string; hex: string }[];
  enTagline: string;
}

export interface InterestLpConfig {
  slug: LpSlug;
  badge: string;
  shortTitle: string;
  headline: string;
  subheadline: string;
  accentFrom: string;
  accentTo: string;
  theme: LpTheme;
  metrics: { num: string; label: string }[];
  painPoints: string[];
  beforeAfter: {
    beforeTitle: string;
    beforePoints: string[];
    afterTitle: string;
    afterPoints: string[];
  };
  colletStrength: string;
  because: {
    competitorLimit: string;
    statement: string;
  };
  voices: { profile: string; comment: string; tag: string }[];
  freeOfferTitle: string;
  freeOfferDesc: string;
  questions: LpQuestion[];
  aiTrialPrompt: string;
  aiTrialScene: string;
  recommendedMenuId: string;
  recommendedMenuLabel: string;
  recommendedMenuPrice: string;
  stepEmails: { day: string; title: string; goal: string }[];
}

export const INTEREST_LPS: Record<LpSlug, InterestLpConfig> = {
  konkatsu: {
    slug: 'konkatsu',
    badge: '婚活・お見合い・プロフィール写真',
    shortTitle: '婚活・お見合いスタイル',
    headline: '第一印象3秒で選ばれる、\n「あなたらしい婚活スタイル」へ。',
    subheadline:
      'プロフィール写真やお見合いで無難な服を選んでいませんか？婚活アドバイザー資格を持つイメージコンサルタントが、清潔感と愛され印象を最大化する装いを導きます。',
    accentFrom: '#FCEAF0',
    accentTo: '#F3E3F5',
    theme: {
      heroImage: '/images/lp/konkatsu-hero.jpg',
      pageBg: '#FDF9FA',
      mainColor: '#B85D78',
      mainSoft: '#F9ECF0',
      accentCta: '#C44D71',
      accentCtaHover: '#A93D5E',
      darkSurface: '#311D27',
      goldAccent: '#C69F6B',
      enTagline: 'BRIDAL & KONKATSU IMPRESSION STYLING',
      swatches: [
        { name: 'ダスティローズ', hex: '#C87D93' },
        { name: 'ピーチブロッサム', hex: '#F2C0B8' },
        { name: 'シャンパン', hex: '#DEC197' },
        { name: 'プラムベリー', hex: '#6E3650' },
        { name: 'パールホワイト', hex: '#FAF6F4' },
      ],
    },
    metrics: [
      { num: '3秒', label: '第一印象が決まる時間' },
      { num: '16タイプ', label: '精密パーソナルカラー' },
      { num: '30秒', label: '無料セルフチェック' },
    ],
    painPoints: [
      '婚活プロフィール写真に何を着ていけばいいか分からない',
      'お見合いで「無難だけど印象に残らない」と感じている',
      '自分の年齢や雰囲気に合う上品なデート服が選べない',
      '結婚相談所の担当者から服装のアドバイスを求められた',
    ],
    beforeAfter: {
      beforeTitle: 'BEFORE｜自己流の婚活ファッション',
      beforePoints: [
        '無難な黒・ベージュばかりで写真写りが暗い',
        'ネットの「婚活ワンピ」を着ても顔立ちと浮く',
        'デートのたびに服選びで悩み、自信が持てない',
      ],
      afterTitle: 'AFTER｜Collet診断＋AIスタイリスト',
      afterPoints: [
        'お肌の透明感を引き立てる色でお見合い写真が輝く',
        '顔タイプ×骨格に合う「無理のない上品さ」が完成',
        'デート前にAIへ写真相談でき、毎回の服選びが楽しみに',
      ],
    },
    colletStrength:
      '大平めぐみ氏は「婚活アドバイザー」「印象力アップアドバイザー」資格に加え、16タイプパーソナルカラー・顔タイプ®・骨格診断の専門資格を保有。婚活の現場目線で「選ばれる印象」を設計します。',
    because: {
      competitorLimit:
        'ネットの「婚活ワンピ」や量販店での自己流購入は手軽ですが、無難すぎて印象に残らなかったり、顔立ちと服がちぐはぐになりプロフィール写真やお見合いで損をしてしまいます。',
      statement:
        'Styling Salon Colletは、婚活中の方に「会った瞬間3秒で選ばれる清潔感と好印象の勝負服」を提供します。なぜなら、婚活アドバイザー・印象力アップアドバイザー資格を持つ代表が、16タイプPC×顔タイプ®×骨格で相手目線の第一印象を設計しているからです。',
    },
    voices: [
      {
        profile: '30代前半・女性（イメージ事例・デモ）',
        tag: 'プロフィール撮影',
        comment:
          '無難なネイビーから、診断で似合うと分かったピーチアイボリーに変えただけで写真の明るさが別人のように変わりました。',
      },
      {
        profile: '20代後半・女性（イメージ事例・デモ）',
        tag: 'お見合い・デート',
        comment:
          '買い物前にAIスタイリストへ試着写真を送れるので、もうデート服で失敗することがなくなりました。',
      },
    ],
    freeOfferTitle: '30秒・婚活第一印象セルフチェック（無料）',
    freeOfferDesc:
      '3つの質問に答えるだけで、今の婚活ファッションの伸びしろと改善ポイントが分かります。結果保存＋AIスタイリスト1回無料体験付き。',
    questions: [
      {
        id: 'q1',
        question: '今いちばん解決したい婚活ファッションのシーンは？',
        options: [
          { label: 'プロフィール写真撮影の服装選び', tag: '写真映え重視', score: 3 },
          { label: 'お見合い・初対面デートの好印象コーデ', tag: '初対面印象重視', score: 2 },
          { label: '2回目以降の私服デートで迷わない軸づくり', tag: '着回し軸重視', score: 1 },
        ],
      },
      {
        id: 'q2',
        question: '普段の洋服選びでついやってしまうことは？',
        options: [
          { label: '黒・ネイビー・ベージュなど無難な色ばかり選ぶ', tag: '顔映り改善余地大', score: 3 },
          { label: 'ネットで「婚活服」と検索して真似するがしっくりこない', tag: '顔タイプ不一致の可能性', score: 2 },
          { label: '体型を隠そうとしてゆったりした服ばかり着てしまう', tag: '骨格バランス改善余地大', score: 3 },
        ],
      },
      {
        id: 'q3',
        question: 'お相手にどんな第一印象を持ってもらいたいですか？',
        options: [
          { label: '明るく親しみやすく、清潔感のある印象', tag: 'ソフト＆ブライト志向', score: 2 },
          { label: '上品で落ち着いた、誠実な大人の印象', tag: 'エレガント志向', score: 2 },
          { label: '華やかで洗練された、印象に残る雰囲気', tag: '華やかコントラスト志向', score: 3 },
        ],
      },
    ],
    aiTrialPrompt: '婚活プロフィール写真とお見合いで第一印象が良くなる服装・色の選び方を教えてください',
    aiTrialScene: '婚活・プロフィール撮影',
    recommendedMenuId: 'total-diagnosis',
    recommendedMenuLabel: '人気No.1 トータル診断（16タイプPC＋骨格＋顔タイプ®）',
    recommendedMenuPrice: '約4時間 ¥35,000（公式料金）',
    stepEmails: [
      { day: '登録直後', title: '無料チェック結果＆AIスタイリスト1回体験のご案内', goal: '無料体験で価値を実感' },
      { day: '3日後', title: '婚活写真で失敗する色・成功する色の違い（コラム）', goal: '信頼構築・LINE開封習慣' },
      { day: '7日後', title: 'AIスタイル会員（¥1,980/月 仮）でデート服の迷いをゼロへ', goal: '月額会員へ自動転換' },
      { day: '14日後', title: '那須塩原対面トータル診断・ショッピング同行の優先枠案内', goal: '高単価対面メニューへ誘導' },
    ],
  },
  wedding: {
    slug: 'wedding',
    badge: 'ウェディング・ドレス＆タキシード選び',
    shortTitle: 'ウェディング・ドレス選び',
    headline: '元プランナー7年×花7年が導く、\n運命のドレス＆タキシード選び。',
    subheadline:
      '試着を繰り返しても決めきれないドレス迷子・タキシード迷子を卒業。那須高原のブライダル現場14年のプロが、会場の空気感・ブーケ・お二人の肌映りまで踏まえてご提案します。',
    accentFrom: '#F9F3EC',
    accentTo: '#F1E6F7',
    theme: {
      heroImage: '/images/lp/wedding-hero.jpg',
      pageBg: '#FCF9F6',
      mainColor: '#8B5FA0',
      mainSoft: '#F4EBF8',
      accentCta: '#9A64B2',
      accentCtaHover: '#7E4D94',
      darkSurface: '#271E2B',
      goldAccent: '#C9A36A',
      enTagline: 'RESORT WEDDING & DRESS COLOR CONSULTING',
      swatches: [
        { name: 'ロイヤルモーヴ', hex: '#9D71B3' },
        { name: 'シャンパンゴールド', hex: '#D6B27C' },
        { name: 'ブルームライラック', hex: '#D8B9E8' },
        { name: 'ピュアシルク', hex: '#FAF7F2' },
        { name: 'ディーププラム', hex: '#3D2944' },
      ],
    },
    metrics: [
      { num: '14年', label: '那須高原ブライダル現場経験' },
      { num: '7年+7年', label: '装花×プランナー両視点' },
      { num: '¥27,500', label: '新郎新婦ペア診断（公式）' },
    ],
    painPoints: [
      '白ドレスの「純白・オフホワイト・アイボリー」の違いが分からない',
      'カラードレスの色選びで何着試着してもピンとこない',
      '新郎のタキシードと新婦のドレスのバランスを揃えたい',
      'ブーケや会場装花も含めてトータルで美しく見える軸を知りたい',
    ],
    beforeAfter: {
      beforeTitle: 'BEFORE｜試着迷子のプレ花嫁・新郎新婦',
      beforePoints: [
        '何十着試着しても「本当に似合う白・色」が分からない',
        '新郎のタキシードが後回しになり二人の統一感が出ない',
        'SNSで素敵なドレスを選んだのに写真で顔がくすむ',
      ],
      afterTitle: 'AFTER｜ブライダル14年のプロ診断',
      afterPoints: [
        '肌が最も輝く白・カラードレスとブーケ色調が明確に',
        '新郎新婦ペアで並んだときの美しさがプロ目線で整う',
        'ドレス試着の写真もAIスタイリストへすぐ相談できる',
      ],
    },
    colletStrength:
      '那須高原の結婚式場にてフラワーコーディネーター7年、ウェディングプランナー7年（計14年）の現場経験を持つ大平めぐみ氏だからこそできる、実践的なブライダル診断です。',
    because: {
      competitorLimit:
        '式場衣装室はドレス点数こそ豊富ですが、販売目線やその場の雰囲気で進みやすく、「写真に残ったとき本当に自分が一番輝く白・色・ブーケ」の客観的根拠がないまま試着迷子になりがちです。',
      statement:
        'Styling Salon Colletは、挙式を控える新郎新婦に「一生見返したくなる最高の晴れ姿を迷わず選べる確信」を提供します。なぜなら、代表が那須高原の結婚式場で装花7年・ウエディングプランナー7年（計14年）の現場経験を積み、16タイプカラーと会場・写真映えを知り尽くしているからです。',
    },
    voices: [
      {
        profile: '30代・新郎新婦様（イメージ事例・デモ）',
        tag: '新郎新婦ペア診断',
        comment:
          'ドレスの色だけでなくブーケやタキシードの組み合わせまで教えていただき、衣装合わせが一気に楽しくなりました！',
      },
      {
        profile: '20代・花嫁様（イメージ事例・デモ）',
        tag: 'カラードレス選び',
        comment:
          '自分では選ばなかったラベンダー系のドレスが1番顔映りが良いと分かり、ゲストからも大好評でした。',
      },
    ],
    freeOfferTitle: '30秒・ドレス＆タキシード迷子チェック（無料）',
    freeOfferDesc:
      '挙式準備の現在地から、試着前に押さえるべきポイントと優先すべき診断を無料レポート。AIスタイリストお試し相談付き。',
    questions: [
      {
        id: 'q1',
        question: '現在のドレス・衣装選びの進捗状況は？',
        options: [
          { label: 'これから衣装合わせをスタートする', tag: '試着前ベストタイミング', score: 3 },
          { label: '試着を始めたが、似合う色や形が分からず迷っている', tag: 'ドレス迷子解消が必要', score: 3 },
          { label: '白ドレスは決まったが、カラードレスやタキシードで悩み中', tag: 'カラードレス特化', score: 2 },
        ],
      },
      {
        id: 'q2',
        question: '衣装選びで一番不安なポイントは？',
        options: [
          { label: '写真に残ったときに顔がくすんだり疲れて見えないか', tag: '16タイプPC必須', score: 3 },
          { label: '二の腕やデコルテなどスタイルが美しく見えるラインか', tag: '骨格・ライン重視', score: 2 },
          { label: '新郎新婦2人で並んだときの統一感・ブーケとの調和', tag: 'ペア診断推奨', score: 3 },
        ],
      },
      {
        id: 'q3',
        question: 'ご希望のスタイル・相談対象は？',
        options: [
          { label: '新郎新婦お二人一緒に診断を受けたい', tag: '新郎新婦ペア診断向き', score: 3 },
          { label: 'まずは花嫁様だけでじっくりドレス軸を知りたい', tag: 'ご新婦様メニュー向き', score: 2 },
          { label: 'ドレスだけでなく普段の服やハネムーン服も相談したい', tag: 'トータル＋AI会員向き', score: 2 },
        ],
      },
    ],
    aiTrialPrompt: '結婚式に向けたウェディングドレス・カラードレス選びで失敗しない色とシルエットのポイントを教えてください',
    aiTrialScene: '結婚式・お呼ばれ',
    recommendedMenuId: 'wedding-pair',
    recommendedMenuLabel: '新郎新婦ペア診断（ウエディングメニュー）',
    recommendedMenuPrice: '約2時間半 ¥27,500（公式料金）',
    stepEmails: [
      { day: '登録直後', title: 'ブライダルセルフチェック結果＆AIスタイリスト体験', goal: 'ドレス選びの不安を言語化' },
      { day: '3日後', title: '元プランナーが教える「白ドレス3色の見分け方」', goal: 'ブライダル専門性の訴求' },
      { day: '7日後', title: '新郎新婦ペア診断（¥27,500）空き枠のご案内', goal: 'ペア診断予約へ自動誘導' },
      { day: '14日後', title: '試着写真の相談ができるAIスタイル会員（¥1,980/月 仮）', goal: '挙式までの継続利用へ' },
    ],
  },
  style: {
    slug: 'style',
    badge: '垢抜け・お洋服迷子卒業・30代〜50代',
    shortTitle: '大人女性の垢抜け・お洋服迷子',
    headline: '「昔似合っていた服が似合わない」を卒業。\n毎日がときめく、一生モノの似合う軸。',
    subheadline:
      'クローゼットに服はあるのに着る服がない…。16タイプパーソナルカラー・顔タイプ®・骨格診断とAIスタイリストで、もう買い物で失敗しない洗練ワードローブへ。',
    accentFrom: '#F6EBF9',
    accentTo: '#F2E7DC',
    theme: {
      heroImage: '/images/lp/style-hero.jpg',
      pageBg: '#FBF8F5',
      mainColor: '#9E68B8',
      mainSoft: '#F4EAF8',
      accentCta: '#8C4FA8',
      accentCtaHover: '#733D8C',
      darkSurface: '#1F1B20',
      goldAccent: '#BFA074',
      enTagline: '16-TYPE PERSONAL COLOR × FACE × SKELETON',
      swatches: [
        { name: 'コレットライラック', hex: '#B485C9' },
        { name: 'フレンチトープ', hex: '#9E8E82' },
        { name: 'スカイミスト', hex: '#9EC5E8' },
        { name: 'ローズベージュ', hex: '#DFB6B2' },
        { name: 'エスプレッソ', hex: '#2B2523' },
      ],
    },
    metrics: [
      { num: 'No.1', label: '人気トータル診断' },
      { num: '24時間', label: 'AIスタイリスト相談' },
      { num: '0円', label: 'まずは無料体験から' },
    ],
    painPoints: [
      '昔似合っていた服やメイクが急に似合わなくなった',
      '結局いつも黒・グレー・ベージュの無難な服ばかり買ってしまう',
      'ネット通販や店頭で買っても、家で着ると違和感がある',
      '年齢に関係なく、自然体で若々しくオシャレを楽しみたい',
    ],
    beforeAfter: {
      beforeTitle: 'BEFORE｜お洋服迷子のクローゼット',
      beforePoints: [
        'セールや通販で買ったのに着ない服が毎年増えていく',
        '無難な色ばかりになり、鏡を見るのが楽しくない',
        '他サロンで診断を受けても日常の買い方で迷う',
      ],
      afterTitle: 'AFTER｜デジタルカルテ×AIスタイリスト',
      afterPoints: [
        'スマホのデジタルカルテで似合う色・形がいつでも分かる',
        'お店や通販で迷ったら写真を送るだけでAIが相性判定',
        '少ない服で褒められる洗練コーディネートが完成',
      ],
    },
    colletStrength:
      '診断だけで終わらせず、スマホで見返せる「デジタル診断カルテ」と、買い物前に写真で相談できる「AIスタイリスト」で、診断後の毎朝まで寄り添います。',
    because: {
      competitorLimit:
        '無料自己診断は思い込みで誤診しやすく、都内や大型サロンも診断PDFを渡して終わりになりがちなため、翌週のアウトレットや通販の前で結局また「無難な黒」を買ってしまいます。',
      statement:
        'Styling Salon Colletは、「昔似合っていた色が似合わなくなった」30〜50代の方に「もう買い物で失敗しない一生モノの似合う軸」を提供します。なぜなら、1st・2ndまで診る16タイプPC×顔タイプ®×骨格の精密診断に加え、那須アウトレット同行・自宅クローゼット整理・AIスタイリストで日常まで伴走しているからです。',
    },
    voices: [
      {
        profile: '30代後半・女性（イメージ事例・デモ）',
        tag: 'トータル診断＋AI会員',
        comment:
          '似合う軸が分かったことでムダ買いが激減。毎朝クローゼットの前で迷う時間が半分以下になりました！',
      },
      {
        profile: '40代・女性（イメージ事例・デモ）',
        tag: 'ショッピング同行',
        comment:
          '年齢を重ねて似合う色が分からなくなっていましたが、顔映りの良い色を着ると周りの反応まで変わりました。',
      },
    ],
    freeOfferTitle: '30秒・お洋服迷子度セルフチェック（無料）',
    freeOfferDesc:
      'あなたの買い物の失敗パターンを分析し、何から整えるべきかを無料診断。登録後すぐにAIスタイリストのお試し相談ができます。',
    questions: [
      {
        id: 'q1',
        question: '朝のコーディネート選びで一番多いお悩みは？',
        options: [
          { label: '何色を着ても顔色が冴えない・くすんで見える', tag: 'カラー軸が最優先', score: 3 },
          { label: '着太りしたり、垢抜けないバランスになってしまう', tag: '骨格軸が最優先', score: 3 },
          { label: '好きなテイストと顔立ちがちぐはぐに感じる', tag: '顔タイプ軸が最優先', score: 3 },
        ],
      },
      {
        id: 'q2',
        question: 'ここ1年で「買ったのにあまり着ていない服」はありますか？',
        options: [
          { label: '3着以上ある（毎年ムダ買いをしてしまう）', tag: '投資回収効果大', score: 3 },
          { label: '1〜2着ある（通販やセールで失敗しがち）', tag: '事前相談ニーズ大', score: 2 },
          { label: '失敗が怖くて、そもそも新しい服を買えていない', tag: '似合う軸の明確化が必要', score: 2 },
        ],
      },
      {
        id: 'q3',
        question: '理想のファッションライフは？',
        options: [
          { label: '少ない服でセンス良く着回せるようになりたい', tag: 'ワードローブ最適化', score: 2 },
          { label: '買う前に「これ似合う？」とすぐ相談できる環境がほしい', tag: 'AIスタイル会員向き', score: 3 },
          { label: '1日で自分の似合うすべてをプロに教えてほしい', tag: 'トータル診断向き', score: 3 },
        ],
      },
    ],
    aiTrialPrompt: '3万円以内で手持ち服とも着回しやすい、垢抜ける定番アウターやトップスの選び方を教えてください',
    aiTrialScene: '季節のワードローブ更新',
    recommendedMenuId: 'total-diagnosis',
    recommendedMenuLabel: '人気No.1 トータル診断（16タイプPC＋骨格＋顔タイプ®）',
    recommendedMenuPrice: '約4時間 ¥35,000（公式料金）',
    stepEmails: [
      { day: '登録直後', title: 'お洋服迷子チェック結果＆AIスタイリスト1回無料体験', goal: 'AI相談の便利さを体験' },
      { day: '3日後', title: 'ムダ買い年間3万円を防ぐ「似合う軸」の作り方', goal: '診断・会員のコスパ訴求' },
      { day: '7日後', title: 'AIスタイル会員（¥1,980/月 仮）で毎日の買い物をサポート', goal: '月額会員への自動転換' },
      { day: '14日後', title: '人気No.1トータル診断＋デジタルカルテ発行のご案内', goal: '対面診断の予約獲得' },
    ],
  },
  business: {
    slug: 'business',
    badge: 'ビジネス印象アップ・営業職・メンズ対応',
    shortTitle: 'ビジネス・メンズ印象アップ',
    headline: '信頼感と清潔感を一瞬で伝える、\n戦略的ビジネス・スタイリング。',
    subheadline:
      '営業職・接客業・経営者の方へ。スーツ・シャツ・ネクタイ・オフィスカジュアルの色とシルエットを理論で整え、商談や人前での印象力を一段引き上げます。',
    accentFrom: '#EBF0F7',
    accentTo: '#F1ECE4',
    theme: {
      heroImage: '/images/lp/business-hero.jpg',
      pageBg: '#F6F7FA',
      mainColor: '#253B5E',
      mainSoft: '#EBF0F7',
      accentCta: '#B8894B',
      accentCtaHover: '#9D7138',
      darkSurface: '#131D2E',
      goldAccent: '#C89E62',
      enTagline: 'EXECUTIVE & BUSINESS IMPRESSION STRATEGY',
      swatches: [
        { name: 'ミッドナイトネイビー', hex: '#1B2A4A' },
        { name: 'アンバーゴールド', hex: '#C49B62' },
        { name: 'チャコールスレート', hex: '#3F4A5C' },
        { name: 'ボルドーワイン', hex: '#6E2639' },
        { name: 'クリスプホワイト', hex: '#F9FAFB' },
      ],
    },
    metrics: [
      { num: '男女対応', label: 'メンズ専用メニュー完備' },
      { num: '¥14,000', label: 'メンズ16タイプPC（公式）' },
      { num: '法人対応', label: '企業向け印象アップ研修' },
    ],
    painPoints: [
      '営業職・接客業なので、第一印象で信頼感を与えたい',
      'スーツやジャケットの色選びがいつも同じになってしまう',
      'オフィスカジュアルの「きれいめ」と「ラフ」の加減が難しい',
      '男性でも気軽に相談できる専門サロンを探している',
    ],
    beforeAfter: {
      beforeTitle: 'BEFORE｜感覚任せの仕事服',
      beforePoints: [
        'スーツ・シャツ・ネクタイの色合わせに自信がない',
        'オフィスカジュアルが野暮ったく見えてしまう',
        '商談や登壇前に服装選びで余計な時間を使う',
      ],
      afterTitle: 'AFTER｜理論で整えるビジネス戦略',
      afterPoints: [
        '肌映りと信頼感を高める「勝ちスーツ・シャツ色」が確定',
        '毎朝の服選びが仕組み化され、迷わず洗練された装いに',
        'AIスタイリストで買い替えやネクタイ選びも即解決',
      ],
    },
    colletStrength:
      'Colletは男女問わず大歓迎。印象力アップアドバイザー資格とメンズ専用16タイプパーソナルカラー診断（¥14,000〜）で、ビジネスで成果につながる外見戦略をご提案します。',
    because: {
      competitorLimit:
        'スーツ量販店の店員任せや自己流の配色は手っ取り早い反面、肌映りや顔立ちとの調和までは診てもらえず、「清潔感はあるが印象に残らない・どこか野暮ったい」状態に留まりがちです。',
      statement:
        'Styling Salon Colletは、営業職やビジネスパーソン（男女）に「商談の最初の3秒で信頼感を勝ち取る戦略的スタイリング」を提供します。なぜなら、印象力アップアドバイザー資格とメンズ専用16タイプパーソナルカラー診断で、スーツ・シャツ・ネクタイを理論で設計できるからです。',
    },
    voices: [
      {
        profile: '30代・営業職男性（イメージ事例・デモ）',
        tag: 'メンズ16タイプ診断',
        comment:
          '似合うネイビーとネクタイのトーンが明確になり、お客様から「清潔感があって頼もしい」と褒められる機会が増えました。',
      },
      {
        profile: '40代・管理職女性（イメージ事例・デモ）',
        tag: 'オフィス印象改善',
        comment:
          'ジャケットとインナーの配色が理論で分かり、商談やプレゼン前の服装選びに迷わなくなりました。',
      },
    ],
    freeOfferTitle: '30秒・ビジネス印象力セルフチェック（無料）',
    freeOfferDesc:
      '仕事服の現状を3問でチェック。無料登録後、AIスタイリストによるビジネス好印象コーデの無料お試し提案を受け取れます。',
    questions: [
      {
        id: 'q1',
        question: '主に装いを整えたいビジネスシーンは？',
        options: [
          { label: '営業・商談・プレゼンでの信頼感アップ', tag: '信頼・誠実さ重視', score: 3 },
          { label: '毎日のオフィスカジュアル・通勤服の洗練', tag: '清潔感・時短重視', score: 2 },
          { label: 'プロフィール撮影・登壇・管理職としての貫禄づくり', tag: 'リーダー印象重視', score: 3 },
        ],
      },
      {
        id: 'q2',
        question: '仕事服選びで感じている課題は？',
        options: [
          { label: 'シャツやネクタイ・トップスの色選びに自信がない', tag: 'カラー理論で即改善', score: 3 },
          { label: '毎朝の服選びに迷わず、定番の勝ちパターンを作りたい', tag: '制服化・効率化', score: 2 },
          { label: 'スーツやジャケットがなんとなく野暮ったく見える', tag: 'サイズ・素材調整必要', score: 3 },
        ],
      },
      {
        id: 'q3',
        question: 'ご希望のサポートスタイルは？',
        options: [
          { label: 'メンズ16タイプカラー診断で似合うスーツ・私服を知りたい', tag: 'メンズ診断向き', score: 3 },
          { label: 'トータル診断で色・形・テイストをすべて理論化したい', tag: 'トータル診断向き', score: 3 },
          { label: 'まずはAIスタイリストで日々の仕事服を相談してみたい', tag: 'AIスタイル会員向き', score: 2 },
        ],
      },
    ],
    aiTrialPrompt: '仕事や商談で清潔感と信頼感を与える、好印象なビジネスコーディネートのポイントを教えてください',
    aiTrialScene: '仕事・商談で好印象',
    recommendedMenuId: 'mens-16',
    recommendedMenuLabel: 'メンズ 16タイプパーソナルカラー診断®（女性はトータル診断）',
    recommendedMenuPrice: '約2時間 ¥14,000〜（公式料金）',
    stepEmails: [
      { day: '登録直後', title: 'ビジネス印象チェック結果＆AIスタイリストお試し提案', goal: '論理的アプローチを体感' },
      { day: '3日後', title: '商談で信頼されるネイビー・グレー・シャツの選び方', goal: '専門性の実感' },
      { day: '7日後', title: 'AIスタイル会員（¥1,980/月 仮）で毎朝の服選びを効率化', goal: '月額会員へ自動転換' },
      { day: '14日後', title: 'メンズ16タイプPC診断／法人向け印象アップ研修のご案内', goal: '対面診断＆法人相談へ' },
    ],
  },
  furisode: {
    slug: 'furisode',
    badge: '成人式・振袖選び・母娘ペア診断',
    shortTitle: '成人式・振袖選び',
    headline: '一生に一度の二十歳の晴れ姿。\n30万円の振袖選びで、絶対に後悔しない。',
    subheadline:
      '呉服店やレンタル店で「どれを着てもピンとこない…」となる前に。元ブライダル装花＆プランナー14年のプロが、お嬢様の肌と顔立ちが最も輝く振袖・帯・髪飾りの色と柄を導きます。',
    accentFrom: '#FCECEF',
    accentTo: '#FBF4E4',
    theme: {
      heroImage: '/images/lp/wedding-hero.jpg',
      pageBg: '#FDF9F7',
      mainColor: '#B5455D',
      mainSoft: '#FBECEF',
      accentCta: '#C13D58',
      accentCtaHover: '#A12F47',
      darkSurface: '#2B1922',
      goldAccent: '#D2A653',
      enTagline: 'COMING OF AGE FURISODE & MOTHER-DAUGHTER STYLING',
      swatches: [
        { name: '紅梅ローズ', hex: '#C14B65' },
        { name: '金箔ゴールド', hex: '#D4AC5A' },
        { name: '桜かさね', hex: '#F3C8D0' },
        { name: '京紫', hex: '#5D3554' },
        { name: '練色アイボリー', hex: '#FAF4EB' },
      ],
    },
    metrics: [
      { num: '一生モノ', label: '二十歳の記念写真に自信' },
      { num: '母娘ペア', label: 'ペア割特典あり（要確認）' },
      { num: '14年', label: '晴れ姿・装花のプロ経験' },
    ],
    painPoints: [
      '振袖の色・柄が多すぎて、お店に行っても何を選べばいいか分からない',
      'お母様とお嬢様で「似合うと思う色」の意見が分かれて迷っている',
      '高いレンタル・購入費用をかけるのに、前撮り写真で顔がくすむのが怖い',
      '振袖だけでなく、帯・重ね衿・髪飾り・メイクまでトータルで似合わせたい',
    ],
    beforeAfter: {
      beforeTitle: 'BEFORE｜知識なしでお店へ行く振袖選び',
      beforePoints: [
        '店員さんの「今流行ってますよ」に流されて決めてしまう',
        '柄の大きさや色が顔立ちと合わず、振袖に着られてしまう',
        '前撮り写真を見てから「別の色にすればよかった」と後悔',
      ],
      afterTitle: 'AFTER｜Collet診断後の振袖・小物選び',
      afterPoints: [
        '16タイプPC×顔タイプで「一番肌が輝く振袖色と柄の大きさ」が明確に',
        'お母様も納得の客観的根拠で、楽しくスムーズに運命の一着が決定',
        '店頭での試着写真もAIスタイリストに送って帯・小物の相性を確認可能',
      ],
    },
    colletStrength:
      '元フラワーコーディネーター7年×ウエディングプランナー7年の大平めぐみ氏が、振袖の色味だけでなく髪飾りの花・帯合わせ・写真映えまでトータルでアドバイス。母娘ペアでのご来店も大歓迎です。',
    because: {
      competitorLimit:
        '呉服店やレンタル店は振袖の点数こそ豊富ですが、お店の在庫や流行優先の提案になりやすく、「お嬢様の肌と顔立ちに本当に似合う色・柄の大きさ」を客観的な理論で診断してはくれません。',
      statement:
        'Styling Salon Colletは、成人式の振袖選びで後悔したくない母娘に「二十歳の記念写真を一生誇れる、本当に似合う一着を迷わず選べる確信」を提供します。なぜなら、16タイプPC×顔タイプ診断®に加え、晴れ姿と装花を14年間手掛けたプロが振袖・帯・髪飾りまで客観的に設計できるからです。',
    },
    voices: [
      {
        profile: '19歳女性＆お母様（イメージ事例・デモ）',
        tag: '母娘ペア診断',
        comment:
          '赤系と思い込んでいましたが、診断で似合うと分かった深みのあるワイン×金柄を試着したら満場一致で即決でした！',
      },
      {
        profile: '20歳女性（イメージ事例・デモ）',
        tag: '振袖・髪飾り選び',
        comment:
          '顔タイプに合う柄の大きさまで教えてもらえたので、振袖に着られず友達からも「一番似合ってた」と褒められました。',
      },
    ],
    freeOfferTitle: '30秒・振袖選びお悩み整理（無料）',
    freeOfferDesc:
      '振袖選びの現在地を3問で整理。公式LINE連携後、気になる振袖カタログや試着写真を送ってAIスタイリストを1回無料体験できます。',
    questions: [
      {
        id: 'q1',
        question: '現在の振袖選びの進捗はどの段階ですか？',
        options: [
          { label: 'これからお店・展示会を見に行くところ', tag: '試着前ベストタイミング', score: 3 },
          { label: 'カタログやお店を見たが、色や柄が多すぎて迷っている', tag: '振袖迷子解消が必要', score: 3 },
          { label: '振袖は決まったが、帯・小物・髪飾り・メイクで悩み中', tag: '小物・メイク仕上げ重視', score: 2 },
        ],
      },
      {
        id: 'q2',
        question: '振袖選びで一番気になっていることは？',
        options: [
          { label: 'お顔映りが暗くならず、写真でパッと華やかに見える色か', tag: '16タイプPC最優先', score: 3 },
          { label: '古典柄・モダン柄・大きな花柄など、顔立ちに合う柄のテイスト', tag: '顔タイプ診断最優先', score: 3 },
          { label: '母娘でお互いに納得して、楽しく運命の一着を決めたい', tag: '母娘ペア診断推奨', score: 2 },
        ],
      },
      {
        id: 'q3',
        question: 'ご希望の受け方は？',
        options: [
          { label: '母娘ペアで一緒に診断を受けてみたい', tag: '母娘ペア向き', score: 3 },
          { label: 'お嬢様だけで16タイプPC＋顔タイプ診断を受けたい', tag: 'セットメニュー②向き', score: 2 },
          { label: 'まずはLINEで気になる振袖の写真をAIに相談してみたい', tag: 'LINE無料体験向き', score: 2 },
        ],
      },
    ],
    aiTrialPrompt: '成人式の振袖選びで、顔映りが明るく写真映えする色味や柄・髪飾りの選び方を教えてください',
    aiTrialScene: '結婚式・お呼ばれ',
    recommendedMenuId: 'set-pc-face',
    recommendedMenuLabel: 'セットメニュー②（16タイプPC＋顔タイプ診断®）※ペア割あり',
    recommendedMenuPrice: '約3時間 ¥24,000（公式料金）',
    stepEmails: [
      { day: '登録直後', title: '公式LINE連携完了＆振袖写真AIお試し体験のご案内', goal: '母娘で価値を体感' },
      { day: '3日後', title: '呉服店に行く前に知るべき「振袖で老ける色・輝く色」', goal: '失敗回避の重要性を理解' },
      { day: '7日後', title: '母娘ペア診断・16タイプPC＋顔タイプ診断の空き枠案内', goal: '対面診断予約へ誘導' },
      { day: '14日後', title: '前撮り・試着のたびに写真相談できるAIスタイル会員案内', goal: '成人式当日までの継続支援' },
    ],
  },
};

export const INTEREST_LP_LIST: InterestLpConfig[] = [
  INTEREST_LPS.konkatsu,
  INTEREST_LPS.wedding,
  INTEREST_LPS.furisode,
  INTEREST_LPS.style,
  INTEREST_LPS.business,
];
