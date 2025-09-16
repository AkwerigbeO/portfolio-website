export function About() {
  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold bg-gradient-to-r from-brand to-brand-dark bg-clip-text text-transparent">About</h2>
      <p className="text-slate-700 dark:text-slate-300">
        I am a Cloud Engineer and Frontend Developer with experience building scalable cloud solutions,
        intuitive web applications, and integrating AI into products. My background spans cloud infrastructure (AWS),
        DevOps, web technologies, and tech talent solutions. I am passionate about bridging technology with real-world impact.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Core Strengths</h3>
          <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
            <li>Cloud Computing (AWS)</li>
            <li>DevOps</li>
            <li>Frontend Development</li>
            <li>AI Integration</li>
            <li>Product Management</li>
            <li>Logistics & Supply Chain Understanding</li>
          </ul>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold mb-2">Skills & Technologies</h3>
          <p className="text-slate-700 dark:text-slate-300">
            AWS (EC2, VPC, IAM, Lambda, API Gateway, S3, CloudFormation, Terraform), Docker, Kubernetes, Git/GitHub, Linux,
            Next.js, React, TailwindCSS, TypeScript, Framer Motion, Cursor IDE, AI tools (ChatGPT, Claude, Gemini).
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Certifications</h3>
          <ul className="list-disc ml-5 space-y-1 text-slate-700 dark:text-slate-300">
            <li>AWS Certified Cloud Practitioner (2025)</li>
            <li>ISO Management System Audit and Practices – Alison</li>
            <li>ISO 45001:2018 – Principles of Occupational Health and Safety Management Systems</li>
            <li>Health, Safety and Environment (Level 3) – ISPON</li>
          </ul>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold mb-2">Contact</h3>
          <p>Email: <a className="text-brand hover:underline" href="mailto:akwerigbeoke@gmail.com">akwerigbeoke@gmail.com</a></p>
          <p>GitHub: <a className="text-brand hover:underline" href="https://github.com/AkwerigbeO" target="_blank">github.com/AkwerigbeO</a></p>
          <p>LinkedIn: <span className="text-slate-500">(coming soon)</span></p>
        </div>
      </div>
    </div>
  )
}