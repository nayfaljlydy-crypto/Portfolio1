import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/graand_ksa', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const quickLinks = [
    { label: 'الرئيسية', href: '#home' },
    { label: 'الخدمات', href: '#services' },
    { label: 'أعمالنا', href: '#portfolio' },
    { label: 'طلب مشروع', href: '#request' },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#0D2B5F] to-[#0A1F42] text-white">
      {/* Main Footer Content */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img 
                src="/images/logo-icon.png" 
                alt="شعار جراند" 
                className="h-10 w-10"
              />
              <img 
                src="/images/image1.png" 
                alt="شعار جراند الكامل" 
                className="h-8 w-auto brightness-0 invert hidden sm:block"
              />
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              وكالة جراند متخصصة في الخدمات الإعلانية والتسويق الرقمي
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-[#41C0F0]">الروابط السريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-[#41C0F0]">الخدمات</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300 text-sm">تصميم الشعارات</a></li>
              <li><a href="#" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300 text-sm">الهويات البصرية</a></li>
              <li><a href="#" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300 text-sm">التسويق الرقمي</a></li>
              <li><a href="#" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300 text-sm">تصميم المواقع</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-[#41C0F0]">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-[#41C0F0] flex-shrink-0 mt-0.5" />
                <a href="tel:+966538798007" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300 text-sm">
                  +966 53 8798 007
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-[#41C0F0] flex-shrink-0 mt-0.5" />
                <a href="mailto:info@graand.com" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300 text-sm">
                  info@graand.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#41C0F0] flex-shrink-0 mt-0.5" />
                <span className="text-blue-200 text-sm">
                  المملكة العربية السعودية
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-900 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <p className="text-blue-200 text-sm">
            جميع الحقوق محفوظة © {currentYear} وكالة جراند
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-900 hover:bg-[#41C0F0] text-white p-3 rounded-full transition-all duration-300 hover:shadow-lg"
                  aria-label={social.label}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          {/* Additional Links */}
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300">
              سياسة الخصوصية
            </a>
            <a href="#" className="text-blue-200 hover:text-[#41C0F0] transition-colors duration-300">
              شروط الاستخدام
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
