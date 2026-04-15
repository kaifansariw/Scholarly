import React, { useEffect, useState } from 'react';
import { Heart, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import WorkspaceLayout from '../components/WorkspaceLayout';
import { enrollCourse } from '../lib/enrollment';
import { getWishlistCourses, removeCourseFromWishlist, subscribeToWishlist } from '../lib/wishlist';

const formatPrice = (price) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(price);

const Wishlist = () => {
  const [savedCourses, setSavedCourses] = useState(() => getWishlistCourses());
  const navigate = useNavigate();

  useEffect(() => subscribeToWishlist(setSavedCourses), []);

  const handleEnroll = (course) => {
    const result = enrollCourse({
      ...course,
      nextLesson: course.nextLesson || 'Mastering Asymmetrical Layouts',
      progress: course.progress || '0%',
      duration: course.duration || 'Start your first lesson',
      lessonId: course.lessonId || 3,
    });

    if (!result.ok && result.reason === 'auth') {
      navigate('/login');
      return;
    }

    navigate('/my-learning');
  };

  return (
    <WorkspaceLayout>
      <div className="max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-scholarly-dark mb-3">Wishlist</p>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800">Courses you want to come back to.</h1>
            <p className="mt-4 text-slate-500 max-w-2xl">
              Keep promising courses in one place so you can compare, revisit, and enroll when the timing is right.
            </p>
          </div>
          <div className="bg-scholarly-light text-scholarly-dark rounded-2xl px-5 py-4 font-semibold">
            {savedCourses.length} saved courses ready to review
          </div>
        </div>

        <div className="grid xl:grid-cols-[1.6fr_1fr] gap-8 mt-10">
          <section className="space-y-5">
            {savedCourses.length > 0 ? (
              savedCourses.map((course) => (
                <div key={`${course.id}-${course.title}`} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">{course.category}</div>
                      <h2 className="text-xl font-bold text-slate-800 mt-2">{course.title}</h2>
                      <p className="text-sm text-slate-500 mt-2">{course.note}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCourseFromWishlist(course.id)}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-scholarly-dark hover:bg-slate-50 transition-colors"
                    >
                      <Heart size={18} fill="currentColor" />
                    </button>
                  </div>

                  <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center text-slate-600 text-sm">
                        <Star size={16} className="mr-2 text-amber-400 fill-current" />
                        {course.rating}
                      </div>
                      <div className="text-xl font-extrabold text-slate-800">{formatPrice(course.price)}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleEnroll(course)}
                      className="inline-flex items-center justify-center bg-scholarly-dark text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                    >
                      <ShoppingBag size={18} className="mr-2" />
                      Enroll Now
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 shadow-sm text-center">
                <h3 className="text-2xl font-bold text-slate-800">Your wishlist is empty</h3>
                <p className="text-slate-500 mt-3">
                  Save a course from its overview page and it will show up here.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center mt-6 bg-scholarly-dark text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Browse Courses
                </Link>
              </div>
            )}
          </section>

          <aside className="space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center text-scholarly-dark font-bold text-sm uppercase tracking-widest">
                <Sparkles size={16} className="mr-2" />
                Buying Tips
              </div>
              <div className="mt-5 space-y-4 text-sm text-slate-600">
                <p>Compare course depth, not just ratings, before you enroll.</p>
                <p>Look for overlap with your active learning path so new purchases stay useful.</p>
                <p>Waitlist items here until you finish one current course.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </WorkspaceLayout>
  );
};

export default Wishlist;
