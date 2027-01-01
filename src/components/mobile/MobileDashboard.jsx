import { createPortal } from 'react-dom';
import { useApp } from '../../hooks/useApp';
import AppPage from '../../pages/AppPage';
import MobileHeader from './MobileHeader';
import LiquidBottomNav from './LiquidBottomNav';

/** Mobile/tablet shell — presentation only, driven by the shared context. */
export default function MobileDashboard() {
  const { activePage, theme } = useApp();

  const shellClass = [
    'gf-mobile-shell',
    'lg:hidden',
    theme === 'dark' ? 'gf-dark' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={shellClass}>
      <MobileHeader />

      <div className="gf-page" key={activePage}>
        <div className="gf-container">
          <AppPage page={activePage} variant="mobile" />
        </div>
      </div>

      {/* Portaled to <body> so no animated/transformed page wrapper can
          change the fixed-position containing block during tab changes. */}
      {typeof document !== 'undefined'
        ? createPortal(<LiquidBottomNav />, document.body)
        : <LiquidBottomNav />}
    </div>
  );
}
