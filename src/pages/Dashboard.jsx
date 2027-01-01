import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Greeting from '../components/Greeting';
import MobileDashboard from '../components/mobile/MobileDashboard';
import AppPage from './AppPage';
import { useApp } from '../hooks/useApp';

/**
 * Both presentations are mounted together and read the same AppContext.
 * CSS decides which one is visible; the user's page, tasks, theme and
 * notifications stay identical across breakpoints.
 */
export default function Dashboard() {
  const { activePage, theme } = useApp();

  return (
    <>
      {/* Desktop — original layout and styling, visible at >= 1024px. */}
      <div className={`gf-desktop-shell${theme === 'dark' ? ' dark' : ''} hidden min-h-screen bg-[#F7F7FF] lg:block`}>
        <div className="flex flex-col lg:flex-row min-h-screen">
          <Sidebar />

          <main className="flex-1 min-w-0">
            <Header />
            <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
              <Greeting />
              <div className="gf-desktop-page" key={activePage}>
                <AppPage page={activePage} variant="desktop" />
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Mobile + tablet — Liquid Glass presentation, same data. */}
      <MobileDashboard />
    </>
  );
}
