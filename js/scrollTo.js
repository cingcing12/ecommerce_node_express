const updateScrollTo = () => {
    const containerSrollTo = document.querySelector('.containerSrollTo');

    const scrollTop = window.pageYOffset;
    let targetScrollActive = 400;
    containerSrollTo.classList.toggle('active', scrollTop > targetScrollActive);
}

window.addEventListener('scroll', updateScrollTo);

document.querySelector('.containerSrollTo').addEventListener('click', () => {
    window.scrollTo(0, 0);
})