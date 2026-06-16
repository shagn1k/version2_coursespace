export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="w-full max-w-[1440px] mx-auto px-10 lg:px-20 flex items-center justify-between h-[68px]">

        {/* Logo — far left */}
        <div className="flex-shrink-0 cursor-pointer">
          <span className="font-extrabold text-[#1a2e1a] text-xl tracking-tight">Course</span>
          <span className="font-extrabold text-[#2D8C5E] text-xl tracking-tight">space</span>
        </div>

        {/* Nav links — true center */}
        <div className="flex items-center gap-10">
          <a
            id="nav-home"
            href="#home"
            className="relative text-[#2D8C5E] text-[15px] font-semibold pb-1 group"
          >
            Home
            {/* Active underline indicator */}
            <span className="absolute bottom-[-2px] left-0 right-0 h-[2.5px] bg-[#2D8C5E] rounded-full" />
          </a>
          <a
            id="nav-courses"
            href="#courses"
            className="text-[#555f6e] text-[15px] font-medium hover:text-[#2D8C5E] transition-colors duration-200"
          >
            Courses
          </a>
          <a
            id="nav-testimonial"
            href="#testimonials"
            className="text-[#555f6e] text-[15px] font-medium hover:text-[#2D8C5E] transition-colors duration-200"
          >
            Testimonial
          </a>
          <a
            id="nav-mentor"
            href="#mentors"
            className="text-[#555f6e] text-[15px] font-medium hover:text-[#2D8C5E] transition-colors duration-200"
          >
            Mentor
          </a>
        </div>

        {/* Auth buttons — far right */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            id="nav-login"
            className="px-6 py-[9px] text-[15px] font-medium text-[#374151] border border-[#d1d5db] rounded-full hover:bg-gray-50 transition-colors duration-200"
          >
            Login
          </button>
          <button
            id="nav-signup"
            className="px-6 py-[9px] text-[15px] font-semibold text-white bg-[#1B5E42] rounded-full hover:bg-[#164d37] transition-colors duration-200"
          >
            Sign Up
          </button>
        </div>

      </div>
    </nav>
  );
}
