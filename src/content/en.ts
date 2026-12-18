import type { SiteContent } from './types'

const en: SiteContent = {
  langLabel: 'English',
  navHome: 'Home',
  profile: {
    name: 'Nie (Elon) Lin',
    degree: 'Ph.D. Student (D2)',
    photoCaption: 'Photo taken in Aug. 2026, CMU 🤖, Pittsburgh ⚙️, USA',
    easterEggPhotoCaption: 'Photo taken in Oct. 2025, Hawaii 🌺, USA',
    easterEggPhotoSubtitle: '(My life photo)',
    easterEggHint: '🥚 Click for an easter egg',
    bio: `I am a second-year PhD student (D2) at <a href="https://www.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">the University of Tokyo</a>,
      advised by Prof. <a href="https://sites.google.com/ut-vision.org/ysato/" target="_blank" rel="noopener">Yoichi Sato</a>
      and co-advised by Prof. <a href="https://kriskitani.github.io/" target="_blank" rel="noopener">Kris Kitani</a> at <a href="https://www.cmu.edu/" target="_blank" rel="noopener">Carnegie Mellon University</a>.
      I am based at the <a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">Institute of Industrial Science</a>, the University of Tokyo,
      and am currently a visiting scholar at the <a href="https://www.ri.cmu.edu/" target="_blank" rel="noopener">Robotics Institute</a>, Carnegie Mellon University.
      My PhD is supported by the
      <a href="https://www.jsps.go.jp/english/e-pd/" target="_blank" rel="noopener">JSPS Research Fellowship for Young Scientists (DC2)</a>,
      one of the most prestigious fellowships for doctoral students in Japan,
      and by <a href="https://www.jst.go.jp/aspire/en/index.html" target="_blank" rel="noopener">JST&nbsp;ASPIRE</a> for my research with CMU RI.`,
    researchStatement: `I am curious about how machines can learn to <strong>perceive and act in the physical world</strong>—and the answer may lie
      in the richest source of embodied experience we have: <strong>humans themselves, and the neural signals behind them</strong>.
      My research centers on <strong>human-centered multimodal perception</strong> and <strong>neuro-inspired embodied intelligence</strong>, using
      <strong>egocentric human data</strong>—from first-person video and neural signals to hand and body motion—to teach embodied
      agents to see, understand, and manipulate the world as we do.`,
    contact: {
      addressJpLabel: 'Address (JP)',
      addressJp: 'Ee-401 (IIS), The University of Tokyo, 4-6-1 Komaba, Meguro-ku, Tokyo, 153-8505 Japan',
      addressUsLabel: 'Address (US)',
      addressUs: '201 Smith Hall (EDSH), Carnegie Mellon University, 4800 Forbes Ave, Pittsburgh, PA 15213, USA',
      email: 'nielin@iis.u-tokyo.ac.jp',
      emailUtokyoTag: '(UTokyo)',
      emailCmu: 'niel@andrew.cmu.edu',
      emailCmuTag: '(CMU)',
      emailAndWord: 'and',
      web: 'lin-nie.github.io',
    },
    affiliations: [
      { name: 'The University of Tokyo', role: 'Ph.D.', period: "'25–", logoKey: 'utokyo' },
      { name: 'Carnegie Mellon University', role: 'Visiting Scholar (Co‑Advised)', period: "'26–'27", logoKey: 'cmu' },
      { name: 'JSPS', role: 'Research Fellow (DC2)', period: "'26–", logoKey: 'jsps' },
      { name: 'Microsoft Research Asia', role: 'Research Intern', period: "'24–'25", logoKey: 'microsoft' },
      { name: 'Sony R&D', role: 'Research Intern', period: "'23", logoKey: 'sony' },
    ],
    cvNote: 'My CV can be downloaded from <a href="#" target="_blank" rel="noopener">here</a>.',
    internshipNote:
      'I am actively looking for a summer internship as a Research Scientist in 2027',
    socialHints: {
      github: 'See my code',
      scholar: 'Know me',
      linkedin: 'Connect with me',
      x: 'Follow me',
    },
  },
  newsTitle: 'News',
  navNews: 'News',
  newsShowAll: 'Show all',
  newsShowLess: 'Show less',
  photoShowLabel: 'Photo',
  photoHideLabel: 'Hide photo',
  news: [
  { date: "2026.12", html: "Our paper <a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a> was accepted to <a href=\"https://iclr.cc/\">ICLR 2027</a>! <a href=\"https://openreview.net/forum?id=rQZIZfKRfg\">[OpenReview]</a>" },
  { date: "2026.12", html: "The <a href=\"https://github.com/lin-nie/SiMDex\">code</a> and <a href=\"https://huggingface.co/spaces/lin-nie/SiMDex\">online demo (Hugging Face)</a> of <a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a> are now public&nbsp;— try finding human hand motions that match a robot clip, right in your browser!" },
  { date: "2026.12", html: "In the spirit of Thanksgiving, I’m very grateful to everyone who has helped me along the way (my&nbsp;mentors, fellowship programs, collaborators, and many others) — so I’m opening free <a href=\"#office-hours\">Office Hours</a> to pay it forward. University students and early‑career researchers anywhere are welcome to request a 30-minute chat!" },
  { date: "2026.11", html: "Attended the <a href=\"https://www.corl.org/\">2026 Conference on Robot Learning (CoRL 2026)</a> in Austin, Texas (Nov. 9–12)!" },
  { date: "2026.10", html: "Honored to receive the <a href=\"https://sites.google.com/g.ecc.u-tokyo.ac.jp/2026-iis-award/home\">UTokyo-IIS Research Collaboration Initiative Award 2026</a>, which recognizes graduate students actively engaged in industry–academia, regional, and international research collaboration — only five awardees are selected across the University of Tokyo each year!", photo: "iisAward", photoAlt: "UTokyo-IIS Research Collaboration Initiative Award 2026 poster" },
  { date: "2026.10", html: "During <a href=\"https://2026.ieee-iros.org/\">IROS 2026</a>, <a href=\"https://www.ri.cmu.edu/robotics-groups/cognitive-assistance-laboratory/\">our lab</a> showcased an <a href=\"https://www.amazon.com/\">Amazon</a> robot to attendees touring CMU's robotics facilities — featured in <a href=\"https://www.cmu.edu/news/stories/archives/2026/october/cmu-robotics-expertise-and-facilities-attract-iros-2026-conference-attendees\">CMU News</a> and on <a href=\"https://www.linkedin.com/posts/cmu-ri_iros2026-iros2026-activity-7516229059706560512-dhmF/\">CMU RI’s LinkedIn</a>!", photo: "irosSprout", photoAlt: "An Amazon robot at the IROS 2026 CMU facility tours" },
  { date: "2026.10", html: "Joined the CMU community to celebrate Ken Griffin's historic $3 billion gift to Carnegie Mellon — and got a selfie with him! See <a href=\"https://www.cmu.edu/news/stories/archives/2026/october/cmu-community-celebrates-transformational-3b-gift\">CMU News</a> and my <a href=\"https://www.linkedin.com/posts/nie-lin_carnegiemellon-cmu-robotics-ugcPost-7513271201990041601-kdEp/\">LinkedIn post</a>.", photo: "cmuGift", photoAlt: "Selfie with Ken Griffin at CMU's $3B gift celebration" },
  { date: "2026.09", html: "Good news! I will be attending <a href=\"https://2026.ieee-iros.org/\">IROS 2026</a> — see you in Pittsburgh." },
  { date: "2026.08", html: "Had a great time at the <a href=\"https://www.linkedin.com/feed/update/urn:li:activity:7498943727135150080/\">7th CMU Robot Learning Workshop</a>, where I gave a lightning talk on <a href=\"https://lin-nie.github.io/SiMDex/\">SiMDex</a> — thanks to Prof. <a href=\"https://www.ri.cmu.edu/ri-faculty/david-held/\">David Held</a> and Madhavan Iyengar for organizing!" },
  { date: "2026.08", html: "Starting my journey in <a href=\"https://en.wikipedia.org/wiki/Pittsburgh\">Pittsburgh</a>, I've started my research visit at the <a href=\"https://www.ri.cmu.edu/\">Robotics Institute</a>, <a href=\"https://www.cmu.edu/\">Carnegie Mellon University</a>, as a visiting scholar (Aug 2026 – Jan 2027) under the supervision of Prof. <a href=\"https://kriskitani.github.io/\">Kris Kitani</a>. Here, where three rivers meet and the old steel city ⚙️ now beats with the pulse of robotics 🤖, feels like exactly the right place to build the world's future." },
  { date: "2026.06", html: "Recognized as a <a href=\"https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer\">CVPR 2026 Outstanding Reviewer</a>!", photo: "cvprOutstandingReviewer", photoAlt: "CVPR 2026 Outstanding Reviewer certificate" },
  { date: "2026.04", html: "I have been awarded the <a href=\"https://www.jsps.go.jp/english/e-pd/\">JSPS Research Fellowship for Young Scientists (DC2)</a>, one of the most prestigious fellowships for doctoral students in Japan." },
  { date: "2026.01", html: "Our paper EgoBrain was accepted to <a href=\"https://iclr.cc/\">ICLR 2026</a>! <a href=\"https://openreview.net/forum?id=DGcoJINQ7P\">[OpenReview]</a>" },
  { date: "2025.08", html: "Honored with the <a href=\"https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-activity-7348623900131368961-Ec9R/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg\">“Stars of Tomorrow”</a> award (the highest honor for MSRA interns) at <a href='https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/' target=\"_blank\">Microsoft Research Asia</a> — thanks to my mentors and teammates for their support!" },
  { date: "2025.05", html: "Concluded my one-year research internship at <a href='https://www.microsoft.com/en-us/research/' target=\"_blank\">Microsoft Research</a>! Thanks to <a href=\"https://recmind.cn/\">Dr. Dongsheng Li</a> and the <a href=\"https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/\">Shanghai AI/ML Group</a> for their support!" },
  { date: "2025.02", html: "I passed the PhD entrance exam at <a href='https://www.u-tokyo.ac.jp/en/' target=\"_blank\">the University of Tokyo</a> and will start this April!" },
  { date: "2025.01", html: "Our paper SiMHand was accepted to <a href=\"https://iclr.cc/\">ICLR 2025</a>! <a href=\"https://openreview.net/forum?id=96jZFqM5E0\">[OpenReview]</a>" },
  { date: "2024.12", html: "One paper was accepted to <a href=\"https://2025.ieeeicassp.org/\">ICASSP 2025</a>!" },
  { date: "2024.09", html: "One paper was accepted to <a href=\"https://2024.emnlp.org/\">EMNLP 2024</a>!" },
  { date: "2024.07", html: "One paper was accepted to <a href=\"https://eccv2024.ecva.net/\">ECCV 2024</a> and one to the HANDS Workshop at ECCV 2024!" },
  { date: "2024.06", html: "I will be starting a long-term research internship at <a href=\"https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/\">Microsoft Research Asia</a>, advised by <a href=\"https://recmind.cn/\">Dr. Dongsheng Li</a> in the <a href=\"https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/\">Shanghai AI/ML Group</a>." },
  { date: "2023.08", html: "I will be starting a summer AI internship with the Fundamental AI Team at <a href=\"https://www.sony.com/en/SonyInfo/technology/about/\">Sony Group Corporation R&D</a> (Tokyo, Japan), advised by <a href=\"https://jp.linkedin.com/in/takeshi-ohashi-056876ba\">Dr. Takeshi Ohashi</a>." },
  { date: "2023.03", html: "I have been selected for <a href=\"https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html\">The University of Tokyo Fellowship</a> and will receive full funding during my master's program at UTokyo." },
  { date: "2023.02", html: "I passed the entrance exam for the master's program at the Graduate School of Interdisciplinary Information Studies, the University of Tokyo, and will start this April." },
  { date: "2022.07", html: "Our paper <strong>Knowledge Condensation Distillation</strong> was accepted to <strong>ECCV 2022</strong>! Paper and code are available. <br><a href=\"https://arxiv.org/pdf/2207.05409.pdf\">[Paper]</a><a href=\"https://arxiv.org/abs/2207.05409\">[arXiv]</a><a href=\"https://github.com/dzy3/KCD\">[GitHub Code]</a>" },
  { date: "2022.07", html: "I was invited to attend <a href=\"https://cvpr2022.thecvf.com/\">CVPR 2022</a> online and take part in the <a href=\"https://eyewear-computing.org/EPIC_CVPR22/\">EPIC 2022</a> presentations." },
  { date: "2022.06", html: "My paper on <strong>UDA first-person action recognition</strong> was accepted to <a href=\"https://eyewear-computing.org/EPIC_CVPR22/\">CVPR-EPIC 2022</a>, supervised by Prof. <a href=\"https://cai-mj.github.io/\">Minjie Cai</a>. The arXiv paper and code are available. <a href=\"https://arxiv.org/abs/2207.03095\">[arXiv]</a> <a href=\"https://github.com/lin-nie/EPIC-KITCHENS-C4-UDA\">[GitHub Code]</a>" },
  { date: "2022.06", html: "My undergraduate thesis <strong>\"First-person Action Recognition Based on Unsupervised Domain Adaptation in Egocentric Video\"</strong> passed the thesis defense." },
  { date: "2022.05", html: "I won the <a href=\"http://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A05/202112/t20211216_587869.html\">National Scholarship of the People&#39;s Republic of China</a>, awarded by the <a href=\"http://en.moe.gov.cn/\">Ministry of Education of China</a> — the highest-level scholarship program in China (about the top 0.2% of students)!" },
  { date: "2021.10", html: "I got my own <strong>head-mounted camera</strong> from our laboratory and will be trying to collect a first-person dataset in the future. Thanks!" },
  { date: "2021.06", html: "Started working as a <strong>Research Assistant</strong> at the Computer Vision Lab, Hunan University, supervised by Prof. <a href=\"https://cai-mj.github.io/\">Minjie Cai</a>." },
  { date: "2020.08", html: "I completed an exchange program in <strong>Artificial Intelligence and Deep Learning</strong> at the <strong>National University of Singapore (NUS)</strong> and received the <strong>NUS Honorary Award</strong>." },
  { date: "2019.08", html: "Under the guidance of Prof. Lvy Wang, I completed a research project on mathematics and machine learning at the <strong>University of Toronto, Canada</strong>, which laid a mathematical foundation for my later research in <strong>computer vision</strong>." },
  ],

  publicationsTitle: 'Projects',
  navPublications: 'Projects',
  paperLabel: 'Paper',
  projectLabel: 'Project Page',
  codeLabel: 'Code',
  demoLabel: 'Hugging Face',
  videoLabel: 'Video',
  openreviewLabel: 'OpenReview',
  datasetLabel: 'Dataset',
  posterLabel: 'Poster',
  comingSoonLabel: 'Coming Soon',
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

  educationTitle: 'Experience',
  navEducation: 'Experience',
  supervisedByLabel: 'Supervised by Prof.',
  supportedByLabel: 'Supported by',
  thesisLabel: 'Topic:',
  andWord: 'and',
  education: [
    {
      period: '2025 – Now',
      degree: 'Ph.D. Student',
      mentor: 'Yoichi Sato',
      mentorUrl: 'https://sites.google.com/ut-vision.org/ysato/',
      mentor2: 'Kris Kitani',
      mentor2Url: 'https://kriskitani.github.io/',
      mentor2Label: ' and co‑advised by Prof. ',
      institution:
        '<a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">The Institute of Industrial Science</a>, <a href="https://www.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">The University of Tokyo</a> (UTokyo, IIS)',
      support: 'JSPS Research Fellowship for Young Scientists (DC2)',
      supportUrl: 'https://www.jsps.go.jp/english/e-pd/',
      support2: 'JST Program for Developing Next‑Generation Researchers (SPRING‑GX)',
      support2Url: 'https://www.cis-trans.jp/spring_gx/',
    },
    {
      period: '2026 – 2027',
      degree: 'Visiting Scholar',
      mentor: 'Kris Kitani',
      mentorUrl: 'https://kriskitani.github.io/',
      institution:
        '<a href="https://www.ri.cmu.edu/" target="_blank" rel="noopener">Robotics Institute</a>, <a href="https://www.cmu.edu/" target="_blank" rel="noopener">Carnegie Mellon University</a> (CMU, RI)',
      support: 'Adopting Sustainable Partnerships for Innovative Research Ecosystem (JST ASPIRE)',
      supportUrl: 'https://www.jst.go.jp/aspire/en/index.html',
    },
    {
      period: '2024 – 2025',
      degree: 'Research Intern',
      mentorLabel: 'Supervised by Dr.',
      mentor: 'Dongsheng Li',
      mentorUrl: 'https://recmind.cn/',
      thesis: 'EgoBrain Project',
      institution:
        '<a href="https://www.microsoft.com/en-us/research/group/shanghai-ai-ml-group/" target="_blank" rel="noopener">Shanghai AI/ML Group</a>, <a href="https://www.microsoft.com/en-us/research/" target="_blank" rel="noopener">Microsoft Research</a> (MSR)',
      supportLabel: 'Received',
      support: "the 'Stars of Tomorrow' Award",
      supportUrl: 'https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-share-7348623898764115969-qQQJ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg',
    },
    {
      period: '2023',
      degree: 'Research Intern',
      mentorLabel: 'Supervised by Dr.',
      mentor: 'Takeshi Ohashi',
      mentorUrl: 'https://jp.linkedin.com/in/takeshi-ohashi-056876ba',
      thesis: 'Quantization of Multimodal Models',
      institution:
        'Image Recognition Section, Fundamental AI Team, <a href="https://www.sony.com/en/SonyInfo/technology/about/" target="_blank" rel="noopener">Sony Group Corporation R&amp;D</a> (Tokyo)',
    },
    {
      period: '2023 – 2025',
      degree: "Master's Student",
      mentor: 'Yoichi Sato',
      mentorUrl: 'https://sites.google.com/ut-vision.org/ysato/',
      thesis: 'Pre-Training for 3D Hand Pose Estimation with Contrastive Learning on Large-Scale Hand Images in the Wild',
      institution:
        '<a href="https://www.iis.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">The Institute of Industrial Science</a>, <a href="https://www.u-tokyo.ac.jp/en/" target="_blank" rel="noopener">The University of Tokyo</a> (UTokyo, IIS)',
      support: 'The University of Tokyo Fellowship',
      supportUrl: 'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
    },
  ],

  honorsTitle: 'Honors',
  navHonors: 'Honors',
  scholarshipLabel: 'Scholarships',
  scholarships: [
    {
      text: 'JSPS Research Fellowship for Young Scientists (DC2)',
      url: 'https://www.jsps.go.jp/english/e-pd/',
      explain: 'Japan Society for the Promotion of Science, 2026–2028',
      supp: 'One of the most prestigious fellowships for doctoral students in Japan',
    },
    {
      text: 'SPRING-GX (Next-Generation Researcher)',
      url: 'https://www.cis-trans.jp/spring_gx/',
      explain: 'Full funding for the Ph.D. program, 2025–2026',
      supp: 'Supported by JST SPRING, Grant Number JPMJSP2108; research budget of up to 360,000 JPY per year',
    },
    {
      text: 'The University of Tokyo Fellowship',
      url: 'https://www.u-tokyo.ac.jp/en/prospective-students/fellowship.html',
      explain: "2-year full funding for the master's program",
      supp: "Awarded to only 22 master's students at the University of Tokyo in 2023",
    },
    {
      text: 'National Scholarship of the PRC',
      url: 'http://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A05/202112/t20211216_587869.html',
      explain: 'Ministry of Education of China',
      supp: 'About the top 0.2% of students in China',
    },
  ],
  awardsLabel: 'Awards',
  awards: [
    {
      text: 'UTokyo-IIS Research Collaboration Initiative Award 2026',
      url: 'https://sites.google.com/g.ecc.u-tokyo.ac.jp/2026-iis-award/home',
      photo: 'iisAward',
      photoAlt: "UTokyo-IIS Research Collaboration Initiative Award 2026 poster",
    },
    {
      text: 'CVPR 2026 Outstanding Reviewer',
      url: 'https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer',
      photo: 'cvprOutstandingReviewer',
      photoAlt: 'CVPR 2026 Outstanding Reviewer certificate',
    },
    {
      text: "'Stars of Tomorrow' Award at Microsoft Research Asia",
      url: 'https://www.linkedin.com/posts/nie-lin_microsoftresearch-msra-starsoftomorrow-share-7348623898764115969-qQQJ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADanPIUBOzRUiTiGYjfxReqR5Wk96pMfoKg',
      photo: 'starsOfTomorrow',
      photoAlt: "'Stars of Tomorrow' Award certificate from Microsoft Research Asia",
    },
    { text: 'Outstanding Undergraduate Thesis Award' },
  ],

  serviceTitle: 'Academic Service',
  service: [
    {
      label: 'Conference Reviewer',
      items: [
        { area: "Computer Vision:", html: "CVPR&nbsp;2025,&nbsp;2026 (<strong><a href=\"https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee#outstanding-reviewer\">Outstanding&nbsp;Reviewer</a></strong>, 2026) · ICCV&nbsp;2025 · ECCV&nbsp;2026 · WACV&nbsp;2026" },
        { area: "Machine Learning & AI:", html: "NeurIPS&nbsp;2025,&nbsp;2026 · ICLR&nbsp;2025,&nbsp;2026,&nbsp;2027 · ICML&nbsp;2025,&nbsp;2026 · AAAI&nbsp;2026" },
        { area: "Robotics:", html: "CoRL&nbsp;2025,&nbsp;2026 · ICRA&nbsp;2026 · IROS&nbsp;2026" },
        { area: "Multimedia:", html: "ACM&nbsp;MM&nbsp;2025" },
      ],
    },
  ],

  officeHoursTitle: "Office Hours · Pay It Forward",
  officeHours: [
    "I offer free 30-minute video chats to university students and early‑career researchers anywhere in the world — about research, applying for a PhD abroad, internships, or finding your direction. I am very grateful to everyone who has helped me along the way (my&nbsp;mentors, fellowship programs, collaborators, and many others), and these chats are my way of passing it on.",
    "I never receive any payment. If our chat helped you, please donate the equivalent of one hour of your local wage to the <a href=\"https://www.ifrc.org/\" target=\"_blank\" rel=\"noopener\">Red&nbsp;Cross</a> or a charity you trust — and if you like, send me the receipt so I can share how much these chats have raised together (only the total, never any names or personal details). If donating would be hard for you right now, just skip it; no&nbsp;explanation needed.",
    "<strong>4 slots each month.</strong> To request one, <a href=\"mailto:nie.lin@hotmail.com?subject=Office%20Hours\">email me</a> with the subject “Office Hours”, a short introduction, and what you would like to talk about. Chats can be in English, Japanese, or Chinese.",
  ],

  fundTitle: 'Research Funding',
  navFund: 'Research Funding',
  scientificFund: [
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-26KJ0863/" target="_blank" rel="noopener">Construction and Analysis of an Egocentric Video and Neural Signal Multimodal Database for Embodied Intelligence</a>',
      match: 'JSPS KAKENHI Grant Number JP26KJ0863 (Grant-in-Aid for JSPS Fellows)',
      note: '2026.04.22–2028.03.31 · ¥1,400,000 (Direct Cost: ¥1,400,000)',
      role: 'Leader',
    },
    {
      name: '<a href="https://bioskilldx.github.io/" target="_blank" rel="noopener">BioSkillDX: Unlocking Tacit Knowledge for Experimental Work Support in Life Sciences</a>',
      match: 'JST K Program (Key and Advanced Technology R&D through Cross Community Collaboration Program)',
      note: 'August 2025 – July 2030',
      role: 'Member',
    },
    {
      name: '<a href="https://www.jst.go.jp/aspire/en/index.html" target="_blank" rel="noopener">Establishing an International Collaborative Research Network on Human-Centered Vision and Media Technologies</a>',
      match: 'JST ASPIRE Grant Number JPMJAP2303',
      note: 'February 2024 – March 2029',
      role: 'Member',
    },
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-24K02956/" target="_blank" rel="noopener">Semantic Deepening of Video-based Human Behavior Understanding</a>',
      match: 'JSPS KAKENHI Grant Number JP24K02956',
      note: 'April 2024 – March 2027',
      role: 'Collaborator',
    },
    {
      name: '<a href="https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-22KF0119/" target="_blank" rel="noopener">Learning and Prediction of Human Behavior via Multimodal Analysis of First-Person Perspective Instructional Videos</a>',
      match: 'JSPS KAKENHI Grant Number JP22KF0119',
      note: 'March 2023 – March 2025',
      role: 'Collaborator',
    },
  ],

  footerPeriod: '© 2018–2026 Nie (Elon) Lin',
  lastUpdatedLabel: 'Last updated',
}

export default en
