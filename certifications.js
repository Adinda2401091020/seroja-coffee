
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const siteNav = document.querySelector(".site-nav");

    if (menuToggle && siteNav) {

        menuToggle.addEventListener("click", () => {

            const isExpanded =
                menuToggle.getAttribute("aria-expanded") === "true";

            menuToggle.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            siteNav.classList.toggle("active");

        });

        // Close menu after selecting a link
        siteNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                siteNav.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", event => {

            if (
                !menuToggle.contains(event.target) &&
                !siteNav.contains(event.target)
            ) {

                siteNav.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    // =====================================
    // AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // DOCUMENT PREVIEW MODAL
    // =====================================

    const modal = document.getElementById("document-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const modalDocument = document.getElementById("modal-document");

    const documentButtons = document.querySelectorAll(".document-preview");
    const closeButtons = document.querySelectorAll("[data-close-modal]");

    let previousFocus = null;

    function openModal(button) {

        if (!modal) return;

        previousFocus = document.activeElement;

        const title = button.dataset.title || "Document Preview";
        const description = button.dataset.description || "";

        modalTitle.textContent = title;
        modalDescription.textContent = description;

        // Clone the document preview
        const paper = button.querySelector(".paper-document");

        modalDocument.innerHTML = "";

        if (paper) {

            const clonedPaper = paper.cloneNode(true);

            modalDocument.appendChild(clonedPaper);

        }

        modal.classList.add("active");

        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        const closeButton = modal.querySelector(".modal-close");

        if (closeButton) {
            closeButton.focus();
        }

    }


    function closeModal() {

        if (!modal) return;

        modal.classList.remove("active");

        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        modalDocument.innerHTML = "";

        if (previousFocus) {
            previousFocus.focus();
        }

    }


    // Open modal
    documentButtons.forEach(button => {

        button.addEventListener("click", () => {
            openModal(button);
        });

    });


    // Close modal
    closeButtons.forEach(button => {

        button.addEventListener("click", closeModal);

    });


    // Close using Escape key
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("active")
        ) {

            closeModal();

        }

    });


    // =====================================
    // DOCUMENT IMAGE SUPPORT
    // =====================================
    // When official documents are available,
    // add data-document="assets/certificates/file.jpg"
    // to the corresponding .document-preview button.
    //
    // The modal will display the real image
    // instead of the placeholder artwork.

    documentButtons.forEach(button => {

        const documentPath = button.dataset.document;

        if (!documentPath) return;

        button.addEventListener("click", () => {

            const image = document.createElement("img");

            image.src = documentPath;
            image.alt = button.dataset.title || "Official certificate";
            image.className = "modal-real-document";

            image.style.maxWidth = "100%";
            image.style.maxHeight = "70vh";
            image.style.objectFit = "contain";

            image.onload = () => {
                modalDocument.innerHTML = "";
                modalDocument.appendChild(image);
            };

            image.onerror = () => {
                console.error("Unable to load certificate:", documentPath);
            };

        });

    });


    // =====================================
    // HEADER SCROLL EFFECT
    // =====================================

    const header = document.getElementById("site-header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 30) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }

        }, { passive: true });

    }


});
