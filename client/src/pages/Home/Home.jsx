import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiActivity, FiCheckCircle, FiCpu, FiUploadCloud } from 'react-icons/fi';
import WeatherWidget from '../../components/Weather/WeatherWidget.jsx';
import { DiseasePie, MonthlyChart } from '../../components/Charts/AppCharts.jsx';

const stats = [['12K+', 'Predictions'], ['93%', 'Model confidence'], ['5', 'Crop groups'], ['24/7', 'Farmer support']];
const features = [['CNN Detection', FiCpu], ['Weather Context', FiActivity], ['Guided Treatment', FiCheckCircle], ['Fast Uploads', FiUploadCloud]];

export default function Home() {
  return (
    <main>
      <section className="section grid min-h-[calc(100vh-92px)] items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-black uppercase tracking-wide text-leaf">AGRI-AI crop intelligence</p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-forest dark:text-white sm:text-6xl">Detect crop disease before it spreads.</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-300">Upload a leaf image, run CNN-based classification, and receive disease probability, symptoms, causes, prevention, treatment, and recommended inputs in one guided workflow.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/prediction" className="btn-primary">Start Prediction</Link>
            <Link to="/about" className="btn-secondary">View Workflow</Link>
          </div>
          <div className="mt-8 panel max-w-2xl"><WeatherWidget /></div>
        </motion.div>
        <div className="grid gap-4">
          <div className="panel">
            <h2 className="mb-3 text-lg font-black">Disease Detection Showcase</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {['Early Blight', 'Rust', 'Healthy'].map((label, index) => (
                <div key={label} className="rounded-lg bg-gradient-to-br from-mint to-sky p-4 text-forest">
                  <div className="h-28 rounded-md bg-white/70" />
                  <p className="mt-3 font-bold">{label}</p>
                  <p className="text-sm">{[91, 88, 97][index]}% confidence</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="panel"><MonthlyChart /></div>
            <div className="panel"><DiseasePie /></div>
          </div>
        </div>
      </section>
      <section className="bg-white/60 dark:bg-white/5">
        <div className="section grid gap-4 md:grid-cols-4">
          {stats.map(([value, label]) => <div key={label} className="panel text-center"><p className="text-3xl font-black text-leaf">{value}</p><p className="text-sm">{label}</p></div>)}
        </div>
      </section>
      <section className="section">
        <h2 className="text-3xl font-black text-forest dark:text-white">Features and Benefits</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {features.map(([label, Icon]) => <div key={label} className="panel"><Icon className="text-2xl text-leaf" /><h3 className="mt-3 font-black">{label}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Designed for quick field triage, record keeping, analytics, and role-based operations.</p></div>)}
        </div>
      </section>
      <section className="section grid gap-6 lg:grid-cols-3">
        {['Upload a clear crop image', 'CNN analyzes visual symptoms', 'Receive actionable guidance'].map((text, index) => <div key={text} className="panel"><p className="text-4xl font-black text-leaf">0{index + 1}</p><h3 className="mt-2 font-black">{text}</h3></div>)}
      </section>
      <section className="section">
        <div className="panel flex flex-wrap items-center justify-between gap-4 bg-forest text-white">
          <div><h2 className="text-2xl font-black">Ready to protect your crop?</h2><p className="text-mint">Create an account and keep every diagnosis in your farm history.</p></div>
          <Link to="/register" className="btn-primary bg-white text-forest hover:bg-mint">Create Account</Link>
        </div>
      </section>
    </main>
  );
}
