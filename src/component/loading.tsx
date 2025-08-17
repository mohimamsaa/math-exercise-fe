export default function Loading({
  className,
  size,
}: {
  className?: string;
  size: number;
}) {
  return (
    <div className={`flex flex-col items-center justify-center h-screen ${className}`}>
      <div
        className={`animate-spin rounded-full border-4 border-gray-300 border-t-tertiary w-[${size}px] h-[${size}px]`}
      />
    </div>
  );
}
