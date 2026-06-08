export default function Terms() {
  const sections = [
    { title: "User Agreement", content: "By using ClothingStore, you agree to these terms. You must be at least 18 years old (or have parental consent) to make purchases. You are responsible for maintaining the confidentiality of your account credentials." },
    { title: "Purchase Policy", content: "All prices are in INR and inclusive of applicable taxes. We reserve the right to cancel orders due to stock unavailability or pricing errors. Payment must be completed before order processing begins." },
    { title: "Return Policy", content: "We offer a 15-day return policy from the date of delivery. Items must be unused, unwashed, with original tags and packaging intact. Custom-stitched or altered items are not eligible for return." },
    { title: "Refund Policy", content: "Approved refunds are processed within 5-7 business days to your original payment method. For COD orders, refunds are issued as store credit or bank transfer within 7 business days." },
    { title: "Shipping Policy", content: "We ship across India. Standard delivery (3-5 days) is free on orders above ₹999. Express and same-day options are available at additional cost. We are not responsible for delays caused by courier services or natural events." },
    { title: "Intellectual Property", content: "All content on ClothingStore—including logos, images, text, and designs—is our intellectual property. Unauthorized reproduction or use is strictly prohibited." },
    { title: "Limitation of Liability", content: "ClothingStore is not liable for indirect damages arising from product use. Our maximum liability is limited to the purchase price of the product in question." },
    { title: "Changes to Terms", content: "We may update these terms periodically. Continued use of our services after changes constitutes acceptance of the new terms. We will notify registered users of significant changes via email." },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Terms & Conditions</h1>
      <p className="text-gray-400 text-sm mb-8">Last updated: January 2024</p>
      <p className="text-gray-500 mb-6">Please read these terms and conditions carefully before using ClothingStore. By accessing or using our website, you agree to be bound by these terms.</p>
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
