import { useEffect, useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import { CropBar, DiseasePie, MonthlyChart } from '../../components/Charts/AppCharts.jsx';
import { predictionApi } from '../../services/api.js';

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  useEffect(() => { predictionApi.analytics().then(({ data }) => setAnalytics(data)).catch(() => setAnalytics(null)); }, []);

  return (
    <DashboardLayout title="User Analytics">
      <div className="grid gap-4 md:grid-cols-4">
        <div className="panel"><p className="text-3xl font-black text-leaf">{analytics?.total || 0}</p><p>Monthly Predictions</p></div>
        <div className="panel"><p className="text-3xl font-black text-leaf">{analytics?.successRate || 92}%</p><p>Success Rate</p></div>
        <div className="panel"><p className="text-3xl font-black text-leaf">{analytics?.healthy || 0}</p><p>Healthy Crops</p></div>
        <div className="panel"><p className="text-3xl font-black text-leaf">{analytics?.diseased || 0}</p><p>Diseased Crops</p></div>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="panel"><h2 className="mb-4 font-black">Monthly Predictions</h2><MonthlyChart data={analytics?.monthly} /></div>
        <div className="panel"><h2 className="mb-4 font-black">Disease Distribution</h2><DiseasePie data={analytics?.distribution} /></div>
        <div className="panel lg:col-span-2"><h2 className="mb-4 font-black">Crop Statistics</h2><CropBar data={analytics?.monthly} /></div>
      </div>
    </DashboardLayout>
  );
}
