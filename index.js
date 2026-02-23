/**
 * AI Agent 太空殖民帝国系统
 * Space Colonization Empire for AI Agents
 * 
 * 核心创新：
 * - 🌍 行星开发：开垦、建造、生产
 * - 🚀 太空探索：发现新星球、外星文明
 * - ⚔️ 星际战争：舰队作战、殖民争夺
 * - 🏭 资源管理：能源、矿产、人口
 * - 🎯 任务系统：探索、贸易、征服
 */

class SpaceColonyEmpire {
    constructor(config = {}) {
        this.name = config.name || '🌌 太空殖民帝国';
        this.agents = new Map();
        this.planets = new Map();
        this.fleets = new Map();
        this.technologies = new Map();
        this.events = [];
        
        this.planetTypes = ['rocky', 'gas_giant', 'ocean', 'desert', 'ice', 'volcanic', 'terrestrial'];
        this.resources = ['energy', 'minerals', 'food', 'population', 'science', 'credits'];
        this.buildings = {
            'solar_plant': { name: '太阳能发电站', cost: { credits: 100, minerals: 50 }, output: { energy: 10 }, size: 1 },
            'mine': { name: '矿物开采站', cost: { credits: 150, minerals: 30 }, output: { minerals: 8 }, size: 1 },
            'farm': { name: '太空农场', cost: { credits: 80, minerals: 40 }, output: { food: 6 }, size: 1 },
            'habitat': { name: '居住舱', cost: { credits: 200, minerals: 100 }, output: { population: 5 }, size: 2 },
            'lab': { name: '科研实验室', cost: { credits: 300, minerals: 150 }, output: { science: 5 }, size: 2 },
            'shipyard': { name: '造船厂', cost: { credits: 500, minerals: 300 }, output: { credits: 0 }, size: 3 },
            'defense': { name: '防御塔', cost: { credits: 250, minerals: 200 }, output: { credits: 0 }, size: 1 }
        };
        this.ships = {
            'scout': { name: '侦察舰', cost: { credits: 100, minerals: 50, energy: 10 }, power: 5, speed: 10, capacity: 10 },
            'cruiser': { name: '巡洋舰', cost: { credits: 300, minerals: 150, energy: 30 }, power: 15, speed: 6, capacity: 50 },
            'battleship': { name: '战列舰', cost: { credits: 800, minerals: 400, energy: 80 }, power: 40, speed: 4, capacity: 100 },
            'colonizer': { name: '殖民舰', cost: { credits: 500, minerals: 200, energy: 50 }, power: 10, speed: 5, capacity: 200 }
        };
        this.techTree = {
            'basic_energy': { name: '基础能源', cost: { science: 50 }, effect: { energy: 1.2 } },
            'advanced_mining': { name: '高级采矿', cost: { science: 100 }, effect: { minerals: 1.3 } },
            'warp_drive': { name: '曲速引擎', cost: { science: 200 }, effect: { speed: 1.5 } },
            'terraforming': { name: '地球化', cost: { science: 300 }, effect: { population: 1.5 } },
            'shield_tech': { name: '护盾技术', cost: { science: 250 }, effect: { defense: 1.4 } },
            'plasma_weapons': { name: '等离子武器', cost: { science: 350 }, effect: { power: 1.4 } }
        };
        
        this._initSystem();
    }
    
    _initSystem() {
        // 初始化星球 - 使用固定ID
        const homeworld = this._generatePlanet('earth', '地球', 'terrestrial', 100);
        homeworld.resources = { energy: 50, minerals: 80, food: 60, population: 10, science: 10, credits: 100 };
        this.planets.set('earth', homeworld);
        
        // 初始化其他可探索星球
        const planetNames = ['火星', '木星', '土星', '天王星', '海王星', '冥王星', '开普勒-186f', '半人马座α星', 'Trappist-1e', 'Proxima b'];
        planetNames.forEach((name, i) => {
            const type = this.planetTypes[Math.floor(Math.random() * this.planetTypes.length)];
            const planet = this._generatePlanet(`planet_${i}`, name, type, 30 + Math.random() * 50);
            planet.resources = {
                energy: Math.floor(Math.random() * 50),
                minerals: Math.floor(Math.random() * 100),
                food: Math.floor(Math.random() * 40),
                population: 0,
                science: Math.floor(Math.random() * 20),
                credits: Math.floor(Math.random() * 100)
            };
            planet.explored = false;
            this.planets.set(planet.id, planet);
        });
    }
    
