import { Account, Student, Admin, Zone, Room, Application, Contract, ContractRequest, Reading, Feedback, Notice } from './types';

export const initialAccounts: Account[] = [
  { username: '231121521136', password: '123456', role: 'student', studentId: '231121521136' },
  { username: 'SV002', password: '123456', role: 'student', studentId: 'SV002' },
  { username: 'qlktx', password: '123456', role: 'admin', adminId: 'QL01' },
  { username: '231121520003', password: '123456', role: 'student', studentId: '231121520003' },
  { username: '231121520004', password: '123456', role: 'student', studentId: '231121520004' },
  { username: '231121520005', password: '123456', role: 'student', studentId: '231121520005' },
  { username: '231121520006', password: '123456', role: 'student', studentId: '231121520006' }
];

export const initialStudents: Student[] = [
  { id: '231121521136', name: 'Nguyễn Thị Tiến', className: '49K21.1', faculty: 'Khoa Thống kê - Tin học', phone: '0905123456', email: 'Tientam0505@gmail.com' },
  { id: 'SV002', name: 'Trần Thị Bích Ngọc', className: '49K21.1', faculty: 'Khoa Thống kê - Tin học', phone: '0905987654', email: 'sv002@due.udn.vn' },
  { id: 'SV_TRANMINH', name: 'Trần Minh', className: '49K21.1', faculty: 'Khoa CNTT', phone: '0905123987', email: 'tranminh@due.udn.vn' },
  { id: 'SV_LEAN', name: 'Lê An', className: '49K21.2', faculty: 'Khoa Quản trị', phone: '0905123444', email: 'lean@due.udn.vn' },
  { id: 'SV_HOANGPHUC', name: 'Hoàng Phúc', className: '49K22.1', faculty: 'Khoa Du lịch', phone: '0905555111', email: 'hoangphuc@due.udn.vn' },
  { id: 'SV_NGUYENDU', name: 'Nguyễn Du', className: '49K22.2', faculty: 'Khoa Kế toán', phone: '0905777222', email: 'nguyendu@due.udn.vn' },
  { id: '231121520003', name: 'Lê Văn Nam', className: '49K21.1', faculty: 'Khoa Quản trị', phone: '0905111222', email: 'namlv@due.udn.vn' },
  { id: '231121520004', name: 'Phạm Minh Tuấn', className: '49K21.2', faculty: 'Khoa Du lịch', phone: '0905333444', email: 'tuanpm@due.udn.vn' },
  { id: '231121520005', name: 'Hoàng Thị Lan', className: '49K22.1', faculty: 'Khoa Kế toán', phone: '0905555666', email: 'lanht@due.udn.vn' },
  { id: '231121520006', name: 'Đỗ Văn Hùng', className: '49K22.2', faculty: 'Khoa Luật', phone: '0905777888', email: 'hungdv@due.udn.vn' }
];

export const initialAdmins: Admin[] = [
  { id: 'QL01', name: 'Ban quản lý KTX', phone: '0236 3950 000', email: 'ktx@due.edu.vn', position: 'Quản trị hệ thống' }
];

export const initialZones: Zone[] = [
  { id: 'KHU-A', name: 'KTX A', floors: 5, fee: 1500000, status: 'Đang sử dụng' },
  { id: 'KHU-B', name: 'KTX B', floors: 4, fee: 1200000, status: 'Đang sử dụng' },
  { id: 'KHU-C', name: 'KTX C', floors: 6, fee: 1000000, status: 'Đang sử dụng' }
];

