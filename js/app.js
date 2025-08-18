//global
const bodyElement = document.querySelector('body');

let player = {
  name: '',
  avatar: '../assets/avatars/default.png',
  wins: 0,
  losses: 0,
  hp: null,
  hpEnemy: null,
  logs: '',
};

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

function startFight() {
  removeFromWrapper();
  loadStatus();
  const fightWrapper = document.createElement('div');
  fightWrapper.classList.add('fightWrapper');

  function createFighter(name, avatar, currentHP, fullHP) {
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

    const hpBar = document.createElement('progress');
    hpBar.classList.add('hp-bar');
    hpBar.value = currentHP;
    hpBar.max = fullHP;

    fighterWrapper.append(fighterName, fighterAvatarWrapper, hpBar);

    return fighterWrapper;
  }

  const main = createFighter(player.name, player.avatar, player.hp, player.hp);
  fightWrapper.append(main);
  addToWrapper(fightWrapper);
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
