import { useState } from 'react';
import toast from 'react-hot-toast';
import { api, apiError } from '../services/api';

export default function Predict() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const submit = async (event) => {
    event.preventDefault();
    if (!file) return toast.error('Select a leaf image first');
    const body = new FormData();
    body.append('image', file);
    setLoading(true);
    try {
      const { data } = await api.post('/predict/', body, { headers: { 'Content-Type': 'multipart/form-data' } });
      setResult(data.prediction);
      toast.success('Prediction complete');
    } catch (error) {
      toast.error(apiError(error, 'Prediction failed'));
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="page">
      <h1 className="text-4xl font-black">Disease Prediction</h1>
      <form className="card mt-6 grid gap-4 p-6" onSubmit={submit}>
        <input className="input" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <button className="btn btn-primary w-fit" disabled={loading}>{loading ? 'Analyzing...' : 'Analyze Leaf'}</button>
      </form>
      {result && <section className="card mt-6 p-6"><h2 className="text-2xl font-black">{result.crop}: {result.disease}</h2><p className="mt-2 font-bold text-green-700">{result.confidence}% confidence</p><p className="mt-3">{result.description}</p><h3 className="mt-4 font-black">Treatment</h3><p>{result.treatment}</p></section>}
    </main>
  );
}
