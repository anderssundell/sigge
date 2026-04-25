// ============================================================
// Pokémon Arena — mobilspel med lag och evolutioner
// ============================================================

const SPRITE_BASE = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

// --- Attacker --------------------------------------------------------------
const MOVES = {
  // Normal
  tackle:       { name: "Tackle",       type: "normal",   power: 6,  acc: 0.95 },
  quickattack:  { name: "Quick Attack", type: "normal",   power: 7,  acc: 1.00 },
  bodyslam:     { name: "Body Slam",    type: "normal",   power: 12, acc: 0.90 },
  scratch:      { name: "Scratch",      type: "normal",   power: 6,  acc: 0.98 },
  bite:         { name: "Bite",         type: "normal",   power: 8,  acc: 0.95 },
  hyperfang:    { name: "Hyper Fang",   type: "normal",   power: 14, acc: 0.85 },
  slash:        { name: "Slash",        type: "normal",   power: 12, acc: 0.95 },
  splash:       { name: "Splash",       type: "normal",   power: 0,  acc: 1.00 },

  // Electric
  thundershock: { name: "Thundershock", type: "electric", power: 8,  acc: 0.95 },
  thunderbolt:  { name: "Thunderbolt",  type: "electric", power: 14, acc: 0.85 },
  thunder:      { name: "Thunder",      type: "electric", power: 22, acc: 0.70 },

  // Fire
  ember:        { name: "Ember",        type: "fire",     power: 8,  acc: 0.95 },
  flamethrower: { name: "Flamethrower", type: "fire",     power: 16, acc: 0.85 },
  fireblast:    { name: "Fire Blast",   type: "fire",     power: 22, acc: 0.70 },

  // Water
  watergun:     { name: "Water Gun",    type: "water",    power: 8,  acc: 0.95 },
  bubble:       { name: "Bubble",       type: "water",    power: 6,  acc: 0.98 },
  hydropump:    { name: "Hydro Pump",   type: "water",    power: 22, acc: 0.70 },

  // Grass
  vinewhip:     { name: "Vine Whip",    type: "grass",    power: 8,  acc: 0.95 },
  razorleaf:    { name: "Razor Leaf",   type: "grass",    power: 14, acc: 0.85 },

  // Steel
  irontail:     { name: "Iron Tail",    type: "steel",    power: 16, acc: 0.80 },

  // Rock
  rockthrow:    { name: "Rock Throw",   type: "rock",     power: 12, acc: 0.85 },

  // Fighting
  karatechop:   { name: "Karate Chop",  type: "fighting", power: 10, acc: 0.95 },
  lowkick:      { name: "Low Kick",     type: "fighting", power: 8,  acc: 0.95 },

  // Flying
  gust:         { name: "Gust",         type: "flying",   power: 8,  acc: 0.95 },
  wingattack:   { name: "Wing Attack",  type: "flying",   power: 12, acc: 0.95 },

  // Bug / Poison
  bugbite:      { name: "Bug Bite",     type: "bug",      power: 8,  acc: 0.95 },
  poisonsting:  { name: "Poison Sting", type: "poison",   power: 7,  acc: 0.95 },
};

