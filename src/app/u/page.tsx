'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function GreenCartAnalyzer() {
  const [link, setLink] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    setResult('');

    try {
      const res = await fetch('/api/v1/greencart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productLink: link }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');

      setResult(data.result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || 'Failed to analyze');
      } else {
        setError('Failed to analyze');
      }
    } finally {
      setLoading(false);
    }
  };

  // Split response into segments by headings like "1.", "2.", "3."
  const segments = result.split(/(?=\n*\d+\.\s)/).filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-gray-800 rounded-xl shadow-xl p-6 space-y-6">
        <h1 className="text-3xl font-bold text-green-400">GreenCart Analyzer 🌿</h1>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Paste product link..."
            className="flex-1 p-3 border border-gray-700 rounded-lg bg-gray-900 text-gray-100 focus:outline-none focus:ring focus:border-green-500"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !link}
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            {loading ? 'Analyzing...' : 'Analyze'}
          </button>
        </div>

        {error && (
          <div className="text-red-400 border border-red-500 p-3 rounded">
            ⚠️ {error}
          </div>
        )}

        {segments.length > 0 && (
          <div className="space-y-8">
            {segments.map((section, index) => (
              <div
                key={index}
                className={`rounded-lg p-5 ${
                  index === 0
                    ? 'bg-gray-700 border-l-4 border-green-400'
                    : index === 1
                    ? 'bg-gray-800 border-l-4 border-blue-400'
                    : 'bg-gray-900 border-l-4 border-purple-400'
                }`}
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: (props) => <h2 className="text-xl font-bold mb-3" {...props} />,
                    h2: (props) => <h3 className="text-lg font-semibold mb-2" {...props} />,
                    li: (props) => <li className="list-disc ml-6 mb-1" {...props} />,
                    table: (props) => (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse border border-gray-600" {...props} />
                      </div>
                    ),
                    th: (props) => <th className="border border-gray-600 p-2 bg-gray-700" {...props} />,
                    td: (props) => <td className="border border-gray-600 p-2" {...props} />,
                  }}
                >
                  {section.trim()}
                </ReactMarkdown>
              </div>
            ))}
            {/* Buy Greener Button */}
            <div className="flex flex-col items-center mt-10 space-y-2">
            <button
                onClick={() => alert('Redirecting to greener options...')}
                className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-10 py-4 rounded-2xl text-lg font-bold shadow-lg hover:shadow-xl transition duration-300 flex items-center gap-2"
            >
                <span className="group-hover:animate-bounce">🌱</span>
                Buy Greener
            </button>
            <p className="text-sm text-green-300">
                **Get rewarded with <span className="font-semibold">10–50 Green Coins</span> for choosing sustainable products!🌍
            </p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
