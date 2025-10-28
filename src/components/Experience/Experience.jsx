import React from "react";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
      </div>

      {/* Experience Content */}
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg max-w-3xl mx-auto text-gray-300">
        <h3 className="text-2xl font-semibold text-white">
          Independent Developer
        </h3>
        <p className="text-sm text-gray-400 mb-4">Jan 2025 – Present</p>

        <ul className="list-disc list-inside space-y-3 text-lg leading-relaxed">
          <li>
            Working independently on full-stack projects to improve my
            problem-solving and coding efficiency.
          </li>
          <li>
            Learning new technologies and frameworks at a rapid pace.
          </li>
          <li>
            Focusing on writing clean, maintainable code and understanding
            real-world software development workflows.
          </li>
          <li>
            Open to collaborations, internships, and entry-level developer
            roles.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;
