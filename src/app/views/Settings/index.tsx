import AccountInformation from 'src/app/views/Settings/components/AccountInformation';
import AutoPaySettings, { NotificationSettings } from 'src/app/views/Settings/components/AutoPaySettings';
import DocumentRequests from 'src/app/views/Settings/components/DocumentRequests';
import EmailRecipients from 'src/app/views/Settings/components/EmailRecipients';
import InvoiceDelivery from 'src/app/views/Settings/components/InvoiceDelivery';
import SettingsNav, { useSettingsSection } from 'src/app/views/Settings/components/SettingsNav';
import { t } from 'src/locales';

const SettingsPage = () => {
  const [active, select] = useSettingsSection();
  return (
    <div className="flex h-[calc(100vh-250px)] min-h-[440px] items-stretch gap-6">
      <SettingsNav active={active} onSelect={select} />
      <div
        id="settings-scroll"
        tabIndex={0}
        aria-label={t('portal.settingsContent')}
        className="relative flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain pb-6 pr-1"
      >
        <AccountInformation />
        <InvoiceDelivery />
        <EmailRecipients />
        <AutoPaySettings />
        <NotificationSettings />
        <DocumentRequests />
      </div>
    </div>
  );
};

export default SettingsPage;
