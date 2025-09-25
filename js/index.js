//Seleção de elementos

const generatePasswordButton = document.querySelector('#generate-password');
const generatedPasswordElement = document.querySelector('#generated-password');

const openCloeseGeneratorButton = document.querySelector('#open-generate-password');
const generatePasswordContainer = document.querySelector('#generate-options');
const lenghtInput = document.querySelector('#length');
const lettersInputs = document.querySelector('#letters');
const numbersInput = document.querySelector('#numbers');
const symbolsInput = document.querySelector('#symbols');
const copyPasswordButton = document.querySelector('#copy-password');


//Eventos
generatePasswordButton.addEventListener('click', () => {
    generatePassword(getLetterLowerCase, getLetterUpperCase, getNumber, getSymbol);
});

openCloeseGeneratorButton.addEventListener('click', () => {
 generatePasswordContainer.classList.toggle('hide');
});

copyPasswordButton.addEventListener('click', () => {
    const password = generatedPasswordElement.querySelector('h4').innerText;
    navigator.clipboard.writeText(password).then(() => {
        copyPasswordButton.innerText = 'Copiado!';
        setTimeout(() => {
            copyPasswordButton.innerText = 'Copiar';
        }, 1000);
    })
});

//Funções
const getLetterLowerCase = () => {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}
const getLetterUpperCase = () => {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}
const getNumber = () => {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}
const getSymbol = () => {
    return String.fromCharCode(Math.floor(Math.random() * 15) + 33);
}
const generatePassword = (getLetterLowerCase, getLetterUpperCase, getNumber, getSymbol) => {
    let password = '';
    const passwordLength = +lenghtInput.value;
    const generators = [ ];

    if(lettersInputs.checked) {
        generators.push(getLetterLowerCase);
        generators.push(getLetterUpperCase);
    }
    if(numbersInput.checked) {
        generators.push(getNumber);
    }
    if(symbolsInput.checked) {
        generators.push(getSymbol);
    }

if(generators.length === 0) { 
    return ;
}

    for (let i = 0; i < passwordLength; i = i + generators.length) {
        generators.forEach(() => {
            const randomValue = generators[Math.floor(Math.random() * generators.length)]();
            password += randomValue;
        })
    }


    password = password.slice(0, passwordLength);
    generatedPasswordElement.style.display = 'block';
    generatedPasswordElement.querySelector('h4').innerText = password;
}