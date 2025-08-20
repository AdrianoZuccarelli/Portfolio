import React from 'react';
import { GraduationCap, Award } from 'lucide-react';

const EducationSection: React.FC = () => {
  const education = [
    {
      year: '2023',
      institution: 'Google UX Design Certificate',
      course: 'Advanced UX Design & Research',
      type: 'certification'
    },
    {
      year: '2022',
      institution: 'Nielsen Norman Group',
      course: 'UX Management & Strategy',
      type: 'certification'
    },
    {
      year: '2021',
      institution: 'Interaction Design Foundation',
      course: 'Mobile User Experience Design',
      type: 'certification'
    },
    {
      year: '2019',
      institution: 'University of Buenos Aires',
      course: 'Digital Design & User Experience',
      type: 'course'
    },
    {
      year: '2017',
      institution: 'Platzi',
      course: 'Frontend Development & Design Systems',
      type: 'course'
    },
    {
      year: '2015 - 2017',
      institution: 'Universidad de Palermo',
      course: 'Bachelor in Graphic Design',
      type: 'degree'
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'degree':
        return <GraduationCap size={20} className="text-forest-green" />;
      case 'certification':
        return <Award size={20} className="text-forest-green" />;
      default:
        return <GraduationCap size={20} className="text-forest-green" />;
    }
  };

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Education & Training
          </h2>
          <div className="w-24 h-1 bg-forest-green mx-auto"></div>
        </div>

        <div className="space-y-6">
          {education.map((item, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 p-6 hover:bg-gray-50 rounded-xl transition-colors duration-200"
            >
              <div className="flex-shrink-0 mt-1">
                {getIcon(item.type)}
              </div>
              
              <div className="flex-grow">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{item.course}</h3>
                  <span className="text-sm font-medium text-forest-green">{item.year}</span>
                </div>
                <p className="text-gray-700 font-medium">{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;