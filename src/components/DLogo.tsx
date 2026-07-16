import React from 'react';

export default function DLogo({ className = "w-[72px] h-[82px]" }: { className?: string }) {
  return (
    <div className={`rounded-t-[18px] rounded-b-[26px] bg-white flex items-center justify-center border-2 border-[#dbe6f2] shadow-[0_10px_18px_rgba(0,0,0,0.12)] relative overflow-hidden select-none ${className}`}>
      <b className="text-[25px] tracking-[-1px] font-bold">
        <span className="text-[#f26b21]">D</span>
        <span className="text-[#009b5a]">U</span>
        <span className="text-[#0b63ce]">E</span>
      </b>
      <div className="absolute inset-x-0 bottom-0 h-[8px] bg-gradient-to-r from-[#f26b21] via-[#009b5a] to-[#0b63ce]" />
    </div>
  );
}
