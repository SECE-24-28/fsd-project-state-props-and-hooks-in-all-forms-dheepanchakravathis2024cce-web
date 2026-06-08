import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { faqs } from '../data/products';

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const categories = [...new Set(faqs.map(f => f.category))];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">Frequently Asked Questions</h1>
        <p className="text-gray-500">Find answers to common questions about our products and services.</p>
      </div>

      {categories.map(cat => (
        <div key={cat} className="mb-6">
          <h2 className="font-bold text-lg mb-3 text-primary">{cat}</h2>
          <div className="space-y-2">
            {faqs.filter(f => f.category === cat).map((faq, i) => {
              const key = `${cat}-${i}`;
              const isOpen = open === key;
              return (
                <div key={key} className="card overflow-hidden">
                  <button onClick={() => setOpen(isOpen ? null : key)} className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800">
                    <span className="font-medium text-sm pr-4">{faq.q}</span>
                    {isOpen ? <ChevronUp size={18} className="text-primary shrink-0" /> : <ChevronDown size={18} className="text-gray-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-gray-500 leading-relaxed border-t dark:border-gray-800 pt-3">{faq.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
