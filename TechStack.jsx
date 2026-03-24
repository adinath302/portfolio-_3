import React from 'react';
import { FaReact, FaHtml5, FaCss3Alt } from 'react-icons/fa6';
import { SiVite, SiTypescript, SiTailwindcss, SiGsap, SiJavascript, SiZod } from 'react-icons/si';

const techStack = [
  { name: 'React', icon: FaReact, iconColor: 'text-[#61DAFB] group-hover:text-[#61DAFB]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'TypeScript', icon: SiTypescript, iconColor: 'text-[#3178C6] group-hover:text-[#3178C6]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'JavaScript', icon: SiJavascript, iconColor: 'text-[#F7DF1E] group-hover:text-[#F7DF1E]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'Tailwind', icon: SiTailwindcss, iconColor: 'text-[#38BDF8] group-hover:text-[#38BDF8]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'Vite', icon: SiVite, iconColor: 'text-[#646CFF] group-hover:text-[#646CFF]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'GSAP', icon: SiGsap, iconColor: 'text-[#239BFF] group-hover:text-[#239BFF]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'TanStack Query', icon: FaReact, iconColor: 'text-[#F6B300] group-hover:text-[#F6B300]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'Zustand', icon: SiZod, iconColor: 'text-[#EF4D56] group-hover:text-[#EF4D56]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'Framer Motion', icon: FaReact, iconColor: 'text-[#0055FF] group-hover:text-[#0055FF]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'HTML', icon: FaHtml5, iconColor: 'text-[#E34F26] group-hover:text-[#E34F26]/80', textColor: 'text-slate-300 group-hover:text-white' },
  { name: 'CSS', icon: FaCss3Alt, iconColor: 'text-[#1572B6] group-hover:text-[#1572B6]/80', textColor: 'text-slate-300 group-hover:text-white' },
];

const TechStack = () => {
  return (
    <section className='px-6 mt-12 mb-16 min-h-[300px]'>
      <div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-11 gap-4 max-w-5xl mx-auto'>
        {techStack.map((tech, index) => {
          const Icon = tech.icon;
          return (
            <div
              key={tech.name}
              className='group cursor-pointer p-3 rounded-xl bg-gray-900/30 hover:bg-gray-900/50 backdrop-blur-md flex flex-col items-center gap-2 shadow-lg hover:shadow-gray-800/60 transition-all duration-400 ease-out hover:scale-105 hover:rotate-1'
              style={{ animationDelay: `${index * 0.08}s`, animationFillMode: 'both' }}
            >
              <div className='p-2.5 rounded-lg bg-gray-950/50 hover:bg-gray-900/70 shadow-md transition-all duration-300'>
                <Icon className={`w-6 h-6 ${tech.iconColor} drop-shadow-lg`} />
              </div>
              <span className={`text-xs font-mono font-light ${tech.textColor} tracking-tight text-center leading-tight px-1`}>
                {tech.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TechStack;

