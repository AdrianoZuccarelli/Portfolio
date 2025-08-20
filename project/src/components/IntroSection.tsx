import React from 'react';

const IntroSection: React.FC = () => {
  return (
    <section id="intro" className="pt-24 pb-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-8 animate-fade-in">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-forest-green to-green-700 rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold text-white">AZ</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Adriano Zuccarelli
            </h2>
            <p className="text-xl text-forest-green font-medium mb-6">
              UX Product Designer
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto animate-slide-up">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Product Designer with end-to-end experience from research to optimization. 
              Specialized in UX, innovative and scalable solutions, Data-Driven and Mobile-First 
              methodologies. Experience in the financial sector and AI-powered products.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-4 py-2 bg-forest-green/10 text-forest-green rounded-full text-sm font-medium">
                UX Research
              </span>
              <span className="px-4 py-2 bg-forest-green/10 text-forest-green rounded-full text-sm font-medium">
                Data-Driven Design
              </span>
              <span className="px-4 py-2 bg-forest-green/10 text-forest-green rounded-full text-sm font-medium">
                Mobile-First
              </span>
              <span className="px-4 py-2 bg-forest-green/10 text-forest-green rounded-full text-sm font-medium">
                AI Integration
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;