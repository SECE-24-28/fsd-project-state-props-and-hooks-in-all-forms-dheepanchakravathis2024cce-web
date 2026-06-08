export const products = [
  // Men's
  { id: 1, name: "Classic Oxford Shirt", category: "men", subcategory: "Shirts", price: 1299, originalPrice: 1999, rating: 4.5, reviews: 128, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop", colors: ["White", "Blue", "Black"], sizes: ["S", "M", "L", "XL", "XXL"], description: "Premium cotton oxford shirt with a comfortable regular fit. Perfect for both formal and casual occasions.", stock: 50, badge: "Bestseller" },
  { id: 2, name: "Slim Fit T-Shirt", category: "men", subcategory: "T-Shirts", price: 599, originalPrice: 899, rating: 4.3, reviews: 256, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop", colors: ["White", "Black", "Navy", "Gray"], sizes: ["S", "M", "L", "XL"], description: "Soft cotton blend slim fit t-shirt for everyday wear.", stock: 100, badge: "Sale" },
  { id: 3, name: "Stretch Slim Jeans", category: "men", subcategory: "Jeans", price: 1799, originalPrice: 2499, rating: 4.6, reviews: 89, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop", colors: ["Blue", "Black", "Gray"], sizes: ["28", "30", "32", "34", "36"], description: "Modern stretch denim jeans with slim fit silhouette.", stock: 40, badge: "New" },
  { id: 4, name: "Chino Trousers", category: "men", subcategory: "Trousers", price: 1499, originalPrice: 1999, rating: 4.2, reviews: 65, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop", colors: ["Beige", "Navy", "Olive"], sizes: ["28", "30", "32", "34", "36"], description: "Classic chino trousers in premium cotton.", stock: 35, badge: null },
  { id: 5, name: "Quilted Jacket", category: "men", subcategory: "Jackets", price: 3499, originalPrice: 4999, rating: 4.7, reviews: 43, image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=500&fit=crop", colors: ["Navy", "Black", "Olive"], sizes: ["S", "M", "L", "XL"], description: "Warm quilted jacket perfect for winter.", stock: 20, badge: "Trending" },
  { id: 6, name: "Fleece Hoodie", category: "men", subcategory: "Hoodies", price: 1299, originalPrice: 1799, rating: 4.4, reviews: 175, image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=500&fit=crop", colors: ["Gray", "Black", "Navy", "Red"], sizes: ["S", "M", "L", "XL", "XXL"], description: "Cozy fleece hoodie with kangaroo pocket.", stock: 80, badge: "Bestseller" },

  // Women's
  { id: 7, name: "Banarasi Silk Saree", category: "women", subcategory: "Sarees", price: 4999, originalPrice: 7999, rating: 4.8, reviews: 92, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop", colors: ["Red", "Blue", "Green", "Pink"], sizes: ["Free Size"], description: "Elegant Banarasi silk saree with intricate zari work.", stock: 15, badge: "Premium" },
  { id: 8, name: "Floral Print Kurti", category: "women", subcategory: "Kurtis", price: 899, originalPrice: 1299, rating: 4.5, reviews: 203, image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=500&fit=crop", colors: ["Pink", "Yellow", "Blue"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], description: "Beautiful floral print cotton kurti for daily wear.", stock: 60, badge: "Sale" },
  { id: 9, name: "Flowy Maxi Dress", category: "women", subcategory: "Dresses", price: 1799, originalPrice: 2499, rating: 4.6, reviews: 118, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop", colors: ["Floral", "Blue", "Black"], sizes: ["XS", "S", "M", "L", "XL"], description: "Elegant flowy maxi dress for all occasions.", stock: 45, badge: "New" },
  { id: 10, name: "Crop Top", category: "women", subcategory: "Tops", price: 699, originalPrice: 999, rating: 4.3, reviews: 287, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&h=500&fit=crop", colors: ["White", "Black", "Pink", "Yellow"], sizes: ["XS", "S", "M", "L"], description: "Trendy crop top in soft jersey fabric.", stock: 90, badge: "Trending" },
  { id: 11, name: "High-Waist Jeans", category: "women", subcategory: "Jeans", price: 1599, originalPrice: 2199, rating: 4.5, reviews: 156, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop", colors: ["Blue", "Black", "White"], sizes: ["26", "28", "30", "32", "34"], description: "Flattering high-waist jeans in stretch denim.", stock: 55, badge: "Bestseller" },
  { id: 12, name: "Anarkali Suit", category: "women", subcategory: "Ethnic Wear", price: 2999, originalPrice: 4499, rating: 4.7, reviews: 74, image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=500&fit=crop", colors: ["Maroon", "Navy", "Teal"], sizes: ["XS", "S", "M", "L", "XL", "XXL"], description: "Stunning Anarkali suit with intricate embroidery.", stock: 25, badge: "Premium" },

  // Kids
  { id: 13, name: "Boys Cargo Pants", category: "kids", subcategory: "Boys Wear", price: 799, originalPrice: 1099, rating: 4.4, reviews: 67, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop", colors: ["Khaki", "Navy", "Black"], sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"], description: "Durable cargo pants for active boys.", stock: 40, badge: null },
  { id: 14, name: "Girls Frock", category: "kids", subcategory: "Girls Wear", price: 699, originalPrice: 999, rating: 4.6, reviews: 93, image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=400&h=500&fit=crop", colors: ["Pink", "Yellow", "Blue"], sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], description: "Adorable cotton frock for little girls.", stock: 50, badge: "Cute" },
  { id: 15, name: "School Uniform Set", category: "kids", subcategory: "School Wear", price: 1199, originalPrice: 1599, rating: 4.5, reviews: 145, image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&h=500&fit=crop", colors: ["White/Navy", "White/Gray"], sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"], description: "Complete school uniform set with shirt, trousers/skirt.", stock: 70, badge: "School" },
  { id: 16, name: "Kids Party Dress", category: "kids", subcategory: "Party Wear", price: 1499, originalPrice: 1999, rating: 4.7, reviews: 58, image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400&h=500&fit=crop", colors: ["Pink", "Gold", "Purple"], sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], description: "Beautiful party dress for special occasions.", stock: 30, badge: "Party" },
];

export const categories = [
  { id: "men", label: "Men's", subcategories: ["Shirts", "T-Shirts", "Jeans", "Trousers", "Jackets", "Hoodies"], image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=300&fit=crop" },
  { id: "women", label: "Women's", subcategories: ["Sarees", "Kurtis", "Dresses", "Tops", "Jeans", "Ethnic Wear"], image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop" },
  { id: "kids", label: "Kids", subcategories: ["Boys Wear", "Girls Wear", "School Wear", "Casual Wear", "Party Wear"], image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop" },
];

export const testimonials = [
  { id: 1, name: "Priya Sharma", location: "Mumbai", rating: 5, comment: "Amazing quality clothes! The fabric is premium and the stitching is perfect. Will definitely order again.", avatar: "https://i.pravatar.cc/60?img=1" },
  { id: 2, name: "Rahul Verma", location: "Delhi", rating: 5, comment: "Fast delivery and great packaging. The shirt fits perfectly as per the size chart.", avatar: "https://i.pravatar.cc/60?img=2" },
  { id: 3, name: "Ananya Singh", location: "Bangalore", rating: 4, comment: "Beautiful collection! The saree was exactly as shown in the pictures. Very happy with my purchase.", avatar: "https://i.pravatar.cc/60?img=3" },
  { id: 4, name: "Karan Mehta", location: "Pune", rating: 5, comment: "Best clothing store online! Affordable prices with top-notch quality. Highly recommended.", avatar: "https://i.pravatar.cc/60?img=4" },
];

export const faqs = [
  { category: "Shipping", q: "How long does delivery take?", a: "Standard delivery takes 3-5 business days. Express delivery (1-2 days) is available for an additional charge." },
  { category: "Shipping", q: "Do you offer free shipping?", a: "Yes! Free shipping on all orders above ₹999." },
  { category: "Payment", q: "What payment methods do you accept?", a: "We accept Credit/Debit cards, UPI, Net Banking, Wallets (Paytm, PhonePe, GPay), and Cash on Delivery." },
  { category: "Payment", q: "Is my payment information secure?", a: "Yes, we use SSL encryption and never store your card details. All payments are processed securely." },
  { category: "Returns", q: "What is your return policy?", a: "We offer a 15-day hassle-free return policy. Items must be unused, unwashed, and in original packaging." },
  { category: "Returns", q: "How do I initiate a return?", a: "Go to My Orders, select the item, and click 'Return Item'. Our team will arrange a pickup within 24 hours." },
  { category: "Account", q: "How do I track my order?", a: "Go to My Orders in your account. You'll also receive tracking updates via email and SMS." },
  { category: "Account", q: "Can I change or cancel my order?", a: "Orders can be cancelled within 1 hour of placing. After that, you can request a return once delivered." },
];
