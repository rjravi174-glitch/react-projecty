import React from "react";

const footerLinks = {
  company: ["About", "FAQ's"],
  support: ["Support center", "Feedback", "Contact us"],
};

const Footer = () => {
  return (
    <footer id="contact" className="scroll-mt-24">
      

      <div className="bg-zinc-100">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-24">
          <div className="space-y-6">
            <a href="#" className="inline-block text-3xl font-bold text-zinc-900">
              Gr<span className="text-orange-500 uppercase">o</span>cify
            </a>

            <p className="max-w-xs text-sm leading-6 text-zinc-500">
              Bred for a high content of beneficial substances. Our products are
              all fresh and healthy.
            </p>

            <p className="text-sm text-zinc-700">2025 &copy; All Rights Reserved</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-zinc-900">Company</h3>
            <ul className="mt-6 space-y-5">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-base font-medium text-zinc-700 transition hover:text-orange-500"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-zinc-900">Support</h3>
            <ul className="mt-6 space-y-5">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-base font-medium text-zinc-700 transition hover:text-orange-500"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-zinc-900">Stay Connected</h3>
            <p className="mt-6 max-w-xs text-base leading-7 text-zinc-600">
              Questions or Feeback? We'd love to hear from you.
            </p>

            <form className="mt-6 flex max-w-sm overflow-hidden rounded-xl bg-white p-1">
              <input
                type="email"
                placeholder="Email Address"
                className="min-w-0 flex-1 px-5 py-4 text-sm text-zinc-700 outline-none placeholder:text-zinc-400"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-2xl font-bold text-white transition hover:bg-orange-600"
              >
                &gt;
              </button>
            </form>
          </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
