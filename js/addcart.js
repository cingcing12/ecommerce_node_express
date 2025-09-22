import {updateCount, updateWishlistCount} from "./updateCount.js";
import updateWishlist from "./updateWishtlist.js";

const cartProduct = document.querySelectorAll(".cartProduct");
const overlayQuickView = document.querySelector(".overlayQuickView");

let countImg = 0;

cartProduct.forEach((item) => {
  const concelQuick = item.querySelector(".concelQuick");
  const quickView = item.querySelector(".bi-search");
  const containerQuickView = item.querySelector(".containerQuickView");
  const imgClickSlider = item.querySelectorAll(".imgClickSlider");
  const imgQuickViewGrid = item.querySelector(".imgQuickViewGrid");
  const btnClickSlider = item.querySelectorAll(".btnClickSlider");
  const quickViewQuantity = item.querySelector(".quickViewQuantity");
  const lengthImg = item.querySelectorAll(".imgQuickViewGrid img");
  const img = item.querySelector("img").src;
  const title = item.querySelector(".cartTitle").textContent;
  const price = item.querySelector(".cartPrice").textContent.replace("$", "");
  let id = item.dataset.id;

  containerQuickView.addEventListener('click', e => e.preventDefault());

  // increase or decrease quantity start
  quickViewQuantity.addEventListener("click", (e) => {
    const target = e.target;
    const quantity = item.querySelector(".quantity");
    let count = quantity.textContent;

    if (target.id === "decrease" && count > 1) count--;
    if (target.id === "increase") count++;

    quantity.textContent = count;
  });
  // increase or decrease quantity end

  //   slider img start
  btnClickSlider.forEach((item) => {
    item.addEventListener("click", () => {
      if (item.classList.contains("left")) {
        if (countImg > 0) {
          countImg--;
        }
      } else if (item.classList.contains("right")) {
        countImg++;
        if (countImg >= lengthImg.length) {
          countImg = 0;
        }
      } else return;
      updateImgSlider(imgQuickViewGrid, imgClickSlider);
    });
  });

  quickView.addEventListener("click", (e) => {
    e.preventDefault();
    containerQuickView.classList.add("active");
    overlayQuickView.classList.add("active");
    document.body.classList.add("quickActive");

    overlayQuickView.addEventListener("click", () => {
      containerQuickView.classList.remove("active");
      overlayQuickView.classList.remove("active");
      document.body.classList.remove("quickActive");
    });

    concelQuick.addEventListener("click", () => {
      containerQuickView.classList.remove("active");
      overlayQuickView.classList.remove("active");
      document.body.classList.remove("quickActive");
    });
  });

  imgClickSlider.forEach((item, i) => {
    item.addEventListener("click", () => {
      imgClickSlider.forEach((item) => item.classList.remove("active"));
      item.classList.add("active");
      imgQuickViewGrid.style.marginLeft = `-${i * 100}%`;
      countImg = i;
    });
  });
  //   slider img end

  // add to cart start
  item.querySelectorAll(".addToCart").forEach((button) => {
    button.addEventListener("click", async (e) => {
      e.preventDefault();
      const quantity = parseInt(item.querySelector(".quantity").textContent);
      if (button.classList.contains("quickViewAdd")) {
        try {
          const response = await fetch(`http://localhost:3000/quickView`, {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ id, img, title, price, quantity }),
          });
          await response.json();
          if (response.ok) {
            updateCount();
            Swal.fire({
              toast: true,
              position: "top-end",
              icon: "success",
              title: "Add cart successfully!",
              showConfirmButton: false,
              timer: 1500,
            });
          } else {
            console.log(`Can't not add cart`);
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Something went wrong!",
            });
          }
        } catch (err) {
          console.log(err.message);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
          });
        }
      } else {
        let quantity = 1;
        try {
          const response = await fetch(`http://localhost:3000/data`, {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({ id, img, title, price, quantity }),
          });
          await response.json();
          if (response.ok) {
            updateCount();
            Swal.fire({
              toast: true,
              position: "top-end",
              icon: "success",
              title: "Add cart successfully!",
              showConfirmButton: false,
              timer: 1500,
            });
          } else {
            console.log(`Can't not add cart`);
            Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Something went wrong!",
            });
          }
        } catch (err) {
          console.log(err.message);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
          });
        }
      }
    });
  });
  // add to cart end

const discount = item.dataset.discount;
const imgProducts = item.querySelectorAll('img')[1];
const imgHover = imgProducts.src;
const hasHoverImg = item.dataset.hashoverimg;
  // add wishlist start 
  item.querySelectorAll('.addWishlist').forEach(button => {
    button.addEventListener('click',async (e) => {
      e.preventDefault();
      const price = item.dataset.price;

      fetch('http://localhost:3000/wishlist')
      .then(response => response.json())
      .then(data => {
        data.forEach(item => {
          if(item.id == id){
            window.location.href = "/page/wishlist.html";
            return;
          }
        })
      })
      try{
        const response = await fetch(`http://localhost:3000/wishlist`, {
          method: "POST", 
          headers: {"Content-type": "application/json"},
          body: JSON.stringify({id, img, title, price, discount, hasHoverImg, imgHover})
        })

        await response.json();
        if(response.ok){
          item.querySelectorAll('.addWishlist').forEach(item => item.classList.replace('bi-heart', 'bi-heart-fill'));
          updateWishlistCount();
          Swal.fire({
              toast: true,
              position: "top-end",
              icon: "success",
              title: "Add Wishlist successfully!",
              showConfirmButton: false,
              timer: 1500,
            });
        }else{
           Swal.fire({
              icon: "error",
              title: "Oops...",
              text: "Something went wrong!",
            });
        }
      }catch(err){
        Swal.fire({
              icon: "error",
              title: "Oops...",
              text: err.message,
            });
      }
      
    })
  })
  // add wishlist end
});

const updateImgSlider = (imgQuickViewGrid, imgClickSlider) => {
  imgQuickViewGrid.style.marginLeft = `-${countImg * 100}%`;
  imgClickSlider.forEach((item) => item.classList.remove("active"));
  imgClickSlider[countImg].classList.add("active");
};


window.addEventListener('load', () => {
  updateCount();
  updateWishlist();
  updateWishlistCount();
})

