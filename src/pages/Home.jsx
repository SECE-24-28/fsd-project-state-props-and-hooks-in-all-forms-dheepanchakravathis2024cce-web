import { Link } from 'react-router-dom';
import { ArrowRight, TruckIcon, Shield, RotateCcw, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import StarRating from '../components/StarRating';
import { products, categories, testimonials } from '../data/products';

const heroSlides = [
  { title: "New Arrivals", subtitle: "Spring/Summer 2024 Collection", desc: "Discover the latest trends in fashion. Premium quality clothing for every occasion.", cta: "Shop Now", link: "/category/men", bg: "from-navy to-blue-900", img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=500&fit=crop" },
  { title: "Women's Collection", subtitle: "Ethnic & Western Wear", desc: "Explore our exclusive women's collection from traditional sarees to modern dresses.", cta: "Explore", link: "/category/women", bg: "from-rose-900 to-pink-900", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=500&fit=crop" },
  { title: "Kids Fashion", subtitle: "Fun & Comfortable", desc: "Adorable and durable clothing for your little ones. School to party wear.", cta: "Shop Kids", link: "/category/kids", bg: "from-purple-900 to-indigo-900", img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=500&fit=crop" },
];

const features = [
  { icon: TruckIcon, title: "Free Shipping", desc: "On orders above ₹999" },
  { icon: Shield, title: "Secure Payment", desc: "100% secure transactions" },
  { icon: RotateCcw, title: "Easy Returns", desc: "15-day return policy" },
  { icon: Headphones, title: "24/7 Support", desc: "Dedicated customer care" },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [email, setEmail] = useState('');
  const featured = products.slice(0, 4);
  const newArrivals = products.filter(p => p.badge === 'New' || p.badge === 'Trending').slice(0, 4);
  const bestsellers = products.filter(p => p.badge === 'Bestseller').slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className={`bg-gradient-to-r ${heroSlides[slide].bg} min-h-[480px] flex items-center`}>
          <div className="max-w-7xl mx-auto px-4 w-full py-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <span className="badge bg-primary/20 text-primary border border-primary/30 mb-3">{heroSlides[slide].subtitle}</span>
                <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4 leading-tight">{heroSlides[slide].title}</h1>
                <p className="text-gray-300 mb-6 leading-relaxed">{heroSlides[slide].desc}</p>
                <div className="flex gap-3">
                  <Link to={heroSlides[slide].link} className="btn-primary flex items-center gap-2">{heroSlides[slide].cta}<ArrowRight size={16} /></Link>
                  <Link to="/category/men" className="btn-outline border-white text-white hover:bg-white hover:text-navy">View All</Link>
                </div>
              </div>
              <div className="hidden md:block">
                <img src={heroSlides[slide].img} alt="Hero" className="rounded-2xl shadow-2xl h-72 w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
        {/* Slider Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} className={`w-2 h-2 rounded-full transition-all ${i === slide ? 'bg-primary w-6' : 'bg-white/50'}`} />
          ))}
        </div>
        <button onClick={() => setSlide((slide - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><ChevronLeft size={20} /></button>
        <button onClick={() => setSlide((slide + 1) % heroSlides.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white"><ChevronRight size={20} /></button>
      </section>

      {/* Features */}
      <section className="py-8 border-b dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0"><Icon size={20} className="text-primary" /></div>
              <div><p className="font-semibold text-sm">{title}</p><p className="text-xs text-gray-400">{desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-3 gap-4">
          {categories.map(cat => (
            <Link key={cat.id} to={`/category/${cat.id}`} className="relative rounded-xl overflow-hidden group h-40">
              <img src={cat.image} alt={cat.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <p className="font-bold text-lg">{cat.label}</p>
                <p className="text-xs text-gray-300">{cat.subcategories.length} categories</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-8 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link to="/category/men" className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View All<ArrowRight size={15} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Banner */}
      <section className="py-8 max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-primary to-orange-600 rounded-2xl p-8 text-white flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm mb-1">Limited Time Offer</p>
            <h3 className="text-3xl font-bold mb-2">Get 30% OFF</h3>
            <p className="text-orange-100">On your first order. Use code: <strong>FIRST30</strong></p>
          </div>
          <Link to="/category/men" className="bg-white text-primary font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors whitespace-nowrap">Shop Now</Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-8 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">New Arrivals</h2>
          <Link to="/category/women" className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View All<ArrowRight size={15} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-8 max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Bestsellers</h2>
          <Link to="/category/kids" className="text-primary text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">View All<ArrowRight size={15} /></Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {bestsellers.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.map(t => (
              <div key={t.id} className="card p-4">
                <StarRating rating={t.rating} size={14} />
                <p className="text-sm text-gray-600 dark:text-gray-400 my-3">"{t.comment}"</p>
                <div className="flex items-center gap-2">
                  <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full" />
                  <div><p className="text-sm font-semibold">{t.name}</p><p className="text-xs text-gray-400">{t.location}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h2>
        <p className="text-gray-500 mb-6">Get the latest offers, new arrivals, and fashion tips delivered to your inbox.</p>
        <form onSubmit={e => { e.preventDefault(); setEmail(''); alert('Subscribed! 🎉'); }} className="flex gap-2 max-w-md mx-auto">
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Enter your email address" className="input flex-1" required />
          <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
        </form>
      </section>
    </div>
  );
}
