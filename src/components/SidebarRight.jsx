export default function SidebarRight() {
  return (
    <div className="absolute top-4 right-4 space-y-2 text-white">
      <button className="bg-red-500 px-3 py-1 rounded-full text-xs font-bold relative">
        Animate <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[8px] px-1 rounded">HOT</span>
      </button>
      <div className="flex flex-col items-center space-y-2">
        <button className="w-8 h-8 bg-gray-800 rounded-full">+</button>
        <button className="w-8 h-8 bg-gray-800 rounded-full">⧉</button>
      </div>
    </div>
  );
}
