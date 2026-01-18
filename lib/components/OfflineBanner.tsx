export default function OfflineBanner() {
  return (
    <div className="fixed top-0 left-0 w-full bg-yellow-500 text-black text-center py-2 z-50 shadow-md">
      <p className="font-semibold">
        ⚡ Offline Mode: Showing last cached lesson
      </p>
    </div>
  );
}
