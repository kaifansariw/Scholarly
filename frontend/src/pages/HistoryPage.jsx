import React from 'react';
import { BookOpenText, Clock3, Eye, RotateCcw } from 'lucide-react';
import WorkspaceLayout from '../components/WorkspaceLayout';

const recentHistory = [
  {
    title: 'Advanced Neural Architecture with Python',
    action: 'Watched lesson 7: Token routing strategies',
    time: '2 hours ago',
  },
  {
    title: 'Aesthetic Systems: Beyond Visual Trends',
    action: 'Opened course overview and reviewed syllabus',
    time: 'Yesterday',
  },
  {
    title: 'Strategic Narrative for Global Leaders',
    action: 'Bookmarked module 3 discussion prompts',
    time: '2 days ago',
  },
];

const HistoryPage = () => {
  return (
    <WorkspaceLayout>
      <div className="max-w-6xl">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 text-white rounded-2xl p-8 md:p-10 shadow-lg">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-slate-300 mb-3">History</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">A timeline of your recent learning activity.</h1>
          <p className="mt-4 text-slate-300 max-w-2xl">
            Review what you watched, opened, and revisited so it’s easy to pick up your context again.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <Eye size={20} className="text-scholarly-dark" />
            <p className="mt-4 text-3xl font-extrabold text-slate-800">18</p>
            <p className="text-sm text-slate-500 mt-2">Course visits in the last 7 days</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <Clock3 size={20} className="text-scholarly-dark" />
            <p className="mt-4 text-3xl font-extrabold text-slate-800">4.2 hrs</p>
            <p className="text-sm text-slate-500 mt-2">Recent watch time this week</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <BookOpenText size={20} className="text-scholarly-dark" />
            <p className="mt-4 text-3xl font-extrabold text-slate-800">6</p>
            <p className="text-sm text-slate-500 mt-2">Modules reopened for review</p>
          </div>
        </div>

        <section className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Recent Activity</h2>
              <p className="text-slate-500 mt-1">Your latest moves across the learning workspace.</p>
            </div>
            <button className="inline-flex items-center text-sm font-semibold text-scholarly-dark hover:underline">
              <RotateCcw size={16} className="mr-2" />
              Refresh Timeline
            </button>
          </div>

          <div className="mt-8 space-y-5">
            {recentHistory.map((item) => (
              <div key={`${item.title}-${item.time}`} className="border border-slate-100 rounded-2xl p-5 bg-slate-50">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-800">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{item.action}</p>
                  </div>
                  <span className="text-sm font-medium text-slate-400">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </WorkspaceLayout>
  );
};

export default HistoryPage;
