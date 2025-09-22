const headerContainer = document.querySelector('.headerContainer');
let lastScroll = 0;
window.addEventListener('scroll', () => {
    headerContainer.classList.add('active');
    let scrollTop = window.pageYOffset;
    headerContainer.classList.toggle('shadow-lg', scrollTop > 0);
    
    if(scrollTop > lastScroll){
        headerContainer.style = 'transform: translateY(-100%)';
    }else{
        headerContainer.style = 'transform: translateY(0%)';
    }
    lastScroll = scrollTop;
})