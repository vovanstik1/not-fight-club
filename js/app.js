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
    createCharacterBTN.removeEventListener();
    wrapper.removeChild(register);
    wrapper.appendChild(header);
  });
  return register;
}

function createWrapper() {
  const wrapper = document.createElement('div');
  wrapper.classList.add('wrapper');
  return wrapper;
}

// Game
function init() {
  const bodyElement = document.querySelector('body');
  const wrapper = createWrapper();
  bodyElement.appendChild(wrapper);
  const register = createRegister();
  wrapper.appendChild(register);
}

init();
