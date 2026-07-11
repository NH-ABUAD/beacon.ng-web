import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Crime Map', href: '/crime-map' },
  { label: 'Review', href: '/review' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="w-full px-4 sm:px-6 py-3 border-b border-gray-100 bg-white shadow-md relative z-50">
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        {/* Logo and Title */}
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-black inline-block shrink-0" />
          <span className="text-lg sm:text-xl lg:text-[25px] font-bold tracking-wide">BEACON</span>
        </div>

        {/* Nav Links — desktop/tablet */}
        <ul
          className="hidden lg:flex flex-row gap-6 xl:gap-10 text-base xl:text-[18px] uppercase text-[#00000080]"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block cursor-pointer transition-all duration-200 hover:font-semibold hover:text-slate-950"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Auth Links — desktop/tablet */}
        <div className="hidden lg:flex flex-row gap-3 text-slate-900" style={{ fontFamily: 'Inter, sans-serif' }}>
          <button className="rounded-lg text-white bg-[#000080] border border-slate-300 px-5 xl:px-6 py-1.5 xl:py-2 transition uppercase text-sm xl:text-[16px]">
            Register
          </button>
          <button className="rounded-lg text-white bg-[#000080] px-5 xl:px-6 py-1.5 xl:py-2 uppercase text-sm xl:text-[16px]">
            Login
          </button>
        </div>

        {/* Hamburger — mobile/tablet only */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="lg:hidden p-2 text-[#000080]"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile/tablet dropdown menu */}
      {isOpen && (
        <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 pt-4">
          <ul className="flex flex-col gap-4 text-base uppercase text-[#00000080] mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block cursor-pointer transition-all duration-200 hover:font-semibold hover:text-slate-950"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            <button className="w-full sm:w-auto rounded-lg text-white bg-[#000080] border border-slate-300 px-6 py-2 transition uppercase text-sm">
              Register
            </button>
            <button className="w-full sm:w-auto rounded-lg text-white bg-[#000080] px-6 py-2 uppercase text-sm">
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar