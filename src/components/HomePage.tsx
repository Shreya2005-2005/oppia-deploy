import { Header } from './Header';
import { Users, Globe, BookOpen } from 'lucide-react';
import heroImage from 'figma:asset/a990f4882cc2c116fb98ef087b6f3ab4f84bcbc7.png';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="bg-white rounded-lg shadow-sm p-12 flex items-center justify-between gap-12">
          <div className="flex-1">
            <h1 className="text-4xl text-[#00857c] mb-4">
              Free Education for Everyone
            </h1>
            <p className="text-gray-600 mb-8">
              Engaging and effective quality education for all
            </p>
            
            <div className="flex flex-col gap-3">
              <button className="bg-[#00857c] text-white px-6 py-3 rounded hover:bg-[#006b63] transition-colors w-fit">
                Explore Oppia Classrooms
              </button>
              <button className="bg-[#00857c] text-white px-6 py-3 rounded hover:bg-[#006b63] transition-colors w-fit">
                Access the Android app
              </button>
            </div>
          </div>
          
          <div className="flex-1">
            <img 
              src={heroImage} 
              alt="Students learning with tablets" 
              className="w-full h-auto"
            />
          </div>
        </div>
        
        <div className="mt-12 bg-white rounded-lg shadow-sm p-8 flex items-center justify-around">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-gray-700" />
            <span className="text-gray-700">1 Million+ Users</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Globe className="w-8 h-8 text-gray-700" />
            <span className="text-gray-700">Available in 4+ Languages</span>
          </div>
          
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-gray-700" />
            <span className="text-gray-700">40 Curated Lessons</span>
          </div>
        </div>
      </main>
    </div>
  );
}
