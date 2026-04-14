/* ============================================
   SETUP SENAI - O GAME  |  Game Logic
   ============================================ */

const TEAM_COLORS = ['#00e5ff', '#ff6b35', '#00e676', '#e040fb', '#ffd740', '#ff1744'];

// ---- CARTAS DISPONÍVEIS ----
const CARDS = [
    { id: 'cpu',        name: 'CPU',                icon: '🔲', isBase: true },
    { id: 'placa-mae',  name: 'Placa-Mãe',          icon: '🟩', isBase: true },
    { id: 'ram',        name: 'Memória RAM',         icon: '📏', isBase: true },
    { id: 'fonte',      name: 'Fonte',               icon: '⚡', isBase: true },
    { id: 'ssd',        name: 'Disco SSD',           icon: '💾', isBase: true },
    { id: 'gabinete',   name: 'Gabinete',            icon: '🖥️', isBase: true },
    { id: 'placa-video',name: 'Placa de Vídeo',      icon: '🎮', isBase: false },
    { id: 'placa-som',  name: 'Placa de Som',         icon: '🔊', isBase: false },
    { id: 'placa-rede', name: 'Placa de Rede',        icon: '🌐', isBase: false },
    { id: 'monitor',    name: 'Monitor',              icon: '🖥️', isBase: false },
    { id: 'teclado',    name: 'Teclado',              icon: '⌨️', isBase: false },
    { id: 'mouse',      name: 'Mouse',                icon: '🖱️', isBase: false },
    { id: 'wifi',       name: 'Adaptador Wi-Fi',      icon: '📶', isBase: false },
    { id: 'bluetooth',  name: 'Adaptador Bluetooth',  icon: '🔵', isBase: false },
    { id: 'pen-drive',  name: 'Pen Drive',             icon: '💿', isBase: false },
    { id: 'headphone',  name: 'Head Phone',            icon: '🎧', isBase: false },
];

