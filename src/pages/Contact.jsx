import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Share2, Globe, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const set = (f) => (e) => setForm({ ...form, [f]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }, 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
        <p className="text-gray-500">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Info */}
        <div className="space-y-5">
          {[
            { icon: Phone, title: "Phone", lines: ["+91 98765 43210", "+91 87654 32109"] },
            { icon: Mail, title: "Email", lines: ["support@clothingstore.com", "orders@clothingstore.com"] },
            { icon: MapPin, title: "Address", lines: ["123 Fashion Street", "Mumbai, Maharashtra 400001"] },
            { icon: Clock, title: "Business Hours", lines: ["Mon-Sat: 9AM - 7PM", "Sunday: 10AM - 5PM"] },
          ].map(({ icon: Icon, title, lines }) => (
            <div key={title} className="flex gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0"><Icon size={18} className="text-primary" /></div>
              <div><p className="font-semibold text-sm">{title}</p>{lines.map(l => <p key={l} className="text-sm text-gray-500">{l}</p>)}</div>
            </div>
          ))}

          <div className="pt-2">
            <p className="font-semibold text-sm mb-2">Follow Us</p>
            <div className="flex gap-3">
              {[Share2, Globe, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-100 dark:bg-gray-800 hover:bg-primary hover:text-white rounded-full flex items-center justify-center transition-colors"><Icon size={16} /></a>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-xl overflow-hidden">
            <iframe title="Store Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823356!2d72.74109995709657!3d19.08219783956234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1704038400000!5m2!1sen!2sin" width="100%" height="180" style={{ border: 0 }} allowFullScreen loading="lazy" className="rounded-xl"></iframe>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2 card p-6">
          <h2 className="font-semibold text-lg mb-5">Send a Message</h2>
          {sent ? (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 p-4 rounded-xl text-center">
              ✅ Message sent successfully! We'll get back to you soon.
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium mb-1 block">Full Name</label><input className="input" value={form.name} onChange={set('name')} required /></div>
                <div><label className="text-sm font-medium mb-1 block">Email</label><input className="input" type="email" value={form.email} onChange={set('email')} required /></div>
              </div>
              <div><label className="text-sm font-medium mb-1 block">Subject</label><input className="input" value={form.subject} onChange={set('subject')} required /></div>
              <div><label className="text-sm font-medium mb-1 block">Message</label><textarea className="input resize-none" rows={5} value={form.message} onChange={set('message')} required /></div>
              <button type="submit" className="btn-primary">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
