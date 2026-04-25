// ============================================================
// Pokémon Arena — enkelt mobilspel
// ============================================================

const SPRITE_BASE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

// --- Pokémon-data ----------------------------------------------------------
const POKEMON = {
  pikachu:    { id: 25,  name: "Pikachu",    maxHp: 40, attack: 8,  defense: 4 },
  raichu:     { id: 26,  name: "Raichu",     maxHp: 70, attack: 14, defense: 7 },
  caterpie:   { id: 10,  name: "Caterpie",   maxHp: 25, attack: 4,  defense: 2 },
  pidgey:     { id: 16,  name: "Pidgey",     maxHp: 30, attack: 5,  defense: 3 },
  rattata:    { id: 19,  name: "Rattata",    maxHp: 28, attack: 6,  defense: 3 },
  zubat:      { id: 41,  name: "Zubat",      maxHp: 32, attack: 6,  defense: 3 },
  geodude:    { id: 74,  name: "Geodude",    maxHp: 45, attack: 7,  defense: 8 },
  charmander: { id: 4,   name: "Charmander", maxHp: 38, attack: 8,  defense: 4 },
  bulbasaur:  { id: 1,   name: "Bulbasaur",  maxHp: 42, attack: 7,  defense: 5 },
  squirtle:   { id: 7,   name: "Squirtle",   maxHp: 40, attack: 6,  defense: 6 },
  magikarp:   { id: 129, name: "Magikarp",   maxHp: 20, attack: 1,  defense: 2 },
  eevee:      { id: 133, name: "Eevee",      maxHp: 50, attack: 9,  defense: 5 },
  machop:     { id: 66,  name: "Machop",     maxHp: 55, attack: 10, defense: 5 },
  snorlax:    { id: 143, name: "Snorlax",    maxHp: 110,attack: 12, defense: 8 },
  gyarados:   { id: 130, name: "Gyarados",   maxHp: 90, attack: 14, defense: 7 },
};

// --- Attacker ---------------------------------------------------------------
const MOVES = {
  tackle:       { name: "Tackle",       type: "normal",   power: 6,  acc: 0.95 },
  thundershock: { name: "Thundershock", type: "electric", power: 8,  acc: 0.95 },
  quickattack:  { name: "Quick Attack", type: "normal",   power: 7,  acc: 1.00 },
  thunderbolt:  { name: "Thunderbolt",  type: "electric", power: 14, acc: 0.85 },
  thunder:      { name: "Thunder",      type: "electric", power: 22, acc: 0.70 },
  irontail:     { name: "Iron Tail",    type: "steel",    power: 16, acc: 0.80 },
  bodyslam:     { name: "Body Slam",    type: "normal",   power: 12, acc: 0.90 },
};

// Attacker som låses upp på olika nivåer
const PLAYER_MOVES = [
  { move: "tackle",       unlockLevel: 1 },
  { move: "thundershock", unlockLevel: 1 },
  { move: "quickattack",  unlockLevel: 3 },
  { move: "thunderbolt",  unlockLevel: 5 },
  { move: "irontail",     unlockLevel: 8 },  // efter evolution
  { move: "thunder",      unlockLevel: 10 },
];

// --- Spelarstate ------------------------------------------------------------
const player = {
  speciesKey: "pikachu",
  level: 1,
  xp: 0,
  hp: 40,
  evolved: false,
};

let enemy = null;
let busy = false; // hindrar spam-klick under animation

// --- DOM-referenser ---------------------------------------------------------
const $ = (id) => document.getElementById(id);
const els = {
  playerName: $("player-name"),
  playerLevel: $("player-level"),
  playerHp: $("player-hp"),
  playerHpMax: $("player-hp-max"),
  playerHpFill: $("player-hp-fill"),
  playerXp: $("player-xp"),
  playerXpMax: $("player-xp-max"),
  playerXpFill: $("player-xp-fill"),
  playerHpBar: document.querySelector("#hud .bar.hp"),
  playerSprite: $("player-sprite"),

  enemyName: $("enemy-name"),
  enemyLevel: $("enemy-level"),
  enemyHpFill: $("enemy-hp-fill"),
  enemyHpBar: document.querySelector(".enemy-info .bar.hp"),
  enemySprite: $("enemy-sprite"),

  log: $("log-text"),
  floatLayer: $("floating-text-layer"),

  actions: document.querySelectorAll(".action-btn"),

  overlay: $("overlay"),
  overlayTitle: $("overlay-title"),
  overlayText: $("overlay-text"),
  overlayButton: $("overlay-button"),
};

