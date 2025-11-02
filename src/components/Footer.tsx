import React from 'react';
import { Code, Github, ExternalLink, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const features = [
    { name: 'Responsive Design', description: 'Mobile-first approach with custom media queries' },
    { name: 'Interactive Quiz', description: 'Dynamic JavaScript functionality with state management' },
    { name: 'Image Carousel', description: 'Smooth transitions with auto-play and manual controls' },
    { name: 'API Integration', description: 'Simulated real-time data fetching and display' }
  ];

  const technologies = [
    'React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript ES6+'
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-gradient-to-r from-teal-500 to-blue-500 rounded-lg">
                <Code className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">AdvancedWeb</span>
            </div>
            <p className="text-gray-400">
              Demonstrating advanced web development techniques with responsive design, 
              interactive JavaScript, and API integration.
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Features</h3>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="text-gray-400 hover:text-teal-400 transition-colors">
                  <div className="font-medium">{feature.name}</div>
                  <div className="text-sm text-gray-500">{feature.description}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm hover:bg-gray-700 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Project Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Project Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-400">
                <Heart className="h-4 w-4 text-red-500" />
                <span className="text-sm">Built with passion</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400 hover:text-teal-400 transition-colors cursor-pointer">
                <Github className="h-4 w-4" />
                <span className="text-sm">View on GitHub</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400 hover:text-teal-400 transition-colors cursor-pointer">
                <ExternalLink className="h-4 w-4" />
                <span className="text-sm">Live Demo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Design Info */}
        <div className="bg-gray-800 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4">Responsive Breakpoints</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="text-teal-400 font-bold text-2xl mb-2">&lt; 768px</div>
              <div className="text-sm text-gray-300">Mobile First</div>
              <div className="text-xs text-gray-400 mt-1">Optimized for touch interactions</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="text-purple-400 font-bold text-2xl mb-2">768px - 1024px</div>
              <div className="text-sm text-gray-300">Tablet</div>
              <div className="text-xs text-gray-400 mt-1">Balanced layouts and spacing</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-4">
              <div className="text-blue-400 font-bold text-2xl mb-2">&gt; 1024px</div>
              <div className="text-sm text-gray-300">Desktop</div>
              <div className="text-xs text-gray-400 mt-1">Rich interactions and content</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Advanced Web Development Demo. Task 3 Implementation.
            </div>
            <div className="text-gray-400 text-sm">
              Timeline: 9 Days • Status: Complete
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;