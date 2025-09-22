import { updateCount, updateWishlistCount } from "./updateCount.js";
const itemDetail = document.querySelector(".containerQuickView.itemDetail");
const id = itemDetail.dataset.id;
const img = itemDetail.querySelector("img").src;
const title = itemDetail.querySelector(".quickViewTitle").textContent;
const price = itemDetail.querySelector(".quickViewPrice").textContent.replace("$", "");
const hasHoverImg = itemDetail.dataset.hashoverimg;
const discount = itemDetail.dataset.discount;

itemDetail
  .querySelector(".quickViewQuantity")
  .addEventListener("click", (e) => {
    const target = e.target.id;
    const quantity = itemDetail.querySelector(".quantity");
    let count = quantity.textContent;

    if (target == "decrease" && count > 1) {
      count--;
    } else if (target == "increase") {
      count++;
    }
    quantity.textContent = count;
  });


  itemDetail
  .querySelector(".addWishlist")
  .addEventListener("click", async (e) => {
    
    fetch("http://localhost:3000/wishlist")
    .then(res => res.json())
    .then(data => {
      const find = data.find(item => item.id == id);
      if (find) {
        window.location.href = "../page/wishlist.html";
        return;
      }
    })
    if(itemDetail.dataset.hashoverimg){
      const imgHover = itemDetail.querySelectorAll("img")[1].src;
       try {
      const res = await fetch(`http://localhost:3000/wishlist`, {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({
          id,
          img,
          title,
          price,
          discount,
          hasHoverImg,
          imgHover,
        }),
      });

      await res.json();
      if (res.ok) {
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: "Add Wishlist successfully!",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          updateWishlistCount();
          updateWishlistActive();
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
    }else if(itemDetail.dataset.discount){
      const discount = itemDetail.dataset.discount;
      const price = itemDetail.dataset.price;
try{
        const res = await fetch("http://localhost:3000/wishlist", {
          method: "POST",
          headers: {"Content-type": "application/json"},
          body: JSON.stringify({id, img, title, price, discount})
        })
        await res.json();
      if (res.ok) {
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: "Add Wishlist successfully!",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          updateWishlistCount();
          updateWishlistActive();
        });
      } else {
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
        text: "Something went wrong!",
      });
      }
    }else{
      try{
        const res = await fetch("http://localhost:3000/wishlist", {
          method: "POST",
          headers: {"Content-type": "application/json"},
          body: JSON.stringify({id, img, title, price})
        })
        await res.json();
      if (res.ok) {
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: "Add Wishlist successfully!",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          updateWishlistCount();
          updateWishlistActive();
        });
      } else {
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
        text: "Something went wrong!",
      });
      }
    }
    
   
  });


itemDetail.querySelector('.addToCart').addEventListener('click', async () => {
  const quantity = itemDetail.querySelector('.quantity').textContent;
  try {
    const response = await fetch(`http://localhost:3000/quickView`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ id, img, title, price, quantity }),
    });
    await response.json();
    if (response.ok) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Add cart successfully!",
        showConfirmButton: false,
        timer: 1500,
      }).then(() => updateCount());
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
})
const updateWishlistActive = () => {
  fetch("http://localhost:3000/wishlist")
    .then((res) => res.json())
    .then((data) => {
      const dataActive = data.find((item) => item.id == id);
      if (dataActive) {
        itemDetail
          .querySelector(".bi-heart")
          .classList.replace("bi-heart", "bi-heart-fill");
      }
    });
};

window.addEventListener('load', () => {
  updateWishlistActive();
  updateCount();
  updateWishlistCount();
})
