import { useState } from 'react';
import { Header } from './Header';
import { 
  Pencil, 
  Play, 
  Settings, 
  BarChart3, 
  Clock, 
  MessageSquare, 
  HelpCircle,
  X,
  ChevronDown,
  ChevronUp,
  User
} from 'lucide-react';

export function ExplorationEditor() {
  const [isIntroductionExpanded, setIsIntroductionExpanded] = useState(true);
  const [isInteractionExpanded, setIsInteractionExpanded] = useState(true);
  const [isCheckpoint, setIsCheckpoint] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header showUserMenu={true} />
      
      <div className="bg-[#0277bd] text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6 flex-1">
          <div>
            <h1 className="text-xl">Exploration Editor</h1>
            <span className="text-xs opacity-90">Last edited 4 minutes ago</span>
          </div>
          
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <span className="text-sm whitespace-nowrap">Created 1 question out of 10 parts (10%)</span>
            <div className="flex-1 bg-white bg-opacity-30 rounded-full h-2">
              <div className="bg-white rounded-full h-2 w-[10%]"></div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded">
            <Pencil className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded">
            <Play className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded">
            <Settings className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded">
            <BarChart3 className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded">
            <Clock className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded">
            <MessageSquare className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white hover:bg-opacity-20 rounded">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex">
        <div className="flex-1 p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 120px)' }}>
          {/* Introduction Section */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="border-b border-gray-200 px-6 py-3">
              <h2 className="text-lg">Introduction</h2>
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="checkpoint"
                  checked={isCheckpoint}
                  onChange={(e) => setIsCheckpoint(e.target.checked)}
                  className="w-4 h-4"
                />
                <label htmlFor="checkpoint" className="text-sm text-gray-700">
                  Set as a checkpoint for learners
                </label>
              </div>
            </div>
            
            <div className="p-6">
              <div className="border-2 border-gray-300 rounded-lg p-6 bg-gray-50 relative">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white border-2 border-gray-400 rounded-full flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <p className="text-gray-700">
                      This is the first card of your exploration. Use this space to introduce your topic and engage the learner. Then ask them a question.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center gap-4">
                  <span>Created: Dec 9, 2025, 8:06 PM</span>
                  <span>Last edited: Dec 9, 2025, 8:06 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interaction Section */}
          <div className="bg-white rounded-lg shadow mb-6">
            <button
              onClick={() => setIsInteractionExpanded(!isInteractionExpanded)}
              className="w-full border-b border-gray-200 px-6 py-3 flex items-center justify-between"
            >
              <h2 className="text-lg">Interaction ( Graph Theory )</h2>
              {isInteractionExpanded ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
            
            {isInteractionExpanded && (
              <div className="p-6">
                <div className="border-2 border-gray-300 rounded-lg p-6 bg-blue-50">
                  <div className="flex items-start gap-3 mb-6">
                    <div className="w-8 h-8 bg-[#0277bd] rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700">tfgyuhio</p>
                    </div>
                  </div>

                  <div className="bg-white border-2 border-gray-300 rounded-lg p-4 relative">
                    <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                    
                    <div className="flex gap-4 mb-4">
                      <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2">
                        <span>➕</span> Move
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2">
                        <span>🔗</span> Add Edge
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2">
                        <span>➖</span> Delete
                      </button>
                    </div>

                    <div className="relative h-64 border border-gray-300 rounded bg-white">
                      {/* Graph visualization */}
                      <svg className="w-full h-full">
                        <line 
                          x1="100" y1="100" 
                          x2="250" y2="200" 
                          stroke="black" 
                          strokeWidth="2"
                        />
                        <circle cx="100" cy="100" r="8" fill="black" />
                        <circle cx="250" cy="200" r="8" fill="black" />
                      </svg>
                    </div>

                    <div className="mt-4 text-center">
                      <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-4">
                    <span>Created: Dec 9, 2025, 8:07 PM</span>
                    <span>Last edited: Dec 9, 2025, 8:07 PM</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 120px)' }}>
          <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
          
          <div className="mt-8">
            <h3 className="text-sm text-gray-600 mb-4">Exploration Overview</h3>
            <div className="mb-6">
              <div className="text-sm mb-2">1 Checkpoint (1)</div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-yellow-400 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-xs">📁</span>
                </div>
                <div className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm">
                  Introduction
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="mb-2">Version History</h3>
              <p className="text-sm text-gray-600">
                No changes have been made after the initial commit to this state.
              </p>
            </div>
          </div>

          <div className="absolute bottom-4 right-4">
            <img 
              src="https://licensebuttons.net/l/by-sa/3.0/88x31.png" 
              alt="Creative Commons License"
              className="w-20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}