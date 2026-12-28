const menu = document.querySelector('#menu');
const items = document.querySelector('#menu-items');
const opener = document.querySelector('#open-menu');
const compact = matchMedia('(max-width: 1023.98px)');

function positionNavigation() {
    if (compact.matches) {
        menu.append(items);
    } else {
        menu.close();
        opener.parentElement.prepend(items);
    }
}
positionNavigation();
compact.addEventListener('change', positionNavigation);

opener.addEventListener('click', () => {
    menu.showModal();
    opener.setAttribute('aria-expanded', 'true');
});
menu.querySelector('button').addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
    if (event.clientX < menu.getBoundingClientRect().left) menu.close();
});
menu.addEventListener('close', () => opener.setAttribute('aria-expanded', 'false'));

const logo = document.querySelector('.hsoub-logo img');
function showWordmark() {
    logo.parentElement.textContent = logo.alt;
}
logo.addEventListener('error', showWordmark);
if (logo.complete && !logo.naturalWidth) showWordmark();

menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.close();
});
