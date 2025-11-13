function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// G Fruit Sidebar
document.querySelectorAll('#gfruit .card').forEach(card => {
    card.addEventListener('click', () => {
        const img = document.getElementById('infoImg');
        const name = document.getElementById('infoName');
        img.src = card.dataset.image;
        name.textContent = card.dataset.name;
    });
});

// Sword Sidebar
document.querySelectorAll('#sword .card').forEach(card => {
    card.addEventListener('click', () => {
        const img = document.getElementById('infoImgSword');
        const name = document.getElementById('infoNameSword');
        img.src = card.dataset.image;
        name.textContent = card.dataset.name;
    });
});
