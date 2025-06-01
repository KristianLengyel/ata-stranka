document.addEventListener('DOMContentLoaded', () => {
    const dessertCards = document.querySelectorAll('.dessert-card');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close-btn');

    dessertCards.forEach(card => {
        card.addEventListener('click', () => {
            const imageSrc = card.getAttribute('data-image');
            const dessertName = card.querySelector('h3').textContent;
            if (imageSrc) {
                modalImage.src = imageSrc;
                modalImage.alt = `Enlarged view of ${dessertName}`;
                modal.style.display = 'block';
                closeBtn.focus();
            }
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });

    modalImage.onerror = () => {
        modalImage.src = 'images/fallback.jpg';
        modalImage.alt = 'Image not available';
    };

    document.querySelector('.nav-toggle').addEventListener('change', (e) => {
        document.querySelector('.nav-links').setAttribute('aria-expanded', e.target.checked);
    });
});