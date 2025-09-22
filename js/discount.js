const updateDiscount = () => {
    const cartProduct = document.querySelectorAll('.cartProduct');
    cartProduct.forEach(item => {
        if(item.dataset.discount){
            const discount = parseInt(item.dataset.discount);
            const cartPriceNoDis = parseFloat(item.querySelector('.cartPriceNoDis').textContent.replace('$', ''));
            let result = cartPriceNoDis - (cartPriceNoDis * discount) / 100 + 2; 
            item.querySelector('.discount').textContent = `%${discount}`;
            item.querySelector('.cartPrice').textContent = `$${result.toFixed(2)}`;
            item.querySelector('.quickViewPrice').textContent = `$${result.toFixed(2)}`;
        }
    })
}
updateDiscount()