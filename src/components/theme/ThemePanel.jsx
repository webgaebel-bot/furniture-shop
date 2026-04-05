export default function ThemePanel({ children, className = '' }) {
  return (
    <div className={`rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm ${className}`}>
      {children}
    </div>
  );
}
