export default function TopLoader() {
  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-transparent z-[9999] overflow-hidden">
      <div className="h-full w-1/3 bg-teal-600 animate-loader-loop" />
    </div>
  );
}
