export default function Privacy() {
  const sections = [
    { title: "Information We Collect", content: "We collect information you provide directly, such as name, email, phone number, shipping address, and payment details when you create an account or make a purchase. We also collect browsing data, device information, and cookies to improve your experience." },
    { title: "How We Use Your Information", content: "Your information is used to process orders, send order confirmations and updates, provide customer support, personalize your shopping experience, send promotional offers (with your consent), and improve our services." },
    { title: "Cookie Policy", content: "We use cookies to remember your preferences, keep items in your cart, analyze traffic, and personalize content. You can control cookie settings through your browser. Disabling cookies may affect website functionality." },
    { title: "Data Sharing", content: "We do not sell your personal data. We share information with trusted partners such as payment processors, delivery services, and analytics providers only as necessary to fulfill your orders and improve our services." },
    { title: "Data Security", content: "We implement industry-standard SSL encryption, secure servers, and regular security audits to protect your personal information. We never store complete payment card details on our servers." },
    { title: "Your Rights", content: "You have the right to access, update, or delete your personal information at any time. You may opt out of marketing communications by clicking 'unsubscribe' in any email or by updating your profile settings." },
    { title: "Contact Us", content: "For privacy-related questions, contact us at privacy@clothingstore.com or write to our Data Protection Officer at 123 Fashion Street, Mumbai 400001." },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-gray-400 text-sm mb-8">Last updated: January 2024</p>
      <p className="text-gray-500 mb-6">At ClothingStore, we are committed to protecting your privacy and ensuring the security of your personal information. This policy explains how we collect, use, and safeguard your data.</p>
      <div className="space-y-6">
        {sections.map(({ title, content }) => (
          <div key={title}>
            <h2 className="font-bold text-lg mb-2">{title}</h2>
            <p className="text-gray-500 leading-relaxed text-sm">{content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
