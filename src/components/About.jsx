import React from "react";
import { User, MapPin, Calendar, Award } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Calendar, label: "Years Experience", value: "2+" },
    { icon: Award, label: "Projects Completed", value: "10+" },
    { icon: User, label: "Happy Clients", value: "7+" },
    { icon: MapPin, label: "Based In", value: "Nigeria" },
  ];

  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About Me
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know more about my background, skills, and passion for
            creating amazing web experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a passionate frontend developer with over 2 years of
              experience creating beautiful, functional, and user-centered
              digital experiences. My journey began with a fascination for how
              design and technology intersect to solve real-world problems.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I specialize in React, TypeScript, and modern CSS frameworks which
              include Tailwind and Bootstrap, with a keen eye for design and
              user experience. I love collaborating with teams to bring ideas to
              life and am always eager to learn new technologies and best
              practices.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new design trends,
              contributing to open-source projects, or watching football match.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-indigo-500 transition-colors duration-300"
              >
                <div className="flex items-center space-x-3 mb-2">
                  <stat.icon className="h-5 w-5 text-indigo-400" />
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            My Approach
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Research & Planning
              </h4>
              <p className="text-gray-400">
                Understanding user needs and project requirements to create
                effective solutions.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Design & Prototype
              </h4>
              <p className="text-gray-400">
                Creating wireframes and prototypes to visualize the user
                experience.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Develop & Test
              </h4>
              <p className="text-gray-400">
                Building robust, scalable applications with thorough testing and
                optimization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
