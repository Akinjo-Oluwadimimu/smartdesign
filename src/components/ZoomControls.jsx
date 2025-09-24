export default function ZoomControls() {
  return (
    <div className="absolute bottom-4 right-4 bg-black text-white px-3 py-2 rounded-full flex items-center space-x-2 text-sm">
      <button>-</button>
      <span>53%</span>
      <button>+</button>
      <span>| Fit</span>
    </div>
  );
}
