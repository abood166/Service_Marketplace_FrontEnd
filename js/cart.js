const cart = document.querySelector('#cart');
const cartButton = document.querySelector('#cart-open');
const badge = document.querySelector('#count');
const add = document.querySelector('#add');
const storageKey = 'khamsat-cart-v1';
let selected = new Set();
let temporary = false;

function readCart() {
    if (temporary) return;
    try {
        const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
        selected = new Set(catalog.filter(item => Array.isArray(ids) && ids.includes(item.id)));
    } catch {
        selected.clear();
    }
}

function renderCart() {
    const entries = [...selected];
    badge.hidden = !entries.length;
    badge.textContent = entries.length;
    cartButton.setAttribute('aria-label', 'Shopping cart, ' + entries.length + ' services');
    cart.querySelector('ul').innerHTML = entries.length ? entries.map(item => `
        <li>
            <a href="service.html?id=${item.id}">${item.title}</a>
            <span>$${item.price}</span>
            <button data-remove="${item.id}" aria-label="Remove ${item.title}">Remove</button>
        </li>`).join('') : '<li>Your cart is empty.</li>';
    cart.querySelector('strong').textContent = 'Total: $' + entries.reduce((sum, item) => sum + item.price, 0);
    if (add) {
        add.textContent = selected.has(current) ? 'View cart' : 'Add to cart';
        document.querySelector('#feedback').textContent = '';
    }
    if (temporary) cart.querySelector('p').textContent = 'Storage unavailable. This demo cart lasts only on this page.';
}

function saveCart() {
    try {
        localStorage.setItem(storageKey, JSON.stringify([...selected].map(item => item.id)));
    } catch { temporary = true; }
    renderCart();
}

function openCart() {
    menu.close();
    cart.showModal();
}

cartButton.addEventListener('click', openCart);
cart.querySelector('header button').addEventListener('click', () => cart.close());
cart.addEventListener('click', event => {
    if (event.clientX < cart.getBoundingClientRect().left) return cart.close();
    const id = event.target.dataset.remove;
    if (!id) return;
    readCart();
    selected.delete(catalog.find(item => item.id === id));
    saveCart();
    (cart.querySelector('[data-remove]') || cart.querySelector('header button')).focus();
});
cart.querySelector(':scope > a').addEventListener('click', () => cart.close());

add?.addEventListener('click', () => {
    readCart();
    if (selected.has(current)) return openCart();
    selected.add(current);
    saveCart();
    document.querySelector('#feedback').textContent = temporary ? 'Added for this page only.' : 'Added to cart.';
});

function refreshCart() {
    readCart();
    renderCart();
}
window.addEventListener('pageshow', refreshCart);
window.addEventListener('storage', event => {
    if (!event.key || event.key === storageKey) refreshCart();
});
refreshCart();
