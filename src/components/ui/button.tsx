export function Button({ children, className = "", ...props }: any) {
  return (
    <button
      className={`bg-white text-black px-6 py-3 rounded-2xl font-medium ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}