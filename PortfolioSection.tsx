import { ExternalLink } from 'lucide-react';

export default function PortfolioSection() {
  const projects = [
    {
      id: 1,
      title: 'تصميم هوية بصرية',
      category: 'الهويات البصرية',
      image: '/images/image2.png',
      description: 'هوية بصرية متكاملة لشركة تقنية رائدة',
    },
    {
      id: 2,
      title: 'شعار احترافي',
      category: 'تصميم الشعارات',
      image: '/images/image3.png',
      description: 'شعار مميز يعكس قيم الشركة والابتكار',
    },
    {
      id: 3,
      title: 'حملة تسويقية',
      category: 'التسويق الرقمي',
      image: '/images/image1.png',
      description: 'حملة تسويقية متكاملة عبر وسائل التواصل الاجتماعي',
    },
    {
      id: 4,
      title: 'موقع ويب عصري',
      category: 'تصميم المواقع',
      image: '/images/image4.png',
      description: 'موقع ويب حديث وسهل الاستخدام متوافق مع جميع الأجهزة',
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-[#F5FBFF]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0D2B5F] mb-4">
            أعمالنا المتميزة
          </h2>
          <p className="text-lg text-[#939598] max-w-2xl mx-auto">
            مجموعة من أفضل المشاريع التي أنجزناها لعملائنا الكرام
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-80 overflow-hidden bg-gradient-to-br from-[#F5FBFF] to-white flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-4/5 h-4/5 object-contain group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B5F] via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-end justify-between p-6">
                  <div className="text-white">
                    <p className="text-sm font-medium text-[#41C0F0] mb-2">{project.category}</p>
                    <h3 className="text-xl font-bold">{project.title}</h3>
                  </div>
                  <button className="bg-[#41C0F0] hover:bg-[#2BA8D8] text-white p-3 rounded-full transition-colors duration-300">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm text-[#41C0F0] font-medium mb-2">{project.category}</p>
                <h3 className="text-xl font-bold text-[#0D2B5F] mb-2">{project.title}</h3>
                <p className="text-[#939598] text-sm">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 bg-[#41C0F0] hover:bg-[#2BA8D8] text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg">
            عرض جميع الأعمال
            <ExternalLink size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
