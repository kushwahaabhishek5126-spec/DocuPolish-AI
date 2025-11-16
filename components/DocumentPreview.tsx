import React from 'react';
import { Printer, Download, ArrowLeft, ImageIcon } from 'lucide-react';

interface DocumentPreviewProps {
  imageUri: string;
  onBack: () => void;
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({ imageUri, onBack }) => {
  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Print Document</title>
            <style>
              body { margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }
              img { max-width: 100%; max-height: 100%; object-fit: contain; }
              @media print { img { max-width: 100%; width: 100%; height: auto; } }
            </style>
          </head>
          <body>
            <img src="${imageUri}" onload="window.print();window.close()" />
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    element.href = imageUri;
    element.download = "enhanced-document.png";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex justify-between items-center shrink-0">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-600 hover:text-slate-900 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Upload
        </button>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={handleDownload}
            className="p-2 text-slate-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors flex items-center gap-2"
            title="Download Image"
          >
            <Download className="w-5 h-5" />
            <span className="text-sm font-medium hidden sm:inline">Download Image</span>
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors text-sm font-medium shadow-sm"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      <div className="flex-1 bg-slate-100 overflow-y-auto p-4 sm:p-8 flex justify-center items-start">
        <div className="bg-white shadow-lg relative group max-w-4xl w-full">
          <img 
            src={imageUri} 
            alt="Enhanced Document" 
            className="w-full h-auto block"
          />
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
            <div className="bg-black/75 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
              <ImageIcon className="w-4 h-4 inline mr-2" />
              Enhanced Preview
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentPreview;
