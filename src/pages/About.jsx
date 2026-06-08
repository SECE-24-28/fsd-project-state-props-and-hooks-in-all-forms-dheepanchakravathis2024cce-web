import { Target, Eye, Heart } from 'lucide-react';

const team = [
  { name: "Arjun Sharma", role: "CEO & Founder", img: "https://i.pravatar.cc/100?img=12" },
  { name: "Priya Patel", role: "Head of Design", img: "https://i.pravatar.cc/100?img=5" },
  { name: "Rahul Mehta", role: "CTO", img: "https://i.pravatar.cc/100?img=8" },
  { name: "Sneha Joshi", role: "Marketing Head", img: "https://i.pravatar.cc/100?img=9" },
];

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden mb-12 bg-gradient-to-r from-navy to-blue-900 p-12 text-white text-center">
        <h1 className="text-4xl font-bold mb-3">About ClothingStore</h1>
        <p className="text-gray-300 max-w-2xl mx-auto">We believe fashion is for everyone. Since 2019, we've been bringing premium clothing to millions of customers across India at prices that don't break the bank.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[['50K+', 'Happy Customers'], ['500+', 'Products'], ['15+', 'Cities Served'], ['4.8', 'Average Rating']].map(([num, label]) => (
          <div key={label} className="card p-5 text-center">
            <p className="text-3xl font-bold text-primary">{num}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-3 gap-5 mb-12">
        {[
          { icon: Target, title: "Our Mission", text: "To make premium fashion accessible to everyone by offering high-quality clothing at affordable prices, with exceptional customer service." },
          { icon: Eye, title: "Our Vision", text: "To become India's most trusted fashion destination, where every customer finds their perfect style across every occasion." },
          { icon: Heart, title: "Our Values", text: "Quality, affordability, inclusivity, and sustainability. We care about our customers, our craftsmen, and our planet." },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="card p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3"><Icon size={24} className="text-primary" /></div>
            <h3 className="font-bold text-lg mb-2">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Brand Story</h2>
          <p className="text-gray-500 leading-relaxed mb-3">ClothingStore started as a small boutique in Mumbai in 2019, with a simple dream: to give every Indian access to stylish, quality clothing at honest prices.</p>
          <p className="text-gray-500 leading-relaxed mb-3">Today, we're proud to serve customers across 15+ cities with a catalog of 500+ products spanning men's, women's, and kids' fashion.</p>
          <p className="text-gray-500 leading-relaxed">We work directly with skilled artisans and ethical manufacturers to ensure every piece meets our quality standards while keeping prices fair for everyone.</p>
        </div>
        <div className="rounded-2xl overflow-hidden">
          <img src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&h=400&fit=crop" alt="Our Story" className="w-full h-64 object-cover" />
        </div>
      </div>

      {/* Team */}
      <div>
        <h2 className="text-2xl font-bold text-center mb-8">Meet Our Team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {team.map(member => (
            <div key={member.name} className="card p-5 text-center">
              <img src={member.img} alt={member.name} className="w-20 h-20 rounded-full mx-auto mb-3 object-cover" />
              <p className="font-semibold">{member.name}</p>
              <p className="text-sm text-primary">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
