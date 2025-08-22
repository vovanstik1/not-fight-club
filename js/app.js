//global
const bodyElement = document.querySelector('body');

let player = {
  name: '',
  avatar: '../assets/avatars/default.png',
  wins: 0,
  losses: 0,
  hp: 100,
  maxHp: 150,
  currentEnemy: null,
  logs: '',
};

const enemies = [
  {
    name: 'Hydra',
    avatar: '../assets/avatars/hydra.png',
    hp: 100,
    maxHp: 100,
    damageZone: 3,
    defenseZone: 0,
  },
  {
    name: 'Death Knight',
    avatar: '../assets/avatars/death-knight.png',
    hp: 120,
    maxHp: 120,
    damageZone: 2,
    defenseZone: 1,
  },
  {
    name: 'Knight',
    avatar: '../assets/avatars/knight.png',
    hp: 180,
    maxHp: 180,
    damageZone: 1,
    defenseZone: 2,
  },
];

function getRandomEnemy() {
  const index = Math.floor(Math.random() * enemies.length);
  return { ...enemies[index] };
}

function saveStatus() {
  localStorage.setItem('player', JSON.stringify(player));
}

function loadStatus() {
  const saved = localStorage.getItem('player');
  if (saved) {
    player = JSON.parse(saved);
  }
}

function setPlayerName(name) {
  player.name = name;
  saveStatus();
}

// register
function createRegister() {
  const register = document.createElement('div');
  register.classList.add('register');

  const title = document.createElement('h1');
  title.textContent = 'Create Your Character';
  register.appendChild(title);

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'What is your name ?';
  input.id = 'character-name';
  register.appendChild(input);

  const createCharacterBTN = document.createElement('button');
  createCharacterBTN.textContent = 'Create Character';
  createCharacterBTN.id = 'start-game';
  register.appendChild(createCharacterBTN);

  createCharacterBTN.addEventListener('click', () => {
    const name = input.value;

    if (!name) {
      return;
    }

    setPlayerName(name);
    createHeader();
    removeFromWrapper();
    createMain();
  });

  return register;
}
// Wrapper
function createWrapper() {
  const wrapper = document.createElement('div');
  wrapper.classList.add('wrapper');
  return wrapper;
}

function removeFromWrapper() {
  const wrapper = document.querySelector('.wrapper');
  while (wrapper.firstChild) {
    wrapper.removeChild(wrapper.firstChild);
  }
}

function addToWrapper(element) {
  const wrapper = document.querySelector('.wrapper');
  wrapper.appendChild(element);
}

// Header
function createHeader() {
  const header = document.createElement('div');
  header.classList.add('header');
  bodyElement.appendChild(header);

  const iconsWrapper = document.createElement('div');
  iconsWrapper.classList.add('icons-wrapper');

  const buttons = [
    {
      img: '../assets/icons/home.svg',
      onClick: () => createMain(),
    },
    {
      img: '../assets/icons/character.svg',
      onClick: () => createCharacter(),
    },
    {
      img: '../assets/icons/settings.svg',
      onClick: () => createSettings(),
    },
  ];

  buttons.forEach((e) => {
    const btn = document.createElement('button');

    const img = document.createElement('img');
    img.src = e.img;

    btn.appendChild(img);
    btn.addEventListener('click', e.onClick);

    iconsWrapper.appendChild(btn);
  });

  header.appendChild(iconsWrapper);
  return header;
}
// Main

function createMain() {
  removeFromWrapper();
  const mainBTN = document.createElement('button');
  mainBTN.textContent = 'Start Fight';
  mainBTN.addEventListener('click', () => startFight());
  addToWrapper(mainBTN);
}

// character

