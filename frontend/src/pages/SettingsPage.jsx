import React from 'react';
import { Bell, Globe, Lock, UserRound } from 'lucide-react';
import WorkspaceLayout from '../components/WorkspaceLayout';

const settingSections = [
  {
    title: 'Profile',
    description: 'Update your display name, bio, and professional identity.',
    icon: UserRound,
  },
  {
    title: 'Notifications',
    description: 'Control reminders, progress nudges, and product updates.',
    icon: Bell,
  },
  {
    title: 'Privacy',
    description: 'Choose how your activity and saved courses are handled.',
    icon: Lock,
  },
  {
    title: 'Language & Region',
    description: 'Adjust preferred locale, timezone, and regional formatting.',
    icon: Globe,
  },
];

const SettingsPage = () => {
  return (
    <WorkspaceLayout>
      <div className="max-w-6xl">
        <div>
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-scholarly-dark mb-3">Settings</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800">Manage your workspace preferences.</h1>
          <p className="mt-4 text-slate-500 max-w-2xl">
            Tune your profile, notifications, privacy, and regional settings from one place.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {settingSections.map(({ title, description, icon: Icon }) => (
            <div key={title} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-scholarly-light text-scholarly-dark flex items-center justify-center">
                <Icon size={20} />
              </div>
              <h2 className="text-xl font-bold text-slate-800 mt-5">{title}</h2>
              <p className="text-sm text-slate-500 mt-2">{description}</p>
              <button className="mt-5 inline-flex items-center text-sm font-semibold text-scholarly-dark hover:underline">
                Open {title}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-800">Account Snapshot</h3>
          <div className="grid md:grid-cols-3 gap-4 mt-5 text-sm">
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-slate-400 uppercase tracking-wide text-xs font-bold">Plan</p>
              <p className="text-slate-800 font-semibold mt-2">Scholarly Pro</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-slate-400 uppercase tracking-wide text-xs font-bold">Region</p>
              <p className="text-slate-800 font-semibold mt-2">India</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <p className="text-slate-400 uppercase tracking-wide text-xs font-bold">Notifications</p>
              <p className="text-slate-800 font-semibold mt-2">Weekly digest enabled</p>
            </div>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
};

export default SettingsPage;
