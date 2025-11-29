import React from "react";
import { SOCIALS } from "../../constants";
import Section from "./Section";
import { Mail, Github, Linkedin, ArrowUpRight, Send } from "lucide-react";

const Contact: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "github":
        return <Github className="w-6 h-6" />;
      case "linkedin":
        return <Linkedin className="w-6 h-6" />;
      case "email":
        return <Mail className="w-6 h-6" />;
      default:
        return <ArrowUpRight className="w-6 h-6" />;
    }
  };

  return (
    <Section id="contact" className="mb-10">
      <div className="reveal-up grid md:grid-cols-2 gap-8 md:gap-12">
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight transition-colors">
            Let's work <br />
            <span className="text-indigo-600 dark:text-indigo-400">
              together.
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md transition-colors">
            Currently open to new opportunities. Whether you have a question or
            just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col gap-4">
            {SOCIALS.map((social: any) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-custom-dark border border-gray-200 dark:border-white/10 hover:border-indigo-500/50 transition-all hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white dark:bg-white/5 rounded-full text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shadow-sm">
                    {getIcon(social.name)}
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {social.name}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-custom-dark/50 border border-gray-200 dark:border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl shadow-gray-200/50 dark:shadow-none transition-colors">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400"
                placeholder="You know what to put here"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400"
                placeholder="anything@thatworks.co"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400 resize-none"
                placeholder="Glimps of your project"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] shadow-lg shadow-indigo-500/20"
            >
              <Send className="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="text-center mt-16 text-gray-500 dark:text-gray-600 text-sm">
        <p>
          © {new Date().getFullYear()} Portfolio. Built with React & Tailwind.
        </p>
      </div>
    </Section>
  );
};

export default Contact;