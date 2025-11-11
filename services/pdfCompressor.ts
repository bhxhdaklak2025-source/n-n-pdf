import { PDFDocument } from 'pdf-lib';
import * as pdfjs from 'pdfjs-dist/build/pdf.mjs';

// Đặt worker source cho pdf.js. Điều này rất quan trọng để nó hoạt động trong trình duyệt.
// URL phải khớp với phiên bản được chỉ định trong importmap của index.html.
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@4.5.136/build/pdf.worker.mjs`;

/**
 * Tính toán tỷ lệ render động dựa trên tỷ lệ nén.
 * Tỷ lệ nén cao (chất lượng thấp hơn) có thể sử dụng tỷ lệ render thấp hơn để tăng tốc độ.
 * Tỷ lệ nén thấp (chất lượng cao hơn) nên sử dụng tỷ lệ cao hơn để giữ lại chi tiết.
 * @param compressionRatio - Tỷ lệ giảm dung lượng mong muốn của người dùng (10-90).
 * @returns Một tỷ lệ render phù hợp cho pdf.js.
 */
const getRenderScale = (compressionRatio: number): number => {
    if (compressionRatio > 75) return 1.0; // Nén cao, render nhanh
    if (compressionRatio > 50) return 1.5; // Nén trung bình, cân bằng
    return 2.0; // Nén thấp, render chất lượng cao
};

/**
 * Chuyển đổi tỷ lệ nén do người dùng chọn (10-90%) thành giá trị chất lượng JPEG (0.0-1.0).
 * @param compressionRatio - Tỷ lệ giảm dung lượng mong muốn của người dùng (10-90).
 * @returns Một giá trị chất lượng JPEG từ 0.1 đến 0.9.
 */
const getJpegQuality = (compressionRatio: number): number => {
    // Đảo ngược tỷ lệ: nén 90% -> chất lượng 10%, nén 10% -> chất lượng 90%
    return (100 - compressionRatio) / 100;
};

export const compressPdf = async (
  file: File, 
  compressionRatio: number
): Promise<{ compressedBytes: Uint8Array; outputFileName: string }> => {
  try {
    const fileBuffer = await file.arrayBuffer();
    
    // Tải tệp PDF gốc bằng pdf.js
    const pdf = await pdfjs.getDocument({ data: fileBuffer }).promise;
    const numPages = pdf.numPages;

    // Tạo một tệp PDF mới với pdf-lib
    const newPdfDoc = await PDFDocument.create();

    const scale = getRenderScale(compressionRatio);
    const jpegQuality = getJpegQuality(compressionRatio);

    // Xử lý các trang song song để có hiệu suất tốt hơn
    const pagePromises = Array.from({ length: numPages }, async (_, i) => {
      const page = await pdf.getPage(i + 1);
      const viewport = page.getViewport({ scale });
      
      // Tạo một canvas để render trang
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) {
          throw new Error('Không thể lấy context của canvas');
      }
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      // Render trang lên canvas
      await page.render({ canvasContext: context, viewport }).promise;

      // Lấy dữ liệu hình ảnh từ canvas dưới dạng JPEG
      const imageData = canvas.toDataURL('image/jpeg', jpegQuality);

      return {
        imageData,
        width: viewport.width / scale, // Lấy chiều rộng gốc
        height: viewport.height / scale, // Lấy chiều cao gốc
      };
    });
    
    const processedPages = await Promise.all(pagePromises);
    
    // Thêm các hình ảnh đã render vào tệp PDF mới
    for (const { imageData, width, height } of processedPages) {
        const jpgImage = await newPdfDoc.embedJpg(imageData);
        const page = newPdfDoc.addPage([width, height]);
        page.drawImage(jpgImage, {
            x: 0,
            y: 0,
            width: width,
            height: height,
        });
    }

    // Lưu tệp PDF mới thành bytes
    const compressedBytes = await newPdfDoc.save();
    const outputFileName = `nen-${file.name}`;

    return {
      compressedBytes,
      outputFileName,
    };
  } catch (error: any) {
    console.error("Lỗi trong quá trình nén PDF:", error);
    if (error instanceof Error && error.name === 'InvalidPDFException') {
        throw new Error("Tệp PDF không hợp lệ hoặc bị hỏng.");
    }
    throw new Error("Đã xảy ra lỗi không mong muốn trong quá trình nén.");
  }
};