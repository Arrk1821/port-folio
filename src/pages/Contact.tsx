export default function Contact() {
  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Contact Me</h1>

      <div className="text-lg space-y-3">
        <p>Email: <a href="mailto:arrkraj@gmail.com" className="text-blue-500">arrkraj@gmail.com</a></p>
        <p>Phone: +91 98765 43210</p>

        <p>LinkedIn:  
          <a href="https://linkedin.com/in/arrkraj" className="text-blue-500" target="_blank">
            linkedin.com/in/arrkraj
          </a>
        </p>

        <p>GitHub:  
          <a href="https://github.com/arrkraj" className="text-blue-500" target="_blank">
            github.com/arrkraj
          </a>
        </p>
      </div>
    </div>
  );
}
