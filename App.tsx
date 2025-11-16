import React, { useState } from 'react';
import Header from './components/Header';
import UploadArea from './components/UploadArea';
import { Spinner } from './components/Spinner';
import DocumentPreview from './components/DocumentPreview';
import { enhanceDocumentWithGemini } from './services/geminiService';
import { ProcessingState } from './types';
import { Wand2, Scan, CheckCircle2, Sparkles, Eraser } from 'lucide-react';

function App() {
  const [state, setState] = useState<ProcessingState>(ProcessingState.IDLE);
  const [file, setFile] = useState<File | null>(null);
  const [resultImage, setResultImage] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setState(ProcessingState.UPLOADING);
    // Simulate small upload delay for UX
    setTimeout(() => {
      setState(ProcessingState.IDLE); // Ready to process
    }, 600);
  };

  const handleProcess = async () => {
    if (!file) return;
    
    setState(ProcessingState.ANALYZING);
    setError(null);

    try {
      // Step 1: Processing phases simulation for UX
      setTimeout(() => setState(ProcessingState.ENHANCING), 2000);

      // Step 2: Call Gemini
      const imageUri = await enhanceDocumentWithGemini(file);
      
      setResultImage(imageUri);
      setState(ProcessingState.COMPLETE);
    } catch (err: any) {
      setError(err.message || "An error occurred while enhancing the document.");
      setState(ProcessingState.ERROR);
    }
  };

  const reset = () => {
    setFile(null);
    setResultImage("");
    setState(ProcessingState.IDLE);
    setError(null);
  };

  // If complete, show the preview component full screen
  if (state === ProcessingState.COMPLETE) {
    return (
      <div className="h-screen flex flex-col bg-slate-50">
        <Header />
        <div className="flex-1 overflow-hidden relative">
           <DocumentPreview imageUri={resultImage} onBack={reset} />
           
           {/* Success Toast */}
           <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-4 py-2 rounded-full shadow-lg text-sm flex items-center gap-2 animate-[slideUp_0.5s_ease-out]">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              Document Enhanced Successfully
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto w-full">
        
        <div className="text-center mb-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            AI Document Auto-Correct <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">
              Preserve Content, Perfect Quality
            </span>
          </h2>
          <p className="text-lg text-slate-600">
            Upload your scans or photos. Our AI automatically deskews, crops, cleans shadows, and sharpens text—while keeping every signature and stamp exactly as is.
          </p>
        </div>

        {state === ProcessingState.ERROR && (
           <div className="mb-8 w-full max-w-2xl bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 flex items-center justify-between">
              <span>{error}</span>
              <button onClick={reset} className="text-sm font-semibold underline">Try Again</button>
           </div>
        )}

        {(state === ProcessingState.ANALYZING || state === ProcessingState.ENHANCING) ? (
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-12 flex flex-col items-center text-center border border-slate-100">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-primary-100 rounded-full animate-ping opacity-25"></div>
              <div className="relative bg-white p-4 rounded-full border-2 border-primary-100">
                 <Spinner size="lg" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              {state === ProcessingState.ANALYZING ? 'Analyzing Document Structure...' : 'Enhancing & Cleaning...'}
            </h3>
            <p className="text-slate-500">
              {state === ProcessingState.ANALYZING 
                ? 'Detecting edges, text alignment, and signatures.' 
                : 'Straightening, removing noise, and sharpening text.'}
            </p>
          </div>
        ) : (
          <div className="w-full max-w-xl mx-auto space-y-8">
            
            {/* Upload & Preview */}
            <div className="space-y-6">
              {!file ? (
                 <UploadArea onFileSelect={handleFileSelect} />
              ) : (
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                   <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                          <Scan className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 truncate max-w-[200px]">{file.name}</p>
                          <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <button onClick={() => setFile(null)} className="text-sm text-red-500 hover:text-red-700 font-medium">
                        Remove
                      </button>
                   </div>
                   <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 w-full rounded-full"></div>
                   </div>
                   <p className="text-right text-xs text-green-600 mt-2 font-medium flex items-center justify-end gap-1">
                     <CheckCircle2 className="w-3 h-3" /> Ready to process
                   </p>
                </div>
              )}
            </div>

            {/* Action Button */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between text-sm text-slate-600 px-1">
                     <span className="flex items-center gap-2"><Eraser className="w-4 h-4" /> Clean Background</span>
                     <span className="flex items-center gap-2"><Scan className="w-4 h-4" /> Auto-Straighten</span>
                  </div>
                  <button
                    onClick={handleProcess}
                    disabled={!file}
                    className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform flex items-center justify-center gap-2
                      ${!file 
                        ? 'bg-slate-100 text-slate-300 cursor-not-allowed' 
                        : 'bg-primary-600 text-white hover:bg-primary-700 hover:scale-[1.02] hover:shadow-primary-500/30'
                      }
                    `}
                  >
                    <Wand2 className="w-5 h-5" />
                    Auto-Correct Document
                  </button>
                </div>
                
                {!file && (
                  <p className="text-center text-xs text-slate-400 mt-3">
                    Upload an image to begin
                  </p>
                )}
            </div>

          </div>
        )}
      </main>
    </div>
  );
}

export default App;
