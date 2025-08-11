// register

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
});

// Game
const bodyElement = document.querySelector('body');
const APP = document.createElement('div');
const wrapper = document.createElement('div');
const header = document.createElement('div');

wrapper.classList.add('wrapper');
APP.classList.add('app');
header.classList.add('header');

bodyElement.appendChild(wrapper);
wrapper.appendChild(APP);
wrapper.appendChild(header);
wrapper.appendChild(register);
