import { useState } from 'react';
import { Menu, X, Instagram, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'الخدمات', href: '#services' },
    { label: 'أعمالنا', href: '#portfolio' },
    { label: 'طلب مشروع جديد', href: '#request' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section - Right Side */}
          <div className="flex items-center gap-3 cursor-pointer group">
            {/* Logo Icon */}
            <img 
              src="/images/logo-icon.png" 
              alt="شعار جراند" 
              className="h-12 w-12 transition-transform duration-300 ease-out group-hover:scale-110"
            />
            {/* Main Logo */}
            <img 
              src="/images/image1.png" 
              alt="شعار جراند الكامل" 
              className="h-10 w-auto hidden sm:block transition-transform duration-300 ease-out group-hover:scale-110"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-gray-700 hover:text-[#41C0F0] transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Icons - Left Side */}
          <div className="flex items-center gap-4">
            {/* Social Links */}
            <div className="hidden sm:flex gap-3">
              <a
                href="https://instagram.com/graand_ksa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                title="Instagram"
              >
                <Instagram size={20} className="text-[#1E478D]" />
              </a>
              <a
                href="tel:+966538798007"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                title="اتصل بنا"
              >
                <Phone size={20} className="text-[#1E478D]" />
              </a>
              <a
                href="mailto:info@graand.com"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                title="البريد الإلكتروني"
              >
                <Mail size={20} className="text-[#1E478D]" />
              </a>
            </div>



            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#41C0F0] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="px-4 py-3 space-y-3">
              <Button 
                className="w-full bg-[#41C0F0] hover:bg-[#2BA8D8] text-white rounded-full"
                onClick={() => {
                  setIsMenuOpen(false);
                  document.getElementById('request')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                ابدأ الآن
              </Button>
              <div className="flex gap-3 justify-center">
                <a
                  href="https://instagram.com/graand_ksa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                >
                  <Instagram size={20} className="text-[#1E478D]" />
                </a>
                <a
                  href="tel:+966538798007"
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                >
                  <Phone size={20} className="text-[#1E478D]" />
                </a>
                <a
                  href="mailto:info@graand.com"
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-300"
                >
                  <Mail size={20} className="text-[#1E478D]" />
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
