import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidthClass?: string;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  maxWidthClass = "max-w-md"
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#001224]/60 flex items-center justify-center z-[999] backdrop-blur-[3px] p-4">
      <div 
        className={`bg-white rounded-[20px] w-full ${maxWidthClass} shadow-2xl flex flex-col max-h-[92vh] overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e2eaf3]">
          <h2 className="text-xl font-bold text-[#003b73]">{title}</h2>
          <button 
            type="button" 
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#f1f5f9] text-[#42566d] hover:bg-[#e2eaf3] text-2xl font-semibold cursor-pointer transition-colors"
          >
            &times;
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 text-[#40566e]">
          {children}
        </div>

        {footer && (
          <div className="px-6 py-4 border-t border-[#e2eaf3] bg-gray-50 flex items-center justify-end gap-3 rounded-b-[20px]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
