import { FiDatabase, FiLayers, FiShield, FiZap } from 'react-icons/fi';

export default function About() {
  return (
    <main className="section">
      <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="text-sm font-black uppercase text-leaf">About AGRI-AI</p>
          <h1 className="mt-3 text-4xl font-black text-forest dark:text-white">A production-ready crop disease prediction platform.</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">AGRI-AI combines secure web workflows, farmer dashboards, admin governance, and a CNN image classifier to support rapid disease identification across tomato, potato, corn, rice, and wheat crops.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[['Mission', 'Make reliable disease screening accessible to farmers.'], ['Vision', 'Create connected agricultural intelligence from field images, weather, and history.'], ['Technology', 'React, Express, MongoDB, Flask, TensorFlow, Docker.'], ['Security', 'JWT, RBAC, bcrypt, validation, rate limiting, Helmet, CORS.']].map(([title, body]) => <div key={title} className="panel"><h2 className="font-black">{title}</h2><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{body}</p></div>)}
        </div>
      </div>
      <div className="mt-10 panel">
        <h2 className="text-2xl font-black">CNN Workflow Diagram</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {[['Image Upload', FiZap], ['Preprocessing', FiLayers], ['CNN Classification', FiDatabase], ['Guidance Output', FiShield]].map(([label, Icon]) => <div key={label} className="rounded-lg bg-emerald-50 p-4 dark:bg-white/10"><Icon className="text-2xl text-leaf" /><p className="mt-2 font-bold">{label}</p></div>)}
        </div>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {['AI Engineer', 'Full Stack Engineer', 'Agronomy Expert'].map((role) => <div key={role} className="panel"><div className="h-20 w-20 rounded-full bg-mint" /><h3 className="mt-3 font-black">{role}</h3><p className="text-sm text-slate-600 dark:text-slate-300">AGRI-AI project team</p></div>)}
      </div>
      <div className="mt-10 grid gap-3">
        {['Can I use it without a model file?', 'Which crops are supported?', 'Can admins view contacts?'].map((q) => <details key={q} className="panel"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Yes. The application includes graceful defaults and full database-backed workflows for development and deployment.</p></details>)}
      </div>
    </main>
  );
}
