const btnTab = document.querySelectorAll('.btnTab');
const containerDescribtion = document.querySelectorAll('.containerDescribtion');

btnTab.forEach((item, i) => {
    item.addEventListener('click', () => {

        btnTab.forEach(item => item.classList.remove('active'));
        item.classList.add('active');

        containerDescribtion.forEach(item => item.classList.remove('active'));
        containerDescribtion[i].classList.add('active');
    })
})