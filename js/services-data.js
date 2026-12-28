const catalog = [
    {"id":"1","title":"A comprehensive feasibility study","image":"img/services/1.webp","group":"business-services"},
    {"id":"2","title":"A professional feasibility study for your project like no other","image":"img/services/2.webp","group":"business-services"},
    {"id":"3","title":"An integrated feasibility study","image":"img/services/3.webp","group":"business-services"},
    {"id":"4","title":"A comprehensive economic, financial and market feasibility study","image":"img/services/4.webp","group":"business-services"},
    {"id":"5","title":"Install any WordPress template and configure it without any problems or errors","image":"img/services/5.webp","group":"programming"},
    {"id":"6","title":"Develop the application page for both iPhone and Android systems in Flutter language","image":"img/services/6.webp","group":"programming"},
    {"id":"7","title":"Programming a website or an online store to sell goods","image":"img/services/7.webp","group":"programming"},
    {"id":"8","title":"Convert your website into an Android application (webview applications)","image":"img/services/8.webp","group":"programming"},
    {"id":"9","title":"Guest Post on Sabaya website to support your site and lead search engines","image":"img/services/9.webp","group":"email-marketing"},
    {"id":"10","title":"Guest Post in a blog Domain Authority Technology 54 High","image":"img/services/10.webp","group":"email-marketing"},
    {"id":"11","title":"A swot analysis will show you the strengths and weaknesses of your company or website","image":"img/services/11.webp","group":"email-marketing"},
    {"id":"12","title":"Add your business and create a page in Google Maps","image":"img/services/12.webp","group":"email-marketing"}
];

// Sample order terms for the local demo, keyed by existing service ID.
const terms = {
    1: [25, 3, 2, 'Maya A.', 4.9, 34],
    2: [35, 4, 2, 'Omar S.', 4.8, 21],
    3: [30, 4, 1, 'Dana R.', 4.7, 17],
    4: [45, 5, 2, 'Sam N.', 4.9, 42],
    5: [10, 1, 1, 'Noor T.', 4.8, 27],
    6: [20, 2, 2, 'Zain M.', 4.9, 31],
    7: [50, 5, 3, 'Hana B.', 4.8, 15],
    8: [15, 2, 1, 'Rami D.', 4.7, 19],
    9: [10, 2, 1, 'Lina K.', 4.8, 28],
    10: [15, 3, 2, 'Ali H.', 4.9, 32],
    11: [20, 3, 2, 'Farah J.', 4.8, 14],
    12: [5, 1, 1, 'Ola Z.', 4.9, 39]
};
for (const item of catalog) {
    const [price, days, revisions, seller, rating, reviews] = terms[item.id];
    Object.assign(item, {price, days, revisions, seller, rating, reviews});
}
