import React, { useState } from 'react';
import { Play, Pause, SkipForward, Volume2, Maximize, Settings, Bookmark, Download, Link as LinkIcon, Star } from 'lucide-react';

const CoursePlayer = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="flex-grow max-w-[1400px] mx-auto w-full px-4 md:px-8 py-6 lg:flex lg:space-x-8">
      
      {/* Main Video Area */}
      <div className="lg:w-2/3 xl:w-[70%]">
        
        {/* Video Player */}
        <div className="relative bg-black rounded-xl overflow-hidden aspect-video shadow-xl group">
          <img src="https://images.unsplash.com/photo-1550439062-609e1531270e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Code on screen" className="w-full h-full object-cover opacity-80" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-scholarly-dark/90 rounded-full flex items-center justify-center text-white cursor-pointer shadow-lg hover:bg-scholarly-dark transition-colors">
              <Play className="ml-1" size={32} fill="currentColor" />
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-center space-x-4 mb-2">
              <span className="text-white text-xs font-semibold drop-shadow">04:22 / 12:45</span>
              <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden cursor-pointer">
                <div className="h-full bg-scholarly-accent w-1/3"></div>
              </div>
            </div>
            <div className="flex justify-between items-center text-white">
              <div className="flex items-center space-x-4">
                <button><Pause size={20} fill="currentColor" /></button>
                <button><SkipForward size={20} fill="currentColor" /></button>
                <button><Volume2 size={20} /></button>
              </div>
              <div className="flex items-center space-x-4">
                <button><Settings size={20} /></button>
                <button><Maximize size={20} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Info Header */}
        <div className="mt-8 flex justify-between items-start">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-scholarly-dark tracking-widest uppercase flex items-center space-x-2">
              <span>Module 03</span>
              <span className="w-1 h-1 bg-scholarly-dark rounded-full"></span>
              <span>Advanced Patterns</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">Mastering Asymmetrical Layouts in Modern UI</h1>
            <p className="text-slate-600 leading-relaxed mt-4 text-[15px]">
              In this session, we dive deep into the philosophy of tonal layering. We'll explore why moving away from traditional grid systems can elevate your digital products to a premium editorial status. Learn how to manage negative space as a structural element.
            </p>
          </div>
          <button className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-[#F0F6F7] text-scholarly-dark rounded-md font-bold text-sm hover:bg-[#E2EFEB] transition-colors border border-[#D5E8E4]">
            <Bookmark size={16} />
            <span>Save Lesson</span>
          </button>
        </div>

        <hr className="my-8 border-slate-200" />

        {/* Tabs & Content */}
        <div>
          <div className="flex space-x-8 border-b border-slate-200">
            {['Overview', 'Resources (4)', 'Q&A', 'Notes'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold transition-colors ${activeTab === tab ? 'text-scholarly-dark border-b-2 border-scholarly-dark' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div className="bg-[#F8FAFC] rounded-2xl p-8 border border-slate-100">
              <h3 className="text-xl font-bold text-scholarly-dark mb-4">About this lesson</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8">
                This lesson is a cornerstone of the Scholarly Design Philosophy. We reject the "Standard List" and "Template Grid" mentalities. Instead, we look at how to guide a user's eye using visual weight, contrasting typography, and asymmetrical balance.
              </p>
              <div className="flex space-x-4">
                <button className="flex-1 bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-center space-x-3 hover:border-scholarly-dark hover:shadow-md transition-all group">
                  <div className="p-2 bg-slate-50 rounded-full group-hover:bg-scholarly-light text-slate-400 group-hover:text-scholarly-dark transition-colors"><Download size={18} /></div>
                  <span className="font-bold text-xs text-slate-700">Design System PDF</span>
                </button>
                <button className="flex-1 bg-white border border-slate-200 rounded-lg p-4 flex items-center justify-center space-x-3 hover:border-scholarly-dark hover:shadow-md transition-all group">
                  <div className="p-2 bg-slate-50 rounded-full group-hover:bg-scholarly-light text-slate-400 group-hover:text-scholarly-dark transition-colors"><LinkIcon size={18} /></div>
                  <span className="font-bold text-xs text-slate-700">Project Assets</span>
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-800">Instructor</h3>
              <div className="bg-white border text-center sm:text-left border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 shadow-sm">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Dr. Elena Voss" className="w-16 h-16 rounded-full object-cover border border-slate-100" />
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Dr. Elena Voss</h4>
                  <p className="text-sm text-slate-500">Creative Director, Voss Atelier</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative">
                <div className="absolute right-6 top-6 text-slate-100 font-serif text-6xl leading-none">"</div>
                <h5 className="font-bold text-slate-800 text-sm mb-2 relative z-10">Student Reviews</h5>
                <div className="flex items-center space-x-2 mb-3 relative z-10">
                  <div className="flex text-scholarly-accent text-sm"><Star fill="currentColor" size={14}/><Star fill="currentColor" size={14}/><Star fill="currentColor" size={14}/><Star fill="currentColor" size={14}/><Star size={14}/></div>
                  <span className="text-xs font-bold text-slate-600">4.8/5.0</span>
                </div>
                <p className="text-sm text-slate-500 italic relative z-10">"The most focused educational experience I've had online. The UI itself is a lesson in design."</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Sidebar - Course Content */}
      <div className="lg:w-1/3 xl:w-[30%] mt-12 lg:mt-0">
        <div className="sticky top-8 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-scholarly-dark mb-6">Course Content</h2>
          
          <div className="mb-8">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
              <div className="bg-scholarly-dark h-full w-[45%]"></div>
            </div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex justify-between">
              <span>45% Completed</span>
              <span>12 Lessons Left</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#E6F0F1] border-l-4 border-scholarly-dark rounded-r-xl p-4 cursor-pointer">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-bold text-scholarly-dark uppercase tracking-widest">CURRENTLY PLAYING</span>
                <span className="text-xs text-slate-500 font-medium">12:45</span>
              </div>
              <h4 className="font-bold text-sm text-slate-800">3.1 Mastering Asymmetrical Layouts</h4>
            </div>

            <div className="p-4 border border-slate-100 rounded-xl hover:border-slate-300 transition-colors cursor-pointer group flex justify-between items-start opacity-70">
              <div className="pr-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">SECTION 3.2</span>
                <h4 className="font-semibold text-sm text-slate-600 group-hover:text-slate-800 transition-colors flex items-center">
                  <span className="mr-2 text-slate-300"><Bookmark size={14} /></span>
                  Depth through Tonal Layering
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-0.5">08:20</span>
            </div>

            <div className="p-4 border border-slate-100 rounded-xl hover:border-slate-300 transition-colors cursor-pointer group flex justify-between items-start opacity-70">
              <div className="pr-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">SECTION 3.3</span>
                <h4 className="font-semibold text-sm text-slate-600 group-hover:text-slate-800 transition-colors flex items-center">
                  <span className="mr-2 text-slate-300"><Bookmark size={14} /></span>
                  The "No-Line" Rule Applied
                </h4>
              </div>
              <span className="text-xs text-slate-400 mt-0.5">15:10</span>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">NEXT MODULE</span>
            <div className="bg-[#F8FAFC] rounded-xl p-4">
              <h4 className="font-bold text-sm text-slate-800">4.0 Interactive Micro-Moments</h4>
              <p className="text-xs text-slate-500 mt-1">4 LESSONS • 55 MINUTES</p>
            </div>
          </div>

          <button className="w-full mt-6 bg-scholarly-dark text-white font-bold py-4 rounded-xl hover:bg-opacity-90 transition-all flex items-center justify-center space-x-2 shadow-md">
            <span>View Course Certificate</span>
            <Award size={18} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default CoursePlayer;