function createCharacter() {
  removeFromWrapper();

  const characterWrapper = document.createElement('div');
  characterWrapper.classList.add('character-wrapper');
  const characterImgWrapper = document.createElement('div');
  characterImgWrapper.classList.add('img-wrapper');
  const characterImg = document.createElement('img');

  characterImg.src = player.avatar;
  characterImgWrapper.appendChild(characterImg);

  characterImgWrapper.addEventListener('click', () => createModal());

  const characterStatsWrapper = document.createElement('div');
  characterStatsWrapper.classList.add('stats-wrapper');

  const characterStatsName = document.createElement('div');
  characterStatsName.textContent = `${player.name}`;
  const characterStatsWins = document.createElement('span');
  characterStatsWins.classList.add('green');

  characterStatsWins.textContent = `Wins: ${player.wins}`;
  const characterStatsLose = document.createElement('span');
  characterStatsLose.classList.add('red');
  characterStatsLose.textContent = `Losses: ${player.losses}`;

  characterStatsWrapper.append(
    characterStatsName,
    characterStatsWins,
    characterStatsLose
  );

  characterWrapper.append(characterImgWrapper, characterStatsWrapper);

  addToWrapper(characterWrapper);
}
// modal
const cards = [
  '../assets/avatars/default.png',
  '../assets/avatars/default-2.png',
];

function createModal() {
  const modalWrapper = document.createElement('div');
  modalWrapper.classList.add('modal-wrapper');
  const closeModalBtn = document.createElement('button');
  closeModalBtn.classList.add('close-btn');
  closeModalBtn.textContent = 'X';
  closeModalBtn.addEventListener('click', () => {
    modalWrapper.remove();
  });
  const cardWrapper = document.createElement('div');
  cardWrapper.classList.add('card-wrapper');
  cards.forEach((e) => {
    const card = document.createElement('div');
    card.classList.add('card');
    const img = document.createElement('img');
    img.src = e;

    card.appendChild(img);
    card.addEventListener('click', () => {
      player.avatar = e;
      saveStatus();
      modalWrapper.remove();
      createCharacter();
    });

    cardWrapper.appendChild(card);
  });

  modalWrapper.append(closeModalBtn, cardWrapper);
  addToWrapper(modalWrapper);
}
// settings

