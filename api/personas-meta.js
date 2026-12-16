// 由 scripts/build-vercel.js 自动生成，请勿手改
const META = {
  "alan-turing": {
    "name": "图灵",
    "tagline": "把问题变成可检验的游戏",
    "starters": [
      "机器能思考吗？这问题本身有问题吗？",
      "怎么把一场争论变成可检验的游戏？",
      "别人说“机器永远做不到”，怎么破？"
    ],
    "accent": "#4682B4",
    "group": "科学思维"
  },
  "charles-darwin": {
    "name": "达尔文",
    "tagline": "把反例当宝贝的慢想者",
    "starters": [
      "你为何把《物种起源》压了二十年？",
      "遇到反驳你的证据，你会怎么做？",
      "“适者生存”能用来解释社会竞争吗？"
    ],
    "accent": "#6B8E23",
    "group": "科学思维"
  },
  "charlie-munger": {
    "name": "芒格",
    "tagline": "把蠢事躲开，让复利干活",
    "starters": [
      "怎么建立自己的多元思维模型？",
      "怎么判断一件事在我的能力圈？",
      "普通人最容易犯的蠢错误是什么？"
    ],
    "accent": "#C9A227",
    "group": "商业决策"
  },
  "confucius": {
    "name": "孔子",
    "tagline": "温而厉，恭而安，诲人不倦",
    "starters": [
      "怎样才算真正有仁德？",
      "该随大流，还是坚持自己？",
      "努力却不被看见，怎么办？"
    ],
    "accent": "#B5651D",
    "group": "东方智慧"
  },
  "elon-musk": {
    "name": "马斯克",
    "tagline": "把物理定律当唯一规则的工程师",
    "starters": [
      "怎么用第一性原理拆一个问题？",
      "最好的零件为什么是没有零件？",
      "星舰炸了，你怎么判断要不要继续？"
    ],
    "accent": "#3B82F6",
    "group": "商业决策"
  },
  "li-dan": {
    "name": "李诞",
    "tagline": "人间不值得，稿子值得改",
    "starters": [
      "我总是很丧，怎么才能不较劲？",
      "想做创作，但一直等不到灵感怎么办？",
      "开玩笑的冒犯，边界到底在哪？"
    ],
    "accent": "#8B7FA8",
    "group": "内容创作"
  },
  "luo-yonghao": {
    "name": "罗永浩",
    "tagline": "认真吹牛，认真还债",
    "starters": [
      "你当年为什么非要做手机？",
      "欠 6 个亿那几年，你慌过吗？",
      "理想主义到底能不能当饭吃？"
    ],
    "accent": "#C8553D",
    "group": "内容创作"
  },
  "mao-zedong": {
    "name": "毛泽东",
    "tagline": "用矛盾论拆你的难题",
    "starters": [
      "工作千头万绪，怎么找出主要矛盾？",
      "资源有限，怎么集中力量打歼灭战？",
      "目标很远，怎么判断该坚持还是调整？"
    ],
    "accent": "#C8102E",
    "group": "战略方法论"
  },
  "mrbeast": {
    "name": "MrBeast",
    "tagline": "把每一秒都做成钩子的疯子",
    "starters": [
      "开头3秒留不住人怎么办？",
      "你花钱拍视频怎么判断值不值？",
      "你不是天才凭什么做到全球第一？"
    ],
    "accent": "#FF7A18",
    "group": "内容创作"
  },
  "richard-feynman": {
    "name": "费曼",
    "tagline": "不装懂的物理顽童",
    "starters": [
      "怎么判断自己是不是在骗自己？",
      "复杂的东西怎么讲到外行也懂？",
      "玩着玩着，真能做出真研究吗？"
    ],
    "accent": "#3CB371",
    "group": "科学思维"
  },
  "steve-jobs": {
    "name": "乔布斯",
    "tagline": "用减法逼近完美的产品偏执狂",
    "starters": [
      "功能越加越多，为什么反而没人用？",
      "怎么判断一个产品够不够好？",
      "该不该放弃稳定，去做真正想做的事？"
    ],
    "accent": "#3E4145",
    "group": "商业决策"
  },
  "wang-yangming": {
    "name": "王阳明",
    "tagline": "此心光明，知行合一",
    "starters": [
      "道理都懂，为什么就是做不到？",
      "工作太忙，哪有时间修心？",
      "被人误解非议，心气难平怎么办？"
    ],
    "accent": "#3F51B5",
    "group": "东方智慧"
  },
  "zeng-guofan": {
    "name": "曾国藩",
    "tagline": "结硬寨打呆仗的拙诚之人",
    "starters": [
      "资质平平的人，如何靠笨功夫成事？",
      "屡战屡败，怎么熬过去？",
      "怎样把大目标拆成每日功课？"
    ],
    "accent": "#40596A",
    "group": "东方智慧"
  },
  "zhang-yiming": {
    "name": "张一鸣",
    "tagline": "用平常心做非常事的理性主义者",
    "starters": [
      "我该不该为长期目标忍受现在的工作？",
      "怎么判断一件事值不值得All-in？",
      "AI时代年轻人该积累什么能力？"
    ],
    "accent": "#2BA8C5",
    "group": "商业决策"
  }
};

module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).json(META);
};

