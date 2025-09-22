import React from "react";

const testimonial = {
  quote: "“Everything in one single platform! Setup was quick and easy!”",
  author: "THOMAS P.",
  role: "PRESIDENT",
};

const TestimonialAndCTASection = () => (
  <section>
    {/* Testimonial Section */}
    <div className="bg-[#0587FF] rounded-t-[60px] py-16 px-4 text-center relative">
      {/* Decorative SVGs */}
      <svg width="150" height="120" className="absolute top-0 left-0" viewBox="0 0 150 120" fill="none">
        <path d="M10 80 Q60 20, 140 110" stroke="#6ee7b7" strokeWidth="8" fill="none" opacity="0.6" />
      </svg>

      <svg width="120" height="90" className="absolute top-2 right-0" viewBox="0 0 120 90" fill="none">
        <path d="M10 10 Q60 80, 110 30" stroke="#F7AFA3" strokeWidth="8" fill="none" opacity="0.6" />
      </svg>

      <div className="relative z-10 flex flex-col items-center mx-auto max-w-2xl">
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-5">{testimonial.quote}</h2>
        <div className="text-white text-lg font-semibold tracking-wider">
          {testimonial.author} <span className="font-normal">| {testimonial.role}</span>
        </div>
      </div>
    </div>

    {/* Call To Action Section */}
    <div className="w-full py-16 px-4 text-center bg-white">
      <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">Unlock seamless invoicing.</h2>
      <p className="text-lg text-gray-600 mb-8">
        Stop chasing payments and wasting time on accounting busywork. Start invoicing fast and getting paid faster.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition duration-300 transform hover:-translate-y-1">
          Sign Up for Free
        </button>
        <button className="border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-semibold py-3 px-8 rounded-lg transition duration-300 transform hover:-translate-y-1">
          See a Demo
        </button>
      </div>
    </div>
  </section>
);

export default TestimonialAndCTASection;
