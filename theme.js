document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footerYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const navCollapseEl = document.getElementById("resortNav");
    document.querySelectorAll("#resortNav .nav-link").forEach((link) => {
        link.addEventListener("click", () => {
        if (navCollapseEl && navCollapseEl.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
        }
        });
    });

    const roomSelect = document.getElementById("roomType");
    document.querySelectorAll(".select-room-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
        if (roomSelect && btn.dataset.room) roomSelect.value = btn.dataset.room;
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        });
    });

    const form = document.getElementById("bookingForm");
    const alertBox = document.getElementById("bookingSuccess");
    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
        e.stopPropagation();
        alertBox?.classList.add("d-none");
        } else {
        alertBox?.classList.remove("d-none");
        form.reset();
        form.classList.remove("was-validated");
        return;
        }
        form.classList.add("was-validated");
    });
});