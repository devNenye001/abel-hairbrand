export const ALL_PRODUCTS = [
  { id: 'bs-1', name: 'Pink Bob', price: 'N55,000', priceNum: 55000, category: 'Bob Wigs', tag: 'Best Seller', image: '/product1.png' },
  { id: 'bs-2', name: 'Pink Wavy', price: 'N65,000', priceNum: 65000, category: 'Curly & Wavy', tag: 'Best Seller', image: '/product2.jpg' },
  { id: 'bs-3', name: 'Ginger bouncy', price: 'N65,000', priceNum: 65000, category: 'Curly & Wavy', tag: 'Best Seller', image: '/product3.png' },
  { id: 'bs-4', name: 'Dirty blonde', price: 'N65,000', priceNum: 65000, category: 'Straight Wigs', tag: 'Best Seller', image: '/product4.png' },
  { id: 'na-1', name: 'Brown bone straight', price: 'N65,000', priceNum: 65000, category: 'Straight Wigs', tag: 'New', image: '/product9.png' },
  { id: 'na-2', name: 'Burgundy Princess', price: 'N65,000', priceNum: 65000, category: 'Straight Wigs', tag: 'New', image: '/product6.jpeg' },
  { id: 'na-3', name: 'Chocolate bouncy', price: 'N65,000', priceNum: 65000, category: 'Curly & Wavy', tag: 'New', image: '/product7.jpeg' },
  { id: 'na-4', name: 'Dirty ginger', price: 'N65,000', priceNum: 65000, category: 'Straight Wigs', tag: 'New', image: '/product8.jpeg' },
  { id: 'na-5', name: 'Curly Blonde', price: 'N65,000', priceNum: 65000, category: 'Curly & Wavy', tag: 'New', image: '/product10.png' },
  { id: 'cat-bundle-1', name: 'Deep Wave Bundles', price: 'N58,000', priceNum: 58000, category: 'Bundles', tag: 'Best Seller', image: '/bundle.png' },
];

export const BEST_SELLERS = [
  ALL_PRODUCTS[0],
  ALL_PRODUCTS[1],
  ALL_PRODUCTS[2],
  ALL_PRODUCTS[3],
  ALL_PRODUCTS[5],
];

export const NEW_ARRIVALS = [
  ALL_PRODUCTS[4],
  ALL_PRODUCTS[5],
  ALL_PRODUCTS[6],
  ALL_PRODUCTS[7],
  ALL_PRODUCTS[8],
];

export const SHOP_CATEGORIES = [
  { id: 'cat-straight', title: 'Straight Wig', image: '/product9.png', href: '#new-arrivals', objectPosition: 'center 58%' },
  { id: 'cat-bob', title: 'Bob Wig', image: '/product1.png', href: '#best-sellers', objectPosition: 'center 62%' },
  { id: 'cat-bundles', title: 'Bundles', image: '/bundle.png', href: '#best-sellers', objectPosition: 'center 32%' },
  { id: 'cat-curly', title: 'Curly Hair', image: '/product10.png', href: '#new-arrivals', objectPosition: 'center 46%' },
];

export const MANNEQUINS = [
  { id: 'm-1', name: 'Platinum Blonde', price: 'N60,000', image: '/mannique1.png' },
  { id: 'm-2', name: 'Mocha Waves', price: 'N62,000', image: '/mannique2.png' },
  { id: 'm-3', name: 'Pink Bob', price: 'N55,000', image: '/mannique3.png' },
  { id: 'm-4', name: 'Ginger Bouncy', price: 'N65,000', image: '/mannique4.png' },
  { id: 'm-5', name: 'Jet Black Bob', price: 'N52,000', image: '/mannique5.png' },
  { id: 'm-6', name: 'Soft Silk Unit', price: 'N58,000', image: '/mannique6.png' },
];

export const CUSTOMER_VIDEOS = [
  {
    id: 'vid-1',
    tiktokId: '7644673233005956373',
    url: 'https://www.tiktok.com/@abelhairbrand/video/7644673233005956373',
    label: 'Abel Hairbrand showcase 1',
  },
  {
    id: 'vid-2',
    tiktokId: '7652841944204250386',
    url: 'https://www.tiktok.com/@abelhairbrand/video/7652841944204250386',
    label: 'Abel Hairbrand showcase 2',
  },
  {
    id: 'vid-3',
    tiktokId: '7679601707495476498',
    url: 'https://www.tiktok.com/@itz_toyin0/video/7679601707495476498',
    label: 'Customer review by @itz_toyin0',
  },
  {
    id: 'vid-4',
    tiktokId: '7702537387037003028',
    url: 'https://www.tiktok.com/@justcamila4/video/7702537387037003028',
    label: 'Customer review by @justcamila4',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'How do I place an order?',
    answer:
      'Placing an order is easy! Browse our wig collection, select your preferred style and length, add it to your cart and proceed to checkout to complete your purchase.',
  },
  {
    id: 'faq-2',
    question: 'Do you deliver nationwide?',
    answer:
      'Yes! We deliver nationwide across Nigeria and also offer reliable worldwide shipping straight to your doorstep.',
  },
  {
    id: 'faq-3',
    question: 'Can I pay online?',
    answer:
      'Yes, we support secure online card payments, bank transfers, and instant checkout options.',
  },
  {
    id: 'faq-4',
    question: 'Can I cancel or change my order after placing it?',
    answer:
      'You can request a change or cancellation within 2 hours of placing your order by contacting our support team before dispatch.',
  },
  {
    id: 'faq-5',
    question: 'Can I return or exchange a wig?',
    answer:
      'Unworn wigs with original tags, lace uncut, and packaging intact may be exchanged within 7 days of delivery.',
  },
];

export const MARQUEE_PHRASES = [
  'hair obsession',
  'made to turn heads',
  'beauty without limits',
  'serving luxury',
  'always the right look',
];

export const LOCALES = [
  { code: 'us', country: 'United States', language: 'English', flag: '/flags/us.svg' },
  { code: 'ng', country: 'Nigeria', language: 'English', flag: '/flags/ng.svg' },
  { code: 'gb', country: 'United Kingdom', language: 'English', flag: '/flags/gb.svg' },
  { code: 'ca', country: 'Canada', language: 'English', flag: '/flags/ca.svg' },
  { code: 'fr', country: 'France', language: 'Français', flag: '/flags/fr.svg' },
];

export const SIDEBAR_LINKS = [
  { label: 'New Arrivals', href: '#new-arrivals' },
  { label: 'Best Sellers', href: '#best-sellers' },
  { label: 'Wishlist', href: '#best-sellers' },
  { label: 'Shop', hasSubmenu: true },
  { label: 'Cart', href: '#best-sellers' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#footer' },
];

export const SHOP_SUBMENU_ITEMS = [
  { label: 'Dirty Blonde', price: 'N65,000', image: '/product4.png', href: '#best-sellers' },
  { label: 'Pink Bob', price: 'N55,000', image: '/product1.png', href: '#best-sellers' },
  { label: 'Pink Wavy', price: 'N65,000', image: '/product2.jpg', href: '#best-sellers' },
  { label: 'Ginger Bouncy', price: 'N65,000', image: '/product3.png', href: '#best-sellers' },
];

export const FEATURED_SHOP_WIG = {
  label: 'Burgundy Princess',
  price: 'N55,000',
  image: '/product6.jpeg',
};
