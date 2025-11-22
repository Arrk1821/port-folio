import { motion } from "framer-motion";
import { Code2, Database, BarChart } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "Building modern, responsive web applications using React, Node.js, and cutting-edge technologies. From concept to deployment.",
    features: ["React & Next.js", "RESTful APIs", "Database Design", "Cloud Deployment"],
  },
  {
    icon: Database,
    title: "Data Engineering & ML",
    description: "Creating robust data pipelines, ETL processes, and machine learning models to extract insights and automate decision-making.",
    features: ["ETL Pipelines", "ML Models", "Data Processing", "Model Deployment"],
  },
  {
    icon: BarChart,
    title: "Data Analytics & BI",
    description: "Transforming raw data into actionable insights through advanced analytics and interactive dashboards using Power BI and Python.",
    features: ["Power BI Dashboards", "Data Visualization", "Predictive Analytics", "Business Intelligence"],
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for your digital transformation needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-effect p-8 rounded-xl hover-glow group"
            >
              <div className="mb-6">
                <div className="w-16 h-16 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
              </div>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></span>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
