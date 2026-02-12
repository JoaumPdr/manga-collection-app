import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Activity, BookOpen, Layers } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('library');

  return (
    <div className="flex h-screen w-screen bg-background text-white overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-background to-black">
      {/* Background ambient effects */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      <Sidebar currentView={currentView} onChangeView={setCurrentView} />

      <main className="flex-1 h-full p-6 overflow-hidden relative">
        <div className="h-full w-full glass-panel p-6 overflow-y-auto animate-in fade-in zoom-in duration-300">
          {currentView === 'library' && <LibraryView />}
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'add' && <AddWorkView />}
        </div>
      </main>
    </div>
  );
}

// Temporary placeholders
function LibraryView() {
  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <Layers className="w-8 h-8 text-primary" />
        Your Collection
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="group relative aspect-[2/3] rounded-xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-[1.02]">
            <div className="absolute inset-0 bg-gray-800 animate-pulse" />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="font-bold text-lg">Manga Title {i}</h3>
              <p className="text-sm text-gray-300">Author Name</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <Activity className="w-8 h-8 text-secondary" />
        Dashboard
      </h2>
      <div className="grid grid-cols-3 gap-6">
        <div className="glass-panel p-6 bg-white/5">
          <h3 className="text-gray-400 mb-2">Total Volumes</h3>
          <p className="text-4xl font-bold">1,240</p>
        </div>
        <div className="glass-panel p-6 bg-white/5">
          <h3 className="text-gray-400 mb-2">Completion</h3>
          <p className="text-4xl font-bold text-primary">85%</p>
        </div>
        <div className="glass-panel p-6 bg-white/5">
          <h3 className="text-gray-400 mb-2">Value</h3>
          <p className="text-4xl font-bold text-green-400">R$ 15k</p>
        </div>
      </div>
    </div>
  );
}

function AddWorkView() {
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImport = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-20 text-center">
      <h2 className="text-3xl font-bold mb-2">Add New Work</h2>
      <p className="text-gray-400 mb-8">Import metadata automatically from AniList/Firecrawl</p>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex gap-2 p-2 bg-surface rounded-lg">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter manga title (e.g. Naruto)"
            className="flex-1 bg-transparent border-none outline-none px-4 text-lg placeholder-gray-600"
          />
          <button
            onClick={handleImport}
            disabled={loading}
            className="bg-white text-black px-6 py-2 rounded-md font-bold hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            {loading ? 'Importing...' : 'Import'}
          </button>
        </div>
      </div>

      {result && (
        <div className="mt-8 glass-panel p-6 text-left flex gap-6 animate-in fade-in slide-in-from-bottom-4">
          <img src={result.coverUrl} className="w-32 rounded-lg shadow-lg" alt="Cover" />
          <div>
            <h3 className="text-2xl font-bold text-primary">{result.title}</h3>
            <p className="text-lg text-gray-300">{result.author}</p>
            <p className="mt-2 text-sm text-gray-400 line-clamp-3">{result.description}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App;
