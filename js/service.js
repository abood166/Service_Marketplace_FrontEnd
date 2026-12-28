const categories = {
    'business-services': 'Business Services',
    'programming': 'Programming and development',
    'email-marketing': 'Email marketing'
};

// Only the original catalog supplies titles, images and groups.
const examples = {
    1: ['Compare startup costs and expected sales before committing to a new venture.', 'Startup budget', 'Break-even estimate', 'Risk summary'],
    2: ['Test your project idea against a specific audience, location and budget.', 'Customer profile', 'Competitor comparison', 'Launch recommendations'],
    3: ['Connect the staffing, equipment and financing needs of your business in one plan.', 'Operations plan', 'Staffing estimates', 'Funding outline'],
    4: ['Compare demand and cash flow under conservative and optimistic sales forecasts.', 'Market assessment', 'Cash flow worksheet', 'Scenario comparison'],
    5: ['Set up your chosen licensed theme on an existing WordPress installation.', 'Theme installation', 'Menu configuration', 'Mobile layout check'],
    6: ['Turn a supplied screen design into a reusable Flutter page for iOS and Android.', 'Dart source files', 'Responsive widgets', 'Setup instructions'],
    7: ['Build a small storefront around your products and brand identity.', 'Store homepage', 'Product listing', 'Catalog editing guide'],
    8: ['Package your mobile-friendly website in a simple Android WebView application.', 'Android project', 'App icon setup', 'Test build'],
    9: ['Prepare a guest article for the Sabaya audience. Publication depends on editorial approval.', 'Topic proposal', 'Article draft', 'Author biography'],
    10: ['Explain a technical topic in a guest post for a technology blog. Search rankings are not guaranteed.', 'Keyword outline', 'Technical article', 'Suggested links'],
    11: ['Review internal strengths and weaknesses alongside external opportunities and threats.', 'SWOT matrix', 'Priority risks', 'Action plan'],
    12: ['Prepare a business profile for Google Maps using your location, opening hours and contact details. Verification remains with the owner.', 'Profile description', 'Location review', 'Verification checklist']
};

const details = document.querySelector('#details');
const current = catalog.find(item => item.id === new URLSearchParams(location.search).get('id'));
if (!current) {
    document.title = 'Service not found | Khamsat';
    details.innerHTML = '<section><h1>Service not found</h1><a class="view-all" href="index.html#business-services">Browse services</a></section>';
} else {
    const {id, title, image, group, price, seller, days, rating, reviews, revisions} = current;
    const [description, ...deliverables] = examples[id];
    const related = catalog.filter(item => item.group === group && item !== current);
    document.title = title + ' | Khamsat';
    details.innerHTML = `
        <nav class="crumbs" aria-label="Breadcrumb">
            <a href="index.html">Home</a> / <a href="index.html#${group}">${categories[group]}</a>
        </nav>
        <h1>${title}</h1>
        <p class="notice">Demo listing · Sample prices, seller information and reviews</p>
        <div class="detail-grid">
            <div class="preview"><img src="${image}" alt=""></div>
            <aside class="offer">
                <h2>Starting at <strong>$${price}</strong></h2>
                <dl>
                    <dt>Delivery</dt><dd>${days} ${days === 1 ? 'day' : 'days'}</dd>
                    <dt>Revisions</dt><dd>${revisions}</dd>
                </dl>
                <button id="add" data-id="${id}">Add to cart</button>
                <p role="status" id="feedback"></p>
                <h3>Seller</h3>
                <p>${seller}</p>
                <p><span aria-hidden="true">★</span> ${rating} / 5 · ${reviews} reviews</p>
            </aside>
            <article>
                <h2>Service description</h2>
                <p>${description}</p>
                <h2>What you’ll receive</h2>
                <ul>${deliverables.map(text => `<li>${text}</li>`).join('')}</ul>
            </article>
        </div>
        <section class="listing related">
            <h2>Related services</h2>
            <div class="row">${related.map(item => `
                <a class="col" href="service.html?id=${item.id}">
                    <img loading="lazy" src="${item.image}" alt="">
                    <h3>${item.title}</h3>
                </a>`).join('')}
            </div>
        </section>`;
}
