export default function TopToolbar() {
  return (
    <div className="h-12 bg-gray-900 text-white flex items-center px-4 justify-between">
      <div className="space-x-4">
        <button className="text-sm">Undo</button>
        <button className="text-sm">Redo</button>
        <button className="text-sm">Download</button>
      </div>
    </div>
  );
}