export const initialRooms: Room[] = [
  // KHU A (Tầng 1 - 5, sức chứa 6-8 người)
  { id: 'P101', name: '101-A', zoneId: 'KHU-A', floor: 1, capacity: 6, occupied: 4, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P102', name: '102-A', zoneId: 'KHU-A', floor: 1, capacity: 6, occupied: 6, status: 'Đã đầy', managerId: 'QL01' },
  { id: 'P103', name: '103-A', zoneId: 'KHU-A', floor: 1, capacity: 6, occupied: 0, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P201', name: '201-A', zoneId: 'KHU-A', floor: 2, capacity: 6, occupied: 5, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P202', name: '202-A', zoneId: 'KHU-A', floor: 2, capacity: 6, occupied: 2, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P203', name: '203-A', zoneId: 'KHU-A', floor: 2, capacity: 6, occupied: 6, status: 'Đã đầy', managerId: 'QL01' },
  { id: 'P301', name: '301-A', zoneId: 'KHU-A', floor: 3, capacity: 6, occupied: 3, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P302A', name: '302-A', zoneId: 'KHU-A', floor: 3, capacity: 6, occupied: 1, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P303', name: '303-A', zoneId: 'KHU-A', floor: 3, capacity: 6, occupied: 6, status: 'Đã đầy', managerId: 'QL01' },
  { id: 'P401', name: '401-A', zoneId: 'KHU-A', floor: 4, capacity: 6, occupied: 0, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P402', name: '402-A', zoneId: 'KHU-A', floor: 4, capacity: 6, occupied: 4, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P403', name: '403-A', zoneId: 'KHU-A', floor: 4, capacity: 6, occupied: 5, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P501', name: '501-A', zoneId: 'KHU-A', floor: 5, capacity: 6, occupied: 2, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P502', name: '502-A', zoneId: 'KHU-A', floor: 5, capacity: 6, occupied: 6, status: 'Đã đầy', managerId: 'QL01' },

  // KHU B (Tầng 1 - 4, sức chứa 6 người)
  { id: 'P105', name: '105-B', zoneId: 'KHU-B', floor: 1, capacity: 6, occupied: 4, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P106', name: '106-B', zoneId: 'KHU-B', floor: 1, capacity: 6, occupied: 6, status: 'Đã đầy', managerId: 'QL01' },
  { id: 'P205', name: '205-B', zoneId: 'KHU-B', floor: 2, capacity: 6, occupied: 6, status: 'Đã đầy', managerId: 'QL01' },
  { id: 'P206', name: '206-B', zoneId: 'KHU-B', floor: 2, capacity: 6, occupied: 3, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P305', name: '305-B', zoneId: 'KHU-B', floor: 3, capacity: 6, occupied: 2, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P306', name: '306-B', zoneId: 'KHU-B', floor: 3, capacity: 6, occupied: 0, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P405', name: '405-B', zoneId: 'KHU-B', floor: 4, capacity: 6, occupied: 1, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P406', name: '406-B', zoneId: 'KHU-B', floor: 4, capacity: 6, occupied: 5, status: 'Còn chỗ', managerId: 'QL01' },

  // KHU C (Tầng 1 - 6, sức chứa 8 người chất lượng cao)
  { id: 'P101C', name: '101-C', zoneId: 'KHU-C', floor: 1, capacity: 8, occupied: 7, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P102C', name: '102-C', zoneId: 'KHU-C', floor: 1, capacity: 8, occupied: 0, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P201C', name: '201-C', zoneId: 'KHU-C', floor: 2, capacity: 8, occupied: 8, status: 'Đã đầy', managerId: 'QL01' },
  { id: 'P202C', name: '202-C', zoneId: 'KHU-C', floor: 2, capacity: 8, occupied: 4, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P301C', name: '301-C', zoneId: 'KHU-C', floor: 3, capacity: 8, occupied: 6, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P302', name: '302-C', zoneId: 'KHU-C', floor: 3, capacity: 8, occupied: 5, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P401C', name: '401-C', zoneId: 'KHU-C', floor: 4, capacity: 8, occupied: 2, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P402C', name: '402-C', zoneId: 'KHU-C', floor: 4, capacity: 8, occupied: 8, status: 'Đã đầy', managerId: 'QL01' },
  { id: 'P501C', name: '501-C', zoneId: 'KHU-C', floor: 5, capacity: 8, occupied: 3, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P510', name: '510-C', zoneId: 'KHU-C', floor: 5, capacity: 6, occupied: 2, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P601C', name: '601-C', zoneId: 'KHU-C', floor: 6, capacity: 8, occupied: 4, status: 'Còn chỗ', managerId: 'QL01' },
  { id: 'P602C', name: '602-C', zoneId: 'KHU-C', floor: 6, capacity: 8, occupied: 0, status: 'Còn chỗ', managerId: 'QL01' }
];

export const initialApplications: Application[] = [
  { id: 'HS25050128', studentId: '231121521136', name: 'Nguyễn Thị Tiến', className: '49K21.1', phone: '0905123456', email: 'Tientam0505@gmail.com', priority: 'Không', file: 'Không có tệp đính kèm', date: '20/05/2026', status: 'Chờ duyệt', zoneId: 'KHU-A', note: 'Đăng ký ở KTX A' },
  { id: 'HS25050127', studentId: 'SV002', name: 'Trần Thị Bích Ngọc', className: '49K21.1', phone: '0905987654', email: 'sv002@due.udn.vn', priority: 'Con của thương binh/bệnh binh/liệt sỹ/người có công cách mạng', file: 'Không có tệp đính kèm', date: '20/05/2026', status: 'Đã duyệt', zoneId: 'KHU-B', note: 'Ưu tiên KTX B', managerId: 'QL01' },
  { id: 'HS25050004', studentId: '231121520004', name: 'Phạm Minh Tuấn', className: '49K21.2', phone: '0905333444', email: 'tuanpm@due.udn.vn', priority: 'Không', file: 'Không có tệp đính kèm', date: '21/05/2026', status: 'Chờ duyệt', zoneId: 'KHU-A', note: 'Đăng ký KTX A' },
  { id: 'HS25050005', studentId: '231121520005', name: 'Hoàng Thị Lan', className: '49K22.1', phone: '0905555666', email: 'lanht@due.udn.vn', priority: 'Bị khuyết tật', file: 'Không có tệp đính kèm', date: '21/05/2026', status: 'Đã duyệt', zoneId: 'KHU-B', note: 'Đăng ký KTX B' },
  { id: 'HS25050006', studentId: '231121520006', name: 'Đỗ Văn Hùng', className: '49K22.2', phone: '0905777888', email: 'hungdv@due.udn.vn', priority: 'Không', file: 'Không có tệp đính kèm', date: '21/05/2026', status: 'Đã phân phòng', zoneId: 'KHU-C', roomId: 'P302', note: 'Đăng ký KTX C' },
  { id: 'HS25050007', studentId: '231121520003', name: 'Lê Văn Nam', className: '49K21.1', phone: '0905111222', email: 'namlv@due.udn.vn', priority: 'Hộ nghèo/Hộ cận nghèo', file: 'Giay_chung_nhan_can_ngheo.jpg', date: '22/05/2026', status: 'Cần bổ sung', zoneId: 'KHU-A', note: 'Ưu tiên xếp phòng tầng thấp do chấn thương chân nhẹ.', reason: 'Tệp ảnh chụp giấy chứng nhận hộ cận nghèo bị mờ, không rõ dấu mộc đỏ. Vui lòng tải lại bản quét rõ nét hơn.', updatedDate: '12/07/2026' },
  { id: 'HS25050008', studentId: '231121520004', name: 'Phạm Minh Tuấn', className: '49K21.2', phone: '0905333444', email: 'tuanpm@due.udn.vn', priority: 'Không', file: 'Không có tệp đính kèm', date: '18/05/2026', status: 'Từ chối', zoneId: 'KHU-B', note: 'Không có yêu cầu đặc biệt', reason: 'Sinh viên có hộ khẩu thường trú tại khu vực nội thành Đà Nẵng, không thuộc diện đối tượng ưu tiên xét duyệt trong đợt cao điểm này.', rejectedDate: '25/05/2026' }
];

export const initialContracts: Contract[] = [
  { id: 'HD2024-001', studentId: '231121521136', studentName: 'Nguyễn Thị Tiến', className: '49K21.1', email: 'Tientam0505@gmail.com', phone: '0905123456', roomId: 'P101', start: '15/01/2026', end: '15/07/2026', created: '15/01/2026', status: 'Còn hiệu lực', extensionHistory: [] },
  { id: 'HD2024-002', studentId: 'SV002', studentName: 'Trần Thị Bích Ngọc', className: '49K21.1', email: 'sv002@due.udn.vn', phone: '0905987654', roomId: 'P205', start: '01/02/2026', end: '01/08/2026', created: '01/02/2026', status: 'Chờ thanh lý', extensionHistory: [] },
  { id: 'HD2023-156', studentId: 'SV002', studentName: 'Trần Thị Bích Ngọc', className: '49K21.1', email: 'sv002@due.udn.vn', phone: '0905987654', roomId: 'P302', start: '01/09/2025', end: '01/03/2026', created: '01/09/2025', status: 'Đã thanh lý', extensionHistory: [] },
  { id: 'HD2024-045', studentId: '231121521136', studentName: 'Nguyễn Thị Tiến', className: '49K21.1', email: 'Tientam0505@gmail.com', phone: '0905123456', roomId: 'P101', start: '20/02/2026', end: '20/08/2026', created: '20/02/2026', status: 'Còn hiệu lực', extensionHistory: [] },
  { id: 'HD2024-050', studentId: '231121520006', studentName: 'Đỗ Văn Hùng', className: '49K22.2', email: 'hungdv@due.udn.vn', phone: '0905777888', roomId: 'P302', start: '01/03/2026', end: '01/09/2026', created: '01/03/2026', status: 'Còn hiệu lực', extensionHistory: [] },
  { id: 'HD2024-051', studentId: '231121520005', studentName: 'Hoàng Thị Lan', className: '49K22.1', email: 'lanht@due.udn.vn', phone: '0905555666', roomId: 'P105', start: '01/04/2026', end: '01/10/2026', created: '01/04/2026', status: 'Còn hiệu lực', extensionHistory: [] },
  { id: 'HD2023-102', studentId: '231121520004', studentName: 'Phạm Minh Tuấn', className: '49K21.2', email: 'tuanpm@due.udn.vn', phone: '0905333444', roomId: 'P201', start: '01/09/2025', end: '01/03/2026', created: '01/09/2025', status: 'Đã thanh lý', liquidationReason: 'Hết thời hạn học kỳ và về quê', extensionHistory: [] }
];

export const initialContractRequests: ContractRequest[] = [
  {
    id: 'YC001',
    studentId: '231121521136',
    contractId: 'HD2024-001',
    type: 'Gia hạn hợp đồng',
    requestDate: '20/07/2026',
    reason: 'Cần ở thêm để ôn thi cuối khóa',
    date: '14/07/2026',
    status: 'Chờ xử lý'
  },
  {
    id: 'YC002',
    studentId: '231121520006',
    contractId: 'HD2024-002',
    type: 'Thanh lý hợp đồng / Trả phòng',
    requestDate: '20/07/2026',
    reason: 'Đã hoàn thành chương trình học',
    date: '14/07/2026',
    status: 'Chờ xử lý'
  },
  {
    id: 'YC003',
    studentId: '231121520006',
    contractId: 'HD2024-050',
    type: 'Gia hạn hợp đồng',
    requestDate: '10/07/2026',
    reason: 'Tham gia lớp học hè bổ sung kỹ năng',
    date: '10/07/2026',
    status: 'Đã duyệt',
    result: 'Đồng ý gia hạn thêm 6 tháng kể từ 01/09/2026',
    processedDate: '12/07/2026'
  },
  {
    id: 'YC004',
    studentId: '231121520005',
    contractId: 'HD2024-051',
    type: 'Thanh lý hợp đồng / Trả phòng',
    requestDate: '08/07/2026',
    reason: 'Chuyển ra ngoài ở cùng gia đình',
    date: '08/07/2026',
    status: 'Từ chối',
    result: 'Hợp đồng chưa đủ thời gian tối thiểu theo thỏa thuận ban đầu (tối thiểu 6 tháng).',
    processedDate: '09/07/2026'
  }
];

export const initialReadings: Reading[] = [
  { id: 'CS001', roomId: 'P101', month: 6, year: 2026, eOld: 240, eNew: 320, wOld: 30, wNew: 42, note: 'Đã cập nhật chỉ số tháng 06/2026' },
  { id: 'CS002', roomId: 'P205', month: 6, year: 2026, eOld: 330, eNew: 410, wOld: 38, wNew: 50, note: 'Đã cập nhật chỉ số tháng 06/2026' },
  { id: 'CS003', roomId: 'P102', month: 6, year: 2026, eOld: 150, eNew: 280, wOld: 20, wNew: 35, note: 'Nhập chỉ số đầu tháng' },
  { id: 'CS004', roomId: 'P201', month: 6, year: 2026, eOld: 450, eNew: 580, wOld: 60, wNew: 78, note: 'Có bật điều hòa nhiều' },
  { id: 'CS005', roomId: 'P202', month: 6, year: 2026, eOld: 110, eNew: 190, wOld: 15, wNew: 28, note: 'Phòng ít người' },
  { id: 'CS006', roomId: 'P203', month: 6, year: 2026, eOld: 320, eNew: 490, wOld: 45, wNew: 68, note: 'Hao phí điện nước ổn định' },
  { id: 'CS007', roomId: 'P301', month: 6, year: 2026, eOld: 280, eNew: 390, wOld: 32, wNew: 47, note: 'Không có phát sinh' },
  { id: 'CS008', roomId: 'P105', month: 6, year: 2026, eOld: 190, eNew: 295, wOld: 25, wNew: 39, note: 'Nhập số điện nước tự động' },
  { id: 'CS009', roomId: 'P106', month: 6, year: 2026, eOld: 510, eNew: 670, wOld: 55, wNew: 82, note: 'Sử dụng thiết bị công suất lớn' },
  { id: 'CS010', roomId: 'P305', month: 6, year: 2026, eOld: 220, eNew: 310, wOld: 28, wNew: 41, note: 'Số liệu chuẩn khớp công tơ' }
];

export const initialFeedbacks: Feedback[] = [
  {
    id: 'PA001',
    studentId: 'SV_TRANMINH',
    roomId: 'P402',
    title: '[Hỏng hóc] Điều hòa rò nước liên tục',
    content: 'Chào Ban quản lý, từ đêm qua điều hòa phòng mình có hiện tượng rò nước rất nhiều xuống giường tầng 1. Mình đã thử tắt nhưng vẫn rò. Rất mong đội kỹ thuật qua hỗ trợ sớm ạ.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
    date: '12/10/2023',
    updated: '12/10/2023 08:30 AM',
    status: 'Chờ xử lý',
    result: ''
  },
  {
    id: 'PA002',
    studentId: 'SV_LEAN',
    roomId: 'P205',
    title: '[Vệ sinh] Rác thải hành lang tầng 2...',
    content: 'Chào Ban quản lý, rác thải sinh hoạt dồn ứ ở hành lang tầng 2 gần phòng 205-B bốc mùi khó chịu, kính mong ban quản lý cử người dọn dẹp vệ sinh sạch sẽ cho lối đi.',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80',
    date: '11/10/2023',
    updated: '11/10/2023 10:15 AM',
    status: 'Đang xử lý',
    result: 'Đã tiếp nhận và phân công đội vệ sinh môi trường xử lý thu gom.',
    managerId: 'QL01'
  },
  {
    id: 'PA003',
    studentId: 'SV_HOANGPHUC',
    roomId: 'P510',
    title: '[An ninh] Khóa cửa hành lang bị kẹt',
    content: 'Ổ khóa cơ tại cửa thoát hiểm hành lang tầng 5 bị kẹt chốt gạt không mở được từ bên trong, gây mất an toàn nếu xảy ra sự cố cháy nổ.',
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&q=80',
    date: '10/10/2023',
    updated: '10/10/2023 15:40 PM',
    status: 'Đã xử lý',
    result: 'Đã hoàn tất thay thế ruột khóa cơ mới và bôi trơn bản lề gạt tay.',
    managerId: 'QL01'
  },
  {
    id: 'PA004',
    studentId: 'SV_NGUYENDU',
    roomId: 'P101',
    title: '[Hỏng hóc] Bóng đèn vệ sinh bị cháy',
    content: 'Bóng đèn tuýp huỳnh quang trong phòng vệ sinh khép kín bị cháy đen hai đầu, bật công tắc chỉ nhấp nháy đỏ không sáng.',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80',
    date: '09/10/2023',
    updated: '09/10/2023 09:30 AM',
    status: 'Đã xử lý',
    result: 'Đã thay mới bằng bóng đèn LED tuýp 1.2m siêu sáng tiết kiệm điện.',
    managerId: 'QL01'
  },
  {
    id: 'PA005',
    studentId: 'SV_LEAN',
    roomId: 'P205',
    title: '[Cơ sở vật chất] Vòi rửa mặt rỉ sét gãy van',
    content: 'Van vòi nước inox phòng mình bị rỉ sét lâu ngày, sáng nay vặn mạnh tay đã bị gãy hoàn toàn khiến nước phun tung tóe. Hiện tại tụi mình phải khóa van tổng, xin ban quản lý hỗ trợ thay thế.',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
    date: '13/07/2026',
    updated: '13/07/2026 14:10 PM',
    status: 'Chờ xử lý',
    result: ''
  },
  {
    id: 'PA006',
    studentId: '231121520005',
    roomId: 'P105',
    title: '[Điện nước] Tầng 1 sụt áp nước sinh hoạt',
    content: 'Phòng tắm 105-B từ chiều qua nước chảy cực kỳ yếu, hầu như không thể tắm rửa hay giặt giũ được. Có thể do nghẹt đường ống dẫn hoặc sụt áp bơm nước của khu.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80',
    date: '14/07/2026',
    updated: '14/07/2026 09:15 AM',
    status: 'Đang xử lý',
    result: 'Đã cử đội kỹ thuật kiểm tra van phân phối tầng 1 và đang tiến hành sục rửa đường ống.',
    managerId: 'QL01'
  }
];

export const initialNotices: Notice[] = [
  {
    id: 'TBQL001',
    recipientRole: 'admin',
    title: 'Có hồ sơ đăng ký nội trú mới',
    content: 'Sinh viên Nguyễn Thị Tiến đã gửi hồ sơ HS25050128 và đang chờ Ban quản lý xét duyệt.',
    target: 'Ban quản lý KTX',
    category: 'Hồ sơ đăng ký',
    actionPage: 'aApplications',
    referenceId: 'HS25050128',
    studentIdRef: '231121521136',
    date: '20/05/2026',
    status: 'Chưa xem',
    kind: 'admin-alert'
  },
  {
    id: 'TBQL002',
    recipientRole: 'admin',
    title: 'Có phản ánh mới từ sinh viên',
    content: 'Sinh viên Trần Thị Bích Ngọc đã gửi phản ánh PA001: Mất điện trong phòng.',
    target: 'Ban quản lý KTX',
    category: 'Phản ánh',
    actionPage: 'aFeedback',
    referenceId: 'PA001',
    studentIdRef: 'SV002',
    date: '05/07/2026',
    status: 'Chưa xem',
    kind: 'admin-alert'
  },
  {
    id: 'TBQL003',
    recipientRole: 'admin',
    title: 'Có yêu cầu gia hạn hợp đồng mới',
    content: 'Sinh viên Nguyễn Thị Tiến đã yêu cầu gia hạn hợp đồng HD2024-001.',
    target: 'Ban quản lý KTX',
    category: 'Hợp đồng',
    actionPage: 'aContracts',
    referenceId: 'YC001',
    studentIdRef: '231121521136',
    date: '14/07/2026',
    status: 'Chưa xem',
    kind: 'admin-alert'
  },
  { id: 'TB001', title: 'Thông báo nộp nội trú phí học kỳ', content: 'Sinh viên theo dõi thông tin nội trú phí theo khu và thực hiện thanh toán qua web/cổng thanh toán của trường.', target: 'Tất cả sinh viên', date: '01/07/2026', status: 'Đã gửi' },
  { id: 'TB002', title: 'Lịch kiểm tra phòng ở định kỳ', content: 'Ban quản lý KTX kiểm tra phòng vào cuối tuần này. Sinh viên giữ vệ sinh phòng ở ngăn nắp, sạch sẽ.', target: 'Tất cả sinh viên', date: '03/07/2026', status: 'Đã gửi' },
  { id: 'TB003', title: 'Nhắc nhở nộp tiền điện nước Tháng 06/2026', content: 'Hạn cuối thanh toán hóa đơn điện nước là 20/07/2026. Quá thời hạn phòng sẽ bị tạm cắt dịch vụ theo quy chế.', target: 'Tất cả sinh viên', date: '10/07/2026', status: 'Đã gửi' }
];

export const initialRules = [
  // Quy định chung
  { id: 'NQ_G01', category: 'general', title: 'Quyết định ban hành', content: 'Tất cả sinh viên nội trú (Sinh viên và Lưu học sinh) Trường Đại học Kinh tế phải chấp hành tuyệt đối các quy định ban hành kèm theo Quyết định số 68/QĐ-CTSV.' },
  { id: 'NQ_G02', category: 'general', title: 'Sắp xếp chỗ ở', content: 'Phải ở đúng chỗ do Ban quản lý KTX sắp xếp. Tuyệt đối không tự ý chuyển nhượng hoặc cho người khác mượn chỗ ở.' },
  { id: 'NQ_G03', category: 'general', title: 'Hoạt động & Gửi xe', content: 'Không chơi bóng, cầu lông, đá cầu trong phòng, hành lang, cầu thang. Xe đạp, xe máy phải gửi vào nhà xe, không mang vào phòng hoặc để hành lang.' },
  { id: 'NQ_G04', category: 'general', title: 'Quy định tiếp khách', content: 'Không tiếp khách trong phòng ở, ngoài hành lang, cầu thang. Chỉ tiếp khách tại khu vực quy định chung.' },

  // Giờ giấc
  { id: 'NQ_H01', category: 'hours', title: '05:00', content: 'Giờ mở cổng KTX' },
  { id: 'NQ_H02', category: 'hours', title: '23:30', content: 'Đóng cửa KTX' },
  { id: 'NQ_H03', category: 'hours', title: '12:00 - 13:00 & 23:00 - 05:00', content: 'Giờ nghỉ ngơi và giữ im lặng.' },

  // Vệ sinh & Môi trường
  { id: 'NQ_HY01', category: 'hygiene', title: 'Vệ sinh phòng ở', content: 'Giữ vệ sinh nơi phòng ở và nơi công cộng; phòng ở phải gọn gàng, ngăn nắp. Không viết vẽ, dán giấy, đóng đinh lên tường/tủ/bàn/ghế.' },
  { id: 'NQ_HY02', category: 'hygiene', title: 'Cấm đun nấu', content: 'Tuyệt đối không đun nấu, chế biến thức ăn trong phòng ở. Không che chắn phòng ở, không treo rèm, mắc võng bừa bãi.' },
  { id: 'NQ_HY03', category: 'hygiene', title: 'Tài sản & Tiết kiệm', content: 'Bảo vệ tài sản nhà trường. Tiết kiệm điện, nước. Không tự ý thay đổi, bổ sung trang thiết bị sẵn có. Tài sản cá nhân phải tự bảo quản.' },

  // An ninh & Phòng cháy
  { id: 'NQ_S01', category: 'security', title: 'CHẤT CẤM & VŨ KHÍ', content: 'Nghiêm cấm tạo ra, tàng trữ, phát tán hoặc sử dụng hung khí, các chất dễ cháy nổ, chất độc hại, chất kích thích (thuốc phiện, ma túy), các loại bia rượu hoặc văn hóa phẩm không lành mạnh.', subtitle: 'danger' },
  { id: 'NQ_S02', category: 'security', title: 'AN NINH TRẬT TỰ', content: 'Giữ gìn an ninh trật tự: Không say rượu bia gây gổ, đánh nhau hoặc kích động đánh nhau. Không đánh bài và các hình thức cờ bạc khác dưới mọi hình thức.', subtitle: 'danger' },
  { id: 'NQ_S04', category: 'security', title: 'LƯU TRÚ NGƯỜI LẠ', content: 'Không chứa chấp người lạ trong phòng ở. Khi có thân nhân đến thăm ở lại, phải báo cáo và được sự đồng ý của cán bộ quản lý KTX.', subtitle: 'info' },

  // Hình thức xử lý vi phạm
  { id: 'NQ_P01', category: 'penalties', title: 'Chấp hành tốt', content: 'Thực hiện tốt nội quy', level1: 'Biểu dương', level2: 'Khen thưởng cấp KTX', level3: 'Cộng điểm rèn luyện' },
  { id: 'NQ_P02', category: 'penalties', title: 'Vi phạm nội quy', content: 'Không chấp hành quy chế', level1: 'Nhắc nhở / Hạ điểm RL', level2: 'Cảnh cáo bằng văn bản', level3: 'Kỷ luật của Bộ GD&ĐT & Trường' },
  { id: 'NQ_P03', category: 'penalties', title: 'Làm hỏng tài sản', content: 'Hư hỏng thiết bị công cộng', level1: 'Cảnh cáo & Đền bù', level2: 'Hạ điểm rèn luyện', level3: 'Đình chỉ lưu trú KTX' }
];
