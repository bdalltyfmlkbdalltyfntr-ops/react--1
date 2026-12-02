export default function PrimaryButton({
  children,
  type = "submit",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full bg-accent-primary text-accent-primary-text hover:opacity-90 font-semibold text-sm rounded-button py-2.5 px-4 flex items-center justify-center gap-2 transition-opacity cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}