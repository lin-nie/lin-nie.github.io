import type { SiteContent } from './types'

const jp: SiteContent = {
  langLabel: '日本語',
  navHome: 'ホーム',
  profile: {
    name: '林 涅（リン ネ）',
    degree: '博士 (D2)',
    photoCaption: '撮影日：2026年8月、CMU 🤖、ピッツバーグ ⚙️、アメリカ',
    easterEggPhotoCaption: '撮影日：2025年10月、アメリカ、ハワイ 🌺',
    easterEggPhotoSubtitle: '（人生の写真）',
    easterEggHint: '🥚 クリックしてイースターエッグを見る',
    bio: `私は<a href="https://www.u-tokyo.ac.jp/ja/index.html" target="_blank" rel="noopener">東京大学</a>の博士課程2年生（D2）で、<a href="https://sites.google.com/ut-vision.org/ysato/" target="_blank" rel="noopener">佐藤洋一</a>教授の指導のもと、<a href="https://www.cmu.edu/" target="_blank" rel="noopener">カーネギーメロン大学</a>の<a href="https://kriskitani.github.io/" target="_blank" rel="noopener">Kris&nbsp;Kitani</a>教授の共同指導も受けています。東京大学<a href="https://www.iis.u-tokyo.ac.jp/ja/" target="_blank" rel="noopener">生産技術研究所（IIS）</a>を拠点とし、現在はカーネギーメロン大学<a href="https://www.ri.cmu.edu/" target="_blank" rel="noopener">ロボティクス研究所</a>に客員研究員として滞在しています。博士課程の研究は、日本の博士課程学生にとって最も権威あるフェローシップの一つである<a href="https://www.jsps.go.jp/j-pd/" target="_blank" rel="noopener">日本学術振興会（JSPS）特別研究員（DC2）</a>の支援を受けており、CMU RIとの共同研究には<a href="https://www.jst.go.jp/aspire/en/index.html" target="_blank" rel="noopener">JST&nbsp;ASPIRE</a>の支援も受けています。`,
    researchStatement: `<strong>機械がどのようにして物理世界を知覚し行動できるようになるのか</strong>、私はそこに強い関心を持っています——
      その答えは、私たちが持つ最も豊かな身体的経験の源、すなわち<strong>人間自身とその背後にある神経信号</strong>にあるのかもしれません。
      私の研究は、<strong>人間中心のマルチモーダル知覚</strong>と<strong>脳型の身体性知能</strong>を中心に据え、
      <strong>一人称視点の人間データ</strong>——一人称動画や神経信号から手や体の動きまで——を用いて、身体性エージェントが私たちと同じように世界を見て、
      理解し、操作できるように学習させることを目指しています。`,
    contact: {
      addressJpLabel: '住所（日）',
      addressJp: '〒 153-8505 東京都目黒区駒場 4-6-1 東京大学 生産技術研究所 Ee-401（IIS）',
      addressUsLabel: '住所（米）',
      addressUs: '201 Smith Hall (EDSH), Carnegie Mellon University, 4800 Forbes Ave, Pittsburgh, PA 15213, USA',
      email: 'nielin@iis.u-tokyo.ac.jp',
      emailUtokyoTag: '（東京大学）',
      emailCmu: 'niel@andrew.cmu.edu',
      emailCmuTag: '（CMU）',
      emailAndWord: 'と',
      web: 'lin-nie.github.io',
    },
    affiliations: [
      { name: '東京大学', role: '博士', period: '2025–現在', logoKey: 'utokyo' },
      { name: 'カーネギーメロン大学', role: '客員研究員（共同指導）', period: '2026–2027', logoKey: 'cmu' },
      { name: 'JSPS', role: '特別研究員（DC2）', period: '2026–現在', logoKey: 'jsps' },
      { name: 'マイクロソフトリサーチアジア', role: '研究インターン', period: '2024–2025', logoKey: 'microsoft' },
      { name: 'ソニー R&D', role: '研究インターン', period: '2023', logoKey: 'sony' },
    ],
    cvNote: '私の履歴書は<a href="#" target="_blank" rel="noopener">こちら</a>からダウンロードできます。',
    internshipNote:
      '2027年のResearch Scientist夏季インターンシップを積極的に探しています',
    socialHints: {
      github: '私のコードを見る',
      scholar: '私を知る',
      linkedin: 'つながりましょう',
      x: 'フォローする',
    },
  },
  newsTitle: 'ニュース',
  navNews: 'ニュース',
  newsShowAll: 'すべて表示',
  newsShowLess: '折りたたむ',
  photoShowLabel: '写真',
  photoHideLabel: '写真を閉じる',
  news: [
  { date: "2026.12", html: "私たちの論文 <a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a> が <a href=\"https://iclr.cc/\">ICLR 2027</a> に採択されました！<a href=\"https://openreview.net/forum?id=rQZIZfKRfg\">[OpenReview]</a>" },
  { date: "2026.12", html: "<a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a>の<a href=\"https://github.com/lin-nie/SiMDex\">コード</a>と<a href=\"https://huggingface.co/spaces/lin-nie/SiMDex\">オンラインデモ（Hugging Face）</a>を<span style=\"white-space: nowrap\">公開しました！</span>ロボットの動きに合う人の手の<span style=\"white-space: nowrap\">動きを、</span><span style=\"white-space: nowrap\">ブラウザ上で</span>検索できます。ぜひお試しください。" },
  { date: "2026.12", html: "感謝祭を機に、これまで支えてくださった皆さま（指導者、<span style=\"white-space: nowrap\">奨学金プログラム</span>、共同研究者など）への<span style=\"white-space: nowrap\">感謝</span>を込めて、無料の<a href=\"#office-hours\">オフィスアワー</a>を始めました。世界中の大学生・大学院生や若手研究者の方は、30分間のビデオ相談をお気軽にお申し込みください！" },
  { date: "2026.11", html: "<a href=\"https://www.corl.org/\">2026 Conference on Robot Learning（CoRL 2026）</a>（11月9日〜12日、テキサス州オースティン）に参加しました！" },
  { date: "2026.10", html: "<a href=\"https://sites.google.com/g.ecc.u-tokyo.ac.jp/2026-iis-award/home\">UTokyo-IIS Research Collaboration Initiative Award 2026</a> を受賞しました！産官学・地域・国際連携研究活動に意欲的に取り組む大学院生を対象とした賞で、東京大学で毎年度 5 名のみ選出されます。", photo: "iisAward", photoAlt: "UTokyo-IIS Research Collaboration Initiative Award 2026 のポスター" },
  { date: "2026.10", html: "<a href=\"https://2026.ieee-iros.org/\">IROS 2026</a> の期間中、CMU のロボット施設見学ツアーで、<a href=\"https://www.ri.cmu.edu/robotics-groups/cognitive-assistance-laboratory/\">研究室</a>として <a href=\"https://www.amazon.com/\">Amazon</a> のロボットを参加者に紹介しました。<a href=\"https://www.cmu.edu/news/stories/archives/2026/october/cmu-robotics-expertise-and-facilities-attract-iros-2026-conference-attendees\">CMU News</a> と <a href=\"https://www.linkedin.com/posts/cmu-ri_iros2026-iros2026-activity-7516229059706560512-dhmF/\">CMU RI の LinkedIn</a> でも紹介されています！", photo: "irosSprout", photoAlt: "IROS 2026 の CMU 施設見学で展示された Amazon のロボット" },
  { date: "2026.10", html: "Ken Griffin 氏による CMU への歴史的な 30 億ドルの寄付を CMU コミュニティの皆さんとお祝いし、一緒にセルフィーも撮りました！<a href=\"https://www.cmu.edu/news/stories/archives/2026/october/cmu-community-celebrates-transformational-3b-gift\">CMU News</a> と <a href=\"https://www.linkedin.com/posts/nie-lin_carnegiemellon-cmu-robotics-ugcPost-7513271201990041601-kdEp/\">LinkedIn の投稿</a>もぜひご覧ください。", photo: "cmuGift", photoAlt: "CMU の寄付記念イベントでの Ken Griffin 氏とのセルフィー" },
  { date: "2026.09", html: "朗報です！<a href=\"https://2026.ieee-iros.org/\">IROS 2026</a>に参加します——ピッツバーグでお会いしましょう。" },
  { date: "2026.08", html: "第7回<a href=\"https://www.linkedin.com/feed/update/urn:li:activity:7498943727135150080/\">CMU Robot Learning Workshop</a>で素敵な時間を過ごしました。<a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a>についてライトニングトークを行いました——<a href=\"https://www.ri.cmu.edu/ri-faculty/david-held/\">David Held</a>教授とMadhavan Iyengarさんの企画に感謝します！" },
  { date: "2026.08", html: "<a href=\"https://en.wikipedia.org/wiki/Pittsburgh\">ピッツバーグ</a>で新たな一歩を踏み出し、客員研究員（2026年8月〜2027年1月）として<a href=\"https://www.cmu.edu/\">カーネギーメロン大学</a>の<a href=\"https://www.ri.cmu.edu/\">ロボティクス研究所</a>での研究滞在を開始しました。<a href=\"https://kriskitani.github.io/\">Kris Kitani</a>教授のご指導のもと研究を進めています。三本の川が交わり、かつての鉄鋼の街⚙️がいまロボティクス🤖の鼓動を刻むこの場所は、世界の未来を築くのにふさわしい地だと感じています。" },
  { date: "2026.06", html: "<a href=\"https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer\">CVPR 2026 Outstanding Reviewer（優秀査読者）</a>に選ばれました！", photo: "cvprOutstandingReviewer", photoAlt: "CVPR 2026 Outstanding Reviewer の賞状" },
  { date: "2026.04", html: "<a href=\"https://www.jsps.go.jp/j-pd/\">日本学術振興会特別研究員（DC2）</a>に採用されました。日本の博士課程学生にとって最も権威あるフェローシップの一つです。" },
  { date: "2026.01", html: "私たちの論文 EgoBrain が <a href=\"https://iclr.cc/\">ICLR 2026</a> に採択されました！<a href=\"https://openreview.net/forum?id=DGcoJINQ7P\">[OpenReview]</a>" },
  { date: "2025.08", html: "<a href='https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/' target=\"_blank\">Microsoft Research Asia（MSRA）</a> でのインターン中、<a href=\"https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-activity-7348623900131368961-Ec9R/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg\">「Stars of Tomorrow」</a>賞（MSRAインターン生にとって最高の栄誉）を受賞しました。メンターとチームの皆様に感謝します。" },
  { date: "2025.05", html: "<a href='https://www.microsoft.com/en-us/research/' target=\"_blank\">マイクロソフトリサーチ</a>での1年間の研究インターンを終了しました！<a href=\"https://recmind.cn/\">李東勝博士</a>と<a href=\"https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/\">上海AI/MLグループ</a>に感謝します。" },
  { date: "2025.02", html: "<a href='https://www.u-tokyo.ac.jp/en/' target=\"_blank\">東京大学</a>の博士課程入試に合格し、2025年4月から博士課程に進学します。" },
  { date: "2025.01", html: "私たちの論文 SiMHand が <a href=\"https://iclr.cc/\">ICLR 2025</a> に採択されました！<a href=\"https://openreview.net/forum?id=96jZFqM5E0\">[OpenReview]</a>" },
  { date: "2024.12", html: "1本の論文が <a href=\"https://2025.ieeeicassp.org/\">ICASSP 2025</a> に採択されました。" },
  { date: "2024.09", html: "1本の論文が <a href=\"https://2024.emnlp.org/\">EMNLP 2024</a> に採択されました。" },
  { date: "2024.07", html: "1本の論文が <a href=\"https://eccv2024.ecva.net/\">ECCV 2024</a> 本会議に、もう1本が ECCV 2024 HANDS Workshop に採択されました。" },
  { date: "2024.06", html: "<a href=\"https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/\">Microsoft Research Asia</a> で長期研究インターンシップを開始します。<a href=\"https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/\">Shanghai AI/ML Group</a> の<a href=\"https://recmind.cn/\">李東勝博士</a>のもとで研究を行います。" },
  { date: "2023.08", html: "<a href=\"https://www.sony.com/en/SonyInfo/technology/about/\">ソニーグループ株式会社 R&D</a>（東京）の Fundamental AI Team で夏季AIインターンシップを開始します。<a href=\"https://jp.linkedin.com/in/takeshi-ohashi-056876ba\">大橋健史博士</a>のもとで研究を行います。" },
  { date: "2023.03", html: "<a href=\"https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html\">東京大学フェローシップ</a>に選ばれ、東京大学での修士課程において全額奨学金を受けることになります。" },
  { date: "2023.02", html: "東京大学 情報学環・学際情報学府（GSII）の修士課程入学試験に合格し、4月から修士課程に進学します。" },
  { date: "2022.07", html: "私たちの論文 <strong>Knowledge Condensation Distillation</strong> が ECCV 2022 に採択されました！論文とコードを公開しています。<a href=\"https://arxiv.org/pdf/2207.05409.pdf\">[論文]</a><a href=\"https://arxiv.org/abs/2207.05409\">[arXiv プリプリント]</a><a href=\"https://github.com/dzy3/KCD\">[GitHub コード]</a>" },
  { date: "2022.07", html: "<a href=\"https://cvpr2022.thecvf.com/\">CVPR 2022</a>にオンラインで招待参加し、<a href=\"https://eyewear-computing.org/EPIC_CVPR22/\">EPIC 2022</a>の講演に参加しました。" },
  { date: "2022.06", html: "<a href=\"https://cai-mj.github.io/\">蔡敏捷</a>教授のご指導のもと、<strong>教師なしドメイン適応による一人称動作認識</strong>の論文が <a href=\"https://eyewear-computing.org/EPIC_CVPR22/\">CVPR-EPIC 2022</a> に採択されました。論文とコードを公開しています。<a href=\"https://arxiv.org/abs/2207.03095\">[arXiv プリプリント]</a><a href=\"https://github.com/lin-nie/EPIC-KITCHENS-C4-UDA\">[GitHub コード]</a>" },
  { date: "2022.06", html: "卒業論文<strong>「エゴセントリック動画における教師なしドメイン適応に基づく一人称動作認識」</strong>が、無事に審査に合格しました。" },
  { date: "2022.05", html: "<a href=\"http://en.moe.gov.cn/\">中華人民共和国教育部</a>の<a href=\"http://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A05/202112/t20211216_587869.html\">国家奨学金</a>に選ばれました。中国で最高レベルの奨学金です<span style=\"white-space: nowrap\">（全国上位約0.2%）</span>。" },
  { date: "2021.10", html: "研究室から自分専用の<strong>ヘッドマウントカメラ</strong>をいただきました。これを使って<strong>一人称データセット</strong>の収集に挑戦します。ありがとうございます！" },
  { date: "2021.06", html: "湖南大学コンピュータビジョン研究室で、<a href=\"https://cai-mj.github.io/\">蔡敏捷</a>教授のご指導のもと、<strong>リサーチアシスタント</strong>として研究を始めました。" },
  { date: "2020.08", html: "<strong>シンガポール国立大学（NUS）</strong>で<strong>人工知能とディープラーニング</strong>の交換プログラムを修了し、NUS から<strong>栄誉賞</strong>を受賞しました。" },
  { date: "2019.08", html: "Lvy Wang 教授のご指導のもと、<strong>カナダのトロント大学（UofT）</strong>で数学と機械学習に関する研究プロジェクトに取り組みました。この経験が、その後の<strong>コンピュータビジョン</strong>研究の数学的な基礎となりました。" },
  ],

  publicationsTitle: 'プロジェクト',
  navPublications: 'プロジェクト',
  paperLabel: '論文',
  projectLabel: 'プロジェクトページ',
  codeLabel: 'コード',
  demoLabel: 'Hugging Face',
  videoLabel: 'ビデオ',
  openreviewLabel: 'OpenReview',
  datasetLabel: 'データセット',
  posterLabel: 'ポスター',
  comingSoonLabel: '近日公開',
  publications: [
    {
      title: 'SiMDex: Mining Similar Egocentric Videos for Cross-Embodiment Dexterous Manipulation',
      authors:
        '<strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="https://tkhkaeio.github.io/" target="_blank" rel="noopener">Takehiko Ohkawa</a>, <a href="https://ch3cook-fdu.github.io/" target="_blank" rel="noopener">Sijin Chen</a>, <a href="https://github.com/ruoshiwen" target="_blank" rel="noopener">Ruoshi Wen</a>, <a href="#">Zhuohang Li</a>, <a href="#">Liqun Huang</a>, <a href="https://github.com/zhuzhengming" target="_blank" rel="noopener">Zhengming Zhu</a>, <a href="https://chillinfree.github.io/" target="_blank" rel="noopener">Yiming Bao</a>, <a href="https://irisli17.github.io/" target="_blank" rel="noopener">Yunfei Li</a>, <a href="https://cai-mj.github.io/" target="_blank" rel="noopener">Minjie Cai</a>, <a href="https://yusufma03.github.io/" target="_blank" rel="noopener">Xiao Ma</a>, <a href="#">Wei Xu</a>, <a href="https://sites.google.com/ut-vision.org/ysato/" target="_blank" rel="noopener">Yoichi Sato</a>',
      venue: 'The Fifteenth International Conference on Learning Representations (ICLR), 2027',
    },
    {
      title: 'EgoBrain: Synergizing Minds and Eyes For Human Action Understanding',
      authors:
        '<strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="https://victorywys.github.io/" target="_blank" rel="noopener">Yansen Wang</a>, <a href="https://frosthan.github.io/" target="_blank" rel="noopener">Dongqi Han</a>, <a href="https://935963004.github.io/" target="_blank" rel="noopener">Weibang Jiang</a>, <a href="https://christincha.github.io/" target="_blank" rel="noopener">Jingyuan Li</a>, <a href="https://rfuruta.github.io/" target="_blank" rel="noopener">Ryosuke Furuta</a>, <a href="https://sites.google.com/ut-vision.org/ysato/" target="_blank" rel="noopener">Yoichi Sato</a>, <a href="https://recmind.cn/" target="_blank" rel="noopener">Dongsheng Li</a>',
      venue: 'The Fourteenth International Conference on Learning Representations (ICLR), 2026',
    },
    {
      title: 'SiMHand: Mining Similar Hands for Large-Scale 3D Hand Pose Pre-training',
      authors:
        '<strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="https://tkhkaeio.github.io/" target="_blank" rel="noopener">Takehiko Ohkawa</a>, <a href="https://mf-zhang.github.io/" target="_blank" rel="noopener">Mingfang Zhang</a>, <a href="https://hyf015.github.io/" target="_blank" rel="noopener">Yifei Huang</a>, <a href="https://cai-mj.github.io/" target="_blank" rel="noopener">Minjie Cai</a>, <a href="#">Ming Li</a>, <a href="https://rfuruta.github.io/" target="_blank" rel="noopener">Ryosuke Furuta</a>, <a href="https://sites.google.com/ut-vision.org/ysato/" target="_blank" rel="noopener">Yoichi Sato</a><sup>✉</sup>',
      venue: 'The Thirteenth International Conference on Learning Representations (ICLR), 2025',
    },
    {
      title: 'Translating Mental Imaginations into Characters with Codebooks and Dynamics-Enhanced Decoding',
      authors:
        '<a href="https://christincha.github.io/" target="_blank" rel="noopener">Jingyuan Li</a>, <a href="https://victorywys.github.io/" target="_blank" rel="noopener">Yansen Wang</a>, <strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="https://recmind.cn/" target="_blank" rel="noopener">Dongsheng Li</a><sup>✉</sup>',
      venue: 'IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP), 2025',
    },
    {
      title: 'Vision-Language Model Fine-Tuning via Simple Parameter-Efficient Modification',
      authors:
        '<a href="#">Ming Li</a>, <a href="#">Jike Zhong</a>, <a href="https://chenxinli001.github.io/" target="_blank" rel="noopener">Chenxin Li</a>, <a href="#">Liuzhuozheng Li</a>, <strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="https://www.ms.k.u-tokyo.ac.jp/sugi/" target="_blank" rel="noopener">Masashi Sugiyama</a><sup>✉</sup>',
      venue: 'The Conference on Empirical Methods in Natural Language Processing (EMNLP), 2024',
    },
    {
      title: 'HandCLR: Pre-Training for 3D Hand Pose Estimation with Contrastive Learning on Large-Scale Hand Images in the Wild',
      authors:
        '<strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="https://tkhkaeio.github.io/" target="_blank" rel="noopener">Takehiko Ohkawa</a>, <a href="https://mf-zhang.github.io/" target="_blank" rel="noopener">Mingfang Zhang</a>, <a href="https://hyf015.github.io/" target="_blank" rel="noopener">Yifei Huang</a>, <a href="https://rfuruta.github.io/" target="_blank" rel="noopener">Ryosuke Furuta</a>, <a href="https://sites.google.com/ut-vision.org/ysato/" target="_blank" rel="noopener">Yoichi Sato</a>',
      venue: 'HANDS, European Conference on Computer Vision Workshop (ECCVW), 2024',
    },
    {
      title: 'Benchmarks and Challenges in Pose Estimation for Egocentric Hand Interactions with Objects',
      authors:
        '<a href="#">Zicong Fan</a>, <a href="https://tkhkaeio.github.io/" target="_blank" rel="noopener">Takehiko Ohkawa</a>, <a href="#">Linlin Yang</a>, <strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, et al., <a href="#">Angela Yao</a><sup>✉</sup>',
      venue: 'European Conference on Computer Vision (ECCV), 2024',
    },
    {
      title: 'Knowledge Condensation Distillation',
      authors:
        '<a href="https://chenxinli001.github.io/" target="_blank" rel="noopener">Chenxin Li</a>, <a href="https://lmbxmu.github.io/" target="_blank" rel="noopener">Mingbao Lin</a>, <a href="#">Zhiyuan Ding</a>, <strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="#">Yihong Zhuang</a>, <a href="https://huangyue05.github.io/" target="_blank" rel="noopener">Yue Huang</a><sup>✉</sup>, <a href="#">Xinghao Ding</a>, <a href="#">Liujuan Cao</a>',
      venue: 'European Conference on Computer Vision (ECCV), 2022',
    },
    {
      title: 'EPIC-KITCHENS-100 Unsupervised Domain Adaptation Challenge for Action Recognition 2022 Technical Report',
      authors:
        '<strong><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">Nie Lin</a></strong>, <a href="https://cai-mj.github.io/" target="_blank" rel="noopener">Minjie Cai</a><sup>✉</sup>',
      venue: 'EPIC Workshop, IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2022',
    },
  ],

  educationTitle: '経歴',
  navEducation: '経歴',
  supervisedByLabel: '指導教員：',
  supportedByLabel: '支援：',
  thesisLabel: '研究テーマ：',
  andWord: 'と',
  education: [
    {
      period: '2025 – 現在',
      degree: '博士課程',
      mentor: '佐藤 洋一',
      mentorUrl: 'https://sites.google.com/ut-vision.org/ysato/',
      mentor2: 'Kris Kitani',
      mentor2Url: 'https://kriskitani.github.io/',
      mentor2Label: '、共同指導：',
      institution:
        '<a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">生産技術研究所（Institute of Industrial Science）</a>、<a href="https://www.u-tokyo.ac.jp/ja/index.html" target="_blank" rel="noopener">東京大学</a>（UTokyo, IIS）',
      support: '日本学術振興会特別研究員（DC2）',
      supportUrl: 'https://www.jsps.go.jp/english/e-pd/',
      support2: '日本次世代研究者挑戦的研究プログラム（SPRING-GX）',
      support2Url: 'https://www.cis-trans.jp/spring_gx/',
    },
    {
      period: '2026 – 2027',
      degree: '客員研究員',
      mentor: 'Kris Kitani',
      mentorUrl: 'https://kriskitani.github.io/',
      institution:
        '<a href="https://www.ri.cmu.edu/" target="_blank" rel="noopener">ロボティクス研究所（Robotics Institute）</a>、<a href="https://www.cmu.edu/" target="_blank" rel="noopener">カーネギーメロン大学</a>（CMU, RI）',
      support: '先端国際共同研究推進事業（JST ASPIRE）',
      supportUrl: 'https://www.jst.go.jp/aspire/en/index.html',
    },
    {
      period: '2024 – 2025',
      degree: '研究インターン',
      mentorLabel: 'メンター：',
      mentor: '李 東勝 博士',
      mentorUrl: 'https://recmind.cn/',
      thesis: 'EgoBrain プロジェクト',
      institution:
        '<a href="https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/" target="_blank" rel="noopener">上海 AI/ML グループ</a>、<a href="https://www.microsoft.com/en-us/research/" target="_blank" rel="noopener">Microsoft Research</a>（MSR）',
      supportLabel: '受賞：',
      support: '明日の星（Stars of Tomorrow）賞',
      supportUrl: 'https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-share-7348623898764115969-qQQJ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg',
    },
    {
      period: '2023',
      degree: '研究インターン',
      mentorLabel: 'メンター：',
      mentor: '大橋 健史 博士',
      mentorUrl: 'https://jp.linkedin.com/in/takeshi-ohashi-056876ba',
      thesis: 'マルチモーダルモデルの量子化',
      institution:
        '<a href="https://www.sony.com/en/SonyInfo/technology/about/" target="_blank" rel="noopener">ソニーグループ株式会社 R&amp;D</a>、Fundamental AI Team、Image Recognition Section（東京）',
    },
    {
      period: '2023 – 2025',
      degree: '修士課程',
      mentor: '佐藤 洋一',
      mentorUrl: 'https://sites.google.com/ut-vision.org/ysato/',
      thesis: '大量かつ多様な手画像を用いた対照学習による3次元手指姿勢推定の事前学習',
      institution:
        '<a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">生産技術研究所（Institute of Industrial Science）</a>、<a href="https://www.u-tokyo.ac.jp/ja/index.html" target="_blank" rel="noopener">東京大学</a>（UTokyo, IIS）',
      support: '東京大学フェローシップ',
      supportUrl: 'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
    },
  ],

  honorsTitle: '奨学金・受賞',
  navHonors: '奨学金・受賞',
  scholarshipLabel: '奨学金',
  scholarships: [
    {
      text: '日本学術振興会特別研究員（DC2）',
      url: 'https://www.jsps.go.jp/j-pd/',
      explain: '日本学術振興会、2026–2028',
      supp: '日本の博士課程学生にとって最も権威あるフェローシップの一つ',
    },
    {
      text: '日本次世代研究者挑戦的研究プログラム（SPRING-GX）',
      url: 'https://www.cis-trans.jp/spring_gx/',
      explain: '博士課程の全額支援、2025–2026',
      supp: 'JST SPRING（課題番号 JPMJSP2108）の支援、研究費の上限は年間36万円',
    },
    {
      text: '東京大学フェローシップ',
      url: 'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
      explain: '2年間、修士課程の全額奨学金',
      supp: '2023年度に採用された東京大学の修士課程学生は、わずか22名',
    },
    {
      text: '中華人民共和国国家奨学金',
      url: 'http://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A05/202112/t20211216_587869.html',
      explain: '中華人民共和国教育部',
      supp: '全国上位約0.2%の学生',
    },
  ],
  awardsLabel: '受賞',
  awards: [
    {
      text: 'UTokyo-IIS Research Collaboration Initiative Award 2026',
      url: 'https://sites.google.com/g.ecc.u-tokyo.ac.jp/2026-iis-award/home',
      photo: 'iisAward',
      photoAlt: "UTokyo-IIS Research Collaboration Initiative Award 2026 のポスター",
    },
    {
      text: 'CVPR 2026 優秀査読者（Outstanding Reviewer）',
      url: 'https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer',
      photo: 'cvprOutstandingReviewer',
      photoAlt: 'CVPR 2026 Outstanding Reviewer の賞状',
    },
    {
      text: 'Microsoft Research Asia 明日の星（Stars of Tomorrow）賞',
      url: 'https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-share-7348623898764115969-qQQJ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg',
      photo: 'starsOfTomorrow',
      photoAlt: "マイクロソフトアジア研究院 明日の星（Stars of Tomorrow）賞の賞状",
    },
    { text: '優秀卒業論文賞' },
  ],

  serviceTitle: '学会活動',
  service: [
    {
      label: '国際会議査読',
      items: [
        { area: "コンピュータビジョン：", html: "CVPR&nbsp;2025、2026（2026 年 <strong><a href=\"https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer\">優秀査読者</a></strong>） · ICCV&nbsp;2025 · ECCV&nbsp;2026 · WACV&nbsp;2026" },
        { area: "機械学習・AI：", html: "NeurIPS&nbsp;2025、2026 · ICLR&nbsp;2025、2026、2027 · ICML&nbsp;2025、2026 · AAAI&nbsp;2026" },
        { area: "ロボティクス：", html: "CoRL&nbsp;2025、2026 · ICRA&nbsp;2026 · IROS&nbsp;2026" },
        { area: "マルチメディア：", html: "ACM&nbsp;MM&nbsp;2025" },
      ],
    },
  ],

  officeHoursTitle: "オフィスアワー · Pay It Forward",
  officeHours: [
    "世界中の大学生・大学院生や若手研究者を対象に、30分間の無料ビデオ相談を行っています。研究のこと、海外の<span style=\"white-space: nowrap\">博士課程</span>への出願、インターンシップ、進路の悩みなど、気軽にご相談ください。これまで支えてくださった皆さま（指導者、<span style=\"white-space: nowrap\">奨学金プログラム</span>、共同研究者など）に心から感謝しており、その恩を次の世代へ送っていきたいと<span style=\"white-space: nowrap\">考えています。</span>",
    "私が謝礼を受け取ることは一切ありません。相談がお役に立ったら、お住まいの地域の時給1時間分に相当する金額を<a href=\"https://www.ifrc.org/\" target=\"_blank\" rel=\"noopener\" style=\"white-space: nowrap\">赤十字</a>や信頼できる慈善団体に寄付していただけると嬉しいです。よろしければ寄付の証明も送ってください。この相談を通じて集まった寄付の総額を皆さんと共有したいと思います（公開するのは総額のみで、個人情報は一切<span style=\"white-space: nowrap\">公開しません</span>）。今は寄付が難しい場合は、寄付なしで構いません。理由の説明も必要ありません。",
    "<strong>毎月4枠。</strong>お申し込みは、件名を「Office Hours」として、簡単な自己紹介とご相談内容を<a href=\"mailto:nie.lin@hotmail.com?subject=Office%20Hours\">メール</a>でお送りください。対応言語は英語・日本語・中国語です。",
  ],

  fundTitle: '研究ファンド',
  navFund: '研究ファンド',
  scientificFund: [
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-26KJ0863/" target="_blank" rel="noopener">自己視点映像・脳波マルチモーダルデータベースの構築と分析</a>',
      match: 'JSPS 科研費 課題番号 26KJ0863（特別研究員奨励費）',
      note: '2026.04.22–2028.03.31 · 1,400千円（直接経費：1,400千円）',
      role: '代表',
    },
    {
      name: '<a href="https://bioskilldx.github.io/" target="_blank" rel="noopener">BioSkillDX：ライフサイエンス実験作業における暗黙知の獲得と作業支援</a>',
      match: 'JST Kプログラム（経済安全保障重要技術育成プログラム）',
      note: '2025年8月～2030年7月',
      role: '参加',
    },
    {
      name: '<a href="https://www.jst.go.jp/aspire/en/index.html" target="_blank" rel="noopener">人間中心のビジョン・メディア技術に関する国際共同研究ネットワークの構築</a>',
      match: 'JST ASPIRE Grant Number JPMJAP2303',
      note: '2024年2月～2029年3月',
      role: '参加',
    },
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-24K02956/" target="_blank" rel="noopener">映像に基づく人物行動理解の意味的深化</a>',
      match: 'JSPS KAKENHI Grant Number JP24K02956',
      note: '2024年4月～2027年3月',
      role: '研究協力',
    },
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-22KF0119/" target="_blank" rel="noopener">一人称視点教示映像のマルチモーダル解析による人物行動の学習と予測</a>',
      match: 'JSPS KAKENHI Grant Number JP22KF0119',
      note: '2023年3月～2025年3月',
      role: '研究協力',
    },
  ],

  footerPeriod: '© 2018–2026 林涅',
  lastUpdatedLabel: '前回のアップデート',
}

export default jp
