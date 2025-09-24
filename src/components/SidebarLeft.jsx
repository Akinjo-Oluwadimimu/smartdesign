export default function SidebarLeft() {
  return (
    <div className="w-64 bg-black text-white p-4 space-y-4">
      <div className="font-bold text-sm">Design properties</div>
      <div className="w-10 h-10 bg-white mt-2 rounded"></div>
      <div className="text-sm space-y-2">
        <div>Preset sizes</div>
        <div>Smart resize</div>
        <div>Shapes</div>
        <div>Images</div>
        <div>Text</div>
        <div>Drawing</div>
      </div>
    </div>
  );
}
