import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, User } from 'lucide-react';

interface HeaderProps {
  showUserMenu?: boolean;
  breadcrumb?: string;
}

export function Header({ showUserMenu = false, breadcrumb }: HeaderProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLearnOpen, setIsLearnOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isGetInvolvedOpen, setIsGetInvolvedOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="bg-[#00857c] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl tracking-wide">
            Oppia
          </Link>
          {breadcrumb && (
            <div className="flex items-center gap-2 text-sm">
              <span>&gt;</span>
              <span>{breadcrumb}</span>
            </div>
          )}
        </div>
        
        <nav className="flex items-center gap-6">
          <Link to="/" className="text-sm hover:opacity-80">
            HOME
          </Link>
          
          <div className="relative">
            <button 
              onClick={() => setIsLearnOpen(!isLearnOpen)}
              className="flex items-center gap-1 text-sm hover:opacity-80"
            >
              LEARN <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setIsAboutOpen(!isAboutOpen)}
              className="flex items-center gap-1 text-sm hover:opacity-80"
            >
              ABOUT <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setIsGetInvolvedOpen(!isGetInvolvedOpen)}
              className="flex items-center gap-1 text-sm hover:opacity-80"
            >
              GET INVOLVED <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          
          <Link to="/" className="text-sm hover:opacity-80">
            DONATE
          </Link>
          
          <div className="relative">
            <button 
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center gap-1 text-sm px-3 py-1 border border-white rounded hover:bg-white hover:bg-opacity-10"
            >
              🌐 ENGLISH <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          
          {!showUserMenu ? (
            <Link 
              to="/learner-dashboard" 
              className="text-sm px-4 py-1.5 border border-white rounded hover:bg-white hover:bg-opacity-10"
            >
              SIGN IN
            </Link>
          ) : (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#00857c]"
              >
                <User className="w-5 h-5" />
              </button>
              {isUserMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white text-gray-800 rounded shadow-lg py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-200">
                    luckysingh1
                  </div>
                  <Link 
                    to="/creator-dashboard" 
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    Creator Dashboard
                  </Link>
                  <Link 
                    to="/learner-dashboard" 
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    Learner Dashboard
                  </Link>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    Contributor Dashboard
                  </a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    Preferences
                  </a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                    Admin Page
                  </a>
                  <a href="#" className="block px-4 py-2 hover:bg-gray-100 border-t border-gray-200">
                    Logout
                  </a>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}