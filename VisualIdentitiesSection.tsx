import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import ProjectModal from './ProjectModal';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  images: string[];
  details?: string;
  coverImage: string;
}

export default function VisualIdentitiesSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects: Project[] = [
    {
      id: 1,
      title: 'جمعية ملاذ',
      category: 'الهويات البصرية',
      description: 'هوية بصرية متكاملة لجمعية ملاذ الخيرية، تجمع بين الحنان والاحترافية في التصميم.',
      images: [
        '/images/page-1.png',
        '/images/page-2.png',
        '/images/page-3.png',
        '/images/page-4.png',
        '/images/page-5.png',
        '/images/page-6.png',
        '/images/page-7.png',
        '/images/page-8.png',
      ],
      details: 'تم تطوير هوية بصرية شاملة لجمعية ملاذ تشمل الشعار والألوان والخطوط والعناصر الزخرفية. الهوية تعكس قيم الجمعية وتركز على الرعاية والأمان والحنان تجاه الأطفال والأيتام.',
      coverImage: '/images/page-1.png',
    },
    {
      id: 2,
      title: 'الدليل الإرشادي للهوية البصرية',
      category: 'الهويات البصرية',
      description: 'دليل شامل يوضح كيفية استخدام الهوية البصرية بشكل صحيح وموحد',
      images: [
        '/images/project2-01.jpg',
        '/images/project2-02.jpg',
        '/images/project2-03.jpg',
        '/images/project2-04.jpg',
        '/images/project2-05.jpg',
        '/images/project2-06.jpg',
        '/images/project2-07.jpg',
        '/images/project2-08.jpg',
        '/images/project2-09.jpg',
        '/images/project2-10.jpg',
        '/images/project2-11.jpg',
        '/images/project2-12.jpg',
        '/images/project2-13.jpg',
        '/images/project2-14.jpg',
        '/images/project2-15.jpg',
        '/images/project2-16.jpg',
        '/images/project2-17.jpg',
        '/images/project2-18.jpg',
      ],
      details: 'دليل إرشادي شامل يتضمن معايير الهوية البصرية والألوان والخطوط وأنماط التصميم والتطبيقات المختلفة.',
      coverImage: '/images/project2-01.jpg',
    },
  ];

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0D2B5F] mb-4">
            الهويات البصرية المتميزة
          </h2>
          <p className="text-lg text-[#939598] max-w-2xl mx-auto">
            مجموعة من أفضل الهويات البصرية التي صممناها لعملائنا الكرام
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={() => handleOpenModal(project)}
            >
              {/* Image Container */}
              <div className="relative h-80 overflow-hidden bg-gradient-to-br from-[#F5FBFF] to-white flex items-center justify-center">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B5F] via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-end justify-between p-6">
                  <div className="text-white">
                    <p className="text-sm font-medium text-[#41C0F0] mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold">{project.title}</h3>
                  </div>
                  <button className="bg-[#41C0F0] hover:bg-[#2BA8D8] text-white p-3 rounded-full transition-colors duration-300">
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm text-[#41C0F0] font-medium mb-2">
                  {project.category}
                </p>
                <h3 className="text-xl font-bold text-[#0D2B5F] mb-2">
                  {project.title}
                </h3>
                <p className="text-[#939598] text-sm line-clamp-2">
                  {project.description}
                </p>

                {/* Image Count Badge */}
                {project.images.length > 1 && (
                  <div className="mt-4 inline-block bg-[#F5FBFF] text-[#0D2B5F] text-xs font-medium px-3 py-1 rounded-full">
                    {project.images.length} صور
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 bg-[#41C0F0] hover:bg-[#2BA8D8] text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg">
            عرض جميع الأعمال
            <ExternalLink size={20} />
          </button>
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          project={selectedProject}
        />
      )}
    </section>
  );
}
