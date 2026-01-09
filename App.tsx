
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Internalizer from './components/Internalizer';
import MirrorCanvas from './components/MirrorCanvas';
import EmergencySOS from './components/EmergencySOS';
import Transmuter from './components/Transmuter';
import { Compliment, AppView, StrengthCluster } from './types';
import { clusterStrengths } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);
  const [userName, setUserName] = useState<string>(localStorage.getItem('mirror_username') || '');
  const [nameInput, setNameInput] = useState('');
  const [compliments, setCompliments] = useState<Compliment[]>(() => {
    const saved = localStorage.getItem('mirror_compliments');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        text: "You have an incredible way of making people feel heard.",
        source: "Sarah M.",
        date: "Oct 12",
        internalized: true,
        reflections: []
      },
      {
        id: '2',
        text: "Your dedication to solving hard problems is inspiring.",
        source: "Manager",
        date: "Nov 5",
        internalized: false,
        reflections: []
      }
    ];
  });
  const [newCompliment, setNewCompliment] = useState('');
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [isEmergency, setIsEmergency] = useState(false);
  const [clusters, setClusters] = useState<StrengthCluster[]>([]);
  const [loadingClusters, setLoadingClusters] = useState(false);

  useEffect(() => {
    localStorage.setItem('mirror_compliments', JSON.stringify(compliments));
    if (userName && compliments.length > 0) {
      updateClusters();
    }
  }, [compliments, userName]);

  const updateClusters = async () => {
    if (!userName) return;
    setLoadingClusters(true);
    try {
      const texts = compliments.map(c => c.text);
      const result = await clusterStrengths(texts, userName);
      setClusters(result);
    } catch (e) {
      console.error(e);
    }
    setLoadingClusters(false);
  };

  const addCompliment = (text: string, source: string = "Manual Entry") => {
    if (!text.trim()) return null;
    const item: Compliment = {
      id: Date.now().toString(),
      text,
      source,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      internalized: false,
      reflections: []
    };
    setCompliments(prev => [item, ...prev]);
    return item.id;
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = addCompliment(newCompliment, "Positive Input");
    if (id) {
      setNewCompliment('');
      setProcessingId(id);
    }
  };

  const deleteCompliment = (id: string) => {
    if (confirm("Are you sure you want to remove this memory?")) {
      setCompliments(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
      localStorage.setItem('mirror_username', nameInput.trim());
    }
  };

  const markInternalized = (id: string) => {
    setCompliments(prev => prev.map(c => c.id === id ? { ...c, internalized: true } : c));
    setProcessingId(null);
  };

  const activeProcessingCompliment = compliments.find(c => c.id === processingId);

  if (!userName) {
    return (
      <div className="fixed inset-0 bg-indigo-50 flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-xl shadow-indigo-100">
            <i className="fas fa-magic text-3xl"></i>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-serif font-bold text-gray-900">Mirror of Truth</h1>
            <p className="text-gray-500 leading-relaxed">Your brain is wired to remember the 1% that is negative. We built a tool to fix that biology.</p>
          </div>
          <form onSubmit={handleNameSubmit} className="space-y-4">
            <input
              autoFocus
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="What should we call you?"
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 transition outline-none text-center text-xl font-medium"
            />
            <button
              disabled={!nameInput.trim()}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition active:scale-95 disabled:opacity-50"
            >
              Enter the Mirror
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <Layout activeView={view} setActiveView={setView}>
      {view === AppView.DASHBOARD && (
        <div className="space-y-16 pb-12">
          {/* Hero Section */}
          <section className="text-center py-8 space-y-6">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
              Reclaim your narrative, {userName}.
            </h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed italic">
              "We receive thousands of inputs a day, but our brains are wired to remember the 1% that is negative. We built a tool to fix that biology."
            </p>
          </section>

          {/* Combined Input Section */}
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Add Positive Evidence */}
            <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="mb-6">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4">
                  <i className="fas fa-sparkles text-xl"></i>
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900">Capture a Spark</h3>
                <p className="text-sm text-gray-500 mt-1">Found a piece of evidence of your value? Store it here.</p>
              </div>
              <form onSubmit={handleAddSubmit} className="space-y-4 flex-1 flex flex-col">
                <textarea 
                  value={newCompliment}
                  onChange={(e) => setNewCompliment(e.target.value)}
                  placeholder="Paste a compliment, a success, or a moment of pride..."
                  className="w-full flex-1 px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 transition outline-none resize-none text-gray-800"
                  rows={4}
                />
                <button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100 flex items-center justify-center">
                  <i className="fas fa-plus mr-2"></i> Save Truth
                </button>
              </form>
            </section>

            {/* Transmute Negative Noise */}
            <Transmuter 
              userName={userName} 
              onAddTruth={(text) => {
                const id = addCompliment(text, "Reframed Truth");
                if (id) setProcessingId(id);
              }} 
            />
          </div>

          {/* Patterns Section */}
          <section className="pt-8">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-3xl font-serif font-bold text-gray-900">Emerging Strengths</h3>
              <div className="text-[10px] bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full font-bold uppercase tracking-widest flex items-center">
                <i className="fas fa-microchip mr-2"></i> Personality Vector Analysis
              </div>
            </div>
            
            {loadingClusters ? (
              <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-56 bg-white/50 rounded-[2.5rem] animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-8">
                {clusters.length > 0 ? clusters.map((cluster, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <i className="fas fa-gem text-xl"></i>
                    </div>
                    <h4 className="font-bold text-xl mb-3 text-gray-900">{cluster.name}</h4>
                    <p className="text-gray-500 text-sm mb-6 leading-relaxed italic">{cluster.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {cluster.associatedSnippets?.map((s, si) => (
                        <span key={si} className="text-[9px] bg-gray-50 text-gray-400 px-3 py-1.5 rounded-full border border-gray-100 font-bold uppercase tracking-tighter">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )) : (
                  <div className="md:col-span-3 py-16 text-center bg-white/30 rounded-[3rem] border-2 border-dashed border-gray-200">
                    <p className="text-gray-400 font-medium text-lg italic">Patterns of your value will appear here as you collect more truth.</p>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* History Gallery */}
          <section>
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-3xl font-serif font-bold text-gray-900">Gallery of Truth</h3>
              <p className="text-sm text-gray-400 font-medium">{compliments.length} Moments Captured</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {compliments.length > 0 ? compliments.map(c => (
                <div key={c.id} className="relative bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden">
                  {/* Status Indicator */}
                  <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-10 blur-3xl transition-colors ${c.internalized ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                  
                  <div className="relative z-10 space-y-4 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500/50">{c.source}</span>
                      <div className={`w-3 h-3 rounded-full ${c.internalized ? 'bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]' : 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)] animate-pulse'}`}></div>
                    </div>
                    <p className="text-gray-900 font-medium leading-relaxed text-xl font-serif">"{c.text}"</p>
                  </div>

                  <div className="relative z-10 pt-8 mt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-xs text-gray-300 font-bold">{c.date}</span>
                    <div className="flex items-center space-x-2">
                      {!c.internalized && (
                        <button 
                          onClick={() => setProcessingId(c.id)}
                          className="px-4 py-2 text-indigo-600 font-bold text-xs bg-indigo-50 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                        >
                          Internalize
                        </button>
                      )}
                      <button 
                        onClick={() => deleteCompliment(c.id)}
                        className="p-2.5 text-gray-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        title="Delete this bad memory"
                      >
                        <i className="fas fa-trash-alt text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="md:col-span-3 text-center py-24 bg-white/50 rounded-[3rem] border-2 border-dashed border-gray-200">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                    <i className="fas fa-feather-alt text-3xl"></i>
                  </div>
                  <h4 className="text-xl font-serif font-bold text-gray-400">Your Gallery is quiet.</h4>
                  <p className="text-gray-300 mt-2 max-w-xs mx-auto">Start capturing Sparks or Transmuting shadows to fill this space with truth.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {view === AppView.MIRROR && <MirrorCanvas />}

      {/* Internalization Modal */}
      {activeProcessingCompliment && (
        <Internalizer 
          text={activeProcessingCompliment.text} 
          userName={userName}
          onComplete={() => markInternalized(activeProcessingCompliment.id)}
          onCancel={() => setProcessingId(null)}
        />
      )}

      {/* Emergency SOS Button */}
      <button
        onClick={() => setIsEmergency(true)}
        className="fixed bottom-24 right-6 md:bottom-12 md:right-12 w-16 h-16 bg-red-600 text-white rounded-full shadow-2xl shadow-red-200 flex items-center justify-center group hover:bg-red-700 transition-all active:scale-95 z-[90] hover:rotate-12"
        title="Emergency Interruption"
      >
        <i className="fas fa-bolt text-2xl group-hover:scale-110 transition"></i>
        <div className="absolute right-full mr-6 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap shadow-xl">
          Spiral Interruption
        </div>
      </button>

      {isEmergency && (
        <EmergencySOS 
          userName={userName}
          positiveHistory={compliments.filter(c => c.internalized).map(c => c.text)}
          onClose={() => setIsEmergency(false)} 
        />
      )}
    </Layout>
  );
};

export default App;
