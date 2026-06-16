import { Twitter, Instagram, Youtube } from 'lucide-react';

const footerLinks = {
  Courses: ['UI/UX Design', 'Mobile Developer', 'Machine Learning', 'Web Developer'],
  Menu: ['Home', 'Courses', 'Testimonial', 'Mentor'],
  About: ['Contact us', 'Privacy and Policy', 'Terms and Condition', 'FAQ'],
};

export default function Footer() {
  return (
    <footer className="w-full bg-[#1B4332] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="text-xl font-bold mb-4">
              <span className="text-white">Course</span>
              <span className="text-green-400">space</span>
            </div>
            <p className="text-sm text-green-200 leading-relaxed mb-6">
              Coursespace is an online learning platform that has been operating since 2010 until now.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                id="footer-instagram"
                href="#instagram"
                className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                id="footer-twitter"
                href="#twitter"
                className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={15} />
              </a>
              <a
                id="footer-youtube"
                href="#youtube"
                className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center hover:bg-green-600 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white mb-5">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm text-green-300 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-green-800 pt-6">
          <p className="text-xs text-green-400 text-center">
            © {new Date().getFullYear()} Coursespace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
