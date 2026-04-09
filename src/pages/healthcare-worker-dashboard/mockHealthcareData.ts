// Patient Data Interface
export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  address: string;
  guardianName: string;
  guardianPhone: string;
  soNhan: string;
  bloodType: string;
  weight?: number;
  height?: number;
}

// Vaccination Schedule Interface
export interface VaccinationSchedule {
  id: string;
  patientId: string;
  patientName: string;
  vaccineId: string;
  vaccineName: string;
  dose: string;
  scheduledDate: string;
  scheduledTime: string;
  status: 'scheduled' | 'completed' | 'missed' | 'postponed';
  location: string;
  notes?: string;
  assignedStaff?: string;
}

// Patient Information Declaration Interface
export interface PatientDeclaration {
  id: string;
  patientId: string;
  patientName: string;
  dateOfBirth?: string;
  gender?: string;
  ethnicity?: string;
  declarationDate: string;
  declarationType: 'new' | 'update' | 'edit';
  allergies?: string;
  medicalHistory?: string;
  medications?: string;
  contraindications?: string;
  healthIssues?: string;
  status: 'pending' | 'approved' | 'rejected';
  declaredBy: string;
  notes?: string;
}

// Screening Examination Results Interface
export interface ScreeningResult {
  id: string;
  patientId: string;
  patientName: string;
  examinationDate: string;
  examinationTime: string;
  type: string;
  weight: number;
  height: number;
  temperature: number;
  bloodPressure: string;
  generalHealth: string;
  allergicReactions: string;
  diseaseHistory: string;
  conclusion: 'suitable' | 'unsuitable' | 'postpone' | 'conditional';
  doctor: string;
  notes?: string;
}

// Vaccination Procedure Interface
export interface VaccinationProcedure {
  id: string;
  procedureId: string;
  procedureName: string;
  vaccinesIncluded: string[];
  ageGroup: string;
  schedule: string;
  description: string;
  preparation?: string;
  afterCareInstructions?: string;
  contraindications?: string;
  sideEffects?: string;
}

// Vaccination Record Interface (Phiếu Tiêm)
export interface VaccinationRecord {
  id: string;
  scheduleId: string;
  patientId: string;
  patientName: string;
  guardianName: string;
  vaccineName: string;
  actualVaccinationDate: string;
  vaccinatedBy: string;
  screeningResult: string;
  postVaccinationReaction: string;
  recordedDate: string;
  status: 'completed' | 'pending' | 'cancelled';
  notes?: string;
}

// Mock Patients
export const mockPatients: Patient[] = [
  {
    id: 'P001',
    name: 'Nguyễn Văn A',
    dateOfBirth: '2023-05-15',
    gender: 'Nam',
    phone: '0987654321',
    address: '123 Đường Lê Lợi, Quận 1, TP.HCM',
    guardianName: 'Nguyễn Thị B',
    guardianPhone: '0912345678',
    soNhan: 'BN001',
    bloodType: 'O+',
    weight: 5.2,
    height: 65
  },
  {
    id: 'P002',
    name: 'Trần Thị C',
    dateOfBirth: '2023-08-22',
    gender: 'Nữ',
    phone: '0909876543',
    address: '456 Đường Nguyễn Huệ, Quận 3, TP.HCM',
    guardianName: 'Trần Văn D',
    guardianPhone: '0945123456',
    soNhan: 'BN002',
    bloodType: 'A+',
    weight: 4.8,
    height: 62
  },
  {
    id: 'P003',
    name: 'Lê Văn E',
    dateOfBirth: '2023-02-10',
    gender: 'Nam',
    phone: '0923456789',
    address: '789 Đường Hùng Vương, Quận 5, TP.HCM',
    guardianName: 'Lê Thị F',
    guardianPhone: '0934567890',
    soNhan: 'BN003',
    bloodType: 'B+',
    weight: 5.5,
    height: 67
  }
];

