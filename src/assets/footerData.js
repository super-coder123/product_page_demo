// src/data/footerData.js

export const footerData = [
  {
    title: 'Quick links',
    type: 'links',
    items: [
      { text: 'Home', href: '/' },
      { text: 'About Us', href: '/pages/about-us' },
      { text: 'Contact', href: '/pages/contact-us' },
      { text: 'Blogs', href: '/blogs/news' },
    ],
  },
  {
    title: 'Shop Now',
    type: 'links',
    items: [
      { text: 'All products', href: '/collections/all' },
      { text: 'Best Sellers', href: '/collections/best-sellers' },
      { text: 'Hair Care', href: '/collections/hair-care' },
      { text: 'Skin Care', href: '/collections/skin-care' },
    ],
  },
  {
    title: 'Support',
    type: 'links',
    items: [
      { text: 'Terms and Conditions', href: '/pages/terms-and-conditions' },
      { text: 'Returns & Exchange Policy', href: '/pages/returns-exchange-policy' },
      { text: 'Shipping Policy', href: '/pages/shipping-policy' },
      { text: 'Privacy Policy', href: '/pages/privacy-policy' },
    ],
  },
  {
    title: 'Contact Us',
    type: 'contact',
    content: {
      company: 'PERSONAL TOUCH PHARMACEUTICALS PRIVATE LIMITED',
      phone: '+91 9034600021',
      phoneLink: 'tel:+919034600021',
      email: 'support@skincarepersonaltouch.com',
      emailLink: 'mailto:support@skincarepersonaltouch.com',
      address: '32, GTB, Model Town, Panipat, Haryana, 132103',
    },
  },
];