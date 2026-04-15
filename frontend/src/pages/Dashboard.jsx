import React, { useDeferredValue, useEffect, useState } from 'react';
import { Search, Grid, Filter, ShoppingBag } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import WorkspaceLayout from '../components/WorkspaceLayout';

const formatPrice = (price) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(price);

const courses = [
  {
    id: 1,
    title: 'Advanced Neural Architecture with Python',
    instructor: 'Dr. Helena Vance',
    category: 'DEVELOPMENT',
    badge: 'BESTSELLER',
    rating: '4.9',
    reviews: '12.4k',
    price: 10999,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Aesthetic Systems: Beyond Visual Trends',
    instructor: 'Julian Thorne',
    category: 'DESIGN',
    badge: 'NEW',
    rating: '4.7',
    reviews: '8.2k',
    price: 7499,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Strategic Narrative for Global Leaders',
    instructor: 'Sarah Kensington',
    category: 'BUSINESS',
    rating: '5.0',
    reviews: '5.1k',
    price: 16599,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  },
];

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const normalizedQuery = deferredSearchQuery.trim().toLowerCase();
  const location = useLocation();
  const filteredCourses = courses.filter((course) => {
    if (!normalizedQuery) return true;

    const searchableText = [
      course.title,
      course.instructor,
      course.category,
      course.badge || '',
    ].join(' ').toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  useEffect(() => {
    if (location.hash !== '#courses') return;

    const coursesSection = document.getElementById('courses-section');
    if (!coursesSection) return;

    window.requestAnimationFrame(() => {
      coursesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [location.hash]);

  return (
    <WorkspaceLayout>
      <div className="bg-scholarly-dark text-white rounded-2xl p-10 md:p-14 relative overflow-hidden shadow-lg border border-[#014A4E] shadow-[#01575C]/20">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

        <div className="relative z-10 max-w-2xl">
          <h4 className="text-scholarly-light/80 font-bold tracking-widest text-xs uppercase mb-3 drop-shadow-sm">New frontiers in education</h4>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 leading-tight tracking-tight drop-shadow-md">
            Master Your Craft with Digital Precision.
          </h1>
          <p className="text-lg text-scholarly-light/90 mb-8 max-w-xl font-medium drop-shadow-sm">
            Join a community of dedicated scholars and experts in an environment designed for deep focus and academic excellence.
          </p>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="flex flex-col sm:flex-row shadow-lg rounded-lg overflow-hidden max-w-xl bg-white/10 backdrop-blur-md border border-white/20 p-2"
          >
            <div className="flex-1 flex items-center bg-[#01484C]/50 rounded-md px-4 py-1">
              <Search className="text-scholarly-light/60 mr-3" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="What will you learn today?"
                className="w-full bg-transparent border-none text-white placeholder-scholarly-light/60 focus:outline-none py-3"
              />
            </div>
            <button
              type="submit"
              className="bg-scholarly-accent text-scholarly-dark font-bold px-8 py-3 rounded-md hover:bg-yellow-400 transition-colors mt-2 sm:mt-0 sm:ml-2"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div id="courses-section" className="scroll-mt-24 flex items-end justify-between mt-12 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Curated Courses</h2>
          <p className="text-slate-500 mt-1">
            {normalizedQuery
              ? `${filteredCourses.length} result${filteredCourses.length === 1 ? '' : 's'} for "${searchQuery.trim()}".`
              : 'Expert-led instruction for the modern professional.'}
          </p>
        </div>
        <div className="hidden md:flex space-x-2">
          <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 bg-white transition-colors shadow-sm"><Grid size={20} /></button>
          <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 bg-white transition-colors shadow-sm"><Filter size={20} /></button>
        </div>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
          {filteredCourses.map((course) => (
            <Link to={`/course/${course.id}`} key={course.id} className="group flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {course.badge && (
                  <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded shadow-md ${course.badge === 'BESTSELLER' ? 'bg-scholarly-dark text-white' : 'bg-scholarly-accent text-scholarly-dark'}`}>
                    {course.badge}
                  </span>
                )}
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{course.category}</div>
                <h3 className="font-bold text-lg text-slate-800 leading-snug mb-2 group-hover:text-scholarly-dark transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-500 mb-4">{course.instructor}</p>
                <div className="flex items-center space-x-1 mb-6">
                  <span className="font-bold text-sm text-slate-700">{course.rating}</span>
                  <div className="flex text-scholarly-accent text-xs">
                    â˜… â˜… â˜… â˜… â˜…
                  </div>
                  <span className="text-xs text-slate-400">({course.reviews})</span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-xl font-extrabold text-slate-800">{formatPrice(course.price)}</span>
                  <button className="text-scholarly-dark bg-scholarly-light p-2.5 rounded-lg hover:bg-scholarly-dark hover:text-white transition-colors">
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="pb-12">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center">
            <h3 className="text-2xl font-bold text-slate-800">No courses found</h3>
            <p className="text-slate-500 mt-3">
              Try searching by title, instructor, category, or badge.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-6 inline-flex items-center justify-center bg-scholarly-dark text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}
    </WorkspaceLayout>
  );
};

export default Dashboard;
