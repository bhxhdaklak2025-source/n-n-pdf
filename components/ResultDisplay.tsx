import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

export interface CompressionResult {
  originalSize: number;
  newSize: number;
}

interface ResultDisplayProps {
  result: CompressionResult | null;
  isLoading: boolean;
  error: string | null;
  onClear: () => void;
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, isLoading, error, onClear }) => {

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400 text-center">
          <SpinnerIcon className="w-10 h-10 mb-4" />
          <p className="text-lg font-medium">Đang nén tệp...</p>
          <p className="text-sm">Quá trình này có thể mất một lúc đối với các tệp lớn.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-red-500 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-semibold">Đã xảy ra lỗi</p>
            <p className="text-sm">{error}</p>
        </div>
      );
    }

    if (result) {
      const reduction = Math.abs(((result.originalSize - result.newSize) / result.originalSize * 100)).toFixed(1);
      const isIncrease = result.newSize > result.originalSize;

      return (
        <div className="text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto mb-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Nén thành công!</h3>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Tệp của bạn đã được tải xuống.</p>

          <div className="mt-6 text-left space-y-3 bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
             <div className="flex justify-between items-baseline">
                <span className="text-slate-600 dark:text-slate-300">Dung lượng gốc:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{formatFileSize(result.originalSize)}</span>
             </div>
             <div className="flex justify-between items-baseline">
                <span className="text-slate-600 dark:text-slate-300">Dung lượng mới:</span>
                <span className={`font-semibold ${isIncrease ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>{formatFileSize(result.newSize)}</span>
             </div>
             <div className="flex justify-between items-baseline">
                <span className="text-slate-600 dark:text-slate-300">{isIncrease ? 'Đã tăng:' : 'Đã giảm:'}</span>
                <span className={`font-semibold ${isIncrease ? 'text-red-500' : 'text-green-600 dark:text-green-400'}`}>{reduction}%</span>
             </div>
          </div>
          
          <button 
            onClick={onClear} 
            className="mt-6 w-full bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            Nén tệp khác
          </button>
        </div>
      );
    }

    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 dark:text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <h3 className="text-lg font-medium text-slate-600 dark:text-slate-300">Kết quả nén sẽ hiển thị ở đây</h3>
            <p className="max-w-xs mt-1 text-sm">Tải lên một tệp và chọn tỷ lệ nén để bắt đầu.</p>
        </div>
    );
  };
  
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 min-h-[300px] lg:min-h-[475px] flex flex-col justify-center">
        {renderContent()}
    </div>
  );
};