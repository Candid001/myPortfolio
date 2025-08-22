import React from 'react';
import { Code, Palette, Zap, Globe } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code,
      skills: [
        { name: 'React', level: 95 },
        { name: 'JavaScript', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'HTML', level: 95},
        // { name: 'Next.js', level: 88 },
        // { name: 'Vue.js', level: 85 },
      ]
    },
    {
      title: 'Styling & Design',
      icon: Palette,
      skills: [
        { name: 'Tailwind CSS', level: 95 },
        { name: 'CSS', level: 95 },
        { name: 'Styled Components', level: 85 },
        { name: 'Figma', level: 80 },
        // { name: 'Adobe XD', level: 75 },
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: Zap,
      skills: [
        { name: 'Git/GitHub', level: 90 },
        // { name: 'Webpack/Vite', level: 85 },
        // { name: 'Jest/Testing Library', level: 80 },
        // { name: 'Docker', level: 75 },
        // { name: 'AWS/Vercel', level: 80 },
      ]
    },
    // {
    //   title: 'Backend & Database',
    //   icon: Globe,
    //   skills: [
    //     { name: 'Node.js', level: 80 },
    //     { name: 'Express.js', level: 78 },
    //     { name: 'MongoDB', level: 75 },
    //     { name: 'PostgreSQL', level: 70 },
    //     { name: 'GraphQL', level: 72 },
    //   ]
    // }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Here's a comprehensive overview of my technical skills and the tools I use to create amazing web experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-indigo-500 transition-colors duration-300"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-indigo-600 rounded-lg">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-indigo-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Other Expertise</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              'Responsive Design',
              'SEO Optimization',
              'Performance Tuning',
              'UI/UX Design',
              'Cross-browser Testing',
              'Progressive Web Apps',
              'Code Review',
              'Team Leadership'
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-gray-700 text-gray-300 text-center py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-200"
              >
                <span className="text-sm font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;