
import React, { useState, useRef } from 'react';
import { editMirrorImage } from '../services/geminiService';

const MirrorCanvas: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImage(ev.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setEditing(true);
    const edited = await editMirrorImage(image, prompt);
    if (edited) setResult(edited);
    setEditing(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-indigo-900 text-white p-10 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-serif font-bold mb-4">The Mirror of Visualization</h2>
          <p className="text-indigo-100 max-w-xl text-lg">
            Use AI to visualize your core strengths. Upload a photo and tell the Mirror which quality you want to see reflected in yourself today.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-dashed border-gray-200 group relative">
            {image ? (
              <>
                <img src={image} className="w-full h-full object-cover" alt="Source" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </>
            ) : (
              <div className="text-center cursor-pointer p-8" onClick={() => fileInputRef.current?.click()}>
                <i className="fas fa-cloud-upload-alt text-4xl text-indigo-300 mb-4"></i>
                <p className="text-gray-500 font-medium">Upload a clear photo of yourself</p>
                <p className="text-gray-400 text-sm mt-1">Portrait orientation works best</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileUpload} 
            />
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-semibold text-gray-700">Reflect this strength:</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'Resilient Heart', 'Deep Wisdom', 'Quiet Strength'"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition outline-none resize-none"
              rows={3}
            />
            <button
              onClick={handleEdit}
              disabled={!image || !prompt || editing}
              className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {editing ? <i className="fas fa-spinner fa-spin mr-2"></i> : <i className="fas fa-wand-sparkles mr-2"></i>}
              {editing ? "Consulting the Mirror..." : "Gaze into the Truth"}
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[400px]">
          {result ? (
            <div className="w-full h-full animate-in fade-in duration-1000">
               <img src={result} className="w-full h-auto rounded-2xl shadow-xl" alt="Result" />
               <p className="text-center mt-6 text-indigo-600 font-serif italic text-lg">"How you were always meant to be seen."</p>
            </div>
          ) : (
            <div className="text-center p-12 space-y-4">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-200 text-3xl">
                <i className="fas fa-eye"></i>
              </div>
              <p className="text-gray-400 font-medium">Your reflection will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MirrorCanvas;
