// Deterministic demo catalogue: distinct products with unique photos across 7 departments.
export const categories = [
  'Coffee & Tea',
  'Kitchenware',
  'Home Goods',
  'Accessories',
  'Pantry',
  'Bath & Body',
  'Anime Collectibles',
];

export const categoryPhotos = [
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
];

const photoBank = [
  // Coffee & Tea (6 distinct)
  [
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
  ],
  // Kitchenware (6 distinct)
  [
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584990347449-a4649c002016?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80',
  ],
  // Home Goods (6 distinct)
  [
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=600&q=80',
  ],
  // Accessories (6 distinct)
  [
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
  ],
  // Pantry (6 distinct)
  [
    'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
  ],
  // Bath & Body (6 distinct)
  [
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80',
  ],
];

const names = [
  ['Ethiopian Yirgacheffe Beans', 'House Blend No. 4', 'Cold Brew Concentrate', 'Ceremonial Matcha Tin', 'Single-Origin Espresso', 'Chamomile Loose Leaf'],
  ['Stoneware Pour-over', 'Double Wall Carafe', 'Linen Tea Towels', 'Walnut Serving Board', 'Glass Storage Canister', 'Brass Measuring Spoons'],
  ['Cedar Desk Tray', 'Wool Throw Blanket', 'Ribbed Bud Vase', 'Oak Candle Holder', 'Linen Cushion Cover', 'Hand-poured Soy Candle'],
  ['Canvas Market Tote', 'Leather Key Loop', 'Woven Coaster Set', 'Minimalist Cardholder', 'Everyday Carry Pouch', 'Field Chronograph Watch'],
  ['Wildflower Honey Jar', 'Organic Rolled Oats', 'Dried Mango Slices', 'Almond Butter Smooth', 'Artisan Sourdough Loaf', 'Cold-Pressed Olive Oil'],
  ['Rosemary Hand Wash', 'Botanical Face Oil', 'Oat Milk Soap Bar', 'Citrus Hand Balm', 'Lavender Bath Soak', 'Cedarwood Body Serum'],
];

const baseProducts = [];
let idCounter = 1;
for (let c = 0; c < 6; c++) {
  for (let j = 0; j < 6; j++) {
    const price = [18, 34, 26, 22, 14, 20][c] + j * 4;
    const stock = [84, 36, 11, 0, 57, 22][(c + j) % 6] + j * 2;
    baseProducts.push({
      id: idCounter,
      name: names[c][j],
      sku: `SF-${String(200 + idCounter).padStart(4, '0')}`,
      category: categories[c],
      image: photoBank[c][j],
      price,
      cost: Math.round(price * 0.48),
      stock,
      min: [15, 8, 10, 6, 20, 12][c],
      supplier: ['Juniper & Co.', 'Northstar Supply', 'Form & Field', 'Kanso Trading'][(c + j) % 4],
      public: true,
      trend: Array.from({ length: 30 }, (_, k) => Math.max(0, stock + Math.round(Math.sin((k + idCounter) * 0.6) * 7 + k * 0.15))),
    });
    idCounter++;
  }
}

const animeItems = [
  { name: 'Totoro Ceramic Mug', price: 28, stock: 32, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80' },
  { name: 'Demon Slayer Tanjiro Figure', price: 58, stock: 14, image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80' },
  { name: 'Gojo Acrylic Desk Stand', price: 22, stock: 45, image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=600&q=80' },
  { name: 'One Piece Straw Hat Keychain', price: 16, stock: 60, image: 'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?auto=format&fit=crop&w=600&q=80' },
  { name: 'Survey Corps Canvas Tote', price: 30, stock: 9, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80' },
  { name: 'Pochita Desk Plushie', price: 26, stock: 24, image: 'https://images.unsplash.com/photo-1558679908-541bcf1249ff?auto=format&fit=crop&w=600&q=80' },
  { name: 'Naruto Akatsuki Desk Mat', price: 34, stock: 19, image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80' },
  { name: 'Spirited Away Enamel Pin Set', price: 18, stock: 50, image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80' },
].map((item, idx) => ({
  id: idCounter + idx,
  name: item.name,
  sku: `SF-${String(200 + idCounter + idx).padStart(4, '0')}`,
  category: 'Anime Collectibles',
  image: item.image,
  price: item.price,
  cost: Math.round(item.price * 0.45),
  stock: item.stock,
  min: 10,
  supplier: idx % 2 === 0 ? 'Kanso Trading' : 'Form & Field',
  public: true,
  trend: Array.from({ length: 30 }, (_, j) => Math.max(0, item.stock + Math.round(Math.sin(j * 0.5 + idx) * 5))),
}));

export const productsSeed = [...baseProducts, ...animeItems];

export const ordersSeed = [
  {
    id: 'MM-84921',
    customer: 'Aarav Mehta',
    date: 'Dec 09, 2026',
    status: 'Shipped',
    total: 92,
    tracking: 'SF-TRK-99210',
    items: [
      { id: 1, name: 'Ethiopian Yirgacheffe Beans', category: 'Coffee & Tea', price: 24, qty: 2 },
      { id: 7, name: 'Stoneware Pour-over', category: 'Kitchenware', price: 44, qty: 1 },
    ],
  },
  {
    id: 'MM-84810',
    customer: 'Elena Vance',
    date: 'Dec 08, 2026',
    status: 'Packed',
    total: 58,
    tracking: 'SF-TRK-99145',
    items: [
      { id: 38, name: 'Demon Slayer Tanjiro Figure', category: 'Anime Collectibles', price: 58, qty: 1 },
    ],
  },
];
