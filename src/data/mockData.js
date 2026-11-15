export const INITIAL_STALLS = [
  {
    id: 'buttys',
    name: "Butty's",
    tagline: 'Juicy Gourmet Burgers, Smashed Patties & Baps',
    category: 'Burgers & Baps',
    cuisineTag: 'Gourmet Burgers & Shakes',
    counterNumber: 'Counter 1',
    rating: 4.8,
    reviewsCount: 342,
    baseWait: 12,
    openTime: '10:00 AM - 10:00 PM',
    menu: [
      {
        id: 'bt-1',
        name: 'Classic Cheeseburger Bap',
        price: 149,
        prepTime: 6,
        category: 'Burgers',
        veg: false,
        bestseller: true,
        desc: 'Char-grilled beef patty, aged cheddar, pickles, grilled onion rings & signature butty sauce in a toasted brioche bap.'
      },
      {
        id: 'bt-2',
        name: 'Crispy Fried Chicken Butty',
        price: 169,
        prepTime: 7,
        category: 'Burgers',
        veg: false,
        bestseller: true,
        desc: 'Buttermilk fried chicken breast, crunchy iceberg lettuce, spicy chipotle mayo in a soft seeded roll.'
      },
      {
        id: 'bt-3',
        name: 'Truffle Mushroom Smashed Burger',
        price: 179,
        prepTime: 8,
        category: 'Burgers',
        veg: true,
        bestseller: false,
        desc: 'Portobello mushroom patty, caramelized balsamic onions, Swiss cheese, and fragrant black truffle glaze.'
      },
      {
        id: 'bt-4',
        name: 'Crispy Golden Onion Rings',
        price: 99,
        prepTime: 4,
        category: 'Sides',
        veg: true,
        bestseller: false,
        desc: 'Beer-battered jumbo sweet onion rings with homemade garlic ranch dip.'
      },
      {
        id: 'bt-5',
        name: 'Vanilla Malt Thick Shake',
        price: 119,
        prepTime: 2,
        category: 'Drinks',
        veg: true,
        bestseller: true,
        desc: 'Creamy hand-spun Madagascar vanilla shake with malted milk crumbs and whipped cream.'
      }
    ]
  },
  {
    id: 'evergreen',
    name: 'Evergreen',
    tagline: 'Fresh Organic Salads, Protein Bowls & Smoothies',
    category: 'Healthy & Greens',
    cuisineTag: 'Farm-Fresh Healthy Eats',
    counterNumber: 'Counter 2',
    rating: 4.9,
    reviewsCount: 420,
    baseWait: 8,
    openTime: '9:00 AM - 9:30 PM',
    menu: [
      {
        id: 'eg-1',
        name: 'Mediterranean Quinoa Salad',
        price: 159,
        prepTime: 4,
        category: 'Salads',
        veg: true,
        bestseller: true,
        desc: 'Organic tri-color quinoa, cherry tomatoes, kalamata olives, crisp cucumbers, feta cheese, and lemon-oregano vinaigrette.'
      },
      {
        id: 'eg-2',
        name: 'Grilled Paneer Protein Bowl',
        price: 179,
        prepTime: 6,
        category: 'Bowls',
        veg: true,
        bestseller: true,
        desc: 'Herb-grilled cottage cheese on brown rice, roasted sweet corn, edamame, and tahini herb dressing.'
      },
      {
        id: 'eg-3',
        name: 'Smashed Avocado & Greens Toast',
        price: 139,
        prepTime: 4,
        category: 'Toast',
        veg: true,
        bestseller: false,
        desc: 'Hass avocado mash on toasted multigrain sourdough, microgreens, chili flakes, and hemp seeds.'
      },
      {
        id: 'eg-4',
        name: 'Cold-Pressed Green Detox Juice',
        price: 99,
        prepTime: 2,
        category: 'Drinks',
        veg: true,
        bestseller: false,
        desc: 'Fresh green apple, cucumber, celery, baby spinach, ginger, and Meyer lemon.'
      },
      {
        id: 'eg-5',
        name: 'Wild Berry Chia Acai Bowl',
        price: 149,
        prepTime: 3,
        category: 'Bowls',
        veg: true,
        bestseller: true,
        desc: 'Chilled acai purée topped with fresh strawberries, blueberries, roasted granola, and organic chia seeds.'
      }
    ]
  },
  {
    id: 'loaded-fries',
    name: 'Loaded fries',
    tagline: 'Over-The-Top Loaded Fries, Gravy & Melted Cheese',
    category: 'Fries & Finger Food',
    cuisineTag: 'Gourmet Fries & Loaded Tots',
    counterNumber: 'Counter 3',
    rating: 4.7,
    reviewsCount: 512,
    baseWait: 10,
    openTime: '11:00 AM - 11:00 PM',
    menu: [
      {
        id: 'lf-1',
        name: 'Cheesy Jalapeño Bacon Fries',
        price: 149,
        prepTime: 5,
        category: 'Loaded Fries',
        veg: false,
        bestseller: true,
        desc: 'Skin-on Russet fries smothered in warm cheddar cheese sauce, crispy bacon bits, sliced jalapeños, and scallions.'
      },
      {
        id: 'lf-2',
        name: 'Butter Chicken Loaded Fries',
        price: 169,
        prepTime: 6,
        category: 'Loaded Fries',
        veg: false,
        bestseller: true,
        desc: 'Hot golden fries drenched in rich makhani butter chicken gravy, cheese curd, and fresh coriander.'
      },
      {
        id: 'lf-3',
        name: 'Truffle Parmesan Potato Wedges',
        price: 129,
        prepTime: 5,
        category: 'Sides',
        veg: true,
        bestseller: false,
        desc: 'Chunky roasted potato wedges tossed in white truffle oil, grated aged parmesan, and cracked black pepper.'
      },
      {
        id: 'lf-4',
        name: 'Crispy Tater Tots Supreme',
        price: 119,
        prepTime: 4,
        category: 'Sides',
        veg: true,
        bestseller: false,
        desc: 'Golden fried bite-sized tots topped with sour cream, nacho cheese sauce, pico de gallo, and pickled jalapeños.'
      },
      {
        id: 'lf-5',
        name: 'Sparkling Iced Peach Tea',
        price: 79,
        prepTime: 2,
        category: 'Drinks',
        veg: true,
        bestseller: false,
        desc: 'Brewed Ceylon black tea with orchard peach nectar, sparkling bubbles, and fresh mint sprig.'
      }
    ]
  },
  {
    id: 'google-food',
    name: 'Google food',
    tagline: 'Tech-Campus Gourmet Bowls & Chef Specials',
    category: 'Global Cafeteria',
    cuisineTag: 'International Tech Cafeteria',
    counterNumber: 'Counter 4',
    rating: 4.9,
    reviewsCount: 689,
    baseWait: 14,
    openTime: '8:00 AM - 10:00 PM',
    menu: [
      {
        id: 'gf-1',
        name: "Sundar's Special Biryani Bowl",
        price: 189,
        prepTime: 6,
        category: 'Bowls',
        veg: true,
        bestseller: true,
        desc: 'Aromatic basmati rice cooked with saffron, caramelized onions, marinated paneer, served with mint raita & salan.'
      },
      {
        id: 'gf-2',
        name: 'Silicon Valley Tonkotsu-Style Ramen',
        price: 179,
        prepTime: 7,
        category: 'Bowls',
        veg: false,
        bestseller: true,
        desc: 'Rich umami broth with chewy wheat noodles, braised chicken slices, nori seaweed, soft egg, and scallions.'
      },
      {
        id: 'gf-3',
        name: 'California Veggie Crunch Roll (8 pcs)',
        price: 139,
        prepTime: 5,
        category: 'Rolls',
        veg: true,
        bestseller: false,
        desc: 'Rolled sushi with ripe avocado, cucumber matchsticks, tempura crunch flakes, and sweet unagi drizzle.'
      },
      {
        id: 'gf-4',
        name: 'Zero-Sugar Nitro Cold Brew',
        price: 99,
        prepTime: 2,
        category: 'Drinks',
        veg: true,
        bestseller: true,
        desc: 'Single-origin Ethiopian coffee beans cold-steeped for 20 hours and infused with nitrogen for a velvety foam head.'
      },
      {
        id: 'gf-5',
        name: 'Dark Chocolate Energy Truffles (3 pcs)',
        price: 89,
        prepTime: 1,
        category: 'Desserts',
        veg: true,
        bestseller: false,
        desc: '70% dark Belgian cocoa bites packed with roasted almonds, Medjool dates, and sea salt flakes.'
      }
    ]
  },
  {
    id: 'subway',
    name: 'Subway',
    tagline: 'Freshly Baked Bread, Custom Subs & Cookies',
    category: 'Subs & Sandwiches',
    cuisineTag: 'Fresh Subs & Salads',
    counterNumber: 'Counter 5',
    rating: 4.6,
    reviewsCount: 478,
    baseWait: 7,
    openTime: '9:00 AM - 10:30 PM',
    menu: [
      {
        id: 'sw-1',
        name: 'Paneer Tikka 6-Inch Sub',
        price: 169,
        prepTime: 4,
        category: 'Subs',
        veg: true,
        bestseller: true,
        desc: 'Tandoori marinated paneer cubes on freshly toasted parmesan oregano bread, loaded with fresh garden veggies and southwest chipotle sauce.'
      },
      {
        id: 'sw-2',
        name: 'Roasted Chicken Footlong Sub',
        price: 279,
        prepTime: 6,
        category: 'Subs',
        veg: false,
        bestseller: true,
        desc: 'Tender oven-roasted chicken breast strips, melted cheddar cheese, crisp lettuce, tomatoes, and honey mustard sauce.'
      },
      {
        id: 'sw-3',
        name: 'Veggie Delite 6-Inch Sub',
        price: 139,
        prepTime: 3,
        category: 'Subs',
        veg: true,
        bestseller: false,
        desc: 'Crisp green capsicum, cucumbers, red onions, tomatoes, and olives with sweet onion drizzle on multigrain bread.'
      },
      {
        id: 'sw-4',
        name: 'Double Chocolate Chip Soft Cookie',
        price: 49,
        prepTime: 1,
        category: 'Desserts',
        veg: true,
        bestseller: true,
        desc: 'Chewy, freshly baked warm chocolate cookie packed with melted chocolate chunks.'
      },
      {
        id: 'sw-5',
        name: 'Iced Fountain Drink (Refillable)',
        price: 59,
        prepTime: 1,
        category: 'Drinks',
        veg: true,
        bestseller: false,
        desc: 'Choice of chilled fountain soda with crisp ice.'
      }
    ]
  },
  {
    id: 'dominos',
    name: 'Dominos',
    tagline: 'Hot Cheesy Pizzas, Garlic Breads & Choco Lava',
    category: 'Pizza & Breads',
    cuisineTag: 'Pizzas & Cheesy Breads',
    counterNumber: 'Counter 6',
    rating: 4.8,
    reviewsCount: 820,
    baseWait: 18,
    openTime: '10:30 AM - 11:30 PM',
    menu: [
      {
        id: 'dm-1',
        name: 'Farmhouse Veggie Feast Pizza (10")',
        price: 229,
        prepTime: 10,
        category: 'Pizza',
        veg: true,
        bestseller: true,
        desc: 'Classic hand-tossed crust topped with crisp capsicum, ripe tomatoes, juicy mushrooms, and golden corn over 100% mozzarella.'
      },
      {
        id: 'dm-2',
        name: 'Pepper Barbecue Chicken Pizza (10")',
        price: 279,
        prepTime: 12,
        category: 'Pizza',
        veg: false,
        bestseller: true,
        desc: 'Succulent barbecue chicken, red onions, and hot green pepper slices layered over hot bubbling mozzarella.'
      },
      {
        id: 'dm-3',
        name: 'Stuffed Cheesy Garlic Bread',
        price: 139,
        prepTime: 5,
        category: 'Sides',
        veg: true,
        bestseller: true,
        desc: 'Freshly baked buttery breadsticks stuffed with molten mozzarella, sweet corn, and tangy jalapeños with cheesy dip.'
      },
      {
        id: 'dm-4',
        name: 'Molten Choco Lava Cake',
        price: 99,
        prepTime: 3,
        category: 'Desserts',
        veg: true,
        bestseller: true,
        desc: 'Warm chocolate cake with a molten chocolate center that oozes with every spoonful.'
      },
      {
        id: 'dm-5',
        name: 'Chilled Cola Can (330ml)',
        price: 45,
        prepTime: 1,
        category: 'Drinks',
        veg: true,
        bestseller: false,
        desc: 'Crisp cold refreshing cola served with paper cup.'
      }
    ]
  },
  {
    id: 'irani-chai-house',
    name: 'Irani chai house',
    tagline: 'Traditional Dum Chai, Warm Bun Maska & Osmania Biscuits',
    category: 'Chai & Heritage Bakery',
    cuisineTag: 'Heritage Irani Cafe',
    counterNumber: 'Counter 7',
    rating: 4.9,
    reviewsCount: 630,
    baseWait: 5,
    openTime: '7:30 AM - 10:00 PM',
    menu: [
      {
        id: 'ic-1',
        name: 'Special Irani Dum Chai',
        price: 25,
        prepTime: 2,
        category: 'Chai',
        veg: true,
        bestseller: true,
        desc: 'Slow-brewed rich decoction blended with creamy reduced milk and cardamom aroma, served piping hot.'
      },
      {
        id: 'ic-2',
        name: 'Butter-Toasted Bun Maska',
        price: 45,
        prepTime: 2,
        category: 'Bakery',
        veg: true,
        bestseller: true,
        desc: 'Pillow-soft fresh bun sliced and generously slathered with salted butter and sweet tutti frutti.'
      },
      {
        id: 'ic-3',
        name: 'Osmania Biscuits (4 pcs)',
        price: 35,
        prepTime: 1,
        category: 'Bakery',
        veg: true,
        bestseller: true,
        desc: 'Authentic Hyderabadi sweet-and-salty shortbread cookies, the quintessential companion for hot chai.'
      },
      {
        id: 'ic-4',
        name: 'Mutton Keema Pav with Lemon',
        price: 149,
        prepTime: 5,
        category: 'Snacks',
        veg: false,
        bestseller: true,
        desc: 'Slow-braised spiced minced meat served with two buttered soft pav rolls, onion rings, and lime wedge.'
      },
      {
        id: 'ic-5',
        name: 'Crispy Irani Onion Samosa (2 pcs)',
        price: 40,
        prepTime: 3,
        category: 'Snacks',
        veg: true,
        bestseller: false,
        desc: 'Thin crisp pastry pockets filled with spiced shallots, poha, and green chilies with mint chutney.'
      }
    ]
  },
  {
    id: 'slice-of-life',
    name: 'Slice of Life',
    tagline: 'Artisan Pastries, Warm Waffles & Espresso',
    category: 'Bakery & Cafe',
    cuisineTag: 'European Bakery & Cafe',
    counterNumber: 'Counter 8',
    rating: 4.8,
    reviewsCount: 395,
    baseWait: 9,
    openTime: '9:00 AM - 10:30 PM',
    menu: [
      {
        id: 'sl-1',
        name: 'Nutella Belgian Waffle',
        price: 139,
        prepTime: 5,
        category: 'Waffles',
        veg: true,
        bestseller: true,
        desc: 'Freshly baked golden waffle drizzled with warm hazelnut Nutella, banana slices, and toasted almond flakes.'
      },
      {
        id: 'sl-2',
        name: 'Blueberry Glazed Cheesecake Slice',
        price: 159,
        prepTime: 2,
        category: 'Cakes',
        veg: true,
        bestseller: true,
        desc: 'New York style velvety cream cheese on a buttery graham crust, crowned with wild blueberry compote.'
      },
      {
        id: 'sl-3',
        name: 'Warm Chocolate Flaky Croissant',
        price: 99,
        prepTime: 3,
        category: 'Pastries',
        veg: true,
        bestseller: false,
        desc: 'French butter croissant layered with 54% dark chocolate batons, warmed to order.'
      },
      {
        id: 'sl-4',
        name: 'Iced Caramel Cloud Macchiato',
        price: 129,
        prepTime: 2,
        category: 'Coffee',
        veg: true,
        bestseller: true,
        desc: 'Cold espresso poured over vanilla milk, crowned with cold foam and buttery caramel drizzle.'
      },
      {
        id: 'sl-5',
        name: 'Red Velvet Cream Cheese Cupcake',
        price: 79,
        prepTime: 1,
        category: 'Pastries',
        veg: true,
        bestseller: false,
        desc: 'Moist cocoa-buttermilk red sponge topped with piped silky cream cheese frosting.'
      }
    ]
  },
  {
    id: 'masaledaar',
    name: 'Masaledaar',
    tagline: 'Rich Butter Chicken, Dal Makhani & Garlic Naan',
    category: 'North Indian',
    cuisineTag: 'Authentic Punjabi & Mughlai',
    counterNumber: 'Counter 9',
    rating: 4.8,
    reviewsCount: 570,
    baseWait: 16,
    openTime: '11:00 AM - 10:30 PM',
    menu: [
      {
        id: 'ms-1',
        name: 'Butter Chicken & Butter Naan Combo',
        price: 239,
        prepTime: 8,
        category: 'Combos',
        veg: false,
        bestseller: true,
        desc: 'Tender tandoor-roasted chicken in a rich, buttery tomato gravy scented with fenugreek, served with hot butter naan.'
      },
      {
        id: 'ms-2',
        name: 'Dal Makhani & Jeera Rice Thali',
        price: 189,
        prepTime: 6,
        category: 'Thali',
        veg: true,
        bestseller: true,
        desc: 'Black lentils slow-cooked overnight with white butter and cream, paired with fragrant cumin rice and pickled salad.'
      },
      {
        id: 'ms-3',
        name: 'Paneer Butter Masala Thali',
        price: 199,
        prepTime: 7,
        category: 'Thali',
        veg: true,
        bestseller: false,
        desc: 'Succulent cottage cheese cubes simmered in creamy satin gravy, served with 2 tandoori rotis, dal, and salad.'
      },
      {
        id: 'ms-4',
        name: 'Tandoori Chicken Tikka (6 pcs)',
        price: 179,
        prepTime: 7,
        category: 'Tandoor',
        veg: false,
        bestseller: true,
        desc: 'Smoky, charred boneless chicken chunks marinated in mustard oil, Kashmiri chili, and hung curd.'
      },
      {
        id: 'ms-5',
        name: 'Sweet Punjabi Malai Lassi',
        price: 69,
        prepTime: 2,
        category: 'Drinks',
        veg: true,
        bestseller: false,
        desc: 'Thick churned whole-milk yogurt flavored with green cardamom and crowned with clotted malai.'
      }
    ]
  },
  {
    id: 'food-junction',
    name: 'Food junction',
    tagline: 'Wok Noodles, Fried Rice, Kathi Rolls & Street Combos',
    category: 'Multi-Cuisine Street',
    cuisineTag: 'Pan-Asian & Street Favorites',
    counterNumber: 'Counter 10',
    rating: 4.7,
    reviewsCount: 460,
    baseWait: 11,
    openTime: '10:00 AM - 11:00 PM',
    menu: [
      {
        id: 'fj-1',
        name: 'Schezwan Egg Fried Rice Box',
        price: 139,
        prepTime: 5,
        category: 'Rice & Noodles',
        veg: false,
        bestseller: true,
        desc: 'Wok-tossed aromatic rice with scrambled farm eggs, spring onions, and spicy homemade schezwan sauce.'
      },
      {
        id: 'fj-2',
        name: 'Veg Manchurian Gravy with Hakka Noodles',
        price: 159,
        prepTime: 6,
        category: 'Combos',
        veg: true,
        bestseller: true,
        desc: 'Crispy vegetable dumplings in savory soy-garlic gravy paired with tossed garlic noodles.'
      },
      {
        id: 'fj-3',
        name: 'Double Egg Paneer Kathi Roll',
        price: 119,
        prepTime: 4,
        category: 'Rolls',
        veg: false,
        bestseller: true,
        desc: 'Flaky paratha layered with beaten egg, stuffed with spiced grilled paneer, onions, and tangy mint dip.'
      },
      {
        id: 'fj-4',
        name: 'Crispy Honey Chili Potato',
        price: 109,
        prepTime: 5,
        category: 'Appetizers',
        veg: true,
        bestseller: false,
        desc: 'Fried crispy potato fingers glazed in spicy sweet chili honey sauce with toasted white sesame.'
      },
      {
        id: 'fj-5',
        name: 'Mango Thums Up Spicy Float',
        price: 79,
        prepTime: 2,
        category: 'Drinks',
        veg: true,
        bestseller: false,
        desc: 'Chilled Thums Up poured over mango puree with a dash of chatpata masala and lime.'
      }
    ]
  }
];

