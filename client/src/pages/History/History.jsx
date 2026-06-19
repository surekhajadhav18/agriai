import { useEffect, useMemo, useState } from 'react';
import jsPDF from 'jspdf';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import { predictionApi } from '../../services/api.js';

export default function History() {
  const [rows, setRows] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });

  const load = () => predictionApi.list({ page, limit: 10, q: query }).then(({ data }) => {
    setRows(data.predictions || []);
    setPagination(data.pagination || { page: 1, pages: 1, total: 0 });
  }).catch(() => setRows([]));
  useEffect(() => { load(); }, [page]);

  const filtered = useMemo(() => rows.filter((row) => {
    const matchesQuery = row.disease?.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = !status || row.status === status;
    return matchesQuery && matchesStatus;
  }), [rows, query, status]);

  const exportPdf = () => {
    const pdf = new jsPDF();
    pdf.text('AGRI-AI Prediction History', 14, 14);
    filtered.forEach((row, index) => pdf.text(`${index + 1}. ${row.disease} - ${Math.round(row.accuracy)}% - ${row.status}`, 14, 26 + index * 8));
    pdf.save('agriai-history.pdf');
  };

  const remove = async (id) => {
    await predictionApi.remove(id);
    load();
  };

  return (
    <DashboardLayout title="Prediction History" action={<button className="btn-secondary" onClick={exportPdf} type="button">Export PDF</button>}>
      <div className="panel">
        <div className="grid gap-3 md:grid-cols-3">
          <input className="input" placeholder="Search disease" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All Status</option><option>Healthy</option><option>Unhealthy</option></select>
          <button className="btn-primary" type="button" onClick={() => { setPage(1); load(); }}>Search</button>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b dark:border-white/10"><th className="py-3">Date</th><th>Image</th><th>Disease</th><th>Accuracy</th><th>Status</th><th /></tr></thead>
            <tbody>{filtered.map((row) => <tr key={row._id} className="border-b dark:border-white/10"><td className="py-3">{new Date(row.createdAt).toLocaleString()}</td><td>{row.imageUrl && <img src={row.imageUrl} alt="" className="h-12 w-12 rounded object-cover" />}</td><td>{row.disease}</td><td>{Math.round(row.accuracy)}%</td><td>{row.status}</td><td><button className="text-red-600" onClick={() => remove(row._id)}>Delete</button></td></tr>)}</tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>{pagination.total} records | Page {pagination.page} of {pagination.pages}</span>
          <div className="flex gap-2">
            <button className="btn-secondary" type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
            <button className="btn-secondary" type="button" disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)}>Next</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
