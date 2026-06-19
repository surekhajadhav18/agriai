import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <main className="page">
      <h1 className="text-4xl font-black">Dashboard</h1>
      <p className="mt-2 text-lg">Welcome, {user?.name}. Your AgriAI workspace is ready.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {['Upload leaf images', 'Review diagnosis', 'Track treatment decisions'].map((item) => <div className="card p-5 font-black" key={item}>{item}</div>)}
      </div>
    </main>
  );
}
