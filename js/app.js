//global
const bodyElement = document.querySelector('body');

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

    localStorage.setItem('playerName', name);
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
      onClick: () => console.log('go home'),
    },
    {
      img: '../assets/icons/character.svg',
      onClick: () => console.log('go character'),
    },
    {
      img: '../assets/icons/settings.svg',
      onClick: () => console.log('go settings'),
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

  addToWrapper(mainBTN);
}
// Game
function init() {
  const bodyElement = document.querySelector('body');
  const wrapper = createWrapper();
  bodyElement.appendChild(wrapper);
  const register = createRegister();
  wrapper.appendChild(register);
  // const header = createHeader();
}

init();
