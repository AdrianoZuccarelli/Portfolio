import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

const ExperienceSection: React.FC = () => {
  const experiences = [
    {
      year: '2022 - Present',
      company: 'TechFlow Solutions',
      role: 'Senior UX Product Designer',
      location: 'Remote',
      description: 'Lead UX initiatives for AI-powered financial products, driving user-centered design processes and implementing data-driven optimization strategies.',
      achievements: [
        'Increased user engagement by 45% through redesigned mobile interface',
        'Led cross-functional team of 12 in developing AI chatbot integration',
        'Reduced user onboarding time by 60% with streamlined UX flow'
      ]
    },
    {
      year: '2020 - 2022',
      company: 'Cliengo',
      role: 'UX Product Designer',
      location: 'Buenos Aires, Argentina',
      description: 'Designed and optimized conversational AI interfaces and customer engagement platforms for SMBs across Latin America.',
      achievements: [
        'Launched Cliengo HUB with generative AI capabilities',
        'Improved conversion rates by 35% through A/B testing methodology',
        'Designed mobile-first interface used by 50,000+ businesses'
      ]
    },
    {
      year: '2018 - 2020',
      company: 'QUIERO!',
      role: 'UX Designer',
      location: 'São Paulo, Brazil',
      description: 'Spearheaded complete platform redesign for e-commerce marketplace, focusing on user experience optimization and mobile responsiveness.',
      achievements: [
        'Led complete redesign increasing sales by 28%',
        'Implemented responsive design reducing bounce rate by 40%',
        'Developed design system adopted across 5 product lines'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-forest-green mx-auto"></div>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group hover:bg-gray-50 transition-colors duration-300 rounded-xl p-6 -mx-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Year and Location */}
                <div className="lg:w-1/4 flex-shrink-0">
                  <div className="flex items-center text-forest-green font-semibold mb-2">
                    <Calendar size={16} className="mr-2" />
                    {exp.year}
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin size={14} className="mr-2" />
                    {exp.location}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-3/4">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.role}</h3>
                  <h4 className="text-lg font-semibold text-forest-green mb-3">{exp.company}</h4>
                  <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>
                  
                  <div className="space-y-2">
                    <h5 className="font-semibold text-gray-900 mb-2">Key Achievements:</h5>
                    <ul className="list-disc list-inside space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-gray-700 text-sm">{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;