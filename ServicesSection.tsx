import { Palette, Zap, TrendingUp, Smartphone } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: 'تصميم الشعارات',
      description: 'تصميم شعارات فريدة واحترافية تعكس هوية علامتك التجارية',
      icon: Palette,
    },
    {
      id: 2,
      title: 'الهويات البصرية',
      description: 'إنشاء هويات بصرية متكاملة تشمل الألوان والخطوط والعناصر التصميمية',
      icon: Zap,
    },
    {
      id: 3,
      title: 'التسويق الرقمي',
      description: 'خدمات تسويق رقمي شاملة لزيادة حضورك على الإنترنت',
      icon: TrendingUp,
    },
    {
      id: 4,
      title: 'تصميم المواقع',
      description: 'تطوير مواقع ويب حديثة وسهلة الاستخدام متوافقة مع جميع الأجهزة',
      icon: Smartphone,
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0D2B5F] mb-4">
            خدماتنا المتميزة
          </h2>
          <p className="text-lg text-[#939598] max-w-2xl mx-auto">
            نقدم مجموعة شاملة من الخدمات الإبداعية والتسويقية لنساعدك على تحقيق أهدافك
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group bg-white border border-[#E5EBF0] rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Icon Container */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#F5FBFF] rounded-xl flex items-center justify-center group-hover:bg-[#41C0F0] transition-colors duration-300">
                    <IconComponent className="text-[#41C0F0] group-hover:text-white w-8 h-8 transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[#0D2B5F] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#939598] leading-relaxed">
                  {service.description}
                </p>

                {/* Decorative Line */}
                <div className="mt-6 h-1 w-0 bg-gradient-to-r from-[#41C0F0] to-[#0D2B5F] group-hover:w-12 transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-[#F5FBFF] to-white rounded-2xl p-8 border border-[#E5EBF0]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-[#41C0F0] mb-2">100+</p>
              <p className="text-[#939598]">مشروع منجز</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#41C0F0] mb-2">50+</p>
              <p className="text-[#939598]">عميل سعيد</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#41C0F0] mb-2">10+</p>
              <p className="text-[#939598]">سنوات خبرة</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
