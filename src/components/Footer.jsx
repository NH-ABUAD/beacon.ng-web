import facebook from '../assets/images/facebook.png'
import X from '../assets/images/X.png'
import youtube from '../assets/images/youtube.png'
import linkeldn from '../assets/images/linkeldn.png'
import instagram from '../assets/images/instagram.png'

export default function Footer() {
  return (
    <footer className="bg-[#000080] text-white px-5 sm:px-10 lg:px-16 py-8 sm:py-10 lg:py-14">
      <div className="max-w-7xl mx-auto">
        {/* Top section */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8 sm:gap-10 lg:gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white inline-block shrink-0" />
            <span className="text-xl sm:text-2xl font-bold tracking-wide">BEACON</span>
          </div>

          {/* Links wrapper */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-x-10 lg:gap-x-16 gap-y-8">
            {/* Quick Links */}
            <div>
              <h4 className="text-[#D7E1F480] text-base sm:text-lg lg:text-[20px] mb-3">Quick Links</h4>
              <ul className="space-y-2 text-[#8A8FC7] text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Contact us */}
            <div>
              <h4 className="text-[#D7E1F480] text-base sm:text-lg lg:text-[20px] mb-3">Contact us</h4>
              <ul className="space-y-2 text-[#8A8FC7] text-sm">
                <li><a href="tel:07089075584" className="hover:text-white transition-colors">07089075584</a></li>
                <li>
                  <a href="mailto:support@logodommy.com" className="hover:text-white transition-colors break-all">
                    support@logodommy.com
                  </a>
                </li>
                <li className="leading-snug">
                  13, Femi Aderibigbe Close
                  <br />
                  Ifako Gbagada, Lagos.
                </li>
              </ul>
            </div>

            {/* Social media */}
            <div>
              <h4 className="text-[#D7E1F480] text-base sm:text-lg lg:text-[20px] font-semibold mb-3">Social media</h4>
              <div className="flex items-center gap-4">
                <a href="#" aria-label="Facebook" className="hover:opacity-80 transition-opacity">
                  <img src={facebook} alt="Facebook" className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a href="#" aria-label="Twitter / X" className="hover:opacity-80 transition-opacity">
                  <img src={X} alt="Twitter / X" className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a href="#" aria-label="Instagram" className="hover:opacity-80 transition-opacity">
                  <img src={instagram} alt="Instagram" className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a href="#" aria-label="YouTube" className="hover:opacity-80 transition-opacity">
                  <img src={youtube} alt="YouTube" className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
                <a href="#" aria-label="LinkedIn" className="hover:opacity-80 transition-opacity">
                  <img src={linkeldn} alt="LinkedIn" className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#3B3F9E] mt-8 sm:mt-10 pt-5">
          <p className="text-[#5C60A8] text-xs sm:text-sm">Designed by Wabtist</p>
        </div>
      </div>
    </footer>
  )
}