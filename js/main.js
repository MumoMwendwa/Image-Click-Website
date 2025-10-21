document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.clickable-image').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            const label = img.getAttribute('alt') || '';
            const emoji = img.dataset.emoji || '👋';
            const params = new URLSearchParams({ label, emoji });
            window.location.href = `message.html?${params.toString()}`;
        });
    });
});