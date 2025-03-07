// scripts.js
document.addEventListener('DOMContentLoaded', () => {
    const dessertCards = document.querySelectorAll('.dessert-card');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close-btn');

    // Add click event listener to each dessert card
    dessertCards.forEach(card => {
        card.addEventListener('click', () => {
            const imageSrc = card.getAttribute('data-image');
            modalImage.src = imageSrc;
            modal.style.display = 'block'; // Show the modal
        });
    });

    // Close modal when clicking the close button (X)
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none'; // Hide the modal
    });

    // Close modal when clicking outside the image
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none'; // Hide the modal
        }
    });
});