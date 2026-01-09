
import React, { useState } from 'react';
import { refuteNegativeThought } from '../services/geminiService';

interface EmergencySOSProps {
  userName: string;
  positiveHistory: string[];
  onClose: () => void;
}

const EmergencySOS: React.FC<EmergencySOSProps> = ({ userName, positiveHistory, onClose }) => {
  const [negativeThought, setNegativeThought] = useState('');
  const [intervention, setIntervention] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSOS = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!negativeThought.trim()) return;
    setLoading(true);
    const result = await refuteNegativeThought(negativeThought, positiveHistory, userName);
    setIntervention(result);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-red-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8 relative overflow-hidden animate-in zoom-in duration-300">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center font-serif">
            <span className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center mr-3">
              <i className="fas fa-heart-pulse animate-pulse"></i>
            </span>
            SOS: Spiral Interruption
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {!intervention ? (
          <form onSubmit={handleSOS} className="space-y-6">
            <p className="text-gray-600 text-lg leading-relaxed">
              {userName}, be honest with me—what is the loud negative thought your brain is repeating right now?
            </p>
            <textarea
              autoFocus
              value={negativeThought}
              onChange={(e) => setNegativeThought(e.target.value)}
              placeholder="e.g., 'I'm not doing enough', 'I'm failing'..."
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-red-500 focus:ring-0 transition outline-none text-lg resize-none shadow-inner"
              rows={3}
            />
            <button
              disabled={loading || !negativeThought.trim()}
              className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-200 hover:bg-red-700 transition disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? <i className="fas fa-circle-notch fa-spin mr-3"></i> : <i className="fas fa-bolt mr-3"></i>}
              {loading ? "Analyzing Bias..." : "Rewire the Spiral"}
            </button>
          </form>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-500">
            <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
              <div className="prose prose-red text-red-900 whitespace-pre-wrap leading-relaxed italic font-serif text-lg">
                {intervention}
              </div>
            </div>
            <div className="flex justify-center">
              <button
                onClick={onClose}
                className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold shadow-xl hover:bg-gray-800 transition"
              >
                I am Grounded Now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmergencySOS;
