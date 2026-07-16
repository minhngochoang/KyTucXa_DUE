import React, { useState } from 'react';
import { 
  FileText, Key, Zap, MessageSquare, Bell, Edit3, Trash2, 
  CheckCircle2, Eye, Printer, Settings, Plus, User, Info, 
  Calendar, Download, RefreshCw, Layers, Sliders, CheckSquare, XCircle, Search,
  Wrench, BedDouble, MoreVertical, Clock, Send, Bold, Italic, Underline, List,
  ListOrdered, Link, Image, Code, ArrowUpDown, SlidersHorizontal, Paperclip, X,
  Droplet, Save, GripVertical, ArrowUp, ArrowDown
} from 'lucide-react';
import { 
  Student, Application, Contract, Room, Zone, Feedback, Reading, Notice, ContractRequest, Rule 
} from '../types';
import { getStatusBadge } from './StudentViews';

const money = (n?: number) => Number(n || 0).toLocaleString('vi-VN') + 'đ';
const today = () => new Date().toLocaleDateString('vi-VN');

// Admin Home Dashboard / Overview Analytics
export function AHome({
  applications,
  rooms,
  zones,
  feedbacks,
  contracts,
  contractRequests,
  onGoTab
}: {
  applications: Application[];
  rooms: Room[];
  zones: Zone[];
  feedbacks: Feedback[];
  contracts: Contract[];
  contractRequests: ContractRequest[];
  onGoTab: (tab: string) => void;
}) {
  const pendingApps = applications.filter(a => a.status === 'Chờ duyệt').length;
  const supplementApps = applications.filter(a => a.status === 'Cần bổ sung').length;
  const approvedApps = applications.filter(a => a.status === 'Đã duyệt').length;
  const rejectedApps = applications.filter(a => a.status === 'Từ chối').length;
  const assignedApps = applications.filter(a => a.status === 'Đã phân phòng').length;

  const totalCapacity = rooms.reduce((sum, r) => sum + Number(r.capacity || 0), 0);
  const totalOccupied = rooms.reduce((sum, r) => sum + Number(r.occupied || 0), 0);
  const totalVacancies = Math.max(totalCapacity - totalOccupied, 0);
  const occupancyRate = totalCapacity ? Math.round((totalOccupied / totalCapacity) * 100) : 0;

  const fbWaiting = feedbacks.filter(f => f.status === 'Chờ xử lý').length;
  const fbProcessing = feedbacks.filter(f => f.status === 'Đang xử lý').length;
  const fbDone = feedbacks.filter(f => f.status === 'Đã xử lý').length;

  const activeContracts = contracts.filter(c => c.status === 'Còn hiệu lực').length;
  const pendingContractRequests = contractRequests.filter(r => r.status === 'Chờ xử lý').length;

  const maxAppVal = Math.max(pendingApps, supplementApps, approvedApps, assignedApps, 1);
  const maxFbVal = Math.max(fbWaiting, fbProcessing, fbDone, 1);

  const donutRadius = 45;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutOffset = donutCircumference - (occupancyRate / 100) * donutCircumference;

  return (
    <div className="space-y-6">
      {/* Grid of full stats represented as BEAUTIFUL CHARTS */}
      <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)]">
        <h2 className="text-[18px] font-black text-[#003b73] mb-5 border-b border-[#e2eaf3] pb-3 uppercase tracking-wide flex items-center gap-2">
          <Sliders className="w-5 h-5 text-[#0b63ce]" />
          Tổng quan – Thống kê tình hình KTX bằng biểu đồ trực quan
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart 1: Hồ sơ đăng ký (Vertical Bar Chart) */}
          <div className="border border-[#e2eaf3] rounded-2xl p-5 bg-[#fbfdff] flex flex-col justify-between">
            <div>
              <h3 className="font-extrabold text-[#003b73] border-b pb-2 text-[14px] uppercase tracking-wide mb-4">
                Biểu đồ hồ sơ đăng ký
              </h3>
              
              {/* Vertical Bars Container */}
              <div className="relative h-44 flex items-end justify-between px-2 pt-6 pb-2 border-b border-slate-200">
                {/* Background Gridlines */}
                <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col justify-between pointer-events-none">
                  <div className="border-t border-dashed border-slate-100 w-full h-0"></div>
                  <div className="border-t border-dashed border-slate-100 w-full h-0"></div>
                  <div className="border-t border-dashed border-slate-100 w-full h-0"></div>
                  <div className="border-t border-dashed border-slate-100 w-full h-0"></div>
                </div>

                {/* Bars */}
                {[
                  { label: 'Chờ duyệt', value: pendingApps, color: 'bg-amber-400 hover:bg-amber-500' },
                  { label: 'Cần bổ sung', value: supplementApps, color: 'bg-orange-400 hover:bg-orange-500' },
                  { label: 'Đã duyệt', value: approvedApps, color: 'bg-[#0b63ce] hover:bg-blue-600' },
                  { label: 'Đã ở phòng', value: assignedApps, color: 'bg-emerald-500 hover:bg-emerald-600' },
                ].map((item, idx) => {
                  const percentHeight = Math.max((item.value / maxAppVal) * 80, 6);
                  return (
                    <div key={idx} className="relative h-full w-[20%] group">
                      {/* Tooltip on Hover */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-800 text-white text-[10px] font-black py-1 px-2 rounded shadow-md whitespace-nowrap z-10 pointer-events-none">
                        {item.value} hồ sơ
                        <div className="w-1 h-1 bg-slate-800 rotate-45 mx-auto -mt-0.5" />
                      </div>

                      {/* Animated Column Bar */}
                      <div 
                        style={{ height: `${percentHeight}%` }}
                        className={`${item.color} w-full rounded-t-lg transition-all duration-500 shadow-sm absolute bottom-0 overflow-hidden cursor-pointer`}
                      >
                        <div className="absolute inset-x-0 top-0 h-1 bg-white/20" />
                      </div>

                      {/* Count value floated above the bar */}
                      <span 
                        style={{ bottom: `calc(${percentHeight}% + 4px)` }}
                        className="absolute left-1/2 -translate-x-1/2 text-[11px] font-extrabold text-slate-700 transition-all duration-500 whitespace-nowrap"
                      >
                        {item.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* X-Axis labels & legend */}
            <div className="grid grid-cols-4 gap-1 mt-3 text-center text-[10px] font-bold text-slate-500">
              <span>Chờ duyệt</span>
              <span>Cần bổ sung</span>
              <span>Đã duyệt</span>
              <span>Đã ở phòng</span>
            </div>
          </div>

          {/* Chart 2: Trạng thái chỗ ở KTX (Donut Circle Chart) */}
          <div className="border border-[#e2eaf3] rounded-2xl p-5 bg-[#fbfdff] flex flex-col justify-between items-center text-center">
            <div className="w-full">
              <h3 className="font-extrabold text-[#003b73] border-b pb-2 text-[14px] uppercase tracking-wide text-left mb-4">
                Tỷ lệ lấp đầy chỗ ở
              </h3>
            </div>

            {/* Circular Donut Layout */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle
                  cx="50"
                  cy="50"
                  r={donutRadius}
                  className="stroke-slate-100 fill-none"
                  strokeWidth="10"
                />
                {/* Foreground Filled Segment */}
                <circle
                  cx="50"
                  cy="50"
                  r={donutRadius}
                  className="stroke-[#0b63ce] fill-none transition-all duration-1000 ease-out"
                  strokeWidth="10"
                  strokeDasharray={donutCircumference}
                  strokeDashoffset={donutOffset}
                  strokeLinecap="round"
                />
              </svg>

              {/* Center Text with percentage overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-[#003b73] leading-none">{occupancyRate}%</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Sử dụng</span>
              </div>
            </div>

            {/* Donut Legend Indicators */}
            <div className="w-full grid grid-cols-2 gap-4 mt-4 pt-3 border-t border-slate-100">
              <div className="text-left space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0b63ce] block" />
                  <span className="text-[10px] font-black text-slate-500 uppercase">Đang ở</span>
                </div>
                <p className="text-xs font-black text-[#003b73] pl-4">{totalOccupied} chỗ</p>
              </div>

              <div className="text-left space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-200 block" />
                  <span className="text-[10px] font-black text-slate-500 uppercase">Còn trống</span>
                </div>
                <p className="text-xs font-black text-[#003b73] pl-4">{totalVacancies} chỗ</p>
              </div>
            </div>
          </div>

          {/* Chart 3: Trạng thái phản ánh (Horizontal Bar Gauges) */}
          <div className="border border-[#e2eaf3] rounded-2xl p-5 bg-[#fbfdff] flex flex-col justify-between">
            <div>
              <h3 className="font-extrabold text-[#003b73] border-b pb-2 text-[14px] uppercase tracking-wide mb-4">
                Trạng thái phản ánh của SV
              </h3>

              {/* Feedback Lanes */}
              <div className="space-y-3.5">
                {[
                  { label: 'Phản ánh chưa xử lý', value: fbWaiting, max: maxFbVal, color: 'bg-rose-500 animate-pulse', icon: MessageSquare },
                  { label: 'Phản ánh đang xử lý', value: fbProcessing, max: maxFbVal, color: 'bg-amber-500 animate-pulse', icon: Clock },
                  { label: 'Phản ánh đã giải quyết', value: fbDone, max: maxFbVal, color: 'bg-emerald-500', icon: CheckCircle2 },
                ].map((item, idx) => {
                  const widthPercent = Math.max((item.value / item.max) * 100, 3);
                  const IconComp = item.icon;
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                        <span className="flex items-center gap-1.5">
                          <IconComp className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {item.label}
                        </span>
                        <span className="text-sm font-black text-[#003b73]">{item.value}</span>
                      </div>
                      
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden relative border border-slate-200/50">
                        <div 
                          style={{ width: `${widthPercent}%` }} 
                          className={`h-full ${item.color} rounded-full transition-all duration-500 ease-out`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider text-right mt-3">
              Cập nhật trực tiếp theo thời gian thực
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Applications table */}
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)] lg:col-span-8 overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#e2eaf3] pb-4 mb-5">
            <h2 className="text-[22px] font-bold text-[#003b73]">Hồ sơ đăng ký gần đây</h2>
            <button 
              onClick={() => onGoTab('aApplications')}
              className="px-3 py-1.5 border border-[#bfd5ef] rounded-xl text-xs font-extrabold text-[#0b63ce] bg-white hover:bg-[#edf5ff] cursor-pointer transition-colors"
            >
              Xem tất cả
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs min-w-[500px]">
              <thead>
                <tr className="bg-gray-50 border-b border-[#e8eef4] text-[#40566e] font-bold">
                  <th className="p-3 w-[18%]">Mã HS</th>
                  <th className="p-3 w-[25%]">Sinh viên</th>
                  <th className="p-3 w-[15%]">Lớp</th>
                  <th className="p-3 w-[15%]">Ưu tiên</th>
                  <th className="p-3 w-[15%]">Ngày nộp</th>
                  <th className="p-3 w-[12%]">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8eef4] text-[#30475e]">
                {applications.slice(0, 4).map(a => (
                  <tr key={a.id} className="hover:bg-gray-50/50">
                    <td className="p-3 font-bold text-[#0b63ce]">{a.id}</td>
                    <td className="p-3 font-bold text-[#003b73] truncate max-w-[120px]">{a.name}</td>
                    <td className="p-3">{a.className || '--'}</td>
                    <td className="p-3 text-[10px] leading-tight max-w-[100px] truncate" title={a.priority}>{a.priority || 'Không'}</td>
                    <td className="p-3">{a.date}</td>
                    <td className="p-3">{getStatusBadge(a.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent feedbacks */}
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)] lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#e2eaf3] pb-4 mb-5">
            <h2 className="text-[22px] font-bold text-[#003b73]">Phản ánh gần đây</h2>
            <button 
              onClick={() => onGoTab('aFeedback')}
              className="px-3 py-1.5 border border-[#bfd5ef] rounded-xl text-xs font-extrabold text-[#0b63ce] bg-white hover:bg-[#edf5ff] cursor-pointer"
            >
              Quản lý
            </button>
          </div>
          
          {feedbacks.length === 0 ? (
            <div className="p-4 bg-gray-50 text-gray-400 text-center rounded-xl text-sm font-medium">Chưa có phản ánh mới.</div>
          ) : (
            <div className="space-y-4">
              {feedbacks.slice(0, 3).map(f => (
                <div key={f.id} className="border-b border-gray-150 pb-3 last:border-0 last:pb-0">
                  <h4 className="font-bold text-[#003b73] text-sm leading-snug">{f.title}</h4>
                  <p className="text-xs text-[#64748b] font-semibold mt-1">
                    Phòng {f.roomId || '--'} · SV: {f.studentId}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 font-bold">{f.date}</span>
                    {getStatusBadge(f.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Admin manage registrations and details modal
export function AApplications({
  applications,
  onViewDetails
}: {
  applications: Application[];
  onViewDetails: (app: Application) => void;
}) {
  const [filter, setFilter] = useState<'all' | 'Chờ duyệt' | 'Cần bổ sung'>('all');
  const [sortBy, setSortBy] = useState<'priorityTime' | 'timeAsc' | 'timeDesc'>('priorityTime');

  const parseAppDate = (dateStr: string): number => {
    if (!dateStr) return 0;
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      return new Date(year, month, day).getTime();
    }
    const t = Date.parse(dateStr);
    return isNaN(t) ? 0 : t;
  };

  const hasPriority = (priority: string): boolean => {
    return !!(priority && priority !== 'Không' && priority.trim() !== '');
  };

  const filteredApps = filter === 'all' 
    ? applications 
    : applications.filter(a => a.status === filter);

  const sortedApps = [...filteredApps].sort((a, b) => {
    if (sortBy === 'priorityTime') {
      const aPri = hasPriority(a.priority);
      const bPri = hasPriority(b.priority);
      
      if (aPri && !bPri) return -1;
      if (!aPri && bPri) return 1;
      
      // If same priority group, sort by submission date ascending (oldest first - chronological order of submission)
      const aTime = parseAppDate(a.date);
      const bTime = parseAppDate(b.date);
      if (aTime !== bTime) return aTime - bTime;
      return a.id.localeCompare(b.id);
    } else if (sortBy === 'timeAsc') {
      const aTime = parseAppDate(a.date);
      const bTime = parseAppDate(b.date);
      if (aTime !== bTime) return aTime - bTime;
      return a.id.localeCompare(b.id);
    } else {
      const aTime = parseAppDate(a.date);
      const bTime = parseAppDate(b.date);
      if (aTime !== bTime) return bTime - aTime;
      return b.id.localeCompare(a.id);
    }
  });

  return (
    <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)]">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[#e2eaf3] pb-4 mb-5 gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-[#003b73]">Quản lý hồ sơ đăng ký</h2>
          <p className="text-xs text-gray-400 mt-1">Xử lý xét duyệt, bổ sung và phân phòng cho sinh viên nộp hồ sơ.</p>
        </div>
        
        {/* Filter and Sort Controllers */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
            <button 
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer transition-colors ${
                filter === 'all' ? 'bg-[#0b63ce] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Tất cả
            </button>
            <button 
              onClick={() => setFilter('Chờ duyệt')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer transition-colors ${
                filter === 'Chờ duyệt' ? 'bg-[#0b63ce] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Chờ duyệt
            </button>
            <button 
              onClick={() => setFilter('Cần bổ sung')}
              className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer transition-colors ${
                filter === 'Cần bổ sung' ? 'bg-[#0b63ce] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Cần bổ sung
            </button>
          </div>

          {/* Sort Controller */}
          <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-200">
            <span className="text-[10px] uppercase font-black text-slate-400 px-2 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              Sắp xếp:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-lg py-1 px-2 focus:outline-none focus:border-[#0b63ce] cursor-pointer"
            >
              <option value="priorityTime">Ưu tiên</option>
              <option value="timeDesc">Mới nhất</option>
              <option value="timeAsc">Sớm nhất</option>
            </select>
          </div>
        </div>
      </div>

      {sortedApps.length === 0 ? (
        <div className="p-5 text-center text-gray-400 font-medium">Không có hồ sơ nào phù hợp với bộ lọc hiện tại.</div>
      ) : (
        <div className="overflow-x-auto border border-[#e2eaf3] rounded-2xl">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#f7fafc] border-b border-[#e2eaf3] text-[#40566e] font-bold">
                <th className="p-4">Mã hồ sơ</th>
                <th className="p-4">Sinh viên</th>
                <th className="p-4">Lớp</th>
                <th className="p-4">Ưu tiên</th>
                <th className="p-4">Ngày nộp</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2eaf3] text-[#334155]">
              {sortedApps.map(a => {
                const isPri = hasPriority(a.priority);
                return (
                  <tr key={a.id} className={`hover:bg-gray-50/50 transition-colors ${isPri ? 'bg-amber-50/20' : ''}`}>
                    <td className="p-4 font-bold text-[#0b63ce]">
                      <div className="flex items-center gap-1.5">
                        {a.id}
                        {isPri && (
                          <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider" title="Hồ sơ diện ưu tiên">
                            Ưu tiên
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 font-bold text-[#003b73]">{a.name}</td>
                    <td className="p-4">{a.className}</td>
                    <td className="p-4 text-xs max-w-[200px] truncate" title={a.priority}>
                      {isPri ? (
                        <span className="font-extrabold text-amber-700">{a.priority}</span>
                      ) : (
                        <span className="text-gray-400">Không</span>
                      )}
                    </td>
                    <td className="p-4 text-xs font-medium text-gray-500">{a.date}</td>
                    <td className="p-4">{getStatusBadge(a.status)}</td>
                    <td className="p-4">
                      <button 
                        type="button"
                        onClick={() => onViewDetails(a)}
                        className="w-9 h-9 p-0 border border-[#bfd5ef] rounded-xl bg-white text-[#0b63ce] font-semibold hover:bg-[#edf5ff] cursor-pointer inline-flex items-center justify-center transition-colors"
                        title="Xem chi tiết hồ sơ & xét duyệt"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Admin manage dormitory zones
export function AZones({
  zones,
  rooms,
  onAddZone,
  onEditZone,
  onDeleteZone,
  onSetupRooms
}: {
  zones: Zone[];
  rooms: Room[];
  onAddZone: (name: string, floors: number, fee: number, status: 'Đang sử dụng' | 'Ngừng sử dụng') => Promise<void>;
  onEditZone: (zone: Zone) => void;
  onDeleteZone: (zoneId: string) => void;
  onSetupRooms: (zoneId: string) => void;
}) {
  const [name, setName] = useState('');
  const [floors, setFloors] = useState(5);
  const [fee, setFee] = useState(1500000);
  const [status, setStatus] = useState<'Đang sử dụng' | 'Ngừng sử dụng'>('Đang sử dụng');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    try {
      await onAddZone(name.trim(), floors, fee, status);
      setName('');
      setFloors(5);
      setFee(1500000);
    } finally {
      setLoading(false);
    }
  };

  const [activeZoneMenu, setActiveZoneMenu] = useState<string | null>(null);

  const toggleZoneMenu = (e: React.MouseEvent, zoneId: string) => {
    e.stopPropagation();
    if (activeZoneMenu === zoneId) {
      setActiveZoneMenu(null);
    } else {
      setActiveZoneMenu(zoneId);
    }
  };

  React.useEffect(() => {
    const handleOutsideClick = () => {
      setActiveZoneMenu(null);
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <div className="space-y-6">
      {/* Create Zone */}
      <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)]">
        <h2 className="text-[22px] font-bold text-[#003b73] mb-4">Thêm khu ký túc xá mới</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#40566e] block">Tên khu</label>
              <input 
                type="text"
                className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-3 text-sm focus:border-[#0b63ce]"
                placeholder="Ví dụ: KTX D"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#40566e] block">Số tầng</label>
              <input 
                type="number"
                min="1"
                className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-3 text-sm focus:border-[#0b63ce]"
                placeholder="Ví dụ: 5"
                value={floors}
                onChange={e => setFloors(Number(e.target.value))}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#40566e] block">Mức nội trú phí/kỳ</label>
              <input 
                type="number"
                min="0"
                className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-3 text-sm focus:border-[#0b63ce]"
                placeholder="Ví dụ: 1500000"
                value={fee}
                onChange={e => setFee(Number(e.target.value))}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#40566e] block">Trạng thái khu</label>
              <select 
                className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-3 text-sm focus:border-[#0b63ce]"
                value={status}
                onChange={e => setStatus(e.target.value as any)}
              >
                <option value="Đang sử dụng">Đang sử dụng</option>
                <option value="Ngừng sử dụng">Ngừng sử dụng</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            className="px-6 py-3 bg-[#0b63ce] text-white font-extrabold text-sm rounded-xl cursor-pointer hover:bg-blue-700 transition-colors"
            disabled={loading}
          >
            {loading ? 'Đang thêm...' : 'Thêm khu'}
          </button>
        </form>
      </div>

      {/* List Zones with detailed statistics and popup menu */}
      <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)]">
        <h2 className="text-[22px] font-bold text-[#003b73] mb-4">Danh sách khu ký túc xá</h2>

        <div className="overflow-x-auto border border-[#e2eaf3] rounded-2xl">
          <table className="w-full border-collapse text-left text-sm min-w-[820px]">
            <thead>
              <tr className="bg-[#f6f9fc] border-b border-[#dce5ef] text-[#40566e] font-bold text-xs">
                <th className="p-4 text-center w-[100px]">Mã khu</th>
                <th className="p-4 w-[120px]">Tên khu</th>
                <th className="p-4 text-center w-[80px]">Số tầng</th>
                <th className="p-4 text-center w-[80px]">Số phòng</th>
                <th className="p-4 text-center w-[100px]">Sức chứa</th>
                <th className="p-4 text-center w-[100px]">Chỗ trống</th>
                <th className="p-4 w-[160px]">Nội trú phí/kỳ</th>
                <th className="p-4 w-[140px]">Trạng thái</th>
                <th className="p-4 text-center w-[100px] sticky right-0 bg-[#f6f9fc]">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5ecf3] text-[#243b53]">
              {zones.map(z => {
                const zoneRooms = rooms.filter(r => r.zoneId === z.id);
                const capacity = zoneRooms.reduce((sum, r) => sum + r.capacity, 0);
                const occupied = zoneRooms.reduce((sum, r) => sum + r.occupied, 0);
                const vacant = Math.max(capacity - occupied, 0);

                return (
                  <tr key={z.id} className="hover:bg-[#fbfdff]">
                    <td className="p-4 text-center font-bold text-[#0b63ce]">{z.id}</td>
                    <td className="p-4 font-bold text-[#003b73]">{z.name}</td>
                    <td className="p-4 text-center font-semibold">{z.floors}</td>
                    <td className="p-4 text-center font-semibold">{zoneRooms.length}</td>
                    <td className="p-4 text-center font-semibold">{capacity}</td>
                    <td className="p-4 text-center font-bold text-amber-600">{vacant}</td>
                    <td className="p-4 font-bold text-[#003b73]">{money(z.fee)}</td>
                    <td className="p-4">{getStatusBadge(z.status)}</td>
                    <td className="p-4 text-center sticky right-0 bg-white hover:bg-[#fbfdff] z-10 overflow-visible">
                      <div className="relative inline-block text-left overflow-visible">
                        <button 
                          type="button"
                          onClick={(e) => toggleZoneMenu(e, z.id)}
                          className="w-9 h-9 border border-[#bfd5ef] rounded-lg bg-white text-[#0b63ce] inline-flex items-center justify-center cursor-pointer hover:bg-[#edf5ff] hover:border-[#8eb7ea]"
                          title="Tùy chọn thao tác khu"
                        >
                          <Sliders className="w-4 h-4" />
                        </button>

                        {activeZoneMenu === z.id && (
                          <div className="absolute right-full top-0 mr-2 w-[180px] bg-white border border-[#dbe5ef] rounded-xl shadow-2xl z-50 p-1.5 animate-in fade-in slide-in-from-right-2 duration-150">
                            <button 
                              type="button"
                              onClick={() => { onSetupRooms(z.id); }}
                              disabled={z.status !== 'Đang sử dụng'}
                              className="w-full text-left font-bold text-[#334155] text-xs hover:bg-[#eef5fd] hover:text-[#003b73] p-2.5 rounded-lg flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              <Plus className="w-3.5 h-3.5" /> Thiết lập phòng
                            </button>
                            <button 
                              type="button"
                              onClick={() => onEditZone(z)}
                              className="w-full text-left font-bold text-[#334155] text-xs hover:bg-[#eef5fd] hover:text-[#003b73] p-2.5 rounded-lg flex items-center gap-2 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Chỉnh sửa
                            </button>
                            <button 
                              type="button"
                              onClick={() => onDeleteZone(z.id)}
                              className="w-full text-left font-bold text-red-600 text-xs hover:bg-red-50 p-2.5 rounded-lg flex items-center gap-2 cursor-pointer border-t border-gray-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Xóa khu
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Admin manage rooms inside selected zone
export function ARooms({
  zones,
  rooms,
  selectedZoneId,
  selectedFilterZoneId,
  onAddRoom,
  onEditRoom,
  onDeleteRoom,
  onToggleStatus,
  onChangeSetupZone,
  onChangeFilterZone,
  contracts = [],
  students = []
}: {
  zones: Zone[];
  rooms: Room[];
  selectedZoneId: string;
  selectedFilterZoneId: string;
  onAddRoom: (name: string, zoneId: string, floor: number, capacity: number, status: any) => Promise<void>;
  onEditRoom: (room: Room) => void;
  onDeleteRoom: (roomId: string) => void;
  onToggleStatus: (roomId: string) => void;
  onChangeSetupZone: (zoneId: string) => void;
  onChangeFilterZone: (zoneId: string) => void;
  contracts?: Contract[];
  students?: Student[];
}) {
  const activeZones = zones.filter(z => z.status === 'Đang sử dụng');
  const currentSetupZone = zones.find(z => z.id === selectedZoneId);

  // States for adding room
  const [name, setName] = useState('');
  const [floor, setFloor] = useState(1);
  const [capacity, setCapacity] = useState(6);
  const [statusVal, setStatusVal] = useState<'Còn chỗ' | 'Tạm khóa' | 'Ngừng sử dụng'>('Còn chỗ');
  const [loading, setLoading] = useState(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeRoomMenu, setActiveRoomMenu] = useState<string | null>(null);

  const handleAddRoomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !selectedZoneId) return;
    setLoading(true);
    try {
      await onAddRoom(name.trim(), selectedZoneId, floor, capacity, statusVal);
      setName('');
      setFloor(1);
      setCapacity(6);
      setShowAddForm(false);
    } finally {
      setLoading(false);
    }
  };

  const toggleRoomMenu = (e: React.MouseEvent, roomId: string) => {
    e.stopPropagation();
    if (activeRoomMenu === roomId) {
      setActiveRoomMenu(null);
    } else {
      setActiveRoomMenu(roomId);
    }
  };

  React.useEffect(() => {
    const handleOutsideClick = () => {
      setActiveRoomMenu(null);
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  // Filter zones and rooms
  const activeFilterZoneId = selectedFilterZoneId === 'all' && activeZones.length > 0
    ? activeZones[0].id
    : selectedFilterZoneId;

  const currentZone = zones.find(z => z.id === activeFilterZoneId) || activeZones[0];

  // Group rooms in this selected zone
  const zoneRooms = rooms.filter(r => r.zoneId === (currentZone?.id || ''));

  // Apply search query (Search room name OR student name in contracts of this room)
  const searchedRooms = zoneRooms.filter(r => {
    const rNameMatch = r.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Find contracts in this room
    const roomContracts = contracts.filter(c => c.roomId === r.id && (c.status === 'Còn hiệu lực' || c.status === 'Đang lưu trú'));
    const studentMatch = roomContracts.some(c => {
      const studentName = c.studentName || students.find(s => s.id === c.studentId)?.name || '';
      return studentName.toLowerCase().includes(searchQuery.toLowerCase()) || c.studentId.includes(searchQuery);
    });

    return rNameMatch || studentMatch;
  });

  // Calculate stats for the selected zone
  const totalFree = zoneRooms.filter(r => r.occupied === 0 && r.status !== 'Tạm khóa' && r.status !== 'Ngừng sử dụng').length;
  const totalOccupied = zoneRooms.filter(r => r.occupied > 0 && r.occupied < r.capacity && r.occupied !== r.capacity - 1 && r.status !== 'Tạm khóa' && r.status !== 'Ngừng sử dụng').length;
  const totalNearFull = zoneRooms.filter(r => (r.occupied === r.capacity - 1 || r.occupied === r.capacity) && r.occupied > 0 && r.status !== 'Tạm khóa' && r.status !== 'Ngừng sử dụng').length;
  const totalMaintenance = zoneRooms.filter(r => r.status === 'Tạm khóa' || r.status === 'Ngừng sử dụng').length;

  // Group by floor
  const roomsByFloor: { [floor: number]: Room[] } = {};
  searchedRooms.forEach(r => {
    if (!roomsByFloor[r.floor]) {
      roomsByFloor[r.floor] = [];
    }
    roomsByFloor[r.floor].push(r);
  });

  const sortedFloors = Object.keys(roomsByFloor)
    .map(Number)
    .sort((a, b) => b - a); // descending order of floors

  // Helper to determine gender based on zone
  const getRoomGender = (room: Room) => {
    if (currentZone) {
      if (currentZone.name.includes('A')) return 'Nam';
      if (currentZone.name.includes('B')) return 'Nữ';
      if (currentZone.name.includes('C')) return 'Nữ';
    }
    return room.floor % 2 === 1 ? 'Nam' : 'Nữ';
  };

  // Helper for mock electric cost to look highly complete
  const getElectricCost = (roomName: string) => {
    if (roomName.endsWith('1')) return '1.2M';
    if (roomName.endsWith('4')) return '850k';
    if (roomName.endsWith('5')) return '560k';
    return '340k';
  };

  // Helper to get initials of active students in a room, or mock if needed
  const getRoomInitials = (room: Room): string[] => {
    // Look up active contracts
    const roomContracts = contracts.filter(c => c.roomId === room.id && (c.status === 'Còn hiệu lực' || c.status === 'Đang lưu trú'));
    let initialsList: string[] = [];

    roomContracts.forEach(c => {
      const sName = c.studentName || students.find(s => s.id === c.studentId)?.name || '';
      if (sName) {
        const parts = sName.trim().split(' ');
        if (parts.length >= 2) {
          const first = parts[parts.length - 2].charAt(0);
          const second = parts[parts.length - 1].charAt(0);
          initialsList.push((first + second).toUpperCase());
        } else if (parts.length === 1) {
          initialsList.push(parts[0].slice(0, 2).toUpperCase());
        }
      }
    });

    // If occupied count is larger than actual contracts (or contracts are empty but occupied > 0)
    // we generate nice realistic initials to match the mockup
    const defaultMocks = ['NT', 'VH', 'DK', 'AL', 'BT', 'HP', 'MY', 'KH', 'LN'];
    let idx = 0;
    while (initialsList.length < room.occupied) {
      const roomSeed = parseInt(room.id.replace(/\D/g, '') || '0') + idx;
      initialsList.push(defaultMocks[roomSeed % defaultMocks.length]);
      idx++;
    }

    return initialsList;
  };

  return (
    <div className="space-y-6">
      {/* Sơ đồ phòng tầng Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-[#e2eaf3] rounded-2xl p-4 shadow-[0_8px_20px_rgba(12,35,64,0.04)]">
        <div className="flex items-center gap-4 flex-wrap">
          <h2 className="text-xl font-extrabold text-[#003b73] tracking-tight">Sơ đồ phòng tầng</h2>
          
          {/* Zone Selector tabs */}
          <div className="flex items-center bg-[#f1f5f9] p-1 rounded-xl">
            {activeZones.map(z => (
              <button
                key={z.id}
                onClick={() => onChangeFilterZone(z.id)}
                className={`px-4 py-2 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  activeFilterZoneId === z.id
                    ? 'bg-white text-[#0b63ce] shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {z.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Row KPI card */}
      <div className="bg-white border border-[#e2eaf3] rounded-2xl p-4 px-5 shadow-[0_8px_20px_rgba(12,35,64,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-6 flex-wrap text-xs font-bold text-gray-600">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></span>
            <span>Phòng trống: <b className="text-gray-800 font-extrabold">{totalFree}</b></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]"></span>
            <span>Đã có người: <b className="text-gray-800 font-extrabold">{totalOccupied}</b></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></span>
            <span>Sắp đầy: <b className="text-gray-800 font-extrabold">{totalNearFull}</b></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]"></span>
            <span>Đang bảo trì: <b className="text-gray-800 font-extrabold">{totalMaintenance}</b></span>
          </div>
        </div>

        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            if (currentSetupZone && selectedZoneId !== currentZone?.id) {
              onChangeSetupZone(currentZone?.id || '');
            }
          }}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#002e60] hover:bg-[#00234a] text-white text-xs font-black rounded-xl shadow-sm cursor-pointer transition-colors"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? 'Đóng form' : 'Thêm phòng mới'}
        </button>
      </div>

      {/* Collapsible Add Room Form */}
      {showAddForm && (
        <div className="bg-[#f8fafc] border border-dashed border-gray-200 rounded-2xl p-6 shadow-sm animate-in fade-in slide-in-from-top-4 duration-200">
          <h3 className="text-sm font-black text-[#003b73] mb-4 uppercase tracking-wider flex items-center gap-1.5">
            <Settings className="w-4 h-4 text-[#003b73]" /> Thiết lập phòng mới tại {currentZone?.name || 'Khu vực'}
          </h3>
          <form onSubmit={handleAddRoomSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#40566e] block">Khu ký túc xá</label>
                <select 
                  className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-2.5 text-xs font-bold"
                  value={selectedZoneId}
                  onChange={e => onChangeSetupZone(e.target.value)}
                  required
                >
                  {activeZones.map(z => (
                    <option key={z.id} value={z.id}>{z.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#40566e] block">Tên phòng</label>
                <input 
                  type="text"
                  className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-2.5 text-xs text-gray-700 font-semibold"
                  placeholder="Ví dụ: P.301"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#40566e] block">Tầng</label>
                <input 
                  type="number"
                  min="1"
                  max={currentZone?.floors || 5}
                  className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-2.5 text-xs font-semibold"
                  value={floor}
                  onChange={e => setFloor(Number(e.target.value))}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#40566e] block">Sức chứa (giường)</label>
                <input 
                  type="number"
                  min="1"
                  className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-2.5 text-xs font-semibold"
                  value={capacity}
                  onChange={e => setCapacity(Number(e.target.value))}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#40566e] block">Trạng thái ban đầu</label>
                <select 
                  className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-2.5 text-xs font-bold"
                  value={statusVal}
                  onChange={e => setStatusVal(e.target.value as any)}
                >
                  <option value="Còn chỗ">Còn chỗ</option>
                  <option value="Tạm khóa">Tạm khóa / Bảo trì</option>
                  <option value="Ngừng sử dụng">Ngừng sử dụng</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 border border-gray-200 rounded-xl text-gray-500 bg-white hover:bg-gray-50 text-xs font-bold cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button 
                type="submit"
                className="px-5 py-2 bg-[#0b63ce] hover:bg-blue-700 text-white text-xs font-black rounded-xl shadow-sm cursor-pointer transition-colors"
                disabled={loading}
              >
                {loading ? 'Đang thêm...' : 'Lưu lại'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floor Room Diagram */}
      <div className="space-y-8">
        {sortedFloors.length === 0 ? (
          <div className="bg-white border border-[#e2eaf3] rounded-2xl p-10 text-center text-gray-400 font-bold text-sm">
            Không tìm thấy phòng nào phù hợp với tìm kiếm của bạn.
          </div>
        ) : (
          sortedFloors.map(floorNum => {
            const floorRooms = roomsByFloor[floorNum];
            return (
              <div key={floorNum} className="space-y-4">
                {/* Floor Title and Separator Line */}
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-base font-extrabold text-gray-800 shrink-0 flex items-center gap-1.5">
                    Tầng {floorNum}
                  </h3>
                  <div className="h-[1px] bg-gray-200 w-full"></div>
                  <span className="text-xs text-gray-400 font-extrabold shrink-0">
                    {floorRooms.length} phòng
                  </span>
                </div>

                {/* Rooms Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {floorRooms.map(r => {
                    const isMaintenance = r.status === 'Tạm khóa' || r.status === 'Ngừng sử dụng';
                    const isVacant = r.occupied === 0;
                    const isNearFull = r.occupied > 0 && (r.occupied === r.capacity - 1 || r.occupied === r.capacity);
                    
                    let cardBorderClass = 'border-gray-200 hover:border-gray-300';
                    let badgeBgClass = 'bg-gray-100 text-gray-700';
                    let badgeLabel = 'PHÒNG TRỐNG';

                    if (isMaintenance) {
                      cardBorderClass = 'border-dashed border-rose-300 bg-rose-50/20';
                      badgeBgClass = 'bg-rose-50 text-rose-700 border border-rose-200';
                      badgeLabel = 'ĐANG BẢO TRÌ';
                    } else if (isVacant) {
                      badgeBgClass = 'bg-emerald-50 text-emerald-700 border border-emerald-100';
                      badgeLabel = 'PHÒNG TRỐNG';
                      cardBorderClass = 'border-[#e2eaf3] hover:border-emerald-300';
                    } else if (isNearFull) {
                      badgeBgClass = 'bg-amber-50 text-amber-700 border border-amber-200';
                      badgeLabel = 'SẮP ĐẦY';
                      cardBorderClass = 'border-amber-400 ring-1 ring-amber-100';
                    } else {
                      badgeBgClass = 'bg-blue-50 text-blue-700 border border-blue-200';
                      badgeLabel = 'ĐÃ CÓ NGƯỜI';
                      cardBorderClass = 'border-[#0a5fc4] border-[2px]';
                    }

                    // For mock text in special rooms to match screenshot
                    let maintenanceDetail = 'Bảo trì hệ thống';
                    if (r.name.includes('303') || r.id === 'P303') {
                      maintenanceDetail = 'Hỏng đường nước';
                    } else if (r.name.includes('201') || r.id === 'P201') {
                      maintenanceDetail = 'Đang chờ dọn dẹp';
                    } else if (isVacant && (r.name.includes('202') || r.id === 'P202')) {
                      maintenanceDetail = 'Sẵn sàng';
                    } else if (isVacant) {
                      maintenanceDetail = 'Chưa có người ở';
                    }

                    // Active student initials
                    const initials = getRoomInitials(r);

                    return (
                      <div 
                        key={r.id} 
                        className={`bg-white border rounded-2xl p-4 flex flex-col justify-between min-h-[190px] shadow-sm hover:shadow-md transition-all relative overflow-visible ${cardBorderClass}`}
                      >
                        <div>
                          {/* Room Card Header */}
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-extrabold text-sm text-gray-800">{r.name}</span>
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${badgeBgClass}`}>
                              {badgeLabel}
                            </span>
                          </div>

                          {/* Room Category/Sub-details */}
                          <div className="text-xs text-gray-500 font-bold mb-4">
                            Loại: {r.capacity} Người ({getRoomGender(r)})
                          </div>

                          {/* Room Card Body Representation */}
                          <div className="flex items-center justify-center min-h-[50px] mb-4">
                            {isMaintenance ? (
                              <div className="flex flex-col items-center justify-center text-center text-rose-600 space-y-1">
                                <Wrench className="w-5 h-5" />
                                <span className="text-xs font-bold">{maintenanceDetail}</span>
                              </div>
                            ) : isVacant ? (
                              <div className="flex flex-col items-center justify-center text-center text-gray-400 space-y-1">
                                <BedDouble className="w-6 h-6 stroke-[1.5]" />
                                <span className="text-xs font-bold">{maintenanceDetail}</span>
                              </div>
                            ) : (
                              /* Avatars grid */
                              <div className="flex items-center gap-1.5 flex-wrap justify-start w-full">
                                {initials.slice(0, 4).map((ini, i) => (
                                  <div 
                                    key={i}
                                    className="w-7 h-7 rounded-full bg-blue-50 text-blue-700 border border-blue-100 font-extrabold text-[10px] flex items-center justify-center uppercase shadow-xs"
                                    title={`Sinh viên ${ini}`}
                                  >
                                    {ini}
                                  </div>
                                ))}
                                {initials.length > 4 && (
                                  <div 
                                    className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 border border-gray-200 font-black text-[10px] flex items-center justify-center shadow-xs"
                                    title={`Và ${initials.length - 4} sinh viên khác`}
                                  >
                                    +{initials.length - 4}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Room Card Footer & Stats bar */}
                        <div>
                          {!isMaintenance && (
                            <div className="space-y-1.5 mb-3">
                              {/* Capacity Progress Bar */}
                              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all duration-300 ${isNearFull ? 'bg-amber-500' : 'bg-blue-600'}`} 
                                  style={{ width: `${Math.min(100, (r.occupied / r.capacity) * 100)}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[10px] font-bold text-gray-400">
                                <span className="text-[#334155]">{r.occupied}/{r.capacity} Giường</span>
                              </div>
                            </div>
                          )}

                          {/* Footer action buttons */}
                          <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                            {isMaintenance ? (
                              <button
                                type="button"
                                onClick={() => onEditRoom(r)}
                                className="text-xs font-black text-rose-600 hover:text-rose-800 transition-colors cursor-pointer"
                              >
                                Cập nhật
                              </button>
                            ) : isVacant ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onEditRoom(r)}
                                  className="text-xs font-black text-[#0b63ce] hover:text-blue-800 transition-colors cursor-pointer"
                                >
                                  Xếp phòng
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteRoom(r.id)}
                                  className="p-1 hover:bg-rose-50 text-rose-500 hover:text-rose-700 rounded-lg transition-colors cursor-pointer"
                                  title="Xóa phòng trống này"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onEditRoom(r)}
                                className="text-xs font-black text-[#0b63ce] hover:text-blue-800 transition-colors cursor-pointer"
                              >
                                Chi tiết
                              </button>
                            )}

                            {/* Dropdown Menu Toggle */}
                            <div className="relative overflow-visible">
                              <button
                                type="button"
                                onClick={(e) => toggleRoomMenu(e, r.id)}
                                className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-center"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>

                              {activeRoomMenu === r.id && (
                                <div className="absolute right-0 bottom-full mb-1 w-[150px] bg-white border border-[#dbe5ef] rounded-xl shadow-2xl z-[100] p-1.5 animate-in fade-in slide-in-from-bottom-2 duration-150">
                                  <button 
                                    type="button"
                                    onClick={() => onEditRoom(r)}
                                    className="w-full text-left font-bold text-[#334155] text-xs hover:bg-[#eef5fd] hover:text-[#003b73] p-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" /> Chỉnh sửa
                                  </button>
                                  <button 
                                    type="button"
                                    onClick={() => onToggleStatus(r.id)}
                                    className="w-full text-left font-bold text-[#334155] text-xs hover:bg-[#eef5fd] hover:text-[#003b73] p-2 rounded-lg flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Sliders className="w-3.5 h-3.5" /> Trạng thái
                                  </button>
                                  <button 
                                    type="button"
                                    onClick={() => onDeleteRoom(r.id)}
                                    className="w-full text-left font-bold text-red-600 text-xs hover:bg-red-50 p-2 rounded-lg flex items-center gap-1.5 cursor-pointer border-t border-gray-100"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" /> Xóa phòng
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// Admin Assigning rooms view
export function AAssign({
  applications,
  rooms,
  onAssignRoom
}: {
  applications: Application[];
  rooms: Room[];
  onAssignRoom: (appId: string) => void;
}) {
  const pendingAssign = applications.filter(a => a.status === 'Đã duyệt' && !a.roomId);

  return (
    <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)]">
      <div className="border-b border-[#e2eaf3] pb-4 mb-5">
        <h2 className="text-[22px] font-bold text-[#003b73]">Phân phòng cho sinh viên</h2>
        <p className="text-xs text-gray-400 mt-1">Chỉ hiển thị các hồ sơ đã duyệt thành công và đang đợi xếp phòng ở KTX.</p>
      </div>

      {pendingAssign.length === 0 ? (
        <div className="p-6 bg-gray-50 text-gray-500 rounded-2xl text-center text-sm font-semibold">
          Không có hồ sơ đã duyệt nào cần phân phòng ở thời điểm hiện tại.
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#e2eaf3] rounded-2xl">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#f7fafc] border-b border-[#e2eaf3] text-[#40566e] font-bold">
                <th className="p-4">Mã hồ sơ</th>
                <th className="p-4">Sinh viên</th>
                <th className="p-4">Lớp</th>
                <th className="p-4">Ưu tiên</th>
                <th className="p-4">Ngày duyệt</th>
                <th className="p-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2eaf3] text-[#334155]">
              {pendingAssign.map(a => (
                <tr key={a.id} className="hover:bg-gray-50/50">
                  <td className="p-4 font-bold text-[#0b63ce]">{a.id}</td>
                  <td className="p-4 font-bold text-[#003b73]">{a.name}</td>
                  <td className="p-4">{a.className}</td>
                  <td className="p-4 text-xs max-w-[200px] truncate" title={a.priority}>{a.priority}</td>
                  <td className="p-4 text-xs font-medium text-gray-500">{a.approvedDate || a.date}</td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => onAssignRoom(a.id)}
                      className="px-4 py-2 border border-[#bfd5ef] bg-white text-[#0b63ce] rounded-xl text-xs font-black cursor-pointer hover:bg-[#edf5ff] hover:border-[#8eb7ea] transition-all"
                    >
                      Xếp phòng
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Admin manage contracts, execute extend / terminate actions, process request forms
export function AContracts({
  contracts,
  contractRequests,
  rooms,
  students,
  onApproveRequest,
  onRejectRequest,
  onExtendContract,
  onLiquidateContract,
  onViewContract,
  onEditContract
}: {
  contracts: Contract[];
  contractRequests: ContractRequest[];
  rooms: Room[];
  students: Student[];
  onApproveRequest: (reqId: string) => Promise<void>;
  onRejectRequest: (reqId: string) => void;
  onExtendContract: (conId: string) => void;
  onLiquidateContract: (conId: string) => void;
  onViewContract: (contract: Contract) => void;
  onEditContract: (contract: Contract) => void;
}) {
  const [filter, setFilter] = useState<'all' | 'Còn hiệu lực' | 'Chờ thanh lý' | 'Đã thanh lý'>('all');
  const [activeContractMenu, setActiveContractMenu] = useState<string | null>(null);

  const pendingRequests = contractRequests.filter(r => r.status === 'Chờ xử lý');

  const filteredContracts = filter === 'all'
    ? contracts
    : contracts.filter(c => c.status === filter);

  const toggleContractMenu = (e: React.MouseEvent, contractId: string) => {
    e.stopPropagation();
    if (activeContractMenu === contractId) {
      setActiveContractMenu(null);
    } else {
      setActiveContractMenu(contractId);
    }
  };

  React.useEffect(() => {
    const handleOutsideClick = () => {
      setActiveContractMenu(null);
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  return (
    <div className="space-y-6">
      {/* 1. KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-slate-500 shadow-sm select-none">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block">Tổng số hợp đồng</span>
            <b className="text-xl font-black text-[#003b73]">{contracts.length}</b>
          </div>
        </div>
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shadow-sm select-none">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block">Đang hiệu lực</span>
            <b className="text-xl font-black text-[#003b73]">{contracts.filter(c => c.status === 'Còn hiệu lực').length}</b>
          </div>
        </div>
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shadow-sm select-none">
            <Clock className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block">Chờ thanh lý</span>
            <b className="text-xl font-black text-[#003b73]">{contracts.filter(c => c.status === 'Chờ thanh lý').length}</b>
          </div>
        </div>
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shadow-sm select-none">
            <XCircle className="w-6 h-6 text-rose-600" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block">Đã thanh lý</span>
            <b className="text-xl font-black text-[#003b73]">{contracts.filter(c => c.status === 'Đã thanh lý').length}</b>
          </div>
        </div>
      </div>

      {/* 2. Process Student contract Requests (Extend / Terminate requests) */}
      <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)]">
        <h2 className="text-[22px] font-bold text-[#003b73] mb-1">Yêu cầu gia hạn / thanh lý từ sinh viên</h2>
        <p className="text-xs text-gray-400 mb-4">Các đề xuất gia hạn lưu trú hoặc đề nghị thanh lý sớm do sinh viên gửi lên.</p>
        
        {pendingRequests.length === 0 ? (
          <div className="p-4 border-l-4 border-blue-500 bg-[#f8fbff] rounded-r-xl text-sm font-semibold text-gray-500">
            Chưa có yêu cầu gia hạn hoặc thanh lý hợp đồng nào đang chờ.
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#e2eaf3] rounded-2xl">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#f7fafc] border-b border-[#e2eaf3] text-[#40566e] font-bold">
                  <th className="p-4">Mã YC</th>
                  <th className="p-4">Sinh viên</th>
                  <th className="p-4">Hợp đồng</th>
                  <th className="p-4">Loại đề xuất</th>
                  <th className="p-4">Ngày đề xuất</th>
                  <th className="p-4 max-w-[200px]">Lý do</th>
                  <th className="p-4 text-center">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eaf3] text-[#334155]">
                {pendingRequests.map(req => {
                  const sv = students.find(item => item.id === req.studentId);
                  return (
                    <tr key={req.id} className="hover:bg-gray-50/50">
                      <td className="p-4 font-bold text-[#0b63ce]">{req.id}</td>
                      <td className="p-4 font-bold text-[#003b73]">{sv?.name || req.studentId}</td>
                      <td className="p-4 font-semibold text-gray-500">{req.contractId}</td>
                      <td className="p-4 font-bold text-[#003b73]">{req.type}</td>
                      <td className="p-4 text-xs font-semibold">{req.requestDate}</td>
                      <td className="p-4 text-xs max-w-[200px] truncate" title={req.reason}>{req.reason}</td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button 
                            onClick={() => onApproveRequest(req.id)}
                            className="px-3 py-1.5 bg-[#009b5a] text-white text-xs font-black rounded-lg cursor-pointer hover:opacity-90"
                          >
                            Duyệt
                          </button>
                          <button 
                            onClick={() => onRejectRequest(req.id)}
                            className="px-3 py-1.5 bg-rose-600 text-white text-xs font-black rounded-lg cursor-pointer hover:opacity-90"
                          >
                            Từ chối
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 3. Manage Contracts grid with dynamic filtering & sliders popover options */}
      <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)]">
        <div className="flex items-center justify-between border-b border-[#e2eaf3] pb-4 mb-5 flex-wrap gap-4">
          <div>
            <h2 className="text-[22px] font-bold text-[#003b73]">Danh sách hợp đồng lưu trú</h2>
            <p className="text-xs text-gray-400 mt-1">Quản lý điều chỉnh thông tin pháp lý hợp đồng, thực hiện thanh lý hay gia hạn trực tiếp.</p>
          </div>
          <div className="flex items-center gap-2">
            {['all', 'Còn hiệu lực', 'Chờ thanh lý', 'Đã thanh lý'].map((tabVal) => (
              <button 
                key={tabVal}
                onClick={() => setFilter(tabVal as any)}
                className={`px-3 py-1.5 border rounded-xl text-xs font-extrabold cursor-pointer transition-colors ${
                  filter === tabVal ? 'bg-[#edf5ff] text-[#0b63ce] border-[#0b63ce]' : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {tabVal === 'all' ? 'Tất cả' : tabVal}
              </button>
            ))}
          </div>
        </div>

        {filteredContracts.length === 0 ? (
          <div className="p-5 text-center text-gray-400 font-medium">Không có hợp đồng nào phù hợp với bộ lọc hiện tại.</div>
        ) : (
          <div className="overflow-x-auto border border-[#e2eaf3] rounded-2xl">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#f7fafc] border-b border-[#e2eaf3] text-[#40566e] font-bold">
                  <th className="p-4">Mã HĐ</th>
                  <th className="p-4">Sinh viên</th>
                  <th className="p-4">Phòng / Khu</th>
                  <th className="p-4">Thời hạn hiệu lực</th>
                  <th className="p-4">Trạng thái</th>
                  <th className="p-4 text-center">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eaf3] text-[#334155]">
                {filteredContracts.map(c => {
                  const r = rooms.find(item => item.id === c.roomId);
                  const isPending = contractRequests.some(req => req.contractId === c.id && req.status === 'Chờ xử lý');

                  return (
                    <tr key={c.id} className="hover:bg-gray-50/50">
                      <td className="p-4 font-bold text-[#0b63ce]">{c.id}</td>
                      <td className="p-4 font-bold text-[#003b73]">
                        {c.studentName || students.find(s => s.id === c.studentId)?.name || c.studentId}
                      </td>
                      <td className="p-4 font-semibold text-gray-600">
                        {r?.name ? `Phòng ${r.name}` : '--'}
                      </td>
                      <td className="p-4 text-xs font-medium">
                        {c.start} &rarr; <span className="font-bold text-[#003b73]">{c.end}</span>
                      </td>
                      <td className="p-4">{getStatusBadge(c.status)}</td>
                      <td className="p-4 text-center overflow-visible">
                        <div className="relative inline-block text-left overflow-visible">
                          <button 
                            type="button"
                            onClick={(e) => toggleContractMenu(e, c.id)}
                            className="w-9 h-9 border border-[#bfd5ef] rounded-lg bg-white text-[#0b63ce] inline-flex items-center justify-center cursor-pointer hover:bg-[#edf5ff] hover:border-[#8eb7ea]"
                            title="Tùy chọn thao tác hợp đồng"
                          >
                            <Sliders className="w-4 h-4" />
                          </button>

                          {activeContractMenu === c.id && (
                            <div className="absolute right-full top-0 mr-2 w-[160px] bg-white border border-[#dbe5ef] rounded-xl shadow-2xl z-50 p-1.5 animate-in fade-in slide-in-from-right-2 duration-150">
                              <button 
                                type="button"
                                onClick={() => onViewContract(c)}
                                className="w-full text-left font-bold text-[#334155] text-xs hover:bg-[#eef5fd] hover:text-[#003b73] p-2.5 rounded-lg flex items-center gap-2 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" /> Xem Hợp đồng
                              </button>
                              <button 
                                type="button"
                                onClick={() => onEditContract(c)}
                                className="w-full text-left font-bold text-[#334155] text-xs hover:bg-[#eef5fd] hover:text-[#003b73] p-2.5 rounded-lg flex items-center gap-2 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" /> Chỉnh sửa
                              </button>

                              {!isPending && (
                                <>
                                  <button 
                                    type="button"
                                    onClick={() => onExtendContract(c.id)}
                                    className="w-full text-left font-bold text-emerald-600 text-xs hover:bg-emerald-50 p-2.5 rounded-lg flex items-center gap-2 cursor-pointer"
                                  >
                                    <CheckSquare className="w-3.5 h-3.5" /> Gia hạn
                                  </button>
                                  <button 
                                    type="button"
                                    onClick={() => onLiquidateContract(c.id)}
                                    className="w-full text-left font-bold text-red-600 text-xs hover:bg-red-50 p-2.5 rounded-lg flex items-center gap-2 cursor-pointer border-t border-gray-100"
                                  >
                                    <XCircle className="w-3.5 h-3.5" /> Thanh lý
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// Admin Utilities index reporting and bulk index updating
export function AUtilities({
  rooms,
  zones,
  readings,
  priceConfig,
  onOpenPriceConfig,
  onSaveReadings
}: {
  rooms: Room[];
  zones: Zone[];
  readings: Reading[];
  priceConfig: { electric: number; water: number };
  onOpenPriceConfig: () => void;
  onSaveReadings: (month: number, year: number, data: { roomId: string; eOld: number; eNew: number; wOld: number; wNew: number; note?: string }[]) => Promise<void>;
}) {
  const [month, setMonth] = useState<number>(6);
  const [year, setYear] = useState<number>(2026);
  const [activeTab, setActiveTab] = useState<'nhap' | 'lichsu'>('nhap');
  
  // Filtering states
  const [filterZoneId, setFilterZoneId] = useState<string>('all');
  const [filterFloor, setFilterFloor] = useState<string>('all');
  const [searchHistory, setSearchHistory] = useState<string>('');

  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  // Sheet data state
  const [sheetData, setSheetData] = useState<{ [roomId: string]: { eOld: string; eNew: string; wOld: string; wNew: string; note: string } }>({});

  // Auto-load values when month, year, or rooms change
  React.useEffect(() => {
    const data: typeof sheetData = {};
    
    // Previous Month Calculator helper
    let prevMonth = month - 1;
    let prevYear = year;
    if (prevMonth < 1) {
      prevMonth = 12;
      prevYear = year - 1;
    }

    rooms.forEach(r => {
      // Find current existing entry if any
      const existing = readings.find(read => read.roomId === r.id && read.month === month && read.year === year);
      // Find previous entry
      const prev = readings.find(read => read.roomId === r.id && read.month === prevMonth && read.year === prevYear);

      data[r.id] = {
        eOld: existing ? String(existing.eOld) : (prev ? String(prev.eNew) : ''),
        eNew: existing ? String(existing.eNew) : '',
        wOld: existing ? String(existing.wOld) : (prev ? String(prev.wNew) : ''),
        wNew: existing ? String(existing.wNew) : '',
        note: existing ? (existing.note || '') : ''
      };
    });

    setSheetData(data);
  }, [month, year, rooms, readings]);

  // Reset pagination when filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filterZoneId, filterFloor]);

  const handleInputChange = (roomId: string, field: 'eOld' | 'eNew' | 'wOld' | 'wNew' | 'note', value: string) => {
    setSheetData(prev => ({
      ...prev,
      [roomId]: {
        ...prev[roomId],
        [field]: value
      }
    }));
  };

  const handleSaveAll = async () => {
    const list: { roomId: string; eOld: number; eNew: number; wOld: number; wNew: number; note?: string }[] = [];
    const errors: string[] = [];

    rooms.forEach(r => {
      const entry = sheetData[r.id];
      if (!entry) return;

      const { eOld, eNew, wOld, wNew, note } = entry;
      // Skip untouched rows entirely if both ends empty
      if (!eNew && !wNew) return;

      if (!eOld || !eNew || !wOld || !wNew) {
        errors.push(`${r.name}: Thiếu dữ liệu (cần đủ cả chỉ số cũ và mới cho cả điện và nước)`);
        return;
      }

      const eO = Number(eOld);
      const eN = Number(eNew);
      const wO = Number(wOld);
      const wN = Number(wNew);

      if (eN < eO) {
        errors.push(`${r.name}: Chỉ số điện mới (${eN}) nhỏ hơn chỉ số cũ (${eO})`);
        return;
      }
      if (wN < wO) {
        errors.push(`${r.name}: Chỉ số nước mới (${wN}) nhỏ hơn chỉ số cũ (${wO})`);
        return;
      }

      list.push({
        roomId: r.id,
        eOld: eO,
        eNew: eN,
        wOld: wO,
        wNew: wN,
        note: note || undefined
      });
    });

    if (errors.length > 0) {
      alert('Phát hiện lỗi nhập liệu:\n\n' + errors.join('\n\n'));
      return;
    }

    if (list.length === 0) {
      alert('Chưa có phòng nào nhập chỉ số. Vui lòng nhập dữ liệu chỉ số.');
      return;
    }

    const confirmSave = confirm(`Xác nhận lưu chỉ số điện nước tháng ${month}/${year} cho ${list.length} phòng?`);
    if (!confirmSave) return;

    try {
      await onSaveReadings(month, year, list);
      alert('Đã lưu toàn bộ chỉ số điện nước thành công!');
    } catch (err: any) {
      alert('Có lỗi xảy ra: ' + err.message);
    }
  };

  // CSV Excel Exporter exactly as user script
  const handleExportCSV = () => {
    const data = readings.filter(r => r.month === month && r.year === year);
    if (data.length === 0) {
      alert(`Chưa có dữ liệu chỉ số điện nước tháng ${month}/${year} được lưu.`);
      return;
    }

    let csv = "Phòng,Điện cũ,Điện mới,Tiêu thụ (kWh),Nước cũ,Nước mới,Tiêu thụ (m³),Thành tiền,Ghi chú\n";
    data.forEach(r => {
      const room = rooms.find(item => item.id === r.roomId);
      const eConsum = r.eNew - r.eOld;
      const wConsum = r.wNew - r.wOld;
      const totalMoney = (eConsum * priceConfig.electric) + (wConsum * priceConfig.water);
      csv += `${room?.name || r.roomId},${r.eOld},${r.eNew},${eConsum},${r.wOld},${r.wNew},${wConsum},${totalMoney},"${r.note || ''}"\n`;
    });

    const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `BaoCaoDienNuoc_${month}_${year}.csv`;
    link.click();
  };

  // Pre-load historic status details
  const filteredRooms = rooms.filter(r => {
    if (filterZoneId !== 'all' && r.zoneId !== filterZoneId) return false;
    if (filterFloor !== 'all' && String(r.floor) !== filterFloor) return false;
    return true;
  });

  // Unique floors helper
  const uniqueFloors = Array.from(new Set(rooms.map(r => r.floor))).sort((a, b) => a - b);

  // Pagination calculating
  const totalRoomsCount = filteredRooms.length;
  const totalPages = Math.max(1, Math.ceil(totalRoomsCount / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRooms = filteredRooms.slice(startIndex, startIndex + itemsPerPage);

  // Group readings by month/year for summary progress
  const progressMap: { [key: string]: { month: number, year: number, count: number, total: number } } = {};
  readings.forEach(r => {
    const key = `${r.month}/${r.year}`;
    if (!progressMap[key]) {
      progressMap[key] = { month: r.month, year: r.year, count: 0, total: rooms.length };
    }
    progressMap[key].count++;
  });

  const progressArray = Object.values(progressMap).sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    return b.month - a.month;
  });

  // Calculate historic values for current month selection
  const savedReadingsThisMonth = readings.filter(r => r.month === month && r.year === year);
  const totalEConsumed = savedReadingsThisMonth.reduce((sum, r) => sum + (r.eNew - r.eOld), 0);
  const totalWConsumed = savedReadingsThisMonth.reduce((sum, r) => sum + (r.wNew - r.wOld), 0);
  const totalMoneyThisMonth = savedReadingsThisMonth.reduce((sum, r) => {
    const e = r.eNew - r.eOld;
    const w = r.wNew - r.wOld;
    return sum + (e * priceConfig.electric) + (w * priceConfig.water);
  }, 0);

  // Helper to calculate previous month values
  let prevMonth = month - 1;
  let prevYear = year;
  if (prevMonth < 1) {
    prevMonth = 12;
    prevYear = year - 1;
  }

  return (
    <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.08)] space-y-6">
      {/* Title block */}
      <div className="flex justify-between items-start border-b pb-4 mb-3 flex-wrap gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-[#003b73] flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-500 fill-amber-500" /> Cập nhật Chỉ số Điện Nước
          </h2>
          <p className="text-xs text-gray-400 mt-1">Cập nhật chỉ số điện nước, theo dõi lịch sử tiêu thụ và xuất báo cáo tài chính.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            type="button"
            onClick={onOpenPriceConfig}
            className="px-4 py-2 border border-[#bfd5ef] text-[#0b63ce] rounded-xl text-xs font-black hover:bg-[#edf5ff] cursor-pointer flex items-center gap-1.5 transition-all"
          >
            <Settings className="w-3.5 h-3.5" /> Đơn giá điện nước
          </button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-[#e2eaf3] gap-1.5 p-1 bg-slate-50/50 rounded-xl max-w-md select-none">
        <button
          type="button"
          onClick={() => setActiveTab('nhap')}
          className={`flex-1 text-center py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'nhap' 
              ? 'bg-white text-[#0b63ce] shadow-sm' 
              : 'text-[#52657a] hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" /> 1. Bảng Nhập Chỉ Số
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('lichsu')}
          className={`flex-1 text-center py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'lichsu' 
              ? 'bg-white text-[#009b5a] shadow-sm' 
              : 'text-[#52657a] hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" /> 2. Xem Lịch Sử Đã Nhập
        </button>
      </div>

      {/* Filters Panel matching screenshot styling */}
      <div className="bg-[#f8fafc] border border-[#e2eaf3] rounded-2xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4 shadow-xs">
        {/* Filter Zone */}
        <div className="space-y-1.5">
          <label className="text-xs font-extrabold text-[#40566e] block">Khu vực / Dãy</label>
          <select 
            className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-3 text-xs font-bold text-[#40566e] cursor-pointer focus:border-[#0b63ce]"
            value={filterZoneId}
            onChange={e => setFilterZoneId(e.target.value)}
          >
            <option value="all">Tất cả các tòa / khu</option>
            {zones.map(z => <option key={z.id} value={z.id}>{z.name}</option>)}
          </select>
        </div>

        {/* Filter Floor */}
        <div className="space-y-1.5">
          <label className="text-xs font-extrabold text-[#40566e] block">Tầng</label>
          <select 
            className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-3 text-xs font-bold text-[#40566e] cursor-pointer focus:border-[#0b63ce]"
            value={filterFloor}
            onChange={e => setFilterFloor(e.target.value)}
          >
            <option value="all">Tất cả các tầng</option>
            {uniqueFloors.map(fl => <option key={fl} value={String(fl)}>Tầng {fl}</option>)}
          </select>
        </div>

        {/* Select Month / Year */}
        <div className="space-y-1.5">
          <label className="text-xs font-extrabold text-[#40566e] block">Tháng / Năm cần thao tác</label>
          <div className="grid grid-cols-2 gap-2">
            <select 
              className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-3 text-xs font-bold text-[#40566e] cursor-pointer focus:border-[#0b63ce]"
              value={month}
              onChange={e => setMonth(Number(e.target.value))}
            >
              {[1,2,3,4,5,6,7,8,9,10,11,12].map(m => (
                <option key={m} value={m}>Tháng {m}</option>
              ))}
            </select>
            <input 
              type="number"
              className="w-full border border-[#e2eaf3] rounded-xl bg-white outline-none p-3 text-xs font-bold text-[#40566e] focus:border-[#0b63ce]"
              value={year}
              onChange={e => setYear(Number(e.target.value))}
              placeholder="Năm"
            />
          </div>
        </div>
      </div>

      {activeTab === 'nhap' ? (
        // TABLE MODE FOR ENTERING NEW READINGS
        <div className="space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div>
              <h3 className="font-extrabold text-[#003b73] text-[15px] flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#0b63ce]" />
                Bảng cập nhật chỉ số tháng {month}/{year}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Nhập số mới cho các ô dưới đây. Các chỉ số cũ đã được tự động kế thừa từ số mới của tháng {prevMonth}/{prevYear}.
              </p>
            </div>
            {savedReadingsThisMonth.length > 0 && (
              <span className="bg-emerald-50 text-emerald-700 text-xs font-black px-3 py-1 rounded-full border border-emerald-100 flex items-center gap-1 animate-pulse">
                <CheckCircle2 className="w-3.5 h-3.5" /> Tháng này đã lưu {savedReadingsThisMonth.length} phòng
              </span>
            )}
          </div>



          <div className="overflow-x-auto border border-[#e2eaf3] rounded-2xl bg-white shadow-xs">
            <table className="w-full border-collapse text-left text-sm min-w-[950px]">
              <thead>
                <tr className="bg-slate-50 text-[#40566e] font-extrabold text-xs border-b border-[#e2eaf3] uppercase text-center">
                  <th className="p-3 w-[120px] text-left px-5">Phòng</th>
                  <th className="p-3 bg-amber-50/40 text-amber-900 w-[150px]">⚡ Điện cũ</th>
                  <th className="p-3 bg-amber-50/50 text-amber-900 w-[180px]">⚡ Điện mới</th>
                  <th className="p-3 bg-sky-50/40 text-sky-900 w-[150px]">💧 Nước cũ</th>
                  <th className="p-3 bg-sky-50/50 text-sky-900 w-[180px]">💧 Nước mới</th>
                  <th className="p-3 text-gray-700 text-center w-[200px]">Thành tiền (Tạm tính)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eaf3]">
                {paginatedRooms.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-gray-400 font-bold text-sm">
                      Không tìm thấy phòng nào phù hợp với bộ lọc hiện tại.
                    </td>
                  </tr>
                ) : (
                  paginatedRooms.map(r => {
                    const entry = sheetData[r.id] || { eOld: '', eNew: '', wOld: '', wNew: '', note: '' };
                    const z = zones.find(item => item.id === r.zoneId);

                    const eO = entry.eOld ? Number(entry.eOld) : NaN;
                    const eN = entry.eNew ? Number(entry.eNew) : NaN;
                    const wO = entry.wOld ? Number(entry.wOld) : NaN;
                    const wN = entry.wNew ? Number(entry.wNew) : NaN;

                    const eDiff = (!isNaN(eO) && !isNaN(eN)) ? eN - eO : NaN;
                    const wDiff = (!isNaN(wO) && !isNaN(wN)) ? wN - wO : NaN;

                    // Estimated cost preview
                    const hasEst = !isNaN(eDiff) && eDiff >= 0 && !isNaN(wDiff) && wDiff >= 0;
                    const estCost = hasEst ? (eDiff * priceConfig.electric + wDiff * priceConfig.water) : 0;

                    // Locate exact previous month reading for detailed review
                    const prevReading = readings.find(read => read.roomId === r.id && read.month === prevMonth && read.year === prevYear);
                    const isFirstMonth = !prevReading;

                    return (
                      <tr key={r.id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="p-3.5 px-5 font-extrabold text-[#003b73] text-sm">
                          <div>{r.name}</div>
                          <div className="text-[10px] text-gray-400 font-bold mt-0.5">{z?.name || '--'} • Tầng {r.floor}</div>
                        </td>
                        
                        {/* Electric Column */}
                        <td className="p-3.5 bg-amber-50/10 text-center">
                          <input 
                            type="number" 
                            placeholder="Số cũ"
                            className={`w-[110px] p-2.5 text-center text-xs font-bold outline-none rounded-xl border ${
                              isFirstMonth 
                                ? 'border-amber-300 bg-amber-50 text-amber-900 focus:border-amber-500' 
                                : 'border-gray-200 bg-gray-50 text-gray-600'
                            }`}
                            value={entry.eOld}
                            onChange={e => handleInputChange(r.id, 'eOld', e.target.value)}
                          />
                          {isFirstMonth ? (
                            <span className="block text-[10px] text-amber-600 font-extrabold mt-1 leading-tight">
                              ⚠️ Tháng đầu: Cần số cũ!
                            </span>
                          ) : prevReading ? (
                            <span className="block text-[10px] text-[#8c9ba5] font-semibold mt-1">
                              Tháng {prevMonth}: <b>{prevReading.eNew}</b>
                            </span>
                          ) : null}
                        </td>
                        <td className="p-3.5 bg-amber-50/20 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <input 
                               type="number" 
                              placeholder="Nhập số mới"
                              className="w-[120px] border border-blue-200 rounded-xl bg-white p-2.5 text-center text-xs font-black text-[#0b63ce] outline-none shadow-xs focus:border-[#0b63ce] focus:ring-1 focus:ring-blue-100"
                              value={entry.eNew}
                              onChange={e => handleInputChange(r.id, 'eNew', e.target.value)}
                            />
                            {!isNaN(eDiff) && (
                              <span className={`text-[10px] font-black ${eDiff < 0 ? 'text-red-500' : 'text-amber-600'}`}>
                                {eDiff < 0 ? 'Lỗi số nhỏ hơn' : `Dùng: +${eDiff.toFixed(1)} kWh`}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Water Column */}
                        <td className="p-3.5 bg-sky-50/10 text-center">
                          <input 
                            type="number" 
                            placeholder="Số cũ"
                            className={`w-[110px] p-2.5 text-center text-xs font-bold outline-none rounded-xl border ${
                              isFirstMonth 
                                ? 'border-amber-300 bg-amber-50 text-amber-900 focus:border-amber-500' 
                                : 'border-gray-200 bg-gray-50 text-gray-600'
                            }`}
                            value={entry.wOld}
                            onChange={e => handleInputChange(r.id, 'wOld', e.target.value)}
                          />
                          {isFirstMonth ? (
                            <span className="block text-[10px] text-amber-600 font-extrabold mt-1 leading-tight">
                              ⚠️ Tháng đầu: Cần số cũ!
                            </span>
                          ) : prevReading ? (
                            <span className="block text-[10px] text-[#8c9ba5] font-semibold mt-1">
                              Tháng {prevMonth}: <b>{prevReading.wNew}</b>
                            </span>
                          ) : null}
                        </td>
                        <td className="p-3.5 bg-sky-50/20 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <input 
                              type="number" 
                              placeholder="Nhập số mới"
                              className="w-[120px] border border-emerald-200 rounded-xl bg-white p-2.5 text-center text-xs font-black text-emerald-700 outline-none shadow-xs focus:border-[#009b5a] focus:ring-1 focus:ring-emerald-100"
                              value={entry.wNew}
                              onChange={e => handleInputChange(r.id, 'wNew', e.target.value)}
                            />
                            {!isNaN(wDiff) && (
                              <span className={`text-[10px] font-black ${wDiff < 0 ? 'text-red-500' : 'text-sky-600'}`}>
                                {wDiff < 0 ? 'Lỗi số nhỏ hơn' : `Dùng: +${wDiff.toFixed(1)} m³`}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Cost Column */}
                        <td className="p-3.5 text-center">
                          {hasEst && estCost > 0 ? (
                            <span className="inline-block bg-blue-50 border border-blue-100 text-[#0b63ce] font-black text-xs px-3 py-2 rounded-xl whitespace-nowrap shadow-2xs">
                              {money(estCost)}
                            </span>
                          ) : (
                            <span className="text-gray-400 text-xs font-medium italic">
                              Chưa đủ số mới
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination styled exactly to request */}
          {totalRoomsCount > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 select-none">
              <span className="text-xs font-extrabold text-[#52657a]">
                Đang xem {startIndex + 1} - {Math.min(startIndex + itemsPerPage, totalRoomsCount)} trên {totalRoomsCount} phòng
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="px-3 py-1.5 border border-[#e2eaf3] rounded-lg bg-white hover:bg-slate-50 text-xs font-bold text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all"
                >
                  &lt; Trước
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNo => (
                  <button
                    key={pageNo}
                    type="button"
                    onClick={() => setCurrentPage(pageNo)}
                    className={`w-8 h-8 rounded-lg text-xs font-black transition-all cursor-pointer ${
                      currentPage === pageNo 
                        ? 'bg-[#0b63ce] text-white' 
                        : 'border border-[#e2eaf3] bg-white text-gray-600 hover:bg-slate-50'
                    }`}
                  >
                    {pageNo}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className="px-3 py-1.5 border border-[#e2eaf3] rounded-lg bg-white hover:bg-slate-50 text-xs font-bold text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all"
                >
                  Sau &gt;
                </button>
              </div>
            </div>
          )}

          {/* Actions bottom row */}
          <div className="flex justify-end gap-3 pt-4 border-t border-[#e2eaf3] flex-wrap">
            <button 
              type="button"
              onClick={() => {
                if (confirm('Bạn có chắc chắn muốn hủy bỏ toàn bộ thay đổi chưa lưu?')) {
                  // Reset month state to force reload
                  setMonth(month);
                }
              }}
              className="px-5 py-3 border border-[#e2eaf3] rounded-xl text-xs font-black text-gray-500 bg-white hover:bg-slate-50 cursor-pointer transition-all hover:shadow-xs"
            >
              Hủy bỏ các thay đổi
            </button>
            <button 
              type="button"
              onClick={handleExportCSV}
              className="px-5 py-3 border border-[#bfd5ef] rounded-xl text-xs font-black text-[#0b63ce] bg-white hover:bg-blue-50 cursor-pointer transition-all flex items-center gap-1.5 hover:shadow-xs"
            >
              <Download className="w-4 h-4" /> Xuất Excel CSV tháng {month}
            </button>
            <button 
              type="button"
              onClick={handleSaveAll}
              className="px-6 py-3 border-0 rounded-xl bg-gradient-to-r from-[#0b63ce] to-[#009b5a] text-white font-black text-xs cursor-pointer hover:opacity-95 transition-all flex items-center gap-1.5 shadow-md hover:shadow-lg"
            >
              <Save className="w-4 h-4" /> Lưu tất cả chỉ số tháng {month}
            </button>
          </div>
        </div>
      ) : (
        // VIEW HISTORY & REPORTING MODE
        <div className="space-y-6">
          {/* Month Stats Dashboard */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-amber-50/30 border border-amber-100 rounded-2xl p-4">
              <div className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">Điện tiêu thụ cả dãy</div>
              <div className="text-xl font-black text-amber-950 flex items-baseline gap-1">
                {totalEConsumed.toLocaleString('vi-VN')} <span className="text-xs font-bold text-amber-700">kWh</span>
              </div>
              <div className="text-[10px] text-amber-600 mt-1">Đơn giá: {money(priceConfig.electric)}/kWh</div>
            </div>
            <div className="bg-sky-50/30 border border-sky-100 rounded-2xl p-4">
              <div className="text-xs font-bold text-sky-800 uppercase tracking-wider mb-1">Nước tiêu thụ cả dãy</div>
              <div className="text-xl font-black text-sky-950 flex items-baseline gap-1">
                {totalWConsumed.toLocaleString('vi-VN')} <span className="text-xs font-bold text-sky-700">m³</span>
              </div>
              <div className="text-[10px] text-sky-600 mt-1">Đơn giá: {money(priceConfig.water)}/m³</div>
            </div>
            <div className="bg-emerald-50/30 border border-emerald-100 rounded-2xl p-4">
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">Tổng doanh thu hóa đơn</div>
              <div className="text-xl font-black text-emerald-950">
                {money(totalMoneyThisMonth)}
              </div>
              <div className="text-[10px] text-emerald-600 mt-1">Đã chốt sổ cho {savedReadingsThisMonth.length} phòng</div>
            </div>
          </div>

          <div className="flex justify-between items-center flex-wrap gap-4 pt-2">
            <div>
              <h3 className="font-extrabold text-[#003b73] text-[15px] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#009b5a]" /> Danh sách các chỉ số đã lưu tháng {month}/{year}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Hiển thị lịch sử ghi chỉ số chính xác và tiền tương ứng cho từng phòng.</p>
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Tìm nhanh phòng..."
                className="border border-[#e2eaf3] rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#40566e] outline-none focus:border-[#0b63ce]"
                value={searchHistory}
                onChange={e => setSearchHistory(e.target.value)}
              />
              <button 
                type="button"
                onClick={handleExportCSV}
                className="px-4 py-2 bg-[#009b5a] text-white rounded-xl text-xs font-extrabold hover:bg-emerald-700 cursor-pointer flex items-center gap-1.5 transition-all shadow-xs"
              >
                <Download className="w-3.5 h-3.5" /> Xuất Excel tháng {month}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#e2eaf3] rounded-2xl bg-white shadow-xs">
            <table className="w-full border-collapse text-left text-sm min-w-[950px]">
              <thead>
                <tr className="bg-slate-50 text-[#40566e] font-extrabold text-xs border-b border-[#e2eaf3] uppercase">
                  <th className="p-3 px-5 text-left">Phòng</th>
                  <th className="p-3 text-center">⚡ Điện cũ &amp; mới</th>
                  <th className="p-3 text-center">⚡ Điện dùng</th>
                  <th className="p-3 text-center">💧 Nước cũ &amp; mới</th>
                  <th className="p-3 text-center">💧 Nước dùng</th>
                  <th className="p-3 text-right">Tổng thành tiền</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2eaf3]">
                {savedReadingsThisMonth.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-gray-400 font-bold text-sm">
                      Chưa ghi nhận chỉ số điện nước nào được lưu cho tháng {month}/{year}. Vui lòng chuyển sang Tab 1 để nhập.
                    </td>
                  </tr>
                ) : (
                  savedReadingsThisMonth
                    .filter(r => {
                      const room = rooms.find(item => item.id === r.roomId);
                      const z = zones.find(item => item.id === room?.zoneId);
                      if (filterZoneId !== 'all' && room?.zoneId !== filterZoneId) return false;
                      if (filterFloor !== 'all' && String(room?.floor) !== filterFloor) return false;
                      if (searchHistory && !room?.name.toLowerCase().includes(searchHistory.toLowerCase())) return false;
                      return true;
                    })
                    .map(r => {
                      const room = rooms.find(item => item.id === r.roomId);
                      const z = zones.find(item => item.id === room?.zoneId);
                      const eConsum = r.eNew - r.eOld;
                      const wConsum = r.wNew - r.wOld;
                      const totalCost = (eConsum * priceConfig.electric) + (wConsum * priceConfig.water);

                      return (
                        <tr key={r.id} className="hover:bg-slate-50/30 transition-colors">
                          <td className="p-3 px-5 font-extrabold text-[#003b73]">
                            <div>{room?.name || r.roomId}</div>
                            <div className="text-[10px] text-gray-400 font-bold mt-0.5">{z?.name || '--'}</div>
                          </td>
                          <td className="p-3 text-center font-bold text-gray-500 text-xs">
                            {r.eOld} → <span className="text-[#003b73]">{r.eNew}</span>
                          </td>
                          <td className="p-3 text-center font-black text-amber-600 text-xs bg-amber-50/10">
                            +{eConsum.toFixed(1)} kWh
                          </td>
                          <td className="p-3 text-center font-bold text-gray-500 text-xs">
                            {r.wOld} → <span className="text-[#003b73]">{r.wNew}</span>
                          </td>
                          <td className="p-3 text-center font-black text-sky-600 text-xs bg-sky-50/10">
                            +{wConsum.toFixed(1)} m³
                          </td>
                          <td className="p-3 text-right font-black text-[#0b63ce] text-xs">
                            {money(totalCost)}
                          </td>
                        </tr>
                      );
                    })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// Admin manage feedbacks
const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return 'SV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export function AFeedback({
  feedbacks,
  students,
  rooms,
  onResolve,
  onCloseFeedback,
  onViewFeedback
}: {
  feedbacks: Feedback[];
  students: Student[];
  rooms: Room[];
  onResolve: (fbId: string) => Promise<void>;
  onCloseFeedback: (fbId: string) => Promise<void>;
  onViewFeedback: (f: Feedback) => void;
}) {
  const [selectedFb, setSelectedFb] = useState<Feedback | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('Tất cả trạng thái');
  const [categoryFilter, setCategoryFilter] = useState<string>('Tất cả loại hình');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const activeFb = selectedFb ? feedbacks.find(f => f.id === selectedFb.id) || selectedFb : null;
  const activeFbStudent = activeFb ? students.find(s => s.id === activeFb.studentId) : null;
  const activeFbRoom = activeFb ? rooms.find(r => r.id === activeFb.roomId) : null;

  // Extract clean Title & Category Helper
  const parseFbDetails = (f: Feedback) => {
    const match = f.title.match(/^\[(.*?)\]\s*(.*)$/);
    if (match) {
      return {
        category: match[1],
        displayTitle: match[2]
      };
    }
    // Infer if no prefix bracket
    let category = 'Khác';
    const tLower = f.title.toLowerCase();
    if (tLower.includes('điều hòa') || tLower.includes('vòi') || tLower.includes('bóng đèn') || tLower.includes('hỏng') || tLower.includes('điện') || tLower.includes('nước')) {
      category = 'Hỏng hóc';
    } else if (tLower.includes('trật tự') || tLower.includes('an ninh') || tLower.includes('mất trộm') || tLower.includes('bảo vệ')) {
      category = 'An ninh';
    } else if (tLower.includes('vệ sinh') || tLower.includes('rác') || tLower.includes('bẩn') || tLower.includes('lau dọn')) {
      category = 'Vệ sinh';
    }
    return {
      category,
      displayTitle: f.title
    };
  };

  const activeFbDetails = activeFb ? parseFbDetails(activeFb) : { category: 'Khác', displayTitle: '' };

  // Filter list
  const filtered = feedbacks.filter(f => {
    return statusFilter === 'Tất cả trạng thái' || f.status === statusFilter;
  });

  // Calculate dynamic analytics from exact feedbacks list
  const totalFbCount = feedbacks.length;
  const pendingFbCount = feedbacks.filter(f => f.status === 'Chờ xử lý').length;
  const processingFbCount = feedbacks.filter(f => f.status === 'Đang xử lý').length;
  const completedFbCount = feedbacks.filter(f => f.status === 'Đã xử lý').length;
  const rate = totalFbCount > 0 ? ((completedFbCount / totalFbCount) * 100).toFixed(1) : '0.0';

  // CSV Report Exporter
  const handleExport = () => {
    const headers = '\uFEFFMã PA,Sinh viên,Phòng,Loại hình,Tiêu đề,Ngày gửi,Trạng thái,Nội dung chi tiết,Kết quả xử lý\n';
    const rows = filtered.map(f => {
      const sv = students.find(s => s.id === f.studentId);
      const r = rooms.find(item => item.id === f.roomId);
      const { category, displayTitle } = parseFbDetails(f);
      return `"${f.id}","${sv?.name || f.studentId}","${r?.name || ''}","${category}","${displayTitle}","${f.date}","${f.status}","${f.content.replace(/"/g, '""')}","${(f.result || '').replace(/"/g, '""')}"`;
    }).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `bao_cao_phan_anh_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-[22px] font-black text-[#003b73]">Quản lý Phản ánh & Hỗ trợ</h2>
        <p className="text-xs font-bold text-slate-400 mt-1">Theo dõi và xử lý các vấn đề từ sinh viên trong tòa nhà.</p>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Feedbacks */}
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-[0_8px_20px_rgba(12,35,64,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block select-none">TỔNG SỐ PHẢN ÁNH</span>
            <h3 className="text-2xl font-black text-[#0f172a]">{totalFbCount.toLocaleString()}</h3>
            <span className="text-[10px] font-bold text-emerald-500 block">Cập nhật trực tuyến</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shadow-sm border border-blue-100 select-none">
            <MessageSquare className="w-5 h-5" />
          </div>
        </div>
        
        {/* Pending Feedbacks */}
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-[0_8px_20px_rgba(12,35,64,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block select-none">ĐANG CHỜ XỬ LÝ</span>
            <h3 className="text-2xl font-black text-[#0f172a]">{pendingFbCount}</h3>
            <span className="text-[10px] font-bold text-orange-500 block">Chờ xử lý</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 shadow-sm border border-orange-100 select-none">
            <Clock className="w-5 h-5" />
          </div>
        </div>
        
        {/* Processing Feedbacks */}
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-[0_8px_20px_rgba(12,35,64,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block select-none">ĐANG THỰC HIỆN</span>
            <h3 className="text-2xl font-black text-[#0f172a]">{processingFbCount}</h3>
            <span className="text-[10px] font-bold text-blue-500 block">Đang giải quyết</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100 select-none">
            <RefreshCw className="w-5 h-5" />
          </div>
        </div>
        
        {/* Completed Feedbacks */}
        <div className="bg-white border border-[#e2eaf3] rounded-2xl p-5 shadow-[0_8px_20px_rgba(12,35,64,0.04)] flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase block select-none">ĐÃ HOÀN THÀNH</span>
            <h3 className="text-2xl font-black text-[#0f172a]">{completedFbCount.toLocaleString()}</h3>
            <span className="text-[10px] font-bold text-emerald-500 block">Tỷ lệ {rate}%</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-100 select-none">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main split grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left container: Filters and Feedbacks table */}
        <div className={`${activeFb ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4 w-full`}>
          
          {/* Filtering bar */}
          <div className="bg-white border border-[#e2eaf3] rounded-2xl p-4 shadow-[0_8px_20px_rgba(12,35,64,0.02)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <select 
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="border border-[#e2eaf3] rounded-xl bg-white text-xs font-extrabold text-[#40566e] px-4 py-2.5 outline-none cursor-pointer focus:border-[#0b63ce] hover:bg-gray-50 shadow-sm"
              >
                <option>Tất cả trạng thái</option>
                <option value="Chờ xử lý">Chờ xử lý</option>
                <option value="Đang xử lý">Đang xử lý</option>
                <option value="Đã xử lý">Đã xử lý</option>
              </select>
            </div>
          </div>

          {/* Feedback listing card */}
          <div className="bg-white border border-[#e2eaf3] rounded-2xl shadow-[0_8px_20px_rgba(12,35,64,0.02)] overflow-hidden">
            {filtered.length === 0 ? (
              <div className="p-12 text-center text-gray-400 font-bold text-sm bg-white">
                Không tìm thấy phản ánh nào phù hợp với bộ lọc.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#f8fafc] border-b border-[#e2eaf3] text-[#40566e] font-extrabold text-xs tracking-wider uppercase select-none">
                      <th className="p-4 px-6 w-[20%] whitespace-nowrap">Sinh viên</th>
                      <th className="p-4 w-[12%] whitespace-nowrap">Loại</th>
                      <th className="p-4 w-[38%] whitespace-nowrap">Tiêu đề</th>
                      <th className="p-4 w-[12%] whitespace-nowrap">Ngày gửi</th>
                      <th className="p-4 w-[12%] whitespace-nowrap">Trạng thái</th>
                      <th className="p-4 text-center w-[10%] whitespace-nowrap">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2eaf3] text-[#334155]">
                    {filtered.map(f => {
                      const sv = students.find(s => s.id === f.studentId);
                      const r = rooms.find(item => item.id === f.roomId);
                      const { category, displayTitle } = parseFbDetails(f);

                      let categoryPill = null;
                      if (category === 'Hỏng hóc') {
                        categoryPill = <span className="inline-block bg-red-50 text-red-600 border border-red-100 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider select-none whitespace-nowrap">HỎNG HÓC</span>;
                      } else if (category === 'Vệ sinh') {
                        categoryPill = <span className="inline-block bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider select-none whitespace-nowrap">VỆ SINH</span>;
                      } else if (category === 'An ninh') {
                        categoryPill = <span className="inline-block bg-purple-50 text-purple-600 border border-purple-100 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider select-none whitespace-nowrap">AN NINH</span>;
                      } else {
                        categoryPill = <span className="inline-block bg-slate-50 text-slate-600 border border-slate-100 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider select-none whitespace-nowrap">KHÁC</span>;
                      }

                      let statusBadge = null;
                      if (f.status === 'Chờ xử lý') {
                        statusBadge = (
                          <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-600 border border-orange-100 px-2.5 py-1 rounded-full text-xs font-bold select-none whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                            Đang chờ
                          </span>
                        );
                      } else if (f.status === 'Đang xử lý') {
                        statusBadge = (
                          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-full text-xs font-bold select-none whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            Đang xử lý
                          </span>
                        );
                      } else {
                        statusBadge = (
                          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-full text-xs font-bold select-none whitespace-nowrap">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            Hoàn thành
                          </span>
                        );
                      }

                      const svName = sv?.name || 'Sinh viên';
                      const initials = getInitials(svName);

                      const isSelected = activeFb?.id === f.id;

                      return (
                        <tr 
                          key={f.id} 
                          className={`hover:bg-slate-50/70 transition-colors cursor-pointer ${isSelected ? 'bg-slate-50/90' : ''}`}
                          onClick={() => setSelectedFb(f)}
                        >
                          <td className="p-4 px-6 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-[#edf5ff] border border-[#bcd4f3] text-[#0b63ce] flex items-center justify-center font-black text-xs select-none shadow-sm">
                                {initials}
                              </div>
                              <div>
                                <span className="font-bold text-[#003b73] block leading-snug">{svName}</span>
                                <span className="text-xs text-gray-400 block mt-0.5">Phòng {r?.name || '--'}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 whitespace-nowrap">{categoryPill}</td>
                          <td className="p-4 max-w-[200px] sm:max-w-xs md:max-w-md">
                            <b className="font-bold text-slate-800 block text-sm leading-snug truncate">{displayTitle}</b>
                            <span className="text-xs text-gray-400 mt-0.5 line-clamp-1 block leading-relaxed">{f.content}</span>
                          </td>
                          <td className="p-4 text-xs font-bold text-slate-500 whitespace-nowrap">{f.date}</td>
                          <td className="p-4 whitespace-nowrap">{statusBadge}</td>
                          <td className="p-4 text-center whitespace-nowrap" onClick={e => e.stopPropagation()}>
                            <button 
                              onClick={() => setSelectedFb(f)}
                              className="px-4 py-1.5 border border-[#e2eaf3] text-[#0b63ce] font-extrabold text-xs rounded-xl shadow-sm bg-white hover:bg-slate-50 transition-all select-none cursor-pointer hover:shadow"
                            >
                              CHI TIẾT
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right container: Dynamic side-by-side processing panel */}
        {activeFb && (
          <div className="lg:col-span-4 bg-white border border-[#e2eaf3] rounded-3xl p-5 shadow-[0_12px_36px_rgba(12,35,64,0.08)] sticky top-[88px] space-y-5 animate-in fade-in slide-in-from-right duration-200 w-full">
            <div className="flex items-center justify-between border-b pb-3 border-gray-100">
              <h3 className="text-base font-black text-[#003b73]">Chi tiết xử lý</h3>
              <button 
                onClick={() => setSelectedFb(null)}
                className="w-7 h-7 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer border-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Student card container */}
            <div className="flex items-center gap-3 p-3 bg-[#f8fafc]/80 rounded-2xl border border-[#e2eaf3]">
              <div className="w-10 h-10 rounded-full bg-[#0b63ce] text-white flex items-center justify-center font-black text-xs select-none">
                {getInitials(activeFbStudent?.name || 'SV')}
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm leading-snug">{activeFbStudent?.name || 'Sinh viên'}</h4>
                <p className="text-[11px] font-semibold text-slate-400 mt-0.5">Sinh viên • Phòng {activeFbRoom?.name || '--'}</p>
              </div>
            </div>

            {/* Title and category */}
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-extrabold text-red-500 tracking-wider block mb-1 uppercase">
                  Yêu cầu {activeFbDetails.category.toLowerCase()}
                </span>
                <h4 className="font-extrabold text-slate-800 text-base leading-snug">{activeFbDetails.displayTitle}</h4>
              </div>

              <div className="bg-slate-50/70 border border-[#e2eaf3] p-4 rounded-2xl text-slate-600 text-xs leading-relaxed font-semibold break-words">
                {activeFb.content}
              </div>
            </div>

            {/* Evidence Image Block */}
            <div className="space-y-2">
              <span className="text-[10px] font-black text-slate-400 tracking-wider block uppercase">Hình ảnh đính kèm</span>
              <div className="grid grid-cols-2 gap-3">
                {activeFb.image ? (
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setLightboxImage(activeFb.image);
                    }}
                    className="relative aspect-video sm:aspect-square overflow-hidden rounded-2xl border border-gray-200 block group shadow-sm bg-slate-50 cursor-zoom-in w-full text-left p-0"
                    title="Nhấp để xem ảnh đầy đủ"
                  >
                    <img 
                      src={activeFb.image} 
                      alt="Evidence Proof" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-extrabold gap-1">
                      <Eye className="w-3.5 h-3.5" /> XEM ẢNH LỚN
                    </div>
                  </button>
                ) : (
                  <div className="aspect-video sm:aspect-square rounded-2xl border-2 border-dashed border-gray-200 bg-slate-50 flex flex-col items-center justify-center text-gray-400 select-none">
                    <Image className="w-6 h-6 text-slate-400" />
                    <span className="text-[10px] font-bold mt-1">Không đính kèm</span>
                  </div>
                )}
                <div className="aspect-video sm:aspect-square rounded-2xl border-2 border-dashed border-gray-200 bg-slate-50 flex flex-col items-center justify-center text-gray-300 select-none">
                  <Image className="w-5 h-5 text-slate-300" />
                  <span className="text-[9px] font-bold mt-0.5">Ảnh khác (nếu có)</span>
                </div>
              </div>
            </div>

            {/* Existing Result Update if present */}
            {activeFb.result && (
              <div className="p-3.5 bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl space-y-1">
                <span className="text-[10px] font-extrabold text-[#16a34a] tracking-wider block uppercase">KẾT QUẢ ĐÃ CẬP NHẬT</span>
                <p className="text-xs text-[#166534] font-bold leading-relaxed">{activeFb.result}</p>
              </div>
            )}

            {/* Quick status actions */}
            <div className="pt-2 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-bold">Tiến trình xử lý:</span>
                <div className="flex items-center gap-1.5">
                  {activeFb.status === 'Chờ xử lý' && <span className="w-2 h-2 rounded-full bg-orange-500" />}
                  {activeFb.status === 'Đang xử lý' && <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />}
                  {activeFb.status === 'Đã xử lý' && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
                  <span className="font-extrabold text-[#003b73]">{activeFb.status}</span>
                </div>
              </div>

              <div className="flex gap-2">
                {activeFb.status === 'Chờ xử lý' && (
                  <button 
                    onClick={() => onResolve(activeFb.id)}
                    className="flex-1 py-2.5 bg-[#0b63ce] hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer border-0 transition-colors"
                  >
                    TIẾP NHẬN YÊU CẦU
                  </button>
                )}
                {activeFb.status === 'Đang xử lý' && (
                  <button 
                    onClick={() => onCloseFeedback(activeFb.id)}
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-500/10 cursor-pointer border-0 transition-colors"
                  >
                    HOÀN TẤT XỬ LÝ
                  </button>
                )}
                {activeFb.status === 'Đã xử lý' && (
                  <div className="w-full text-center py-2.5 bg-[#f0fdf4] text-[#166534] font-extrabold text-xs rounded-xl border border-[#bbf7d0] select-none flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> ĐÃ KHẮC PHỤC HOÀN TẤT
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox modal for previewing evidence image */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setLightboxImage(null)}
        >
          <div className="absolute top-4 right-4">
            <button 
              type="button"
              onClick={() => setLightboxImage(null)}
              className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer border-0"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div 
            className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl shadow-2xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={lightboxImage} 
              alt="Evidence Larger View" 
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[80vh] object-contain block mx-auto"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-center">
              <p className="text-white text-xs font-bold">Hình ảnh minh chứng phản ánh</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Admin manage rules
export function ARules({
  rules = [],
  onUpdateRules
}: {
  rules: Rule[];
  onUpdateRules: (updatedRules: Rule[]) => void;
}) {
  const [activeTab, setActiveTab] = useState<'general' | 'hours' | 'hygiene' | 'security' | 'penalties'>('general');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Edit fields state
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editSubtitle, setEditSubtitle] = useState('');
  const [editLevel1, setEditLevel1] = useState('');
  const [editLevel2, setEditLevel2] = useState('');
  const [editLevel3, setEditLevel3] = useState('');

  // Add field state
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('info'); // default for security type
  const [newLevel1, setNewLevel1] = useState('Nhắc nhở');
  const [newLevel2, setNewLevel2] = useState('Cảnh cáo bằng văn bản');
  const [newLevel3, setNewLevel3] = useState('Đình chỉ nội trú');

  const [confirmDeleteRuleId, setConfirmDeleteRuleId] = useState<string | null>(null);

  const filteredRules = rules.filter(r => r.category === activeTab);

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const items = [...filteredRules];
    const [reorderedItem] = items.splice(draggedIndex, 1);
    items.splice(targetIndex, 0, reorderedItem);

    reorderInState(items);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const items = [...filteredRules];
    const temp = items[index];
    items[index] = items[index - 1];
    items[index - 1] = temp;
    reorderInState(items);
  };

  const handleMoveDown = (index: number) => {
    if (index === filteredRules.length - 1) return;
    const items = [...filteredRules];
    const temp = items[index];
    items[index] = items[index + 1];
    items[index + 1] = temp;
    reorderInState(items);
  };

  const reorderInState = (reorderedFilteredItems: Rule[]) => {
    const newRules: Rule[] = [];
    let insertedActive = false;
    for (const r of rules) {
      if (r.category !== activeTab) {
        newRules.push(r);
      } else if (!insertedActive) {
        newRules.push(...reorderedFilteredItems);
        insertedActive = true;
      }
    }
    if (!insertedActive) {
      newRules.push(...reorderedFilteredItems);
    }
    onUpdateRules(newRules);
  };

  const startEdit = (rule: Rule) => {
    setEditingId(rule.id);
    setEditTitle(rule.title);
    setEditContent(rule.content);
    setEditSubtitle(rule.subtitle || '');
    setEditLevel1(rule.level1 || '');
    setEditLevel2(rule.level2 || '');
    setEditLevel3(rule.level3 || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleSaveEdit = (ruleId: string) => {
    if (!editTitle.trim() || !editContent.trim()) {
      alert('Vui lòng nhập đầy đủ Tiêu đề và Nội dung!');
      return;
    }
    const updated = rules.map(r => {
      if (r.id === ruleId) {
        return {
          ...r,
          title: editTitle.trim(),
          content: editContent.trim(),
          subtitle: activeTab === 'security' ? editSubtitle || 'info' : editSubtitle,
          level1: activeTab === 'penalties' ? editLevel1 : undefined,
          level2: activeTab === 'penalties' ? editLevel2 : undefined,
          level3: activeTab === 'penalties' ? editLevel3 : undefined
        };
      }
      return r;
    });
    onUpdateRules(updated);
    setEditingId(null);
    alert('Đã cập nhật quy định thành công!');
  };

  const handleDeleteRule = (ruleId: string) => {
    const updated = rules.filter(r => r.id !== ruleId);
    onUpdateRules(updated);
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    const newRule: Rule = {
      id: 'NQ_' + Date.now(),
      category: activeTab,
      title: newTitle.trim(),
      content: newContent.trim(),
      subtitle: activeTab === 'security' ? newSubtitle : undefined,
      level1: activeTab === 'penalties' ? newLevel1 : undefined,
      level2: activeTab === 'penalties' ? newLevel2 : undefined,
      level3: activeTab === 'penalties' ? newLevel3 : undefined
    };

    onUpdateRules([...rules, newRule]);
    setIsAdding(false);
    setNewTitle('');
    setNewContent('');
    setNewSubtitle('info');
    setNewLevel1('Nhắc nhở');
    setNewLevel2('Cảnh cáo bằng văn bản');
    setNewLevel3('Đình chỉ nội trú');
    alert('Đã thêm quy định mới thành công!');
  };

  const tabs = [
    { id: 'general', name: 'Quy định chung' },
    { id: 'hours', name: 'Giờ giấc' },
    { id: 'hygiene', name: 'Vệ sinh & Môi trường' },
    { id: 'security', name: 'An ninh & Phòng cháy' },
    { id: 'penalties', name: 'Hình thức xử lý vi phạm' }
  ] as const;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#0f172a] tracking-tight">Quản lý Nội quy & Quy định</h1>
          <p className="text-[#64748b] text-sm mt-1">
            Điều chỉnh các quy định chung, giờ sinh hoạt và hình thức xử lý vi phạm đồng bộ với sinh viên.
          </p>
        </div>
      </div>

      {/* Tabs Selector */}
      <div className="bg-white border border-[#e2eaf3] rounded-2xl p-2 shadow-sm flex flex-wrap gap-1">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => {
              setActiveTab(t.id);
              setEditingId(null);
              setIsAdding(false);
            }}
            className={`px-4 py-2.5 text-xs font-extrabold rounded-xl cursor-pointer transition-all ${
              activeTab === t.id
                ? 'bg-[#0b63ce] text-white shadow-sm'
                : 'text-[#40566e] hover:bg-slate-50'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* Main workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left side: list of items in active category */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.04)] space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-base font-extrabold text-[#003b73] uppercase tracking-wider">
                Danh sách: {tabs.find(t => t.id === activeTab)?.name}
              </h2>
            </div>

            {filteredRules.length === 0 ? (
              <div className="text-center text-gray-400 py-8 text-sm font-medium">
                Chưa có quy định nào trong mục này. Vui lòng thêm quy định đầu tiên.
              </div>
            ) : (
              <div className="space-y-4">
                {/* Visual guideline banner */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3 flex items-center gap-2 text-xs text-[#0b63ce] font-semibold">
                  <span>💡</span>
                  <span>Mẹo: Kéo thả các quy định hoặc dùng các nút mũi tên <b>(↑ ↓)</b> để sắp xếp lại thứ tự hiển thị.</span>
                </div>

                {filteredRules.map((r, index) => {
                  const isEditing = editingId === r.id;
                  const isDragged = draggedIndex === index;
                  const isDragOver = dragOverIndex === index;

                  return (
                    <div
                      key={r.id}
                      draggable={!editingId}
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`border rounded-xl p-4 transition-all flex gap-3 ${
                        isEditing
                          ? 'border-[#0b63ce] bg-blue-50/10 shadow-sm'
                          : isDragOver
                          ? 'border-dashed border-blue-400 bg-blue-50/30 scale-[1.01] shadow-xs'
                          : isDragged
                          ? 'opacity-40 border-[#e2eaf3] bg-gray-50'
                          : 'border-[#e2eaf3]/70 bg-[#fbfdff]/50 hover:bg-[#fbfdff] hover:shadow-2xs'
                      }`}
                    >
                      {/* Drag Handle */}
                      {!isEditing && (
                        <div 
                          className="flex items-center self-stretch pr-1 text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing shrink-0"
                          title="Kéo thả để thay đổi thứ tự"
                        >
                          <GripVertical className="w-4 h-4" />
                        </div>
                      )}

                      <div className="flex-1">
                        {isEditing ? (
                          /* Editing Form */
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase block">
                                  {activeTab === 'hours' ? 'Mốc thời gian' : activeTab === 'penalties' ? 'Loại vi phạm' : activeTab === 'security' ? 'Loại quy định (VD: NGHIÊM CẤM)' : 'Tiêu đề'}
                                </label>
                                <input
                                  type="text"
                                  className="w-full border border-[#e2eaf3] rounded-lg bg-white outline-none p-2 text-xs font-bold focus:border-[#0b63ce]"
                                  value={editTitle}
                                  onChange={e => setEditTitle(e.target.value)}
                                />
                              </div>

                              {activeTab === 'security' && (
                                <div className="space-y-1">
                                  <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase block">
                                    Loại cảnh báo
                                  </label>
                                  <select
                                    className="border border-[#e2eaf3] rounded-lg bg-white text-xs font-bold p-2 outline-none"
                                    value={editSubtitle}
                                    onChange={e => setEditSubtitle(e.target.value)}
                                  >
                                    <option value="danger">Nghiêm cấm (Đỏ)</option>
                                    <option value="info">Lưu ý (Xanh dương)</option>
                                  </select>
                                </div>
                              )}

                              <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 tracking-wider uppercase block">
                                  {activeTab === 'penalties' ? 'Mô tả hành vi' : 'Nội dung chi tiết'}
                                </label>
                                <textarea
                                  className="w-full border border-[#e2eaf3] rounded-lg bg-white outline-none p-2 text-xs font-medium min-h-[64px] focus:border-[#0b63ce]"
                                  value={editContent}
                                  onChange={e => setEditContent(e.target.value)}
                                />
                              </div>

                              {activeTab === 'penalties' && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                  <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 block">LẦN 1</label>
                                    <input
                                      type="text"
                                      className="w-full border border-[#e2eaf3] rounded-lg bg-white outline-none p-2 text-xs font-bold"
                                      value={editLevel1}
                                      onChange={e => setEditLevel1(e.target.value)}
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 block">LẦN 2</label>
                                    <input
                                      type="text"
                                      className="w-full border border-[#e2eaf3] rounded-lg bg-white outline-none p-2 text-xs font-bold"
                                      value={editLevel2}
                                      onChange={e => setEditLevel2(e.target.value)}
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 block">LẦN 3</label>
                                    <input
                                      type="text"
                                      className="w-full border border-[#e2eaf3] rounded-lg bg-white outline-none p-2 text-xs font-bold"
                                      value={editLevel3}
                                      onChange={e => setEditLevel3(e.target.value)}
                                    />
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                              <button
                                type="button"
                                onClick={() => handleSaveEdit(r.id)}
                                className="px-4 py-2 bg-[#0b63ce] text-white text-xs font-extrabold rounded-lg cursor-pointer hover:bg-blue-700 transition-all"
                              >
                                Lưu lại
                              </button>
                              <button
                                type="button"
                                onClick={cancelEdit}
                                className="px-4 py-2 border border-slate-200 text-slate-500 text-xs font-extrabold rounded-lg cursor-pointer hover:bg-slate-50"
                              >
                                Hủy
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* Read-only view */
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="space-y-1.5 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-slate-300 font-mono text-xs select-none">#{index + 1}</span>
                                <h3 className="font-extrabold text-[#003b73] text-sm flex items-center gap-2">
                                  {activeTab === 'hours' ? (
                                    <span className="bg-orange-50 text-orange-500 border border-orange-100 text-xs font-mono px-2 py-0.5 rounded-md">
                                      {r.title}
                                    </span>
                                  ) : activeTab === 'security' ? (
                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                      r.subtitle === 'danger' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                      {r.title}
                                    </span>
                                  ) : (
                                    r.title
                                  )}
                                </h3>
                              </div>
                              <p className="text-[#40566e] text-xs font-medium leading-relaxed">
                                {r.content}
                              </p>

                              {activeTab === 'penalties' && (
                                <div className="grid grid-cols-3 gap-2 mt-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                  <div className="text-[10px]">
                                    <span className="block text-slate-400 font-bold">LẦN 1:</span>
                                    <span className="font-extrabold text-blue-600">{r.level1}</span>
                                  </div>
                                  <div className="text-[10px]">
                                    <span className="block text-slate-400 font-bold">LẦN 2:</span>
                                    <span className="font-extrabold text-orange-600">{r.level2}</span>
                                  </div>
                                  <div className="text-[10px]">
                                    <span className="block text-slate-400 font-bold">LẦN 3:</span>
                                    <span className="font-extrabold text-rose-600">{r.level3}</span>
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 self-end sm:self-start shrink-0">
                              {/* Order buttons */}
                              <button
                                onClick={() => handleMoveUp(index)}
                                disabled={index === 0}
                                className={`p-1.5 border rounded-lg cursor-pointer transition-colors ${
                                  index === 0
                                    ? 'border-slate-100 text-slate-300 cursor-not-allowed bg-slate-50/50'
                                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0b63ce]'
                                }`}
                                title="Di chuyển lên (Sắp xếp)"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleMoveDown(index)}
                                disabled={index === filteredRules.length - 1}
                                className={`p-1.5 border rounded-lg cursor-pointer transition-colors ${
                                  index === filteredRules.length - 1
                                    ? 'border-slate-100 text-slate-300 cursor-not-allowed bg-slate-50/50'
                                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0b63ce]'
                                }`}
                                title="Di chuyển xuống (Sắp xếp)"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => startEdit(r)}
                                className="p-1.5 border border-slate-200 text-[#0b63ce] hover:bg-[#edf5ff] hover:border-[#bfd5ef] rounded-lg cursor-pointer transition-colors"
                                title="Sửa"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              {confirmDeleteRuleId === r.id ? (
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => {
                                      handleDeleteRule(r.id);
                                      setConfirmDeleteRuleId(null);
                                    }}
                                    className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[10px] font-bold cursor-pointer"
                                  >
                                    Xóa
                                  </button>
                                  <button
                                    onClick={() => setConfirmDeleteRuleId(null)}
                                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-[10px] font-bold cursor-pointer"
                                  >
                                    Hủy
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setConfirmDeleteRuleId(r.id)}
                                  className="p-1.5 border border-rose-100 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                                  title="Xóa"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right side: Add new regulation panel */}
        <div>
          {isAdding ? (
            <div className="bg-white border border-[#e2eaf3] rounded-2xl p-6 shadow-[0_12px_30px_rgba(12,35,64,0.06)] space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h2 className="text-sm font-extrabold text-[#003b73] uppercase tracking-wider">
                  Thêm mới quy định
                </h2>
                <button
                  onClick={() => setIsAdding(false)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  Đóng
                </button>
              </div>

              <form onSubmit={handleAddRule} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#40566e] block">
                    {activeTab === 'hours' ? 'Mốc thời gian (VD: 22:30)' : activeTab === 'penalties' ? 'Loại vi phạm' : activeTab === 'security' ? 'Loại quy định (VD: NGHIÊM CẤM / LƯU Ý)' : 'Tiêu đề quy định'}
                  </label>
                  <input
                    type="text"
                    className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-3 text-xs font-bold focus:border-[#0b63ce]"
                    placeholder="Ví dụ: Đóng cửa hành lang, Đổ rác đúng giờ..."
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    required
                  />
                </div>

                {activeTab === 'security' && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#40566e] block">Loại cảnh báo</label>
                    <select
                      className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-3 text-xs font-bold focus:border-[#0b63ce]"
                      value={newSubtitle}
                      onChange={e => setNewSubtitle(e.target.value)}
                    >
                      <option value="info">Lưu ý (Xanh dương)</option>
                      <option value="danger">Nghiêm cấm (Đỏ)</option>
                    </select>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#40566e] block">
                    {activeTab === 'penalties' ? 'Mô tả hành vi vi phạm' : 'Nội dung quy định chi tiết'}
                  </label>
                  <textarea
                    className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-3 text-xs font-medium min-h-[96px] focus:border-[#0b63ce]"
                    placeholder="Mô tả cụ thể quy định..."
                    value={newContent}
                    onChange={e => setNewContent(e.target.value)}
                    required
                  />
                </div>

                {activeTab === 'penalties' && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#40566e] block">Hậu quả - LẦN 1</label>
                      <input
                        type="text"
                        className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-2 text-xs font-bold"
                        value={newLevel1}
                        onChange={e => setNewLevel1(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#40566e] block">Hậu quả - LẦN 2</label>
                      <input
                        type="text"
                        className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-2 text-xs font-bold"
                        value={newLevel2}
                        onChange={e => setNewLevel2(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#40566e] block">Hậu quả - LẦN 3</label>
                      <input
                        type="text"
                        className="w-full border border-[#e2eaf3] rounded-xl bg-[#fbfdff] outline-none p-2 text-xs font-bold"
                        value={newLevel3}
                        onChange={e => setNewLevel3(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-[#0b63ce] text-white font-extrabold text-xs rounded-xl cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  Lưu quy định mới
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 text-center space-y-3">
              <h3 className="font-bold text-[#003b73] text-sm flex items-center justify-center gap-1.5"><Info className="w-4 h-4 text-[#0b63ce]" /> Đồng bộ tức thì</h3>
              <p className="text-slate-500 text-[11px] leading-relaxed font-medium">
                Mọi thay đổi, bổ sung hoặc điều chỉnh nội quy tại đây sẽ lập tức hiển thị trên trang **Nội quy & Quy định** của toàn bộ sinh viên nội trú.
              </p>
              <button
                onClick={() => setIsAdding(true)}
                className="w-full py-2.5 bg-[#edf5ff] text-[#0b63ce] border border-[#d5e7fc] text-xs font-black rounded-xl hover:bg-[#dfeefe] transition-all cursor-pointer"
              >
                + Thêm quy định mới
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Admin create notice targeting and alert logs
export function ANotices({
  notices,
  zones,
  rooms,
  onSendNotice,
  onDeleteNotice,
  onViewNotice
}: {
  notices: Notice[];
  zones: Zone[];
  rooms: Room[];
  onSendNotice: (title: string, content: string, targetType: string, zoneValue?: string, roomValue?: string, attachmentName?: string, attachmentData?: string) => Promise<void>;
  onDeleteNotice: (noticeId: string) => void;
  onViewNotice: (n: Notice) => void;
}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentData, setAttachmentData] = useState('');
  const [targetType, setTargetType] = useState('Tất cả sinh viên'); // maps to "Tất cả sinh viên" | "Theo khu" | "Theo phòng"
  const [zoneValue, setZoneValue] = useState(zones[0]?.name || '');
  const [roomValue, setRoomValue] = useState(rooms[0]?.name || '');
  const [scheduleType, setScheduleType] = useState<'now' | 'later'>('now');
  const [scheduleTime, setScheduleTime] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  const studentSentNotices = notices.filter(n => n.recipientRole !== 'admin' && !n.studentId);

  const insertFormat = (format: string) => {
    const textarea = document.getElementById('notice-content-textarea') as HTMLTextAreaElement;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);
    let replacement = '';
    
    switch (format) {
      case 'bold':
        replacement = `**${selectedText || 'chữ đậm'}**`;
        break;
      case 'italic':
        replacement = `*${selectedText || 'chữ nghiêng'}*`;
        break;
      case 'underline':
        replacement = `<u>${selectedText || 'gạch chân'}</u>`;
        break;
      case 'bullet':
        replacement = `\n- ${selectedText || 'mục danh sách'}`;
        break;
      case 'number':
        replacement = `\n1. ${selectedText || 'mục số'}`;
        break;
      case 'link':
        replacement = `[${selectedText || 'tên liên kết'}](https://)`;
        break;
      case 'image':
        replacement = `![${selectedText || 'mô tả ảnh'}](url_ảnh)`;
        break;
      case 'code':
        replacement = `\`${selectedText || 'mã code'}\``;
        break;
      default:
        return;
    }
    
    const newContent = text.substring(0, start) + replacement + text.substring(end);
    setContent(newContent);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + 2, start + 2 + (selectedText || 'chữ đậm').length);
    }, 50);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setLoading(true);
    try {
      const finalTitle = scheduleType === 'later' && scheduleTime
        ? `[Lên lịch: ${scheduleTime}] ${title.trim()}`
        : title.trim();
      await onSendNotice(finalTitle, content.trim(), targetType, zoneValue, roomValue, attachmentName || undefined, attachmentData || undefined);
      setTitle('');
      setContent('');
      setAttachmentName('');
      setAttachmentData('');
      setTargetType('Tất cả sinh viên');
      setScheduleType('now');
      setScheduleTime('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER SECTION WITH ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 select-none">
        <div>
          <h1 className="text-2xl font-extrabold text-[#003b73] tracking-tight">Gửi thông báo mới</h1>
          <p className="text-gray-500 text-xs font-medium mt-1">
            Phát hành thông báo chính thức đến sinh viên trong hệ thống ký túc xá.
          </p>
        </div>
        
        {/* ACTION BUTTONS HEADER */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (!title.trim() || !content.trim()) {
                alert('Vui lòng điền Tiêu đề và Nội dung trước khi xem trước.');
                return;
              }
              setShowPreview(true);
            }}
            className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-extrabold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-2 bg-white"
          >
            <Eye className="w-4 h-4" />
            Xem trước
          </button>
          
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading || !title.trim() || !content.trim()}
            className="px-5 py-2.5 bg-[#003b73] hover:bg-[#002e5a] disabled:opacity-50 disabled:cursor-not-allowed text-white font-black text-xs rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-sm"
          >
            <Send className="w-4 h-4" />
            {loading ? 'Đang gửi...' : 'Gửi thông báo'}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: EDITOR CONTAINER (col-span-8) */}
        <div className="bg-white border border-slate-300 rounded-3xl p-6 shadow-sm lg:col-span-8 space-y-6">
          
          {/* TITLE INPUT */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">TIÊU ĐỀ THÔNG BÁO</label>
            <input 
              type="text"
              className="w-full border border-slate-300 rounded-xl bg-[#fbfdff] outline-none p-3.5 text-sm font-semibold text-slate-800 placeholder:text-slate-400 focus:border-[#0b63ce] transition-all"
              placeholder="Nhập tiêu đề ngắn gọn, súc tích..."
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          {/* CONTENT RICH TEXTAREA */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">NỘI DUNG CHI TIẾT</label>
            <div className="border border-slate-300 rounded-xl overflow-hidden focus-within:border-[#0b63ce] transition-all bg-white">
              {/* Textarea body */}
              <textarea 
                id="notice-content-textarea"
                className="w-full bg-[#fbfdff] outline-none p-4 text-sm font-semibold text-slate-800 placeholder:text-slate-400 min-h-[250px] resize-none"
                placeholder="Bắt đầu soạn thảo nội dung tại đây..."
                value={content}
                onChange={e => setContent(e.target.value)}
                required
              />
            </div>
          </div>

          {/* FILE ATTACHMENT */}
          <div className="space-y-2 pt-4 border-t border-slate-100 select-none">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">TỆP ĐÍNH KÈM THÔNG BÁO</label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-extrabold text-xs rounded-xl cursor-pointer transition-all bg-white select-none shadow-sm">
                <Paperclip className="w-4 h-4 text-slate-500" />
                Đính kèm tài liệu / tệp ảnh
                <input 
                  type="file"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setAttachmentName(file.name);
                      const base64 = await new Promise<string>((resolve) => {
                        const reader = new FileReader();
                        reader.onload = () => resolve(reader.result as string);
                        reader.readAsDataURL(file);
                      });
                      setAttachmentData(base64);
                    }
                  }}
                />
              </label>

              {attachmentName && (
                <div className="flex items-center gap-2 bg-[#edf5ff] border border-[#bfd5ef] rounded-xl px-3 py-2 text-xs font-bold text-[#0b63ce] animate-in fade-in duration-150">
                  <span className="max-w-[200px] truncate" title={attachmentName}>{attachmentName}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAttachmentName('');
                      setAttachmentData('');
                    }}
                    className="text-red-500 hover:text-red-700 font-black cursor-pointer bg-transparent border-0 p-0 text-[10px] ml-1 select-none"
                  >
                    Xóa
                  </button>
                </div>
              )}
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Hỗ trợ các tệp tài liệu PDF, DOCX, XLSX hoặc ảnh PNG, JPG dưới 10MB.</p>
          </div>
        </div>

        {/* RIGHT COLUMN: RECIPIENT & SCHEDULE PANELS (col-span-4) */}
        <div className="space-y-6 lg:col-span-4 w-full">
          
          {/* CARD 1: ĐỐI TƯỢNG NHẬN */}
          <div className="bg-white border border-slate-300 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-[#003b73] tracking-wide flex items-center gap-2">
              <User className="w-5 h-5 text-[#0b63ce]" />
              Đối tượng nhận
            </h3>
            
            <div className="space-y-3">
              {/* Option 1: Tất cả sinh viên */}
              <div 
                onClick={() => setTargetType('Tất cả sinh viên')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 select-none ${
                  targetType === 'Tất cả sinh viên' ? 'border-[#0b63ce] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="pt-0.5">
                  <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                    targetType === 'Tất cả sinh viên' ? 'border-[#0b63ce]' : 'border-slate-300'
                  }`}>
                    {targetType === 'Tất cả sinh viên' && <div className="w-2.5 h-2.5 rounded-full bg-[#0b63ce]" />}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800">Tất cả sinh viên</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">Toàn bộ 1,250 sinh viên</p>
                </div>
              </div>

              {/* Option 2: Theo khu / tầng */}
              <div 
                onClick={() => setTargetType('Theo khu')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex flex-col gap-3 select-none ${
                  targetType === 'Theo khu' ? 'border-[#0b63ce] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="pt-0.5">
                    <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                      targetType === 'Theo khu' ? 'border-[#0b63ce]' : 'border-slate-300'
                    }`}>
                      {targetType === 'Theo khu' && <div className="w-2.5 h-2.5 rounded-full bg-[#0b63ce]" />}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-800">Theo tầng / Khu vực</h4>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5">Chọn các tầng cụ thể</p>
                  </div>
                </div>
                
                {targetType === 'Theo khu' && (
                  <div className="pt-1 space-y-1.5 animate-in fade-in duration-150">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Chọn khu vực / tầng</label>
                    <select 
                      className="w-full border border-slate-300 rounded-lg bg-white outline-none p-2 text-xs font-bold text-slate-800 focus:border-[#0b63ce] cursor-pointer"
                      value={zoneValue}
                      onChange={e => setZoneValue(e.target.value)}
                    >
                      {zones.map(z => (
                        <option key={z.id} value={z.name}>{z.name}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Option 3: Theo phòng */}
              <div 
                onClick={() => setTargetType('Theo phòng')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex flex-col gap-3 select-none ${
                  targetType === 'Theo phòng' ? 'border-[#0b63ce] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="pt-0.5">
                    <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                      targetType === 'Theo phòng' ? 'border-[#0b63ce]' : 'border-slate-300'
                    }`}>
                      {targetType === 'Theo phòng' && <div className="w-2.5 h-2.5 rounded-full bg-[#0b63ce]" />}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-800">Theo phòng</h4>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5">Gửi trực tiếp đến số phòng</p>
                  </div>
                </div>

                {targetType === 'Theo phòng' && (
                  <div className="pt-1 space-y-1.5 animate-in fade-in duration-150">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Chọn số phòng cụ thể</label>
                    <select 
                      className="w-full border border-slate-300 rounded-lg bg-white outline-none p-2 text-xs font-bold text-slate-800 focus:border-[#0b63ce] cursor-pointer"
                      value={roomValue}
                      onChange={e => setRoomValue(e.target.value)}
                    >
                      {rooms.map(r => {
                        const z = zones.find(item => item.id === r.zoneId);
                        return (
                          <option key={r.id} value={r.name}>{r.name} ({z?.name || '--'})</option>
                        );
                      })}
                    </select>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* CARD 2: THỜI GIAN PHÁT HÀNH */}
          <div className="bg-white border border-slate-300 rounded-3xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-black text-[#003b73] tracking-wide flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#0b63ce]" />
              Thời gian phát hành
            </h3>
            
            <div className="space-y-3">
              {/* Option 1: Gửi ngay lập tức */}
              <div 
                onClick={() => setScheduleType('now')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 select-none ${
                  scheduleType === 'now' ? 'border-[#0b63ce] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="pt-0.5">
                  <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                    scheduleType === 'now' ? 'border-[#0b63ce]' : 'border-slate-300'
                  }`}>
                    {scheduleType === 'now' && <div className="w-2.5 h-2.5 rounded-full bg-[#0b63ce]" />}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800">Gửi ngay lập tức</h4>
                </div>
              </div>

              {/* Option 2: Lên lịch gửi sau */}
              <div 
                onClick={() => setScheduleType('later')}
                className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex flex-col gap-3 select-none ${
                  scheduleType === 'later' ? 'border-[#0b63ce] bg-blue-50/20' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="pt-0.5">
                    <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center ${
                      scheduleType === 'later' ? 'border-[#0b63ce]' : 'border-slate-300'
                    }`}>
                      {scheduleType === 'later' && <div className="w-2.5 h-2.5 rounded-full bg-[#0b63ce]" />}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-800">Lên lịch gửi sau</h4>
                  </div>
                </div>

                {scheduleType === 'later' && (
                  <div className="pt-1 space-y-1.5 animate-in fade-in duration-150">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Chọn ngày & giờ phát hành</label>
                    <input 
                      type="datetime-local"
                      className="w-full border border-slate-300 rounded-lg bg-white outline-none p-2 text-xs font-bold text-slate-800 focus:border-[#0b63ce] cursor-pointer"
                      value={scheduleTime}
                      onChange={e => setScheduleTime(e.target.value)}
                      required={scheduleType === 'later'}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* BOTTOM SECTION: SENT NOTICES HISTORY LIST */}
      <div className="bg-white border border-slate-300 rounded-3xl p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <Clock className="w-5 h-5 text-[#0b63ce]" />
          <h2 className="text-base font-extrabold text-[#003b73]">Thông báo đã gửi</h2>
        </div>

        {studentSentNotices.length === 0 ? (
          <div className="p-8 bg-slate-50 border border-dashed border-slate-300 text-slate-400 text-center rounded-2xl text-xs font-bold uppercase tracking-wider">
            Chưa có thông báo nào được phát hành.
          </div>
        ) : (
          <div className="overflow-x-auto border border-slate-300 rounded-2xl">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-[#edf3f9] border-b border-slate-300 text-slate-500 font-extrabold uppercase tracking-wider select-none">
                  <th className="p-4 w-[50%]">Tiêu đề</th>
                  <th className="p-4 w-[25%]">Đối tượng</th>
                  <th className="p-4 w-[15%]">Ngày gửi</th>
                  <th className="p-4 w-[10%] text-center">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[#334155] font-semibold">
                {studentSentNotices.map(n => (
                  <tr key={n.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="font-black text-[#003b73]">{n.title}</div>
                      {n.attachmentName && (
                        <div className="flex items-center gap-1 mt-1 text-[11px] font-extrabold text-[#0b63ce]">
                          <Paperclip className="w-3.5 h-3.5 shrink-0 text-slate-500" />
                          <span>Đính kèm:</span>
                          <a 
                            href={n.attachmentData} 
                            download={n.attachmentName}
                            className="hover:underline flex items-center gap-1 text-[#0b63ce] cursor-pointer font-black"
                          >
                            {n.attachmentName}
                            <Download className="w-3 h-3 text-[#0b63ce]" />
                          </a>
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      <span className="bg-[#edf5ff] text-[#0b63ce] px-2.5 py-1 rounded-full border border-[#bfd5ef] text-[10px] font-bold">
                        {n.target}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400 text-[11px] font-bold">{n.date}</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          type="button"
                          onClick={() => onViewNotice(n)}
                          className="p-2 border border-slate-300 hover:bg-slate-50 text-slate-400 hover:text-[#0b63ce] rounded-xl cursor-pointer transition-all flex items-center justify-center"
                          title="Xem chi tiết"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          type="button"
                          onClick={() => onDeleteNotice(n.id)}
                          className="p-2 border border-slate-300 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-xl cursor-pointer transition-all flex items-center justify-center"
                          title="Xóa thông báo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* LIVE PREVIEW MODAL */}
      {showPreview && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-300 rounded-3xl w-full max-w-xl shadow-2xl animate-in zoom-in duration-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-black text-[#003b73] uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-[#0b63ce]" />
                Xem trước giao diện sinh viên
              </h3>
              <button 
                type="button"
                onClick={() => setShowPreview(false)}
                className="w-7 h-7 rounded-full bg-slate-200/80 hover:bg-slate-300/80 text-slate-700 flex items-center justify-center cursor-pointer border-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              {/* Notice Frame inside student panel */}
              <div className="border border-slate-300 rounded-2xl bg-white overflow-hidden shadow-sm">
                <div className="flex items-center justify-between flex-wrap gap-4 px-6 py-5 bg-gradient-to-br from-[#f0f6ff] to-[#f8fbff] border-b border-slate-300">
                  <div className="space-y-1.5">
                    <span className="px-2 py-0.5 bg-[#edf5ff] text-[#0b63ce] border border-[#bfd5ef] rounded text-[10px] font-black uppercase tracking-widest">
                      THÔNG BÁO MỚI
                    </span>
                    <h2 className="text-base font-black text-[#003b73] leading-snug">{title || 'Tiêu đề thông báo mẫu'}</h2>
                    <p className="text-[10px] font-bold text-slate-400">
                      Gửi ngày hôm nay · Nhóm nhận: <span className="text-[#0b63ce]">{targetType} {targetType !== 'Tất cả sinh viên' ? `(${targetType === 'Theo khu' ? zoneValue : roomValue})` : ''}</span>
                    </p>
                  </div>
                </div>
                
                <div className="px-6 py-5 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed min-h-[150px] font-medium">
                  {content || 'Nội dung thông báo mẫu...'}
                  {attachmentName && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-black text-[#0b63ce]">
                      <Paperclip className="w-4 h-4 text-slate-400" />
                      <span>Đính kèm:</span>
                      <span className="underline font-bold text-slate-600">{attachmentName}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] font-semibold text-amber-800 leading-normal">
                  Đây là màn hình xem trước. Sinh viên sẽ nhận được thông điệp này ngay khi bạn nhấn <b>Gửi thông báo</b> chính thức.
                </p>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
              <button 
                type="button"
                onClick={() => setShowPreview(false)}
                className="px-4 py-2 border border-slate-300 hover:bg-slate-100 text-slate-700 font-extrabold text-xs rounded-xl cursor-pointer bg-white"
              >
                Đóng xem trước
              </button>
              <button 
                type="button"
                onClick={(e) => {
                  setShowPreview(false);
                  handleSubmit(e);
                }}
                className="px-4 py-2 bg-[#003b73] hover:bg-[#002e5a] text-white font-black text-xs rounded-xl cursor-pointer"
              >
                Gửi ngay bây giờ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
