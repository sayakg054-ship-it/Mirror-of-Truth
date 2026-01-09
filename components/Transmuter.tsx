
import React, { useState } from 'react';
import { transmuteNegativeComment } from '../services/geminiService';

interface TransmuterProps {
  userName: string;
  onAddTruth: (text: string) => void;
}

const Transmuter: React.FC<TransmuterProps> = ({ userName, onAddTruth }) => {
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ reframed: string, activities: string[] } | null>(null);

  const handleTransmute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setLoading(true);
    try {
      const data = await transmuteNegativeComment(comment, userName);
      setResult(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col h-full relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-50 rounded-full opacity-50 blur-3xl pointer-events-none"></div>
      
      <div className="mb-6 relative z-10">
        <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-4 shadow-sm shadow-purple-100">
          <i className="fas fa-flask text-xl"></i>
        </div>
        <h3 className="text-xl font-serif font-bold text-gray-900">Transmute a Shadow</h3>
        <p className="text-sm text-gray-500 mt-1">Carrying a harsh comment? Reframe the toxicity into growth.</p>
      </div>

      {!result ? (
        <form onSubmit={handleTransmute} className="space-y-4 flex-1 flex flex-col relative z-10">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What negative comment or thought is sticking to you?"
            className="w-full flex-1 px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-purple-500 transition outline-none resize-none text-gray-800"
            rows={4}
          />
          <button 
            type="submit" 
            disabled={loading || !comment.trim()}
            className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold shadow-lg shadow-purple-100 hover:bg-purple-700 transition flex items-center justify-center disabled:opacity-50"
          >
            {loading ? <i className="fas fa-circle-notch fa-spin mr-3"></i> : <i className="fas fa-fire mr-3"></i>}
            {loading ? "Transmuting..." : "Dissolve Toxicity"}
          </button>
        </form>
      ) : (
        <div className="flex-1 flex flex-col space-y-6 animate-in fade-in slide-in-from-right duration-500 relative z-10">
          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 relative overflow-hidden">
             <div className="flex items-center space-x-2 text-purple-600 font-bold text-[10px] uppercase tracking-widest mb-3">
               <i className="fas fa-gem"></i>
               <span>Reframed Truth</span>
             </div>
             <p className="text-purple-900 italic font-serif leading-relaxed">"{result.reframed}"</p>
          </div>
          
          <div className="space-y-3">
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Detox Exercise</p>
             <div className="bg-gray-50 p-4 rounded-xl text-xs text-gray-600 leading-relaxed border border-gray-100">
                {result.activities[0]}
             </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-auto pt-4">
             <button 
                onClick={() => { setResult(null); setComment(''); }}
                className="py-3 px-4 bg-gray-100 text-gray-500 rounded-xl font-bold text-xs hover:bg-gray-200 transition"
              >
                Clear Lab
              </button>
              <button 
                onClick={() => {
                  onAddTruth(result.reframed);
                  setResult(null);
                  setComment('');
                }}
                className="py-3 px-4 bg-purple-600 text-white rounded-xl font-bold text-xs hover:bg-purple-700 transition shadow-lg shadow-purple-100"
              >
                Save as Truth
              </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Transmuter;
