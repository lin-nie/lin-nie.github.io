import type { SiteContent } from './types'

const zh: SiteContent = {
  langLabel: '中文',
  navHome: '主页',
  profile: {
    name: '林 涅',
    degree: '博士 (D2)',
    photoCaption: '拍摄于 2026 年 8 月，CMU 🤖，匹兹堡 ⚙️，美国',
    easterEggPhotoCaption: '拍摄于 2025 年 10 月，美国，夏威夷 🌺',
    easterEggPhotoSubtitle: '（我的人生照片）',
    easterEggHint: '🥚 点击查看彩蛋',
    bio: `我是<a href="https://www.u-tokyo.ac.jp/zh/index.html" target="_blank" rel="noopener">东京大学</a>博士二年级研究生（D2），导师为<a href="https://sites.google.com/ut-vision.org/ysato/" target="_blank" rel="noopener">佐藤洋一</a>教授，并由<a href="https://www.cmu.edu/" target="_blank" rel="noopener">卡内基梅隆大学</a>的<a href="https://kriskitani.github.io/" target="_blank" rel="noopener">Kris&nbsp;Kitani</a>教授共同指导。我在东京大学<a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">生产技术研究所（IIS）</a>从事研究，目前在卡内基梅隆大学<a href="https://www.ri.cmu.edu/" target="_blank" rel="noopener">机器人研究所（Robotics Institute）</a>担任访问学者。我的博士研究由<a href="https://www.jsps.go.jp/english/e-pd/" target="_blank" rel="noopener">日本学术振兴会（JSPS）特别研究员（DC2）</a>资助——这是日本博士生所能获得的最具声望的奖学金之一；我与CMU RI的合作研究则由<a href="https://www.jst.go.jp/aspire/en/index.html" target="_blank" rel="noopener">JST&nbsp;ASPIRE</a>资助。`,
    researchStatement: `我很好奇机器如何才能学会<strong>感知并行动于物理世界之中</strong>——答案或许就藏在我们所拥有的最丰富的具身经验来源里：
      <strong>人类自身，以及其背后的神经信号</strong>。我的研究聚焦于<strong>以人为中心的多模态感知</strong>与<strong>类脑具身智能</strong>，通过
      <strong>第一人称视角的人类数据</strong>——从第一人称视频、神经信号到手部与身体动作——来教会具身智能体像我们一样去观察、理解并操控这个世界。`,
    contact: {
      addressJpLabel: '地址（日本）',
      addressJp: '〒 153-8505 东京都目黑区驹场 4-6-1 东京大学 生产技术研究所 Ee-401（IIS）',
      addressUsLabel: '地址（美国）',
      addressUs: '201 Smith Hall (EDSH), Carnegie Mellon University, 4800 Forbes Ave, Pittsburgh, PA 15213, USA',
      email: 'nielin@iis.u-tokyo.ac.jp',
      emailUtokyoTag: '（东京大学）',
      emailCmu: 'niel@andrew.cmu.edu',
      emailCmuTag: '（CMU）',
      emailAndWord: '和',
      web: 'lin-nie.github.io',
    },
    affiliations: [
      { name: '东京大学', role: '博士', period: '2025–至今', logoKey: 'utokyo' },
      { name: '卡内基梅隆大学', role: '访问学者（共同指导）', period: '2026–2027', logoKey: 'cmu' },
      { name: 'JSPS', role: '特别研究员（DC2）', period: '2026–至今', logoKey: 'jsps' },
      { name: '微软亚洲研究院', role: '研究实习', period: '2024–2025', logoKey: 'microsoft' },
      { name: '索尼 R&D', role: '研究实习', period: '2023', logoKey: 'sony' },
    ],
    cvNote: '我的简历可以从<a href="#" target="_blank" rel="noopener">这里</a>下载。',
    internshipNote:
      '我正在积极寻找 2027 年 Research Scientist 暑期实习机会',
    socialHints: {
      github: '看看我的代码',
      scholar: '了解我',
      linkedin: '与我联系',
      x: '关注我',
    },
  },
  newsTitle: '消息',
  navNews: '消息',
  newsShowAll: '查看全部',
  newsShowLess: '收起',
  photoShowLabel: '照片',
  photoHideLabel: '收起照片',
  news: [
  { date: "2026.12", html: "我们的论文 <a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a> 被 <a href=\"https://iclr.cc/\">ICLR 2027</a> 接收！<a href=\"https://openreview.net/forum?id=rQZIZfKRfg\">[OpenReview]</a>" },
  { date: "2026.12", html: "<a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a> 的<a href=\"https://github.com/lin-nie/SiMDex\">代码</a>和<a href=\"https://huggingface.co/spaces/lin-nie/SiMDex\">在线演示（Hugging Face）</a>已经公开！欢迎在浏览器里<span style=\"white-space: nowrap\">试一试</span>：为一段机器人动作找到<span style=\"white-space: nowrap\">相匹配</span>的<span style=\"white-space: nowrap\">人手动作。</span>" },
  { date: "2026.12", html: "感恩节之际，我非常感谢一路上帮助过我的人（我的导师、奖学金项目、合作者等人）。为了把这份帮助传递下去，我开设了免费的<a href=\"#office-hours\">答疑时间</a>，欢迎世界各地的大学生、研究生和青年研究者申请 30 分钟的<span style=\"white-space: nowrap\">视频交流！</span>" },
  { date: "2026.11", html: "参加了 <a href=\"https://www.corl.org/\">2026 年机器人学习大会（CoRL 2026）</a>（11月9日–12日，德克萨斯州奥斯汀）！" },
  { date: "2026.10", html: "荣获 <a href=\"https://sites.google.com/g.ecc.u-tokyo.ac.jp/2026-iis-award/home\">UTokyo-IIS Research Collaboration Initiative Award 2026</a>！该奖表彰积极开展产学研、地区及国际合作研究的研究生，每年度东京大学只评选 5 人。", photo: "iisAward", photoAlt: "UTokyo-IIS Research Collaboration Initiative Award 2026 海报" },
  { date: "2026.10", html: "<a href=\"https://2026.ieee-iros.org/\">IROS 2026</a> 期间，<a href=\"https://www.ri.cmu.edu/robotics-groups/cognitive-assistance-laboratory/\">我们实验室</a>在 CMU 机器人设施参观活动中向参会者展示了<a href=\"https://www.amazon.com/\">亚马逊</a>机器人，相关报道见 <a href=\"https://www.cmu.edu/news/stories/archives/2026/october/cmu-robotics-expertise-and-facilities-attract-iros-2026-conference-attendees\">CMU News</a> 和 <a href=\"https://www.linkedin.com/posts/cmu-ri_iros2026-iros2026-activity-7516229059706560512-dhmF/\">CMU RI 的 LinkedIn</a>！", photo: "irosSprout", photoAlt: "IROS 2026 CMU 设施参观中的亚马逊机器人" },
  { date: "2026.10", html: "和 CMU 社区一起庆祝 Ken Griffin 向卡内基梅隆大学捐赠历史性的 30 亿美元，还和他自拍了一张！详见 <a href=\"https://www.cmu.edu/news/stories/archives/2026/october/cmu-community-celebrates-transformational-3b-gift\">CMU News</a> 和我的 <a href=\"https://www.linkedin.com/posts/nie-lin_carnegiemellon-cmu-robotics-ugcPost-7513271201990041601-kdEp/\">LinkedIn 动态</a>。", photo: "cmuGift", photoAlt: "在 CMU 捐赠庆祝活动上与 Ken Griffin 自拍" },
  { date: "2026.09", html: "好消息！我将出席 <a href=\"https://2026.ieee-iros.org/\">IROS 2026</a>——匹兹堡见。" },
  { date: "2026.08", html: "在第七届 <a href=\"https://www.linkedin.com/feed/update/urn:li:activity:7498943727135150080/\">CMU Robot Learning Workshop</a> 上度过了愉快的一天，我做了一个关于 <a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a> 的闪电演讲——感谢 <a href=\"https://www.ri.cmu.edu/ri-faculty/david-held/\">David Held</a> 教授和 Madhavan Iyengar 的组织！" },
  { date: "2026.08", html: "开启在<a href=\"https://en.wikipedia.org/wiki/Pittsburgh\">匹兹堡</a>的新旅程，我以访问学者身份（2026 年 8 月 – 2027 年 1 月）来到<a href=\"https://www.cmu.edu/\">卡内基梅隆大学</a>的<a href=\"https://www.ri.cmu.edu/\">机器人研究所（Robotics Institute）</a>开展研究，由 <a href=\"https://kriskitani.github.io/\">Kris Kitani</a> 教授指导。这座三河交汇、昔日钢铁之城⚙️如今跳动着机器人🤖脉搏的城市，感觉正是为世界未来筑梦的绝佳之地。" },
  { date: "2026.06", html: "荣获 <a href=\"https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer\">CVPR 2026 杰出审稿人（Outstanding Reviewer）</a>！", photo: "cvprOutstandingReviewer", photoAlt: "CVPR 2026 杰出审稿人证书" },
  { date: "2026.04", html: "我获得了<a href=\"https://www.jsps.go.jp/english/e-pd/\">日本学术振兴会特别研究员（DC2）</a>资助，这是日本博士生所能获得的最具声望的奖学金之一。" },
  { date: "2026.01", html: "我们的论文 EgoBrain 被 <a href=\"https://iclr.cc/\">ICLR 2026</a> 接收！<a href=\"https://openreview.net/forum?id=DGcoJINQ7P\">[OpenReview]</a>" },
  { date: "2025.08", html: "在<a href='https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/' target=\"_blank\">微软亚洲研究院（Microsoft Research Asia）</a>实习期间，因卓越贡献荣获<a href=\"https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-activity-7348623900131368961-Ec9R/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg\">“Stars of Tomorrow”</a>奖（MSRA 实习生的最高荣誉），感谢导师与团队的支持！" },
  { date: "2025.05", html: "结束了在<a href='https://www.microsoft.com/en-us/research/' target=\"_blank\">微软研究院</a>为期一年的科研实习！感谢导师<a href=\"https://recmind.cn/\">李东胜博士</a>及<a href=\"https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/\">上海AI/ML组</a>的支持与指导！" },
  { date: "2025.02", html: "我通过了<a href='https://www.u-tokyo.ac.jp/en/' target=\"_blank\">东京大学</a>博士入学考试，将于今年四月入学！" },
  { date: "2025.01", html: "我们的论文 SiMHand 被 <a href=\"https://iclr.cc/\">ICLR 2025</a> 接收！<a href=\"https://openreview.net/forum?id=96jZFqM5E0\">[OpenReview]</a>" },
  { date: "2024.12", html: "一篇论文被 <a href=\"https://2025.ieeeicassp.org/\">ICASSP 2025</a> 接收。" },
  { date: "2024.09", html: "一篇论文被 <a href=\"https://2024.emnlp.org/\">EMNLP 2024</a> 接收。" },
  { date: "2024.07", html: "一篇论文被 <a href=\"https://eccv2024.ecva.net/\">ECCV 2024</a> 主会接收，另一篇被 ECCV 2024 HANDS Workshop 接收。" },
  { date: "2024.06", html: "我将开始在<a href='https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/' target=\"_blank\">微软亚洲研究院</a>进行长期研究实习。我的指导老师是<a href=\"https://recmind.cn/\">李东胜博士</a>，他属于<a href=\"https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/\">上海AI/ML团队</a>。" },
  { date: "2023.08", html: "我将开始在<a href=\"https://www.sony.com/en/SonyInfo/technology/about/\">索尼集团 R&D</a>（日本，东京）的基础 AI 团队进行暑期AI实习。我的指导老师是<a href=\"https://jp.linkedin.com/in/takeshi-ohashi-056876ba\">大桥健史博士</a>。" },
  { date: "2023.03", html: "我已被<a href=\"https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html\">东京大学奖学金</a>选中，并将在东京大学的硕士项目中获得全额资助。" },
  { date: "2023.02", html: "我成功通过了<a href='https://www.u-tokyo.ac.jp/en/' target=\"_blank\">东京大学</a>的硕士入学考试，将于今年四月开始在<a href='https://www.iii.u-tokyo.ac.jp/' target=\"_blank\">情报学环·跨学科交叉信息学院（GSII）</a>攻读为期两年的硕士学位。" },
  { date: "2022.07", html: "我们的论文 <strong>Knowledge Condensation Distillation</strong> 被 <strong>ECCV 2022</strong> 接收！论文和代码均已公开。<a href=\"https://arxiv.org/pdf/2207.05409.pdf\">[论文]</a><a href=\"https://arxiv.org/abs/2207.05409\">[预印本]</a><a href=\"https://github.com/dzy3/KCD\">[GitHub 代码]</a>" },
  { date: "2022.07", html: "我受邀以线上方式参加<a href=\"https://cvpr2022.thecvf.com/\">CVPR 2022</a> 并参与 <a href=\"https://eyewear-computing.org/EPIC_CVPR22/\">EPIC 2022</a> 演讲。" },
  { date: "2022.06", html: "在<a href=\"https://cai-mj.github.io/\">蔡敏捷</a>教授的指导下，我关于<strong>无监督域适应第一人称动作识别</strong>的论文被 <a href=\"https://eyewear-computing.org/EPIC_CVPR22/\">CVPR-EPIC 2022</a> 接收。预印本和代码均已公开。<a href=\"https://arxiv.org/abs/2207.03095\">[预印本]</a><a href=\"https://github.com/lin-nie/EPIC-KITCHENS-C4-UDA\">[GitHub 代码]</a>" },
  { date: "2022.06", html: "我的毕业论文<strong>《基于自我中心视频中无监督域适应的第一人称动作识别》</strong>顺利通过了本科毕业设计论文答辩。" },
  { date: "2022.05", html: "我获得了<a href=\"http://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A05/202112/t20211216_587869.html\">中华人民共和国国家奖学金</a>（由<a href=\"http://en.moe.gov.cn/\">中华人民共和国教育部</a>颁发），这是中国最高级别的奖学金项目（全国约前 0.2%）！" },
  { date: "2021.10", html: "我从我们的实验室得到了属于我自己的<strong>头戴式相机</strong>，未来将尝试收集第一人称数据集。谢谢！" },
  { date: "2021.06", html: "开始在湖南大学计算机视觉实验室担任<strong>研究助理</strong>，由<a href=\"https://cai-mj.github.io/\">蔡敏捷</a>教授指导。" },
  { date: "2020.08", html: "我在<strong>新加坡国立大学（NUS）</strong>完成了<strong>人工智能与深度学习</strong>方向的交换项目，并获得 NUS 颁发的<strong>荣誉奖</strong>。" },
  { date: "2019.08", html: "在 Lvy Wang 教授的指导下，我在<strong>加拿大多伦多大学</strong>完成了一个关于数学与机器学习的研究项目，为我之后的<strong>计算机视觉</strong>研究打下了数学基础。" },
  ],

  publicationsTitle: '项目',
  navPublications: '项目',
  paperLabel: '论文',
  projectLabel: '项目页面',
  codeLabel: 'GitHub 代码',
  demoLabel: 'Hugging Face',
  videoLabel: '视频',
  openreviewLabel: 'OpenReview',
  datasetLabel: '数据集',
  posterLabel: '海报',
  comingSoonLabel: '即将上线',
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

  educationTitle: '经历',
  navEducation: '经历',
  supervisedByLabel: '指导教授：',
  supportedByLabel: '资助方：',
  thesisLabel: '研究课题：',
  andWord: '和',
  education: [
    {
      period: '2025 – 至今',
      degree: '博士研究生',
      mentor: '佐藤洋一',
      mentorUrl: 'https://sites.google.com/ut-vision.org/ysato/',
      mentor2: 'Kris Kitani',
      mentor2Url: 'https://kriskitani.github.io/',
      mentor2Label: '，共同指导：',
      institution:
        '<a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">生产技术研究所（Institute of Industrial Science）</a>，<a href="https://www.u-tokyo.ac.jp/zh/index.html" target="_blank" rel="noopener">东京大学</a>（UTokyo, IIS）',
      support: '日本学术振兴会特别研究员（DC2）',
      supportUrl: 'https://www.jsps.go.jp/english/e-pd/',
      support2: '日本次世代研究者挑战性研究计划（SPRING-GX）',
      support2Url: 'https://www.cis-trans.jp/spring_gx/',
    },
    {
      period: '2026 – 2027',
      degree: '访问学者',
      mentor: 'Kris Kitani',
      mentorUrl: 'https://kriskitani.github.io/',
      institution:
        '<a href="https://www.ri.cmu.edu/" target="_blank" rel="noopener">机器人研究所（Robotics Institute）</a>，<a href="https://www.cmu.edu/" target="_blank" rel="noopener">卡内基梅隆大学</a>（CMU, RI）',
      support: '先端国际共同研究推进事业（JST ASPIRE）',
      supportUrl: 'https://www.jst.go.jp/aspire/en/index.html',
    },
    {
      period: '2024 – 2025',
      degree: '研究实习生',
      mentorLabel: '导师：',
      mentor: '李东胜博士',
      mentorUrl: 'https://recmind.cn/',
      thesis: 'EgoBrain 项目',
      institution:
        '<a href="https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/" target="_blank" rel="noopener">上海 AI/ML 组</a>，<a href="https://www.microsoft.com/en-us/research/" target="_blank" rel="noopener">微软研究院</a>（MSR）',
      supportLabel: '获奖：',
      support: '明日之星（Stars of Tomorrow）奖',
      supportUrl: 'https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-share-7348623898764115969-qQQJ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg',
    },
    {
      period: '2023',
      degree: '研究实习生',
      mentorLabel: '导师：',
      mentor: '大桥健史博士',
      mentorUrl: 'https://jp.linkedin.com/in/takeshi-ohashi-056876ba',
      thesis: '多模态模型量化',
      institution:
        '图像识别组，基础 AI 团队，<a href="https://www.sony.com/en/SonyInfo/technology/about/" target="_blank" rel="noopener">索尼集团 R&amp;D</a>（东京）',
    },
    {
      period: '2023 – 2025',
      degree: '硕士研究生',
      mentor: '佐藤洋一',
      mentorUrl: 'https://sites.google.com/ut-vision.org/ysato/',
      thesis: '基于对比学习的野外大规模手部图像三维手部姿态估计预训练方法',
      institution:
        '<a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">生产技术研究所（Institute of Industrial Science）</a>，<a href="https://www.u-tokyo.ac.jp/zh/index.html" target="_blank" rel="noopener">东京大学</a>（UTokyo, IIS）',
      support: '东京大学奖学金',
      supportUrl: 'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
    },
  ],

  honorsTitle: '荣誉奖项',
  navHonors: '荣誉奖项',
  scholarshipLabel: '所获奖学金',
  scholarships: [
    {
      text: '日本学术振兴会特别研究员（DC2）',
      url: 'https://www.jsps.go.jp/english/e-pd/',
      explain: '日本学术振兴会，2026–2028',
      supp: '日本博士生所能获得的最具声望的奖学金之一',
    },
    {
      text: '日本次世代研究者挑战性研究计划（SPRING-GX）',
      url: 'https://www.cis-trans.jp/spring_gx/',
      explain: '博士期间全额资助，2025–2026',
      supp: '由 JST SPRING（项目编号 JPMJSP2108）资助，研究经费上限为每年 36 万日元',
    },
    {
      text: '东京大学奖学金',
      url: 'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
      explain: '2 年项目，硕士期间全额资助',
      supp: '2023 年东京大学仅 22 名硕士生获得该奖学金',
    },
    {
      text: '中华人民共和国国家奖学金',
      url: 'http://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A05/202112/t20211216_587869.html',
      explain: '中华人民共和国教育部',
      supp: '全国约前 0.2% 的学生',
    },
  ],
  awardsLabel: '奖励',
  awards: [
    {
      text: 'UTokyo-IIS Research Collaboration Initiative Award 2026',
      url: 'https://sites.google.com/g.ecc.u-tokyo.ac.jp/2026-iis-award/home',
      photo: 'iisAward',
      photoAlt: "UTokyo-IIS Research Collaboration Initiative Award 2026 海报",
    },
    {
      text: 'CVPR 2026 杰出审稿人（Outstanding Reviewer）',
      url: 'https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer',
      photo: 'cvprOutstandingReviewer',
      photoAlt: 'CVPR 2026 杰出审稿人证书',
    },
    {
      text: '微软亚洲研究院明日之星（Stars of Tomorrow）奖',
      url: 'https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-share-7348623898764115969-qQQJ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg',
      photo: 'starsOfTomorrow',
      photoAlt: "微软亚洲研究院明日之星（Stars of Tomorrow）奖证书",
    },
    { text: '优秀本科毕业论文奖' },
  ],

  serviceTitle: '学术服务',
  service: [
    {
      label: '会议审稿人',
      items: [
        { area: "计算机视觉：", html: "CVPR&nbsp;2025、2026（2026 年<strong><a href=\"https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer\">杰出审稿人</a></strong>） · ICCV&nbsp;2025 · ECCV&nbsp;2026 · WACV&nbsp;2026" },
        { area: "机器学习与人工智能：", html: "NeurIPS&nbsp;2025、2026 · ICLR&nbsp;2025、2026、2027 · ICML&nbsp;2025、2026 · AAAI&nbsp;2026" },
        { area: "机器人：", html: "CoRL&nbsp;2025、2026 · ICRA&nbsp;2026 · IROS&nbsp;2026" },
        { area: "多媒体：", html: "ACM&nbsp;MM&nbsp;2025" },
      ],
    },
  ],

  officeHoursTitle: "答疑时间 · 爱心传递",
  officeHours: [
    "我为世界各地的大学生、研究生和青年研究者提供免费的 30 分钟视频交流，可以聊科研、申请海外博士、实习，或者如何找到自己的方向。我非常感谢一路上帮助过我的人（我的导师、奖学金项目、合作者等人），也想用这种方式把这份<span style=\"white-space: nowrap\">帮助传递下去。</span>",
    "我不会收取任何费用。如果这次交流对你有帮助，请把相当于你当地一小时工资的金额捐给<a href=\"https://www.ifrc.org/\" target=\"_blank\" rel=\"noopener\" style=\"white-space: nowrap\">红十字会</a>或你信任的慈善机构；如果愿意，也可以把捐款凭证发给我，我会和大家分享这些交流一共促成了多少捐款（只公开总金额，不公开任何<span style=\"white-space: nowrap\">个人信息</span>）。如果现在捐款有困难，直接跳过就好，不需要任何说明。",
    "<strong>每月 4 个名额。</strong>申请请<a href=\"mailto:nie.lin@hotmail.com?subject=Office%20Hours\">发邮件给我</a>，标题写「Office Hours」，简单介绍一下自己和想聊的内容即可。交流语言可选英语、日语或中文。",
  ],

  fundTitle: '参与基金',
  navFund: '参与基金',
  scientificFund: [
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-26KJ0863/" target="_blank" rel="noopener">面向具身智能的第一人称视频与神经信号多模态数据库构建与分析</a>',
      match: 'JSPS KAKENHI 资助编号 JP26KJ0863（特别研究员奖励费）',
      note: '2026.04.22–2028.03.31 · 140 万日元（直接经费：140 万日元）',
      role: '负责人',
    },
    {
      name: '<a href="https://bioskilldx.github.io/" target="_blank" rel="noopener">BioSkillDX：解锁生命科学实验操作中的隐性知识以支持实验工作</a>',
      match: 'JST K Program（跨领域协作重要技术研发计划）',
      note: '2025 年 8 月 – 2030 年 7 月',
      role: '参与',
    },
    {
      name: '<a href="https://www.jst.go.jp/aspire/en/index.html" target="_blank" rel="noopener">构建以人为中心的视觉与媒体技术国际联合研究网络</a>',
      match: 'JST ASPIRE Grant Number JPMJAP2303',
      note: '2024 年 2 月 – 2029 年 3 月',
      role: '参与',
    },
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-24K02956/" target="_blank" rel="noopener">基于影像的人物行为理解的语义深化</a>',
      match: 'JSPS KAKENHI Grant Number JP24K02956',
      note: '2024 年 4 月 – 2027 年 3 月',
      role: '合作',
    },
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-22KF0119/" target="_blank" rel="noopener">通过第一人称视角教学影像的多模态分析进行人物行为的学习与预测</a>',
      match: 'JSPS KAKENHI Grant Number JP22KF0119',
      note: '2023 年 3 月 – 2025 年 3 月',
      role: '合作',
    },
  ],

  footerPeriod: '© 2018–2026 林涅',
  lastUpdatedLabel: '上次更新',
}

export default zh
