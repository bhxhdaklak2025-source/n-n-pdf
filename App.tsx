import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { CompressionRatioSelector } from './components/CompressionOptions';
import { ResultDisplay, CompressionResult } from './components/ResultDisplay';
import { compressPdf } from './services/pdfCompressor';
import { SpinnerIcon } from './components/icons/SpinnerIcon';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [compressionRatio, setCompressionRatio] = useState<number>(50);
  const [compressionResult, setCompressionResult] = useState<CompressionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const resetResultState = () => {
    setCompressionResult(null);
    setError(null);
  };

  const handleFileSelect = (selectedFile: File) => {
    resetResultState();
    setFile(selectedFile);
  };

  const handleRatioChange = (ratio: number) => {
    resetResultState();
    setCompressionRatio(ratio);
  };

  const handleClear = () => {
    setFile(null);
    setCompressionRatio(50);
    resetResultState();
  };
  
  const handleCompressAndDownload = useCallback(async () => {
    if (!file) {
      setError("Vui lòng chọn một tệp.");
      return;
    }

    setIsLoading(true);
    resetResultState();

    try {
      const { compressedBytes, outputFileName } = await compressPdf(file, compressionRatio);
      
      const originalSize = file.size;
      const newSize = compressedBytes.length;

      setCompressionResult({ originalSize, newSize });

      // Kích hoạt tải xuống
      const blob = new Blob([compressedBytes], { type: 'application/pdf' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = outputFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

    } catch (e: any) {
      console.error("Compression failed:", e);
      setError(e.message || "Không thể nén tệp. Tệp có thể bị hỏng hoặc không được hỗ trợ.");
    } finally {
      setIsLoading(false);
    }
  }, [file, compressionRatio]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <FileUpload selectedFile={file} onFileSelect={handleFileSelect} onClear={handleClear} />
            <CompressionRatioSelector 
              ratio={compressionRatio} 
              onRatioChange={handleRatioChange} 
              disabled={!file}
            />
            <button
              onClick={handleCompressAndDownload}
              disabled={!file || isLoading}
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
            >
              {isLoading ? <SpinnerIcon /> : "Nén và Tải xuống"}
            </button>
          </div>
          <div className="lg:sticky top-8 self-start">
             <ResultDisplay result={compressionResult} isLoading={isLoading} error={error} onClear={handleClear} />
          </div>
        </main>
        <footer className="text-center mt-12 text-sm text-slate-500 dark:text-slate-400">
          <p>@2025 BHXH Đắk Lắk</p>
        </footer>
      </div>
    </div>
  );
};

export default App;