// --- Hjälpfunktioner --------------------------------------------------------
function spriteUrl(id, back = false) {
  return `${SPRITE_BASE}/${back ? "back/" : ""}${id}.png`;
}

function xpForNextLevel(level) {
  return 8 + level * 6; // 14, 20, 26, 32 ...
}

function getPlayerMaxHp() {
  const base = POKEMON[player.speciesKey].maxHp;
  return base + (player.level - 1) * 5;
}

function getPlayerAttack() {
  const base = POKEMON[player.speciesKey].attack;
  return base + Math.floor((player.level - 1) * 1.5);
}

function getPlayerDefense() {
  const base = POKEMON[player.speciesKey].defense;
  return base + Math.floor((player.level - 1) * 0.8);
}

function availableMoves() {
  return PLAYER_MOVES
    .filter((m) => player.level >= m.unlockLevel)
    .filter((m) => {
      if (!player.evolved && (m.move === "thunder" || m.move === "irontail")) return false;
      return true;
    });
}

function randomEnemy() {
  // Välj fiende beroende på spelarens nivå
  let pool;
  if (player.level <= 2) {
    pool = ["caterpie", "pidgey", "rattata", "magikarp"];
  } else if (player.level <= 5) {
    pool = ["pidgey", "zubat", "rattata", "charmander", "bulbasaur", "squirtle"];
  } else if (player.level <= 8) {
    pool = ["geodude", "charmander", "bulbasaur", "squirtle", "eevee", "machop"];
  } else {
    pool = ["machop", "eevee", "geodude", "snorlax", "gyarados"];
  }
  // Var 7:e fight blir det boss
  if (Math.random() < 0.12) pool = ["snorlax", "gyarados"];

  const key = pool[Math.floor(Math.random() * pool.length)];
  const data = POKEMON[key];
  const lvl = Math.max(1, player.level + Math.floor(Math.random() * 3) - 1);
  const hp = data.maxHp + (lvl - 1) * 4;
  return {
    key,
    name: data.name,
    level: lvl,
    maxHp: hp,
    hp,
    attack: data.attack + Math.floor((lvl - 1) * 1.2),
    defense: data.defense + Math.floor((lvl - 1) * 0.5),
    spriteId: data.id,
  };
}

function pickEnemyMove() {
  // Enkelt: en grundattack med skiftande styrka
  return { name: "Tackle", power: enemy.attack, acc: 0.9 };
}

function calcDamage(attackerAtk, defenderDef, power) {
  const base = (attackerAtk + power) - defenderDef * 0.5;
  const variance = 0.85 + Math.random() * 0.3;
  return Math.max(1, Math.round(base * variance));
}