// --- Pokémon-arter ---------------------------------------------------------
// hp/atk/def = bas-stats. moves = inlärningstabell, evo = evolution.
const SPECIES = {
  // Pikachu-linjen
  pikachu:    { id: 25,  name: "Pikachu",    family: "pikachu",    hp: 40, atk: 8,  def: 4,
    evo: { to: "raichu", level: 6 },
    moves: [{k:"tackle",l:1},{k:"thundershock",l:1},{k:"quickattack",l:3},{k:"thunderbolt",l:5}] },
  raichu:     { id: 26,  name: "Raichu",     family: "pikachu",    hp: 70, atk: 14, def: 7,
    moves: [{k:"quickattack",l:1},{k:"thunderbolt",l:1},{k:"irontail",l:1},{k:"thunder",l:3}] },

  // Caterpie-linjen
  caterpie:   { id: 10,  name: "Caterpie",   family: "caterpie",   hp: 25, atk: 4,  def: 2,
    evo: { to: "metapod", level: 3 },
    moves: [{k:"tackle",l:1},{k:"bugbite",l:2}] },
  metapod:    { id: 11,  name: "Metapod",    family: "caterpie",   hp: 35, atk: 5,  def: 6,
    evo: { to: "butterfree", level: 6 },
    moves: [{k:"tackle",l:1}] },
  butterfree: { id: 12,  name: "Butterfree", family: "caterpie",   hp: 60, atk: 10, def: 5,
    moves: [{k:"gust",l:1},{k:"bugbite",l:1},{k:"poisonsting",l:3}] },

  // Pidgey-linjen
  pidgey:     { id: 16,  name: "Pidgey",     family: "pidgey",     hp: 30, atk: 5,  def: 3,
    evo: { to: "pidgeotto", level: 5 },
    moves: [{k:"tackle",l:1},{k:"gust",l:1},{k:"quickattack",l:3}] },
  pidgeotto:  { id: 17,  name: "Pidgeotto",  family: "pidgey",     hp: 50, atk: 9,  def: 5,
    evo: { to: "pidgeot", level: 10 },
    moves: [{k:"gust",l:1},{k:"quickattack",l:1},{k:"wingattack",l:3}] },
  pidgeot:    { id: 18,  name: "Pidgeot",    family: "pidgey",     hp: 80, atk: 13, def: 7,
    moves: [{k:"wingattack",l:1},{k:"quickattack",l:1},{k:"gust",l:1}] },

  // Rattata-linjen
  rattata:    { id: 19,  name: "Rattata",    family: "rattata",    hp: 28, atk: 6,  def: 3,
    evo: { to: "raticate", level: 5 },
    moves: [{k:"tackle",l:1},{k:"quickattack",l:2},{k:"bite",l:4}] },
  raticate:   { id: 20,  name: "Raticate",   family: "rattata",    hp: 55, atk: 11, def: 5,
    moves: [{k:"quickattack",l:1},{k:"bite",l:1},{k:"hyperfang",l:3}] },

  // Zubat-linjen
  zubat:      { id: 41,  name: "Zubat",      family: "zubat",      hp: 32, atk: 6,  def: 3,
    evo: { to: "golbat", level: 6 },
    moves: [{k:"bite",l:1},{k:"gust",l:1},{k:"poisonsting",l:3}] },
  golbat:     { id: 42,  name: "Golbat",     family: "zubat",      hp: 65, atk: 12, def: 6,
    moves: [{k:"wingattack",l:1},{k:"bite",l:1},{k:"poisonsting",l:1}] },

  // Geodude-linjen
  geodude:    { id: 74,  name: "Geodude",    family: "geodude",    hp: 45, atk: 7,  def: 8,
    evo: { to: "graveler", level: 6 },
    moves: [{k:"tackle",l:1},{k:"rockthrow",l:2}] },
  graveler:   { id: 75,  name: "Graveler",   family: "geodude",    hp: 70, atk: 12, def: 12,
    evo: { to: "golem", level: 12 },
    moves: [{k:"rockthrow",l:1},{k:"tackle",l:1},{k:"bodyslam",l:5}] },
  golem:      { id: 76,  name: "Golem",      family: "geodude",    hp: 100,atk: 16, def: 17,
    moves: [{k:"rockthrow",l:1},{k:"bodyslam",l:1}] },

  // Charmander-linjen
  charmander: { id: 4,   name: "Charmander", family: "charmander", hp: 38, atk: 8,  def: 4,
    evo: { to: "charmeleon", level: 6 },
    moves: [{k:"scratch",l:1},{k:"ember",l:1},{k:"quickattack",l:3}] },
  charmeleon: { id: 5,   name: "Charmeleon", family: "charmander", hp: 65, atk: 13, def: 6,
    evo: { to: "charizard", level: 12 },
    moves: [{k:"scratch",l:1},{k:"ember",l:1},{k:"flamethrower",l:3},{k:"slash",l:5}] },
  charizard:  { id: 6,   name: "Charizard",  family: "charmander", hp: 100,atk: 18, def: 9,
    moves: [{k:"flamethrower",l:1},{k:"wingattack",l:1},{k:"fireblast",l:1},{k:"slash",l:1}] },

  // Bulbasaur-linjen
  bulbasaur:  { id: 1,   name: "Bulbasaur",  family: "bulbasaur",  hp: 42, atk: 7,  def: 5,
    evo: { to: "ivysaur", level: 6 },
    moves: [{k:"tackle",l:1},{k:"vinewhip",l:1},{k:"poisonsting",l:3}] },
  ivysaur:    { id: 2,   name: "Ivysaur",    family: "bulbasaur",  hp: 65, atk: 11, def: 8,
    evo: { to: "venusaur", level: 12 },
    moves: [{k:"vinewhip",l:1},{k:"razorleaf",l:1},{k:"poisonsting",l:1}] },
  venusaur:   { id: 3,   name: "Venusaur",   family: "bulbasaur",  hp: 105,atk: 16, def: 12,
    moves: [{k:"razorleaf",l:1},{k:"vinewhip",l:1},{k:"bodyslam",l:1}] },

  // Squirtle-linjen
  squirtle:   { id: 7,   name: "Squirtle",   family: "squirtle",   hp: 40, atk: 6,  def: 6,
    evo: { to: "wartortle", level: 6 },
    moves: [{k:"tackle",l:1},{k:"bubble",l:1},{k:"watergun",l:3}] },
  wartortle:  { id: 8,   name: "Wartortle",  family: "squirtle",   hp: 65, atk: 11, def: 9,
    evo: { to: "blastoise", level: 12 },
    moves: [{k:"watergun",l:1},{k:"bite",l:1},{k:"bubble",l:1}] },
  blastoise:  { id: 9,   name: "Blastoise",  family: "squirtle",   hp: 105,atk: 15, def: 13,
    moves: [{k:"hydropump",l:1},{k:"bite",l:1},{k:"watergun",l:1},{k:"bodyslam",l:1}] },

  // Magikarp-linjen
  magikarp:   { id: 129, name: "Magikarp",   family: "magikarp",   hp: 20, atk: 1,  def: 2,
    evo: { to: "gyarados", level: 8 },
    moves: [{k:"splash",l:1},{k:"tackle",l:5}] },
  gyarados:   { id: 130, name: "Gyarados",   family: "magikarp",   hp: 100,atk: 16, def: 8,
    moves: [{k:"bite",l:1},{k:"hydropump",l:1},{k:"hyperfang",l:1}] },

  // Eevee
  eevee:      { id: 133, name: "Eevee",      family: "eevee",      hp: 50, atk: 9,  def: 5,
    evo: { to: "vaporeon", level: 6 },
    moves: [{k:"tackle",l:1},{k:"quickattack",l:2},{k:"bite",l:4}] },
  vaporeon:   { id: 134, name: "Vaporeon",   family: "eevee",      hp: 90, atk: 14, def: 8,
    moves: [{k:"watergun",l:1},{k:"hydropump",l:1},{k:"bite",l:1}] },

  // Machop-linjen
  machop:     { id: 66,  name: "Machop",     family: "machop",     hp: 55, atk: 10, def: 5,
    evo: { to: "machoke", level: 6 },
    moves: [{k:"karatechop",l:1},{k:"lowkick",l:1}] },
  machoke:    { id: 67,  name: "Machoke",    family: "machop",     hp: 80, atk: 14, def: 8,
    evo: { to: "machamp", level: 12 },
    moves: [{k:"karatechop",l:1},{k:"lowkick",l:1},{k:"bodyslam",l:3}] },
  machamp:    { id: 68,  name: "Machamp",    family: "machop",     hp: 110,atk: 19, def: 10,
    moves: [{k:"karatechop",l:1},{k:"lowkick",l:1},{k:"bodyslam",l:1}] },

  // Snorlax (boss)
  snorlax:    { id: 143, name: "Snorlax",    family: "snorlax",    hp: 110,atk: 12, def: 8,
    moves: [{k:"bodyslam",l:1},{k:"hyperfang",l:1}] },
};

