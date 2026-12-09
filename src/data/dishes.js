export const categories = ['All', 'Mains', 'Grills', 'Small Chops', 'Drinks']

const dishes = [
  {
    id: 1,
    name: 'Jollof Rice Royale',
    category: 'Mains',
    price: 4500,
    emoji: '🍚',
    image: '/images/dishes/jollof-rice.jpg',
    spice: 2,
    popular: true,
    description:
      'Smoky party-style jollof rice slow-cooked in a fresh tomato and pepper base, served with fried plantain and coleslaw.',
  },
  {
    id: 2,
    name: 'Coconut Fried Rice',
    category: 'Mains',
    price: 4800,
    emoji: '🥥',
    image: '/images/dishes/coconut-fried-rice.jpg',
    spice: 1,
    popular: false,
    description:
      'Fragrant rice tossed with coconut milk, sweet corn, carrots and green beans, finished with grilled prawns.',
  },
  {
    id: 3,
    name: 'Ofada Rice & Ayamase',
    category: 'Mains',
    price: 5200,
    emoji: '🌶️',
    image: '/images/dishes/ofada-rice.jpg',
    spice: 3,
    popular: true,
    description:
      'Unpolished local ofada rice paired with a rich green pepper stew, assorted meat and boiled egg.',
  },
  {
    id: 4,
    name: 'Suya Skewers',
    category: 'Grills',
    price: 3500,
    emoji: '🍢',
    image: '/images/dishes/suya-skewers.jpg',
    spice: 2,
    popular: true,
    description:
      'Char-grilled beef skewers rubbed in house yaji spice, served with sliced onions, tomatoes and extra pepper.',
  },
  {
    id: 5,
    name: 'Peppered Chicken',
    category: 'Grills',
    price: 5000,
    emoji: '🍗',
    image: '/images/dishes/peppered-chicken.jpg',
    spice: 2,
    popular: false,
    description:
      'Crispy half chicken tossed in a fiery pepper glaze with a side of fried yam chips.',
  },
  {
    id: 6,
    name: 'Grilled Tilapia',
    category: 'Grills',
    price: 6500,
    emoji: '🐟',
    image: '/images/dishes/grilled-tilapia.jpg',
    spice: 1,
    popular: false,
    description:
      'Whole tilapia marinated in ginger, garlic and lime, grilled over open flame and served with dipping sauce.',
  },
  {
    id: 7,
    name: 'Puff Puff (6 pcs)',
    category: 'Small Chops',
    price: 1500,
    emoji: '🍩',
    image: '/images/dishes/puff-puff.jpg',
    spice: 0,
    popular: false,
    description:
      'Warm, golden dough balls dusted with sugar - the perfect sweet snack while you wait.',
  },
  {
    id: 8,
    name: 'Meat Pie',
    category: 'Small Chops',
    price: 1200,
    emoji: '🥧',
    image: '/images/dishes/meat-pie.jpg',
    spice: 1,
    popular: false,
    description:
      'Flaky pastry filled with seasoned minced beef, potatoes and carrots. Baked fresh every morning.',
  },
  {
    id: 9,
    name: 'Chin Chin',
    category: 'Small Chops',
    price: 1000,
    emoji: '🍪',
    image: '/images/dishes/chin-chin.jpg',
    spice: 0,
    popular: false,
    description:
      'Crunchy, lightly sweetened fried dough cubes with a hint of nutmeg - great with tea or a cold drink.',
  },
  {
    id: 10,
    name: 'Zobo Cooler',
    category: 'Drinks',
    price: 1800,
    emoji: '🍹',
    image: '/images/dishes/zobo-cooler.jpg',
    spice: 0,
    popular: true,
    description:
      'Chilled hibiscus drink infused with pineapple, ginger and cloves. Refreshing and naturally caffeine-free.',
  },
  {
    id: 11,
    name: 'Chapman',
    category: 'Drinks',
    price: 2000,
    emoji: '🍊',
    spice: 0,
    popular: false,
    description:
      'The classic Lagos mocktail - a fizzy mix of orange, lemon, grenadine and cucumber over ice.',
  },
  {
    id: 12,
    name: 'Fresh Mango Juice',
    category: 'Drinks',
    price: 2200,
    emoji: '🥭',
    spice: 0,
    popular: false,
    description:
      'Sweet ripe mangoes blended to order and served chilled, with no added sugar.',
  },
]

export const formatPrice = (amount) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount)

export default dishes
