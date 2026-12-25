import type { Dictionary } from "@/i18n/en";

// Japanese, in the polite form. \u200b marks where a heading may break its line, because Japanese
// has no spaces between words. The headings use a font cut to the characters of this file: after
// adding a new one, cut it again as CREDITS.md says
export const ja: Dictionary = {
  meta: {
    home: {
      title: "Arokanu Coffee：パプアニューギニア、カイナントゥのコーヒー生豆",
      description: "カイナントゥで精製し、輸出用に仕上げたコーヒー生豆。架空の会社です。",
    },
    coffees: {
      title: "コーヒー：Arokanu Coffee",
      description: "カイナントゥの架空の輸出業者による、コーヒー生豆のサンプルロット。",
    },
    origin: {
      title: "産地：Arokanu Coffee",
      description: "パプアニューギニア、カイナントゥ周辺のコーヒー産地と精製方法。",
    },
    quality: {
      title: "品質と輸出：Arokanu Coffee",
      description: "パプアニューギニアのコーヒー生豆が格付けされ、輸出されるまで。",
    },
    request: {
      title: "サンプル請求：Arokanu Coffee",
      description: "架空のコーヒー生豆輸出業者へのサンプル請求と見積依頼。",
    },
  },
  nav: {
    home: "ホーム",
    coffees: "コーヒー",
    origin: "産地",
    quality: "品質と輸出",
    request: "サンプル請求",
  },
  shareImageAlt: "緑の斜面に並ぶコーヒーの木",
  a11y: {
    skipToContent: "本文へスキップ",
    menu: "メニュー",
    mainNav: "メイン",
    footerNav: "フッター",
    language: "言語",
  },
  demoNotice: "デモ用プロジェクトです。Arokanu Coffeeは架空の会社です。",
  illustrativeImage: "画像はイメージです",
  illustrativeVideo: "映像はイメージです",
  illustrativeModel: "3Dモデルはイメージです",
  home: {
    title: "高地から、あなたの\u200b焙煎所へ。",
    text: "カイナントゥで精製し、輸出用に仕上げたコーヒー生豆です。",
    viewLots: "現在のロットを見る",
    photoAlt: "緑の斜面に並ぶコーヒーの木",
    meter: {
      farms: { place: "カイナントゥ周辺のコーヒー農園", altitude: "1,300–1,850\u00a0m" },
      port: { place: "ラエ港", altitude: "海抜0\u00a0m" },
    },
  },
  lots: {
    title: "現在の\u200bロット",
    exampleData: "架空のデータ例",
    columns: {
      lot: "ロット",
      altitude: "標高",
      grade: "等級",
      process: "精製方法",
      price: "価格",
    },
    scale: "目盛り",
    processes: { natural: "ナチュラル", washed: "ウォッシュト" },
    pricesTitle: "注文量別の\u200b価格",
    orderSize: "注文量",
    bag: "袋",
    bags: "袋",
    bagNote: "1袋はコーヒー生豆60\u00a0kg（約132\u00a0lb）入りです。",
  },
  coffees: {
    title: "生豆を、\u200bロット別に。",
    text: "注文量が多いほど、1ポンドあたりの価格は下がります。ロットを開くと詳しい仕様書が表示され、印刷やPDF保存ができます。",
    stack: "コーヒー袋を積み上げた3Dモデル。左右の矢印キーで回転します。",
    bagCount: "袋の数",
  },
  lotSheet: {
    metaDescription: "カイナントゥの架空の輸出業者による、コーヒー生豆のサンプルロット。",
    back: "すべてのコーヒー",
    region: { label: "地域", value: "パプアニューギニア、カイナントゥ" },
    print: "印刷またはPDF保存",
    processes: {
      natural: {
        text: "果肉を付けたまま、チェリーを丸ごと乾燥させます。",
        photoAlt: "乾燥中のコーヒーチェリー。黒ずんだものと、まだ赤いものがある",
      },
      washed: {
        text: "果肉を取り除き、豆を水洗いしてから乾燥させます。",
        photoAlt: "木枠の中で乾燥中のコーヒー豆",
      },
    },
  },
  processing: {
    title: "チェリーから\u200b生豆へ。",
    process: "ウォッシュト（水洗式）",
    steps: ["収穫", "果肉除去", "発酵", "水洗", "乾燥", "選別"],
    photoAlt: "上から見たコーヒー生豆",
    turnBean: "コーヒー生豆を回転させる",
  },
  origin: {
    title: "カイナントゥを\u200b囲む\u200b高地。",
    text: "輸入業者2社によると、この地域のコーヒー農園は標高1,300～1,850\u00a0mにあります。",
    photoAlt: "枝に連なる緑と赤のコーヒーチェリー",
    source: "出典：",
    sources: "出典：",
    facts: {
      altitude: {
        value: "1,300–1,850\u00a0m",
        text: "カイナントゥ周辺のコーヒー農園の標高。公表された2つの範囲を合わせたものです。",
      },
      growers: {
        value: "85%以上",
        text: "国内のコーヒーのうち、小規模農家が栽培する割合。",
      },
      harvest: {
        value: "5月～9月",
        text: "パプアニューギニアの主な収穫期。1月と2月にも小規模な収穫があります。",
      },
    },
    relief: {
      title: "標高で見る\u200bコーヒーの\u200b土地。",
      text: "明るい帯は、上記の農園と同じ標高にある土地すべてを示します。コーヒーの栽培地を示すものではなく、Arokanuの農園もありません。",
      above: "1,850\u00a0mより上",
      inside: "1,300–1,850\u00a0m",
      below: "1,300\u00a0mより下",
      scale: "約51 × 51\u00a0km。高さは3倍に強調し、等高線は250\u00a0m間隔です。",
      town: "カイナントゥ",
      label:
        "カイナントゥ周辺の地形模型。標高1,300～1,850メートルの範囲を強調しています。矢印キーで回転します。",
      turnLeft: "左に回す",
      turnRight: "右に回す",
    },
    processes: {
      title: "チェリーから\u200b生豆への\u200b二つの道。",
      note: "一般的な時間です。Arokanuでの実測ではありません。",
      washed: {
        name: "ウォッシュト（水洗式）",
        steps: [
          { name: "収穫", text: "チェリーを手で摘み取ります。" },
          { name: "果肉除去", text: "機械で皮と果肉の大部分を取り除きます。" },
          { name: "発酵", text: "16～36時間かけて、残った果肉を離れやすくします。" },
          { name: "水洗", text: "きれいな水で洗い流します。" },
          { name: "乾燥", text: "薄い殻（パーチメント）が付いたまま、約9～10日乾かします。" },
          { name: "選別", text: "殻を取り除き、豆を選別します。" },
        ],
      },
      natural: {
        name: "ナチュラル（乾燥式）",
        steps: [
          { name: "収穫", text: "チェリーを手で摘み取ります。" },
          {
            name: "乾燥",
            text: "チェリーを丸ごと最長4週間乾かします。昼はかき混ぜ、夜は覆いをかけます。",
          },
          { name: "選別", text: "乾いた果肉と殻を取り除き、豆を選別します。" },
        ],
      },
    },
  },
  quality: {
    title: "格付けから\u200b港まで。",
    text: "パプアニューギニアの生豆が輸出されるまでを、公表された規則に沿って紹介します。Arokanuは架空の会社で、何も輸出していません。",
    photoAlt: "Papua New Guineaの文字、アラビカの生豆、番号166が見える麻袋",
    grades: {
      title: "文字は\u200b欠点の数を\u200b表します。",
      text: "黒豆、発酵豆、木片、石は欠点として数えます。1キログラムあたりの数が少ないほど、等級は高くなります。",
      list: [
        {
          grade: "A",
          limit: "1\u00a0kgあたり10まで",
          cup: "豊かでバランスがよく、コクと酸味がはっきりしている。",
        },
        {
          grade: "B",
          limit: "1\u00a0kgあたり30まで",
          cup: "雑味がなく安定し、酸味は中程度から強め。",
        },
        {
          grade: "Y",
          limit: "1\u00a0kgあたり70まで",
          cup: "コクと酸味は良好で、やや果実味があり、均一さは劣る。",
        },
        {
          grade: "Y2",
          limit: "1\u00a0kgあたり150まで",
          cup: "ばらつきがあり、コクと酸味はまずまず。",
        },
        { grade: "Y3", limit: "欠点30%まで", cup: "不快な味や異味がない。" },
      ],
      tray: {
        alt: "上から見た、コーヒー生豆のトレー",
        start: "欠点を取り除いてください。",
        perKilo: "欠点/kg",
        remove: "取り除く：",
        once: "欠点1つと数えます。",
        twice: "欠点2つと数えます。",
        good: "良い豆です。そのまま残します。",
        almost: "等級Aの基準に届きました。",
        clean: "取り除くものはもうありません。",
        reset: "欠点を元に戻す",
        note: "これはイメージです。トレーは100グラムに相当するため、欠点1つは1キログラムあたり10と数えます。良い豆は一部だけを表示しています。実際の等級は、色、香り、カップの味にも左右されます。",
        defects: {
          black: "黒豆",
          sour: "発酵豆",
          largeStone: "大きな石",
          mediumStone: "中くらいの石",
          largeStick: "大きな木片",
          mediumStick: "中くらいの木片",
        },
      },
    },
    screens: {
      title: "数字は\u200b豆の\u200b大きさです。",
      text: "豆は丸い穴の開いたふるい（スクリーン）で選別します。A-18は、スクリーン18を超える大きさの等級Aです。数字のない等級には、さまざまな大きさが混ざります。",
      screen: "スクリーン",
      note: "穴は実物より大きく、すべて同じ縮尺で描いています。",
    },
    mark: {
      title: "三つの番号が\u200b一つのロットを\u200b示します。",
      text: "輸出用の袋にはすべて、上の写真のように番号が枠の中に記されています。",
      parts: [
        {
          digits: "166",
          name: "国",
          text: "International Coffee Organizationの一覧でパプアニューギニアを示す番号。",
        },
        {
          digits: "0000",
          name: "輸出業者",
          text: "Coffee Industry Corporationが割り当てる、最大4桁の番号。",
        },
        {
          digits: "00000",
          name: "ロット",
          text: "輸出業者が順に付ける、最大5桁の番号。",
        },
      ],
      note: "ゼロは場所を示すだけです。Arokanuは実在しないため、番号はありません。",
    },
    facts: {
      moisture: { value: "8–12.5%", text: "輸出時の生豆に認められる水分量。" },
      bag: { value: "60\u00a0kg", text: "新しく清潔な麻を使った輸出用の袋の正味重量。" },
      container: {
        value: "21,600\u00a0kg",
        text: "20フィートコンテナにばら積みできる最大重量。360袋に相当します。",
      },
    },
    documents: {
      title: "一緒に\u200b送られる\u200b書類。",
      list: {
        inspection: {
          name: "品質検査",
          text: "Coffee Industry Corporationの検査員がサンプルを採取し、出荷前にコーヒーを認証します。",
        },
        license: {
          name: "輸出許可",
          text: "同じ機関が許可証を発行するか、契約を登録します。",
        },
        originCertificate: {
          name: "原産地証明書",
          text: "コーヒーの輸出ごとに発行され、袋の表示と同じ番号が記載されます。",
        },
        phytosanitary: {
          name: "植物検疫証明書",
          text: "検疫当局が貨物を検査したあとに発行します。",
        },
        customs: {
          name: "請求書、梱包明細書、輸出申告書",
          text: "認可を受けた通関業者が、数量と金額を記した申告書を提出します。",
        },
      },
      note: "学習用プロジェクトのための要約です。規則は変わるため、各当局でご確認ください。",
    },
    port: {
      title: "そして\u200bラエから\u200b船へ。",
      value: "約90%",
      text: "がラエから。国全体のコーヒー輸出に占める割合です。ラエは国内最大の港で、Highlands Highwayがコーヒー産地と結んでいます。",
    },
  },
  request: {
    title: "まずは\u200bサンプルから。",
    text: "ロットを選び、送り先をお知らせください。見積やその他のご質問も同じフォームで受け付けます。",
    demo: "このフォームはデモです。入力内容は送信も保存もされません。",
    noScript: "このフォームにはJavaScriptが必要です。",
    topic: "ご用件をお選びください",
    topics: { sample: "サンプル", quote: "見積", question: "その他" },
    lots: "ご希望のロット",
    details: "お客様の情報",
    fields: {
      name: "お名前",
      company: "会社名",
      email: "メールアドレス",
      address: "お届け先の住所（国名を含む）",
      port: "仕向港または国",
      question: "ご質問",
      message: "その他のご要望（任意）",
    },
    errors: {
      lots: "ロットを1つ以上選んでください。",
      name: "お名前を入力してください。",
      company: "会社名を入力してください。",
      email: "name@example.comの形式でメールアドレスを入力してください。",
      destination: "コーヒーの送り先を入力してください。",
      message: "ご質問を入力してください。",
    },
    submit: "送信する",
    result: {
      title: "何も\u200b送信されて\u200bいません。",
      text: "これはデモです。実在の輸出業者であれば、次の内容が届きます。",
    },
  },
  closing: {
    title: "買う前に、\u200bまず\u200b味わう。",
    text: "気になるロットとサンプルの送り先をお知らせください。",
    videoAlt: "ガラスのジャグから白いカップに注がれるコーヒー",
    playVideo: "動画を再生",
    pauseVideo: "動画を一時停止",
  },
  footer: {
    contactText: "サンプル、見積、その他のご質問：",
    contactLink: "お問い合わせ",
    statement:
      "Arokanu Coffeeは実在しません。会社、ロット、価格はすべて学習用プロジェクトのために作られた架空のものです。",
    photos: "写真（Unsplash）：",
  },
  notFound: {
    metaTitle: "ページが見つかりません：Arokanu Coffee",
    title: "このページは\u200b見つかりません。",
    text: "リンクが古いか、入力に誤りがある可能性があります。",
    home: "ホームに戻る",
  },
};
