import React, { useEffect, useState } from 'react';
import { CalendarClock, CircleCheckBig, Clock3, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import WorkspaceLayout from '../components/WorkspaceLayout';
import { getEnrolledCourses, subscribeToEnrollments } from '../lib/enrollment';

const milestones = [
  'Complete one lesson streak for 5 days in a row',
  'Finish the neural architecture capstone before Friday',
  'Review saved notes from your last design session',
];

const MyLearning = () => {
  const [enrolledCourses, setEnrolledCourses] = useState(() => getEnrolledCourses());

  useEffect(() => subscribeToEnrollments(setEnrolledCourses), []);

  return (
    <WorkspaceLayout>
      <div className="max-w-6xl">
        <div className="bg-scholarly-dark text-white rounded-2xl p-8 md:p-10 shadow-lg border border-[#014A4E]">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-scholarly-light/70 mb-3">My Learning</p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Continue where you left off.</h1>
          <p className="mt-4 text-scholarly-light/85 max-w-2xl">
            Your enrolled courses, current progress, and next study targets all live here so you can jump back in without hunting around.
          </p>
        </div>

        <div className="grid xl:grid-cols-[1.6fr_1fr] gap-8 mt-10">
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Active Courses</h2>
                <p className="text-slate-500 mt-1">
                  {enrolledCourses.length > 0 ? 'Pick up your next lesson in one click.' : 'Enroll in a course to start building your learning path.'}
                </p>
              </div>
            </div>

            {enrolledCourses.length > 0 ? (
              enrolledCourses.map((course) => (
                <div key={`${course.id}-${course.title}`} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">{course.title}</h3>
                      <p className="text-sm text-slate-500 mt-2">Next lesson: {course.nextLesson}</p>
                    </div>
                    <span className="bg-scholarly-light text-scholarly-dark text-xs font-bold px-3 py-1 rounded-full">
                      {course.progress} complete
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full rounded-full bg-scholarly-dark" style={{ width: course.progress }} />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
                    <div className="flex items-center text-slate-500">
                      <Clock3 size={16} className="mr-2 text-scholarly-dark" />
                      {course.duration}
                    </div>
                    <Link
                      to={`/lesson/${course.lessonId || course.id}`}
                      className="inline-flex items-center justify-center bg-scholarly-dark text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                    >
                      <PlayCircle size={18} className="mr-2" />
                      {course.progress === '0%' ? 'Start Course' : 'Resume Course'}
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 shadow-sm text-center">
                <h3 className="text-2xl font-bold text-slate-800">No enrolled courses yet</h3>
                <p className="text-slate-500 mt-3">
                  Open any course and use the Enroll Now button to add it here.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center mt-6 bg-scholarly-dark text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Explore Courses
                </Link>
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center text-scholarly-dark font-bold text-sm uppercase tracking-widest">
                <CalendarClock size={16} className="mr-2" />
                This Week
              </div>
              <p className="mt-4 text-3xl font-extrabold text-slate-800">6.5 hrs</p>
              <p className="text-sm text-slate-500 mt-2">You’re ahead of your study goal by 1.2 hours.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-800">Learning Milestones</h3>
              <div className="mt-5 space-y-4">
                {milestones.map((item) => (
                  <div key={item} className="flex items-start space-x-3">
                    <CircleCheckBig size={18} className="text-scholarly-dark mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-slate-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </WorkspaceLayout>
  );
};

export default MyLearning;
