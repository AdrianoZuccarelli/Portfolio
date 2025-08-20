import React from 'react';
import { ExternalLink, Eye } from 'lucide-react';

const ProjectsSection: React.FC = () => {
  const projects = [
    {
      title: 'Cliengo HUB',
      subtitle: 'Generative AI Platform',
      description: 'Revolutionary conversational AI platform that helps businesses automate customer interactions with advanced natural language processing.',
      role: 'Lead UX Designer',
      results: 'Increased user engagement by 60%, reduced customer support tickets by 40%',
      image: 'https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['AI/ML', 'Conversational UI', 'Data Visualization']
    },
    {
      title: 'QUIERO! Redesign',
      subtitle: 'E-commerce Platform Overhaul',
      description: 'Complete redesign of Latin America\'s leading marketplace, focusing on mobile-first approach and streamlined user journey.',
      role: 'Senior UX Designer',
      results: 'Sales increased 28%, mobile conversion improved 45%',
      image: 'https://images.pexels.com/photos/6214479/pexels-photo-6214479.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['E-commerce', 'Mobile-First', 'Marketplace']
    },
    {
      title: 'Arredo E-commerce Optimization',
      subtitle: 'Furniture Shopping Experience',
      description: 'UX optimization for furniture e-commerce platform, implementing AR visualization and personalized recommendations.',
      role: 'UX Product Designer',
      results: 'Cart abandonment reduced 35%, average session time +50%',
      image: 'https://images.pexels.com/photos/6782351/pexels-photo-6782351.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['AR/VR', 'E-commerce', 'Personalization']
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-forest-green mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                      <Eye size={16} />
                    </button>
                    <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{project.title}</h3>
                  <p className="text-forest-green font-medium text-sm">{project.subtitle}</p>
                </div>

                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-gray-900 mb-1">Role:</div>
                  <div className="text-sm text-gray-700">{project.role}</div>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-gray-900 mb-1">Results:</div>
                  <div className="text-sm text-forest-green font-medium">{project.results}</div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-forest-green/10 text-forest-green text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;