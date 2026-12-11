
/* =========================================
   PRIME DETAIL
   JavaScript principal
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. ELEMENTOS DO DOM
    ===================================== */

    const elements = {
        navbar: document.getElementById("navbar"),

        menuOpen: document.getElementById("menuOpen"),
        menuClose: document.getElementById("menuClose"),
        mobileMenu: document.getElementById("mobileMenu"),

        servicesCarousel: document.getElementById("servicesCarousel"),
        servicesPrev: document.getElementById("servicesPrev"),
        servicesNext: document.getElementById("servicesNext"),

        productsGrid: document.getElementById("productsGrid"),
        productFilters: document.querySelectorAll(".filter-button"),

        productModal: document.getElementById("productModal"),
        modalName: document.getElementById("modalProductName"),
        modalCategory: document.getElementById("modalProductCategory"),
        modalDescription: document.getElementById("modalProductDescription"),
        modalPrice: document.getElementById("modalProductPrice")
    };

    let previousFocus = null;


    /* =====================================
       2. ÍCONES LUCIDE
    ===================================== */

    function initializeIcons() {

        if (window.lucide) {
            window.lucide.createIcons();
        }

    }


    /* =====================================
       3. CONTROLE DO SCROLL
    ===================================== */

    function updateBodyScroll() {

        const menuOpen =
            elements.mobileMenu?.classList.contains("active");

        const modalOpen =
            elements.productModal?.classList.contains("active");

        document.body.style.overflow =
            menuOpen || modalOpen ? "hidden" : "";

    }


    /* =====================================
       4. MENU MOBILE
    ===================================== */

    function openMobileMenu() {

        const menu = elements.mobileMenu;

        if (!menu) return;

        menu.classList.add("active");
        menu.removeAttribute("inert");

        menu.setAttribute("aria-hidden", "false");

        elements.menuOpen?.setAttribute(
            "aria-expanded",
            "true"
        );

        updateBodyScroll();

        elements.menuClose?.focus();

    }


    function closeMobileMenu() {

        const menu = elements.mobileMenu;

        if (!menu) return;

        menu.classList.remove("active");
        menu.setAttribute("inert", "");

        menu.setAttribute("aria-hidden", "true");

        elements.menuOpen?.setAttribute(
            "aria-expanded",
            "false"
        );

        updateBodyScroll();

        elements.menuOpen?.focus();

    }


    function initializeMobileMenu() {

        elements.menuOpen?.addEventListener(
            "click",
            openMobileMenu
        );

        elements.menuClose?.addEventListener(
            "click",
            closeMobileMenu
        );

        elements.mobileMenu?.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMobileMenu);

        });

    }


    /* =====================================
       5. NAVBAR
    ===================================== */

    function updateNavbar() {

        if (!elements.navbar) return;

        elements.navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }


    function initializeNavbar() {

        window.addEventListener(
            "scroll",
            updateNavbar,
            { passive: true }
        );

        updateNavbar();

    }


    /* =====================================
       6. CARROSSEL DE SERVIÇOS
    ===================================== */

    function initializeServicesCarousel() {

        const carousel = elements.servicesCarousel;
        const prev = elements.servicesPrev;
        const next = elements.servicesNext;

        if (!carousel || !prev || !next) return;

        const cards = carousel.querySelectorAll(".service-card");

        function getScrollAmount() {

            if (!cards.length) return 0;

            const cardWidth =
                cards[0].getBoundingClientRect().width;

            const styles = window.getComputedStyle(carousel);

            const gap =
                parseFloat(styles.columnGap) || 0;

            return cardWidth + gap;

        }


        function updateButtons() {

            const maxScroll =
                carousel.scrollWidth - carousel.clientWidth;

            prev.disabled = carousel.scrollLeft <= 2;

            next.disabled =
                carousel.scrollLeft >= maxScroll - 2;

        }


        next.addEventListener("click", () => {

            carousel.scrollBy({
                left: getScrollAmount(),
                behavior: "smooth"
            });

        });


        prev.addEventListener("click", () => {

            carousel.scrollBy({
                left: -getScrollAmount(),
                behavior: "smooth"
            });

        });


        carousel.addEventListener(
            "scroll",
            updateButtons,
            { passive: true }
        );

        window.addEventListener("resize", updateButtons);

        updateButtons();

    }


    /* =====================================
       7. FILTROS DOS PRODUTOS
    ===================================== */

    function initializeProductFilters() {

        const grid = elements.productsGrid;
        const filters = elements.productFilters;

        if (!grid || !filters.length) return;

        const products = grid.querySelectorAll(".product-card");


        filters.forEach(button => {

            button.setAttribute(
                "aria-pressed",
                String(button.classList.contains("active"))
            );

            button.addEventListener("click", () => {

                const selectedCategory = button.dataset.filter;

                if (!selectedCategory) return;

                // Atualiza o filtro ativo.

                filters.forEach(filter => {

                    const isActive = filter === button;

                    filter.classList.toggle("active", isActive);

                    filter.setAttribute(
                        "aria-pressed",
                        String(isActive)
                    );

                });


                // Exibe somente os produtos da categoria.

                products.forEach(product => {

                    const category = product.dataset.category;

                    const shouldShow =
                        selectedCategory === "todos" ||
                        category === selectedCategory;

                    product.hidden = !shouldShow;

                });

            });

        });

    }


    /* =====================================
       8. MODAL DE PRODUTOS
    ===================================== */

    function openProductModal(product) {

        const modal = elements.productModal;

        if (!modal) {
            console.error("Modal de produtos não encontrado.");
            return;
        }

        if (
            !elements.modalName ||
            !elements.modalCategory ||
            !elements.modalDescription ||
            !elements.modalPrice
        ) {
            console.error("Elementos internos do modal não encontrados.");
            return;
        }

        previousFocus = document.activeElement;


        // Obtém os dados do produto.

        const name =
            product.dataset.name || "Produto";

        const category =
            product.querySelector(".product-category")
                ?.textContent.trim() || "ACESSÓRIO";

        const description =
            product.dataset.description ||
            "Consulte mais informações sobre este produto.";

        const price =
            product.dataset.price || "Consulte o preço";


        // Preenche o conteúdo.

        elements.modalName.textContent = name;

        elements.modalCategory.textContent = category;

        elements.modalDescription.textContent = description;

        elements.modalPrice.textContent = price;


        // Abre o modal.

        modal.removeAttribute("inert");

        modal.classList.add("active");

        modal.setAttribute("aria-hidden", "false");

        updateBodyScroll();

        modal.querySelector(".product-modal-close")?.focus();

    }


    function closeProductModal() {

        const modal = elements.productModal;

        if (!modal || !modal.classList.contains("active")) return;

        modal.classList.remove("active");

        modal.setAttribute("inert", "");

        modal.setAttribute("aria-hidden", "true");

        updateBodyScroll();

        if (previousFocus && document.contains(previousFocus)) {
            previousFocus.focus();
        }

    }


    function initializeProductModal() {

        const grid = elements.productsGrid;
        const modal = elements.productModal;

        if (!grid || !modal) return;

        // Captura o clique diretamente nos botões de detalhes.
        grid.addEventListener("click", event => {

            const button = event.target.closest("button.product-details");

            if (!button) return;

            const product = button.closest(".product-card");

            if (!product) return;

            openProductModal(product);

        });

        // Fechar pelo botão X ou pelo fundo do modal.
        modal.querySelectorAll("[data-modal-close]").forEach(element => {

            element.addEventListener("click", closeProductModal);

        });
        
        const quoteButton = modal.querySelector('a[href="#contato"]');

            quoteButton?.addEventListener("click", closeProductModal);
    }


    /* =====================================
       9. TECLADO
    ===================================== */

    function initializeKeyboardControls() {

        document.addEventListener("keydown", event => {

            if (event.key !== "Escape") return;

            if (
                elements.productModal?.classList.contains("active")
            ) {

                closeProductModal();

            } else if (
                elements.mobileMenu?.classList.contains("active")
            ) {

                closeMobileMenu();

            }

        });

    }


    /* =====================================
       10. REDIMENSIONAMENTO
    ===================================== */

    function initializeResize() {

        window.addEventListener("resize", () => {

            if (
                window.innerWidth > 850 &&
                elements.mobileMenu?.classList.contains("active")
            ) {

                closeMobileMenu();

            }

        });

    }


    /* =====================================
       11. INICIALIZAÇÃO GERAL
    ===================================== */

    function initialize() {

        initializeIcons();

        initializeMobileMenu();

        initializeNavbar();

        initializeServicesCarousel();

        initializeProductFilters();

        initializeProductModal();

        initializeKeyboardControls();

        initializeResize();


    }


    initialize();

});
