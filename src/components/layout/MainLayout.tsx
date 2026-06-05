import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileBottomNav from './MobileBottomNav';

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-ocean-950 text-white font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden grid-bg relative">
        <TopBar />
        <main className="flex-1 overflow-auto scrollbar-thin p-3 lg:p-4 pb-20 lg:pb-4">
          {children}
        </main>
        <MobileBottomNav />
      </div>
    </div>
  );
};

export default MainLayout;
