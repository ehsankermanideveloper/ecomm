// Small, dedicated copy of only the strings the middleware's inline
// product-deleted/product-not-found HTML needs. Kept separate from
// messages/*.json (76-100KB each) so the edge middleware bundle doesn't
// have to include the full app translation set for every locale on every
// request. If the wording changes, update both this file and the
// matching keys in messages/*.json.
export const middlewareMessages = {
    en: {
        'product-deleted-title': '410 - Product Unavailable',
        'product-deleted-h1': '410',
        'product-deleted-h2': 'The product has been deleted',
        'product-deleted-p':
            'This product is no longer available and has been permanently deleted.',
        'product-deleted-a': 'Back to Home Page',
        'product-not-found-title': '404 - Product Not Found',
        'product-not-found-h1': '404',
        'product-not-found-h2': 'Product Not Found',
        'product-not-found-p':
            'Unfortunately, no product with these specifications was found in the store.',
        'product-not-found-a': 'Back to Home Page',
    },
    'fa-AF': {
        'product-deleted-title': '410 - محصول ناموجود',
        'product-deleted-h1': '410',
        'product-deleted-h2': 'محصول مورد نظر حذف شده است',
        'product-deleted-p':
            'این محصول دیگر در دسترس نیست و به صورت دائمی حذف شده است.',
        'product-deleted-a': 'بازگشت به صفحه اصلی',
        'product-not-found-title': '404 - محصول یافت نشد',
        'product-not-found-h1': '404',
        'product-not-found-h2': 'محصول مورد نظر پیدا نشد',
        'product-not-found-p':
            'متاسفانه محصولی با این مشخصات در فروشگاه یافت نشد.',
        'product-not-found-a': 'بازگشت به صفحه اصلی',
    },
    ps: {
        'product-deleted-title': '۴۱۰ - محصول نشته',
        'product-deleted-h1': '۴۱۰',
        'product-deleted-h2': 'محصول ړنګ شوی دی',
        'product-deleted-p':
            'دا محصول نور شتون نه لري او دایمي ډول له منځه تللی دی.',
        'product-deleted-a': 'بېرته کور پاڼې ته',
        'product-not-found-title': '۴۰۴ - محصول ونه موندل شو',
        'product-not-found-h1': '۴۰۴',
        'product-not-found-h2': 'محصول ونه موندل شو',
        'product-not-found-p':
            'له بده مرغه، د پلورنځي کې د دې مشخصاتو سره هیڅ محصول ونه موندل شو.',
        'product-not-found-a': 'بېرته کور پاڼې ته',
    },
} as const
