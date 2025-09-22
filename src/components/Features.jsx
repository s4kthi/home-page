import React from 'react';

const Features = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start px-4 pt-16 pb-10">
      {/* Headline */}
      <div className="text-center relative mb-6 w-full flex justify-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 inline-block px-4">
          It’s time to ditch your invoicing{' '}
          <span className="relative inline-block">
            <span className="relative z-10">headaches</span>
            {/* Hand-drawn style circle */}
            <svg
              className="absolute left-0 top-0 z-0 pointer-events-none"
              width="105%"
              height="120%"
              viewBox="0 0 380 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ transform: 'translate(-8px, -8px)' }}
            >
              <ellipse
                cx="190"
                cy="40"
                rx="170"
                ry="32"
                stroke="#EB9788"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="22 12"
                opacity="0.7"
              />
            </svg>
          </span>
        </h1>
      </div>

      {/* Subtitle */}
      <p className="max-w-2xl text-center text-base md:text-lg text-gray-500 mb-12">
        Business is hard, but it doesn’t have to be. Stop stressing over payment delays, manual tasks, processing fees, and more with Chargezoom.
      </p>

      {/* Features Grid */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-10 mt-8">
        {/* Feature 1 */}
        <div className="flex flex-col items-center">
          {/* Icon */}
          <div className="mb-4">
            <svg width="44" height="44" fill="none" stroke="#586174" strokeWidth="2.2" viewBox="0 0 24 24">
              <rect x="3" y="4.75" width="18" height="14.5" rx="3" fill="#F3F4F6"/>
              <path d="M8 2v4" strokeLinecap="round"/>
              <path d="M16 2v4" strokeLinecap="round"/>
              <path d="M3 9.5h18" strokeLinecap="round"/>
              <path d="M9.5 14.5h5" strokeLinecap="round"/>
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 tracking-wide text-lg mb-2">DELAYED CASH FLOW</h3>
          <p className="text-gray-500 text-center text-base px-2">
            Stop chasing payments and waiting months for customers to pay invoices.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="flex flex-col items-center">
          <div className="mb-4">
            <svg width="44" height="44" fill="none" stroke="#586174" strokeWidth="2.2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" fill="#F3F4F6"/>
              <path d="M12 8v4l2.5 2.5" strokeLinecap="round"/>
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 tracking-wide text-lg mb-2">WASTED TIME</h3>
          <p className="text-gray-500 text-center text-base px-2">
            No more juggling spreadsheets, emails, and clunky payment systems.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="flex flex-col items-center">
          <div className="mb-4">
            <svg width="44" height="44" fill="none" stroke="#586174" strokeWidth="2.2" viewBox="0 0 24 24">
              <text x="12" y="21" textAnchor="middle" fontSize="28" fill="#F3F4F6">%</text>
            </svg>
          </div>
          <h3 className="font-semibold text-gray-900 tracking-wide text-lg mb-2">RUNAWAY PROCESSING FEES</h3>
          <p className="text-gray-500 text-center text-base px-2">
            Say goodbye to hidden payment processing fees that eat into your margins.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Features;
