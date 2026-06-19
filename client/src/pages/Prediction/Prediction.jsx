import { useState } from 'react';
import { FiUploadCloud } from 'react-icons/fi';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import PredictionCard from '../../components/PredictionCard/PredictionCard.jsx';
import { predictionApi } from '../../services/api.js';

export default function Prediction() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const chooseFile = (event) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);
    const { data } = await predictionApi.create(formData);
    setResult(data.prediction);
    setLoading(false);
  };

  return (
    <DashboardLayout title="AI Disease Prediction">
      <form onSubmit={submit} className="panel">
        <label className="grid min-h-72 cursor-pointer place-items-center rounded-lg border-2 border-dashed border-leaf/40 bg-emerald-50 p-6 text-center dark:bg-white/10">
          <input type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" className="hidden" onChange={chooseFile} />
          {preview ? <img src={preview} alt="Upload preview" className="max-h-72 rounded-lg object-contain" /> : <div><FiUploadCloud className="mx-auto text-5xl text-leaf" /><p className="mt-3 font-bold">Upload JPG, PNG, or JPEG crop image</p></div>}
        </label>
        <button className="btn-primary mt-5" type="submit" disabled={!file || loading}>{loading ? 'Running CNN analysis...' : 'Analyze Crop Image'}</button>
      </form>
      {loading && <div className="panel mt-6 animate-pulse">Preprocessing image, calling CNN model, and preparing agronomic guidance...</div>}
      <div className="mt-6"><PredictionCard prediction={result} /></div>
    </DashboardLayout>
  );
}
