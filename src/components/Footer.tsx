import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  onOpenQuote?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="w-full bg-[#f9f2ed] border-t border-[#dfc0b7]/30 text-[#1d1b18]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-12 md:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: OOH JAY */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-3">
            <div className="flex items-baseline gap-2">
              <span
                className="text-[20px] font-medium tracking-tight text-[#1d1b18]"
                style={{ fontFamily: "'Newsreader', Georgia, serif" }}
              >
                OOH JAY
              </span>
              <span className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#7b542b]">Abeokuta · Nigeria</span>
            </div>
            <p className="text-[14px] leading-6 text-[#58423c] max-w-sm">
              Trusted plumbers for homes and workplaces. Based on Abiola Way, Abeokuta and serving Lagos, Ogun, and families building from abroad with honest prices and neat work.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold tracking-[0.04em] uppercase text-[#1d1b18]">Pages</h3>
            <ul className="flex flex-col gap-2 text-[14px] text-[#58423c]">
              <li>
                <Link to="/services" className="hover:text-[#1d1b18] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[#1d1b18] transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#1d1b18] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#1d1b18] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#1d1b18] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Emergency & WhatsApp */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="text-[13px] font-semibold tracking-[0.04em] uppercase text-[#1d1b18]">Reach us directly</h3>
            <div className="flex flex-col gap-3 text-[14px] text-[#58423c]">
              <div className="flex flex-col gap-2">
                <a href="tel:+2349031386928" className="font-semibold text-[#1d1b18] hover:text-[#a43716] transition-colors">
                  +234 903 138 6928 (Call anytime)
                </a>
                <a
                  href="https://wa.me/2349031386928"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#1d1b18] transition-colors"
                >
                  Send photos on WhatsApp
                </a>
                <a href="mailto:inquiries@oohjay.com" className="hover:text-[#1d1b18] transition-colors text-[13px]">
                  inquiries@oohjay.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: OOH JAY Promise */}
          <div className="sm:col-span-2 lg:col-span-3 flex flex-col gap-3">
            <div className="mt-1 p-4 bg-[#fff8f3] rounded-xl border border-[#dfc0b7]/30 flex flex-col gap-1.5 shadow-sm">
              <p className="text-[13px] font-semibold tracking-[0.02em] text-[#1d1b18]">Our promise on every visit</p>
              <p className="text-[13px] leading-5 text-[#58423c]">
                Every pipe and fitting is checked under pump pressure and swept clean before we pack up.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#dfc0b7]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[13px] text-[#8b716a]">© {new Date().getFullYear()} OOH JAY Plumbing Services Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="tel:+2349031386928" className="text-[13px] text-[#8b716a] hover:text-[#1d1b18] transition-colors">
              Call us
            </a>
            <Link to="/pricing" className="text-[13px] text-[#8b716a] hover:text-[#1d1b18] transition-colors">
              How we price
            </Link>
            <button onClick={scrollToTop} className="text-[13px] text-[#8b716a] hover:text-[#1d1b18] transition-colors cursor-pointer">
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
