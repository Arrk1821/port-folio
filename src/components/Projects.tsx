import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "AI-Powered College Chatbot",
    description: "Intelligent chatbot using FastAPI, MongoDB, Gemini API, and React for seamless college information retrieval and student assistance.",
    tech: ["FastAPI", "MongoDB", "Gemini API", "React", "Python"],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=500&fit=crop",
  },
  {
    title: "Netflix Data Analysis Dashboard",
    description: "Comprehensive data analysis and visualization dashboard for Netflix content trends using Python, Pandas, and Power BI.",
    tech: ["Python", "Pandas", "Power BI", "Data Viz"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
  },
  {
    title: "ChurnCast - Telecom Churn Prediction",
    description: "Machine learning model to predict customer churn in telecom industry using TensorFlow and deployed on Google Cloud Platform.",
    tech: ["Python", "TensorFlow", "ML", "GCP"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
  },
  {
    title: "E-Commerce Full-Stack App",
    description: "Complete e-commerce platform with user authentication, product management, cart functionality, and payment integration using MERN stack.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
  },
  {
    title: "Data Engineering Pipelines",
    description: "ETL pipelines for data extraction, transformation, and loading. Automated data processing workflows using Python and SQL.",
    tech: ["Python", "SQL", "ETL", "Automation"],
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=500&fit=crop",
  },
  {
    title: "Event Management Platform",
    description: "Technical event organizing and management platform with registration, ticketing, and analytics features.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-gradient-dark">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my work in AI, data engineering, and full-stack development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-xl overflow-hidden group hover-glow"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="flex-1 border-primary hover:bg-primary hover:text-primary-foreground">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 border-primary hover:bg-primary hover:text-primary-foreground">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
