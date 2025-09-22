const updateWishlist = () => {
  const cartProduct = document.querySelectorAll(".cartProduct");
  cartProduct.forEach((cartProduct) => {
    const id = cartProduct.dataset.id;

    fetch("http://localhost:3000/wishlist")
      .then((response) => response.json())
      .then((data) => {
        data.forEach(itemIndex => {
            if(itemIndex.id == id){
                cartProduct.querySelectorAll('.addWishlist').forEach(item => item.classList.replace('bi-heart', 'bi-heart-fill'));
            }
        })
      });
  });
};
export default updateWishlist;
