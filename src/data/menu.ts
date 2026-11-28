export type Dish = {
  name: string;
  desc: string;
  price: string;
  tags: string[];
  category: 'Signature' | 'Vegetarian' | 'Tandoor' | 'Street Food' | 'Biryani';
};

export const dishes: Dish[] = [
  {
    name: 'Chicken Tikka Masala',
    desc: 'Tandoor-grilled chicken simmered in a velvety tomato-cream sauce with warm spices.',
    price: '$19.95',
    tags: ['Signature', 'Mild–Hot'],
    category: 'Signature',
  },
  {
    name: 'Butter Chicken',
    desc: 'Charred chicken in a silky, buttery gravy finished with fenugreek and cream.',
    price: '$19.95',
    tags: ['Signature', 'Mild'],
    category: 'Signature',
  },
  {
    name: 'Malai Kofta',
    desc: 'Paneer-and-potato dumplings folded into a rich, lightly sweet cashew gravy.',
    price: '$15.95',
    tags: ['Vegetarian', 'Mild'],
    category: 'Vegetarian',
  },
  {
    name: 'Lamb Vindaloo',
    desc: 'Goan-style slow-cooked lamb with vinegar, garlic and fiery red chilies.',
    price: '$18.95',
    tags: ['Hot'],
    category: 'Signature',
  },
  {
    name: 'Chicken Biryani',
    desc: 'Fragrant basmati layered with herb-marinated chicken, saffron and toasted nuts.',
    price: '$20.95',
    tags: ['Signature'],
    category: 'Biryani',
  },
  {
    name: 'Vegetable Biryani',
    desc: 'Garden vegetables and basmati steamed with whole spices and saffron.',
    price: '$14.95',
    tags: ['Vegetarian'],
    category: 'Biryani',
  },
  {
    name: 'Paneer Tikka',
    desc: 'Cottage cheese marinated in yogurt and spices, charred in the clay tandoor.',
    price: '$14.95',
    tags: ['Vegetarian', 'Tandoor'],
    category: 'Tandoor',
  },
  {
    name: 'Pani Puri',
    desc: 'Hollow crisp shells filled with spiced potato, chickpeas and tangy tamarind water.',
    price: '$10.95',
    tags: ['Street Food', 'Vegan'],
    category: 'Street Food',
  },
  {
    name: 'Vegetable Samosa',
    desc: 'Golden pastry parcels stuffed with spiced potato and green peas. Two pieces.',
    price: '$6.95',
    tags: ['Street Food', 'Vegan'],
    category: 'Street Food',
  },
];

export const categories = [
  'All',
  'Signature',
  'Vegetarian',
  'Tandoor',
  'Street Food',
  'Biryani',
] as const;

export const testimonials = [
  {
    name: 'Aanya R.',
    location: 'Somerset, NJ',
    rating: 5,
    text: 'The butter chicken is unreal — perfectly smoky and creamy. Pooja has been my family\'s go-to for years and the vibe just keeps getting better.',
  },
  {
    name: 'Marcus T.',
    location: 'New Brunswick, NJ',
    rating: 5,
    text: 'Came for the lunch buffet, stayed for the biryani. Genuinely the most fragrant rice I\'ve had outside of Hyderabad. Worth every mile.',
  },
  {
    name: 'Priya S.',
    location: 'Princeton, NJ',
    rating: 5,
    text: 'Their pani puri is a whole experience. You can taste how fresh everything is — this is clearly a kitchen that actually cares.',
  },
  {
    name: 'Dev L.',
    location: 'Edison, NJ',
    rating: 5,
    text: 'Malai kofta that melts in your mouth and a tandoor that does not miss. Service is warm, portions are generous, leftovers disappeared fast.',
  },
];

export const faqs = [
  {
    q: 'Do you offer vegetarian and vegan options?',
    a: 'Absolutely. A large portion of our menu is vegetarian, and many dishes can be prepared vegan on request — just ask your server.',
  },
  {
    q: 'Can I choose my spice level?',
    a: 'Yes. Every dish can be prepared mild, medium or hot. Tell us your preference and our kitchen will tailor it to your taste.',
  },
  {
    q: 'Do you offer takeout and delivery?',
    a: 'We do. Order directly with us for pickup, or find us on major delivery platforms across the Somerset area.',
  },
  {
    q: 'Is there a lunch buffet?',
    a: 'Yes — our daily lunch buffet features a rotating spread of curries, tandoori specialties, rice, breads and dessert. A local favorite since 1988.',
  },
  {
    q: 'Can you accommodate large parties or events?',
    a: 'We host groups regularly. Give us a call and we\'ll help plan a spread that suits your party size and budget.',
  },
  {
    q: 'Where are you located and what are your hours?',
    a: 'You\'ll find us at 1075 Easton Avenue, Somerset, NJ 08873. Our hours and a map are listed in the contact section below.',
  },
];
