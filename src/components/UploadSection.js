import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

function UploadSection({
  onUpload,
  isAnalyzing,
  progress,
  preview,
  resetAll,
  selectedFile,
  fileInputRef,
}) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;
      onUpload(file);
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
    disabled: isAnalyzing,
  });

  return (
    <section className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sm:p-8">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center cursor-pointer transition-all ${
          isDragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50'
        } ${isAnalyzing ? 'opacity-70 cursor-not-allowed' : 'hover:border-blue-400 hover:shadow-lg'}`}
      >
        <input {...getInputProps()} ref={fileInputRef} />
        <div className="flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl">
            ⬆
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {isAnalyzing ? 'Analyzing screenshot...' : 'Upload payment screenshot'}
            </h2>
            <p className="text-slate-500 mt-2">
              Drag and drop an image here, or click to choose a file.
            </p>
          </div>

          {selectedFile && (
            <div className="w-full max-w-md mt-4 p-4 rounded-2xl bg-white border border-slate-200 text-left">
              <p className="text-sm text-slate-500">Selected file</p>
              <p className="font-medium text-slate-900 break-all">{selectedFile.name}</p>
            </div>
          )}

          {preview && !isAnalyzing && (
            <div className="mt-4 w-full max-w-md">
              <p className="text-sm text-slate-500 mb-2">Preview</p>
              <img
                src={preview}
                alt="preview"
                className="w-full max-h-80 object-cover rounded-2xl border border-slate-200 shadow-md"
              />
            </div>
          )}

          {isAnalyzing && (
            <div className="w-full max-w-md mt-4">
              <div className="flex justify-between text-sm text-slate-600 mb-2">
                <span>Processing</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            <button
              type="button"
              className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              Choose File
            </button>

            <button
              type="button"
              onClick={resetAll}
              className="px-6 py-3 rounded-2xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UploadSection;