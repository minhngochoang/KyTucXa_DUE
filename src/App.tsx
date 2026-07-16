import React, { useState, useEffect } from 'react';
import { 
  FileText, Home, ShieldAlert, Key, Zap, MessageSquare, Bell, 
  Edit3, Trash2, CheckCircle2, Eye, Printer, Settings, Plus, 
  User, Info, Calendar, LogOut, ArrowRight, X, Search, Paperclip, Download
} from 'lucide-react';

import { 
  Account, Student, Admin, Zone, Room, Application, Contract, 
  ContractRequest, Reading, Feedback, Notice, PriceConfig, Rule 
} from './types';

import { 
  initialAccounts, initialStudents, initialAdmins, initialZones, 
  initialRooms, initialApplications, initialContracts, 
  initialContractRequests, initialReadings, initialFeedbacks, initialNotices, initialRules 
} from './data';

import DLogo from './components/DLogo';
import Modal from './components/Modal';

import { 
  SHome, SRegister, SApplication, SRules, SStay, SContract, SUtilities, SFeedback, SNotices, getStatusBadge 
} from './components/StudentViews';

import { 
  AHome, AApplications, AZones, ARooms, AAssign, AContracts, AUtilities, AFeedback, ARules, ANotices 
} from './components/AdminViews';