// Mock Vaccination Schedules
export const mockVaccinationSchedules: VaccinationSchedule[] = [
  {
    id: 'SCH001',
    patientId: 'P001',
    patientName: 'Nguyễn Văn A',
    vaccineId: 'V001',
    vaccineName: 'Pentaxim',
    dose: 'Mũi 1',
    scheduledDate: '2024-04-08',
    scheduledTime: '09:00',
    status: 'scheduled',
    location: 'Trạm Y Tế Quận 1',
    notes: 'Nhớ mang giấy tờ và BHYT',
    assignedStaff: 'BS. Trần Như Anh'
  },
  {
    id: 'SCH002',
    patientId: 'P002',
    patientName: 'Trần Thị C',
    vaccineId: 'V002',
    vaccineName: 'Rotavirus',
    dose: 'Mũi 2',
    scheduledDate: '2024-04-10',
    scheduledTime: '14:30',
    status: 'scheduled',
    location: 'Trạm Y Tế Quận 3',
    assignedStaff: 'BS. Lê Minh Hùng'
  },
  {
    id: 'SCH003',
    patientId: 'P001',
    patientName: 'Nguyễn Văn A',
    vaccineId: 'V003',
    vaccineName: 'Hexaxim',
    dose: 'Mũi 2',
    scheduledDate: '2024-04-15',
    scheduledTime: '10:00',
    status: 'completed',
    location: 'Trạm Y Tế Quận 1',
    assignedStaff: 'BS. Nguyễn Thị Hương'
  },
  {
    id: 'SCH004',
    patientId: 'P003',
    patientName: 'Lê Văn E',
    vaccineId: 'V001',
    vaccineName: 'Pentaxim',
    dose: 'Mũi 1',
    scheduledDate: '2024-04-12',
    scheduledTime: '11:00',
    status: 'scheduled',
    location: 'Trạm Y Tế Quận 5',
    assignedStaff: 'BS. Trần Như Anh'
  }
];

// Mock Patient Declarations
export const mockPatientDeclarations: PatientDeclaration[] = [
  {
    id: 'DECL001',
    patientId: 'P001',
    patientName: 'Nguyễn Văn A',
    dateOfBirth: '2023-05-15',
    gender: 'Nam',
    ethnicity: 'Kinh',
    declarationDate: '2024-04-01',
    declarationType: 'new',
    allergies: 'Không có',
    medicalHistory: 'Khỏe mạnh',
    medications: 'Không dùng thuốc hàng ngày',
    contraindications: 'Không',
    healthIssues: 'Không có vấn đề sức khỏe',
    status: 'approved',
    declaredBy: 'BS. Lê Minh Hùng',
    notes: 'Bé sẵn sàng tiêm'
  },
  {
    id: 'DECL002',
    patientId: 'P002',
    patientName: 'Trần Thị C',
    dateOfBirth: '2023-08-22',
    gender: 'Nữ',
    ethnicity: 'Kinh',
    declarationDate: '2024-04-02',
    declarationType: 'update',
    allergies: 'Dị ứng với penicillin',
    medicalHistory: 'Viêm phổi nhẹ tháng 2',
    medications: 'Đã hết',
    contraindications: 'Không tiêm khi bị sốt',
    healthIssues: 'Dẫy dạ dày nhẹ',
    status: 'pending',
    declaredBy: 'BS. Trần Như Anh',
    notes: 'Chờ xét duyệt'
  },
  {
    id: 'DECL003',
    patientId: 'P003',
    patientName: 'Lê Văn E',
    dateOfBirth: '2023-02-10',
    gender: 'Nam',
    ethnicity: 'Kinh',
    declarationDate: '2024-04-03',
    declarationType: 'new',
    allergies: 'Không có',
    medicalHistory: 'Khỏe mạnh',
    medications: 'Không',
    contraindications: 'Không',
    healthIssues: 'Không có vấn đề sức khỏe',
    status: 'approved',
    declaredBy: 'BS. Nguyễn Thị Hương',
    notes: 'Đạt yêu cầu tiêm chủng'
  }
];

