document.addEventListener("DOMContentLoaded", () => {
    const cart = [];
    const badgeEl = document.getElementById("cartBadge");
    const listEl = document.getElementById("cartItemsList");
    const totalEl = document.getElementById("cartTotal");
    const clearBtn = document.getElementById("clearCartBtn");
    const toastEl = document.getElementById("cartToast");
    const toastBodyEl = document.getElementById("cartToastBody");
    const toast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2000 }) : null;

    function renderCart() {
        if (badgeEl) badgeEl.textContent = String(cart.length);
        if (!listEl || !totalEl) return;
        listEl.innerHTML = "";

        if (cart.length === 0) {
        listEl.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
        totalEl.textContent = "RM 0.00";
        return;
        }

        let total = 0;
        cart.forEach((item, i) => {
        total += item.price;
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";
        li.innerHTML = `<span>${i + 1}. ${item.name}</span><span>RM ${item.price.toFixed(2)}</span>`;
        listEl.appendChild(li);
        });
        totalEl.textContent = `RM ${total.toFixed(2)}`;
    }

    document.querySelectorAll(".add-to-cart").forEach((btn) => {
        btn.addEventListener("click", () => {
        const name = btn.dataset.name || "Item";
        const price = Number(btn.dataset.price || 0);
        cart.push({ name, price });
        renderCart();
        if (toastBodyEl && toast) {
            toastBodyEl.textContent = `Added "${name}" to cart.`;
            toast.show();
        }
        });
    });

    clearBtn?.addEventListener("click", () => {
        cart.length = 0;
        renderCart();
    });
});