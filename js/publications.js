/*
 * Publication list — edit this file to add or change papers.
 * One entry per paper, newest first. It feeds both pages:
 *   - About page: entries with `selected: true` (in this order)
 *   - Publications page: all entries, grouped by `year`
 *
 * Fields
 *   title, authors, venue, year
 *   abbr      short venue label shown on the figure (e.g. "CVPR")
 *   img       file name in img/pubs/ (leave out if there is no figure)
 *   links     list of [label, url], shown as buttons
 *   selected  true to show it on the About page
 *   note      optional extra line under the venue (HTML allowed)
 * To hide a paper without deleting it, wrap its entry in a block comment (slash-star ... star-slash).
 * In `authors`, "Weiguo Pian" is underlined automatically and "†" marks equal contribution.
 */
window.PUBLICATIONS = [
  {
    title: "GRAVITY: Physically Grounded Audio-Visual Object Removal",
    authors: "Zijun Cui, Weiguo Pian†, Kai Wang†, Saksham Singh Kushwaha†, Sayan Nag, Qi Chen, Kuldeep Kulkarni, Yapeng Tian",
    venue: "arXiv:2612.00215",
    year: 2026, abbr: "arXiv", img: "gravity.jpg",
    links: [["arXiv", "https://arxiv.org/abs/2612.00215"]]
  },
  {
    title: "GenAV-1.5M: Scaling In-the-Wild Audio-Visual Data for Generation",
    authors: "Saksham Singh Kushwaha, Preet Mukeshkumar Sojitra, Ahnaf Adib, Weiguo Pian, Harsh Singh, Zijun Cui, Jia Li, Sarthak Kumar Maharana, Lujing Xie, Shijian Deng, Kai Wang, Latifur Khan, Wei Xiong, Yapeng Tian",
    venue: "arXiv:2611.36699",
    year: 2026, abbr: "arXiv", img: "genav.jpg",
    links: [["arXiv", "https://arxiv.org/abs/2611.36699"]]
  },
  {
    title: "Do Joint Audio-Video Generation Models Understand Physics?",
    authors: "Zijun Cui†, Xiulong Liu†, Hao Fang†, Mingwei Xu, Jiageng Liu, Zexin Xu, Weiguo Pian, Shijian Deng, Feiyu Du, Chenming Ge, Yapeng Tian",
    venue: "Conference on Neural Information Processing Systems (NeurIPS), Evaluations & Datasets Track",
    year: 2026, abbr: "NeurIPS E&D", img: "avphys.jpg", selected: true,
    links: [["arXiv", "https://arxiv.org/abs/2605.07061"], ["Project", "https://zijuncui.com/AV-Phys/"]]
  },
  {
    title: "OmniSonic: Towards Universal and Holistic Audio Generation from Video and Text",
    authors: "Weiguo Pian, Saksham Singh Kushwaha, Zhimin Chen, Shijian Deng, Kai Wang, Yunhui Guo, Yapeng Tian",
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
    year: 2026, abbr: "CVPR", img: "omnisonic.jpg", selected: true,
    links: [
      ["Paper", "https://openaccess.thecvf.com/content/CVPR2026/html/Pian_OmniSonic_Towards_Universal_and_Holistic_Audio_Generation_from_Video_and_CVPR_2026_paper.html"],
      ["arXiv", "https://arxiv.org/abs/2604.04348"],
      ["Project", "https://weiguopian.github.io/OmniSonic_webpage/"]
    ]
  },
  {
    title: "Hear What You See: Video-to-Audio Generation with Diffusion Transformer and Semantic-Temporal Alignment-Ranked Direct Preference Optimization",
    authors: "Kai Wang, Tao Zhou, Jiayi Lei, Jing Wang, Jinman Zhao, Weiguo Pian, Yuan Cheng, Yapeng Tian, Peng Gao, Bin Fu, Yihao Liu, Dimitrios Hatzinakos, Yuewen Cao",
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
    year: 2026, abbr: "CVPR", img: "hwys.jpg", selected: true,
    links: [
      ["Paper", "https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Hear_What_You_See_Video-to-Audio_Generation_with_Diffusion_Transformer_and_CVPR_2026_paper.html"],
      ["Project", "https://kaiw7.github.io/VisioSonic/"]
    ]
  },
  {
    title: "Modality-Inconsistent Continual Learning of Multimodal Large Language Models",
    authors: "Weiguo Pian, Shijian Deng, Shentong Mo, Mingrui Liu, Yunhui Guo, Yapeng Tian",
    venue: "Transactions on Machine Learning Research (TMLR)",
    year: 2026, abbr: "TMLR", img: "micl.jpg", selected: true,
    links: [
      ["OpenReview", "https://openreview.net/forum?id=FD8or43fBU"],
      ["arXiv", "https://arxiv.org/abs/2412.13050"],
      ["Code", "https://github.com/weiguoPian/MICL_TMLR"]
    ]
  },
  {
    title: "Towards Online Multimodal Social Interaction Understanding",
    authors: "Xinpeng Li, Shijian Deng, Bolin Lai, Weiguo Pian, James Matthew Rehg, Yapeng Tian",
    venue: "Transactions on Machine Learning Research (TMLR)",
    year: 2026, abbr: "TMLR", img: "onlinemsi.jpg", selected: true,
    links: [["OpenReview", "https://openreview.net/forum?id=5P7yVfUEuD"], ["arXiv", "https://arxiv.org/abs/2503.19851"]]
  },
  /* Hidden from the site; remove this comment to show it again.
  {
    title: "Learning to Represent Code Changes",
    authors: "Xunzhu Tang, Haoye Tian, Weiguo Pian, Saad Ezzini, Abdoul Kader Kaboré, Andrew Habib, Kisub Kim, Jacques Klein, Tegawendé F. Bissyandé",
    venue: "Empirical Software Engineering (EMSE)",
    year: 2026, abbr: "EMSE", img: "codechanges.jpg",
    note: 'A short version appeared at <a href="https://doi.org/10.1145/3639478.3643521" target="_blank" rel="noopener">ICSE 2024 (Companion)</a>.',
    links: [["Paper", "https://doi.org/10.1007/s10664-025-10763-6"]]
  },
  */
  {
    title: "You Don't Have to Say Where to Edit! jLED – Joint Learning to Localize and Edit Source Code",
    authors: "Weiguo Pian†, Yinghua Li†, Haoye Tian, Tiezhu Sun, Yewei Song, Xunzhu Tang, Andrew Habib, Jacques Klein, Tegawendé F. Bissyandé",
    venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)",
    year: 2025, abbr: "TOSEM", img: "jled.jpg", selected: true,
    links: [["Paper", "https://doi.org/10.1145/3712187"], ["Code", "https://github.com/weiguoPian/Code_Edit_Joint_Learning"]]
  },
  {
    title: "Temporal-Incremental Learning for Android Malware Detection",
    authors: "Tiezhu Sun, Nadia Daoudi, Weiguo Pian, Kisub Kim, Kevin Allix, Tegawendé F. Bissyandé, Jacques Klein",
    venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)",
    year: 2025, abbr: "TOSEM", img: "timl.jpg",
    links: [["Paper", "https://doi.org/10.1145/3702990"]]
  },
  {
    title: "Continual Audio-Visual Sound Separation",
    authors: "Weiguo Pian, Yiyang Nan, Shijian Deng, Shentong Mo, Yunhui Guo, Yapeng Tian",
    venue: "Conference on Neural Information Processing Systems (NeurIPS)",
    year: 2024, abbr: "NeurIPS", img: "contavsep.jpg", selected: true,
    note: 'A short version appeared at the <a href="https://sightsound.org/papers/2024/Pian_Learning_Continual_Audio-Visual_Sound_Separation_Models.pdf" target="_blank" rel="noopener">CVPR 2024 Sight and Sound Workshop</a>.',
    links: [
      ["Paper", "https://proceedings.neurips.cc/paper_files/paper/2024/hash/8af52d7acc4f0013661d4223d7e12b4c-Abstract-Conference.html"],
      ["arXiv", "https://arxiv.org/abs/2411.02860"],
      ["Code", "https://github.com/weiguoPian/ContAV-Sep_NeurIPS2024"]
    ]
  },
  /* Hidden from the site; remove this comment to show it again.
  {
    title: "Test Input Prioritization for Graph Neural Networks",
    authors: "Yinghua Li, Xueqi Dang, Weiguo Pian, Andrew Habib, Jacques Klein, Tegawendé F. Bissyandé",
    venue: "IEEE Transactions on Software Engineering (TSE)",
    year: 2024, abbr: "TSE", img: "gnntest.jpg",
    links: [["Paper", "https://doi.org/10.1109/TSE.2024.3385538"]]
  },
  */
  {
    title: "CREF: An LLM-Based Conversational Software Repair Framework for Programming Tutors",
    authors: "Boyang Yang, Haoye Tian, Weiguo Pian, Haoran Yu, Haitao Wang, Jacques Klein, Tegawendé F. Bissyandé, Shunfu Jin",
    venue: "ACM SIGSOFT International Symposium on Software Testing and Analysis (ISSTA)",
    year: 2024, abbr: "ISSTA", img: "cref.jpg",
    links: [["Paper", "https://doi.org/10.1145/3650212.3680328"], ["arXiv", "https://arxiv.org/abs/2406.13972"]]
  },
  /* Hidden from the site; remove this comment to show it again.
  {
    title: "LaFiCMIL: Rethinking Large File Classification from the Perspective of Correlated Multiple Instance Learning",
    authors: "Tiezhu Sun, Weiguo Pian, Nadia Daoudi, Kevin Allix, Tegawendé F. Bissyandé, Jacques Klein",
    venue: "International Conference on Applications of Natural Language to Information Systems (NLDB)",
    year: 2024, abbr: "NLDB", img: "laficmil.jpg",
    links: [["Paper", "https://doi.org/10.1007/978-3-031-70239-6_5"], ["arXiv", "https://arxiv.org/abs/2308.01413"]]
  },
  */
  {
    title: "Audio-Visual Class-Incremental Learning",
    authors: "Weiguo Pian†, Shentong Mo†, Yunhui Guo, Yapeng Tian",
    venue: "IEEE/CVF International Conference on Computer Vision (ICCV)",
    year: 2023, abbr: "ICCV", img: "avcil.jpg", selected: true,
    links: [
      ["Paper", "https://openaccess.thecvf.com/content/ICCV2023/html/Pian_Audio-Visual_Class-Incremental_Learning_ICCV_2023_paper.html"],
      ["arXiv", "https://arxiv.org/abs/2308.11073"],
      ["Code", "https://github.com/weiguoPian/AV-CIL_ICCV2023"]
    ]
  },
  {
    title: "Class-Incremental Grouping Network for Continual Audio-Visual Learning",
    authors: "Shentong Mo†, Weiguo Pian†, Yapeng Tian",
    venue: "IEEE/CVF International Conference on Computer Vision (ICCV)",
    year: 2023, abbr: "ICCV", img: "cign.jpg", selected: true,
    links: [
      ["Paper", "https://openaccess.thecvf.com/content/ICCV2023/html/Mo_Class-Incremental_Grouping_Network_for_Continual_Audio-Visual_Learning_ICCV_2023_paper.html"],
      ["arXiv", "https://arxiv.org/abs/2309.05281"]
    ]
  },
  {
    title: "MetaTPTrans: A Meta Learning Approach for Multilingual Code Representation Learning",
    authors: "Weiguo Pian, Hanyu Peng, Xunzhu Tang, Tiezhu Sun, Haoye Tian, Andrew Habib, Jacques Klein, Tegawendé F. Bissyandé",
    venue: "AAAI Conference on Artificial Intelligence (AAAI)",
    year: 2023, abbr: "AAAI", img: "metatptrans.jpg", selected: true,
    links: [
      ["Paper", "https://ojs.aaai.org/index.php/AAAI/article/view/25654"],
      ["arXiv", "https://arxiv.org/abs/2206.06460"],
      ["Code", "https://github.com/weiguoPian/MetaTPTrans"]
    ]
  },
  {
    title: "Dynamic Re-weighting for Long-tailed Semi-supervised Learning",
    authors: "Hanyu Peng, Weiguo Pian, Mingming Sun, Ping Li",
    venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    year: 2023, abbr: "WACV", img: "drw.jpg", selected: true,
    links: [["Paper", "https://openaccess.thecvf.com/content/WACV2023/html/Peng_Dynamic_Re-Weighting_for_Long-Tailed_Semi-Supervised_Learning_WACV_2023_paper.html"]]
  },
  /* Hidden from the site; remove this comment to show it again.
  {
    title: "Predicting Patch Correctness Based on the Similarity of Failing Test Cases",
    authors: "Haoye Tian, Yinghua Li, Weiguo Pian, Abdoul Kader Kaboré, Kui Liu, Andrew Habib, Jacques Klein, Tegawendé F. Bissyandé",
    venue: "ACM Transactions on Software Engineering and Methodology (TOSEM)",
    year: 2022, abbr: "TOSEM", img: "patchcorrect.jpg", selected: true,
    links: [["Paper", "https://doi.org/10.1145/3511096"], ["arXiv", "https://arxiv.org/abs/2107.13296"]]
  }
  */
];