// ---- CENÁRIOS E PONTUAÇÃO ----
const SCENARIOS = [
    {
        id: 1,
        title: 'Desenvolvedor Full-Stack',
        subtitle: 'Máquina de Virtualização',
        icon: '💻',
        description: 'Um programador precisa de uma máquina para rodar o Visual Studio, bancos de dados locais e máquinas virtuais no VirtualBox.',
        // Pontuação das cartas ALÉM do kit base
        // Para cartas base: +10 cada (presença obrigatória), -20 se faltar
        // "extra" = pontos por unidade adicional (2ª em diante)
        cardScoring: {
            'ram':         { firstBonus: 0, extraBonus: 15, label: 'RAM extra p/ VirtualBox' },
            'monitor':     { firstBonus: 10, extraBonus: 5,  label: 'Monitor p/ produtividade' },
            'wifi':        { firstBonus: 8,  extraBonus: 0,  label: 'Conexão p/ pacotes' },
            'placa-rede':  { firstBonus: 8,  extraBonus: 0,  label: 'Conexão p/ pacotes' },
            'teclado':     { firstBonus: 5,  extraBonus: 0,  label: 'Periférico útil' },
            'mouse':       { firstBonus: 5,  extraBonus: 0,  label: 'Periférico útil' },
            'placa-video': { firstBonus: 3,  extraBonus: 0,  label: 'GPU (ajuda menor)' },
            'placa-som':   { firstBonus: -5, extraBonus: -5, label: 'Desnecessária p/ dev' },
            'headphone':   { firstBonus: -3, extraBonus: -3, label: 'Desnecessário p/ dev' },
            'pen-drive':   { firstBonus: -3, extraBonus: -3, label: 'Desnecessário' },
            'bluetooth':   { firstBonus: -3, extraBonus: -3, label: 'Desnecessário' },
        }
    },
    {
        id: 2,
        title: 'Servidor de Arquivos',
        subtitle: 'Banco de Dados Corporativo',
        icon: '🗄️',
        description: 'Uma empresa precisa de um servidor local seguro e rápido para armazenar arquivos e rodar um banco de dados.',
        cardScoring: {
            'placa-rede':  { firstBonus: 20, extraBonus: 10, label: 'Essencial p/ servidor' },
            'ram':         { firstBonus: 0,  extraBonus: 15, label: 'RAM extra p/ BD' },
            'ssd':         { firstBonus: 0,  extraBonus: 15, label: 'SSD extra (RAID)' },
            'placa-video': { firstBonus: -10,extraBonus: -10,label: 'Servidor é headless!' },
            'placa-som':   { firstBonus: -10,extraBonus: -10,label: 'Servidor é headless!' },
            'headphone':   { firstBonus: -10,extraBonus: -10,label: 'Servidor é headless!' },
            'monitor':     { firstBonus: -5, extraBonus: -5, label: 'Servidor opera sem monitor' },
            'mouse':       { firstBonus: -5, extraBonus: -5, label: 'Desnecessário p/ servidor' },
            'teclado':     { firstBonus: -5, extraBonus: -5, label: 'Desnecessário p/ servidor' },
            'bluetooth':   { firstBonus: -5, extraBonus: -5, label: 'Desnecessário' },
            'pen-drive':   { firstBonus: -3, extraBonus: -3, label: 'Desnecessário' },
            'wifi':        { firstBonus: -3, extraBonus: -3, label: 'Servidor usa cabo' },
        }
    },
    {
        id: 3,
        title: 'PC Gamer & Streamer',
        subtitle: 'Jogos e Transmissão ao Vivo',
        icon: '🎮',
        description: 'Um cliente quer rodar jogos de última geração e transmitir ao vivo na internet.',
        cardScoring: {
            'placa-video': { firstBonus: 20, extraBonus: 0,  label: 'Prioridade MÁXIMA' },
            'placa-som':   { firstBonus: 12, extraBonus: 0,  label: 'Áudio da stream' },
            'headphone':   { firstBonus: 12, extraBonus: 0,  label: 'Áudio da stream' },
            'placa-rede':  { firstBonus: 10, extraBonus: 0,  label: 'Baixa latência' },
            'monitor':     { firstBonus: 10, extraBonus: 5,  label: 'Monitor gaming' },
            'ram':         { firstBonus: 0,  extraBonus: 10, label: 'RAM extra p/ jogos' },
            'teclado':     { firstBonus: 5,  extraBonus: 0,  label: 'Periférico gamer' },
            'mouse':       { firstBonus: 5,  extraBonus: 0,  label: 'Periférico gamer' },
            'wifi':        { firstBonus: 3,  extraBonus: 0,  label: 'OK, mas cabo é melhor' },
            'pen-drive':   { firstBonus: -3, extraBonus: -3, label: 'Desnecessário' },
            'bluetooth':   { firstBonus: -2, extraBonus: -2, label: 'Pouco útil' },
        }
    },
    {
        id: 4,
        title: 'PC de Recepção / Caixa',
        subtitle: 'Ponto de Venda (PDV)',
        icon: '🏪',
        description: 'O computador vai ficar na recepção de uma loja apenas para acessar o sistema web de vendas.',
        cardScoring: {
            'monitor':     { firstBonus: 10, extraBonus: -5, label: 'Necessário p/ o caixa' },
            'teclado':     { firstBonus: 10, extraBonus: -3, label: 'Necessário p/ o caixa' },
            'mouse':       { firstBonus: 10, extraBonus: -3, label: 'Necessário p/ o caixa' },
            'wifi':        { firstBonus: 8,  extraBonus: 0,  label: 'Conexão com sistema web' },
            'placa-rede':  { firstBonus: 5,  extraBonus: 0,  label: 'Conexão (OK)' },
            'placa-video': { firstBonus: -15,extraBonus: -15,label: 'Gasto desnecessário!' },
            'placa-som':   { firstBonus: -10,extraBonus: -10,label: 'Desnecessária p/ caixa' },
            'headphone':   { firstBonus: -8, extraBonus: -8, label: 'Desnecessário p/ caixa' },
            'ram':         { firstBonus: 0,  extraBonus: -5, label: 'RAM extra desnecessária' },
            'ssd':         { firstBonus: 0,  extraBonus: -5, label: 'SSD extra desnecessário' },
            'bluetooth':   { firstBonus: -3, extraBonus: -3, label: 'Desnecessário' },
            'pen-drive':   { firstBonus: -3, extraBonus: -3, label: 'Desnecessário' },
        }
    },
];

