import SidebarLeft from './components/SidebarLeft';
import TopToolbar from './components/TopToolbar';
import CanvasArea from './components/CanvasArea';
import SidebarRight from './components/SidebarRight';
import ZoomControls from './components/ZoomControls';
import './App.css'

export default function App() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <SidebarLeft />
      <div className="flex flex-col flex-grow">
        <TopToolbar />
        <div className="flex flex-grow bg-gray-200 relative">
          <CanvasArea />
          <SidebarRight />
          <ZoomControls />
        </div>
      </div>
    </div>
  );
}
