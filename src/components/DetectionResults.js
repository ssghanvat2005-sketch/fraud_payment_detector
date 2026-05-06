import React from 'react';

function DetectionResults({ results }) {
  const fake = results.isFake;

  return (
    <section className="mt-10">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div
          className={`px-6 sm:px-8 py-6 text-white ${
            fake
              ? 'bg-gradient-to-r from-red-500 to-rose-600'
              : 'bg-gradient-to-r from-green-500 to-emerald-600'
          }`}
        >
          <h2 className="text-3xl font-bold">
            {fake ? 'Fake Detected' : 'Authentic Screenshot'}
          </h2>
          <p className="mt-2 text-white/90">
            Confidence: {results.confidence}%
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-2xl p-5">
              <p className="text-sm text-slate-500">Uploaded File</p>
              <p className="font-semibold text-slate-900 mt-1">
                {results.fileName}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-5">
              <p className="text-sm text-slate-500">Timestamp</p>
              <p className="font-semibold text-slate-900 mt-1">
                {new Date(results.timestamp).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Detected Issues
            </h3>

            {results.issues.length === 0 ? (
              <div className="p-4 rounded-2xl bg-green-50 text-green-700 border border-green-200">
                No major fake indicators found.
              </div>
            ) : (
              <ul className="space-y-3">
                {results.issues.map((issue, index) => (
                  <li
                    key={index}
                    className="p-4 rounded-2xl bg-red-50 text-red-700 border border-red-200"
                  >
                    {issue}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DetectionResults;