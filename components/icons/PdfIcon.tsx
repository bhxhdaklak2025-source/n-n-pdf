
import React from 'react';

export const PdfIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20ZM8 12.5C8 11.67 8.67 11 9.5 11H11.5C12.33 11 13 11.67 13 12.5C13 13.33 12.33 14 11.5 14H9V15H13V17H9V18H8V12.5ZM9.5 12.5H11.5V12.5C11.5 12.5 11.5 12.5 11.5 12.5H9.5Z" />
  </svg>
);