// Mock Screening Results
export const mockScreeningResults: ScreeningResult[] = [
  {
    id: 'SCRN001',
    patientId: 'P001',
    patientName: 'Nguyễn Văn A',
    examinationDate: '2024-04-08',
    examinationTime: '08:30',
    type: 'Khám trước tiêm',
    weight: 5.2,
    height: 65,
    temperature: 36.5,
    bloodPressure: '-',
    generalHealth: 'Bình thường',
    allergicReactions: 'Không',
    diseaseHistory: 'Không',
    conclusion: 'suitable',
    doctor: 'BS. Trần Như Anh',
    notes: 'Bé có thể tiêm chủng'
  },
  {
    id: 'SCRN002',
    patientId: 'P002',
    patientName: 'Trần Thị C',
    examinationDate: '2024-04-05',
    examinationTime: '14:00',
    type: 'Khám định kỳ',
    weight: 4.8,
    height: 62,
    temperature: 36.8,
    bloodPressure: '-',
    generalHealth: 'Bình thường',
    allergicReactions: 'Dị ứng với penicillin',
    diseaseHistory: 'Viêm phế quản nhẹ',
    conclusion: 'conditional',
    doctor: 'BS. Lê Minh Hùng',
    notes: 'Tạm hoãn 2 tuần rồi khám lại'
  },
  {
    id: 'SCRN003',
    patientId: 'P003',
    patientName: 'Lê Văn E',
    examinationDate: '2024-04-06',
    examinationTime: '09:30',
    type: 'Khám trước tiêm',
    weight: 5.5,
    height: 67,
    temperature: 36.4,
    bloodPressure: '-',
    generalHealth: 'Bình thường',
    allergicReactions: 'Không',
    diseaseHistory: 'Không',
    conclusion: 'suitable',
    doctor: 'BS. Nguyễn Thị Hương',
    notes: 'Sẵn sàng tiêm ngay'
  }
];

// Mock Vaccination Procedures
export const mockVaccinationProcedures: VaccinationProcedure[] = [
  {
    id: 'PROC001',
    procedureId: 'QUY001',
    procedureName: 'Lịch Tiêm Quốc Gia Sơ Sinh - 12 Tháng',
    vaccinesIncluded: ['BCG', 'Pentaxim', 'Rotavirus', 'Hexaxim'],
    ageGroup: 'Sơ sinh đến 12 tháng',
    schedule: 'BCG (lúc sinh); Pentaxim mũi 1,2,3 (2,3,4 tháng tuổi); Rotavirus mũi 1,2,3 (2,3,4 tháng)',
    description: 'Lịch tiêm cơ bản cho trẻ sơ sinh đến 12 tháng tuổi theo hướng dẫn Bộ Y Tế',
    preparation: 'Bé phải khỏe mạnh, không sốt, không ho, không tiêu chảy',
    afterCareInstructions: 'Theo dõi trong 30 phút sau tiêm; cho bé cốm sạch, tho chu kỳ; tránh tắm ngay',
    contraindications: 'Không tiêm nếu: Bé sốt > 38.5°C; dị ứng với thành phần vắc xin; bị bệnh tim, phổi nặng',
    sideEffects: 'Sưng chỗ tiêm, sốt nhẹ, quấy khóc, giảm ăn - các triệu chứng này là bình thường và sẽ hết trong 2-3 ngày'
  },
  {
    id: 'PROC002',
    procedureId: 'QUY002',
    procedureName: 'Lịch Tiêm Trẻ 12-59 Tháng',
    vaccinesIncluded: ['Pentaxim', 'Hexaxim', 'Viricella', 'Measles-Rubella'],
    ageGroup: '12 tháng đến 59 tháng',
    schedule: 'Pentaxim mũi 4 (18 tháng); Hexaxim mũi 1,2 (18 tháng, 2 tuổi); Viricella (18 tháng, 3 tuổi); MR (18 tháng)',
    description: 'Tiếp tục lịch tiêm cho trẻ từ 12 đến 59 tháng tuổi',
    preparation: 'Bé phải khỏe mạnh, chuẩn bị tâm lý, mang đủ giấy tờ',
    afterCareInstructions: 'Theo dõi hàng giờ; cho bé ăn nhẹ; có thể hạ sốt nếu cần',
    contraindications: 'Không tiêm nếu bé bị bệnh cấp tính; sốt cao; đang dùng corticoid liều cao',
    sideEffects: 'Sốt nhẹ, sưng chỗ tiêm, lừ đừ, giảm ăn trong 1-2 ngày'
  },
  {
    id: 'PROC003',
    procedureId: 'QUY003',
    procedureName: 'Lịch Tiêm Vắc Xin Bổ Sung',
    vaccinesIncluded: ['Pneumococcal', 'Hepatitis', 'Japanese Encephalitis'],
    ageGroup: 'Từ sơ sinh',
    schedule: 'Theo yêu cầu hoặc khuyến cáo của phụ huynh',
    description: 'Lịch tiêm các vắc xin bổ sung không có trong lịch tiêm quốc gia',
    preparation: 'Khám sàng lọc trước tiêm; chuẩn bị hồ sơ bệnh nhân',
    afterCareInstructions: 'Theo dõi sau tiêm; hướng dẫn chăm sóc tại nhà; ghi chép đầy đủ',
    contraindications: 'Những trường hợp dị ứng với vắc xin hoặc thành phần của vắc xin',
    sideEffects: 'Tương tự như các vắc xin khác; thường nhẹ và tự thuyên giảm'
  }
];

