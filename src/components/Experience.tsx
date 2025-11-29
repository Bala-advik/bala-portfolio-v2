import React from "react";
import { EXPERIENCE } from "../../constants";
import Section from "./Section";
import { Briefcase } from "lucide-react";

const Experience: React.FC = () => {
  return (
    <Section id="experience" className="pt-2 md:pt-4">
      <div className="reveal-up mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">
          Professional Journey
        </h2>
        <div className="h-1 w-20 bg-indigo-500 rounded-full" />
      </div>

      <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-3 md:ml-6 space-y-12 pb-12 transition-colors">
        {EXPERIENCE.map((exp, index) => (
          <div key={index} className="reveal-up relative pl-8 md:pl-12">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-100 dark:bg-gray-900 border-2 border-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />

            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors">
                  {exp.role}
                </h3>
                <h4 className="text-xl text-indigo-600 dark:text-indigo-400 font-medium mt-1 transition-colors">
                  {exp.company}
                </h4>
              </div>
              <div className="mt-2 md:mt-0 px-3 py-1 bg-gray-100 dark:bg-gray-800/50 rounded-full border border-gray-200 dark:border-gray-700 w-fit transition-colors">
                <span className="text-sm font-mono text-gray-600 dark:text-gray-300 transition-colors">
                  {exp.period}
                </span>
              </div>
            </div>

            <ul className="space-y-3 mt-6">
              {exp.description.map((desc, i) => (
                <li
                  key={i}
                  className="flex items-start text-gray-600 dark:text-gray-400 leading-relaxed transition-colors"
                >
                  <Briefcase className="w-5 h-5 mr-3 mt-1 text-gray-400 dark:text-gray-600 shrink-0" />
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
