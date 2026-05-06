import React from 'react';

function History({ history }) {
  return (
    <section className="mt-12 pb-12">
      <h2 className="text-2xl font-bold text-slate-900 mb-5">Recent Analyses</h2>

      {history.length === 0 ? (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-slate-500">
          No analyses yet. Upload a screenshot to see results here.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {history.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 ${
                  item.isFake ? 'bg-red-100' : 'bg-green-100'
                }`}
              >
                {item.isFake ? '❌' : '✅'}
              </div>
              <p className="font-semibold text-slate-900">
                {item.isFake ? 'Fake Detected' : 'Authentic'}
              </p>
              <p className="text-sm text-slate-500 mt-1">{item.confidence}% confidence</p>
              <p className="text-xs text-slate-400 mt-2">
                {new Date(item.timestamp).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default History;