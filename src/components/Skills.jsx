import skills from "../data/skills";

function Skills() {
  return (
    <section className="py-24" id="skills">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Skills</h2>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className=" rounded-xl border border-slate-800 bg-slate-900 p-5 text-center text-white transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-lg "
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
