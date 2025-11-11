import React from 'react';

interface CompressionRatioSelectorProps {
  ratio: number;
  onRatioChange: (ratio: number) => void;
  disabled: boolean;
}

export const CompressionRatioSelector: React.FC<CompressionRatioSelectorProps> = ({ ratio, onRatioChange, disabled }) => {
  return (
    <div className={`bg-white dark:bg-slate-800 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 transition-opacity duration-300 ${disabled ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
      <label htmlFor="compression-ratio-slider" className="font-semibold text-lg mb-3 text-slate-700 dark:text-slate-300 block">Chọn tỷ lệ giảm dung lượng</label>
      <div className="flex items-center space-x-4">
        <input
          id="compression-ratio-slider"
          type="range"
          min="10"
          max="90"
          step="5"
          value={ratio}
          onChange={(e) => onRatioChange(parseInt(e.target.value, 10))}
          disabled={disabled}
          className="w-full h-2 bg-slate-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-800 focus:ring-blue-500"
          aria-label="Tỷ lệ nén"
        />
        <span className="font-semibold text-lg text-blue-600 dark:text-blue-400 w-16 text-center tabular-nums">{ratio}%</span>
      </div>
       <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
        Mục tiêu giảm kích thước tệp đi khoảng {ratio}%. Tỷ lệ càng cao, chất lượng hình ảnh có thể càng giảm.
      </p>
    </div>
  );
};