const today = (): string => {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

const getTabIcon = (tab: string) => {
  const iconSize = "w-4 h-4";
  switch (tab) {
    case 'sHome':
    case 'aHome':
      return <Home className={iconSize} />;
    case 'sRegister':
      return <Plus className={iconSize} />;
    case 'sApplication':
      return <User className={iconSize} />;
    case 'sRules':
    case 'aRules':
      return <Info className={iconSize} />;
    case 'sStay':
    case 'aRooms':
      return <Home className={iconSize} />;
    case 'sUtilities':
    case 'aUtilities':
      return <Zap className={iconSize} />;
    case 'sFeedback':
    case 'aFeedback':
      return <MessageSquare className={iconSize} />;
    case 'sNotices':
    case 'aNotices':
      return <Bell className={iconSize} />;
    case 'aApplications':
    case 'aContracts':
      return <FileText className={iconSize} />;
    case 'aZones':
      return <Settings className={iconSize} />;
    case 'aAssign':
      return <Key className={iconSize} />;
    default:
      return <FileText className={iconSize} />;
  }
};

export default function App() {
  // --- Persistent States from LocalStorage ---
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const saved = localStorage.getItem('ktx_accounts');
    return saved ? JSON.parse(saved) : initialAccounts;
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('ktx_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [admins] = useState<Admin[]>(initialAdmins);

  const [zones, setZones] = useState<Zone[]>(() => {
    const saved = localStorage.getItem('ktx_zones');
    return saved ? JSON.parse(saved) : initialZones;
  });

  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem('ktx_rooms');
    return saved ? JSON.parse(saved) : initialRooms;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('ktx_applications');
    return saved ? JSON.parse(saved) : initialApplications;
  });

  const [contracts, setContracts] = useState<Contract[]>(() => {
    const saved = localStorage.getItem('ktx_contracts');
    return saved ? JSON.parse(saved) : initialContracts;
  });

  const [contractRequests, setContractRequests] = useState<ContractRequest[]>(() => {
    const saved = localStorage.getItem('ktx_contract_requests');
    return saved ? JSON.parse(saved) : initialContractRequests;
  });

  const [readings, setReadings] = useState<Reading[]>(() => {
    const saved = localStorage.getItem('ktx_readings');
    return saved ? JSON.parse(saved) : initialReadings;
  });

  const [feedbacks, setFeedbacks] = useState<Feedback[]>(() => {
    const saved = localStorage.getItem('ktx_feedbacks');
    return saved ? JSON.parse(saved) : initialFeedbacks;
  });

  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('ktx_notices');
    return saved ? JSON.parse(saved) : initialNotices;
  });

  const [rules, setRules] = useState<typeof initialRules>(() => {
    const saved = localStorage.getItem('ktx_rules');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // If the rules are old (for example, containing '05:00 - 23:00' as the title, or having less items)
        const hasOldRules = parsed.some((r: any) => r.title === '05:00 - 23:00' || r.title === 'Thiết bị & Sinh hoạt' || r.id === 'NQ_S03');
        const hourRulesCount = parsed.filter((r: any) => r.category === 'hours').length;
        if (hasOldRules || parsed.length < 5 || hourRulesCount !== 3) {
          localStorage.setItem('ktx_rules', JSON.stringify(initialRules));
          return initialRules;
        }
        return parsed;
      } catch (e) {
        return initialRules;
      }
    }
    return initialRules;
  });

  const [priceConfig, setPriceConfig] = useState<PriceConfig>(() => {
    const saved = localStorage.getItem('ktx_price');
    return saved ? JSON.parse(saved) : { electric: 3500, water: 12000 };
  });

  const [readNoticeIds, setReadNoticeIds] = useState<{ [key: string]: string[] }>(() => {
    const saved = localStorage.getItem('ktx_read_notice_ids');
    return saved ? JSON.parse(saved) : {};
  });

  const [readFeedbackIds, setReadFeedbackIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('ktx_read_feedback_ids');
    return saved ? JSON.parse(saved) : [];
  });

  // --- Session & Navigation States ---
  const [currentUser, setCurrentUser] = useState<Account | null>(() => {
    const saved = localStorage.getItem('ktx_session');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [activePage, setActivePage] = useState<string>(() => {
    const saved = localStorage.getItem('ktx_session');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.role === 'student' ? 'sHome' : 'aHome';
    }
    return '';
  });

  // Auth form states
  const [authTab, setAuthTab] = useState<'student' | 'admin'>('student');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPassInput, setConfirmPassInput] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [authError, setAuthError] = useState('');

  // UI States
  const [showAccountDropdown, setShowAccountMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Room view specific filter states
  const [roomSetupZoneId, setRoomSetupZoneId] = useState<string>('KHU-A');
  const [roomListZoneId, setRoomListZoneId] = useState<string>('all');

  // --- Modal Control States ---
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  // Custom non-blocking modals for confirm/alert to bypass iframe confirm/alert blocker
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type?: 'danger' | 'info';
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    type: 'danger'
  });

  const [alertModal, setAlertModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
  }>({
    isOpen: false,
    title: '',
    message: ''
  });

  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  // Edit / Action modal inputs
  const [feedbackResolveNote, setFeedbackResolveNote] = useState('');
  const [appRejectReason, setAppRejectReason] = useState('');
  const [appSupplementReason, setAppSupplementReason] = useState('');
  const [assignRoomId, setAssignRoomId] = useState('');
  const [priceElec, setPriceElectric] = useState<number>(3500);
  const [priceWat, setPriceWater] = useState<number>(12000);

  // Edit app form states
  const [editAppName, setEditAppName] = useState('');
  const [editAppClass, setEditAppClass] = useState('');
  const [editAppPhone, setEditAppPhone] = useState('');
  const [editAppEmail, setEditAppEmail] = useState('');
  const [editAppPriority, setEditAppPriority] = useState('Không');
  const [editAppZoneId, setEditAppZoneId] = useState('');
  const [editAppNote, setEditAppNote] = useState('');
  const [editAppFile, setEditAppFile] = useState<File | null>(null);
  const [editAppBirthDate, setEditAppBirthDate] = useState('');
  const [editAppEthnicity, setEditAppEthnicity] = useState('');
  const [editAppReligion, setEditAppReligion] = useState('');
  const [editAppHometown, setEditAppHometown] = useState('');
  const [editAppPermanentAddress, setEditAppPermanentAddress] = useState('');
  const [editAppCccd, setEditAppCccd] = useState('');
  const [editAppCccdDate, setEditAppCccdDate] = useState('');
  const [editAppCccdPlace, setEditAppCccdPlace] = useState('');
  const [editAppFaculty, setEditAppFaculty] = useState('');
  const [editAppGender, setEditAppGender] = useState('');

  // Edit contract form states
  const [ceStudentName, setCeStudentName] = useState('');
  const [ceBirthDate, setCeBirthDate] = useState('');
  const [ceEthnicity, setCeEthnicity] = useState('');
  const [ceReligion, setCeReligion] = useState('');
  const [ceHometown, setCeHometown] = useState('');
  const [cePermanentAddress, setCePermanentAddress] = useState('');
  const [ceEmail, setCeEmail] = useState('');
  const [cePhone, setCePhone] = useState('');
  const [ceClassName, setCeClassName] = useState('');
  const [ceFaculty, setCeFaculty] = useState('');
  const [ceGender, setCeGender] = useState('');
  const [ceCccd, setCeCccd] = useState('');
  const [ceCccdDate, setCeCccdDate] = useState('');
  const [ceCccdPlace, setCeCccdPlace] = useState('');
  const [ceEmergencyName, setCeEmergencyName] = useState('');
  const [ceEmergencyPhone, setCeEmergencyPhone] = useState('');
  const [ceEmergencyAddress, setCeEmergencyAddress] = useState('');
  const [ceFee, setCeFee] = useState<number>(0);
  const [ceFeeWords, setCeFeeWords] = useState('');
  const [ceDeposit, setCeDeposit] = useState<number>(0);
  const [ceDepositWords, setCeDepositWords] = useState('');
  const [ceStart, setCeStart] = useState('');
  const [ceEnd, setCeEnd] = useState('');
  const [ceRepresentative, setCeRepresentative] = useState('Đại diện Ban quản lý KTX');
  const [ceRepresentativePosition, setCeRepresentativePosition] = useState('Cán bộ quản lý');

  // Edit Zone inputs
  const [ezName, setEzName] = useState('');
  const [ezFloors, setEzFloors] = useState<number>(5);
  const [ezFee, setEzFee] = useState<number>(1500000);
  const [ezStatus, setEzStatus] = useState<'Đang sử dụng' | 'Ngừng sử dụng'>('Đang sử dụng');

  // Edit Room inputs
  const [erName, setErName] = useState('');
  const [erZoneId, setErZoneId] = useState('');
  const [erFloor, setErFloor] = useState<number>(1);
  const [erCapacity, setErCapacity] = useState<number>(6);
  const [erStatus, setErStatus] = useState<any>('Còn chỗ');

  // --- Effects to save state to LocalStorage ---
  useEffect(() => {
    localStorage.setItem('ktx_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('ktx_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('ktx_zones', JSON.stringify(zones));
  }, [zones]);

  useEffect(() => {
    localStorage.setItem('ktx_rooms', JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem('ktx_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('ktx_contracts', JSON.stringify(contracts));
  }, [contracts]);

  useEffect(() => {
    localStorage.setItem('ktx_contract_requests', JSON.stringify(contractRequests));
  }, [contractRequests]);

  useEffect(() => {
    localStorage.setItem('ktx_readings', JSON.stringify(readings));
  }, [readings]);

  useEffect(() => {
    localStorage.setItem('ktx_feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  useEffect(() => {
    localStorage.setItem('ktx_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('ktx_rules', JSON.stringify(rules));
  }, [rules]);

  useEffect(() => {
    localStorage.setItem('ktx_price', JSON.stringify(priceConfig));
  }, [priceConfig]);

  useEffect(() => {
    localStorage.setItem('ktx_read_notice_ids', JSON.stringify(readNoticeIds));
  }, [readNoticeIds]);

  useEffect(() => {
    localStorage.setItem('ktx_read_feedback_ids', JSON.stringify(readFeedbackIds));
  }, [readFeedbackIds]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ktx_session', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ktx_session');
    }
  }, [currentUser]);

  // --- Auth logic ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');

    if (!usernameInput.trim() || !passwordInput.trim()) {
      setAuthError('Vui lòng nhập đầy đủ thông tin đăng nhập.');
      return;
    }

    const matched = accounts.find(
      a => a.username === usernameInput.trim() && a.password === passwordInput && a.role === authTab
    );

    if (!matched) {
      setAuthError('Thông tin đăng nhập không chính xác. Vui lòng kiểm tra lại.');
      return;
    }

    setCurrentUser(matched);
    setActivePage(matched.role === 'student' ? 'sHome' : 'aHome');
    setUsernameInput('');
    setPasswordInput('');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');

    const code = usernameInput.trim();
    if (!code || !passwordInput || !confirmPassInput) {
      setAuthError('Vui lòng nhập đầy đủ thông tin để đăng ký.');
      return;
    }

    if (accounts.some(a => a.username === code)) {
      setAuthError('Mã sinh viên này đã có tài khoản trên hệ thống.');
      return;
    }

    if (passwordInput !== confirmPassInput) {
      setAuthError('Mật khẩu xác nhận không khớp.');
      return;
    }

    // Add student profile
    const newStudent: Student = {
      id: code,
      name: '', // Default is empty so that it is blank
      className: '',
      faculty: '',
      phone: '',
      email: '',
      gender: '' // Default is empty
    };

    const newAcc: Account = {
      username: code,
      password: passwordInput,
      role: 'student',
      studentId: code
    };

    setStudents([...students, newStudent]);
    setAccounts([...accounts, newAcc]);

    setAuthMode('login');
    setAuthNotice(`Đăng ký tài khoản thành công! Bạn có thể đăng nhập bằng mã sinh viên ${code}.`);
    setConfirmPassInput('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage('');
    setShowAccountMenu(false);
    setActiveModal(null);
  };

  // --- Active profile getters ---
  const getActiveStudent = (): Student | null => {
    if (!currentUser || currentUser.role !== 'student') return null;
    return students.find(s => s.id === currentUser.studentId) || {
      id: currentUser.studentId || '',
      name: '',
      className: '',
      faculty: '',
      phone: '',
      email: '',
      gender: ''
    };
  };

  const getActiveAdmin = (): Admin | null => {
    if (!currentUser || currentUser.role !== 'admin') return null;
    return admins.find(a => a.id === currentUser.adminId) || admins[0];
  };

  // --- Notice unread state handlers ---
  const getReaderKey = (): string => {
    if (!currentUser) return 'guest';
    return currentUser.role === 'student' 
      ? `student:${currentUser.studentId}` 
      : `admin:${currentUser.adminId}`;
  };

  const parseDateString = (str: string): Date => {
    if (!str) return new Date(0);
    const parts = str.split('/');
    if (parts.length === 3) {
      return new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
    }
    return new Date(str);
  };

  const isNoticeVisibleToStudent = (notice: Notice, studentId: string): boolean => {
    if (notice.recipientRole === 'admin') return false;

    // Filter based on application and contract status so that a pending/new student
    // only sees notifications matching their actual progress stage.
    const studentApps = applications.filter(a => a.studentId === studentId);
    const studentCons = contracts.filter(c => c.studentId === studentId);

    // Only show notifications that are on or after the student's registration date
    let joinedDateStr = '';
    if (studentApps.length > 0) {
      const appDates = studentApps.map(a => a.date).filter(Boolean);
      if (appDates.length > 0) {
        const sorted = appDates.sort((a, b) => parseDateString(a).getTime() - parseDateString(b).getTime());
        joinedDateStr = sorted[0];
      }
    } else if (studentCons.length > 0) {
      const conDates = studentCons.map(c => c.created || c.start).filter(Boolean);
      if (conDates.length > 0) {
        const sorted = conDates.sort((a, b) => parseDateString(a).getTime() - parseDateString(b).getTime());
        joinedDateStr = sorted[0];
      }
    }

    if (joinedDateStr) {
      const pJoined = parseDateString(joinedDateStr);
      const pNotice = parseDateString(notice.date);
      if (pNotice < pJoined) {
        return false;
      }
    }

    if (notice.studentId) {
      if (notice.studentId !== studentId) return false;

      const hasApprovedApp = studentApps.some(a => a.status === 'Đã duyệt' || a.status === 'Đã phân phòng');
      const hasAllocatedRoom = studentApps.some(a => a.status === 'Đã phân phòng') || studentCons.some(c => c.status === 'Còn hiệu lực');

      if (notice.title === 'Hồ sơ nội trú đã được duyệt' && !hasApprovedApp) {
        return false;
      }
      if (notice.title === 'Đã phân phòng ở nội trú' && !hasAllocatedRoom) {
        return false;
      }

      return true;
    }
    if (notice.target === 'Tất cả sinh viên') return true;

    // Room context filtering
    const con = contracts.find(c => c.studentId === studentId && c.status === 'Còn hiệu lực');
    const rm = con ? rooms.find(r => r.id === con.roomId) : null;
    const z = rm ? zones.find(item => item.id === rm.zoneId) : null;

    if (notice.target.startsWith('Theo khu ')) {
      return Boolean(z && notice.target === `Theo khu ${z.name}`);
    }
    if (notice.target.startsWith('Theo phòng ')) {
      return Boolean(rm && notice.target === `Theo phòng ${rm.name}`);
    }

    return false;
  };

  const getVisibleNotices = (): Notice[] => {
    if (!currentUser) return [];
    if (currentUser.role === 'admin') {
      return notices.filter(n => n.recipientRole === 'admin');
    } else {
      return notices.filter(n => isNoticeVisibleToStudent(n, currentUser.studentId || ''));
    }
  };

  const getUnreadNoticeCount = (): number => {
    const key = getReaderKey();
    const readList = readNoticeIds[key] || [];
    return getVisibleNotices().filter(n => !readList.includes(n.id)).length;
  };

  const markAllNoticesAsRead = () => {
    const key = getReaderKey();
    const visible = getVisibleNotices().map(n => n.id);
    setReadNoticeIds({
      ...readNoticeIds,
      [key]: Array.from(new Set([...(readNoticeIds[key] || []), ...visible]))
    });
  };

  const markSingleNoticeRead = (noticeId: string) => {
    const key = getReaderKey();
    setReadNoticeIds({
      ...readNoticeIds,
      [key]: Array.from(new Set([...(readNoticeIds[key] || []), noticeId]))
    });
  };

  // --- Notification creation helpers ---
  const sendStudentNotice = (studentId: string, title: string, content: string, category = 'Hệ thống') => {
    const n: Notice = {
      id: 'TB' + Date.now() + Math.floor(Math.random() * 1000),
      studentId,
      title,
      content,
      target: 'Cá nhân',
      category,
      date: today(),
      status: 'Đã gửi'
    };
    setNotices(prev => [n, ...prev]);
  };

  const sendAdminNotice = (title: string, content: string, category = 'Hệ thống', actionPage = 'aHome', referenceId = '', studentId = '') => {
    const n: Notice = {
      id: 'TBQL' + Date.now() + Math.floor(Math.random() * 1000),
      recipientRole: 'admin',
      title,
      content,
      target: 'Ban quản lý KTX',
      category,
      actionPage,
      referenceId,
      studentIdRef: studentId,
      date: today(),
      status: 'Chưa xem',
      kind: 'admin-alert'
    };
    setNotices(prev => [n, ...prev]);
  };

  // --- Room setup utilities ---
  const availableRooms = rooms.filter(r => {
    const z = zones.find(item => item.id === r.zoneId);
    return z?.status === 'Đang sử dụng' && r.status === 'Còn chỗ' && r.occupied < r.capacity;
  });

  // --- Custom actions from Student views ---
  const handleStudentSubmitApp = async (data: {
    name: string;
    className: string;
    phone: string;
    email: string;
    priorityList: string[];
    zoneId: string;
    note: string;
    file?: File;
    files?: File[];
    isDraft?: boolean;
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
  }) => {
    const sv = getActiveStudent();
    if (!sv) throw new Error('Không có phiên sinh viên hợp lệ.');

    const priorityStr = data.priorityList.length > 0 ? data.priorityList.join('; ') : 'Không';
    let fileData = '';
    let fileName = '';
    let fileType = '';

    if (data.file) {
      fileName = data.file.name;
      fileType = data.file.type;
      fileData = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(data.file!);
      });
    }

    // Handle multiple files
    const filesArray: Array<{ name: string; type: string; data: string }> = [];
    if (data.files && data.files.length > 0) {
      for (const f of data.files) {
        const dUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(f);
        });
        filesArray.push({
          name: f.name,
          type: f.type,
          data: dUrl
        });
      }
    }

    const isDraft = Boolean(data.isDraft);

    const newApp: Application = {
      id: 'HS' + Math.floor(Math.random() * 900000 + 100000),
      studentId: sv.id,
      name: data.name,
      className: data.className,
      phone: data.phone,
      email: data.email,
      priority: priorityStr,
      zoneId: data.zoneId,
      file: filesArray.length > 0 
        ? filesArray.map(f => f.name).join(', ') 
        : fileName || 'Không có tệp đính kèm',
      fileName: filesArray.length > 0 ? filesArray[0].name : fileName,
      fileType: filesArray.length > 0 ? filesArray[0].type : fileType,
      fileData: filesArray.length > 0 ? filesArray[0].data : fileData,
      files: filesArray,
      date: today(),
      status: isDraft ? 'Nháp' : 'Chờ duyệt',
      note: data.note || `Đăng ký khu ${zones.find(item => item.id === data.zoneId)?.name}`,
      birthDate: data.birthDate,
      ethnicity: data.ethnicity,
      religion: data.religion,
      hometown: data.hometown,
      permanentAddress: data.permanentAddress,
      cccd: data.cccd,
      cccdDate: data.cccdDate,
      cccdPlace: data.cccdPlace,
      faculty: data.faculty,
      gender: data.gender
    };

    // Remove any older application for the student to avoid duplicate conflict (or merge)
    setApplications(prev => [newApp, ...prev.filter(a => a.studentId !== sv.id)]);

    // Update active student details as saved
    setStudents(prev => prev.map(s => s.id === sv.id ? {
      ...s,
      name: data.name,
      className: data.className,
      phone: data.phone,
      email: data.email,
      faculty: data.faculty || s.faculty,
      gender: data.gender || s.gender
    } : s));

    if (isDraft) {
      sendStudentNotice(sv.id, 'Đã lưu nháp hồ sơ đăng ký', `Hồ sơ nháp ${newApp.id} đã được lưu thành công. Bạn có thể chỉnh sửa và nộp bất kỳ lúc nào để Ban quản lý phê duyệt.`, 'Hồ sơ nội trú');
      alert('Đã lưu nháp hồ sơ đăng ký nội trú thành công!');
    } else {
      sendStudentNotice(sv.id, 'Đã tiếp nhận hồ sơ đăng ký', `Hồ sơ ${newApp.id} đã được gửi thành công và đang chờ xét duyệt.`, 'Hồ sơ nội trú');
      sendAdminNotice('Có hồ sơ đăng ký nội trú mới', `Sinh viên ${data.name} (${sv.id}) đã gửi hồ sơ ${newApp.id}.`, 'Hồ sơ đăng ký', 'aApplications', newApp.id, sv.id);
      alert('Đã gửi hồ sơ đăng ký nội trú thành công!');
    }
    
    setActivePage('sApplication');
  };

  const handleStudentContractRequest = async (type: 'Gia hạn hợp đồng' | 'Thanh lý hợp đồng / Trả phòng', date: string, reason: string) => {
    const sv = getActiveStudent();
    const con = contracts.find(c => c.studentId === sv?.id && c.status === 'Còn hiệu lực');
    if (!sv || !con) return;

    const newReq: ContractRequest = {
      id: 'YC' + Date.now(),
      studentId: sv.id,
      contractId: con.id,
      type,
      requestDate: date,
      reason,
      date: today(),
      status: 'Chờ xử lý'
    };

    setContractRequests([newReq, ...contractRequests]);

    sendStudentNotice(sv.id, 'Đã gửi yêu cầu hợp đồng', `Đã ghi nhận yêu cầu ${type.toLowerCase()} cho hợp đồng ${con.id}.`, 'Hợp đồng');
    sendAdminNotice(`Có yêu cầu ${type.toLowerCase()} mới`, `Sinh viên ${sv.name} (${sv.id}) đã gửi yêu cầu ${newReq.id} cho hợp đồng ${con.id}.`, 'Yêu cầu hợp đồng', 'aContracts', newReq.id, sv.id);

    alert(`Gửi yêu cầu ${type.toLowerCase()} thành công!`);
  };

  const handleStudentSubmitFeedback = async (title: string, content: string, image?: string) => {
    const sv = getActiveStudent();
    const con = contracts.find(c => c.studentId === sv?.id && c.status === 'Còn hiệu lực');
    if (!sv) return;

    const newFb: Feedback = {
      id: 'PA' + Math.floor(Math.random() * 900 + 100),
      studentId: sv.id,
      roomId: con?.roomId || '',
      title,
      content,
      image,
      date: today(),
      updated: today(),
      status: 'Chờ xử lý',
      result: ''
    };

    setFeedbacks([newFb, ...feedbacks]);

    sendStudentNotice(sv.id, 'Đã gửi phản ánh sự cố', `Đã tiếp nhận phản ánh ${newFb.id}: ${title}.`, 'Phản ánh');
    sendAdminNotice('Có phản ánh mới từ sinh viên', `Sinh viên ${sv.name} (${sv.id}) đã gửi phản ánh ${newFb.id}: ${title}.`, 'Phản ánh', 'aFeedback', newFb.id, sv.id);

    alert('Đã gửi phản ánh sự cố thành công!');
  };

  // --- Admin views operations ---
  const handleAdminAddZone = async (name: string, floors: number, fee: number, status: 'Đang sử dụng' | 'Ngừng sử dụng') => {
    if (zones.some(z => z.name.toLowerCase() === name.toLowerCase())) {
      alert('Tên khu ký túc xá này đã tồn tại.');
      return;
    }

    let nextIndex = 0;
    let nextId = '';
    do {
      nextId = 'KHU-' + String.fromCharCode(65 + nextIndex);
      nextIndex++;
    } while (zones.some(z => z.id === nextId));

    const newZone: Zone = { id: nextId, name, floors, fee, status };
    setZones([...zones, newZone]);
    alert(`Đã thêm khu ${name} thành công.`);
  };

  const handleAdminAddRoom = async (name: string, zoneId: string, floor: number, capacity: number, status: any) => {
    const z = zones.find(item => item.id === zoneId);
    if (!z) return;

    if (rooms.some(r => r.zoneId === zoneId && r.name.toLowerCase() === name.toLowerCase())) {
      alert('Tên phòng này đã tồn tại trong khu đã chọn.');
      return;
    }

    let rNum = 1;
    let nextId = '';
    do {
      nextId = 'P' + String(rNum).padStart(3, '0');
      rNum++;
    } while (rooms.some(r => r.id === nextId));

    const newRoom: Room = {
      id: nextId,
      name,
      zoneId,
      floor,
      capacity,
      occupied: 0,
      status,
      managerId: currentUser?.adminId || 'QL01'
    };

    setRooms([...rooms, newRoom]);
    alert(`Đã thêm phòng ${name} vào khu ${z.name} thành công.`);
  };

  const handleAdminSaveReadings = async (m: number, y: number, data: { roomId: string; eOld: number; eNew: number; wOld: number; wNew: number; note?: string }[]) => {
    // Delete duplicate readings for same month/year
    setReadings(prev => {
      const filtered = prev.filter(r => !(r.month === m && r.year === y));
      const newlyAdded = data.map(item => ({
        id: 'CS' + Date.now() + Math.floor(Math.random() * 1000),
        roomId: item.roomId,
        month: m,
        year: y,
        eOld: item.eOld,
        eNew: item.eNew,
        wOld: item.wOld,
        wNew: item.wNew,
        note: item.note || `Cập nhật bởi Ban quản lý vào ${today()}`
      }));
      return [...newlyAdded, ...filtered];
    });

    // Notify room occupants
    data.forEach(item => {
      const occupants = contracts.filter(c => c.roomId === item.roomId && c.status === 'Còn hiệu lực');
      occupants.forEach(c => {
        sendStudentNotice(
          c.studentId, 
          'Đã cập nhật chỉ số điện nước mới', 
          `Đã có chỉ số điện nước tháng ${m}/${y} cho phòng của bạn.\nĐiện tiêu thụ: ${item.eNew - item.eOld} kWh\nNước tiêu thụ: ${item.wNew - item.wOld} m³`, 
          'Điện nước'
        );
      });
    });
  };

  const handleAdminSendNotice = async (title: string, content: string, targetType: string, zoneVal?: string, roomVal?: string, attachmentName?: string, attachmentData?: string) => {
    let finalTarget = targetType;
    if (targetType === 'Theo khu' && zoneVal) finalTarget = `Theo khu ${zoneVal}`;
    if (targetType === 'Theo phòng' && roomVal) finalTarget = `Theo phòng ${roomVal}`;

    const newN: Notice = {
      id: 'TB' + Math.floor(Math.random() * 900 + 100),
      title,
      content,
      target: finalTarget,
      date: today(),
      status: 'Đã gửi',
      attachmentName,
      attachmentData
    };

    setNotices([newN, ...notices]);
    alert('Đã gửi thông báo cho sinh viên thành công!');
  };

  // --- Detail trigger handlers ---
  const openNoticeDetail = (n: Notice) => {
    setSelectedNotice(n);
    markSingleNoticeRead(n.id);
    setActiveModal('noticeDetail');
  };

  const openFeedbackDetail = (f: Feedback) => {
    setSelectedFeedback(f);
    if (!readFeedbackIds.includes(f.id)) {
      setReadFeedbackIds([...readFeedbackIds, f.id]);
    }
    setActiveModal('feedbackDetail');
  };

  const handleFeedbackResolve = () => {
    if (!selectedFeedback) return;
    setFeedbacks(prev => prev.map(f => f.id === selectedFeedback.id ? {
      ...f,
      status: 'Đang xử lý',
      updated: today(),
      managerId: currentUser?.adminId || 'QL01',
      result: feedbackResolveNote || 'Ban quản lý đã tiếp nhận và đang triển khai xử lý.'
    } : f));
    
    sendStudentNotice(
      selectedFeedback.studentId, 
      'Đang xử lý phản ánh', 
      `Yêu cầu sửa chữa/phản ánh ${selectedFeedback.id} của bạn đã được chuyển sang trạng thái xử lý.`, 
      'Phản ánh'
    );

    alert('Đã cập nhật trạng thái tiếp nhận thành công!');
    setFeedbackResolveNote('');
    setActiveModal(null);
  };

  const handleFeedbackClose = () => {
    if (!selectedFeedback) return;
    setFeedbacks(prev => prev.map(f => f.id === selectedFeedback.id ? {
      ...f,
      status: 'Đã xử lý',
      updated: today(),
      managerId: currentUser?.adminId || 'QL01',
      result: 'Đã khắc phục hoàn tất sự cố.'
    } : f));

    sendStudentNotice(
      selectedFeedback.studentId, 
      'Đã hoàn tất xử lý phản ánh', 
      `Yêu cầu sửa chữa/phản ánh ${selectedFeedback.id} của bạn đã được xử lý khắc phục hoàn chỉnh.`, 
      'Phản ánh'
    );

    alert('Đã xác nhận khắc phục thành công!');
    setActiveModal(null);
  };

  const handleAppApprove = () => {
    if (!selectedApplication) return;
    
    setApplications(prev => prev.map(a => a.id === selectedApplication.id ? {
      ...a,
      status: 'Đã duyệt',
      approvedDate: today(),
      managerId: currentUser?.adminId || 'QL01'
    } : a));

    sendStudentNotice(
      selectedApplication.studentId,
      'Hồ sơ nội trú đã được duyệt',
      `Chúc mừng! Hồ sơ đăng ký ${selectedApplication.id} của bạn đã được duyệt. Đang tiến hành phân bổ phòng ở.`,
      'Hồ sơ nội trú'
    );

    alert('Đã phê duyệt hồ sơ thành công! Đang chuyển sang thiết lập phân phòng.');
    setActiveModal(null);
    setActivePage('aAssign');
  };

  const handleAppReject = () => {
    if (!selectedApplication) return;

    setApplications(prev => prev.map(a => a.id === selectedApplication.id ? {
      ...a,
      status: 'Từ chối',
      rejectedDate: today(),
      reason: appRejectReason || 'Không đủ điều kiện nội trú',
      managerId: currentUser?.adminId || 'QL01'
    } : a));

    sendStudentNotice(
      selectedApplication.studentId,
      'Từ chối hồ sơ nội trú',
      `Rất tiếc, hồ sơ ${selectedApplication.id} không được thông qua. Lý do: ${appRejectReason || 'Không đủ điều kiện'}`,
      'Hồ sơ nội trú'
    );

    alert('Đã từ chối hồ sơ.');
    setAppRejectReason('');
    setActiveModal(null);
  };

  const handleAppSupplement = () => {
    if (!selectedApplication) return;

    setApplications(prev => prev.map(a => a.id === selectedApplication.id ? {
      ...a,
      status: 'Cần bổ sung',
      reason: appSupplementReason || 'Thiếu hồ sơ minh chứng',
      managerId: currentUser?.adminId || 'QL01'
    } : a));

    sendStudentNotice(
      selectedApplication.studentId,
      'Yêu cầu bổ sung hồ sơ',
      `Ban quản lý yêu cầu bạn bổ sung thông tin hồ sơ: ${appSupplementReason || 'Cần bổ sung thông tin'}. Vui lòng cập nhật.`,
      'Hồ sơ nội trú'
    );

    alert('Đã gửi yêu cầu bổ sung.');
    setAppSupplementReason('');
    setActiveModal(null);
  };

  const handleAssignAllocation = () => {
    if (!selectedApplication || !assignRoomId) return;

    const targetRoom = rooms.find(r => r.id === assignRoomId);
    if (!targetRoom || targetRoom.occupied >= targetRoom.capacity) {
      alert('Phòng đã đầy hoặc không tồn tại.');
      return;
    }

    // Step 1: Link room to Application
    setApplications(prev => prev.map(a => a.id === selectedApplication.id ? {
      ...a,
      roomId: targetRoom.id,
      status: 'Đã phân phòng'
    } : a));

    // Step 2: Increment occupied space inside room
    setRooms(prev => prev.map(r => r.id === targetRoom.id ? {
      ...r,
      occupied: r.occupied + 1,
      status: r.occupied + 1 >= r.capacity ? 'Đã đầy' : 'Còn chỗ'
    } : r));

    // Step 3: Auto generate corresponding stay Contract
    const sv = students.find(s => s.id === selectedApplication.studentId) || { id: selectedApplication.studentId, name: selectedApplication.name };
    const z = zones.find(item => item.id === targetRoom.zoneId);

    const newContract: Contract = {
      id: 'HD' + String(contracts.length + 1).padStart(3, '0'),
      studentId: selectedApplication.studentId,
      studentName: selectedApplication.name || sv.name,
      className: selectedApplication.className || sv.className || '',
      faculty: sv.faculty || '',
      email: selectedApplication.email || sv.email || '',
      phone: selectedApplication.phone || sv.phone || '',
      roomId: targetRoom.id,
      created: today(),
      start: '01/08/2026',
      end: '01/08/2027',
      fee: z?.fee || 1200000,
      feeWords: '',
      deposit: 0,
      depositWords: '',
      managementUnit: 'Ban quản lý Ký túc xá Trường Đại học Kinh tế - Đại học Đà Nẵng',
      representative: 'Đại diện Ban quản lý KTX',
      representativePosition: 'Cán bộ quản lý',
      status: 'Còn hiệu lực',
      extensionHistory: [],
      gender: selectedApplication.gender || sv.gender || '',
      birthDate: selectedApplication.birthDate || sv.birthDate || '',
      ethnicity: selectedApplication.ethnicity || sv.ethnicity || '',
      religion: selectedApplication.religion || sv.religion || '',
      hometown: selectedApplication.hometown || sv.hometown || '',
      permanentAddress: selectedApplication.permanentAddress || sv.permanentAddress || '',
      cccd: selectedApplication.cccd || sv.cccd || '',
      cccdDate: selectedApplication.cccdDate || sv.cccdDate || '',
      cccdPlace: selectedApplication.cccdPlace || sv.cccdPlace || ''
    };

    setContracts([...contracts, newContract]);

    sendStudentNotice(
      selectedApplication.studentId,
      'Đã phân phòng ở nội trú',
      `Bạn đã được phân vào phòng ${targetRoom.name} thuộc khu ${z?.name || ''}. Hợp đồng ${newContract.id} đã được kích hoạt.`,
      'Phân phòng'
    );

    alert(`Đã xếp thành công phòng ${targetRoom.name} cho sinh viên. Hợp đồng ${newContract.id} đã được sinh ra.`);
    setAssignRoomId('');
    setActiveModal(null);
  };

  // --- Contract operations ---
  const handleApproveContractRequest = async (requestId: string) => {
    const req = contractRequests.find(r => r.id === requestId);
    if (!req) return;

    if (req.type === 'Thanh lý hợp đồng / Trả phòng') {
      setContracts(prev => prev.map(c => c.id === req.contractId ? { ...c, status: 'Chờ thanh lý' } : c));
    }

    setContractRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'Đã duyệt', processedDate: today() } : r));

    sendStudentNotice(
      req.studentId,
      'Yêu cầu hợp đồng đã được duyệt',
      `Đề xuất ${req.type.toLowerCase()} cho hợp đồng ${req.contractId} đã được Ban quản lý phê chuẩn duyệt thông qua.`,
      'Hợp đồng'
    );

    alert('Đã duyệt yêu cầu của sinh viên.');
  };

  const handleRejectContractRequest = (requestId: string) => {
    const req = contractRequests.find(r => r.id === requestId);
    if (!req) return;

    setContractRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'Từ chối', processedDate: today(), result: 'Lý do từ chối: Ban quản lý yêu cầu hoàn tất nghĩa vụ phí hoặc cam kết.' } : r));

    sendStudentNotice(
      req.studentId,
      'Từ chối đề xuất hợp đồng',
      `Rất tiếc, đề xuất ${req.type.toLowerCase()} cho hợp đồng ${req.contractId} đã bị bác bỏ từ chối.`,
      'Hợp đồng'
    );

    alert('Đã từ chối yêu cầu.');
  };

  // --- SApp Edit / Save operations ---
  const handleAppSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApplication) return;

    let fileName = selectedApplication.fileName || '';
    let fileType = selectedApplication.fileType || '';
    let fileData = selectedApplication.fileData || '';

    if (editAppFile) {
      fileName = editAppFile.name;
      fileType = editAppFile.type;
      fileData = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(editAppFile!);
      });
    }

    setApplications(prev => prev.map(a => a.id === selectedApplication.id ? {
      ...a,
      name: editAppName,
      className: editAppClass,
      phone: editAppPhone,
      email: editAppEmail,
      priority: editAppPriority === 'Có giấy ưu tiên' ? 'Bổ sung tệp ưu tiên' : 'Không',
      zoneId: editAppZoneId,
      note: editAppNote,
      fileName,
      fileType,
      fileData,
      status: 'Chờ duyệt',
      reason: '',
      updatedDate: today(),
      birthDate: editAppBirthDate,
      ethnicity: editAppEthnicity,
      religion: editAppReligion,
      hometown: editAppHometown,
      permanentAddress: editAppPermanentAddress,
      cccd: editAppCccd,
      cccdDate: editAppCccdDate,
      cccdPlace: editAppCccdPlace,
      faculty: editAppFaculty,
      gender: editAppGender
    } : a));

    // Update active student states as well
    setStudents(prev => prev.map(s => s.id === selectedApplication.studentId ? {
      ...s,
      name: editAppName,
      className: editAppClass,
      phone: editAppPhone,
      email: editAppEmail,
      faculty: editAppFaculty || s.faculty,
      gender: editAppGender || s.gender
    } : s));

    sendStudentNotice(
      selectedApplication.studentId,
      'Hồ sơ đã được gửi lại',
      `Hồ sơ đăng ký của bạn đã được cập nhật thành công và đang chờ xét duyệt lại.`,
      'Hồ sơ nội trú'
    );

    sendAdminNotice(
      'Sinh viên đã sửa đổi bổ sung hồ sơ',
      `Sinh viên ${editAppName} (${selectedApplication.studentId}) đã cập nhật và gửi lại hồ sơ ${selectedApplication.id}.`,
      'Hồ sơ đăng ký',
      'aApplications',
      selectedApplication.id,
      selectedApplication.studentId
    );

    alert('Đã cập nhật và gửi lại hồ sơ thành công!');
    setEditAppFile(null);
    setActiveModal(null);
  };

  const handleContractSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContract) return;

    setContracts(prev => prev.map(c => c.id === selectedContract.id ? {
      ...c,
      studentName: ceStudentName,
      birthDate: ceBirthDate,
      ethnicity: ceEthnicity,
      religion: ceReligion,
      hometown: ceHometown,
      permanentAddress: cePermanentAddress,
      email: ceEmail,
      phone: cePhone,
      className: ceClassName,
      faculty: ceFaculty,
      cccd: ceCccd,
      cccdDate: ceCccdDate,
      cccdPlace: ceCccdPlace,
      emergencyName: ceEmergencyName,
      emergencyPhone: ceEmergencyPhone,
      emergencyAddress: ceEmergencyAddress,
      fee: ceFee,
      feeWords: ceFeeWords,
      deposit: ceDeposit,
      depositWords: ceDepositWords,
      start: ceStart,
      end: ceEnd,
      representative: ceRepresentative,
      representativePosition: ceRepresentativePosition,
      gender: ceGender
    } : c));

    alert('Đã lưu thông số cập nhật hợp đồng.');
    setActiveModal(null);
  };

  // Direct extend contract
  const handleDirectExtend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContract) return;
    setContracts(prev => prev.map(c => c.id === selectedContract.id ? {
      ...c,
      end: ceEnd,
      status: 'Còn hiệu lực'
    } : c));
    alert('Đã gia hạn hợp đồng thành công!');
    setActiveModal(null);
  };

  // Direct liquidate contract
  const handleDirectLiquidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContract) return;
    setContracts(prev => prev.map(c => c.id === selectedContract.id ? {
      ...c,
      status: 'Đã thanh lý',
      liquidationReason: appSupplementReason || 'Thanh lý định kỳ'
    } : c));

    // Release room slot
    setRooms(prev => prev.map(r => r.id === selectedContract.roomId ? {
      ...r,
      occupied: Math.max(0, r.occupied - 1),
      status: 'Còn chỗ'
    } : r));

    alert('Đã thực hiện thanh lý hợp đồng và trả phòng thành công.');
    setAppSupplementReason('');
    setActiveModal(null);
  };

  // --- Edit Zone modal handler ---
  const handleEditZoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedZone) return;

    if (zones.some(z => z.id !== selectedZone.id && z.name.toLowerCase() === ezName.trim().toLowerCase())) {
      alert('Tên khu đã tồn tại.');
      return;
    }

    setZones(prev => prev.map(z => z.id === selectedZone.id ? {
      ...z,
      name: ezName.trim(),
      floors: ezFloors,
      fee: ezFee,
      status: ezStatus
    } : z));

    alert('Đã cập nhật thông tin khu.');
    setActiveModal(null);
  };

  // --- Edit Room modal handler ---
  const handleEditRoomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom) return;

    if (rooms.some(r => r.id !== selectedRoom.id && r.zoneId === erZoneId && r.name.toLowerCase() === erName.trim().toLowerCase())) {
      alert('Tên phòng này đã tồn tại trong khu đã chọn.');
      return;
    }

    setRooms(prev => prev.map(r => r.id === selectedRoom.id ? {
      ...r,
      name: erName.trim(),
      zoneId: erZoneId,
      floor: erFloor,
      capacity: erCapacity,
      status: r.occupied >= erCapacity ? 'Đã đầy' : erStatus
    } : r));

    alert('Đã cập nhật thông tin phòng thành công.');
    setActiveModal(null);
  };

  // --- Room status fast slider ---
  const handleFastToggleRoomStatus = (roomId: string) => {
    setRooms(prev => prev.map(r => {
      if (r.id !== roomId) return r;
      let nextStatus = r.status;
      if (r.status === 'Còn chỗ') {
        nextStatus = 'Tạm khóa';
      } else if (r.status === 'Tạm khóa') {
        nextStatus = r.occupied >= r.capacity ? 'Đã đầy' : 'Còn chỗ';
      } else if (r.status === 'Đã đầy') {
        nextStatus = 'Còn chỗ';
      }
      return { ...r, status: nextStatus };
    }));
  };

  const handlePrintContract = (id: string) => {
    const con = contracts.find(c => c.id === id);
    if (!con) return;

    // Create a beautifully styled print window for the A4 contract document
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert("Không thể mở cửa sổ in. Vui lòng kiểm tra cài đặt chặn Popup của trình duyệt của bạn.");
      return;
    }

    const formattedFee = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(con.fee);
    const formattedDeposit = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(con.deposit || 0);

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Hop_dong_luu_tru_${con.id}</title>
          <style>
            @media print {
              @page {
                size: A4;
                margin: 20mm 15mm 20mm 20mm;
              }
              body {
                background: #fff;
                padding: 0;
              }
            }
            body {
              font-family: "Times New Roman", Times, serif;
              color: #000;
              line-height: 1.45;
              font-size: 13.5px;
              padding: 20px;
              max-width: 750px;
              margin: 0 auto;
              background-color: #fff;
            }
            .header-section {
              text-align: center;
              margin-bottom: 25px;
            }
            .header-section strong {
              display: block;
              text-transform: uppercase;
              font-size: 13px;
              letter-spacing: 0.5px;
            }
            .header-section span {
              display: block;
              font-size: 13.5px;
              font-weight: bold;
              text-decoration: underline;
              margin-top: 3px;
              text-underline-offset: 4px;
            }
            .title-section {
              text-align: center;
              margin: 25px 0 20px 0;
            }
            .title-section h1 {
              font-size: 17px;
              font-weight: bold;
              text-transform: uppercase;
              margin: 0;
              letter-spacing: 0.5px;
            }
            .title-section p {
              font-size: 12.5px;
              font-style: italic;
              margin: 4px 0 0 0;
            }
            p, ul {
              margin: 0 0 8px 0;
            }
            .section-header {
              font-weight: bold;
              text-transform: uppercase;
              margin-top: 15px;
              margin-bottom: 6px;
              font-size: 13.5px;
            }
            .grid-fields {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 4px 15px;
              margin-bottom: 10px;
              padding-left: 15px;
            }
            .span-full {
              grid-column: span 2;
            }
            .pl-list {
              padding-left: 15px;
            }
            ul {
              list-style-type: disc;
              padding-left: 30px;
              margin-bottom: 10px;
            }
            li {
              margin-bottom: 3px;
            }
            .signatures-block {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              text-align: center;
              margin-top: 35px;
              padding-top: 15px;
              page-break-inside: avoid;
            }
            .signatures-block strong {
              display: block;
              text-transform: uppercase;
              font-size: 13px;
            }
            .signatures-block span {
              display: block;
              font-size: 11px;
              font-style: italic;
              color: #444;
              margin-top: 2px;
            }
            .sig-space {
              height: 75px;
            }
          </style>
        </head>
        <body>
          <div class="header-section">
            <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong>
            <span>Độc lập - Tự do - Hạnh phúc</span>
          </div>

          <div class="title-section">
            <h1>HỢP ĐỒNG THUÊ CHỖ Ở NỘI TRÚ</h1>
            <p>(Số: ${con.id || '--'} / KTX-DMP)</p>
          </div>

          <p>Hôm nay, ngày <b>${con.created || con.start || '--'}</b>, tại Ban Quản lý Ký túc xá DormManager Pro, chúng tôi gồm có:</p>

          <div class="section-header">BÊN A (Bên cho thuê): Ban quản lý Ký túc xá DormManager Pro</div>
          <div class="grid-fields">
            <p><b>Đại diện:</b> ${con.representative || 'Cán bộ quản lý'}</p>
            <p><b>Chức vụ:</b> ${con.representativePosition || 'Cán bộ Ban Quản lý'}</p>
            <p class="span-full"><b>Địa chỉ:</b> Khu đô thị Đại học, Phường Hòa Hải, Quận Ngũ Hành Sơn, TP. Đà Nẵng</p>
          </div>

          <div class="section-header">BÊN B (Bên thuê):</div>
          <div class="grid-fields">
            <p><b>Họ và tên:</b> ${con.studentName || '--'}</p>
            <p><b>Mã sinh viên:</b> ${con.studentId || '--'}</p>
            <p><b>Ngày sinh:</b> ${con.birthDate || '--'}</p>
            <p><b>Dân tộc:</b> ${con.ethnicity || '--'}</p>
            <p><b>Tôn giáo:</b> ${con.religion || '--'}</p>
            <p><b>Quê quán:</b> ${con.hometown || '--'}</p>
            <p class="span-full"><b>Hộ khẩu thường trú:</b> ${con.permanentAddress || '--'}</p>
            <p><b>Email:</b> ${con.email || '--'}</p>
            <p><b>Điện thoại:</b> ${con.phone || '--'}</p>
            <p><b>Lớp:</b> ${con.className || '--'}</p>
            <p><b>Khoa:</b> ${con.faculty || '--'}</p>
            <p><b>Số CCCD:</b> ${con.cccd || '--'}</p>
            <p><b>Ngày cấp:</b> ${con.cccdDate || '--'}</p>
            <p class="span-full"><b>Nơi cấp:</b> ${con.cccdPlace || '--'}</p>
          </div>

          <div class="section-header">ĐIỀU 1: NỘI DUNG CHÍNH HỢP ĐỒNG</div>
          <p class="pl-list">Bên A đồng ý cho Bên B thuê một chỗ ở nội trú tại:</p>
          <ul>
            <li><b>Số phòng:</b> <span style="color: #c2410c; font-weight: bold;">${con.roomId || '--'}</span></li>
            <li><b>Khu lưu trú:</b> Khu lưu trú KTX</li>
            <li><b>Phí nội trú:</b> <b>${formattedFee}</b> ${con.feeWords ? `(Bằng chữ: ${con.feeWords})` : ''}</li>
            <li><b>Tiền thế chấp:</b> <b>${formattedDeposit}</b> ${con.depositWords ? `(Bằng chữ: ${con.depositWords})` : ''}</li>
            <li><b>Thời gian hợp đồng:</b> Từ ngày <b>${con.start}</b> đến ngày <b>${con.end}</b>.</li>
          </ul>

          <div class="section-header">ĐIỀU 2: CAM KẾT VÀ NGHĨA VỤ CỦA HAI BÊN</div>
          <p class="pl-list"><b>1. Bên A có trách nhiệm:</b></p>
          <ul>
            <li>Đảm bảo các điều kiện sinh hoạt cơ bản (điện, nước, an ninh) cho phòng lưu trú.</li>
            <li>Bàn giao phòng ở và các trang thiết bị nội trú đúng cam kết.</li>
          </ul>
          <p class="pl-list"><b>2. Bên B có trách nhiệm:</b></p>
          <ul>
            <li>Chấp hành nghiêm chỉnh nội quy Ký túc xá và quy định pháp luật.</li>
            <li>Thanh toán đầy đủ nội trú phí, tiền điện, tiền nước đúng kỳ hạn thông báo.</li>
            <li>Không tự ý đun nấu trong phòng, không tàng trữ chất cấm, chất cháy nổ.</li>
            <li>Không tự ý cho người lạ ngủ qua đêm trong phòng hoặc chuyển nhượng chỗ ở.</li>
          </ul>

          <div class="section-header">ĐIỀU 3: CHẤM DỨT HỢP ĐỒNG</div>
          <p class="pl-list">Hợp đồng chấm dứt khi hết thời hạn lưu trú, khi sinh viên tốt nghiệp/nghỉ học hoặc khi sinh viên vi phạm nội quy nghiêm trọng bị trục xuất khỏi KTX.</p>

          <div class="signatures-block">
            <div>
              <strong>ĐẠI DIỆN BÊN A</strong>
              <span>(Ký và ghi rõ họ tên)</span>
              <div class="sig-space"></div>
              <b>${con.representative || 'Đại diện Ban quản lý'}</b>
            </div>
            <div>
              <strong>NGƯỜI THUÊ (BÊN B)</strong>
              <span>(Ký và ghi rõ họ tên)</span>
              <div class="sig-space"></div>
              <b>${con.studentName || '--'}</b>
            </div>
          </div>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 300);
            };
          <\/script>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  // Search logic handler
  const filteredSearchItems = (rows: any[]) => {
    if (!searchTerm.trim()) return rows;
    const term = searchTerm.toLowerCase();
    return rows.filter(row => {
      const sName = row.name || row.studentName || '';
      const sId = row.studentId || row.id || '';
      const rId = row.roomId || '';
      return sName.toLowerCase().includes(term) || sId.toLowerCase().includes(term) || rId.toLowerCase().includes(term);
    });
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#0f2b46]">
      {/* AUTH SCREEN CONTAINER */}
      {!currentUser ? (
        <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-gradient-to-br from-[#003b73] via-[#00539d] to-[#009b5a]">
          {/* Logo brand slider side */}
          <div className="relative p-10 flex flex-col justify-center items-center text-center text-white select-none">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80')] bg-center bg-cover opacity-15" />
            <div className="relative z-10 flex flex-col items-center">
              <DLogo className="w-[84px] h-[96px] mb-6" />
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-wider mb-3">KTX DUE</h1>
              <p className="text-lg text-blue-100 max-w-[380px] leading-relaxed">
                Hệ thống hỗ trợ quản lý ký túc xá<br />Trường Đại học Kinh tế - Đại học Đà Nẵng
              </p>
            </div>
          </div>

          {/* Form input details card side */}
          <div className="flex items-center justify-center p-6 sm:p-12">
            <div className="bg-white rounded-3xl p-8 sm:p-10 w-full max-w-[500px] shadow-2xl space-y-6">
              <h2 className="text-2xl font-black text-center text-[#003b73] tracking-wide uppercase">
                {authMode === 'register' ? 'Đăng ký tài khoản' : 'Đăng nhập'}
              </h2>

              <div className="grid grid-cols-2 p-1 bg-[#edf3fb] rounded-2xl max-w-[320px] mx-auto select-none">
                <button 
                  onClick={() => { setAuthTab('student'); setAuthMode('login'); setAuthNotice(''); setAuthError(''); }}
                  className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    authTab === 'student' ? 'bg-white text-[#0b63ce] shadow-sm' : 'text-[#66768a] hover:text-gray-700'
                  }`}
                >
                  Sinh viên
                </button>
                <button 
                  onClick={() => { setAuthTab('admin'); setAuthMode('login'); setAuthNotice(''); setAuthError(''); }}
                  className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    authTab === 'admin' ? 'bg-white text-[#0b63ce] shadow-sm' : 'text-[#66768a] hover:text-gray-700'
                  }`}
                >
                  Ban quản lý
                </button>
              </div>

              {authNotice && (
                <div className="p-3 border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl leading-relaxed">
                  {authNotice}
                </div>
              )}

              {authError && (
                <div className="p-3 border border-rose-200 bg-rose-50 text-rose-800 text-xs font-bold rounded-xl leading-relaxed">
                  {authError}
                </div>
              )}

              <form className="space-y-4" onSubmit={authMode === 'register' ? handleRegister : handleLogin}>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#40566e] block">
                    {authTab === 'student' ? 'Mã sinh viên' : 'Tên đăng nhập'}
                  </label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-200 rounded-xl bg-gray-50/50 p-3.5 outline-none focus:border-[#0b63ce] focus:bg-white text-sm"
                    placeholder={authTab === 'student' ? "Nhập mã sinh viên" : "Nhập tên đăng nhập"}
                    value={usernameInput}
                    onChange={e => setUsernameInput(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#40566e] block">Mật khẩu</label>
                  <input 
                    type="password" 
                    className="w-full border border-gray-200 rounded-xl bg-gray-50/50 p-3.5 outline-none focus:border-[#0b63ce] focus:bg-white text-sm"
                    placeholder="Nhập mật khẩu"
                    value={passwordInput}
                    onChange={e => setPasswordInput(e.target.value)}
                    required
                  />
                </div>

                {authMode === 'register' && (
                  <div className="space-y-1 animate-in fade-in duration-200">
                    <label className="text-xs font-bold text-[#40566e] block">Xác nhận mật khẩu</label>
                    <input 
                      type="password" 
                      className="w-full border border-gray-200 rounded-xl bg-gray-50/50 p-3.5 outline-none focus:border-[#0b63ce] focus:bg-white text-sm"
                      placeholder="Xác nhận mật khẩu"
                      value={confirmPassInput}
                      onChange={e => setConfirmPassInput(e.target.value)}
                      required
                    />
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#0b63ce] to-[#009b5a] text-white font-black text-sm rounded-xl cursor-pointer hover:opacity-95 transition-opacity"
                >
                  {authMode === 'register' ? 'Đăng ký tài khoản' : 'Đăng nhập'}
                </button>
              </form>

              {authTab === 'student' ? (
                <p className="text-xs text-center text-[#66768a] font-medium leading-relaxed">
                  {authMode === 'register' ? 'Đã có tài khoản? ' : 'Chưa có tài khoản? '}
                  <button 
                    onClick={() => { setAuthMode(authMode === 'register' ? 'login' : 'register'); setAuthError(''); setAuthNotice(''); }}
                    className="text-[#0b63ce] font-extrabold hover:underline bg-transparent border-0 cursor-pointer p-0"
                  >
                    {authMode === 'register' ? 'Quay lại đăng nhập' : 'Đăng ký ngay'}
                  </button>
                </p>
              ) : (
                <p className="text-xs text-center text-[#66768a] font-medium max-w-[340px] mx-auto leading-relaxed">
                  Ban quản lý không đăng ký trực tuyến. Vui lòng liên hệ quản trị viên cấp cao để nhận thông tin tài khoản.
                </p>
              )}
            </div>
          </div>
        </section>
      ) : (
        /* MAIN APPLICATION CONTAINER */
        <div className="flex min-h-screen bg-[#f1f5f9]">
          {/* SIDEBAR PANEL */}
          <aside className="w-64 bg-[#003b73] text-white p-5 fixed left-0 top-0 bottom-0 overflow-y-auto flex flex-col justify-between select-none z-30 shadow-[4px_0_24px_rgba(0,0,0,0.15)]">
            <div className="space-y-6">
              <div className="flex flex-col items-center border-b border-white/10 pb-5">
                <DLogo className="w-16 h-16 mb-2 bg-white p-1 rounded-2xl" />
                <h2 className="text-xl font-black tracking-tight text-white mt-1">KTX DUE</h2>
                <p className="text-xs text-blue-100/85 font-semibold uppercase tracking-wider mt-1">
                  {currentUser.role === 'student' ? 'Cổng sinh viên' : 'Cổng quản trị'}
                </p>
              </div>

              {/* Sidebar Navigation buttons */}
              <nav className="space-y-1">
                {(currentUser.role === 'student' ? (() => {
                  const svId = currentUser.studentId || '';
                  const hasAppOrCon = applications.some(a => a.studentId === svId) || contracts.some(c => c.studentId === svId && c.status === 'Còn hiệu lực');
                  return [
                    ['sHome', 'Trang chủ'],
                    ['sApplication', hasAppOrCon ? 'Hồ sơ của tôi' : 'Đăng ký nội trú'],
                    ['sRules', 'Nội quy KTX'],
                    ['sStay', 'Thông tin lưu trú'],
                    ['sUtilities', 'Điện nước'],
                    ['sFeedback', 'Phản ánh'],
                    ['sNotices', 'Thông báo']
                  ];
                })() : [
                  ['aHome', 'Tổng quan'],
                  ['aApplications', 'Hồ sơ đăng ký'],
                  ['aZones', 'Quản lý khu'],
                  ['aRooms', 'Quản lý phòng'],
                  ['aAssign', 'Phân phòng'],
                  ['aContracts', 'Hợp đồng'],
                  ['aUtilities', 'Điện nước'],
                  ['aFeedback', 'Phản ánh'],
                  ['aRules', 'Nội quy'],
                  ['aNotices', 'Thông báo']
                ]).map(([tab, label]) => {
                  const isActive = activePage === tab;
                  return (
                    <button 
                      key={tab}
                      onClick={() => { setActivePage(tab); setSearchTerm(''); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-[15px] font-bold cursor-pointer transition-colors border-0 ${
                        isActive 
                          ? 'bg-[#1d70e2] text-white' 
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Account drop menu area in bottom */}
            <div className="relative pt-4 border-t border-white/10">
              <div 
                onClick={(e) => { e.stopPropagation(); setShowAccountMenu(!showAccountDropdown); }}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white hover:bg-slate-50 transition-colors cursor-pointer border border-transparent text-[#003b73] shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#003b73] text-white font-black text-xs flex items-center justify-center">
                  {currentUser.role === 'student' ? 'SV' : 'QL'}
                </div>
                <div className="min-w-0 flex-1">
                  <b className="block text-sm font-black text-[#003b73] truncate leading-none">
                    {currentUser.role === 'student' ? (getActiveStudent()?.name || currentUser.studentId) : getActiveAdmin()?.name}
                  </b>
                  <span className="block text-[10px] text-[#003b73]/70 font-black uppercase tracking-wider mt-1.5">
                    {currentUser.role === 'student' ? 'Sinh viên' : 'Ban quản lý'}
                  </span>
                </div>
              </div>

              {showAccountDropdown && (
                <div className="absolute left-0 right-0 bottom-full mb-2 bg-[#002f5c] text-white rounded-xl shadow-xl p-1.5 border border-white/10 animate-in fade-in slide-in-from-bottom-2 duration-150 z-30">
                  <button 
                    onClick={() => { setShowAccountMenu(false); setActiveModal('accountInfo'); }}
                    className="w-full text-left p-2 rounded-lg text-xs font-bold text-white hover:bg-white/10 cursor-pointer flex items-center gap-2 border-0 bg-transparent"
                  >
                    <User className="w-3.5 h-3.5" /> Tài khoản
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left p-2 rounded-lg text-xs font-bold text-rose-300 hover:bg-rose-950/30 cursor-pointer flex items-center gap-2 border-t border-white/10 bg-transparent"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </aside>

          {/* MAIN PAGE INTERFACE AND CONTENT LAYOUT */}
          <main className="flex-1 ml-64 min-h-screen flex flex-col bg-[#f1f5f9]">
            {/* TOP HEADER BAR */}
            <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200/85 px-6 py-4 flex items-center justify-between gap-4 z-20 select-none shadow-sm">
              <div>
                <h1 className="text-base md:text-lg font-bold text-[#0F172A] tracking-tight">
                  {(() => {
                    const svId = currentUser.studentId || '';
                    const hasAppOrCon = applications.some(a => a.studentId === svId) || contracts.some(c => c.studentId === svId && c.status === 'Còn hiệu lực');
                    const studentMap: { [key: string]: string } = {
                      sHome: 'Trang chủ', 
                      sRegister: 'Đăng ký nội trú', 
                      sApplication: hasAppOrCon ? 'Hồ sơ của tôi' : 'Đăng ký nội trú',
                      sRules: 'Nội quy KTX', 
                      sStay: 'Thông tin lưu trú',
                      sContract: 'Hợp đồng', 
                      sUtilities: 'Điện nước', 
                      sFeedback: 'Phản ánh', 
                      sNotices: 'Thông báo'
                    };
                    const adminMap: { [key: string]: string } = {
                      aHome: 'Tổng quan', aApplications: 'Hồ sơ đăng ký', aZones: 'Quản lý khu',
                      aRooms: 'Quản lý phòng', aAssign: 'Phân phòng', aContracts: 'Hợp đồng',
                      aUtilities: 'Điện nước', aFeedback: 'Phản ánh', aRules: 'Nội quy', aNotices: 'Thông báo'
                    };
                    return currentUser.role === 'student' ? studentMap[activePage] : adminMap[activePage];
                  })() || 'KTX DUE'}
                </h1>
              </div>

              {/* Right indicators and dynamic search box */}
              <div className="flex items-center gap-4">
                {['aApplications', 'aAssign', 'aContracts'].includes(activePage) && (
                  <div className="w-[280px] md:w-[320px] bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] flex items-center gap-2 px-3 py-2">
                    <Search className="w-4 h-4 text-slate-400" />
                    <input 
                      type="search"
                      placeholder="Tìm mã SV, phòng, tên..."
                      className="border-0 bg-transparent text-xs font-medium w-full outline-none text-[#0F172A]"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                    />
                  </div>
                )}

                <button 
                  onClick={() => { setActivePage(currentUser.role === 'student' ? 'sNotices' : 'aNotices'); markAllNoticesAsRead(); }}
                  className={`relative px-4 py-2 border rounded-[8px] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors bg-transparent ${
                    getUnreadNoticeCount() > 0 
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] hover:bg-[#DBEAFE]' 
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {getUnreadNoticeCount() > 0 && <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] block" />}
                  <span>{getUnreadNoticeCount() > 0 ? 'Thông báo mới' : 'Thông báo'}</span>
                  {getUnreadNoticeCount() > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-[#EF4444] text-white text-[9px] font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                      {getUnreadNoticeCount()}
                    </span>
                  )}
                </button>
              </div>
            </header>

            {/* DYNAMIC SCENE CONTENT */}
            <section className="pt-3.5 px-6 pb-6 flex-1 overflow-y-auto max-w-7xl mx-auto w-full">
              {(() => {
                if (currentUser.role === 'student') {
                  const sv = getActiveStudent()!;
                  const app = applications.find(a => a.studentId === sv.id);
                  const con = contracts.find(c => c.studentId === sv.id && c.status === 'Còn hiệu lực');
                  const rm = con ? rooms.find(r => r.id === con.roomId) : undefined;
                  const z = rm ? zones.find(item => item.id === rm.zoneId) : undefined;

                  switch (activePage) {
                    case 'sHome':
                      return (
                        <SHome 
                          student={sv}
                          application={app}
                          contract={con}
                          room={rm}
                          zone={z}
                          feedbacksCount={feedbacks.filter(f => f.studentId === sv.id).length}
                          notices={getVisibleNotices()}
                          onGoTab={(t) => setActivePage(t)}
                          onViewNotice={openNoticeDetail}
                        />
                      );
                    case 'sRegister':
                      return (
                        <SRegister 
                          student={sv}
                          hasExistingApp={Boolean(app || con)}
                          zones={zones.filter(zItem => zItem.status === 'Đang sử dụng')}
                          onSubmitApp={handleStudentSubmitApp}
                          onGoTab={(t) => setActivePage(t)}
                        />
                      );
                    case 'sApplication':
                      return (
                        <SApplication 
                          student={sv}
                          application={app}
                          zone={app?.zoneId ? zones.find(item => item.id === app.zoneId) : undefined}
                          onOpenEdit={(appItem) => {
                            setSelectedApplication(appItem);
                            setEditAppName(appItem.name || sv.name);
                            setEditAppClass(appItem.className || sv.className);
                            setEditAppPhone(appItem.phone || sv.phone);
                            setEditAppEmail(appItem.email || sv.email);
                            setEditAppPriority(appItem.priority !== 'Không' ? 'Có giấy ưu tiên' : 'Không');
                            setEditAppZoneId(appItem.zoneId || zones[0]?.id || '');
                            setEditAppNote(appItem.note);
                            setEditAppBirthDate(appItem.birthDate || '');
                            setEditAppEthnicity(appItem.ethnicity || 'Kinh');
                            setEditAppReligion(appItem.religion || 'Không');
                            setEditAppHometown(appItem.hometown || '');
                            setEditAppPermanentAddress(appItem.permanentAddress || '');
                            setEditAppCccd(appItem.cccd || '');
                            setEditAppCccdDate(appItem.cccdDate || '');
                            setEditAppCccdPlace(appItem.cccdPlace || '');
                            setEditAppFaculty(appItem.faculty || sv.faculty || '');
                            setEditAppGender(appItem.gender || sv.gender || 'Nam');
                            setActiveModal('appEdit');
                          }}
                          zones={zones.filter(zItem => zItem.status === 'Đang sử dụng')}
                          onSubmitApp={handleStudentSubmitApp}
                          onGoTab={(t) => setActivePage(t)}
                          isLiquidated={contracts.some(c => c.studentId === sv.id && c.status === 'Đã thanh lý') && !contracts.some(c => c.studentId === sv.id && c.status === 'Còn hiệu lực')}
                          onReRegister={() => {
                            setApplications(prev => prev.filter(a => a.studentId !== sv.id));
                          }}
                        />
                      );
                    case 'sRules':
                      return <SRules rules={rules} />;
                    case 'sStay':
                      return (
                        <SStay 
                          student={sv} 
                          contract={con} 
                          room={rm} 
                          zone={z} 
                          contracts={contracts}
                          students={students}
                          onGoTab={(t) => setActivePage(t)}
                        />
                      );
                    case 'sContract':
                      return (
                        <SContract 
                          student={sv}
                          contract={con}
                          room={rm}
                          zone={z}
                          onSubmitRequest={handleStudentContractRequest}
                        />
                      );
                    case 'sUtilities':
                      return (
                        <SUtilities 
                          contract={con}
                          room={rm}
                          readings={readings}
                          priceConfig={priceConfig}
                        />
                      );
                    case 'sFeedback':
                      return (
                        <SFeedback 
                          student={sv}
                          contract={con}
                          feedbacks={feedbacks.filter(f => f.studentId === sv.id)}
                          onSubmitFeedback={handleStudentSubmitFeedback}
                          onViewFeedback={openFeedbackDetail}
                        />
                      );
                    case 'sNotices':
                      return (
                        <SNotices 
                          notices={getVisibleNotices()}
                          readNoticeIds={readNoticeIds[getReaderKey()] || []}
                          onViewNotice={openNoticeDetail}
                        />
                      );
                    default:
                      return <div className="text-gray-400">Đang tải trang...</div>;
                  }
                } else {
                  // ADMIN VIEW SWITCHER
                  switch (activePage) {
                    case 'aHome':
                      return (
                        <AHome 
                          applications={applications}
                          rooms={rooms}
                          zones={zones}
                          feedbacks={feedbacks}
                          contracts={contracts}
                          contractRequests={contractRequests}
                          onGoTab={(t) => setActivePage(t)}
                        />
                      );
                    case 'aApplications':
                      return (
                        <AApplications 
                          applications={filteredSearchItems(applications)}
                          onViewDetails={(appItem) => {
                            setSelectedApplication(appItem);
                            setActiveModal('appDetails');
                          }}
                        />
                      );
                    case 'aZones':
                      return (
                        <AZones 
                          zones={zones}
                          rooms={rooms}
                          onAddZone={handleAdminAddZone}
                          onEditZone={(zoneItem) => {
                            setSelectedZone(zoneItem);
                            setEzName(zoneItem.name);
                            setEzFloors(zoneItem.floors);
                            setEzFee(zoneItem.fee);
                            setEzStatus(zoneItem.status);
                            setActiveModal('zoneEdit');
                          }}
                          onDeleteZone={(zoneId) => {
                            const zone = zones.find(z => z.id === zoneId);
                            if (!zone) return;
                            const zoneRooms = rooms.filter(r => r.zoneId === zoneId);
                            const totalOccupied = zoneRooms.reduce((acc, curr) => acc + curr.occupied, 0);
                            
                            if (totalOccupied > 0) {
                              setAlertModal({
                                isOpen: true,
                                title: 'Không thể xóa khu',
                                message: `Khu ${zone.name} hiện đang có ${totalOccupied} sinh viên đang lưu trú trong các phòng. Vui lòng chuyển hết sinh viên sang khu khác trước khi xóa.`
                              });
                              return;
                            }

                            setConfirmModal({
                              isOpen: true,
                              title: 'Xác nhận xóa khu',
                              message: `Bạn có chắc chắn muốn xóa khu "${zone.name}"? Hành động này sẽ xóa đồng thời tất cả ${zoneRooms.length} phòng thuộc khu này.`,
                              type: 'danger',
                              onConfirm: () => {
                                setZones(zones.filter(item => item.id !== zoneId));
                                setRooms(rooms.filter(item => item.zoneId !== zoneId));
                                setConfirmModal(prev => ({ ...prev, isOpen: false }));
                              }
                            });
                          }}
                          onSetupRooms={(zoneId) => {
                            setRoomSetupZoneId(zoneId);
                            setRoomListZoneId(zoneId);
                            setActivePage('aRooms');
                          }}
                        />
                      );
                    case 'aRooms':
                      return (
                        <ARooms 
                          zones={zones}
                          rooms={rooms}
                          selectedZoneId={roomSetupZoneId}
                          selectedFilterZoneId={roomListZoneId}
                          onAddRoom={handleAdminAddRoom}
                          onEditRoom={(roomItem) => {
                            setSelectedRoom(roomItem);
                            setErName(roomItem.name);
                            setErZoneId(roomItem.zoneId);
                            setErFloor(roomItem.floor);
                            setErCapacity(roomItem.capacity);
                            setErStatus(roomItem.status);
                            setActiveModal('roomEdit');
                          }}
                          onDeleteRoom={(roomId) => {
                            const rm = rooms.find(item => item.id === roomId);
                            if (!rm) return;
                            if (rm.occupied > 0) {
                              setAlertModal({
                                isOpen: true,
                                title: 'Không thể xóa phòng',
                                message: `Phòng ${rm.name} đang có ${rm.occupied} sinh viên đang lưu trú. Vui lòng di chuyển sinh viên trước khi xóa.`
                              });
                              return;
                            }

                            setConfirmModal({
                              isOpen: true,
                              title: 'Xác nhận xóa phòng',
                              message: `Bạn có chắc chắn muốn xóa phòng "${rm.name}" thuộc tầng ${rm.floor}?`,
                              type: 'danger',
                              onConfirm: () => {
                                setRooms(rooms.filter(item => item.id !== roomId));
                                setConfirmModal(prev => ({ ...prev, isOpen: false }));
                              }
                            });
                          }}
                          onToggleStatus={handleFastToggleRoomStatus}
                          onChangeSetupZone={(zoneId) => setRoomSetupZoneId(zoneId)}
                          onChangeFilterZone={(zoneId) => setRoomListZoneId(zoneId)}
                          contracts={contracts}
                          students={students}
                        />
                      );
                    case 'aAssign':
                      return (
                        <AAssign 
                          applications={filteredSearchItems(applications)}
                          rooms={rooms}
                          onAssignRoom={(appId) => {
                            const appItem = applications.find(a => a.id === appId);
                            if (appItem) {
                              setSelectedApplication(appItem);
                              setAssignRoomId(availableRooms[0]?.id || '');
                              setActiveModal('assignAllocation');
                            }
                          }}
                        />
                      );
                    case 'aContracts':
                      return (
                        <AContracts 
                          contracts={filteredSearchItems(contracts)}
                          contractRequests={contractRequests}
                          rooms={rooms}
                          students={students}
                          onApproveRequest={handleApproveContractRequest}
                          onRejectRequest={handleRejectContractRequest}
                          onExtendContract={(conId) => {
                            const conItem = contracts.find(c => c.id === conId);
                            if (conItem) {
                              setSelectedContract(conItem);
                              setCeEnd(conItem.end);
                              setActiveModal('directExtend');
                            }
                          }}
                          onLiquidateContract={(conId) => {
                            const conItem = contracts.find(c => c.id === conId);
                            if (conItem) {
                              setSelectedContract(conItem);
                              setAppSupplementReason('');
                              setActiveModal('directLiquidate');
                            }
                          }}
                          onViewContract={(conItem) => {
                            setSelectedContract(conItem);
                            setActiveModal('contractPreview');
                          }}
                          onEditContract={(conItem) => {
                            setSelectedContract(conItem);
                            const sv = students.find(s => s.id === conItem.studentId) || { name: conItem.studentName || '', gender: '' };
                            setCeStudentName(conItem.studentName || sv.name);
                            setCeBirthDate(conItem.birthDate || '');
                            setCeEthnicity(conItem.ethnicity || '');
                            setCeReligion(conItem.religion || '');
                            setCeHometown(conItem.hometown || '');
                            setCePermanentAddress(conItem.permanentAddress || '');
                            setCeEmail(conItem.email || '');
                            setCePhone(conItem.phone || '');
                            setCeClassName(conItem.className || '');
                            setCeFaculty(conItem.faculty || '');
                            setCeGender(conItem.gender || sv.gender || 'Nam');
                            setCeCccd(conItem.cccd || '');
                            setCeCccdDate(conItem.cccdDate || '');
                            setCeCccdPlace(conItem.cccdPlace || '');
                            setCeEmergencyName(conItem.emergencyName || '');
                            setCeEmergencyPhone(conItem.emergencyPhone || '');
                            setCeEmergencyAddress(conItem.emergencyAddress || '');
                            setCeFee(conItem.fee || 0);
                            setCeFeeWords(conItem.feeWords || '');
                            setCeDeposit(conItem.deposit || 0);
                            setCeDepositWords(conItem.depositWords || '');
                            setCeStart(conItem.start);
                            setCeEnd(conItem.end);
                            setCeRepresentative(conItem.representative || 'Đại diện Ban quản lý KTX');
                            setCeRepresentativePosition(conItem.representativePosition || 'Cán bộ quản lý');
                            setActiveModal('contractEdit');
                          }}
                        />
                      );
                    case 'aUtilities':
                      return (
                        <AUtilities 
                          rooms={rooms}
                          zones={zones}
                          readings={readings}
                          priceConfig={priceConfig}
                          onOpenPriceConfig={() => {
                            setPriceElectric(priceConfig.electric);
                            setPriceWater(priceConfig.water);
                            setActiveModal('priceConfig');
                          }}
                          onSaveReadings={handleAdminSaveReadings}
                        />
                      );
                    case 'aFeedback':
                      return (
                        <AFeedback 
                          feedbacks={feedbacks}
                          students={students}
                          rooms={rooms}
                          onResolve={async (fbId) => {
                            const fbItem = feedbacks.find(f => f.id === fbId);
                            if (fbItem) {
                              setSelectedFeedback(fbItem);
                              setFeedbackResolveNote('');
                              setActiveModal('feedbackResolve');
                            }
                          }}
                          onCloseFeedback={async (fbId) => {
                            const fbItem = feedbacks.find(f => f.id === fbId);
                            if (fbItem) {
                              setSelectedFeedback(fbItem);
                              setActiveModal('feedbackCloseConfirm');
                            }
                          }}
                          onViewFeedback={openFeedbackDetail}
                        />
                      );
                    case 'aRules':
                      return (
                        <ARules 
                          rules={rules}
                          onUpdateRules={(updatedRules) => {
                            setRules(updatedRules);
                          }}
                        />
                      );
                    case 'aNotices':
                      return (
                        <ANotices 
                          notices={notices}
                          zones={zones}
                          rooms={rooms}
                          onSendNotice={handleAdminSendNotice}
                          onDeleteNotice={(noticeId) => {
                            const notice = notices.find(item => item.id === noticeId);
                            if (!notice) return;
                            setConfirmModal({
                              isOpen: true,
                              title: 'Xác nhận xóa thông báo',
                              message: `Bạn có chắc chắn muốn xóa thông báo "${notice.title}"?`,
                              type: 'danger',
                              onConfirm: () => {
                                setNotices(notices.filter(item => item.id !== noticeId));
                                setConfirmModal(prev => ({ ...prev, isOpen: false }));
                              }
                            });
                          }}
                          onViewNotice={openNoticeDetail}
                        />
                      );
                    default:
                      return <div className="text-gray-400">Đang tải trang tổng quan...</div>;
                  }
                }
              })()}
            </section>
          </main>
        </div>
      )}

      {/* --- ALL OVERLAY MODALS POPUPS --- */}

      {/* Account Info Modal */}
      <Modal 
        isOpen={activeModal === 'accountInfo'} 
        onClose={() => setActiveModal(null)} 
        title="Thông tin tài khoản"
      >
        <div className="space-y-4">
          <div className="p-4 border border-[#e2eaf3] rounded-2xl bg-gray-50/50 space-y-2 text-sm">
            <p className="flex justify-between items-center pb-2 border-b border-gray-150">
              <span className="text-[#64748b] font-bold">Họ và tên:</span>
              <span className="font-extrabold text-[#003b73]">
                {currentUser?.role === 'student' ? (getActiveStudent()?.name || currentUser?.username) : getActiveAdmin()?.name}
              </span>
            </p>
            <p className="flex justify-between items-center pb-2 border-b border-gray-150">
              <span className="text-[#64748b] font-bold">Tài khoản:</span>
              <span className="font-mono font-bold text-gray-700">{currentUser?.username}</span>
            </p>
            <p className="flex justify-between items-center">
              <span className="text-[#64748b] font-bold">Vai trò:</span>
              <span className="text-xs bg-blue-100 text-blue-800 font-black px-2 py-0.5 rounded-full uppercase">
                {currentUser?.role === 'student' ? 'Sinh viên' : 'Ban quản lý'}
              </span>
            </p>
          </div>
          <button 
            onClick={() => setActiveModal(null)}
            className="w-full py-3 bg-[#0b63ce] hover:bg-blue-700 text-white font-black rounded-xl text-xs cursor-pointer transition-colors"
          >
            Đóng
          </button>
        </div>
      </Modal>

      {/* Notice Detail Modal */}
      <Modal 
        isOpen={activeModal === 'noticeDetail'} 
        onClose={() => setActiveModal(null)} 
        title={selectedNotice?.title || 'Thông báo chi tiết'}
        maxWidthClass="max-w-xl"
      >
        {selectedNotice && (
          <div className="space-y-4">
            <div className="flex gap-4 items-center justify-between border-b pb-2 text-xs font-semibold text-gray-500">
              <span>Ngày gửi: {selectedNotice.date}</span>
              <span>Gửi cho: {selectedNotice.target}</span>
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-gray-700">{selectedNotice.content}</p>
            
            {selectedNotice.attachmentName && (
              <div className="p-3 bg-[#edf5ff] border border-[#bfd5ef] rounded-xl flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-[#0b63ce] font-bold">
                  <Paperclip className="w-4 h-4 text-slate-500 animate-pulse" />
                  <span className="max-w-[250px] truncate" title={selectedNotice.attachmentName}>{selectedNotice.attachmentName}</span>
                </div>
                <a 
                  href={selectedNotice.attachmentData} 
                  download={selectedNotice.attachmentName}
                  className="flex items-center gap-1.5 bg-[#0b63ce] text-white font-extrabold px-3 py-1.5 rounded-lg hover:bg-[#0952ac] transition-colors cursor-pointer select-none shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải về
                </a>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 border border-gray-300 rounded-xl bg-white text-gray-700 hover:bg-gray-50 font-bold text-xs cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Feedback Detail Modal */}
      <Modal 
        isOpen={activeModal === 'feedbackDetail'} 
        onClose={() => setActiveModal(null)} 
        title={selectedFeedback?.title || 'Chi tiết phản ánh'}
        maxWidthClass="max-w-xl"
      >
        {selectedFeedback && (
          <div className="space-y-4">
            <div className="p-4 border border-[#e2eaf3] rounded-2xl bg-gray-50/50 space-y-2 text-sm text-[#40566e]">
              <p><span className="font-bold text-[#003b73]">Mã phản ánh:</span> {selectedFeedback.id}</p>
              <p><span className="font-bold text-[#003b73]">Sinh viên gửi:</span> {selectedFeedback.studentId}</p>
              <p><span className="font-bold text-[#003b73]">Phòng ở:</span> {selectedFeedback.roomId || 'Chưa xếp phòng'}</p>
              <p><span className="font-bold text-[#003b73]">Nội dung sự cố:</span></p>
              <p className="bg-white p-3 rounded-lg border leading-relaxed break-words">{selectedFeedback.content}</p>
              <p><span className="font-bold text-[#003b73]">Tiến trình xử lý:</span> {getStatusBadge(selectedFeedback.status)}</p>
              
              {selectedFeedback.result && (
                <div className="p-3 bg-emerald-50 border border-emerald-150 rounded-xl mt-3 text-emerald-900 text-xs leading-relaxed font-semibold">
                  <b className="block text-emerald-900 mb-0.5">Kết quả cập nhật:</b>
                  {selectedFeedback.result}
                </div>
              )}
            </div>

            {selectedFeedback.image && (() => {
              const imagesList = selectedFeedback.image.split('|||').filter(Boolean);
              if (imagesList.length === 0) return null;
              return (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#003b73] block">Hình ảnh minh chứng đính kèm ({imagesList.length}):</span>
                  <div className={`grid ${imagesList.length === 1 ? 'grid-cols-1' : imagesList.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2.5`}>
                    {imagesList.map((imgUrl, idx) => (
                      <a 
                        key={idx} 
                        href={imgUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="block rounded-2xl overflow-hidden border border-gray-200 hover:opacity-90 hover:shadow-md transition-all aspect-video sm:aspect-square bg-slate-50 cursor-zoom-in"
                        title="Click to view full image in a new tab"
                      >
                        <img 
                          src={imgUrl} 
                          className="w-full h-full object-cover" 
                          alt={`Evidence ${idx + 1}`} 
                        />
                      </a>
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 italic font-semibold block">* Nhấp vào từng ảnh để xem kích thước lớn trong tab mới</span>
                </div>
              );
            })()}

            <div className="flex justify-end">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 border border-gray-300 rounded-xl bg-white text-gray-700 font-bold text-xs cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* App details modal for processing */}
      <Modal 
        isOpen={activeModal === 'appDetails'} 
        onClose={() => setActiveModal(null)} 
        title={selectedApplication ? `Hồ sơ đăng ký: ${selectedApplication.id}` : 'Chi tiết hồ sơ'}
        maxWidthClass="max-w-2xl"
      >
        {selectedApplication && (
          <div className="space-y-5">
            <div className="border border-[#e2eaf3] rounded-2xl p-5 bg-[#fbfdff] space-y-3 text-sm text-[#40566e]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <p><span className="font-bold text-[#003b73]">Sinh viên:</span> {selectedApplication.name}</p>
                <p><span className="font-bold text-[#003b73]">Mã sinh viên:</span> {selectedApplication.studentId}</p>
                <p><span className="font-bold text-[#003b73]">Lớp học:</span> {selectedApplication.className}</p>
                <p><span className="font-bold text-[#003b73]">Số điện thoại:</span> {selectedApplication.phone}</p>
                <p><span className="font-bold text-[#003b73]">Khu đăng ký:</span> {zones.find(item => item.id === selectedApplication.zoneId)?.name || selectedApplication.zoneId}</p>
                <p><span className="font-bold text-[#003b73]">Ngày sinh:</span> {selectedApplication.birthDate || 'Chưa cung cấp'}</p>
                <p><span className="font-bold text-[#003b73]">Giới tính:</span> {selectedApplication.gender || 'Chưa cung cấp'}</p>
                <p><span className="font-bold text-[#003b73]">Dân tộc:</span> {selectedApplication.ethnicity || 'Chưa cung cấp'}</p>
                <p><span className="font-bold text-[#003b73]">Tôn giáo:</span> {selectedApplication.religion || 'Chưa cung cấp'}</p>
                <p><span className="font-bold text-[#003b73]">Quê quán:</span> {selectedApplication.hometown || 'Chưa cung cấp'}</p>
                <p><span className="font-bold text-[#003b73]">Số CCCD:</span> {selectedApplication.cccd || 'Chưa cung cấp'}</p>
                <p className="sm:col-span-2"><span className="font-bold text-[#003b73]">Đối tượng ưu tiên:</span> {selectedApplication.priority}</p>
                <p className="sm:col-span-2"><span className="font-bold text-[#003b73]">Ghi chú nguyện vọng:</span> {selectedApplication.note}</p>
              </div>

              {selectedApplication.files && selectedApplication.files.length > 0 ? (
                <div className="border-t pt-4 mt-3 space-y-3">
                  <span className="font-bold text-[#003b73] block text-xs uppercase tracking-wider">Tệp minh chứng đính kèm ({selectedApplication.files.length}):</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedApplication.files.map((fileItem, idx) => {
                      const isImg = fileItem.type.startsWith('image/');
                      return (
                        <div key={idx} className="bg-white border rounded-xl p-3 shadow-3xs space-y-2">
                          <div className="flex items-start justify-between gap-2 min-w-0">
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-slate-700 truncate" title={fileItem.name}>{fileItem.name}</p>
                              <p className="text-[10px] text-slate-400 font-semibold">{isImg ? 'Hình ảnh' : 'Tài liệu'}</p>
                            </div>
                            <a 
                              href={fileItem.data} 
                              target="_blank" 
                              rel="noreferrer"
                              className="px-2 py-1 border border-[#bfd5ef] bg-white text-[#0b63ce] hover:bg-[#edf5ff] rounded-lg text-[10px] font-black transition-colors shrink-0"
                            >
                              Xem
                            </a>
                          </div>
                          {isImg ? (
                            <div className="w-full h-32 rounded-lg overflow-hidden border bg-slate-50">
                              <img src={fileItem.data} className="w-full h-full object-cover" alt={fileItem.name} />
                            </div>
                          ) : (
                            <iframe src={fileItem.data} className="w-full h-32 border rounded-lg bg-gray-50" title={fileItem.name} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : selectedApplication.fileName && selectedApplication.fileData && (
                <div className="border-t pt-4 mt-3">
                  <span className="font-bold text-[#003b73] block mb-2 text-xs uppercase tracking-wider">Tệp minh chứng đính kèm:</span>
                  {(selectedApplication.fileType || '').startsWith('image/') ? (
                    <img src={selectedApplication.fileData} className="max-h-[350px] object-contain mx-auto rounded-xl border" alt="Evidence" />
                  ) : (
                    <iframe src={selectedApplication.fileData} className="w-full h-[350px] border rounded-xl bg-gray-50" title={selectedApplication.fileName} />
                  )}
                </div>
              )}
            </div>

            <div className="flex gap-2.5 justify-end flex-wrap">
              <button 
                type="button" 
                onClick={() => setActiveModal('appSupplementForm')}
                className="px-4 py-2 border border-blue-300 text-blue-700 bg-white hover:bg-blue-50 text-xs font-black rounded-lg cursor-pointer"
              >
                Yêu cầu bổ sung
              </button>
              <button 
                type="button" 
                onClick={() => setActiveModal('appRejectForm')}
                className="px-4 py-2 border border-rose-300 text-rose-700 bg-white hover:bg-rose-50 text-xs font-black rounded-lg cursor-pointer"
              >
                Từ chối
              </button>
              <button 
                type="button" 
                onClick={handleAppApprove}
                className="px-5 py-2.5 bg-[#009b5a] text-white text-xs font-black rounded-lg cursor-pointer hover:bg-emerald-700"
              >
                Duyệt hồ sơ & Chuyển xếp phòng
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Room allocation picker modal */}
      <Modal 
        isOpen={activeModal === 'assignAllocation'} 
        onClose={() => setActiveModal(null)} 
        title="Xếp phòng ở KTX"
      >
        <div className="space-y-4">
          {availableRooms.length === 0 ? (
            <div className="p-4 bg-amber-50 text-amber-800 rounded-xl border border-amber-200 text-xs leading-relaxed font-bold">
              Ký túc xá hiện không còn phòng trống nào ở trạng thái Đang hoạt động. Vui lòng thêm/mở khóa phòng trước.
            </div>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 block">Chọn phòng ở còn chỗ trống:</label>
                <select 
                  className="w-full border border-gray-200 rounded-xl bg-[#fbfdff] outline-none p-3 text-sm focus:border-[#0b63ce]"
                  value={assignRoomId}
                  onChange={e => setAssignRoomId(e.target.value)}
                >
                  {availableRooms.map(r => {
                    const z = zones.find(item => item.id === r.zoneId);
                    return (
                      <option key={r.id} value={r.id}>
                        Phòng {r.name} - {z?.name || '--'} (Còn {r.capacity - r.occupied} chỗ)
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button 
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2.5 border border-gray-300 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 bg-white cursor-pointer"
                >
                  Hủy
                </button>
                <button 
                  onClick={handleAssignAllocation}
                  className="px-4 py-2.5 bg-[#0b63ce] hover:bg-blue-700 text-white text-xs font-black rounded-xl cursor-pointer"
                >
                  Xác nhận phân phòng
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Contract Detail modal preview */}
      <Modal 
        isOpen={activeModal === 'contractPreview'} 
        onClose={() => setActiveModal(null)} 
        title="Xem hợp đồng chi tiết"
        maxWidthClass="max-w-4xl"
      >
        {selectedContract && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-3 mb-2 flex-wrap gap-3">
              <p className="text-xs text-gray-400 font-bold">Hợp đồng số: {selectedContract.id}</p>
              <button 
                onClick={() => handlePrintContract(selectedContract.id)}
                className="px-4 py-2 border border-gray-300 text-gray-600 bg-white hover:bg-gray-50 text-xs font-black rounded-lg cursor-pointer inline-flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> In hợp đồng
              </button>
            </div>

            {/* Custom Contract content block */}
            <div className="p-6 border rounded-2xl bg-white max-h-[60vh] overflow-y-auto">
              <SContract student={{ id: selectedContract.studentId, name: selectedContract.studentName || '', className: selectedContract.className || '', faculty: selectedContract.faculty || '', phone: selectedContract.phone || '', email: selectedContract.email || '' }} contract={selectedContract} onSubmitRequest={async () => {}} isAdminView={true} />
            </div>

            <div className="flex justify-end">
              <button 
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 border border-gray-300 rounded-xl text-gray-600 bg-white hover:bg-gray-50 font-bold text-xs cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Contract Editing details Modal */}
      <Modal 
        isOpen={activeModal === 'contractEdit'} 
        onClose={() => setActiveModal(null)} 
        title="Cập nhật thông tin hợp đồng pháp lý"
        maxWidthClass="max-w-3xl"
      >
        {selectedContract && (
          <form onSubmit={handleContractSaveInfo} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[50vh] overflow-y-auto p-1.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Họ và tên sinh viên</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceStudentName} onChange={e => setCeStudentName(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Ngày sinh</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" placeholder="Ví dụ: 05/05/2005" value={ceBirthDate} onChange={e => setCeBirthDate(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Giới tính</label>
                <select 
                  className="w-full border rounded-xl p-2.5 text-xs font-semibold bg-white cursor-pointer" 
                  value={ceGender} 
                  onChange={e => setCeGender(e.target.value)} 
                >
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Dân tộc</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceEthnicity} onChange={e => setCeEthnicity(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Tôn giáo</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceReligion} onChange={e => setCeReligion(e.target.value)} />
              </div>
              <div className="space-y-1 col-span-2">
                <label className="text-xs font-bold text-gray-500">Hộ khẩu thường trú</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={cePermanentAddress} onChange={e => setCePermanentAddress(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Mức phí nội trú</label>
                <input type="number" className="w-full border rounded-xl p-2.5 text-xs font-bold text-[#003b73]" value={ceFee} onChange={e => setCeFee(Number(e.target.value))} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Phí bằng chữ</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceFeeWords} onChange={e => setCeFeeWords(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Ngày bắt đầu</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceStart} onChange={e => setCeStart(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Ngày kết thúc</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceEnd} onChange={e => setCeEnd(e.target.value)} />
              </div>
              <div className="space-y-1 col-span-2 pt-2 border-t font-bold text-xs uppercase tracking-widest text-gray-400">Đại diện pháp nhân bên A</div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Họ và tên cán bộ</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceRepresentative} onChange={e => setCeRepresentative(e.target.value)} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Chức vụ cán bộ</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={ceRepresentativePosition} onChange={e => setCeRepresentativePosition(e.target.value)} />
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t pt-3">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-600 bg-white">Hủy</button>
              <button type="submit" className="px-4 py-2 bg-[#0b63ce] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl">Lưu thay đổi</button>
            </div>
          </form>
        )}
      </Modal>

      {/* SApp editing form modal */}
      <Modal 
        isOpen={activeModal === 'appEdit'} 
        onClose={() => setActiveModal(null)} 
        title="Bổ sung chỉnh sửa hồ sơ nội trú"
        maxWidthClass="max-w-3xl"
      >
        {selectedApplication && (
          <form onSubmit={handleAppSaveEdit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Họ và tên</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={editAppName} onChange={e => setEditAppName(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Lớp</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={editAppClass} onChange={e => setEditAppClass(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Khoa</label>
                <input type="text" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={editAppFaculty} onChange={e => setEditAppFaculty(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Số điện thoại</label>
                <input type="tel" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={editAppPhone} onChange={e => setEditAppPhone(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Ngày sinh</label>
                <input type="date" className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={editAppBirthDate} onChange={e => setEditAppBirthDate(e.target.value)} required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Giới tính</label>
                <select 
                  className="w-full border rounded-xl p-2.5 text-xs font-semibold bg-white cursor-pointer" 
                  value={editAppGender} 
                  onChange={e => setEditAppGender(e.target.value)} 
                  required
                >
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-3">
              <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider border-b border-slate-100 pb-1">
                Khai báo thông tin chi tiết (Xuất hợp đồng)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 block">Dân tộc</label>
                  <input type="text" className="w-full bg-white border rounded-lg p-2 text-xs font-semibold" value={editAppEthnicity} onChange={e => setEditAppEthnicity(e.target.value)} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 block">Tôn giáo</label>
                  <input type="text" className="w-full bg-white border rounded-lg p-2 text-xs font-semibold" value={editAppReligion} onChange={e => setEditAppReligion(e.target.value)} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 block">Quê quán</label>
                  <input type="text" className="w-full bg-white border rounded-lg p-2 text-xs font-semibold" value={editAppHometown} onChange={e => setEditAppHometown(e.target.value)} required />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 block">Hộ khẩu thường trú</label>
                <input type="text" className="w-full bg-white border rounded-lg p-2 text-xs font-semibold" value={editAppPermanentAddress} onChange={e => setEditAppPermanentAddress(e.target.value)} required />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 block">Số CCCD</label>
                  <input type="text" className="w-full bg-white border rounded-lg p-2 text-xs font-semibold" value={editAppCccd} onChange={e => setEditAppCccd(e.target.value)} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 block">Ngày cấp</label>
                  <input type="text" className="w-full bg-white border rounded-lg p-2 text-xs font-semibold" value={editAppCccdDate} onChange={e => setEditAppCccdDate(e.target.value)} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 block">Nơi cấp</label>
                  <input type="text" className="w-full bg-white border rounded-lg p-2 text-xs font-semibold" value={editAppCccdPlace} onChange={e => setEditAppCccdPlace(e.target.value)} required />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Đối tượng ưu tiên</label>
                <select className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={editAppPriority} onChange={e => setEditAppPriority(e.target.value)}>
                  <option value="Không">Không</option>
                  <option value="Có giấy ưu tiên">Có ưu tiên (Cần tải tệp minh chứng)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Khu đăng ký</label>
                <select className="w-full border rounded-xl p-2.5 text-xs font-semibold" value={editAppZoneId} onChange={e => setEditAppZoneId(e.target.value)}>
                  {zones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
                </select>
              </div>
              <div className="space-y-1 col-span-2">
                <label className="text-xs font-bold text-gray-500">Tải tệp đính kèm mới</label>
                <input type="file" className="w-full border rounded-xl p-2.5 text-xs font-semibold" onChange={e => setEditAppFile(e.target.files?.[0] || null)} />
              </div>
              <div className="space-y-1 col-span-2">
                <label className="text-xs font-bold text-gray-500">Ghi chú nguyện vọng</label>
                <textarea className="w-full border rounded-xl p-2.5 text-xs min-h-[70px]" value={editAppNote} onChange={e => setEditAppNote(e.target.value)} />
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t pt-3">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-600 bg-white">Hủy</button>
              <button type="submit" className="px-4 py-2 bg-[#009b5a] text-white font-extrabold text-xs rounded-xl">Lưu và nộp hồ sơ</button>
            </div>
          </form>
        )}
      </Modal>

      {/* Supplement input modal */}
      <Modal 
        isOpen={activeModal === 'appSupplementForm'} 
        onClose={() => setActiveModal('appDetails')} 
        title="Yêu cầu sinh viên bổ sung hồ sơ"
      >
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500">Nội dung cần yêu cầu bổ sung:</label>
            <textarea 
              placeholder="Nhập nội dung cụ thể ví dụ: Ảnh thẻ bị mờ, chụp lại CCCD mặt sau..."
              className="w-full border rounded-xl p-3 text-sm min-h-[90px] outline-none focus:border-[#0b63ce]"
              value={appSupplementReason}
              onChange={e => setAppSupplementReason(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setActiveModal('appDetails')} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500">Quay lại</button>
            <button onClick={handleAppSupplement} className="px-4 py-2 bg-amber-600 text-white text-xs font-black rounded-xl">Gửi yêu cầu</button>
          </div>
        </div>
      </Modal>

      {/* Reject input modal */}
      <Modal 
        isOpen={activeModal === 'appRejectForm'} 
        onClose={() => setActiveModal('appDetails')} 
        title="Từ chối hồ sơ sinh viên"
      >
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500">Lý do từ chối đăng ký:</label>
            <textarea 
              placeholder="Nhập lý do cụ thể..."
              className="w-full border rounded-xl p-3 text-sm min-h-[90px] outline-none focus:border-[#0b63ce]"
              value={appRejectReason}
              onChange={e => setAppRejectReason(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setActiveModal('appDetails')} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500">Quay lại</button>
            <button onClick={handleAppReject} className="px-4 py-2 bg-rose-600 text-white text-xs font-black rounded-xl">Xác nhận từ chối</button>
          </div>
        </div>
      </Modal>

      {/* Price config modal */}
      <Modal 
        isOpen={activeModal === 'priceConfig'} 
        onClose={() => setActiveModal(null)} 
        title="Cấu hình đơn giá điện nước"
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#40566e] block">Mức đơn giá điện (đ/kWh):</label>
            <input 
              type="number" 
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-[#0b63ce]"
              value={priceElec}
              onChange={e => setPriceElectric(Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#40566e] block">Mức đơn giá nước (đ/m³):</label>
            <input 
              type="number" 
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-[#0b63ce]"
              value={priceWat}
              onChange={e => setPriceWater(Number(e.target.value))}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500">Hủy</button>
            <button 
              onClick={() => {
                setPriceConfig({ electric: priceElec, water: priceWat });
                setActiveModal(null);
                alert('Đã cập nhật đơn giá thành công!');
              }} 
              className="px-4 py-2 bg-[#0b63ce] hover:bg-blue-700 text-white text-xs font-black rounded-xl"
            >
              Lưu cấu hình
            </button>
          </div>
        </div>
      </Modal>

      {/* Direct extend modal */}
      <Modal 
        isOpen={activeModal === 'directExtend'} 
        onClose={() => setActiveModal(null)} 
        title="Gia hạn hợp đồng trực tiếp"
      >
        {selectedContract && (
          <form onSubmit={handleDirectExtend} className="space-y-4">
            <p className="text-xs text-gray-500">
              Thiết lập gia hạn hợp đồng ID: <b>{selectedContract.id}</b> của sinh viên {selectedContract.studentName || selectedContract.studentId}.
            </p>
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#40566e] block">Chọn ngày kết thúc mới:</label>
              <input 
                type="text" 
                placeholder="Ví dụ: 01/08/2027" 
                className="w-full border rounded-xl p-3 text-sm outline-none focus:border-[#0b63ce]"
                value={ceEnd}
                onChange={e => setCeEnd(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500 bg-white">Hủy</button>
              <button type="submit" className="px-4 py-2 bg-[#0b63ce] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl">Xác nhận gia hạn</button>
            </div>
          </form>
        )}
      </Modal>

      {/* Direct liquidate modal */}
      <Modal 
        isOpen={activeModal === 'directLiquidate'} 
        onClose={() => setActiveModal(null)} 
        title="Thanh lý hợp đồng & Trả phòng"
      >
        {selectedContract && (
          <form onSubmit={handleDirectLiquidate} className="space-y-4">
            <p className="text-xs text-gray-500">
              Xác nhận thanh lý giải phóng giường phòng cho hợp đồng <b>{selectedContract.id}</b>.
            </p>
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#40566e] block">Lý do thanh lý trả phòng:</label>
              <input 
                type="text" 
                placeholder="Ví dụ: Tốt nghiệp học kỳ, ra ngoài lưu trú..." 
                className="w-full border rounded-xl p-3 text-sm outline-none focus:border-[#0b63ce]"
                value={appSupplementReason}
                onChange={e => setAppSupplementReason(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500 bg-white">Hủy</button>
              <button type="submit" className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl">Xác nhận thanh lý</button>
            </div>
          </form>
        )}
      </Modal>

      {/* Feedback Resolve Input Modal */}
      <Modal 
        isOpen={activeModal === 'feedbackResolve'} 
        onClose={() => setActiveModal(null)} 
        title="Tiếp nhận phản ánh xử lý"
      >
        {selectedFeedback && (
          <div className="space-y-4">
            <p className="text-xs text-gray-500">Tiếp nhận xử lý sự cố: <b>{selectedFeedback.title}</b> (phòng {selectedFeedback.roomId || '--'}).</p>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500">Ghi chú phương án xử lý:</label>
              <textarea 
                className="w-full border rounded-xl p-3 text-xs min-h-[80px]"
                placeholder="Nhập phương án, tiến trình..."
                value={feedbackResolveNote}
                onChange={e => setFeedbackResolveNote(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500 bg-white">Hủy</button>
              <button onClick={handleFeedbackResolve} className="px-4 py-2 bg-[#0b63ce] text-white font-black text-xs rounded-xl">Lưu & tiếp nhận</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Feedback Close Confirm Modal */}
      <Modal 
        isOpen={activeModal === 'feedbackCloseConfirm'} 
        onClose={() => setActiveModal(null)} 
        title="Hoàn tất xử lý phản ánh"
      >
        {selectedFeedback && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 leading-relaxed">
              Bạn có chắc chắn muốn xác nhận hoàn tất khắc phục sự cố <b>{selectedFeedback.title}</b> cho phòng {selectedFeedback.roomId || '--'}?
            </p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500 bg-white">Hủy</button>
              <button onClick={handleFeedbackClose} className="px-4 py-2 bg-[#009b5a] text-white font-black text-xs rounded-xl">Hoàn tất sự cố</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Zone Modal */}
      <Modal 
        isOpen={activeModal === 'zoneEdit'} 
        onClose={() => setActiveModal(null)} 
        title="Cập nhật khu ký túc xá"
      >
        {selectedZone && (
          <form onSubmit={handleEditZoneSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Tên khu</label>
              <input type="text" className="w-full border rounded-xl p-3 text-xs font-semibold" value={ezName} onChange={e => setEzName(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Số tầng</label>
              <input type="number" min="1" className="w-full border rounded-xl p-3 text-xs font-semibold" value={ezFloors} onChange={e => setEzFloors(Number(e.target.value))} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Mức nội trú phí/kỳ</label>
              <input type="number" min="0" className="w-full border rounded-xl p-3 text-xs font-semibold" value={ezFee} onChange={e => setEzFee(Number(e.target.value))} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Trạng thái</label>
              <select className="w-full border rounded-xl p-3 text-xs font-semibold" value={ezStatus} onChange={e => setEzStatus(e.target.value as any)}>
                <option value="Đang sử dụng">Đang sử dụng</option>
                <option value="Ngừng sử dụng">Ngừng sử dụng</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t">
              <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-600 bg-white">Hủy</button>
              <button type="submit" className="px-4 py-2 bg-[#0b63ce] text-white font-extrabold text-xs rounded-xl">Lưu thay đổi</button>
            </div>
          </form>
        )}
      </Modal>

      {/* Edit Room Modal */}
      <Modal 
        isOpen={activeModal === 'roomEdit'} 
        onClose={() => setActiveModal(null)} 
        title="Cập nhật phòng ký túc xá"
      >
        {selectedRoom && (
          <form onSubmit={handleEditRoomSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Tên phòng</label>
              <input type="text" className="w-full border rounded-xl p-3 text-xs font-semibold" value={erName} onChange={e => setErName(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Khu</label>
              <select className="w-full border rounded-xl p-3 text-xs font-semibold" value={erZoneId} onChange={e => setErZoneId(e.target.value)}>
                {zones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Tầng</label>
              <input type="number" min="1" className="w-full border rounded-xl p-3 text-xs font-semibold" value={erFloor} onChange={e => setErFloor(Number(e.target.value))} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Sức chứa tối đa</label>
              <input type="number" min={selectedRoom.occupied} className="w-full border rounded-xl p-3 text-xs font-semibold" value={erCapacity} onChange={e => setErCapacity(Number(e.target.value))} required />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 block">Trạng thái phòng</label>
              <select className="w-full border rounded-xl p-3 text-xs font-semibold" value={erStatus} onChange={e => setErStatus(e.target.value as any)}>
                <option value="Còn chỗ">Còn chỗ</option>
                <option value="Tạm khóa">Tạm khóa</option>
                <option value="Ngừng sử dụng">Ngừng sử dụng</option>
              </select>
            </div>

            <div className="flex justify-between items-center pt-2 border-t">
              {selectedRoom.occupied === 0 ? (
                <button 
                  type="button" 
                  onClick={() => {
                    setConfirmModal({
                      isOpen: true,
                      title: 'Xác nhận xóa phòng',
                      message: `Bạn có chắc chắn muốn xóa phòng "${selectedRoom.name}"?`,
                      type: 'danger',
                      onConfirm: () => {
                        setRooms(rooms.filter(item => item.id !== selectedRoom.id));
                        setConfirmModal(prev => ({ ...prev, isOpen: false }));
                        setActiveModal(null);
                      }
                    });
                  }} 
                  className="px-4 py-2 border border-red-200 hover:bg-red-50 text-red-600 font-extrabold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Xóa phòng
                </button>
              ) : <div />}
              <div className="flex gap-2">
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-600 bg-white cursor-pointer">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-[#0b63ce] text-white font-extrabold text-xs rounded-xl cursor-pointer">Lưu thay đổi</button>
              </div>
            </div>
          </form>
        )}
      </Modal>

      {/* Custom Non-Blocking Confirm Modal */}
      <Modal 
        isOpen={confirmModal.isOpen} 
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))} 
        title={confirmModal.title}
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            {confirmModal.message}
          </p>
          <div className="flex justify-end gap-2 pt-2 border-t">
            <button 
              type="button" 
              onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))} 
              className="px-4 py-2 border rounded-xl text-xs font-bold text-gray-500 bg-white hover:bg-slate-50 cursor-pointer"
            >
              Hủy
            </button>
            <button 
              type="button" 
              onClick={confirmModal.onConfirm} 
              className={`px-4 py-2 text-white font-extrabold text-xs rounded-xl cursor-pointer ${
                confirmModal.type === 'danger' ? 'bg-red-600 hover:bg-red-700' : 'bg-[#0b63ce] hover:bg-blue-700'
              }`}
            >
              Xác nhận
            </button>
          </div>
        </div>
      </Modal>

      {/* Custom Non-Blocking Alert Modal */}
      <Modal 
        isOpen={alertModal.isOpen} 
        onClose={() => setAlertModal(prev => ({ ...prev, isOpen: false }))} 
        title={alertModal.title}
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            {alertModal.message}
          </p>
          <div className="flex justify-end pt-2 border-t">
            <button 
              type="button" 
              onClick={() => setAlertModal(prev => ({ ...prev, isOpen: false }))} 
              className="px-4 py-2 bg-[#0b63ce] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
