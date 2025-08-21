let firstLi = document.getElementById('f-li');
let secendLi = document.getElementById('s-li');
let list = document.getElementById('list');
let listTwo = document.getElementById('list-two');
let downOne = document.getElementById('down-one');
let downTwo = document.getElementById('down-two');
let upOne = document.getElementById('up-one');
let upTwo = document.getElementById('up-two');
let menu = document.getElementById('menu');
let close = document.getElementById('close');
let ul = document.getElementById('ul');
let btn = document.querySelector('.btns');

list.style.display = 'none';
listTwo.style.display = 'none';
upOne.style.display = 'none';
upTwo.style.display = 'none';
close.style.display = 'none';


firstLi.addEventListener('click', () => {
    if ( list.style.display === 'none' ){
        list.style.display = 'block'
        downOne.style.display = 'none'
        upOne.style.display = 'inline-block'
    } else{
        list.style.display = 'none'
        downOne.style.display = 'inline-block'
        upOne.style.display = 'none'
    };
});

secendLi.addEventListener('click', () => {
    if ( listTwo.style.display === 'none' ){
        listTwo.style.display = 'block'
        downTwo.style.display = 'none'
        upTwo.style.display = 'inline-block'
    } else{
        listTwo.style.display = 'none'
        downTwo.style.display = 'inline-block'
        upTwo.style.display = 'none'
    }
});

menu.addEventListener('click', () => {
    menu.style.display = 'none'
    close.style.display = 'block'
    ul.style.display = 'block'
    btn.style.display = 'block'
});

close.addEventListener('click', () => {
    close.style.display = 'none'
    menu.style.display = 'block'
    ul.style.display = 'none'
    btn.style.display = 'none'
});



