import { useState } from 'react';
import { PatientManagement } from '../patient-management';
import RecipientsManagement from '../recipients/RecipientsManagement';
import styles from './GuardianPatientRecords.module.css';

type Tab = 'patients' | 'records';

export const GuardianPatientRecords = () => {
  const [activeTab, setActiveTab] = useState<Tab>('patients');

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabBar}>
        <button
          className={`${styles.tab} ${activeTab === 'patients' ? styles.active : ''}`}
          onClick={() => setActiveTab('patients')}
        >
          👥 Quản Lý Người Tiêm
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'records' ? styles.active : ''}`}
          onClick={() => setActiveTab('records')}
        >
          🧒 Hồ Sơ Tiêm
        </button>
      </div>

      <div className={styles.content}>
        {activeTab === 'patients' && <PatientManagement />}
        {activeTab === 'records' && <RecipientsManagement />}
      </div>
    </div>
  );
};

export default GuardianPatientRecords;