// Mock Vaccination Records (Phiếu Tiêm)
export const mockVaccinationRecords: VaccinationRecord[] = [
  {
    id: 'REC001',
    scheduleId: 'SCH001',
    patientId: 'P001',
    patientName: 'Nguyễn Văn A',
    guardianName: 'Nguyễn Thị B',
    vaccineName: 'Pentaxim',
    actualVaccinationDate: '2024-04-08',
    vaccinatedBy: 'BS. Trần Như Anh',
    screeningResult: 'Khỏe mạnh, không sốt, phổi sạch, không phù nề',
    postVaccinationReaction: 'Bé khó chịu nhẹ, quấy khóc trong 30 phút, sau đó bình thường',
    recordedDate: '2024-04-08',
    status: 'completed',
    notes: 'Tiêm thành công, hẹn tái khám sau 4 tuần'
  },
  {
    id: 'REC002',
    scheduleId: 'SCH003',
    patientId: 'P001',
    patientName: 'Nguyễn Văn A',
    guardianName: 'Nguyễn Thị B',
    vaccineName: 'Hexaxim',
    actualVaccinationDate: '2024-04-15',
    vaccinatedBy: 'BS. Nguyễn Thị Hương',
    screeningResult: 'Bé khỏe, không sốt, huyết áp bình thường',
    postVaccinationReaction: 'Sốt nhẹ 37.5°C, sưng chỗ tiêm nhẹ',
    recordedDate: '2024-04-15',
    status: 'completed',
    notes: 'Hạ sốt bằng paracetamol, theo dõi 48 giờ'
  },
  {
    id: 'REC003',
    scheduleId: 'SCH002',
    patientId: 'P002',
    patientName: 'Trần Thị C',
    guardianName: 'Trần Văn D',
    vaccineName: 'Rotavirus',
    actualVaccinationDate: '2024-04-10',
    vaccinatedBy: 'BS. Lê Minh Hùng',
    screeningResult: 'Không dấu hiệu dị ứng, cân nặng 4.8kg',
    postVaccinationReaction: 'Bình thường, không có phản ứng',
    recordedDate: '2024-04-10',
    status: 'completed',
    notes: 'Bé tolerate tốt, không sốt sau 24 giờ'
  }
];
