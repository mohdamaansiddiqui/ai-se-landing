export function Card({ children, className = "" }: any) {
  return (
    <div className={`bg-gray-900 border border-gray-700 rounded-2xl ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }: any) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}