import RecipientsManagement from '../recipients/RecipientsManagement';
import styles from './GuardianPatientRecords.module.css';

export const GuardianPatientRecords = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <RecipientsManagement />
      </div>
    </div>
  );
};

export default GuardianPatientRecords;
