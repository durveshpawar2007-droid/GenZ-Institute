export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-5 w-5 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-[3px]',
  };

  return (
    <div
      className={`inline-block animate-spin rounded-full border-transparent border-t-blue-500 border-r-purple-500 ${sizes[size]} ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