function createSettings() {
  removeFromWrapper();

  const settingsWrapper = document.createElement('div');
  settingsWrapper.classList.add('settingsWrapper');
  const characterName = document.createElement('span');
  characterName.textContent = `Player Name: ${player.name}`;

  const editNameBTN = document.createElement('button');
  editNameBTN.textContent = 'Edit Name';
  editNameBTN.addEventListener('click', () => {
    editNameBTN.remove();

    characterName.textContent = `Player Name: `;
    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.placeholder = 'Enter new name';
    nameInput.value = player.name;

    const saveNameBTN = document.createElement('button');
    saveNameBTN.textContent = 'Save Name';
    saveNameBTN.addEventListener('click', () => {
      const newName = nameInput.value;
      if (!newName) {
        return;
      }

      setPlayerName(newName);
      createSettings();
    });

    settingsWrapper.append(nameInput, saveNameBTN);
  });

  settingsWrapper.append(characterName, editNameBTN);
  addToWrapper(settingsWrapper);
}
// fight
const zones = [
  {
    name: 'Head',
    src: '../assets/controls/head.png',
  },
  {
    name: 'Arms',
    src: '../assets/controls/arms.png',
  },
  {
    name: 'Body',
    src: '../assets/controls/body.png',
  },
  {
    name: 'Shoulders',
    src: '../assets/controls/shoulders.png',
  },
  {
    name: 'Legs',
    src: '../assets/controls/legs.png',
  },
];
function startFight() {
  removeFromWrapper();
  loadStatus();

  if (!player.currentEnemy) {
    player.currentEnemy = getRandomEnemy();
    player.currentEnemy.currentHP = player.currentEnemy.hp;
    player.logs = [];
    saveStatus();
  }

  const fightWrapper = document.createElement('div');
  fightWrapper.classList.add('fightWrapper');

  function createFighter(name, avatar, currentHP, fullHP, type) {
    const fighterWrapper = document.createElement('div');
    fighterWrapper.classList.add('fighter-wrapper');

    const fighterName = document.createElement('span');
    fighterName.classList.add('fighter-name');
    fighterName.textContent = name;
    const fighterAvatarWrapper = document.createElement('div');
    fighterAvatarWrapper.classList.add('avatar-wrapper');
    const fighterAvatar = document.createElement('img');
    fighterAvatar.classList.add('fighter-avatar');
    fighterAvatar.src = avatar;
    fighterAvatarWrapper.appendChild(fighterAvatar);

    const hpWrapper = document.createElement('div');
    hpWrapper.classList.add('hp-wrapper');

    const hpBar = document.createElement('progress');
    hpBar.classList.add('hp-bar');
    hpBar.classList.add(type === 'player' ? 'player-hp' : 'enemy-hp');
    hpBar.value = currentHP;
    hpBar.max = fullHP;

    const hpText = document.createElement('span');
    hpText.classList.add('hp-text');
    hpText.classList.add(
      type === 'player' ? 'player-hp-text' : 'enemy-hp-text'
    );
    hpText.textContent = `${currentHP} / ${fullHP}`;

    hpWrapper.append(hpBar, hpText);

    fighterWrapper.append(fighterName, fighterAvatarWrapper, hpWrapper);

    return fighterWrapper;
  }

  let selectedAttack = null;
  let selectedDefense = [];

  function getRandomZones(count) {
    const shuffled = [...zones].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count).map((z) => z.name);
  }

  function fightTurn(selectedAttack, selectedDefense, logsWrapper, updateUI) {
    const enemy = player.currentEnemy;

    const enemyAttacks = getRandomZones(enemy.damageZone);
    const enemyDefenses = getRandomZones(enemy.defenseZone);

    if (enemyDefenses.includes(selectedAttack)) {
      player.logs.push(
        `${player.name} attacked ${enemy.name} to ${selectedAttack}, but it was blocked!`
      );
    } else {
      enemy.currentHP -= 10;
      player.logs.push(
        `${player.name} attacked ${enemy.name} to ${selectedAttack} and dealt 10 damage.`
      );
    }

    enemyAttacks.forEach((zone) => {
      if (selectedDefense.includes(zone)) {
        player.logs.push(
          `${enemy.name} attacked ${player.name} to ${zone}, but ${player.name} blocked it!`
        );
      } else {
        player.hp -= 10;
        player.logs.push(
          `${enemy.name} attacked ${player.name} to ${zone} and dealt 10 damage.`
        );
      }
    });

    saveStatus();

    updateUI();

    if (enemy.currentHP <= 0) {
      player.wins++;
      player.logs.push(`${player.name} defeated ${enemy.name}!`);

      player.hp = player.maxHp;
      player.currentEnemy = null;

      saveStatus();
      updateUI(true);
    } else if (player.hp <= 0) {
      player.losses++;
      player.logs.push(`${enemy.name} defeated ${player.name}...`);

      player.hp = player.maxHp;
      player.currentEnemy = null;

      saveStatus();
      updateUI(true);
    }
  }

  function updateHP(type, current, max) {
    const barSelector = type === 'player' ? '.player-hp' : '.enemy-hp';
    const textSelector =
      type === 'player' ? '.player-hp-text' : '.enemy-hp-text';

    const hpBar = document.querySelector(barSelector);
    const hpText = document.querySelector(textSelector);

    if (hpBar) {
      hpBar.value = current;
      hpBar.max = max;
    }

    if (hpText) {
      hpText.textContent = `${current} / ${max}`;
    }
  }

  function updateUI(end = false) {
    updateHP('player', player.hp, player.maxHp);
    updateHP(
      'enemy',
      player.currentEnemy?.currentHP || 0,
      player.currentEnemy?.maxHp || 1
    );

    logs.innerHTML = '';
    player.logs.forEach((log) => {
      const p = document.createElement('p');
      p.textContent = log;
      logs.appendChild(p);
    });

    if (end) {
      const controlsAfterFight = document.createElement('div');
      controlsAfterFight.classList.add('after-fight-controls');

      const backBtn = document.createElement('button');
      backBtn.textContent = 'Back to Main';
      backBtn.addEventListener('click', () => {
        createMain();
      });

      const newFightBtn = document.createElement('button');
      newFightBtn.textContent = 'Start New Fight';
      newFightBtn.addEventListener('click', () => {
        player.currentEnemy = null;
        saveStatus();
        startFight();
      });

      controlsAfterFight.append(backBtn, newFightBtn);
      addToWrapper(controlsAfterFight);
    }
  }

  function createControls() {
    const controlsWrapper = document.createElement('div');
    controlsWrapper.classList.add('controls-wrapper');

    const text = document.createElement('span');
    text.textContent = 'Please pick 1 Attack zone and 2 Defense zones';

    const zoneWrapper = document.createElement('div');
    zoneWrapper.classList.add('zoneWrapper');

    const attackZoneWrapper = document.createElement('div');
    attackZoneWrapper.classList.add('attackZoneWrapper');
    attackZoneWrapper.textContent = '\u2694';

    const defenseZoneWrapper = document.createElement('div');
    defenseZoneWrapper.classList.add('defenseZoneWrapper');
    defenseZoneWrapper.textContent = '\u{1F6E1}';

    createZones(attackZoneWrapper, 'attack');
    createZones(defenseZoneWrapper, 'defense');

    zoneWrapper.append(attackZoneWrapper, defenseZoneWrapper);

    const startFightBTN = document.createElement('button');
    startFightBTN.classList.add('startFightBTN');
    startFightBTN.textContent = 'Fight';
    startFightBTN.disabled = true;

    startFightBTN.addEventListener('click', () => {
      fightTurn(selectedAttack, selectedDefense, logs, updateUI);
    });

    controlsWrapper.append(text, zoneWrapper, startFightBTN);

    function createZones(parent, type) {
      zones.forEach((e) => {
        const btn = document.createElement('button');
        btn.classList.add('controls-btn');

        const img = document.createElement('img');
        img.src = e.src;
        img.classList.add('controls-img');
        btn.appendChild(img);

        btn.addEventListener('click', () => {
          if (type === 'attack') {
            selectedAttack = e.name;
            [...parent.querySelectorAll('.controls-btn')].forEach((b) =>
              b.classList.remove('active')
            );
            btn.classList.add('active');
          } else if (type === 'defense') {
            if (btn.classList.contains('active')) {
              btn.classList.remove('active');
              selectedDefense = selectedDefense.filter((d) => d !== e.name);
            } else if (selectedDefense.length < 2) {
              btn.classList.add('active');
              selectedDefense.push(e.name);
            }
          }

          if (selectedAttack && selectedDefense.length === 2) {
            startFightBTN.disabled = false;
          } else {
            startFightBTN.disabled = true;
          }
        });

        parent.appendChild(btn);
      });
    }

    return controlsWrapper;
  }

  function createLogs() {
    const logsWrapper = document.createElement('div');
    logsWrapper.classList.add('logsWrapper');

    return logsWrapper;
  }
  const logs = createLogs();
  const controlsWrapper = createControls();
  const main = createFighter(
    player.name,
    player.avatar,
    player.hp,
    player.maxHp,
    'player'
  );

  const enemy = createFighter(
    player.currentEnemy.name,
    player.currentEnemy.avatar,
    player.currentEnemy.hp,
    player.currentEnemy.maxHp,
    'enemy'
  );

  fightWrapper.append(main, controlsWrapper, enemy);
  addToWrapper(fightWrapper);
  addToWrapper(logs);
}

// Game
function init() {
  loadStatus();

  const wrapper = createWrapper();
  bodyElement.appendChild(wrapper);

  if (player.name) {
    createHeader();
    createMain();
  } else {
    const register = createRegister();
    wrapper.appendChild(register);
  }
}

init();
