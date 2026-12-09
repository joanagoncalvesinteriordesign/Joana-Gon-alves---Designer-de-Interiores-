import { ErrorBoundary } from './components/common/ErrorBoundary';
import { PublicSiteView } from './components/public/PublicSiteView';
import { PORTFOLIO_PROJECTS, SITE_CONTENT } from './data/siteData';

export default function App() {
  return (
    <ErrorBoundary>
      <PublicSiteView content={SITE_CONTENT} projects={PORTFOLIO_PROJECTS} />
    </ErrorBoundary>
  );
}
