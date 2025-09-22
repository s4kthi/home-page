import React from 'react';

const features = [
  {
    icon: (
      <svg width="50" height="50" fill="none" stroke="#fff" strokeWidth="2.2" viewBox="0 0 24 24">
        <rect x="6" y="9" width="12" height="7" rx="2" stroke="#fff" fill="none"/>
        <path d="M8 13h2M14 13h2" stroke="#fff"/>
      </svg>
    ),
    title: 'GET PAID FASTER',
    text: (
      <>
        Integrated invoicing, online payments, and automated reminders mean your invoices get <span className="font-bold">paid up to 4x faster.</span>
      </>
    ),
  },
  {
    icon: (
      <svg width="50" height="50" fill="none" stroke="#fff" strokeWidth="2.2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" stroke="#fff" fill="none"/>
        <path d="M12 8v4l2.5 2.5" stroke="#fff" strokeLinecap="round"/>
      </svg>
    ),
    title: 'SAVE HOURS OF WORK',
    text: (
      <>
        Automated invoicing, payments, and reconciliation can <span className="font-bold">reduce your manual tasks by up to 50%.</span>
      </>
    ),
  },
  {
    icon: (
      <svg width="50" height="50" fill="none" stroke="#fff" strokeWidth="2.2" viewBox="0 0 24 24">
        <path d="M12 18V6M12 18l3-3.5M12 18l-3-3.5" stroke="#fff" strokeLinecap="round"/>
      </svg>
    ),
    title: 'TRANSPARENT, LOWER RATES',
    text: (
      <>
        AI enriches your transaction data to qualify for the lowest possible rates and can <span className="font-bold">eliminate up to 40% of your payment processing fees.</span>
      </>
    ),
  },
];

const cardFeatures = [
  {
    color: 'bg-[#EDAF9E]',
    icon: (
      <svg width="40" height="40" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" stroke="#fff" opacity="0.4" />
        <path d="M8 14s1.5-2 4-2 4 2 4 2" stroke="#fff" />
        <circle cx="12" cy="10" r="2" fill="#fff" opacity="0.8"/>
      </svg>
    ),
    title: 'Integrations',
    description: 'Seamlessly sync with QuickBooks, NetSuite, and more. Never waste time reconciling transactions again.',
  },
  {
    color: 'bg-[#93C5FD]',
    icon: (
      <svg width="40" height="40" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" stroke="#fff" opacity="0.4" />
        <path d="M12 8v4l3 3" stroke="#fff" opacity="0.7"/>
      </svg>
    ),
    title: 'Customer Portal',
    description: 'Offer your clients the convenience of a self-service portal to view invoices, pay balances, and manage their accounts.',
  },
  {
    color: 'bg-[#A78BFA]',
    icon: (
      <svg width="40" height="40" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="6" y="9" width="12" height="7" rx="2" stroke="#fff" fill="none"/>
        <circle cx="18" cy="7" r="2" stroke="#fff" fill="none"/>
      </svg>
    ),
    title: 'Credit Card Vault',
    description: 'Store customer payment details securely for faster, hassle-free transactions—100% PCI compliant.',
  },
  {
    color: 'bg-[#93C5FD]',
    icon: (
      <svg width="40" height="40" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="6" y="9" width="12" height="7" rx="2" stroke="#fff" fill="none"/>
        <path d="M8 13h2M14 13h2" stroke="#fff"/>
      </svg>
    ),
    title: 'Invoicing',
    description: 'Create and send professional invoices in seconds. Automate follow-ups to ensure you’re always getting paid on time.',
  },
  {
    color: 'bg-[#6EE7B7]',
    icon: (
      <svg width="40" height="40" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="6" y="9" width="12" height="7" rx="2" stroke="#fff" fill="none"/>
        <path d="M12 8v8m-4-4h8" stroke="#fff"/>
      </svg>
    ),
    title: 'Recurring Billing',
    description: 'Easily manage subscriptions or regular payments without the repetitive work.',
  },
  {
    color: 'bg-[#93C5FD]',
    icon: (
      <svg width="40" height="40" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" stroke="#fff" opacity="0.4" />
        <path d="M8 13s1-2 4-2 4 2 4 2" stroke="#fff"/>
      </svg>
    ),
    title: 'Payments',
    description: 'Accept payments faster with flexible options, including credit cards, ACH, and e-checks.',
  },
];

const Working = () => {
  return (
    <section className="bg-[#0587FF] rounded-t-[60px] rounded-b-[60px] py-12 px-4 md:px-0 flex flex-col items-center min-h-screen">
  <div className="max-w-4xl w-full text-center mx-auto">
    <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-3 relative inline-block">
      Forget your invoicing woes. We’ve got you.
      <span className="block">
        <svg className="mx-auto mt-2" width="320" height="24" viewBox="0 0 320 24" fill="none">
          <path
            d="M10 20 Q 50 10, 90 20 Q 130 30, 170 12 Q 200 0, 240 18 Q 280 36, 310 10"
            stroke="#93C5FD"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.7"
            fill="none"
          />
        </svg>
      </span>
    </h2>
    <div className="flex flex-col md:flex-row justify-center items-center gap-7 md:gap-4 mt-10 mb-4">
      {/* ...features code, unchanged... */}
    </div>
    <p className="text-xl text-white font-extrabold text-center mt-10 mb-4">
      Features to speed up your cash flow and simplify your invoicing.
    </p>
  </div>
  <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-4 mb-2">
    {cardFeatures.map((c, i) => (
      <div
        key={i}
        className={`${c.color} rounded-2xl p-7 flex flex-col items-start shadow-md min-h-[210px]
        transition-all duration-300 ease-in-out
        hover:scale-105 hover:-translate-y-2 hover:shadow-xl`}
      >
        <div className="mb-4">{c.icon}</div>
        <div className="font-extrabold text-xl text-white mb-2">{c.title}</div>
        <div className="text-white text-base opacity-90">{c.description}</div>
      </div>
    ))}
  </div>
</section>

  );
};

export default Working;
