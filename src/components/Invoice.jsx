import React from "react";

const steps = [
  {
    title: "Sign Up for Free",
    desc: "Create your Chargezoom account in minutes—no credit card required.",
  },
  {
    title: "Connect with Your Accounting Software",
    desc: "Easily sync Chargezoom with tools like QuickBooks, NetSuite, or FreshBooks.",
  },
  {
    title: "Create Your First Invoice",
    desc: "Create and send invoices with integrated payment options.",
  },
  {
    title: "Get Paid, Automatically",
    desc: "Enjoy seamless payments directly synced with your accounting system.",
  },
];

const Invoice = () => (
  <section className="max-w-7xl mx-auto py-16 px-4 flex flex-col lg:flex-row items-center gap-12">
    {/* Left: Text */}
    <div className="w-full lg:w-1/2">
      <h2 className="text-4xl sm:text-5xl font-extrabold mb-8">
        Invoicing has <span className="text-blue-500">never been easier</span>.
      </h2>
      <h3 className="mb-5 text-lg text-gray-500 tracking-widest font-semibold uppercase">
        HOW IT WORKS
      </h3>
      <ul className="space-y-8">
        {steps.map(({title, desc}) => (
          <li key={title} className="flex items-start">
            <span className="flex-shrink-0 h-9 w-9 mr-4 mt-1 rounded-full bg-green-200 flex items-center justify-center">
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="#22c55e"
                strokeWidth="3"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="12" cy="12" r="11" fill="#bbf7d0" stroke="none" />
                <path
                  d="M7 13l3 3 7-7"
                  stroke="#22c55e"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <div className="font-bold text-xl text-gray-800 mb-1">{title}</div>
              <div className="text-gray-500">{desc}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>

    {/* Right: New Modern Illustration Image */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img
        src="https://user-gen-media-assets.s3.amazonaws.com/gemini_images/edae95b0-a400-4584-914a-17f342fd3e22.png"
        alt="Modern illustrated laptop with cup and paper"
        className="w-[420px] max-w-full"
      />
    </div>
  </section>
);

export default Invoice;
