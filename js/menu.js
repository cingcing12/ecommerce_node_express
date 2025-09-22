const navMedia = document.querySelector('.navMedia');
const overlayMenu = document.querySelector('.overlayMenu');
const iconMenu = document.querySelector('.iconMenu');
const iconConcel = document.querySelector('.iconConcel');
const body = document.querySelector('body');

const activemenu = () => {
    navMedia.classList.add('active');
    overlayMenu.classList.add('active');
    iconConcel.classList.add('active');
    body.classList.add('active');
}

const removeActive = () => {
    navMedia.classList.remove('active');
    overlayMenu.classList.remove('active');
    iconConcel.classList.remove('active');
    body.classList.remove('active');
}

iconConcel.addEventListener('click', removeActive);
iconMenu.addEventListener('click', activemenu);
overlayMenu.addEventListener('click', removeActive)