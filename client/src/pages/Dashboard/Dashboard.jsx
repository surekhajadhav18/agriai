import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiActivity, FiCloud, FiClock, FiPlus } from 'react-icons/fi';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import { predictionApi } from '../../services/api.js';
import WeatherWidget from '../../components/Weather/WeatherWidget.jsx';

export default function Dashboard() {
  const [predictions, setPredictions] = useState([]);
  useEffect(() => { predictionApi.list({ limit: 5 }).then(({ data }) => setPredictions(data.predictions || [])).catch(() => setPredictions([])); }, []);

  return (
    <DashboardLayout title="User Dashboard" action={<Link to="/prediction" className="btn-primary"><FiPlus /> New Prediction</Link>}>
      <div className="grid gap-4 md:grid-cols-4">
        <div className="panel"><FiActivity className="text-leaf" /><p className="mt-2 text-3xl font-black">{predictions.length}</p><p>Total Predictions</p></div>
        <div className="panel"><FiClock className="text-leaf" /><p className="mt-2 text-3xl font-black">{predictions[0]?.disease || 'None'}</p><p>Recent Prediction</p></div>
        <div className="panel md:col-span-2"><FiCloud className="text-leaf" /><div className="mt-3"><WeatherWidget /></div></div>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_.8fr]">
        <div className="panel">
          <h2 className="font-black">Recent Predictions</h2>
          <div className="mt-4 grid gap-3">
            {predictions.map((item) => <div key={item._id} className="flex items-center justify-between rounded-lg bg-emerald-50 p-3 dark:bg-white/10"><span>{item.disease}</span><span>{Math.round(item.accuracy)}%</span></div>)}
            {!predictions.length && <p className="text-sm text-slate-500">No predictions yet.</p>}
          </div>
        </div>
        <div className="panel">
          <h2 className="font-black">Crop Health Tips</h2>
          <ul className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            <li>Scout lower leaves twice weekly during humid weather.</li>
            <li>Keep upload images sharp, close, and naturally lit.</li>
            <li>Rotate crop families to reduce soilborne disease pressure.</li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}
