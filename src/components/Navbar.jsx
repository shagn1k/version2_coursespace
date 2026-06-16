export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" id="nav-logo" className="flex items-center text-lg font-bold">
          <span className="text-gray-800">Course</span>
          <span className="text-green-500">space</span>
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            id="nav-home"
            href="#home"
            className="text-sm font-medium text-green-500 border-b-2 border-green-500 pb-0.5"
          >
            Home
          </a>
          <a
            id="nav-courses"
            href="#courses"
            className="text-sm font-medium text-gray-600 hover:text-green-500 transition-colors"
          >
            Courses
          </a>
          <a
            id="nav-testimonial"
            href="#testimonials"
            className="text-sm font-medium text-gray-600 hover:text-green-500 transition-colors"
          >
            Testimonial
          </a>
          <a
            id="nav-mentor"
            href="#mentors"
            className="text-sm font-medium text-gray-600 hover:text-green-500 transition-colors"
          >
            Mentor
          </a>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <a
            id="nav-login"
            href="#login"
            className="text-sm font-medium text-gray-700 hover:text-green-500 transition-colors border border-gray-300 rounded-full px-5 py-1.5"
          >
            Login
          </a>
          <a
            id="nav-signup"
            href="#signup"
            className="text-sm font-semibold bg-green-500 text-white rounded-full px-5 py-1.5 hover:bg-green-600 transition-colors"
          >
            Sign Up
          </a>
        </div>
      </div>
    </nav>
  );
}
