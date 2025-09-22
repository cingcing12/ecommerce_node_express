import { updateCount, updateWishlistCount } from "./updateCount.js";

window.addEventListener("load", () => {
  updateCount();
  updateWishlistCount();
  updateCart();
  updateContainerNoItem();
});

const updateCart = () => {
  fetch("http://localhost:3000/data")
    .then((response) => response.json())
    .then((data) => {
      data.forEach((data) => {
        const cart = document.createElement("tr");
        cart.dataset.id = data.id;
        cart.dataset.price = data.price;
        cart.classList.add('cart');

        cart.innerHTML = `
        <td><i class="bi bi-trash-fill remove"></i></td>
                  <td>
                    <img
                      src="${data.img}"
                      alt=""
                    />
                  </td>
                  <td><h6 class="titleCart">${data.title}</h6></td>
                  <td><h6 class="priceCart">$${data.price.toFixed(2)}</h6>
                  </td>
                  <td><div class="containerQuantity d-flex align-items-center justify-content-center gap-2">
                      <button class="decrease">-</button>
                      <form><input type="number" class="form-control text-center quantity" style="width: 50px;" readonly value="${
                        data.quantity
                      }"></form>
                      <button class="increase">+</button>
                    </div></td>
                  <td><h6 class="subTotal">...</h6></td>
        `;
        document.querySelector(".tbody").appendChild(cart);
        updateSubTotal();
        updateTotal();

        const id = cart.dataset.id;

        // delete from cart start 
        cart.querySelector(".remove").addEventListener("click", () => {
            Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!",
            }).then((result) => {
                if (result.isConfirmed) {
                    fetch(`http://localhost:3000/cart/${id}`, {
                        method: "delete",
                        headers: { "Content-type": "application/json" },
                    })
                    .then((response) => {
                        if (response.ok) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your product has been deleted.",
                                icon: "success",
                            }).then(() => {
                                updateCount();
                                cart.remove();
                                updateContainerNoItem();
                                updateTotal();
                            });
                        } else {
                            Swal.fire({
                                icon: "error",
                                title: "Oops...",
                                text: "Something went wrong!",
                            });
                        }
                    })
                    .catch((err) => {
                        Swal.fire({
                            icon: "error",
                            title: "Oops...",
                            text: err.message,
                        });
                    });
                }
            });
        });
        // delete from cart end

        // update quantity start
        cart.querySelector('.containerQuantity').addEventListener('click', e => {
            const target = e.target;
            const quantity = cart.querySelector('.quantity');
            let countQuantity = parseInt(quantity.value);

            if(target.classList.contains('decrease') && countQuantity > 1) countQuantity--;
            if(target.classList.contains('increase')) countQuantity++;
            quantity.value = countQuantity;
            updateSubTotal();
            updateQuantity(id, countQuantity);
            updateTotal();
        })
        // update quantity end
        
        
        
        
    });
});
};


const updateSubTotal = () => {
    const cart = document.querySelectorAll('.cart');
    cart.forEach(item => {
        let price = parseFloat(item.querySelector('.priceCart').textContent.replace('$', ''));
        let quantity = parseInt(item.querySelector('.quantity').value);
        let total = price * quantity;
        item.querySelector('.subTotal').textContent = `$${total.toFixed(2)}`;
    })

}

const updateQuantity = async (id, quantity) => {
    try{
                const response = await fetch(`http://localhost:3000/cart/${id}`, {
                    method: "PUT",
                    headers: {"Content-type": "application/json"},
                    body: JSON.stringify({quantity})
                })

                if(response.ok){
                    updateSubTotal();
                    updateCount();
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
}

const updateContainerNoItem = () => {
    const containerNoItem = document.querySelector('.containerNoItem');
    const tableresponsive = document.querySelector('.table-responsive');
    const cartTotal = document.querySelector('.cartTotal');
    const cotnainerLinkShopping = document.querySelector('.cotnainerLinkShopping');
    fetch("http://localhost:3000/data")
    .then(response => response.json())
    .then(data => {
        containerNoItem.classList.toggle('active', data.length === 0);
        tableresponsive.classList.toggle('hidden', data.length === 0);
        cartTotal.classList.toggle('hidden', data.length === 0);
        cotnainerLinkShopping.classList.toggle('hidden', data.length === 0);

    })
    .catch(err => console.error(err.message));
}


const updateTotal = () => {
    let total = 0;
    const cart = document.querySelectorAll('.cart');
    cart.forEach(item => {
        let subTotal = parseFloat(item.querySelector('.subTotal').textContent.replace('$', ''));
        total += subTotal;
    })
    document.querySelector('.subtotalCart').textContent = `$${total.toFixed(2)}`;
    document.querySelector('.totalCart').textContent = `$${total.toFixed(2)}`;
}