import { Header } from './Header';
import { Grid, List, ChevronDown, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function CreatorDashboard() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('Open Feedback');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#d4e9f7]">
      <Header showUserMenu={true} breadcrumb="Creator Dashboard" />
      
      <div className="max-w-[1200px] mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl text-[#00857c]">
            Creator Dashboard
          </h1>
          <button 
            onClick={() => navigate('/exploration-editor')}
            className="bg-[#00857c] text-white px-6 py-2 rounded hover:bg-[#006b63] transition-colors"
          >
            + CREATE EXPLORATION
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">Average Rating</div>
              <div className="text-2xl">N/A</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">Total Plays</div>
              <div className="text-2xl">0</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">Open Feedback</div>
              <div className="text-2xl">0</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600 mb-2">Subscribers</div>
              <div className="text-2xl">0</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between border-b border-gray-200 mb-6">
            <div className="flex gap-6">
              <button className="text-[#00857c] border-b-2 border-[#00857c] pb-3">
                EXPLORATIONS
              </button>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Sort By:</span>
                <button className="flex items-center gap-1 text-sm">
                  {sortBy} <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-[#00857c] text-white' : 'bg-gray-100 text-gray-600'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-[#00857c] text-white' : 'bg-gray-100 text-gray-600'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-[#c0504d] h-32 flex items-center justify-center">
                <Lightbulb className="w-12 h-12 text-white" />
              </div>
              <div className="p-4">
                <h3 className="text-lg mb-2">Untitled</h3>
                <p className="text-xs text-gray-500">EXPLORATION • PRIVATE</p>
                <p className="text-xs text-gray-500 mt-1">Publish it to receive statistics.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}