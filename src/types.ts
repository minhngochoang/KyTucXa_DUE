export interface Account {
  username: string;
  password?: string;
  role: 'student' | 'admin';
  studentId?: string;
  adminId?: string;
}

export interface Student {
  id: string;
  name: string;
  className: string;
  faculty: string;
  phone: string;
  email: string;
  gender?: string;
}

export interface Admin {
  id: string;
  name: string;
  phone: string;
  email: string;
  position: string;
}

export interface Zone {
  id: string;
  name: string;
  floors: number;
  fee: number;
  status: 'Đang sử dụng' | 'Ngừng sử dụng';
}

export interface Room {
  id: string;
  name: string;
  zoneId: string;
  floor: number;
  capacity: number;
  occupied: number;
  status: 'Còn chỗ' | 'Đã đầy' | 'Tạm khóa' | 'Ngừng sử dụng';
  managerId: string;
}

export interface Application {
  id: string;
  studentId: string;
  name: string;
  className: string;
  phone: string;
  email: string;
  priority: string; // e.g. "Không", or list of checked options
  zoneId: string;
  file?: string; // description or filename
  fileName?: string;
  fileType?: string;
  fileData?: string; // Data URL for previewing PDFs/Images
  files?: Array<{ name: string; type: string; data: string }>; // Multiple attachments
  date: string;
  updatedDate?: string;
  approvedDate?: string;
  rejectedDate?: string;
  status: 'Nháp' | 'Chờ duyệt' | 'Cần bổ sung' | 'Đã duyệt' | 'Đã phân phòng' | 'Từ chối';
  note: string;
  reason?: string;
  managerId?: string | null;
  roomId?: string | null;
  birthDate?: string;
  ethnicity?: string;
  religion?: string;
  hometown?: string;
  permanentAddress?: string;
  cccd?: string;
  cccdDate?: string;
  cccdPlace?: string;
  faculty?: string;
  gender?: string;
}

export interface ExtensionItem {
  endDate: string;
  requestDate: string;
  reason: string;
  status: 'Đã duyệt' | 'Từ chối' | 'Chờ xử lý';
}

export interface Contract {
  id: string;
  studentId: string;
  studentName?: string;
  className?: string;
  faculty?: string;
  email?: string;
  phone?: string;
  gender?: string;
  birthDate?: string;
  ethnicity?: string;
  religion?: string;
  hometown?: string;
  permanentAddress?: string;
  cccd?: string;
  cccdDate?: string;
  cccdPlace?: string;
  emergencyName?: string;
  emergencyPhone?: string;
  emergencyAddress?: string;
  roomId: string;
  created: string;
  start: string;
  end: string;
  fee?: number;
  feeWords?: string;
  deposit?: number;
  depositWords?: string;
  managementUnit?: string;
  representative?: string;
  representativePosition?: string;
  checkIn?: string;
  checkOut?: string;
  status: 'Còn hiệu lực' | 'Đang lưu trú' | 'Chờ thanh lý' | 'Đã thanh lý';
  liquidationReason?: string;
  extensionHistory?: ExtensionItem[];
}

export interface ContractRequest {
  id: string;
  studentId: string;
  contractId: string;
  type: 'Gia hạn hợp đồng' | 'Thanh lý hợp đồng / Trả phòng';
  requestDate: string;
  reason: string;
  date: string;
  status: 'Chờ xử lý' | 'Đã duyệt' | 'Từ chối';
  result?: string;
  processedDate?: string;
}

export interface Reading {
  id: string;
  roomId: string;
  month: number;
  year: number;
  eOld: number;
  eNew: number;
  wOld: number;
  wNew: number;
  note: string;
}

export interface Feedback {
  id: string;
  studentId: string;
  roomId: string;
  title: string;
  content: string;
  image?: string; // Data URL or placeholder
  date: string;
  updated: string;
  status: 'Chờ xử lý' | 'Đang xử lý' | 'Đã xử lý';
  result: string;
  managerId?: string | null;
}

export interface Notice {
  id: string;
  recipientRole?: 'admin' | 'student';
  studentId?: string; // if targeted to specific student
  title: string;
  content: string;
  target: string; // "Tất cả sinh viên" | "Theo khu ..." | "Theo phòng ..." | "Ban quản lý KTX" | "Cá nhân"
  category?: string; // e.g. "Hồ sơ đăng ký", "Phản ánh", "Hệ thống", "Điện nước"
  actionPage?: string;
  referenceId?: string;
  studentIdRef?: string;
  date: string;
  status: 'Chưa xem' | 'Đã xem' | 'Đã gửi';
  kind?: 'admin-alert' | 'system' | 'general';
  attachmentName?: string;
  attachmentData?: string;
}

export interface PriceConfig {
  electric: number;
  water: number;
}

export interface Rule {
  id: string;
  category: 'general' | 'hours' | 'hygiene' | 'security' | 'penalties';
  title: string;
  content: string;
  subtitle?: string;
  level1?: string;
  level2?: string;
  level3?: string;
}
