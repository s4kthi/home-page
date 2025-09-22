import React from "react";

const Footer = () => (
  <footer className="bg-[#111924] text-gray-300 pt-12 pb-8 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-12">
      {/* Logo and Social */}
      <div className="flex flex-col">
        {/* Logo */}
        <div className="flex items-center mb-4">
          {/* Logo SVG (replace with your actual logo SVG) */}
          <svg width="42" height="42" viewBox="0 0 48 48" fill="none">
            <rect x="6" y="14" width="36" height="20" rx="4" fill="#C1C3C9"/>
          </svg>
          <span className="ml-3 text-3xl font-semibold tracking-wide text-white">chargezoom</span>
        </div>
        {/* Socials */}
        <div className="flex items-center space-x-5 mb-8">
          <a href="#"><span className="sr-only">Facebook</span>
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" className="text-white hover:text-blue-400"><circle cx="14" cy="14" r="13" stroke="#FFF"/><path d="M18 14h-2v8H13v-8h-1v-2c0-.83.67-1.5 1.5-1.5H15V8h2v2.5h1V14z" stroke="#FFF" strokeWidth="1.5"/></svg>
          </a>
          <a href="#"><span className="sr-only">LinkedIn</span>
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" className="text-white hover:text-blue-400"><circle cx="14" cy="14" r="13" stroke="#FFF"/><rect x="10" y="12" width="2" height="6" fill="#FFF"/><rect x="16" y="15" width="2" height="3" fill="#FFF"/><circle cx="11" cy="10" r="1.1" fill="#FFF"/></svg>
          </a>
          <a href="#"><span className="sr-only">YouTube</span>
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" className="text-white hover:text-blue-400"><circle cx="14" cy="14" r="13" stroke="#FFF"/><rect x="10" y="12" width="8" height="4" rx="2" fill="#FFF"/><polygon points="13,13 16,14 13,15" fill="#111924"/></svg>
          </a>
          <a href="#"><span className="sr-only">X</span>
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" className="text-white hover:text-blue-400"><circle cx="14" cy="14" r="13" stroke="#FFF"/><path d="M11 11l6 6M17 11l-6 6" stroke="#FFF" strokeWidth="2"/></svg>
          </a>
        </div>
      </div>

      {/* Navigation Columns */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 flex-1">
        <div>
          <div className="text-lg font-bold text-white tracking-wide mb-4">PRODUCT</div>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-300">Invoicing</a></li>
            <li><a href="#" className="hover:text-blue-300">Recurring Billing</a></li>
            <li><a href="#" className="hover:text-blue-300">Payments</a></li>
            <li><a href="#" className="hover:text-blue-300">Integrations</a></li>
            <li><a href="#" className="text-blue-400 hover:underline">Customer Portal</a></li>
            <li><a href="#" className="hover:text-blue-300">Credit Card Vault</a></li>
          </ul>
        </div>
        <div>
          <div className="text-lg font-bold text-white tracking-wide mb-4">PRICING</div>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-300">Pricing</a></li>
          </ul>
        </div>
        <div>
          <div className="text-lg font-bold text-white tracking-wide mb-4">RESOURCES</div>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-300">Blog</a></li>
            <li><a href="#" className="hover:text-blue-300">Knowledge Base</a></li>
            <li><a href="#" className="hover:text-blue-300">Developer Resources</a></li>
            <li><a href="#" className="hover:text-blue-300">Partnerships</a></li>
          </ul>
        </div>
        <div>
          <div className="text-lg font-bold text-white tracking-wide mb-4">COMPANY</div>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-300">About</a></li>
            <li><a href="#" className="hover:text-blue-300">Careers</a></li>
            <li><a href="#" className="hover:text-blue-300">Contact</a></li>
            <li><a href="#" className="hover:text-blue-300">Bug Bounty</a></li>
          </ul>
        </div>
      </div>
    </div>
    <hr className="my-8 border-gray-800"/>
    {/* Bottom legal */}
    <div className="max-w-7xl mx-auto text-sm text-gray-400">
      <p className="mb-2">
        Chargezoom is a Visa registered Service Provider and registered agent of Fiserv, Inc. and NorthAB, LLC.
        All trademarks, service marks, and trade names referenced are the property of their respective owners.
      </p>
      <p>
        Chargezoom, Inc. 2025 | US & Intl. Patents Pending | <a href="#" className="underline">Terms of Service</a> | <a href="#" className="underline">Privacy Policy</a>
      </p>
    </div>
  </footer>
);

export default Footer;
