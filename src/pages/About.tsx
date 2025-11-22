import profilePic from "@/assets/WhatsApp Image 2025-09-28 at 12.09.34.jpeg";

export default function About() {
  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">About Me</h1>

      <img
        src={profilePic}
        className="w-40 h-40 rounded-full object-cover shadow-lg mb-6"
        alt="Arrk Raj"
      />

      <p className="text-lg text-gray-700">
        Hi, I’m <b>Arrk Raj</b> — AI & Data Engineering Intern with experience in
        Machine Learning, FastAPI, Spark, TensorFlow, and building intelligent
        backend systems.
      </p>
    </div>
  );
}
