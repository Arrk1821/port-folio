export default function Projects() {
  const projects = [
    {
      name: "ChurnCast – Customer Churn Prediction",
      tech: "Python, Spark, TensorFlow, GCP",
      link: "https://github.com/yourusername/churncast",
    },
    {
      name: "AI College Chatbot",
      tech: "FastAPI, MongoDB, Gemini AI, React",
      link: "https://github.com/yourusername/college-chatbot",
    },
  ];

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">Projects</h1>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <div className="p-6 border rounded-xl shadow-md" key={p.name}>
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="text-sm text-gray-600">{p.tech}</p>

            <a
              href={p.link}
              target="_blank"
              className="text-blue-500 underline mt-3 block"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
