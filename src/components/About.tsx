import { motion } from "framer-motion";
import { SiPython, SiJavascript, SiReact, SiTailwindcss, SiMongodb, SiMysql, SiTensorflow, SiGit, SiFigma } from "react-icons/si";
import { Database, Code, BarChart3 } from "lucide-react";

const skills = [
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
];

const highlights = [
  { icon: Code, title: "Full-Stack Development", description: "Building scalable web applications with modern frameworks" },
  { icon: Database, title: "Data Engineering", description: "ETL pipelines, data processing, and database optimization" },
  { icon: BarChart3, title: "Machine Learning", description: "AI-powered solutions and predictive analytics" },
];

export const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            B.E CSE (AI & ML) student with a strong foundation in Python, Data Engineering, 
            and Full-Stack Development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-effect p-6 rounded-xl hover-glow"
            >
              <item.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-effect p-8 rounded-xl"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Technical Skills</h3>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className="p-4 rounded-lg bg-card border border-border group-hover:border-primary transition-colors">
                  <skill.icon className="w-8 h-8" style={{ color: skill.color }} />
                </div>
                <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 pt-8 border-t border-border">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lg mb-3 text-primary">Backend & Databases</h4>
                <p className="text-muted-foreground">FastAPI, Node.js, Express, MongoDB, MySQL</p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-3 text-primary">AI/ML & Tools</h4>
                <p className="text-muted-foreground">Pandas, NumPy, Scikit-Learn, Power BI, GitHub</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
