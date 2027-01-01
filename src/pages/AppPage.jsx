import DashboardPage from './DashboardPage';
import AnalyticsPage from './AnalyticsPage';
import HistoryPage from './HistoryPage';
import NotificationsPage from './NotificationsPage';
import ProfilePage from './ProfilePage';

const PAGE_COMPONENTS = {
  dashboard: DashboardPage,
  analytics: AnalyticsPage,
  history: HistoryPage,
  notifications: NotificationsPage,
  profile: ProfilePage,
};

/** The one page router used by both desktop and mobile/tablet layouts. */
export default function AppPage({ page, variant = 'desktop' }) {
  const Component = PAGE_COMPONENTS[page] || DashboardPage;
  return <Component variant={variant} />;
}
