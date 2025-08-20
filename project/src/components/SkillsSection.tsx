import React from 'react';
import { Lightbulb, PenTool as Tool } from 'lucide-react';

const SkillsSection: React.FC = () => {
  const coreSkills = [
    'User Experience Design',
    'User Interface Design',
    'User Research & Testing',
    'Information Architecture',
    'Interaction Design',
    'Design Systems',
    'Mobile-First Design',
    'Data-Driven Design',
    'Conversion Optimization',
    'Accessibility (WCAG)',
    'Design Thinking',
    'Agile Methodology'
  ];

  const tools = [
    'Figma',
    'Sketch',
    'Adobe Creative Suite',
    'Principle',
    'InVision',
    'Miro',
    'Hotjar',
    'Google Analytics',
    'Maze',
    'Zeplin',
    'Abstract',
    'Notion'
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-forest-green mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Core Skills */}
          <div>
            <div className="flex items-center mb-8">
              <Lightbulb className="text-forest-green mr-3" size={24} />
              <h3 className="text-2xl font-bold text-gray-900">Core Skills</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreSkills.map((skill, index) => (
                <div
                  key={index}
                  className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow duration-200 border border-gray-100"
                >
                  <span className="text-gray-800 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <div className="flex items-center mb-8">
              <Tool className="text-forest-green mr-3" size={24} />
              <h3 className="text-2xl font-bold text-gray-900">Tools</h3>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className="p-3 bg-white rounded-lg hover:shadow-md transition-shadow duration-200 border border-gray-100 text-center"
                >
                  <span className="text-gray-800 font-medium text-sm">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;