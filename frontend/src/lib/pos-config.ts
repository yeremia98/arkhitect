export interface ProductSize {
  label: string
  price: number
}

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: string
  image: string
  badge?: { label: string; variant: "flash" | "new" | "recommended" | "promo" }
  sizes?: ProductSize[]
}

export interface Category {
  id: string
  label: string
  emoji: string
}

export interface OrderType {
  id: string
  label: string
  icon: string
}

export interface PaymentMethod {
  id: string
  label: string
  icon: string
  desc: string
}

export interface TaxConfig {
  label: string
  rate: number // 0.11 = 11%
}

export interface BusinessConfig {
  slug: string
  name: string
  logo: string
  currency: string
  locale: string
  tax: TaxConfig | null
  orderTypes: OrderType[]
  paymentMethods: PaymentMethod[]
  quickCashAmounts: number[]
  categories: Category[]
  products: Product[]
}

// ─── Presets ─────────────────────────────────────────

const cafeProducts: Product[] = [
  { id: "P001", name: "Espresso", price: 25000, originalPrice: 32000, category: "kopi", image: "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "P002", name: "Caffe Latte", price: 35000, category: "kopi", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=300&h=300&fit=crop", sizes: [{ label: "S", price: 32000 }, { label: "M", price: 35000 }, { label: "L", price: 40000 }] },
  { id: "P003", name: "Cappuccino", price: 35000, category: "kopi", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=300&h=300&fit=crop", sizes: [{ label: "S", price: 32000 }, { label: "M", price: 35000 }, { label: "L", price: 40000 }] },
  { id: "P004", name: "Caramel Macchiato", price: 42000, category: "kopi", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=300&h=300&fit=crop", badge: { label: "New", variant: "new" }, sizes: [{ label: "S", price: 38000 }, { label: "M", price: 42000 }, { label: "L", price: 48000 }] },
  { id: "P005", name: "Cold Brew", price: 38000, category: "kopi", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=300&h=300&fit=crop", badge: { label: "Rekomendasi", variant: "recommended" }, sizes: [{ label: "S", price: 35000 }, { label: "M", price: 38000 }, { label: "L", price: 43000 }] },
  { id: "P006", name: "Affogato", price: 40000, category: "kopi", image: "https://images.unsplash.com/photo-1579954115545-e9558f6041c1?w=300&h=300&fit=crop", badge: { label: "Flash Sale", variant: "flash" } },
  { id: "P007", name: "Matcha Latte", price: 38000, category: "non-kopi", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=300&h=300&fit=crop", badge: { label: "New", variant: "new" } },
  { id: "P008", name: "Chocolate Frappe", price: 42000, category: "non-kopi", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=300&fit=crop" },
  { id: "P009", name: "Mango Smoothie", price: 35000, originalPrice: 45000, category: "non-kopi", image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "P010", name: "Lemon Tea", price: 20000, category: "non-kopi", image: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=300&h=300&fit=crop" },
  { id: "P011", name: "Croissant", price: 28000, category: "pastry", image: "https://images.unsplash.com/photo-1555507036-ab1f4038028a?w=300&h=300&fit=crop", badge: { label: "Flash Sale", variant: "flash" } },
  { id: "P012", name: "Danish Pastry", price: 30000, category: "pastry", image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=300&h=300&fit=crop" },
  { id: "P013", name: "Banana Bread", price: 25000, category: "pastry", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=300&h=300&fit=crop", badge: { label: "Rekomendasi", variant: "recommended" } },
  { id: "P014", name: "Cinnamon Roll", price: 32000, originalPrice: 40000, category: "pastry", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "P015", name: "Sandwich Smoked Beef", price: 38000, category: "makanan", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=300&h=300&fit=crop" },
  { id: "P016", name: "Tuna Melt Sandwich", price: 35000, category: "makanan", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=300&fit=crop", badge: { label: "Rekomendasi", variant: "recommended" } },
  { id: "P017", name: "Caesar Salad", price: 32000, originalPrice: 42000, category: "makanan", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "P018", name: "Pasta Aglio Olio", price: 40000, category: "makanan", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop", badge: { label: "New", variant: "new" } },
]

const retailProducts: Product[] = [
  { id: "R001", name: "Beras 5kg", price: 65000, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "R002", name: "Minyak Goreng 1L", price: 18000, category: "sembako", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop" },
  { id: "R003", name: "Gula Pasir 1kg", price: 15000, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R004", name: "Telur 1kg", price: 28000, category: "sembako", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop" },
  { id: "R005", name: "Tepung Terigu 1kg", price: 12000, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R006", name: "Sabun Mandi", price: 5000, category: "rumah-tangga", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R007", name: "Shampoo Sachet", price: 2000, category: "rumah-tangga", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R008", name: "Sabun Cuci Piring", price: 8000, category: "rumah-tangga", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R009", name: "Kecap Manis", price: 12000, category: "bumbu", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R010", name: "Sambal Botol", price: 15000, category: "bumbu", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R011", name: "Mie Instant", price: 3500, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R012", name: "Kopi Sachet", price: 2000, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R013", name: "Teh Celup", price: 6000, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R014", name: "Susu Kental Manis", price: 12000, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R015", name: "Air Mineral Galon", price: 5000, category: "minuman", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R016", name: "Minuman Ringan", price: 7000, category: "minuman", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R017", name: "Roti Tawar", price: 15000, category: "sembako", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "R018", name: "Pembalut", price: 8000, category: "rumah-tangga", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
]

const grosirProducts: Product[] = [
  { id: "G001", name: "Beras 25kg", price: 290000, category: "beras", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "G002", name: "Beras 50kg", price: 550000, category: "beras", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G003", name: "Minyak Goreng 5L", price: 80000, category: "minyak", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G004", name: "Minyak Goreng 20L", price: 300000, category: "minyak", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G005", name: "Gula Pasir 50kg", price: 650000, category: "gula", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G006", name: "Telur 1 Papan (30 butir)", price: 42000, category: "telur", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop" },
  { id: "G007", name: "Telur 1 Krat (15 kg)", price: 600000, category: "telur", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop" },
  { id: "G008", name: "Tepung Terigu 25kg", price: 240000, category: "tepung", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G009", name: "Mie Instant 1 Karton", price: 150000, category: "mie", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G010", name: "Kopi Sachet 1 Karton", price: 90000, category: "kopi", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G011", name: "Sabun Mandi 1 Karton", price: 180000, category: "sabun", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
  { id: "G012", name: "Air Mineral 1 Karton (48 botol)", price: 96000, category: "minuman", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop" },
]

const bangunanProducts: Product[] = [
  { id: "B001", name: "Semen 50kg", price: 65000, category: "semen", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "B002", name: "Pasir 1 Truk", price: 350000, category: "material", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B003", name: "Batu Bata", price: 1200, category: "material", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B004", name: "Besi Beton 10mm", price: 85000, category: "besi", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B005", name: "Cat Tembok 5kg", price: 120000, category: "cat", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop", badge: { label: "Rekomendasi", variant: "recommended" } },
  { id: "B006", name: "Paku 5cm (1kg)", price: 18000, category: "material", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B007", name: "Pipa PVC 1/2\"", price: 25000, category: "pipa", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B008", name: "Kabel Listrik 1 Roll", price: 150000, category: "listrik", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B009", name: "Lampu LED 10W", price: 25000, category: "listrik", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B010", name: "Saklar Listrik", price: 15000, category: "listrik", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B011", name: "Handle Pintu", price: 45000, category: "aksesoris", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
  { id: "B012", name: "Lem Kayu 1kg", price: 35000, category: "material", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&h=300&fit=crop" },
]

const apotekProducts: Product[] = [
  { id: "A001", name: "Paracetamol 500mg", price: 8000, category: "obat-bebas", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop", badge: { label: "Flash Sale", variant: "flash" } },
  { id: "A002", name: "Amoxilin 500mg", price: 15000, category: "obat-resep", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A003", name: "Antasida Tablet", price: 6000, category: "obat-bebas", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A004", name: "Vitamin C 1000mg", price: 25000, category: "vitamin", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop", badge: { label: "Rekomendasi", variant: "recommended" } },
  { id: "A005", name: "Vitamin B Kompleks", price: 30000, category: "vitamin", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A006", name: "Obat Batuk Sirup", price: 18000, category: "obat-bebas", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A007", name: "Minyak Kayu Putih", price: 12000, category: "minyak", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A008", name: "Plester Luka", price: 5000, category: "alkes", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A009", name: "Masker Medis (50 pcs)", price: 35000, category: "alkes", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A010", name: "Hand Sanitizer 100ml", price: 20000, category: "alkes", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A011", name: "Obat Flu & Batuk", price: 12000, category: "obat-bebas", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "A012", name: "Salep Luka Bakar", price: 22000, category: "obat-bebas", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A013", name: "Tensimeter Digital", price: 185000, category: "alkes", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop", badge: { label: "New", variant: "new" } },
  { id: "A014", name: "Susu Anmum 400g", price: 65000, category: "susu", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
  { id: "A015", name: "Pampers M 30s", price: 85000, category: "baby", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop" },
]

const fashionProducts: Product[] = [
  { id: "F001", name: "Kaos Polos Pria", price: 59000, originalPrice: 89000, category: "kaos", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "F002", name: "Kemeja Flanel Pria", price: 129000, category: "kemeja", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop", badge: { label: "Rekomendasi", variant: "recommended" } },
  { id: "F003", name: "Celana Jeans Pria", price: 179000, category: "celana", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop" },
  { id: "F004", name: "Jaket Hoodie", price: 199000, category: "jaket", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop", sizes: [{ label: "S", price: 179000 }, { label: "M", price: 199000 }, { label: "L", price: 219000 }, { label: "XL", price: 239000 }] },
  { id: "F005", name: "Dress Wanita", price: 149000, category: "dress", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop", badge: { label: "New", variant: "new" }, sizes: [{ label: "S", price: 139000 }, { label: "M", price: 149000 }, { label: "L", price: 159000 }] },
  { id: "F006", name: "Blouse Wanita", price: 99000, category: "atasan", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop" },
  { id: "F007", name: "Leggings Wanita", price: 79000, category: "celana", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop" },
  { id: "F008", name: "Topi Baseball", price: 49000, category: "aksesoris", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop" },
  { id: "F009", name: "Tas Selempang", price: 89000, category: "tas", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop", badge: { label: "Flash Sale", variant: "flash" } },
  { id: "F010", name: "Sepatu Sneakers", price: 249000, originalPrice: 349000, category: "sepatu", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" }, sizes: [{ label: "39", price: 239000 }, { label: "40", price: 249000 }, { label: "41", price: 249000 }, { label: "42", price: 259000 }] },
  { id: "F011", name: "Kacamata Hitam", price: 69000, category: "aksesoris", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop" },
  { id: "F012", name: "Ikat Pinggang", price: 39000, category: "aksesoris", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop" },
]

const elektronikProducts: Product[] = [
  { id: "E001", name: "Kabel Charger USB-C", price: 25000, category: "kabel", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
  { id: "E002", name: "Charger HP 18W", price: 45000, category: "charger", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop", badge: { label: "Promo", variant: "promo" } },
  { id: "E003", name: "Power Bank 10000mAh", price: 125000, category: "powerbank", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop", badge: { label: "Rekomendasi", variant: "recommended" } },
  { id: "E004", name: "Headset Bluetooth", price: 95000, category: "audio", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop", badge: { label: "Flash Sale", variant: "flash" } },
  { id: "E005", name: "Mouse Wireless", price: 65000, category: "komputer", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
  { id: "E006", name: "Keyboard Mechanical", price: 185000, category: "komputer", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop", badge: { label: "New", variant: "new" } },
  { id: "E007", name: "USB Flashdisk 32GB", price: 55000, category: "komputer", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
  { id: "E008", name: "Kabel HDMI 2M", price: 35000, category: "kabel", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
  { id: "E009", name: "Adaptor Laptop", price: 175000, category: "charger", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
  { id: "E010", name: "Speaker Portable", price: 115000, category: "audio", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
  { id: "E011", name: "Card Reader USB", price: 25000, category: "komputer", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
  { id: "E012", name: "Webcam HD", price: 145000, category: "komputer", image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=300&h=300&fit=crop" },
]

export const businessPresets: Record<string, BusinessConfig> = {
  "cafe": {
    slug: "cafe",
    name: "Cafe Shop",
    logo: "☕",
    currency: "IDR",
    locale: "id-ID",
    tax: { label: "PPN", rate: 0.11 },
    orderTypes: [
      { id: "dine-in", label: "Dine In", icon: "UtensilsCrossed" },
      { id: "takeaway", label: "Take Away", icon: "Store" },
      { id: "delivery", label: "Delivery", icon: "Truck" },
    ],
    paymentMethods: [
      { id: "cash", label: "Tunai", icon: "Banknote", desc: "Pembayaran tunai" },
      { id: "card", label: "Kartu", icon: "WalletCards", desc: "Debit / Kredit" },
      { id: "qris", label: "QRIS", icon: "QrCode", desc: "Scan QR" },
    ],
    quickCashAmounts: [50000, 100000, 150000, 200000, 500000, 1000000],
    categories: [
      { id: "all", label: "Semua", emoji: "📦" },
      { id: "kopi", label: "Kopi", emoji: "☕" },
      { id: "non-kopi", label: "Non Kopi", emoji: "🧋" },
      { id: "pastry", label: "Pastry", emoji: "🥐" },
      { id: "makanan", label: "Makanan", emoji: "🥪" },
    ],
    products: cafeProducts,
  },

  "retail": {
    slug: "retail",
    name: "Toko Sembako",
    logo: "🏪",
    currency: "IDR",
    locale: "id-ID",
    tax: null,
    orderTypes: [
      { id: "takeaway", label: "Take Away", icon: "Store" },
    ],
    paymentMethods: [
      { id: "cash", label: "Tunai", icon: "Banknote", desc: "Pembayaran tunai" },
      { id: "qris", label: "QRIS", icon: "QrCode", desc: "Scan QR" },
    ],
    quickCashAmounts: [10000, 20000, 50000, 100000, 200000],
    categories: [
      { id: "all", label: "Semua", emoji: "📦" },
      { id: "sembako", label: "Sembako", emoji: "🍚" },
      { id: "rumah-tangga", label: "Rumah Tangga", emoji: "🧹" },
      { id: "bumbu", label: "Bumbu", emoji: "🌶️" },
      { id: "minuman", label: "Minuman", emoji: "🥤" },
    ],
    products: retailProducts,
  },

  "grosir": {
    slug: "grosir",
    name: "Grosir",
    logo: "📦",
    currency: "IDR",
    locale: "id-ID",
    tax: { label: "PPN", rate: 0.11 },
    orderTypes: [
      { id: "takeaway", label: "Ambil", icon: "Store" },
      { id: "delivery", label: "Kirim", icon: "Truck" },
    ],
    paymentMethods: [
      { id: "cash", label: "Tunai", icon: "Banknote", desc: "Pembayaran tunai" },
      { id: "card", label: "Transfer", icon: "WalletCards", desc: "Transfer Bank" },
    ],
    quickCashAmounts: [100000, 500000, 1000000, 5000000],
    categories: [
      { id: "all", label: "Semua", emoji: "📦" },
      { id: "beras", label: "Beras", emoji: "🍚" },
      { id: "minyak", label: "Minyak", emoji: "🫒" },
      { id: "gula", label: "Gula", emoji: "🍬" },
      { id: "telur", label: "Telur", emoji: "🥚" },
      { id: "tepung", label: "Tepung", emoji: "🌾" },
      { id: "mie", label: "Mie", emoji: "🍜" },
      { id: "kopi", label: "Kopi", emoji: "☕" },
      { id: "sabun", label: "Sabun", emoji: "🧼" },
      { id: "minuman", label: "Minuman", emoji: "🥤" },
    ],
    products: grosirProducts,
  },

  "bangunan": {
    slug: "bangunan",
    name: "Toko Bangunan",
    logo: "🔨",
    currency: "IDR",
    locale: "id-ID",
    tax: null,
    orderTypes: [
      { id: "takeaway", label: "Ambil", icon: "Store" },
      { id: "delivery", label: "Kirim", icon: "Truck" },
    ],
    paymentMethods: [
      { id: "cash", label: "Tunai", icon: "Banknote", desc: "Pembayaran tunai" },
      { id: "card", label: "Transfer", icon: "WalletCards", desc: "Transfer Bank" },
    ],
    quickCashAmounts: [50000, 100000, 500000, 1000000],
    categories: [
      { id: "all", label: "Semua", emoji: "📦" },
      { id: "semen", label: "Semen", emoji: "🧱" },
      { id: "material", label: "Material", emoji: "⛰️" },
      { id: "besi", label: "Besi", emoji: "🔩" },
      { id: "cat", label: "Cat", emoji: "🎨" },
      { id: "pipa", label: "Pipa", emoji: "🔧" },
      { id: "listrik", label: "Listrik", emoji: "⚡" },
      { id: "aksesoris", label: "Aksesoris", emoji: "🔑" },
    ],
    products: bangunanProducts,
  },

  "apotek": {
    slug: "apotek",
    name: "Apotek",
    logo: "💊",
    currency: "IDR",
    locale: "id-ID",
    tax: null,
    orderTypes: [
      { id: "takeaway", label: "Ambil", icon: "Store" },
      { id: "delivery", label: "Antar", icon: "Truck" },
    ],
    paymentMethods: [
      { id: "cash", label: "Tunai", icon: "Banknote", desc: "Pembayaran tunai" },
      { id: "qris", label: "QRIS", icon: "QrCode", desc: "Scan QR" },
      { id: "card", label: "Kartu", icon: "WalletCards", desc: "Debit / Kredit" },
    ],
    quickCashAmounts: [10000, 20000, 50000, 100000, 200000, 500000],
    categories: [
      { id: "all", label: "Semua", emoji: "📦" },
      { id: "obat-bebas", label: "Obat Bebas", emoji: "💊" },
      { id: "obat-resep", label: "Obat Resep", emoji: "📋" },
      { id: "vitamin", label: "Vitamin", emoji: "🧬" },
      { id: "alkes", label: "Alkes", emoji: "🩺" },
      { id: "minyak", label: "Minyak", emoji: "🧴" },
      { id: "susu", label: "Susu", emoji: "🥛" },
      { id: "baby", label: "Baby", emoji: "👶" },
    ],
    products: apotekProducts,
  },

  "fashion": {
    slug: "fashion",
    name: "Fashion Store",
    logo: "👗",
    currency: "IDR",
    locale: "id-ID",
    tax: null,
    orderTypes: [
      { id: "takeaway", label: "Ambil", icon: "Store" },
      { id: "delivery", label: "Kirim", icon: "Truck" },
    ],
    paymentMethods: [
      { id: "cash", label: "Tunai", icon: "Banknote", desc: "Pembayaran tunai" },
      { id: "card", label: "Kartu", icon: "WalletCards", desc: "Debit / Kredit" },
      { id: "qris", label: "QRIS", icon: "QrCode", desc: "Scan QR" },
    ],
    quickCashAmounts: [50000, 100000, 200000, 500000, 1000000],
    categories: [
      { id: "all", label: "Semua", emoji: "📦" },
      { id: "kaos", label: "Kaos", emoji: "👕" },
      { id: "kemeja", label: "Kemeja", emoji: "👔" },
      { id: "atasan", label: "Atasan", emoji: "👚" },
      { id: "dress", label: "Dress", emoji: "👗" },
      { id: "celana", label: "Celana", emoji: "👖" },
      { id: "jaket", label: "Jaket", emoji: "🧥" },
      { id: "sepatu", label: "Sepatu", emoji: "👟" },
      { id: "tas", label: "Tas", emoji: "👜" },
      { id: "aksesoris", label: "Aksesoris", emoji: "💍" },
    ],
    products: fashionProducts,
  },

  "elektronik": {
    slug: "elektronik",
    name: "Toko Elektronik",
    logo: "⚡",
    currency: "IDR",
    locale: "id-ID",
    tax: { label: "PPN", rate: 0.11 },
    orderTypes: [
      { id: "takeaway", label: "Ambil", icon: "Store" },
      { id: "delivery", label: "Kirim", icon: "Truck" },
    ],
    paymentMethods: [
      { id: "cash", label: "Tunai", icon: "Banknote", desc: "Pembayaran tunai" },
      { id: "card", label: "Kartu", icon: "WalletCards", desc: "Debit / Kredit" },
      { id: "qris", label: "QRIS", icon: "QrCode", desc: "Scan QR" },
    ],
    quickCashAmounts: [50000, 100000, 200000, 500000, 1000000, 2000000],
    categories: [
      { id: "all", label: "Semua", emoji: "📦" },
      { id: "komputer", label: "Komputer", emoji: "💻" },
      { id: "audio", label: "Audio", emoji: "🎧" },
      { id: "charger", label: "Charger", emoji: "🔌" },
      { id: "powerbank", label: "Power Bank", emoji: "🔋" },
      { id: "kabel", label: "Kabel", emoji: "🔗" },
    ],
    products: elektronikProducts,
  },
}

export function getBusinessConfig(slug: string): BusinessConfig {
  return businessPresets[slug] || businessPresets["cafe"]
}
