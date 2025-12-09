import { Header } from './Header';
import { Link } from 'react-router-dom';

export function LearnerDashboard() {
  return (
    <div className="min-h-screen bg-[#d4e9f7]">
      <Header showUserMenu={true} breadcrumb="Learner Dashboard" />
      
      <div className="max-w-[1200px] mx-auto px-6 py-8 flex gap-6">
        <aside className="w-64 bg-white rounded-lg shadow-sm p-6">
          <nav className="flex flex-col gap-4">
            <a 
              href="#" 
              className="text-gray-800 hover:text-[#00857c] py-2 px-4 rounded hover:bg-gray-50 bg-gray-100"
            >
              Home
            </a>
            <a 
              href="#" 
              className="text-gray-800 hover:text-[#00857c] py-2 px-4 rounded hover:bg-gray-50"
            >
              Goals
            </a>
            <a 
              href="#" 
              className="text-gray-800 hover:text-[#00857c] py-2 px-4 rounded hover:bg-gray-50"
            >
              Progress
            </a>
            <a 
              href="#" 
              className="text-gray-800 hover:text-[#00857c] py-2 px-4 rounded hover:bg-gray-50"
            >
              Community Lessons
            </a>
          </nav>
        </aside>
        
        <main className="flex-1">
          <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
            <h1 className="text-2xl text-[#00857c] mb-6">
              Good Evening, luckysingh1!
            </h1>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl text-[#00857c] mb-4">
                Learn Something New
              </h2>
              <p className="text-gray-700">
                Wow you completed all of our Topic lessons! Feel free to check out other Explorations on our{' '}
                <a href="#" className="text-blue-600 underline">
                  Community Lessons
                </a>{' '}
                page
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
