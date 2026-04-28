function LoadingSkeleton({ className = "" }) {
  return <div className={`animate-pulse rounded-3xl bg-white/10 ${className}`} />;
}

export default LoadingSkeleton;
