import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-200 tracking-tight">
        Trình nén tệp PDF
      </h1>
      <p className="mt-2 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
        Nén tệp PDF bằng cách chuyển đổi các trang thành hình ảnh JPEG được tối ưu hóa. 
      </p>
     
    </header>
  );
};