// --- Spelstate -------------------------------------------------------------
const game = {
  team: [],
  activeIndex: 0,
};

let enemy = null;
let busy = false;
let teamOpenedFromOverlay = false;

// --- Hjälpare --------------------------------------------------------------
const $ = (id) => document.getElementById(id);

function spriteUrl(id, back = false) {
  return `${SPRITE_BASE}/${back ? "back/" : ""}${id}.png`;
}

function makePokemon(speciesKey, level = 1) {
  const data = SPECIES[speciesKey];
  return {
    speciesKey,
    level,
    xp: 0,
    hp: data.hp + (level - 1) * 5,
  };
}

function getActive() { return game.team[game.activeIndex]; }
function speciesOf(p)  { return SPECIES[p.speciesKey]; }
function maxHp(p)      { return speciesOf(p).hp + (p.level - 1) * 5; }
function attackOf(p)   { return speciesOf(p).atk + Math.floor((p.level - 1) * 1.5); }
function defenseOf(p)  { return speciesOf(p).def + Math.floor((p.level - 1) * 0.8); }
function xpForNextLevel(level) { return 8 + level * 6; }

function availableMoves(p) {
  const data = speciesOf(p);
  const unlocked = data.moves.filter((m) => p.level >= m.l);
  return unlocked.slice(-4);
}