// ---- SCORING CONSTANTS ----
const BASE_CARD_POINTS = 10;     // Pontos por cada carta base presente
const MISSING_BASE_PENALTY = -20; // Penalidade por carta base ausente


// ---- GAME STATE ----
const GameState = {
    teams: [],

    currentScenarioId: null,
    currentTeamIndex: 0,
    completedScenarios: [],
    // { scenarioId, teamScores: [{ teamIndex, total, breakdown }] }
    scenarioResults: [],
    // Per-team card selections for current scenario: { [teamIndex]: { [cardId]: qty } }
    currentSelections: {},
    teamsDone: {},
};

// ---- GAME CONTROLLER ----
const Game = {

    // === Navigation ===
    showScreen(id) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const screen = document.getElementById(id);
        if (screen) screen.classList.add('active');
    },

    goToTeams() {
        this.showScreen('screen-teams');
        document.getElementById('team-name-input').focus();
    },

    // === Team Management ===
    addTeam() {
        const input = document.getElementById('team-name-input');
        const name = input.value.trim();
        if (!name) return;
        if (GameState.teams.length >= 6) return alert('Máximo de 6 equipes!');
        if (GameState.teams.some(t => t.name.toLowerCase() === name.toLowerCase())) {
            return alert('Já existe uma equipe com esse nome!');
        }

        GameState.teams.push({
            name: name,
            color: TEAM_COLORS[GameState.teams.length],
            totalScore: 0,
        });

        input.value = '';
        input.focus();
        this.renderTeamsList();
    },

    removeTeam(index) {
        GameState.teams.splice(index, 1);
        // Re-assign colors
        GameState.teams.forEach((t, i) => t.color = TEAM_COLORS[i]);
        this.renderTeamsList();
    },

    renderTeamsList() {
        const list = document.getElementById('teams-list');
        list.innerHTML = GameState.teams.map((t, i) => `
            <div class="team-item">
                <span class="team-color" style="background:${t.color}"></span>
                <span class="team-name">${this.escapeHtml(t.name)}</span>
                <button class="btn-remove" onclick="Game.removeTeam(${i})" title="Remover">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const btn = document.getElementById('btn-start-game');
        btn.disabled = GameState.teams.length < 2;
    },

    startGame() {
        if (GameState.teams.length < 2) return;
        this.goToScenarioSelect();
    },

    // === Scenario Selection ===
    goToScenarioSelect() {
        this.renderScenarios();
        this.showScreen('screen-scenario');

        // Show "Final Ranking" button if at least one scenario completed
        const btn = document.getElementById('btn-final-ranking');
        btn.style.display = GameState.scenarioResults.length > 0 ? 'inline-flex' : 'none';
    },

    renderScenarios() {
        const grid = document.getElementById('scenarios-grid');
        grid.innerHTML = SCENARIOS.map(s => {
            const done = GameState.completedScenarios.includes(s.id);
            return `
            <div class="scenario-card ${done ? 'completed' : ''}" 
                 onclick="${done ? '' : `Game.selectScenario(${s.id})`}"
                 ${done ? 'title="Cenário já jogado"' : ''}>
                <div class="scenario-icon">${s.icon}</div>
                <h3>Cenário ${s.id}: ${this.escapeHtml(s.title)}</h3>
                <p class="scenario-sub">${this.escapeHtml(s.subtitle)}</p>
                <p>${this.escapeHtml(s.description)}</p>
            </div>`;
        }).join('');
    },

    selectScenario(scenarioId) {
        if (GameState.completedScenarios.includes(scenarioId)) return;

        GameState.currentScenarioId = scenarioId;
        GameState.currentTeamIndex = 0;
        GameState.currentSelections = {};
        GameState.teamsDone = {};

        // Initialize empty selections for each team
        GameState.teams.forEach((_, i) => {
            GameState.currentSelections[i] = {};
            GameState.teamsDone[i] = false;
        });

        this.renderCardScreen();
        this.showScreen('screen-cards');
    },

    // === Card Selection ===
    renderCardScreen() {
        const scenario = SCENARIOS.find(s => s.id === GameState.currentScenarioId);

        // Header
        document.getElementById('current-scenario-header').innerHTML = `
            <div class="sh-icon">${scenario.icon}</div>
            <div class="sh-info">
                <h3>Cenário ${scenario.id}: ${this.escapeHtml(scenario.title)}</h3>
                <p>${this.escapeHtml(scenario.description)}</p>
            </div>
        `;

        // Tabs
        this.renderTeamTabs();

        // Cards
        this.renderCards();

        // Button visibility
        this.updateCalcButton();
    },

    renderTeamTabs() {
        const tabs = document.getElementById('teams-tabs');
        tabs.innerHTML = GameState.teams.map((t, i) => {
            const active = i === GameState.currentTeamIndex ? 'active' : '';
            const done = GameState.teamsDone[i] ? 'done' : '';
            return `
            <div class="team-tab ${active} ${done}" onclick="Game.switchTeam(${i})">
                <span class="tab-dot" style="background:${t.color}"></span>
                ${this.escapeHtml(t.name)}
            </div>`;
        }).join('');
    },

    switchTeam(index) {
        GameState.currentTeamIndex = index;
        this.renderTeamTabs();
        this.renderCards();
    },

    renderCards() {
        const ti = GameState.currentTeamIndex;
        const sel = GameState.currentSelections[ti] || {};
        const isDone = GameState.teamsDone[ti];
        const totalCards = Object.values(sel).reduce((a, b) => a + b, 0);

        // Update info badges
        document.getElementById('cards-count').textContent = totalCards;

        // Cards grid
        const grid = document.getElementById('cards-grid');
        grid.innerHTML = CARDS.map(card => {
            const qty = sel[card.id] || 0;
            const selected = qty > 0 ? 'selected' : '';
            const baseClass = card.isBase ? 'base-card' : '';
            const disabled = isDone ? 'style="pointer-events:none; opacity:0.5"' : '';

            return `
            <div class="card-item ${selected} ${baseClass}" ${disabled}>
                <span class="card-icon">${card.icon}</span>
                <div class="card-name">${this.escapeHtml(card.name)}</div>
                ${card.isBase ? '<div class="card-base-badge">Base</div>' : ''}
                <div class="card-qty-controls">
                    <button onclick="Game.changeCardQty('${card.id}', -1)" ${isDone ? 'disabled' : ''}>−</button>
                    <span class="qty-value">${qty}</span>
                    <button onclick="Game.changeCardQty('${card.id}', 1)" ${isDone ? 'disabled' : ''}>+</button>
                </div>
            </div>`;
        }).join('');

        // Done button
        const btnDone = document.getElementById('btn-team-done');
        if (isDone) {
            btnDone.disabled = true;
            btnDone.innerHTML = '<i class="fas fa-check-circle"></i> Equipe Finalizada';
        } else {
            btnDone.disabled = false;
            btnDone.innerHTML = '<i class="fas fa-check-circle"></i> Equipe Finalizou';
        }
    },

    changeCardQty(cardId, delta) {
        const ti = GameState.currentTeamIndex;
        if (GameState.teamsDone[ti]) return;

        if (!GameState.currentSelections[ti]) GameState.currentSelections[ti] = {};
        const current = GameState.currentSelections[ti][cardId] || 0;
        const newQty = Math.max(0, current + delta);

        if (newQty === 0) {
            delete GameState.currentSelections[ti][cardId];
        } else {
            GameState.currentSelections[ti][cardId] = newQty;
        }

        this.renderCards();
    },

    markTeamDone() {
        const ti = GameState.currentTeamIndex;
        const sel = GameState.currentSelections[ti] || {};
        const totalCards = Object.values(sel).reduce((a, b) => a + b, 0);

        if (totalCards === 0) {
            return alert('A equipe precisa selecionar pelo menos uma carta!');
        }

        GameState.teamsDone[ti] = true;
        this.renderTeamTabs();
        this.renderCards();
        this.updateCalcButton();

        // Auto-switch to next unfinished team
        const nextTeam = GameState.teams.findIndex((_, i) => !GameState.teamsDone[i]);
        if (nextTeam !== -1) {
            this.switchTeam(nextTeam);
        }
    },

    updateCalcButton() {
        const allDone = GameState.teams.every((_, i) => GameState.teamsDone[i]);
        const btn = document.getElementById('btn-calc-scores');
        btn.style.display = allDone ? 'inline-flex' : 'none';
    },

    // === Scoring ===
    calculateScenarioScores() {
        const scenario = SCENARIOS.find(s => s.id === GameState.currentScenarioId);
        const teamScores = [];

        GameState.teams.forEach((team, ti) => {
            const sel = GameState.currentSelections[ti] || {};
            const breakdown = [];
            let total = 0;
            const totalCardsUsed = Object.values(sel).reduce((a, b) => a + b, 0);

            // 1. Base cards check
            const baseCards = CARDS.filter(c => c.isBase);
            let baseComplete = true;

            baseCards.forEach(bc => {
                const qty = sel[bc.id] || 0;
                if (qty >= 1) {
                    breakdown.push({
                        text: `${bc.name} (base)`,
                        points: BASE_CARD_POINTS,
                        type: 'positive'
                    });
                    total += BASE_CARD_POINTS;
                } else {
                    baseComplete = false;
                    breakdown.push({
                        text: `${bc.name} (AUSENTE!)`,
                        points: MISSING_BASE_PENALTY,
                        type: 'negative'
                    });
                    total += MISSING_BASE_PENALTY;
                }
            });

            // 2. Scenario-specific card scoring
            const scoring = scenario.cardScoring;

            CARDS.forEach(card => {
                const qty = sel[card.id] || 0;
                if (qty === 0) return;

                const rule = scoring[card.id];
                if (!rule) return; // No specific rule = neutral (only base points already counted)

                if (card.isBase) {
                    // For base cards, only extra units score from scenario rules
                    if (qty > 1) {
                        const extraQty = qty - 1;
                        const pts = extraQty * rule.extraBonus;
                        if (pts !== 0) {
                            breakdown.push({
                                text: `${card.name} x${extraQty} extra — ${rule.label}`,
                                points: pts,
                                type: pts > 0 ? 'positive' : 'negative'
                            });
                            total += pts;
                        }
                    }
                    // First bonus for base cards (beyond the base +10 already given)
                    if (rule.firstBonus !== 0) {
                        breakdown.push({
                            text: `${card.name} — ${rule.label}`,
                            points: rule.firstBonus,
                            type: rule.firstBonus > 0 ? 'positive' : 'negative'
                        });
                        total += rule.firstBonus;
                    }
                } else {
                    // Non-base cards: first unit gets firstBonus, extras get extraBonus
                    if (rule.firstBonus !== 0) {
                        breakdown.push({
                            text: `${card.name} — ${rule.label}`,
                            points: rule.firstBonus,
                            type: rule.firstBonus > 0 ? 'positive' : 'negative'
                        });
                        total += rule.firstBonus;
                    }
                    if (qty > 1 && rule.extraBonus !== 0) {
                        const extraQty = qty - 1;
                        const pts = extraQty * rule.extraBonus;
                        breakdown.push({
                            text: `${card.name} x${extraQty} extra — ${rule.label}`,
                            points: pts,
                            type: pts > 0 ? 'positive' : 'negative'
                        });
                        total += pts;
                    }
                }
            });

            // 3. Cards with no scenario rule that are not base = neutral but penalize slightly
            CARDS.forEach(card => {
                const qty = sel[card.id] || 0;
                if (qty === 0 || card.isBase) return;
                if (scoring[card.id]) return; // Already handled

                // Card exists but has no rule = it's truly neutral, no bonus/penalty
            });

            // 4. Penalidade por cartas excessivas (cartas além da necessidade)
            const usefulCards = Object.entries(sel).reduce((count, [cardId, qty]) => {
                const card = CARDS.find(c => c.id === cardId);
                const rule = scoring[cardId];
                if (card.isBase) return count + 1; // 1 base é útil
                if (rule && rule.firstBonus > 0) return count + 1;
                return count;
            }, 0);
            const wastedCards = totalCardsUsed - usefulCards;
            // Extra base cards that have positive extraBonus are useful too
            const usefulExtras = Object.entries(sel).reduce((count, [cardId, qty]) => {
                if (qty <= 1) return count;
                const rule = scoring[cardId];
                if (rule && rule.extraBonus > 0) return count + (qty - 1);
                return count;
            }, 0);
            const actualWaste = Math.max(0, wastedCards - usefulExtras);
            if (actualWaste > 0) {
                const wastePenalty = actualWaste * -3;
                breakdown.push({
                    text: `${actualWaste} carta(s) sem necessidade`,
                    points: wastePenalty,
                    type: 'negative'
                });
                total += wastePenalty;
            }

            teamScores.push({
                teamIndex: ti,
                total: total,
                breakdown: breakdown,
                cardsUsed: { ...sel },
                totalCards: totalCardsUsed,
                baseComplete: baseComplete,
            });
        });

        // Sort by score descending
        teamScores.sort((a, b) => b.total - a.total);

        // Store results
        GameState.scenarioResults.push({
            scenarioId: GameState.currentScenarioId,
            teamScores: teamScores,
        });

        GameState.completedScenarios.push(GameState.currentScenarioId);

        // Update cumulative team scores
        teamScores.forEach(ts => {
            GameState.teams[ts.teamIndex].totalScore += ts.total;
        });

        // Show results
        this.showScenarioResults(scenario, teamScores);
    },

    showScenarioResults(scenario, teamScores) {
        document.getElementById('result-scenario-title').textContent =
            `Cenário ${scenario.id}: ${scenario.title}`;

        const container = document.getElementById('results-container');
        container.innerHTML = teamScores.map((ts, rank) => {
            const team = GameState.teams[ts.teamIndex];
            const totalClass = ts.total >= 0 ? 'positive' : 'negative';

            const breakdownHtml = ts.breakdown.map(b => `
                <div class="breakdown-item ${b.type}">
                    <span>${this.escapeHtml(b.text)}</span>
                    <span>${b.points > 0 ? '+' : ''}${b.points} pts</span>
                </div>
            `).join('');

            const cardsHtml = Object.entries(ts.cardsUsed).map(([cardId, qty]) => {
                const card = CARDS.find(c => c.id === cardId);
                const rule = scenario.cardScoring[cardId];
                let tagClass = 'base';
                if (card.isBase) {
                    tagClass = 'base';
                } else if (rule) {
                    tagClass = rule.firstBonus >= 0 ? 'bonus' : 'penalty';
                }
                return `<span class="used-card-tag ${tagClass}">${card.icon} ${card.name}${qty > 1 ? ' x' + qty : ''}</span>`;
            }).join('');

            return `
            <div class="result-card">
                <div class="result-header">
                    <div class="result-team-name">
                        <span class="result-dot" style="background:${team.color}"></span>
                        ${rank + 1}º — ${this.escapeHtml(team.name)}
                    </div>
                    <div class="result-total ${totalClass}">${ts.total > 0 ? '+' : ''}${ts.total} pts</div>
                </div>
                <div class="result-breakdown">${breakdownHtml}</div>
                <div class="result-cards-used">${cardsHtml}</div>
            </div>`;
        }).join('');

        this.showScreen('screen-results');
    },

    // === Final Ranking ===
    showFinalRanking() {
        const sorted = [...GameState.teams]
            .map((t, i) => ({ ...t, index: i }))
            .sort((a, b) => b.totalScore - a.totalScore);

        // Podium (top 3)
        const podiumOrder = [];
        if (sorted.length >= 2) podiumOrder.push({ ...sorted[1], place: 2 }); // 2nd on left
        if (sorted.length >= 1) podiumOrder.push({ ...sorted[0], place: 1 }); // 1st center
        if (sorted.length >= 3) podiumOrder.push({ ...sorted[2], place: 3 }); // 3rd right

        const podium = document.getElementById('podium');
        podium.innerHTML = podiumOrder.map(t => `
            <div class="podium-place">
                <div class="podium-team" style="color:${t.color}">${this.escapeHtml(t.name)}</div>
                <div class="podium-score">${t.totalScore} pts</div>
                <div class="podium-bar">${t.place}º</div>
            </div>
        `).join('');

        // Full list
        const list = document.getElementById('ranking-list');
        list.innerHTML = sorted.map((t, i) => {
            const scenariosPlayed = GameState.scenarioResults.length;
            return `
            <div class="ranking-item">
                <div class="rank-pos">${i + 1}º</div>
                <span class="rank-dot" style="background:${t.color}"></span>
                <span class="rank-name">${this.escapeHtml(t.name)}</span>
                <span class="rank-score">${t.totalScore} pts</span>
                <span class="rank-scenarios">(${scenariosPlayed} cenário${scenariosPlayed !== 1 ? 's' : ''})</span>
            </div>`;
        }).join('');

        this.showScreen('screen-ranking');
        this.launchConfetti();
    },

    // === Confetti ===
    launchConfetti() {
        const colors = ['#ffd700', '#ff6b35', '#00e5ff', '#00e676', '#e040fb', '#ff1744'];
        for (let i = 0; i < 60; i++) {
            const conf = document.createElement('div');
            conf.className = 'confetti';
            conf.style.left = Math.random() * 100 + 'vw';
            conf.style.background = colors[Math.floor(Math.random() * colors.length)];
            conf.style.animationDelay = Math.random() * 2 + 's';
            conf.style.animationDuration = (2 + Math.random() * 2) + 's';
            conf.style.width = (6 + Math.random() * 8) + 'px';
            conf.style.height = (6 + Math.random() * 8) + 'px';
            conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            document.body.appendChild(conf);
            setTimeout(() => conf.remove(), 4500);
        }
    },

    // === Reset ===
    resetGame() {
        if (!confirm('Tem certeza que deseja reiniciar o jogo? Todo o progresso será perdido.')) return;

        GameState.teams = [];
        GameState.currentScenarioId = null;
        GameState.currentTeamIndex = 0;
        GameState.completedScenarios = [];
        GameState.scenarioResults = [];
        GameState.currentSelections = {};
        GameState.teamsDone = {};

        document.getElementById('teams-list').innerHTML = '';
        document.getElementById('btn-start-game').disabled = true;
        this.showScreen('screen-welcome');
    },

    // === Modal ===
    openModal(html) {
        document.getElementById('modal-body').innerHTML = html;
        document.getElementById('modal-overlay').classList.add('active');
    },

    closeModal() {
        document.getElementById('modal-overlay').classList.remove('active');
    },

    // === Utility ===
    escapeHtml(str) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    },
};

// Enter key to add team
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('team-name-input');
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') Game.addTeam();
        });
    }
});