// --- Render ----------------------------------------------------------------
function render() {
  const maxHp = getPlayerMaxHp();
  if (player.hp > maxHp) player.hp = maxHp;

  const data = POKEMON[player.speciesKey];
  els.playerName.textContent = data.name;
  els.playerLevel.textContent = player.level;
  els.playerSprite.style.backgroundImage = `url(${spriteUrl(data.id, true)})`;

  els.playerHp.textContent = Math.max(0, player.hp);
  els.playerHpMax.textContent = maxHp;
  const hpPct = (player.hp / maxHp) * 100;
  els.playerHpFill.style.width = `${hpPct}%`;
  els.playerHpBar.classList.toggle("low", hpPct <= 50 && hpPct > 25);
  els.playerHpBar.classList.toggle("critical", hpPct <= 25);

  const xpMax = xpForNextLevel(player.level);
  els.playerXp.textContent = player.xp;
  els.playerXpMax.textContent = xpMax;
  els.playerXpFill.style.width = `${(player.xp / xpMax) * 100}%`;

  if (enemy) {
    els.enemyName.textContent = enemy.name;
    els.enemyLevel.textContent = enemy.level;
    els.enemySprite.style.backgroundImage = `url(${spriteUrl(enemy.spriteId)})`;
    const ehp = (enemy.hp / enemy.maxHp) * 100;
    els.enemyHpFill.style.width = `${Math.max(0, ehp)}%`;
    els.enemyHpBar.classList.toggle("low", ehp <= 50 && ehp > 25);
    els.enemyHpBar.classList.toggle("critical", ehp <= 25);
  }

  renderActions();
}

function renderActions() {
  const moves = availableMoves();
  els.actions.forEach((btn, i) => {
    const slot = moves[i];
    if (!slot) {
      btn.style.visibility = "hidden";
      btn.disabled = true;
      btn.innerHTML = "";
      return;
    }
    const move = MOVES[slot.move];
    btn.style.visibility = "visible";
    btn.disabled = busy;
    btn.className = `action-btn type-${move.type}`;
    btn.innerHTML = `
      <span class="move-name">${move.name}</span>
      <span class="move-info">Power ${move.power} · ${Math.round(move.acc * 100)}%</span>
    `;
    btn.onclick = () => playerAttack(slot.move);
  });

  // Dölj knappar som inte används
  for (let i = moves.length; i < els.actions.length; i++) {
    els.actions[i].style.visibility = "hidden";
  }
}

function setLog(text) {
  els.log.textContent = text;
}

function floatText(target, text, cls) {
  const layer = els.floatLayer;
  const arenaRect = layer.getBoundingClientRect();
  const r = target.getBoundingClientRect();
  const div = document.createElement("div");
  div.className = `float-text ${cls}`;
  div.textContent = text;
  div.style.left = (r.left - arenaRect.left + r.width / 2 - 20) + "px";
  div.style.top = (r.top - arenaRect.top + 20) + "px";
  layer.appendChild(div);
  setTimeout(() => div.remove(), 1000);
}

function shakeAndHit(spriteEl) {
  spriteEl.classList.remove("hit");
  void spriteEl.offsetWidth; // restart animation
  spriteEl.classList.add("hit");
}

function playAttackAnim(spriteEl, who) {
  const cls = who === "player" ? "attack-player" : "attack-enemy";
  spriteEl.classList.remove(cls);
  void spriteEl.offsetWidth;
  spriteEl.classList.add(cls);
  setTimeout(() => spriteEl.classList.remove(cls), 400);
}

// --- Spel-logik ------------------------------------------------------------
async function playerAttack(moveKey) {
  if (busy || !enemy || enemy.hp <= 0 || player.hp <= 0) return;
  busy = true;
  renderActions();

  const move = MOVES[moveKey];
  setLog(`${POKEMON[player.speciesKey].name} använde ${move.name}!`);
  playAttackAnim(els.playerSprite, "player");

  await wait(300);

  if (Math.random() > move.acc) {
    floatText(els.enemySprite, "MISS", "miss");
    setLog(`${POKEMON[player.speciesKey].name}s ${move.name} missade!`);
    await wait(700);
    return enemyTurn();
  }

  const crit = Math.random() < 0.1;
  let dmg = calcDamage(getPlayerAttack(), enemy.defense, move.power);
  if (crit) dmg = Math.round(dmg * 1.7);

  enemy.hp = Math.max(0, enemy.hp - dmg);
  shakeAndHit(els.enemySprite);
  floatText(els.enemySprite, `-${dmg}`, crit ? "crit" : "damage");
  if (crit) setLog(`KRITISK TRÄFF! ${dmg} skada!`);

  render();
  await wait(700);

  if (enemy.hp <= 0) return defeatEnemy();
  return enemyTurn();
}

