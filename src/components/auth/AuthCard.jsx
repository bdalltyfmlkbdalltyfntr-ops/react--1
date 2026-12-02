export default function AuthCard({ children, className = "" }) {
  return (
    <div
      className={`w-full bg-surface border border-border-subtle rounded-card p-card-p shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}