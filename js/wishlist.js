import { updateCount, updateWishlistCount } from "./updateCount.js";

window.addEventListener("load", () => {
  updateDataWishlist();
  updateCount();
  updateWishlistCount();
  updateNoItem();
});

const updateDataWishlist = () => {
  fetch("http://localhost:3000/wishlist")
    .then((response) => response.json())
    .then((data) => {
      data.forEach((data) => {
        const cartProduct = document.createElement("a");
        cartProduct.classList.add("nav-link", "cartProduct");
        cartProduct.dataset.id = data.id;
        cartProduct.dataset.discount = data.discount;
        cartProduct.dataset.price = data.price;
        cartProduct.dataset.hashoverimg = data.hasHoverImg;

        cartProduct.innerHTML = `
            <div class="removeWishlist"><i class="bi bi-trash-fill"></i></div>
            <div class="imgProducts">
              
              
            </div>
            <div class="cartProductsContent">
              <h4 class="cartTitle">${data.title}</h4>
              <div class="containerRating">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star"></i>
              </div>
              <div class="containerPrice">
              </div>
            </div>
            `;

        document
          .querySelector(".section-product-cart .container")
          .appendChild(cartProduct);
        if (cartProduct.dataset.discount == "null") {
          cartProduct.querySelector(
            ".containerPrice"
          ).innerHTML = `<h4 class="cartPrice">$${data.price.toFixed(2)}</h4>`;
        } else {
          const result =
            data.price - (data.price * cartProduct.dataset.discount) / 100 + 2;
          cartProduct.querySelector(
            ".containerPrice"
          ).innerHTML = `<del class="cartPriceNoDis">$${data.price.toFixed(
            2
          )}</del>
                <h4 class="cartPrice">$${result.toFixed(2)}</h4>`;

          const containerDiscount = document.createElement("div");
          containerDiscount.classList.add("containerDiscount");
          containerDiscount.innerHTML = `<div class="discountTitle">
                <button
                  class="discount btn btn-primary rounded-circle"
                >%${cartProduct.dataset.discount}</button>
              </div>`;

          cartProduct.appendChild(containerDiscount);
        }
        const id = parseInt(cartProduct.dataset.id);

        if (cartProduct.dataset.hashoverimg == "true") {
          cartProduct
            .querySelector(".imgProducts")
            .classList.add("containerImgHover");
          cartProduct.querySelector(".imgProducts").innerHTML = `
                <img
                src="${data.img}"
                alt=""
              />
              <img
                src="${data.imgHover}"
                alt=""
              />
              <div class="containerAddcart">
                <button class="addToCart">
                  <i class="bi bi-cart3"></i> Add to cart
                </button>
              </div>
                `;
        } else {
          cartProduct.querySelector(".imgProducts").innerHTML = `
                 <img
                src="${data.img}"
                alt=""
              />
              <div class="containerAddcart">
                <button class="addToCart">
                  <i class="bi bi-cart3"></i> Add to cart
                </button>
              </div>
                `;
        }

        cartProduct
          .querySelector(".removeWishlist")
          .addEventListener("click", async (e) => {
            e.preventDefault();
            Swal.fire({
              title: "Are you sure?",
              text: "You won't be able to revert this!",
              icon: "warning",
              showCancelButton: true,
              confirmButtonColor: "#3085d6",
              cancelButtonColor: "#d33",
              confirmButtonText: "Yes, delete it!",
            }).then(async (result) => {
              if (result.isConfirmed) {
                try {
                  const response = await fetch(
                    `http://localhost:3000/wishlist/${id}`,
                    {
                      method: "delete",
                      headers: {
                        "Content-type": "application/json",
                      },
                    }
                  );
                  await response.json();
                  if (response.ok) {
                    Swal.fire({
                      title: "Deleted!",
                      text: "Your wishlist has been deleted.",
                      icon: "success",
                    }).then(() => {
                      updateWishlistCount();
                      cartProduct.remove();
                      updateNoItem();
                    })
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
              }
            });
          });

        cartProduct
          .querySelector(".addToCart")
          .addEventListener("click", async () => {
            const id = cartProduct.dataset.id;
            const img = cartProduct.querySelector("img").src;
            const title = cartProduct.querySelector(".cartTitle").textContent;
            const price = cartProduct
              .querySelector(".cartPrice")
              .textContent.replace("$", "");
            const quantity = 1;

            try {
              const response = await fetch(
                "http://localhost:3000/wishlistAddCart",
                {
                  method: "POST",
                  headers: { "Content-type": "application/json" },
                  body: JSON.stringify({ id, img, title, price, quantity }),
                }
              );
              const message = await response.json();
              if (response.ok) {
                updateCount();
                Swal.fire({
                  toast: true,
                  position: "top-end",
                  icon: "success",
                  title: `${message} Successfully!`,
                  showConfirmButton: false,
                  timer: 1500,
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
          });
      });
    });
};

const updateNoItem = () => {
  fetch("http://localhost:3000/wishlist")
    .then((response) => response.json())
    .then((data) => {
      document
        .querySelector(".containerNoItem")
        .classList.toggle("active", data.length == 0);

      document
        .querySelector(".section-product-cart.productWishlist")
        .classList.toggle("hidden", data.length === 0);
    });
};
