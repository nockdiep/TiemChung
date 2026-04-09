export interface GuardianUserLike {
  mataikhoan?: string | null;
  hovaten?: string | null;
  sodienthoai?: string | null;
  vaitro?: string | null;
}

const normalizeText = (value: string | null | undefined): string =>
  String(value || '').trim().toLowerCase();

const normalizePhone = (value: string | null | undefined): string =>
  String(value || '').replace(/\D/g, '');

export const canGuardianAccessRecord = (
  record: Record<string, unknown>,
  user?: GuardianUserLike | null
): boolean => {
  if (user?.vaitro !== 'Giamho') {
    return true;
  }

  const userName = normalizeText(user.hovaten);
  const userPhone = normalizePhone(user.sodienthoai);
  const userAccountId = normalizeText(user.mataikhoan);

  const candidateNames = [
    normalizeText(record.honame_giamho as string),
    normalizeText(record.honame_me as string),
    normalizeText(record.honame_bo as string),
    normalizeText(record.nguoi_chamso as string),
    normalizeText(record.caregiver as string),
    normalizeText(record.guardianName as string)
  ].filter(Boolean);

  const candidatePhones = [
    normalizePhone(record.sodienthoai_giamho as string),
    normalizePhone(record.sodienthoai_me as string),
    normalizePhone(record.sodienthoai_bo as string),
    normalizePhone(record.guardianPhone as string)
  ].filter(Boolean);

  const candidateAccountIds = [
    normalizeText(record.mataikhoan_giamho as string),
    normalizeText(record.guardianAccountId as string),
    normalizeText(record.caregiverAccountId as string)
  ].filter(Boolean);

  if (userAccountId && candidateAccountIds.includes(userAccountId)) {
    return true;
  }

  if (userPhone && candidatePhones.includes(userPhone)) {
    return true;
  }

  if (userName && candidateNames.includes(userName)) {
    return true;
  }

  return false;
};

export const filterRecordsForGuardian = <T extends Record<string, unknown>>(
  records: T[],
  user?: GuardianUserLike | null
): T[] => {
  if (user?.vaitro !== 'Giamho') {
    return records;
  }

  return records.filter((record) => canGuardianAccessRecord(record, user));
};
