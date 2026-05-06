import React, { useRef, useState } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import DetectionResults from './components/DetectionResults';
import History from './components/History';
import { Toaster } from 'react-hot-toast';

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);
  const [history, setHistory] = useState([]);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (file) => {
    if (!file) return;

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setIsAnalyzing(true);
    setProgress(0);
    setResults(null);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);

        const fake = Math.random() > 0.5;
        const fakeResult = {
          isFake: fake,
          confidence: Math.floor(70 + Math.random() * 25),
          issues: fake
            ? ['Text alignment mismatch', 'Font inconsistency', 'Low quality screenshot']
            : [],
          timestamp: new Date().toISOString(),
          fileName: file.name,
        };

        setResults(fakeResult);
        setHistory((prev) => [fakeResult, ...prev].slice(0, 6));
        setIsAnalyzing(false);
      }
    }, 200);
  };

  const resetAll = () => {
    setIsAnalyzing(false);
    setProgress(0);
    setResults(null);
    setPreview(null);
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100">
      <Toaster position="top-right" />
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <UploadSection
              onUpload={handleImageUpload}
              isAnalyzing={isAnalyzing}
              progress={progress}
              preview={preview}
              resetAll={resetAll}
              selectedFile={selectedFile}
              fileInputRef={fileInputRef}
            />

            {results && <DetectionResults results={results} />}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-slate-100 sticky top-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Live Status</h2>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-slate-600 mb-2">
                    <span>Analysis Progress</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={resetAll}
                  className="w-full py-3 rounded-2xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                >
                  Reset Upload
                </button>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-sm text-slate-500">Selected File</p>
                  <p className="font-medium text-slate-900 mt-1">
                    {selectedFile ? selectedFile.name : 'No file selected'}
                  </p>
                </div>

                {preview && (
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-56 object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <History history={history} />
      </main>
    </div>
  );
}

export default App;