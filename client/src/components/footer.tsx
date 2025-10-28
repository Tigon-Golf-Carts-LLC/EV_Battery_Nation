import { Link } from "wouter";
import { Battery, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-700 text-white pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/evbd-logo.png" 
                alt="Electric Vehicle Battery Nation" 
                className="h-16 sm:h-20 md:h-24 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
              Electric Vehicle Battery Nation specializes in Electric Vehicle Batteries for Golf Carts, Low Speed Vehicle (LSV), 
              Neighborhood Electric Vehicle (NEV), and Medium Speed Vehicle (MSV) applications. 
              Trusted by over 10,000 customers nationwide for direct electric vehicle battery solutions.
            </p>
            
            {/* Footer Phone CTA */}
            <div className="bg-evbd-orange p-3 sm:p-4 rounded-lg">
              <h3 className="font-bold text-base sm:text-lg text-white mb-2">Need Help? Call Our EV Battery Experts</h3>
              <a 
                href="tel:1-844-888-7732" 
                className="text-lg sm:text-xl md:text-2xl font-bold hover:text-yellow-200 transition-colors flex items-center flex-wrap"
                data-testid="link-footer-call"
              >
                <Phone className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-white" />
                <span>1-844-888-7732</span>
              </a>
              <p className="text-xs sm:text-sm text-orange-100 mt-1">Monday - Saturday: 8AM - 5PM EST</p>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Products</h4>
            <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
              <li>
                <Link href="/products/golf-cart">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Golf Cart Batteries
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products/lsv">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    LSV Batteries
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products/nev">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    NEV Batteries
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products/msv">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    MSV Batteries
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products?voltage=6">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    6V Battery Series
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products?voltage=8">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    8V Battery Series
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products?voltage=12">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    12V Battery Series
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
              <li>
                <Link href="/battery-guide">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Battery Guide
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/battery-guide/voltage">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Voltage Guide
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/battery-guide/technology">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Technology Comparison
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/battery-guide/maintenance">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Maintenance Tips
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/battery-guide/installation">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Installation Guide
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/battery-selector">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Battery Selector
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300 text-sm sm:text-base">
              <li>
                <a 
                  href="tel:1-844-888-7732" 
                  className="hover:text-evbd-orange transition-colors font-semibold flex items-center"
                >
                  <Phone className="h-4 w-4 mr-1 text-evbd-blue" />
                  1-844-888-7732
                </a>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Technical Support
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/warranty">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Warranty Info
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/returns">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Returns
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/shipping">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Shipping Info
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-evbd-blue transition-colors cursor-pointer">
                    Contact Us
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-xs sm:text-sm text-center md:text-left">
              © 2025 Electric Vehicle Battery Nation. All rights reserved. Electric Vehicle Batteries for Golf Carts, LSV, NEV & MSV Specialists.
            </div>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link href="/privacy">
                <span className="text-gray-400 hover:text-evbd-blue transition-colors text-xs sm:text-sm cursor-pointer">
                  Privacy Policy
                </span>
              </Link>
              <Link href="/terms">
                <span className="text-gray-400 hover:text-evbd-blue transition-colors text-xs sm:text-sm cursor-pointer">
                  Terms of Service
                </span>
              </Link>
              <Link href="/sitemap">
                <span className="text-gray-400 hover:text-evbd-blue transition-colors text-xs sm:text-sm cursor-pointer">
                  Sitemap
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Contact Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-evbd-orange p-3 shadow-lg md:hidden z-50">
        <a 
          href="tel:1-844-888-7732" 
          className="flex items-center justify-center text-white font-bold text-sm sm:text-base"
          data-testid="link-mobile-call-bar"
        >
          <Phone className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-white flex-shrink-0" />
          <span className="truncate">Call: 1-844-888-7732</span>
        </a>
      </div>
    </footer>
  );
}
