
import React, { useState } from 'react';
import { internalizeCompliment } from '../services/geminiService';

interface InternalizerProps {
  text: string;
  userName: string;
  onComplete: () => void;
  onCancel: () => void;
}

const Internalizer: React.FC<InternalizerProps> = ({ text, userName, onComplete, onCancel }) => {
  const [guide, setGuide] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  const startProcessing = async () => {
    setLoading(true);
    const result = await internalizeCompliment(text, userName);
    setGuide(result);
    setLoading(false);
    setStep(1);
  };

  return (
    <div className="fixed inset-0 bg-indigo-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        {step === 0 && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 font-serif">Deep Internalization for {userName}</h2>
            <p className="text-gray-600 mb-8 italic">"We receive thousands of inputs a day, but our brains are wired to remember the 1% that is negative. Let's fix that biology, {userName}."</p>
            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 mb-8">
              <p className="text-indigo-900 font-medium text-lg">"{text}"</p>
            </div>
            <div className="flex space-x-3 justify-center">
              <button onClick={onCancel} className="px-6 py-3 text-gray-500 hover:text-gray-700 font-medium transition">
                Skip for now
              </button>
              <button 
                onClick={startProcessing}
                disabled={loading}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition flex items-center"
              >
                {loading ? <i className="fas fa-circle-notch fa-spin mr-2"></i> : null}
                Internalize Truth
              </button>
            </div>
          </div>
        )}

        {step === 1 && guide && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 font-serif">Cognitive Rewiring</h3>
            <div className="prose prose-indigo text-gray-700 whitespace-pre-wrap leading-relaxed italic border-l-4 border-indigo-100 pl-4 py-1">
              {guide}
            </div>
            <div className="pt-6 flex justify-end">
              <button 
                onClick={onComplete}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition"
              >
                I Believe This
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Internalizer;
