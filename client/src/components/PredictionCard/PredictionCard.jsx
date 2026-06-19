export default function PredictionCard({ prediction }) {
  if (!prediction) return null;
  const accuracy = Math.round(prediction.accuracy || prediction.confidenceScore || 0);

  return (
    <div className="panel grid gap-5 lg:grid-cols-[240px_1fr]">
      {prediction.imageUrl && <img src={prediction.imageUrl} alt={prediction.disease} className="h-64 w-full rounded-lg object-cover" />}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase text-leaf">{prediction.status || 'Unhealthy'}</p>
            <h2 className="text-2xl font-black text-forest dark:text-white">{prediction.disease}</h2>
          </div>
          <div className="grid h-24 w-24 place-items-center rounded-full border-8 border-leaf bg-mint text-xl font-black text-forest">{accuracy}%</div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {['symptoms', 'causes', 'prevention', 'treatment', 'fertilizers', 'pesticides'].map((key) => (
            <div key={key} className="rounded-lg bg-emerald-50 p-3 dark:bg-white/10">
              <p className="text-xs font-black uppercase text-forest dark:text-mint">{key}</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{prediction[key]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
