import React from 'react';
import { ArrowRight, Laptop, Smartphone, Tablet } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-20 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Advanced Styling &{' '}
            <span className="bg-gradient-to-r from-teal-500 to-blue-500 bg-clip-text text-transparent">
              JavaScript
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover interactive web development with responsive design, dynamic content, 
            and real-time API integration. Experience modern web technologies in action.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <button className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
              <span>Explore Features</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full hover:bg-gray-50 transition-all duration-200">
              View Source Code
            </button>
          </div>

          {/* Responsive Design Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Mobile First</h3>
              <p className="text-gray-600">Optimized for mobile devices with touch-friendly interactions</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Tablet className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Tablet Ready</h3>
              <p className="text-gray-600">Perfect layouts for tablet screens and medium devices</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Laptop className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Desktop Enhanced</h3>
              <p className="text-gray-600">Rich desktop experience with advanced interactions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;