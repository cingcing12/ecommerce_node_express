const updateCount = () => {
  fetch('http://localhost:3000/data')
  .then(response => response.json())
  .then(data => {
    let total = data.reduce((ac, cr) => {
      return ac + cr.quantity; 
    }, 0)

    document.querySelectorAll('.count').forEach(item => item.textContent = total);
  })
}


const updateWishlistCount = () => {
  fetch('http://localhost:3000/wishlist')
  .then(response => response.json())
  .then(data => document.querySelectorAll('.countWishlist').forEach(item => item.textContent = data.length));
}

export {updateCount, updateWishlistCount};

