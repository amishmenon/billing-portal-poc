import { Link } from 'react-router-dom';

import { t } from 'src/locales';

const NotFound: React.FC = () => (
  <section className="state-panel">
    <h1>{t('app.pageNotFound')}</h1>
    <p>{t('app.pageNotFoundBody')}</p>
    <Link to="/invoices/open">{t('app.goToOpenInvoices')}</Link>
  </section>
);

export default NotFound;