export const INITIAL_ORDERS = [
  {
    id: 'ord-101',
    token: '101',
    stallId: 'dominos',
    stallName: 'Dominos',
    counterNumber: 'Counter 6',
    studentName: 'Maya Patel',
    studentId: 'CS-2024-12',
    status: 'preparing',
    items: [
      { id: 'dm-1', name: 'Farmhouse Veggie Feast Pizza (10")', quantity: 1, prepTime: 10, price: 229 }
    ],
    totalAmount: 229,
    paymentStatus: 'paid',
    paymentMethod: 'Campus Meal Card',
    transactionId: 'TXN-9102-CAMPUS',
    algorithmicPrepTime: 10,
    confirmedWaitMinutes: 12,
    createdAt: Date.now() - 6 * 60 * 1000,
    confirmedAt: Date.now() - 5 * 60 * 1000,
    readyAt: null,
    completedAt: null,
    notes: 'Extra crispy crust'
  },
  {
    id: 'ord-102',
    token: '102',
    stallId: 'dominos',
    stallName: 'Dominos',
    counterNumber: 'Counter 6',
    studentName: 'Jordan Smith',
    studentId: 'EE-2023-45',
    status: 'new',
    items: [
      { id: 'dm-3', name: 'Stuffed Cheesy Garlic Bread', quantity: 1, prepTime: 5, price: 139 },
      { id: 'dm-4', name: 'Molten Choco Lava Cake', quantity: 1, prepTime: 3, price: 99 }
    ],
    totalAmount: 238,
    paymentStatus: 'paid',
    paymentMethod: 'UPI / GPay',
    transactionId: 'TXN-9103-UPI',
    algorithmicPrepTime: 7,
    confirmedWaitMinutes: null,
    createdAt: Date.now() - 2 * 60 * 1000,
    confirmedAt: null,
    readyAt: null,
    completedAt: null,
    notes: 'Warm lava cake'
  },
  {
    id: 'ord-201',
    token: '201',
    stallId: 'buttys',
    stallName: "Butty's",
    counterNumber: 'Counter 1',
    studentName: 'Liam Chen',
    studentId: 'ME-2025-09',
    status: 'preparing',
    items: [
      { id: 'bt-1', name: 'Classic Cheeseburger Bap', quantity: 1, prepTime: 6, price: 149 },
      { id: 'bt-4', name: 'Crispy Golden Onion Rings', quantity: 1, prepTime: 4, price: 99 }
    ],
    totalAmount: 248,
    paymentStatus: 'paid',
    paymentMethod: 'Campus Meal Card',
    transactionId: 'TXN-9104-CAMPUS',
    algorithmicPrepTime: 8,
    confirmedWaitMinutes: 10,
    createdAt: Date.now() - 7 * 60 * 1000,
    confirmedAt: Date.now() - 6 * 60 * 1000,
    readyAt: null,
    completedAt: null,
    notes: 'Extra burger sauce'
  },
  {
    id: 'ord-312',
    token: '312',
    stallId: 'irani-chai-house',
    stallName: 'Irani chai house',
    counterNumber: 'Counter 7',
    studentName: 'Dev Sharma',
    studentId: 'MATH-2023-11',
    status: 'ready',
    items: [
      { id: 'ic-1', name: 'Special Irani Dum Chai', quantity: 2, prepTime: 2, price: 50 },
      { id: 'ic-2', name: 'Butter-Toasted Bun Maska', quantity: 1, prepTime: 2, price: 45 }
    ],
    totalAmount: 95,
    paymentStatus: 'paid',
    paymentMethod: 'Campus Meal Card',
    transactionId: 'TXN-9106-CAMPUS',
    algorithmicPrepTime: 4,
    confirmedWaitMinutes: 5,
    createdAt: Date.now() - 8 * 60 * 1000,
    confirmedAt: Date.now() - 7 * 60 * 1000,
    readyAt: Date.now() - 1 * 60 * 1000,
    completedAt: null,
    notes: 'Hot chai with bun maska'
  },
  {
    id: 'ord-401',
    token: '401',
    stallId: 'masaledaar',
    stallName: 'Masaledaar',
    counterNumber: 'Counter 9',
    studentName: 'Alex Rivera',
    studentId: 'CS-2024-88',
    status: 'preparing',
    items: [
      { id: 'ms-2', name: 'Dal Makhani & Jeera Rice Thali', quantity: 1, prepTime: 6, price: 189 },
      { id: 'ms-5', name: 'Sweet Punjabi Malai Lassi', quantity: 1, prepTime: 2, price: 69 }
    ],
    totalAmount: 258,
    paymentStatus: 'paid',
    paymentMethod: 'Campus Meal Card',
    transactionId: 'TXN-9107-CAMPUS',
    algorithmicPrepTime: 8,
    confirmedWaitMinutes: 8,
    createdAt: Date.now() - 4 * 60 * 1000,
    confirmedAt: Date.now() - 3 * 60 * 1000,
    readyAt: null,
    completedAt: null,
    notes: 'Freshly churned lassi'
  },
  {
    id: 'ord-088',
    token: '088',
    stallId: 'subway',
    stallName: 'Subway',
    counterNumber: 'Counter 5',
    studentName: 'Alex Rivera',
    studentId: 'CS-2024-88',
    status: 'completed',
    items: [
      { id: 'sw-1', name: 'Paneer Tikka 6-Inch Sub', quantity: 1, prepTime: 4, price: 169 },
      { id: 'sw-4', name: 'Double Chocolate Chip Soft Cookie', quantity: 1, prepTime: 1, price: 49 }
    ],
    totalAmount: 218,
    paymentStatus: 'paid',
    paymentMethod: 'Campus Meal Card',
    transactionId: 'TXN-8821-CAMPUS',
    algorithmicPrepTime: 5,
    confirmedWaitMinutes: 6,
    createdAt: Date.now() - 3.5 * 3600 * 1000,
    confirmedAt: Date.now() - 3.4 * 3600 * 1000,
    readyAt: Date.now() - 3.2 * 3600 * 1000,
    completedAt: Date.now() - 3.0 * 3600 * 1000,
    notes: 'Southwest chipotle dressing'
  },
  {
    id: 'ord-042',
    token: '042',
    stallId: 'loaded-fries',
    stallName: 'Loaded fries',
    counterNumber: 'Counter 3',
    studentName: 'Alex Rivera',
    studentId: 'CS-2024-88',
    status: 'completed',
    items: [
      { id: 'lf-1', name: 'Cheesy Jalapeño Bacon Fries', quantity: 1, prepTime: 5, price: 149 },
      { id: 'lf-5', name: 'Sparkling Iced Peach Tea', quantity: 1, prepTime: 2, price: 79 }
    ],
    totalAmount: 228,
    paymentStatus: 'paid',
    paymentMethod: 'UPI / GPay',
    transactionId: 'TXN-7734-UPI',
    algorithmicPrepTime: 7,
    confirmedWaitMinutes: 8,
    createdAt: Date.now() - 25 * 3600 * 1000,
    confirmedAt: Date.now() - 24.8 * 3600 * 1000,
    readyAt: Date.now() - 24.5 * 3600 * 1000,
    completedAt: Date.now() - 24.3 * 3600 * 1000,
    notes: 'Extra cheese sauce'
  }
];
