document.addEventListener('DOMContentLoaded', () => {
    const dessertCards = document.querySelectorAll('.dessert-card');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close-btn');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    let lastFocused = null;
    let focusables = [];
    let firstFocusable = null;
    let lastFocusable = null;

    if (navLinks && !navLinks.id) navLinks.id = 'primary-navigation';
    if (navToggle) {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-controls', navLinks ? navLinks.id : '');
        navToggle.addEventListener('change', (e) => {
            const expanded = e.target.checked;
            navToggle.setAttribute('aria-expanded', String(expanded));
            if (navLinks) {
                if (expanded) {
                    navLinks.removeAttribute('hidden');
                } else {
                    navLinks.setAttribute('hidden', '');
                }
            }
        });
        if (navLinks) navLinks.setAttribute('hidden', '');
        const label = document.querySelector(`label[for="${navToggle.id}"]`) || document.querySelector('.nav-toggle-label');
        if (label && navLinks) label.setAttribute('aria-controls', navLinks.id);
    }

    if (dessertCards.length) {
        dessertCards.forEach(card => {
            if (!card.hasAttribute('tabindex')) card.setAttribute('tabindex', '0');
            if (!card.hasAttribute('role')) card.setAttribute('role', 'button');
            card.addEventListener('click', () => {
                const imageSrc = card.getAttribute('data-image');
                const heading = card.querySelector('h3');
                const dessertName = heading ? heading.textContent.trim() : 'Dessert';
                if (imageSrc && modal && modalImage) {
                    openModal(imageSrc, `Enlarged view of ${dessertName}`);
                }
            });
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    card.click();
                }
            });
            const img = card.querySelector('img');
            if (img && !img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
        });
    }

    if (closeBtn && !closeBtn.hasAttribute('type')) closeBtn.setAttribute('type', 'button');
    if (closeBtn && !closeBtn.hasAttribute('aria-label')) closeBtn.setAttribute('aria-label', 'Close image');

    function openModal(src, alt) {
        if (!modal || !modalImage) return;
        lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        modalImage.src = src;
        modalImage.alt = alt || 'Image';
        modal.style.display = 'block';
        modal.setAttribute('aria-hidden', 'false');
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        document.body.classList.add('modal-open');
        setupFocusTrap();
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        if (!modal) return;
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    function setupFocusTrap() {
        if (!modal) return;
        focusables = Array.from(modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
            .filter(el => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));
        firstFocusable = focusables[0] || closeBtn || modal;
        lastFocusable = focusables[focusables.length - 1] || closeBtn || modal;
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        const isOpen = modal && modal.style.display === 'block';
        if (!isOpen) return;
        if (e.key === 'Escape') {
            e.preventDefault();
            closeModal();
        } else if (e.key === 'Tab') {
            if (!firstFocusable || !lastFocusable) return;
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });

    if (modalImage) {
        modalImage.onerror = () => {
            const applied = modalImage.dataset.fallbackApplied === 'true';
            if (applied) return;
            modalImage.dataset.fallbackApplied = 'true';
            modalImage.src = 'images/fallback.jpg';
            modalImage.alt = 'Image not available';
        };
    }
});
