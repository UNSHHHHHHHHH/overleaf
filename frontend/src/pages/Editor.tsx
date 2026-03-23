import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Share2, Settings } from 'lucide-react';

const Editor: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <header className="bg-gray-800 border-b border-gray-700 h-12 flex items-center px-4 gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Dashboard
        </Link>
        <div className="flex-1 text-center">
          <span className="text-sm font-medium text-gray-300">Project: {id}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded text-sm transition-colors">
            <Save className="w-4 h-4" />
            Save
          </button>
          <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-green-500">O</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-300 mb-2">LaTeX Editor</h2>
          <p className="text-gray-500 text-sm max-w-sm">
            The collaborative editor is under construction. Real-time collaboration powered by Socket.io will be available soon.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Editor;
