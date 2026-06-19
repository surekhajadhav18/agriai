import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 font-black uppercase tracking-[.25em] text-lime-200">AI crop intelligence</p>
            <h1>Smart Crop Disease Prediction for Modern Farms</h1>
            <p className="mt-6">Detect plant diseases from leaf images, receive treatment guidance, and keep farm decisions moving with reliable AI-assisted workflows.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn btn-primary" to="/register">Get Started</Link>
              <Link className="btn btn-secondary" to="/predict">Predict Disease</Link>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="page grid gap-4 md:grid-cols-4">
        {['6 Crop Groups', '3 AI Disease Models', '24/7 API Health', 'Secure JWT Auth'].map((item) => <div className="card p-5 text-center font-black" key={item}>{item}</div>)}
      </section>
    </main>
  );
}