async function enemyTurn() {
  if (player.hp <= 0 || !enemy || enemy.hp <= 0) {
    busy = false;
    renderActions();
    return;
  }

  const move = pickEnemyMove();
  setLog(`${enemy.name} använde ${move.name}!`);
  playAttackAnim(els.enemySprite, "enemy");
  await wait(300);

  if (Math.random() > move.acc) {
    floatText(els.playerSprite, "MISS", "miss");
    setLog(`${enemy.name}s attack missade!`);
    await wait(700);
    busy = false;
    renderActions();
    return;
  }

  const dmg = calcDamage(enemy.attack, getPlayerDefense(), 4);
  player.hp = Math.max(0, player.hp - dmg);
  shakeAndHit(els.playerSprite);
  floatText(els.playerSprite, `-${dmg}`, "damage");
  render();
  await wait(700);

  if (player.hp <= 0) return playerFainted();

  busy = false;
  renderActions();
}

async function defeatEnemy() {
  setLog(`${enemy.name} svimmade!`);
  els.enemySprite.classList.add("fainted");
  await wait(800);

  const xpGain = 5 + enemy.level * 3;
  player.xp += xpGain;
  floatText(els.playerSprite, `+${xpGain} XP`, "xp");
  setLog(`Du fick ${xpGain} XP!`);
  render();
  await wait(800);

  let leveledUp = false;
  while (player.xp >= xpForNextLevel(player.level)) {
    player.xp -= xpForNextLevel(player.level);
    player.level += 1;
    leveledUp = true;
  }

  if (leveledUp) {
    const fullHp = getPlayerMaxHp();
    player.hp = fullHp;
    render();
    await wait(300);

    setLog(`Level upp! Du är nu nivå ${player.level}!`);
    floatText(els.playerSprite, "LEVEL UP!", "heal");
    await wait(1200);

    // Evolution vid nivå 8
    if (!player.evolved && player.level >= 8 && player.speciesKey === "pikachu") {
      await evolve();
    }
  }

  showOverlay("Seger!", `Du besegrade ${enemy.name} och fick ${xpGain} XP.`, "Nästa fight");
}

async function evolve() {
  setLog("Vad?! Pikachu utvecklas!");
  els.playerSprite.classList.add("evolving");
  await wait(1000);
  player.speciesKey = "raichu";
  player.evolved = true;
  player.hp = getPlayerMaxHp();
  render();
  await wait(1000);
  els.playerSprite.classList.remove("evolving");
  setLog("Grattis! Pikachu utvecklades till Raichu!");
  await wait(1500);
}

function playerFainted() {
  setLog(`${POKEMON[player.speciesKey].name} svimmade...`);
  els.playerSprite.classList.add("fainted");
  setTimeout(() => {
    showOverlay("Du förlorade!", "Men oroa dig inte — du startar om med full HP. Behåller nivå och XP!", "Försök igen");
  }, 800);
}

function startNewBattle() {
  els.enemySprite.classList.remove("fainted");
  els.playerSprite.classList.remove("fainted");
  els.enemySprite.classList.add("appear");
  setTimeout(() => els.enemySprite.classList.remove("appear"), 500);

  // Heala mellan strider
  player.hp = getPlayerMaxHp();
  enemy = randomEnemy();
  setLog(`En vild ${enemy.name} dök upp!`);
  busy = false;
  render();
}

function showOverlay(title, text, buttonText) {
  els.overlayTitle.textContent = title;
  els.overlayText.textContent = text;
  els.overlayButton.textContent = buttonText;
  els.overlay.classList.remove("hidden");
}

function hideOverlay() {
  els.overlay.classList.add("hidden");
}

// --- Init ------------------------------------------------------------------
function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

els.overlayButton.addEventListener("click", () => {
  hideOverlay();
  startNewBattle();
});

// Förhindra zoom på dubbelklick på iOS
document.addEventListener("dblclick", (e) => e.preventDefault());

// Starta första striden
player.hp = getPlayerMaxHp();
startNewBattle();