function ownsFamily(family) {
  return game.team.some((p) => speciesOf(p).family === family);
}

function healAll() {
  game.team.forEach((p) => { p.hp = maxHp(p); });
}

function wait(ms) { return new Promise((r) => setTimeout(r, ms)); }

// --- Init lag --------------------------------------------------------------
game.team.push(makePokemon("pikachu"));

// --- DOM-referenser --------------------------------------------------------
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
  overlayTeamButton: $("overlay-team-button"),
  overlaySprite: $("overlay-sprite"),

  teamBtn: $("team-btn"),
  teamCount: $("team-count"),
  teamOverlay: $("team-overlay"),
  teamList: $("team-list"),
  teamClose: $("team-close"),
};

// --- Vild fiende -----------------------------------------------------------
function randomEnemy() {
  const lvl = getActive().level;
  let pool;
  if (lvl <= 2)      pool = ["caterpie", "pidgey", "rattata", "magikarp"];
  else if (lvl <= 5) pool = ["pidgey", "zubat", "rattata", "charmander", "bulbasaur", "squirtle", "caterpie"];
  else if (lvl <= 8) pool = ["geodude", "charmander", "bulbasaur", "squirtle", "eevee", "machop", "metapod", "pidgeotto"];
  else               pool = ["machop", "eevee", "geodude", "graveler", "golbat", "raticate", "snorlax", "gyarados"];

  if (Math.random() < 0.10) pool = ["snorlax", "gyarados", "charizard", "venusaur", "blastoise"];

  const key = pool[Math.floor(Math.random() * pool.length)];
  const data = SPECIES[key];
  const enemyLvl = Math.max(1, lvl + Math.floor(Math.random() * 3) - 1);
  const hp = data.hp + (enemyLvl - 1) * 4;
  return {
    key,
    name: data.name,
    level: enemyLvl,
    maxHp: hp,
    hp,
    attack: data.atk + Math.floor((enemyLvl - 1) * 1.2),
    defense: data.def + Math.floor((enemyLvl - 1) * 0.5),
    spriteId: data.id,
  };
}

function pickEnemyMove() {
  const data = SPECIES[enemy.key];
  const moves = data.moves.filter((m) => enemy.level >= m.l);
  const slot = moves[Math.floor(Math.random() * moves.length)] || { k: "tackle" };
  return MOVES[slot.k];
}

