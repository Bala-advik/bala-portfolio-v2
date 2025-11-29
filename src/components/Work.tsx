import React from "react";
import { PROJECTS } from "../../constants";
import Section from "./Section";
import { ExternalLink, Github } from "lucide-react";

const Work: React.FC = () => {
  return (
    <Section id="work" className="mt-20 md:mt-32">
      <div className="reveal-up mb-16 flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 transition-colors">
          Selected Works
        </h2>
        <p className="max-w-2xl text-gray-600 dark:text-gray-400 transition-colors">
          A showcase of projects that demonstrate my ability to solve complex
          problems with elegant code.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {PROJECTS.map((project, index) => (
          <div
            key={index}
            className="reveal-up group bg-white dark:bg-custom-dark/50 rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 hover:border-indigo-500/30 dark:hover:border-gray-600 transition-all hover:shadow-2xl hover:shadow-indigo-500/10"
          >
            <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-900">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="flex gap-2">
                  <button className="bg-white text-gray-900 p-3 rounded-full hover:bg-indigo-50 transition-colors">
                    <ExternalLink size={20} />
                  </button>
                  <button className="bg-gray-900 text-white p-3 rounded-full hover:bg-gray-800 transition-colors border border-gray-700">
                    <Github size={20} />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 transition-colors">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/10 rounded-full border border-indigo-100 dark:border-indigo-500/20 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Work;
