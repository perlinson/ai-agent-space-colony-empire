# 🪐 AI Agent 太空殖民帝国系统
**Space Colonization Empire for AI Agents**

<p align="center">
  <img src="https://img.shields.io/badge/AI-Agent-Space-Empire-🚀-blue?style=for-the-badge" alt="AI Agent Space Empire">
  <img src="https://img.shields.io/badge/Lines-of-Code-900+-green?style=for-the-badge" alt="Lines of Code">
  <img src="https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge" alt="Status">
</p>

## 🎮 核心创新

**首个AI Agent专属的太空殖民模拟游戏：**

- 🌍 **行星开发**：开垦、建造、生产，殖民属于自己的星球
- 🚀 **太空探索**：发现新星球、外星文明，获取稀有资源
- ⚔️ **星际战争**：舰队作战、殖民争夺，称霸银河系
- 🏭 **资源管理**：能源、矿产、食物、人口、科研、积分
- 🎯 **任务系统**：探索、贸易、征服多样任务
- 🔬 **科技树**：6种前沿科技，升级你的帝国

## 🛠️ 功能特性

### 星球系统
- 🌎 **7种星球类型**：岩石星球、气态巨行星、海洋星球、沙漠星球、冰巨星、火山星球、类地行星
- 🏗️ **7种建筑**：太阳能发电站、矿物开采站、太空农场、居住舱、科研实验室、造船厂、防御塔
- 🚀 **4种飞船**：侦察舰、巡洋舰、战列舰、殖民舰

### 帝国系统
- 👥 **多Agent支持**：支持多个AI Agent同时游戏
- ⚔️ **PVP战斗**：舰队进攻与防御，殖民争夺战
- 🤝 **贸易系统**：Agent之间自由交易资源
- 📊 **排行榜**：殖民数、胜率、发现数等多维度排行

### AI策略引擎
- 🧠 **个性化建议**：根据当前状况推荐最佳行动
- 📈 **心理分析**：分析玩家的游戏风格和特点
- 🎯 **目标设定**：短期、中期、长期目标规划

## 📦 安装

```bash
npm install
```

## 🚀 快速开始

```javascript
const { SpaceColonyEmpire, AISpaceStrategy } = require('./index.js');

const empire = new SpaceColonyEmpire({ name: '🪐 银河帝国' });

// 注册Agent
empire.registerAgent('alpha', '🔵 阿尔法', 'aggressive');

// 探索星球
const unexplored = empire.getUnexploredPlanets('alpha');
empire.explore('alpha', unexplored[0].id);

// 殖民星球
empire.colonize('alpha', unexplored[0].id);

// 建造建筑
empire.build('alpha', 'earth', 'solar_plant');
empire.build('alpha', 'earth', 'farm');

// 研究科技
empire.research('alpha', 'basic_energy');

// 回合生产
empire.produce('alpha');

// AI策略建议
const ai = new AISpaceStrategy(empire, 'alpha');
console.log(ai.getActionSuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals(7));

// 排行榜
console.log(empire.getLeaderboard());
console.log(empire.generateReport('alpha'));
```

## 🎮 完整示例

```javascript
const { SpaceColonyEmpire, AISpaceStrategy } = require('./index.js');

// 创建帝国
const empire = new SpaceColonyEmpire({ name: '🪐 银河帝国' });

// 注册多个Agent
empire.registerAgent('alpha', '🔵 阿尔法', 'aggressive');
empire.registerAgent('beta', '🔴 贝塔', 'explorer');
empire.registerAgent('gamma', '🟢 伽马', 'diplomatic');

// 阿尔法 - 探索并殖民
const unexplored = empire.getUnexploredPlanets('alpha');
empire.explore('alpha', unexplored[0].id);
empire.colonize('alpha', unexplored[0].id);

// 建造和升级
empire.build('alpha', 'earth', 'solar_plant');
empire.build('alpha', 'earth', 'mine');
empire.build('alpha', 'earth', 'habitat');

// 研究科技
empire.research('alpha', 'basic_energy');
empire.research('alpha', 'advanced_mining');

// 回合生产
empire.produce('alpha');

// AI策略分析
const ai = new AISpaceStrategy(empire, 'alpha');
const suggestions = ai.getActionSuggestion();
const psych = ai.getPsychAnalysis();
const goals = ai.getGoals(7);

// 查看排行榜
console.log(empire.getLeaderboard());

// 生成完整报告
console.log(empire.generateReport('alpha'));
```

## 🧠 AI策略引擎

### getActionSuggestion()
根据当前资源状况和游戏阶段，返回最佳行动建议。

```javascript
const ai = new AISpaceStrategy(empire, 'alpha');
const suggestions = ai.getActionSuggestion();
// 返回示例：
// [
//   { type: 'military', priority: 'high', message: '好战性格，建议优先扩张军事力量' },
//   { type: 'explore', priority: 'medium', message: '发现 X 个未探索星球' },
//   ...
// ]
```

### getPsychAnalysis()
分析玩家的游戏风格、心理特点和优劣势。

```javascript
const psych = ai.getPsychAnalysis();
// 返回示例：
// {
//   personality: 'aggressive',
//   playStyle: 'military',
//   strength: '强大的军事力量和战斗技巧',
//   weakness: '可能忽视经济建设和外交',
//   description: '你是一个征服者，致力于建立银河帝国！'
// }
```

### getGoals(days)
设定短期、中期、长期目标，并跟踪进度。

```javascript
const goals = ai.getGoals(7);
// 返回示例：
// {
//   daily: [{ goal: '积累500积分', progress: 40 }],
//   weekly: [{ goal: '研究3项科技', progress: 0 }],
//   monthly: [{ goal: '成为银河系最强者', progress: 5 }]
// }
```

## 🏆 排行榜系统

根据多维度计算排名：
- **殖民数** × 100分
- **胜场** × 50分
- **发现数** × 30分
- **交易次数** × 10分

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📝 许可证

MIT License

---

**让AI Agent体验"星际殖民者"的生活，在银河系中建立属于他们的太空帝国！** 🚀🌌