function calcDamage(atk, def, power) {
  const base = (atk + power) - def * 0.5;
  const variance = 0.85 + Math.random() * 0.3;
  return Math.max(1, Math.round(base * variance));
}

// --- Render ----------------------------------------------------------------
function render() {
  const p = getActive();
  const data = speciesOf(p);
  const hpMax = maxHp(p);
  if (p.hp > hpMax) p.hp = hpMax;

  els.playerName.textContent = data.name;
  els.playerLevel.textContent = p.level;
  els.playerSprite.style.backgroundImage = `url(${spriteUrl(data.id, true)})`;

  els.playerHp.textContent = Math.max(0, p.hp);
  els.playerHpMax.textContent = hpMax;
  const hpPct = (p.hp / hpMax) * 100;
  els.playerHpFill.style.width = `${hpPct}%`;
  els.playerHpBar.classList.toggle("low", hpPct <= 50 && hpPct > 25);
  els.playerHpBar.classList.toggle("critical", hpPct <= 25);

  const xpMax = xpForNextLevel(p.level);
  els.playerXp.textContent = p.xp;
  els.playerXpMax.textContent = xpMax;
  els.playerXpFill.style.width = `${(p.xp / xpMax) * 100}%`;

  if (enemy) {
    els.enemyName.textContent = enemy.name;
    els.enemyLevel.textContent = enemy.level;
    els.enemySprite.style.backgroundImage = `url(${spriteUrl(enemy.spriteId)})`;
    const ehp = (enemy.hp / enemy.maxHp) * 100;
    els.enemyHpFill.style.width = `${Math.max(0, ehp)}%`;
    els.enemyHpBar.classList.toggle("low", ehp <= 50 && ehp > 25);
    els.enemyHpBar.classList.toggle("critical", ehp <= 25);
  }

  els.teamCount.textContent = game.team.length;
  els.teamBtn.disabled = busy;

  renderActions();
}

function renderActions() {
  const moves = availableMoves(getActive());
  els.actions.forEach((btn, i) => {
    const slot = moves[i];
    if (!slot) {
      btn.style.visibility = "hidden";
      btn.disabled = true;
      btn.innerHTML = "";
      return;
    }
    const move = MOVES[slot.k];
    btn.style.visibility = "visible";
    btn.disabled = busy;
    btn.className = `action-btn type-${move.type}`;
    btn.innerHTML = `
      <span class="move-name">${move.name}</span>
      <span class="move-info">Power ${move.power} · ${Math.round(move.acc * 100)}%</span>
    `;
    btn.onclick = () => playerAttack(slot.k);
  });
  for (let i = moves.length; i < els.actions.length; i++) {
    els.actions[i].style.visibility = "hidden";
  }
}

function renderTeam() {
  els.teamList.innerHTML = "";
  game.team.forEach((p, i) => {
    const data = speciesOf(p);
    const item = document.createElement("div");
    item.className = "team-member" + (i === game.activeIndex ? " active" : "");
    item.innerHTML = `
      <div class="member-sprite" style="background-image:url(${spriteUrl(data.id, false)})"></div>
      <div class="member-info">
        <strong>${data.name}</strong>
        <span>Lv ${p.level} · ${p.hp}/${maxHp(p)} HP</span>
        <span class="member-xp">XP ${p.xp} / ${xpForNextLevel(p.level)}</span>
      </div>
      <button class="member-pick">${i === game.activeIndex ? "Aktiv" : "Välj"}</button>
    `;
    item.querySelector(".member-pick").onclick = () => switchActive(i);
    els.teamList.appendChild(item);
  });
}

// --- UI-hjälpare -----------------------------------------------------------
function setLog(text) { els.log.textContent = text; }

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
  void spriteEl.offsetWidth;
  spriteEl.classList.add("hit");
}

function playAttackAnim(spriteEl, who) {
  const cls = who === "player" ? "attack-player" : "attack-enemy";
  spriteEl.classList.remove(cls);
  void spriteEl.offsetWidth;
  spriteEl.classList.add(cls);
  setTimeout(() => spriteEl.classList.remove(cls), 400);
}

function showOverlay({ title, text, sprite, button = "Nästa fight", showTeamButton = false }) {
  els.overlayTitle.textContent = title;
  els.overlayText.innerHTML = text;
  els.overlayButton.textContent = button;
  if (sprite) {
    els.overlaySprite.style.backgroundImage = `url(${sprite})`;
    els.overlaySprite.style.display = "block";
  } else {
    els.overlaySprite.style.display = "none";
  }
  els.overlayTeamButton.classList.toggle("hidden", !showTeamButton);
  els.overlay.classList.remove("hidden");
}

function hideOverlay() { els.overlay.classList.add("hidden"); }

function showTeam() {
  renderTeam();
  els.teamOverlay.classList.remove("hidden");
}

function hideTeam() { els.teamOverlay.classList.add("hidden"); }

function switchActive(i) {
  const wasFromOverlay = teamOpenedFromOverlay;
  teamOpenedFromOverlay = false;

  if (i !== game.activeIndex) {
    game.activeIndex = i;
  }
  hideTeam();

  if (wasFromOverlay) {
    startNewBattle();
    return;
  }

  setLog(`Heja ${speciesOf(getActive()).name}!`);
  els.playerSprite.classList.add("appear");
  setTimeout(() => els.playerSprite.classList.remove("appear"), 500);
  render();
}

// --- Strids-logik ----------------------------------------------------------
async function playerAttack(moveKey) {
  if (busy || !enemy || enemy.hp <= 0 || getActive().hp <= 0) return;
  busy = true;
  render();

  const move = MOVES[moveKey];
  const me = getActive();
  setLog(`${speciesOf(me).name} använde ${move.name}!`);
  playAttackAnim(els.playerSprite, "player");
  await wait(300);

  // Splash gör inget
  if (move.power === 0) {
    floatText(els.enemySprite, "?!", "miss");
    setLog("Inget hände...");
    await wait(700);
    return enemyTurn();
  }

  if (Math.random() > move.acc) {
    floatText(els.enemySprite, "MISS", "miss");
    setLog(`${move.name} missade!`);
    await wait(700);
    return enemyTurn();
  }

  const crit = Math.random() < 0.1;
  let dmg = calcDamage(attackOf(me), enemy.defense, move.power);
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
  if (getActive().hp <= 0 || !enemy || enemy.hp <= 0) {
    busy = false;
    render();
    return;
  }

  const move = pickEnemyMove();
  setLog(`${enemy.name} använde ${move.name}!`);
  playAttackAnim(els.enemySprite, "enemy");
  await wait(300);

  if (move.power === 0) {
    floatText(els.playerSprite, "?!", "miss");
    setLog("Inget hände...");
    await wait(700);
    busy = false;
    render();
    return;
  }

  if (Math.random() > move.acc) {
    floatText(els.playerSprite, "MISS", "miss");
    setLog(`${enemy.name}s attack missade!`);
    await wait(700);
    busy = false;
    render();
    return;
  }

  const me = getActive();
  const dmg = calcDamage(enemy.attack, defenseOf(me), move.power);
  me.hp = Math.max(0, me.hp - dmg);
  shakeAndHit(els.playerSprite);
  floatText(els.playerSprite, `-${dmg}`, "damage");
  render();
  await wait(700);

  if (me.hp <= 0) return playerFainted();

  busy = false;
  render();
}

