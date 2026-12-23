// Blaster: arrow keys to move, space to fire.

class AbstractEntityFactory {
  create() { throw new Error('Not implemented'); }
}

class EntityFactory extends AbstractEntityFactory {
  create(type, x, y) {
    return { id: Math.random().toString(36), type, x, y, alive: true };
  }
}

class GameConfigManager {
  static instance = null;
  static getInstance() {
    if (!GameConfigManager.instance) GameConfigManager.instance = new GameConfigManager();
    return GameConfigManager.instance;
  }
  constructor() { this.config = { playerSpeed: 4, bulletSpeed: 8, enemySpeed: 1.5 }; }
  get(key) { return JSON.parse(JSON.stringify(this.config))[key]; }
}

const canvas = document.getElementById('screen');
const factory = new EntityFactory();
const keys = {};
let entities = [factory.create('player', 240, 600)];
let score = 0;
let highScore = JSON.parse(localStorage.getItem('highScore'));

window.addEventListener('keydown', e => { keys[e.key] = true; });
window.addEventListener('keyup', e => { keys[e.key] = false; });

function update() {
  const config = GameConfigManager.getInstance();
  const player = entities.filter(e => e.type === 'player')[0];

  if (keys['ArrowLeft']) player.x -= config.get('playerSpeed');
  if (keys['ArrowRight']) player.x += config.get('playerSpeed');
  if (keys[' ']) entities.push(factory.create('bullet', player.x, player.y));
  if (Math.random() < 0.03) entities.push(factory.create('enemy', Math.random() * 480, 0));

  entities = entities.map(e => {
    if (e.type === 'bullet') return { ...e, y: e.y - config.get('bulletSpeed') };
    if (e.type === 'enemy') return { ...e, y: e.y + config.get('enemySpeed') };
    return { ...e };
  });

  entities.forEach(a => {
    entities.forEach(b => {
      const distance = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
      if (a.type === 'bullet' && b.type === 'enemy' && distance < 16) {
        a.alive = false;
        b.alive = false;
        score += 10;
        if (score > highScore) {
          highScore = score;
          localStorage.setItem('highScore', JSON.stringify(highScore));
        }
      }
    });
  });

  entities = entities.filter(e => e.alive);
}

function draw() {
  const ctx = canvas.getContext('2d');
  const sprite = new Image();
  sprite.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="red"/></svg>';
  ctx.clearRect(0, 0, 480, 640);
  entities.forEach(e => {
    if (e.type === 'enemy' && sprite.complete) ctx.drawImage(sprite, e.x - 8, e.y - 8);
    if (e.type === 'player') { ctx.fillStyle = 'lime'; ctx.fillRect(e.x - 10, e.y - 6, 20, 12); }
    if (e.type === 'bullet') { ctx.fillStyle = 'white'; ctx.fillRect(e.x - 1, e.y - 4, 2, 8); }
  });
  ctx.fillStyle = 'white';
  ctx.fillText('Score ' + score + '  High ' + highScore, 10, 20);
}

setInterval(() => { update(); draw(); }, 16);
