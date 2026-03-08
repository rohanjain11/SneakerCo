import { useState } from 'react';

const sections = [
  {
    title: 'Orders and Payments',
    items: [
      {
        q: 'How do I track my order?',
        a: 'Once your order ships you will receive an email with a tracking number. You can track your order at sneakerco.com/track or directly on the UPS or USPS website using the tracking number provided. Tracking updates every 24 hours. If you have not received a tracking email within 2 business days of ordering please contact support@sneakerco.com',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, and Google Pay. All transactions are encrypted and secure. We do not store your full card details.',
      },
      {
        q: 'Can I cancel my order?',
        a: 'Orders can be cancelled within 1 hour of placement. After that the order enters processing and cannot be cancelled. If you need to cancel contact us immediately at support@sneakerco.com and we will do our best to help before it ships.',
      },
      {
        q: 'Do you sell gift cards?',
        a: 'Yes we offer digital gift cards in denominations of $25, $50, $100, and $200. Gift cards are delivered by email within minutes of purchase and never expire. Purchase at sneakerco.com/gift-cards',
      },
      {
        q: 'Do you do price matching?',
        a: 'We do not offer price matching with other retailers. Our prices are set based on our costs and agreements with brand partners. We do run our own promotions and sales regularly — sign up for our newsletter to be notified.',
      },
    ],
  },
  {
    title: 'Products and Stock',
    items: [
      {
        q: 'Are all your products authentic?',
        a: 'Yes. Every sneaker we sell is 100% authentic and sourced directly from brand-authorized distributors or the brands themselves. We do not sell replicas or unauthorized products. Every order includes an authenticity guarantee.',
      },
      {
        q: 'How do I know what size to order?',
        a: "All our sizes are in US sizing. We recommend measuring your foot length and comparing to the brand's official size chart. Nike and Jordan tend to run half a size large. New Balance runs true to size. Adidas runs small — size up half a size. Vans and Converse run large — size down half a size.",
      },
      {
        q: 'What does out of stock mean? Will it come back?',
        a: 'Out of stock means we have sold through our current inventory. Most out of stock items will be restocked — we show expected restock dates on each product page when we have confirmed information from our suppliers. Sign up for restock notifications on the product page to be emailed the moment it comes back in stock.',
      },
      {
        q: 'Do you release limited edition or collab sneakers?',
        a: 'Yes occasionally. Sign up for our newsletter or follow us on Instagram @sneakerco to be notified of upcoming limited drops. Limited releases often sell out within minutes so signing up in advance is the best way to secure a pair.',
      },
    ],
  },
  {
    title: 'Discounts and Loyalty',
    items: [
      {
        q: 'Do you offer a student discount?',
        a: 'Yes we offer 10% off for students with a valid .edu email address. Email students@sneakerco.com from your student email and we will send you a personal discount code within 24 hours. The code is valid for 12 months and can be used once per month.',
      },
      {
        q: 'How does the loyalty program work?',
        a: 'You earn 1 point for every dollar spent. Points accumulate automatically when you order with the same email address. Every 100 points equals $5 off your next order. Points never expire. You can check your balance and redeem points in your account dashboard at sneakerco.com/account',
      },
      {
        q: 'Do you have any current promo codes?',
        a: 'Current active promotions: SPRING20 — 20% off all New Balance styles, expires March 31st 2026. FREESHIP — Free shipping on any order regardless of total, expires April 7th 2026. Sign up for our newsletter to receive future codes.',
      },
    ],
  },
  {
    title: 'Account and Community',
    items: [
      {
        q: 'Do you have a community forum?',
        a: 'Yes! Our community forum is at community.sneakerco.com — join thousands of sneaker enthusiasts discussing releases, sharing fits, asking questions, and connecting with other sneakerheads. Our support team and AI assistant Aria monitor the forum daily to answer questions.',
      },
      {
        q: 'How do I contact customer support?',
        a: 'Email: support@sneakerco.com. Response time: within 4 hours Monday-Friday, within 24 hours on weekends. For urgent order issues contact us immediately and mention URGENT in the subject line.',
      },
    ],
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">FREQUENTLY ASKED QUESTIONS</h1>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-primary font-bebas text-xl tracking-wide mb-4">{section.title}</h2>
            <div className="space-y-2">
              {section.items.map((item, idx) => {
                const id = `${section.title}-${idx}`;
                const isOpen = openId === id;
                return (
                  <div key={id} className="border border-border rounded-lg overflow-hidden">
                    <button
                      type="button"
                      className="w-full flex items-center justify-between py-4 px-4 text-left text-white hover:bg-card/50 transition-colors"
                      onClick={() => setOpenId(isOpen ? null : id)}
                    >
                      <span className="font-medium pr-4">{item.q}</span>
                      <span className="text-primary shrink-0">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-text-muted text-sm leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
