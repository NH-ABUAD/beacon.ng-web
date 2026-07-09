const Navbar = () => {
  return (
    <nav className="w-full px-6 py-3 border border-[#FFFFFF] bg-white shadow-md ">
        <div className="mt-5 flex flex-row items-center justify-between gap-6">

    {/* Logo and Title */}
      <div className="flex items-center gap-2  ml-[3%] ">
            <span className="w-6 h-6 rounded-full bg-black inline-block" />
            <span className="text-[25px] font-bold tracking-wide">BEACON</span>
          </div>

          {/* Nav Links*/}  
            <ul  className="flex flex-row gap-10 text-[18px] uppercase text-[#00000080]"  style={{ fontFamily: 'Inter, sans-serif' }}>
                <li>
                  <a href="/" className="block cursor-pointer transition-all duration-200 hover:font-semibold hover:text-slate-950">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/crime-map" className="block cursor-pointer transition-all duration-200 hover:font-semibold hover:text-slate-950">
                    Crime Map
                  </a>
                </li>
                <li>
                  <a href="/review" className="block cursor-pointer transition-all duration-200 hover:font-semibold hover:text-slate-950">
                    Review
                  </a>
                </li>
            </ul>

                    {/* Auth Links*/}
            <div className="flex flex-row gap-3 text-[18px] text-slate-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                <button className="rounded-lg text-white bg-[#000080] border border-slate-300 px-6 py-1 transition uppercase  text-[16px]">Register</button>
                <button className="rounded-lg text-white bg-[#000080] px-6 py-2 text-[16px] uppercase">Login</button>
            </div>


      </div>
    </nav>
  )
}

export default Navbar
