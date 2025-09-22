
const imgQuickViewGrid = document.querySelectorAll('.imgQuickViewGrid img');
let count = 0;
let imgLength = imgQuickViewGrid.length;
const btnSlider = document.querySelectorAll('.imgClickSlider');
const btnClickSlider = document.querySelectorAll('.btnClickSlider');

btnClickSlider.forEach(item => {
    item.addEventListener('click', () => {
        if(item.classList.contains('left') && count > 0){
            count--;
        }else if(item.classList.contains('right')){
            count++;
            if(count >= imgLength){
                count = 0;
            }
        }

        updateImgSlider();
    })
})

btnSlider.forEach((item, i) => {
    item.addEventListener('click', () => {
        count = i;
        updateImgSlider();
    })
})

const updateImgSlider = () => {
    btnSlider.forEach(item => item.classList.remove('active'));
    btnSlider[count].classList.add('active');
    document.querySelector('.imgQuickViewGrid').style.marginLeft = `-${count * 100}%`;
}