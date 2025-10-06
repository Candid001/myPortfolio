import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Tic-Tac-Toe',
      description: 'This game, Tic-Tac-Toe is a classic two-player game, also known as Noughts and Crosses or Xs and Os. Played on a 3x3 grid, players take turns marking a square with their symbol (X or O). The objective is to create a horizontal, vertical, or diagonal line of three identical symbols. The game ends when one player achieves this goal (a win), or all squares are filled without a winner (a draw). Simple yet strategic, Tic-Tac-Toe is often used as a fun introduction to game logic and programming concepts.',
      image: 'https://cdn.pixabay.com/photo/2015/09/17/15/44/game-944386_1280.jpg',
      tags: ['JavaScript', 'CSS', 'HTML'],
      liveUrl: 'https://tic-tac-toe-omega-livid.vercel.app/',
      githubUrl: 'https://github.com/Candid001/Tic-Tac-Toee'
    },
    {
      id: 2,
      title: 'Jiji Clone App',
      description: 'This is a clone of Jiji e-commerce website using React, focusing on functionality and responsive design skills.',
      image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'JavaScript', 'Tailwind'],
      liveUrl: 'https://github.com/Candid001/Jiji-Clone-Team-Larva2.git',
      githubUrl: 'https://github.com/Candid001/Jiji-Clone-Team-Larva2.git'
    },
    {
      id: 3,
      title: 'AliExpress Clone App',
      description: 'A functional clone of the AliExpress e-commerce platform, developed as a hands-on project during the JavaScript learning phase to enhance and apply web development skills.',
      image: 'https://i.postimg.cc/kGvcRQJ7/Capture.png',
      tags: ['JavaScript', 'CSS', 'HTML'],
      liveUrl: 'https://ali-express-clone-ebon.vercel.app/',
      githubUrl: 'https://github.com/Candid001/AliExpress-Clone.git'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for creating exceptional user experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-indigo-500 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full transition-colors duration-200"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full transition-colors duration-200"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/Candid001?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            <Github className="h-5 w-5" />
            <span>View All Projects</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;