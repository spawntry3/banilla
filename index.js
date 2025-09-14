document.addEventListener('DOMContentLoaded', () => {
    function openModal(modal) {
        if (!modal) return;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }


    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const loginClose = loginModal?.querySelector('.close');

    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(loginModal);
        });
    }

    loginClose?.addEventListener('click', () => closeModal(loginModal));
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) closeModal(loginModal);
    });


    const payBtn = document.getElementById('payBtn');
    const payModal = document.getElementById('payModal');
    const payClose = payModal?.querySelector('.close');
    const form = document.getElementById('fakePaymentForm');
    const result = document.getElementById('paymentResult');

    if (payBtn) {
        payBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(payModal);
        });
    }

    payClose?.addEventListener('click', () => closeModal(payModal));
    window.addEventListener('click', (e) => {
        if (e.target === payModal) closeModal(payModal);
    });

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const inputs = Array.from(form.querySelectorAll('input'));
            const ok = inputs.every(i => i.value.trim().length > 0);

            if (!ok) {
                result.style.display = 'block';
                result.style.color = 'crimson';
                result.innerText = 'Пожалуйста, заполните все поля.';
                return;
            }

            result.style.display = 'block';
            result.style.color = 'green';
            result.innerText = '✅ Оплата прошла успешно (тестовая)';
            form.reset();

            setTimeout(() => {
                closeModal(payModal);
                result.style.display = 'none';
            }, 1000);
        });
    }


    const cart = [];
    const cartModal = document.getElementById("cartModal");
    const cartClose = cartModal.querySelector(".close");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");

 
    document.querySelectorAll(".card-actions .btn-primary").forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".card");
            const title = card.querySelector("h3").innerText;
            const priceText = card.querySelector(".price").innerText.replace(/[^0-9.]/g, "");
            const price = parseFloat(priceText);

            cart.push({ title, price });
            updateCart();
            openModal(cartModal);
        });
    });


    cartClose.addEventListener("click", () => {
        closeModal(cartModal);
    });

    window.addEventListener("click", (e) => {
        if (e.target === cartModal) {
            closeModal(cartModal);
        }
    });

   function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${item.title} — $${item.price.toFixed(2)} 
            <button data-index="${index}" class="remove-btn">❌</button>
        `;
        cartItems.appendChild(li);
        total += item.price;
    });

    cartTotal.innerText = `$${total.toFixed(2)}`;


    document.querySelectorAll(".remove-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const i = parseInt(btn.getAttribute("data-index"));
            cart.splice(i, 1);
            updateCart();
        });
    });
}

    checkoutBtn.addEventListener("click", () => {
        closeModal(cartModal);
        openModal(payModal);
    });
});

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeBtn = loginModal.querySelector(".close");

loginBtn.addEventListener("click", (e) => {
      e.preventDefault();
      loginModal.style.display = "flex";
    });

    
closeBtn.addEventListener("click", () => {
  loginModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === loginModal) {
loginModal.style.display = "none";
    }
});