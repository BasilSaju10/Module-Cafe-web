/* =========================================================
   DATA — SHARED STATE, CATALOG, PRESETS & PRICE HELPERS
   ========================================================= */
window.VelvetCafe = window.VelvetCafe || {};

(function (VC) {
  'use strict';

  VC.PRODUCTS = [
    // COFFEE (4)
    {
      id: 'espresso',
      name: 'Classic Espresso',
      category: 'Coffee',
      price: 110,
      desc: 'Rich double shot crowned with golden velvety hazelnut crema.',
      bg: 'radial-gradient(circle at 30% 25%, #FAF0E6 0%, #E9D3BE 100%)',
      liquidStrong: '#381E12',
      liquidWeak: '#7D4E35',
      crema: '#C88D55',
      cupStyle: 'espresso',
    },
    {
      id: 'latte',
      name: 'Creamy Latte',
      category: 'Coffee',
      price: 150,
      desc: 'Silky micro-foam rosetta poured gently over fresh espresso.',
      bg: 'radial-gradient(circle at 30% 25%, #FCF6EE 0%, #ECDAC6 100%)',
      liquidStrong: '#8C5835',
      liquidWeak: '#C89E79',
      crema: '#F7EFE6',
      cupStyle: 'latte',
    },
    {
      id: 'cappuccino',
      name: 'Frothy Cappuccino',
      category: 'Coffee',
      price: 145,
      desc: 'Bold espresso balanced with domed milk froth & cocoa dust.',
      bg: 'radial-gradient(circle at 30% 25%, #F8EEE7 0%, #E5CFC0 100%)',
      liquidStrong: '#6C3F25',
      liquidWeak: '#B0805E',
      crema: '#F5EAE0',
      cupStyle: 'cappuccino',
    },
    {
      id: 'americano',
      name: 'Iced Americano',
      category: 'Coffee',
      price: 130,
      desc: 'Crisp chilled espresso swirled over crystal-clear ice cubes.',
      bg: 'radial-gradient(circle at 30% 25%, #F0F5F8 0%, #D4E1EA 100%)',
      liquidStrong: '#3D2114',
      liquidWeak: '#84593E',
      crema: '#C18B5B',
      cupStyle: 'iced-coffee',
    },

    // TEA (3)
    {
      id: 'masala-chai',
      name: 'Masala Chai Tea',
      category: 'Tea',
      price: 120,
      desc: 'Slow-simmered Assam tea brewed with milk, cardamom & spice.',
      bg: 'radial-gradient(circle at 30% 25%, #FDF2E6 0%, #EED4B8 100%)',
      liquidStrong: '#A86234',
      liquidWeak: '#D8A47B',
      crema: '#E6BC94',
      cupStyle: 'chai',
    },
    {
      id: 'matcha-tea',
      name: 'Matcha Green Tea',
      category: 'Tea',
      price: 165,
      desc: 'Ceremonial stone-ground Uji matcha whisked to velvet jade.',
      bg: 'radial-gradient(circle at 30% 25%, #EEF6EC 0%, #CFE1CB 100%)',
      liquidStrong: '#4D7C46',
      liquidWeak: '#8EB985',
      crema: '#B7D9AD',
      cupStyle: 'matcha',
    },
    {
      id: 'earl-grey',
      name: 'Earl Grey Tea',
      category: 'Tea',
      price: 115,
      desc: 'Amber black tea steeped with aromatic bergamot & lemon peel.',
      bg: 'radial-gradient(circle at 30% 25%, #F9EFF4 0%, #E4D0DC 100%)',
      liquidStrong: '#8E3D1E',
      liquidWeak: '#CC7E54',
      crema: '#E39A67',
      cupStyle: 'earl-grey',
    },

    // DRINKS (3)
    {
      id: 'hot-chocolate',
      name: 'Rich Hot Chocolate',
      category: 'Drinks',
      price: 160,
      desc: 'Melted Belgian dark cocoa topped with toasted marshmallows.',
      bg: 'radial-gradient(circle at 30% 25%, #F6EAE4 0%, #E0C5B8 100%)',
      liquidStrong: '#4B271A',
      liquidWeak: '#85533E',
      crema: '#FFF8F0',
      cupStyle: 'hot-choco',
    },
    {
      id: 'caramel-frappe',
      name: 'Caramel Frappe',
      category: 'Drinks',
      price: 185,
      desc: 'Velvety cold brew blended with whipped cream & salted caramel.',
      bg: 'radial-gradient(circle at 30% 25%, #FCF4E6 0%, #EEDAC0 100%)',
      liquidStrong: '#9A6234',
      liquidWeak: '#CFA379',
      crema: '#FFFDF9',
      cupStyle: 'frappe',
    },
    {
      id: 'berry-cooler',
      name: 'Berry Hibiscus Cooler',
      category: 'Drinks',
      price: 140,
      desc: 'Sparkling ruby hibiscus infusion with crushed berries & mint.',
      bg: 'radial-gradient(circle at 30% 25%, #FCECEF 0%, #EBCBD3 100%)',
      liquidStrong: '#A62D48',
      liquidWeak: '#D97288',
      crema: '#F7C1CE',
      cupStyle: 'berry',
    },

    // SNACKS (5)
    {
      id: 'butter-croissant',
      name: 'Butter Croissant',
      category: 'Snacks',
      price: 110,
      desc: 'Flaky laminated French pastry baked to a golden honey crisp.',
      bg: 'radial-gradient(circle at 30% 25%, #FDF5E8 0%, #EED7BA 100%)',
      liquidStrong: '#C57B35',
      liquidWeak: '#E6AF6B',
      crema: '#F8DFB8',
      cupStyle: 'croissant',
    },
    {
      id: 'choco-muffin',
      name: 'Double Choco Muffin',
      category: 'Snacks',
      price: 125,
      desc: 'Warm bakery cocoa muffin loaded with melting dark chocolate.',
      bg: 'radial-gradient(circle at 30% 25%, #F5EBE6 0%, #DFC8BD 100%)',
      liquidStrong: '#533124',
      liquidWeak: '#7B4E3C',
      crema: '#3A1F15',
      cupStyle: 'muffin',
    },
    {
      id: 'cinnamon-roll',
      name: 'Cinnamon Swirl Roll',
      category: 'Snacks',
      price: 135,
      desc: 'Soft spiced brioche spiral drizzled with vanilla cream glaze.',
      bg: 'radial-gradient(circle at 30% 25%, #FBF2E9 0%, #EAD2BF 100%)',
      liquidStrong: '#9E5B32',
      liquidWeak: '#CFA078',
      crema: '#FFFBF5',
      cupStyle: 'cinnamon',
    },
    {
      id: 'grilled-toastie',
      name: 'Grilled Cheese Toastie',
      category: 'Snacks',
      price: 155,
      desc: 'Golden sourdough grilled crisp with gooey melted cheddar & herbs.',
      bg: 'radial-gradient(circle at 30% 25%, #FCF4E2 0%, #EBDCBA 100%)',
      liquidStrong: '#C98A3C',
      liquidWeak: '#E9C46A',
      crema: '#F4A938',
      cupStyle: 'sandwich',
    },
    {
      id: 'berry-cheesecake',
      name: 'Blueberry Cheesecake',
      category: 'Snacks',
      price: 175,
      desc: 'Velvety baked cheesecake over biscuit crust with berry glaze.',
      bg: 'radial-gradient(circle at 30% 25%, #F5EFF8 0%, #DFD0E8 100%)',
      liquidStrong: '#63417A',
      liquidWeak: '#9D7BB5',
      crema: '#FFF7E8',
      cupStyle: 'cheesecake',
    },
  ];

  VC.CUSTOMIZER_MODES = {
    drink: {
      size: {
        label: 'Cup Size',
        options: [
          { value: 'Small', label: 'Small', delta: -20, tag: '-₹20' },
          { value: 'Medium', label: 'Medium', delta: 0, tag: '' },
          { value: 'Large', label: 'Large', delta: 30, tag: '+₹30' },
        ],
      },
      sugar: {
        label: 'Sweetness',
        options: [
          { value: 'Sugar', label: 'Sugar', delta: 0 },
          { value: 'No Sugar', label: 'No Sugar', delta: 0 },
        ],
      },
      strength: {
        label: 'Brew Strength',
        options: [
          { value: 'Strong', label: 'Strong', delta: 0 },
          { value: 'Weak', label: 'Weak (Mild)', delta: 0 },
        ],
      },
      flavor: {
        label: 'Flavor Infusion',
        options: [
          { value: 'Classic', label: 'Classic', delta: 0 },
          { value: 'Cardamom', label: 'Cardamom', delta: 15 },
          { value: 'Ginger', label: 'Ginger', delta: 15 },
          { value: 'Vanilla', label: 'Vanilla', delta: 15 },
          { value: 'Caramel', label: 'Caramel', delta: 15 },
          { value: 'Mint', label: 'Mint', delta: 15 },
        ],
      },
    },
    snack: {
      size: {
        label: 'Portion Size',
        options: [
          { value: 'Single', label: 'Single', delta: 0, tag: '' },
          { value: 'Duo', label: 'Duo Pack', delta: 85, tag: '+₹85' },
          { value: 'Box (4)', label: 'Café Box', delta: 220, tag: '+₹220' },
        ],
      },
      sugar: {
        label: 'Serving Style',
        options: [
          { value: 'Oven Warmed', label: 'Oven Warmed', delta: 0 },
          { value: 'Room Temp', label: 'Room Temp', delta: 0 },
        ],
      },
      strength: {
        label: 'Bake Texture',
        options: [
          { value: 'Extra Crisp', label: 'Extra Crisp', delta: 0 },
          { value: 'Soft & Tender', label: 'Soft & Tender', delta: 0 },
        ],
      },
      flavor: {
        label: 'Drizzle / Side Dip',
        options: [
          { value: 'Classic', label: 'Classic', delta: 0 },
          { value: 'Honey Butter', label: 'Honey Butter', delta: 20 },
          { value: 'Choco Drizzle', label: 'Choco Drizzle', delta: 25 },
          { value: 'Salted Caramel', label: 'Salted Caramel', delta: 25 },
          { value: 'Berry Compote', label: 'Berry Compote', delta: 25 },
          { value: 'Herb Garlic', label: 'Herb Garlic', delta: 20 },
        ],
      },
    },
  };

  VC.RATING_LABELS = {
    1: 'We can do better! 1/5',
    2: 'Thanks for telling us — 2/5',
    3: 'Glad you liked it! 3/5',
    4: 'Loved your brew! 4/5',
    5: 'Pure café bliss! 5/5',
  };

  VC.state = {
    selectedProduct: VC.PRODUCTS.find((p) => p.id === 'masala-chai'),
    mode: 'drink',
    custom: {
      size: 'Medium',
      sugar: 'Sugar',
      strength: 'Strong',
      flavor: 'Classic',
    },
    spinToggle: false,
    filter: 'all',
    bill: [],
    tipEnabled: false,
    tipAmount: 20,
    paymentMethod: 'upi',
    orderCounter: 408,
    isOrdering: false,
    feedbackRating: 0,
    feedbackTimers: [],
  };

  VC.calculateCustomPrice = function (product, opts) {
    const mode = product.category === 'Snacks' ? 'snack' : 'drink';
    const cfg = VC.CUSTOMIZER_MODES[mode];
    let price = product.price;
    ['size', 'sugar', 'strength', 'flavor'].forEach((key) => {
      const match = cfg[key].options.find((o) => o.value === opts[key]);
      if (match && match.delta) price += match.delta;
    });
    return price;
  };

  VC.getTotalsBreakdown = function () {
    const subtotal = VC.state.bill.reduce((sum, i) => sum + i.price, 0);
    const tax = Math.round(subtotal * 0.05);
    const tip = VC.state.tipEnabled ? VC.state.tipAmount : 0;
    return { subtotal, tax, tip, grandTotal: subtotal + tax + tip };
  };
})(window.VelvetCafe);