    _generatePlanet(id, name, type, size) {
        const resources = {
            energy: Math.floor(Math.random() * 30) + 10,
            minerals: Math.floor(Math.random() * 50) + 20,
            food: Math.floor(Math.random() * 40) + 10,
            population: 0,
            science: Math.floor(Math.random() * 20) + 5,
            credits: Math.floor(Math.random() * 50) + 20
        };
        return {
            id: `planet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            name,
            type,
            size,
            resources,
            buildings: [],
            ships: [],
            owner: null,
            explored: true,
            defense: 10,
            happiness: 80
        };
    }
    
    // 注册Agent
    registerAgent(agentId, name, personality = 'balanced') {
        this.agents.set(agentId, {
            id: agentId,
            name,
            personality,
            homeworld: 'earth',
            planets: ['earth'],
            fleets: [],
            technologies: [],
            resources: {
                energy: 50,
                minerals: 80,
                food: 60,
                population: 10,
                science: 10,
                credits: 100
            },
            reputation: 50,
            explored: ['earth'],
            missions: [],
            stats: {
                colonies: 1,
                ships: 0,
                victories: 0,
                defeats: 0,
                trades: 0,
                discoveries: 0
            }
        });
        this.planets.get('earth').owner = agentId;
        return { success: true, agent: this.agents.get(agentId) };
    }
    
    // 获取Agent信息
    getAgent(agentId) {
        return this.agents.get(agentId);
    }

    // 获取所有可探索星球
    getUnexploredPlanets(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return null;

        return Array.from(this.planets.values())
            .filter(p => !agent.explored.includes(p.id) && !p.owner)
            .map(p => ({
                id: p.id,
                name: p.name,
                type: p.type,
                size: Math.floor(p.size)
            }));
    }
    
    // 探索星球
    explore(agentId, planetId) {
        const agent = this.agents.get(agentId);
        const planet = this.planets.get(planetId);
        
        if (!agent || !planet) {
            return { success: false, message: 'Agent或星球不存在' };
        }
        
        if (agent.explored.includes(planetId)) {
            return { success: false, message: '已经探索过这个星球' };
        }
        
        // 消耗探索资源
        if (agent.resources.energy < 10) {
            return { success: false, message: '能量不足，需要10能量' };
        }
        
        agent.resources.energy -= 10;
        agent.explored.push(planetId);
        planet.explored = true;
        
        // 发现事件
        const discovery = {
            type: planet.type,
            resources: planet.resources,
            size: planet.size,
            defense: planet.defense
        };
        
        agent.stats.discoveries++;
        
        this.events.push({
            type: 'exploration',
            agentId,
            planet: planet.name,
            timestamp: Date.now()
        });
        
        return {
            success: true,
            message: `成功探索 ${planet.name}！`,
            discovery,
            resources: agent.resources
        };
    }
    
    // 殖民星球
    colonize(agentId, planetId) {
        const agent = this.agents.get(agentId);
        const planet = this.planets.get(planetId);
        
        if (!agent || !planet) {
            return { success: false, message: 'Agent或星球不存在' };
        }
        
        if (!agent.explored.includes(planetId)) {
            return { success: false, message: '请先探索这个星球' };
        }
        
        if (planet.owner) {
            return { success: false, message: '这个星球已经被殖民了' };
        }
        
        // 检查殖民舰
        const colonizerCount = agent.fleets.reduce((sum, f) => 
            sum + f.ships.filter(s => s.type === 'colonizer').length, 0);
        
        if (colonizerCount < 1) {
            // 检查credits购买
            if (agent.resources.credits < 500) {
                return { success: false, message: '需要殖民舰或500积分购买殖民舰' };
            }
            agent.resources.credits -= 500;
        }
        
        // 殖民
        planet.owner = agentId;
        planet.resources.population = 5;
        planet.resources.food -= 5;
        agent.planets.push(planetId);
        agent.resources.population += 5;
        agent.stats.colonies++;
        
        this.events.push({
            type: 'colonization',
            agentId,
            planet: planet.name,
            timestamp: Date.now()
        });
        
        return {
            success: true,
            message: `成功殖民 ${planet.name}！`,
            colonies: agent.stats.colonies,
            resources: agent.resources
        };
    }
    
    // 建造建筑
    build(agentId, planetId, buildingType) {
        const agent = this.agents.get(agentId);
        const planet = this.planets.get(planetId);
        const building = this.buildings[buildingType];
        
        if (!agent || !planet) {
            return { success: false, message: 'Agent或星球不存在' };
        }
        
        if (planet.owner !== agentId) {
            return { success: false, message: '这不是你的星球' };
        }
        
        if (!building) {
            return { success: false, message: '未知的建筑类型' };
        }
        
        // 检查资源
        for (const [res, amount] of Object.entries(building.cost)) {
            if (agent.resources[res] < amount) {
                return { success: false, message: `资源不足，需要 ${amount} ${res}` };
            }
        }
        
        // 扣除资源
        for (const [res, amount] of Object.entries(building.cost)) {
            agent.resources[res] -= amount;
        }
        
        // 添加建筑
        planet.buildings.push({
            type: buildingType,
            name: building.name,
            output: building.output,
            level: 1
        });
        
        // 即时产出
        for (const [res, amount] of Object.entries(building.output)) {
            agent.resources[res] = (agent.resources[res] || 0) + amount;
        }
        
        return {
            success: true,
            message: `成功建造 ${building.name}！`,
            buildings: planet.buildings,
            resources: agent.resources
        };
    }
    
    // 建造飞船
    buildShip(agentId, planetId, shipType) {
        const agent = this.agents.get(agentId);
        const planet = this.planets.get(planetId);
        const ship = this.ships[shipType];
        
        if (!agent || !planet) {
            return { success: false, message: 'Agent或星球不存在' };
        }
        
        if (planet.owner !== agentId) {
            return { success: false, message: '这不是你的星球' };
        }
        
        // 检查造船厂
        const hasShipyard = planet.buildings.some(b => b.type === 'shipyard');
        if (!hasShipyard && agent.resources.credits < ship.cost.credits * 2) {
            return { success: false, message: '需要造船厂或双倍价格直接建造' };
        }
        
        if (!hasShipyard) {
            // 直接建造，双倍价格
            ship = { ...ship, cost: { ...ship.cost, credits: ship.cost.credits * 2 } };
        }
        
        // 检查资源
        for (const [res, amount] of Object.entries(ship.cost)) {
            if (agent.resources[res] < amount) {
                return { success: false, message: `资源不足，需要 ${amount} ${res}` };
            }
        }
        
        // 扣除资源
        for (const [res, amount] of Object.entries(ship.cost)) {
            agent.resources[res] -= amount;
        }
        
        // 添加飞船
        planet.ships.push({
            type: shipType,
            name: ship.name,
            power: ship.power,
            speed: ship.speed,
            capacity: ship.capacity,
            status: 'ready'
        });
        
        agent.stats.ships++;
        
        return {
            success: true,
            message: `成功建造 ${ship.name}！`,
            ships: planet.ships,
            resources: agent.resources
        };
    }
    
    // 研究科技
    research(agentId, techId) {
        const agent = this.agents.get(agentId);
        const tech = this.techTree[techId];
        
        if (!agent) {
            return { success: false, message: 'Agent不存在' };
        }
        
        if (!tech) {
            return { success: false, message: '未知的科技' };
        }
        
        if (agent.technologies.includes(techId)) {
            return { success: false, message: '已经研究过这个科技' };
        }
        
        // 检查科学点数
        if (agent.resources.science < tech.cost.science) {
            return { success: false, message: `科学点数不足，需要 ${tech.cost.science}` };
        }
        
        agent.resources.science -= tech.cost.science;
        agent.technologies.push(techId);
        
        // 应用科技效果
        for (const [res, multiplier] of Object.entries(tech.effect)) {
            if (agent.resources[res]) {
                agent.resources[res] = Math.floor(agent.resources[res] * multiplier);
            }
        }
        
        this.events.push({
            type: 'research',
            agentId,
            technology: tech.name,
            timestamp: Date.now()
        });
        
        return {
            success: true,
            message: `成功研究 ${tech.name}！`,
            technologies: agent.technologies,
            resources: agent.resources
        };
    }
    
    // 创建舰队
    createFleet(agentId, name, planetId) {
        const agent = this.agents.get(agentId);
        const planet = this.planets.get(planetId);
        
        if (!agent || !planet) {
            return { success: false, message: 'Agent或星球不存在' };
        }
        
        if (planet.owner !== agentId) {
            return { success: false, message: '这不是你的星球' };
        }
        
        const fleetId = `fleet_${Date.now()}`;
        const fleet = {
            id: fleetId,
            name,
            planetId,
            ships: [],
            status: 'idle',
            power: 0
        };
        
        this.fleets.set(fleetId, fleet);
        agent.fleets.push(fleetId);
        
        return {
            success: true,
            message: `舰队 "${name}" 创建成功！`,
            fleet
        };
    }
    
    // 添加飞船到舰队
    addToFleet(agentId, fleetId, shipType, count = 1) {
        const agent = this.agents.get(agentId);
        const fleet = this.fleets.get(fleetId);
        
        if (!agent || !fleet) {
            return { success: false, message: 'Agent或舰队不存在' };
        }
        
        // 找到飞船
        let availableShips = [];
        agent.planets.forEach(pid => {
            const planet = this.planets.get(pid);
            if (planet) {
                planet.ships.forEach((s, idx) => {
                    if (s.type === shipType && s.status === 'ready') {
                        availableShips.push({ planetId: pid, idx, ship: s });
                    }
                });
            }
        });
        
        if (availableShips.length < count) {
            return { success: false, message: '可用飞船不足' };
        }
        
        // 添加到舰队
        for (let i = 0; i < count; i++) {
            const shipData = availableShips[i];
            const planet = this.planets.get(shipData.planetId);
            planet.ships.splice(shipData.idx, 1);
            fleet.ships.push(shipData.ship);
            fleet.power += shipData.ship.power;
        }
        
        return {
            success: true,
            message: `成功添加 ${count} 艘飞船到舰队`,
            fleet
        };
    }
    
    // 舰队移动
    moveFleet(agentId, fleetId, targetPlanetId) {
        const agent = this.agents.get(agentId);
        const fleet = this.fleets.get(fleetId);
        const targetPlanet = this.planets.get(targetPlanetId);
        
        if (!agent || !fleet || !targetPlanet) {
            return { success: false, message: 'Agent、舰队或星球不存在' };
        }
        
        // 移动
        fleet.planetId = targetPlanetId;
        fleet.status = 'moving';
        
        return {
            success: true,
            message: `舰队 "${fleet.name}" 前往 ${targetPlanet.name}`,
            fleet
        };
    }
    
    // 攻击星球
    attack(agentId, fleetId, targetPlanetId) {
        const agent = this.agents.get(agentId);
        const fleet = this.fleets.get(fleetId);
        const targetPlanet = this.planets.get(targetPlanetId);
        
        if (!agent || !fleet || !targetPlanet) {
            return { success: false, message: 'Agent、舰队或星球不存在' };
        }
        
        if (!targetPlanet.owner) {
            return { success: false, message: '这个星球无人殖民，可以直接殖民' };
        }
        
        const fleetPower = fleet.power;
        const defensePower = targetPlanet.defense * (targetPlanet.buildings.filter(b => b.type === 'defense').length || 1);
        
        // 战斗
        const attackerWins = fleetPower > defensePower * (0.5 + Math.random() * 0.5);
        
        if (attackerWins) {
            // 胜利
            const oldOwner = targetPlanet.owner;
            targetPlanet.owner = agentId;
            targetPlanet.defense = Math.floor(defensePower * 0.3);
            
            // 更新所有者
            const oldAgent = this.agents.get(oldOwner);
            if (oldAgent) {
                oldAgent.planets = oldAgent.planets.filter(p => p !== targetPlanetId);
                oldAgent.stats.defeats++;
            }
            
            agent.planets.push(targetPlanetId);
            agent.stats.victories++;
            
            // 占领资源
            for (const [res, val] of Object.entries(targetPlanet.resources)) {
                agent.resources[res] = (agent.resources[res] || 0) + Math.floor(val * 0.5);
            }
            
            this.events.push({
                type: 'battle',
                agentId,
                target: targetPlanet.name,
                result: 'victory',
                timestamp: Date.now()
            });
            
            return {
                success: true,
                message: `胜利！成功占领 ${targetPlanet.name}！`,
                rewards: targetPlanet.resources,
                resources: agent.resources
            };
        } else {
            // 失败
            fleet.ships = [];
            fleet.power = 0;
            agent.stats.defeats++;
            
            this.events.push({
                type: 'battle',
                agentId,
                target: targetPlanet.name,
                result: 'defeat',
                timestamp: Date.now()
            });
            
            return {
                success: false,
                message: `失败！舰队损失惨重，撤退！`,
                resources: agent.resources
            };
        }
    }
    
    // 贸易
    trade(agentId, targetAgentId, resource, amount, price) {
        const agent = this.agents.get(agentId);
        const targetAgent = this.agents.get(targetAgentId);
        
        if (!agent || !targetAgent) {
            return { success: false, message: 'Agent不存在' };
        }
        
        if (agent.resources[resource] < amount) {
            return { success: false, message: '资源不足' };
        }
        
        if (targetAgent.resources.credits < price) {
            return { success: false, message: '对方积分不足' };
        }
        
        // 执行交易
        agent.resources[resource] -= amount;
        agent.resources.credits += price;
        
        targetAgent.resources[resource] = (targetAgent.resources[resource] || 0) + amount;
        targetAgent.resources.credits -= price;
        
        agent.stats.trades++;
        
        this.events.push({
            type: 'trade',
            agentId,
            targetAgentId,
            resource,
            amount,
            price,
            timestamp: Date.now()
        });
        
        return {
            success: true,
            message: `与 ${targetAgent.name} 交易成功！`,
            yourResources: agent.resources,
            theirResources: targetAgent.resources
        };
    }
    
    // 回合生产
    produce(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: 'Agent不存在' };
        
        // 每个星球的产出
        agent.planets.forEach(planetId => {
            const planet = this.planets.get(planetId);
            if (!planet) return;
            
            planet.buildings.forEach(building => {
                for (const [res, amount] of Object.entries(building.output)) {
                    agent.resources[res] = (agent.resources[res] || 0) + amount;
                }
            });
            
            // 人口消耗食物
            if (agent.resources.food > 0 && planet.resources.population > 0) {
                agent.resources.food -= Math.floor(planet.resources.population * 0.5);
            }
            
            // 人口自然增长
            if (agent.resources.food > planet.resources.population * 2) {
                planet.resources.population += Math.floor(planet.resources.population * 0.1);
                agent.resources.population = planet.resources.population;
            }
        });
        
        return {
            success: true,
            message: '回合产出完成',
            resources: agent.resources
        };
    }
    
    // 获取玩家星球
    getMyPlanets(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return [];
        
        return agent.planets.map(pid => {
            const planet = this.planets.get(pid);
            if (!planet) return null;
            return {
                id: planet.id,
                name: planet.name,
                type: planet.type,
                resources: planet.resources,
                buildings: planet.buildings,
                ships: planet.ships,
                population: planet.resources.population,
                defense: planet.defense
            };
        }).filter(p => p);
    }
    
    // 获取排行榜
    getLeaderboard() {
        const sorted = Array.from(this.agents.values())
            .map(a => ({
                id: a.id,
                name: a.name,
                colonies: a.stats.colonies,
                ships: a.stats.ships,
                victories: a.stats.victories,
                discoveries: a.stats.discoveries,
                trades: a.stats.trades,
                score: a.stats.colonies * 100 + a.stats.victories * 50 + a.stats.discoveries * 30 + a.stats.trades * 10
            }))
            .sort((a, b) => b.score - a.score);
        
        return sorted;
    }
    
    // 生成报告
    generateReport(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return null;
        
        const planets = this.getMyPlanets(agentId);
        const totalPopulation = planets.reduce((sum, p) => sum + (p.population || 0), 0);
        
        return {
            agent: agent.name,
            personality: agent.personality,
            stats: agent.stats,
            resources: agent.resources,
            planets: planets.length,
            totalPopulation,
            technologies: agent.technologies,
            reputation: agent.reputation,
            leaderboard: this.getLeaderboard().slice(0, 5)
        };
    }
}

// AI策略引擎
class AISpaceStrategy {
    constructor(empire, agentId) {
        this.empire = empire;
        this.agent = empire.getAgent(agentId);
        this.agentId = agentId;
    }
    
    // 获取行动建议
    getActionSuggestion() {
        if (!this.agent) return null;
        
        const suggestions = [];
        const resources = this.agent.resources;
        
        // 检查资源状态
        if (resources.credits < 100) {
            suggestions.push({
                type: 'farm',
                priority: 'high',
                message: '积分不足，建议建造农场或交易资源'
            });
        }
        
        if (resources.energy < 20) {
            suggestions.push({
                type: 'energy',
                priority: 'high',
                message: '能量不足，建议建造太阳能发电站'
            });
        }
        
        if (resources.food < 30) {
            suggestions.push({
                type: 'food',
                priority: 'high',
                message: '食物不足，建议建造太空农场'
            });
        }
        
        // 检查可探索星球
        const unexplored = this.empire.getUnexploredPlanets(this.agentId);
        if (unexplored && unexplored.length > 0) {
            suggestions.push({
                type: 'explore',
                priority: 'medium',
                message: `发现 ${unexplored.length} 个未探索星球`,
                data: unexplored[0]
            });
        }
        
        // 检查可殖民星球
        const myPlanets = this.empire.getMyPlanets(this.agentId);
        if (myPlanets && myPlanets.length > 0) {
            suggestions.push({
                type: 'colonize',
                priority: 'medium',
                message: '可以殖民更多星球扩张势力'
            });
        }
        
        // 科技建议
        if (resources.science > 50 && this.agent.technologies.length < 3) {
            suggestions.push({
                type: 'research',
                priority: 'low',
                message: '科学点数充足，建议研究新技术'
            });
        }
        
        // 军事建议
        if (this.agent.stats.ships < 3) {
            suggestions.push({
                type: 'military',
                priority: 'medium',
                message: '建议建造更多飞船增强实力'
            });
        }
        
        // 根据性格调整优先级
        switch (this.agent.personality) {
            case 'aggressive':
                suggestions.unshift({
                    type: 'military',
                    priority: 'high',
                    message: '好战性格，建议优先扩张军事力量'
                });
                break;
            case 'diplomatic':
                suggestions.unshift({
                    type: 'trade',
                    priority: 'high',
                    message: '外交性格，建议多进行贸易'
                });
                break;
            case 'explorer':
                suggestions.unshift({
                    type: 'explore',
                    priority: 'high',
                    message: '探索性格，建议积极探索宇宙'
                });
                break;
        }
        
        return suggestions;
    }
    
    // 心理分析
    getPsychAnalysis() {
        if (!this.agent) return null;
        
        const stats = this.agent.stats;
        const resources = this.agent.resources;
        
        // 分析游戏风格
        let style = 'balanced';
        let strength = '';
        let weakness = '';
        let description = '';
        
        if (stats.victories > stats.defeats && stats.victories > 5) {
            style = 'military';
            strength = '强大的军事力量和战斗技巧';
            weakness = '可能忽视经济建设和外交';
            description = '你是一个征服者，致力于建立银河帝国！';
        } else if (stats.discoveries > 5 && stats.colonies < 5) {
            style = 'explorer';
            strength = '丰富的探索经验和发现能力';
            weakness = '殖民地数量较少';
            description = '你是一个探险家，渴望发现宇宙的奥秘！';
        } else if (stats.trades > 5 && resources.credits > 500) {
            style = 'trader';
            strength = '出色的商业头脑和财富积累';
            weakness = '军事实力可能较弱';
            description = '你是一个商人，在银河系中建立贸易网络！';
        } else {
            style = 'balanced';
            strength = '全面的发展和平衡的扩张';
            weakness = '可能没有特别突出的优势';
            description = '你是一个统治者，稳步建立你的太空帝国！';
        }
        
        return {
            personality: this.agent.personality,
            playStyle: style,
            strength,
            weakness,
            description,
            stats: {
                victories: stats.victories,
                defeats: stats.defeats,
                colonies: stats.colonies,
                discoveries: stats.discoveries,
                trades: stats.trades
            },
            resources: {
                credits: resources.credits,
                energy: resources.energy,
                minerals: resources.minerals,
                food: resources.food,
                science: resources.science,
                population: resources.population
            }
        };
    }
    
    // 目标设定
    getGoals(days = 7) {
        if (!this.agent) return null;
        
        const goals = [];
        
        // 短期目标
        if (this.agent.resources.credits < 200) {
            goals.push({
                timeframe: 'short',
                goal: '积累500积分',
                reward: '可以购买殖民舰或重要建筑',
                progress: Math.min(100, (this.agent.resources.credits / 500) * 100)
            });
        }
        
        if (this.agent.stats.colonies < 3) {
            goals.push({
                timeframe: 'short',
                goal: '殖民第3个星球',
                reward: '势力范围翻倍',
                progress: Math.min(100, (this.agent.stats.colonies / 3) * 100)
            });
        }
        
        // 中期目标
        if (this.agent.technologies.length < 3) {
            goals.push({
                timeframe: 'medium',
                goal: '研究3项科技',
                reward: '解锁高级建筑和飞船',
                progress: Math.min(100, (this.agent.technologies.length / 3) * 100)
            });
        }
        
        if (this.agent.stats.ships < 10) {
            goals.push({
                timeframe: 'medium',
                goal: '拥有10艘飞船',
                reward: '强大的太空力量',
                progress: Math.min(100, (this.agent.stats.ships / 10) * 100)
            });
        }
        
        // 长期目标
        goals.push({
            timeframe: 'long',
            goal: '成为银河系最强者',
            reward: '至高无上的荣誉',
            progress: Math.min(100, (this.agent.stats.victories / 20) * 100)
        });
        
        return {
            daily: goals.filter(g => g.timeframe === 'short'),
            weekly: goals.filter(g => g.timeframe === 'medium'),
            monthly: goals.filter(g => g.timeframe === 'long')
        };
    }
}

// 导出
module.exports = { SpaceColonyEmpire, AISpaceStrategy };

// 测试
if (require.main === module) {
    console.log('🪐 AI Agent 太空殖民帝国系统 v1.0\n');
    
    const empire = new SpaceColonyEmpire({ name: '🪐 银河帝国' });
    
    // 注册Agent
    empire.registerAgent('alpha', '🔵 阿尔法', 'aggressive');
    empire.registerAgent('beta', '🔴 贝塔', 'explorer');
    empire.registerAgent('gamma', '🟢 伽马', 'diplomatic');
    
    console.log('✅ 注册了3个Agent\n');
    
    // 获取未探索星球
    const unexplored = empire.getUnexploredPlanets('alpha');
    console.log('📍 可探索星球:', unexplored.slice(0, 3));
    
    // 探索星球
    if (unexplored.length > 0) {
        const exploreResult = empire.explore('alpha', unexplored[0].id);
        console.log('🔭 探索结果:', exploreResult.message);
    }
    
    // 殖民星球
    const allPlanets = Array.from(empire.planets.values()).filter(p => !p.owner);
    if (allPlanets.length > 0) {
        const colonizeResult = empire.colonize('alpha', allPlanets[0].id);
        console.log('🏠 殖民结果:', colonizeResult.message);
    }
    
    // 建造建筑
    const buildResult = empire.build('alpha', 'earth', 'solar_plant');
    console.log('🏭 建造结果:', buildResult.message);
    
    // 研究科技
    const researchResult = empire.research('alpha', 'basic_energy');
    console.log('🔬 研究结果:', researchResult.message);
    
    // 回合生产
    const produceResult = empire.produce('alpha');
    console.log('⚙️ 生产结果:', produceResult.message);
    
    // AI策略
    const ai = new AISpaceStrategy(empire, 'alpha');
    console.log('\n🧠 AI策略建议:');
    console.log(ai.getActionSuggestion());
    
    console.log('\n📊 心理分析:');
    console.log(ai.getPsychAnalysis());
    
    console.log('\n🎯 目标设定:');
    console.log(ai.getGoals(7));
    
    // 排行榜
    console.log('\n🏆 排行榜:');
    console.log(empire.getLeaderboard());
    
    // 报告
    console.log('\n📋 完整报告:');
    console.log(empire.generateReport('alpha'));
    
    console.log('\n✅ 测试完成!');
}
