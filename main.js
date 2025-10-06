let num = 12; // number
let str = 'sc'; // string
let und = undefined; //underfind
let nu = null; // null
let bo = true; // boolean true или false
num = 30;

// массив
let mas = [10, 'string', undefined, [1, 2, 3]]

// объект
let obj = {
    name: 'Kubat',
    age: 20,
    work: {
        name: 'Google'
    }
}

let a = 20;
let b = 30
let c = a - b;

a = 30
b = 50
c = a + b
// const - постоянная, не меняется  
const foo = (a, b, oper) => {
    if(oper === '+'){
        return a + b;
    }else if(oper === '-'){
        return a - b;
    }else if(oper === '*'){
        return a * b;
    }else if(oper === '/'){
        return a / b;
    }else{
        return 'Не правильный оператор!'
    }
}

console.log(foo(10, 20, '+'));
console.log(foo(10, 50, '-'));


var man = 10;
// способы взаимодействия с тегами
let title1 = document.getElementsByTagName('h1');
let title2 = document.getElementById('title');
let title3 = document.getElementsByClassName('title');

let query1 = document.querySelector('h1');
let query2 = document.querySelector('#title'); // по id
let query3 = document.querySelector('.title'); // по class
let queryAll = document.querySelectorAll('h1');

console.log(title1[2]);
console.log(title2);
console.log(title3[0]);

title1[0].textContent = 'New Text'; // меняет сам контент
title2.innerHTML = 'H<sub>2</sub>O'; // меняет сам контент с добавления html тегов
title2.style.color = 'red';

title1[0].className = 'text';

title1[0].outerHTML = `<p>${title1[0].textContent}</p>`;

console.log(title2.getAttribute('id')); // достает атрибут
title2.setAttribute('id', 'text1'); // добавляет или меняет атрибут
title2.removeAttribute('class'); // удаляет

// создание тегов
let box = document.getElementById('box');
let p = document.createElement('p');
p.textContent = 'Created text with js';
p.setAttribute('class', 'text');

box.appendChild(p);

p.remove(); // удаление тегов


// Создайте тег img, присойте ей атрибут src = 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTFH6wVQiyNAj5KJYkcKXvocB-aILcknKTv1PAGz7PtmW1PCqvUbBBu3lZ9o-YcSW_5IIOx9lINscrp8JiCh84HV1onsFz6lP-FfOu_pg', добавьте ее в box

const srcImg = 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTFH6wVQiyNAj5KJYkcKXvocB-aILcknKTv1PAGz7PtmW1PCqvUbBBu3lZ9o-YcSW_5IIOx9lINscrp8JiCh84HV1onsFz6lP-FfOu_pg'

let img = document.createElement('img');
img.setAttribute('src', srcImg);
box.appendChild(img);

const cards = [
    {
        id: 1,
        img: srcImg,
        title: 'Text title',
        price: 1200
    },
    {
        id: 2,
        img: srcImg,
        title: 'Text title',
        price: 2200
    },
    {
        id: 3,
        img: srcImg,
        title: 'Text title',
        price: 1300
    }
]

for(let i = 0; i < cards.length; i++){
    console.log(cards[i]);
    let p = document.createElement('p');
    p.textContent = cards[i].price;
    box.appendChild(p);
}