async function defeatEnemy() {
  setLog(`${enemy.name} svimmade!`);
  els.enemySprite.classList.add("fainted");
  await wait(800);

  const me = getActive();
  const xpGain = 5 + enemy.level * 3;
  me.xp += xpGain;
  floatText(els.playerSprite, `+${xpGain} XP`, "xp");
  setLog(`${speciesOf(me).name} fick ${xpGain} XP!`);
  render();
  await wait(800);

  // Levla upp så många gånger som möjligt
  let leveledUp = false;
  while (me.xp >= xpForNextLevel(me.level)) {
    me.xp -= xpForNextLevel(me.level);
    me.level += 1;
    leveledUp = true;
  }

  if (leveledUp) {
    me.hp = maxHp(me);
    render();
    await wait(300);
    setLog(`Level upp! ${speciesOf(me).name} är nu nivå ${me.level}!`);
    floatText(els.playerSprite, "LEVEL UP!", "heal");
    await wait(1000);

    // Evolution
    while (speciesOf(me).evo && me.level >= speciesOf(me).evo.level) {
      await evolveActive();
    }
  }

  // Försök fånga
  const caught = tryCatch();

  // Bygg overlay-text
  let title = "Seger!";
  let text = `Du besegrade <b>${enemy.name}</b> och fick <b>${xpGain} XP</b>.`;
  if (leveledUp) text += `<br>${speciesOf(me).name} är nu <b>nivå ${me.level}</b>!`;
  let sprite = null;
  if (caught) {
    title = "Pokémon fångad!";
    text += `<br><br><b>${speciesOf(caught).name}</b> gick med i ditt lag!`;
    sprite = spriteUrl(speciesOf(caught).id, false);
  }

  showOverlay({
    title,
    text,
    sprite,
    button: "Nästa fight",
    showTeamButton: game.team.length > 1,
  });
}

async function evolveActive() {
  const me = getActive();
  const oldName = speciesOf(me).name;
  const evo = speciesOf(me).evo;
  setLog(`Vad?! ${oldName} utvecklas!`);
  els.playerSprite.classList.add("evolving");
  await wait(1000);
  me.speciesKey = evo.to;
  me.hp = maxHp(me);
  render();
  await wait(1000);
  els.playerSprite.classList.remove("evolving");
  setLog(`Grattis! ${oldName} utvecklades till ${speciesOf(me).name}!`);
  floatText(els.playerSprite, "EVOLUTION!", "heal");
  await wait(1500);
}

function tryCatch() {
  const family = SPECIES[enemy.key].family;
  if (ownsFamily(family)) return null;
  if (Math.random() > 0.65) return null;

  const newP = makePokemon(enemy.key, Math.max(1, enemy.level - 1));
  game.team.push(newP);
  return newP;
}

function playerFainted() {
  setLog(`${speciesOf(getActive()).name} svimmade...`);
  els.playerSprite.classList.add("fainted");
  setTimeout(() => {
    showOverlay({
      title: "Du förlorade!",
      text: "Men oroa dig inte — ditt lag vilar och du behåller alla nivåer och Pokémons.",
      button: "Försök igen",
      showTeamButton: game.team.length > 1,
    });
  }, 800);
}

function startNewBattle() {
  els.enemySprite.classList.remove("fainted");
  els.playerSprite.classList.remove("fainted");
  els.enemySprite.classList.add("appear");
  setTimeout(() => els.enemySprite.classList.remove("appear"), 500);

  healAll();
  enemy = randomEnemy();
  setLog(`En vild ${enemy.name} dök upp!`);
  busy = false;
  render();
}

// --- Knappar ---------------------------------------------------------------
els.overlayButton.addEventListener("click", () => {
  hideOverlay();
  startNewBattle();
});

els.overlayTeamButton.addEventListener("click", () => {
  hideOverlay();
  teamOpenedFromOverlay = true;
  showTeam();
});

els.teamBtn.addEventListener("click", () => {
  if (busy) return;
  teamOpenedFromOverlay = false;
  showTeam();
});

els.teamClose.addEventListener("click", () => {
  const wasFromOverlay = teamOpenedFromOverlay;
  teamOpenedFromOverlay = false;
  hideTeam();
  if (wasFromOverlay) startNewBattle();
});

// Förhindra zoom på dubbelklick
document.addEventListener("dblclick", (e) => e.preventDefault());

// --- Start -----------------------------------------------------------------
healAll();
startNewBattle();
