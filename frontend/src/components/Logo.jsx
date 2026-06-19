export default function Logo() {
  return (
    <div className="flex items-center gap-2 font-black">
      <svg width="42" height="42" viewBox="0 0 96 96" aria-hidden="true">
        <circle cx="48" cy="48" r="42" fill="#0f3d2e" />
        <path d="M72 18C43 21 25 37 25 58c0 10 8 17 18 17 22 0 36-27 29-57Z" fill="#35c46a" />
        <path d="M33 64c14-20 25-30 36-40" stroke="#ecfccb" strokeWidth="4" strokeLinecap="round" />
        <circle cx="45" cy="47" r="4" fill="#ecfccb" />
        <circle cx="58" cy="35" r="4" fill="#ecfccb" />
        <path d="M45 47h15M58 35v17M39 55h12" stroke="#ecfccb" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="text-2xl">Agri<span className="text-green-600">AI</span></span>
    </div>
  );
}
