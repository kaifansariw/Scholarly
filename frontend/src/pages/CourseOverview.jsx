import React, { useEffect, useState } from 'react';
import { Play, Check, ChevronDown, ChevronUp, Clock, MonitorPlay, FileText, Infinity, Award, MessageCircle, Building } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { enrollCourse, isCourseEnrolled, subscribeToEnrollments } from '../lib/enrollment';
import { addCourseToWishlist, isCourseWishlisted, subscribeToWishlist } from '../lib/wishlist';

const formatPrice = (price) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(price);

const CourseOverview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [openSection, setOpenSection] = useState(3);
  const [isEnrolled, setIsEnrolled] = useState(() => isCourseEnrolled(id));
  const [isWishlisted, setIsWishlisted] = useState(() => isCourseWishlisted(id));
  const currentPrice = 41999;
  const originalPrice = 70999;
  const courseId = Number(id) || 1;
  const courseRecord = {
    id: courseId,
    title: 'The Architecture of Digital Enlightenment: Advanced UI Philosophy',
    nextLesson: 'Mastering Asymmetrical Layouts',
    progress: '0%',
    duration: 'Start your first lesson',
    lessonId: 3,
    category: 'DESIGN',
    rating: '4.9',
    price: currentPrice,
    note: 'Saved from the course overview for your next study session.',
  };

  useEffect(() => subscribeToEnrollments((courses) => {
    setIsEnrolled(courses.some((course) => String(course.id) === String(courseId)));
  }), [courseId]);

  useEffect(() => subscribeToWishlist((courses) => {
    setIsWishlisted(courses.some((course) => String(course.id) === String(courseId)));
  }), [courseId]);

  const handleEnroll = () => {
    if (isEnrolled) {
      navigate('/my-learning');
      return;
    }

    const result = enrollCourse(courseRecord);

    if (!result.ok && result.reason === 'auth') {
      navigate('/login');
      return;
    }

    navigate('/my-learning');
  };

  const handleWishlist = () => {
    if (isWishlisted) {
      navigate('/wishlist');
      return;
    }

    const result = addCourseToWishlist(courseRecord);

    if (!result.ok && result.reason === 'auth') {
      navigate('/login');
      return;
    }

    navigate('/wishlist');
  };

  return (
    <div className="flex-grow max-w-7xl mx-auto w-full px-8 py-10 lg:flex lg:space-x-12">
      
      {/* Main Content Area */}
      <div className="lg:w-2/3 space-y-8">
        
        {/* Header Strings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-scholarly-dark font-bold text-xs tracking-widest uppercase">
            <Award size={16} />
            <span>Advanced Curriculum</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#111827] leading-tight tracking-tight">
            The Architecture of Digital Enlightenment: <span className="text-scholarly-dark">Advanced UI Philosophy</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl">
            Master the invisible threads that weave premium digital experiences. From tonal layering to asymmetric structural integrity, learn to design beyond the grid.
          </p>
          
          <div className="flex items-center space-x-3 pt-2">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Dr. Elena Von Scholarly" className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm">Dr. Elena Von Scholarly</h4>
              <p className="text-xs text-slate-500">Principal Designer at Atelier Global</p>
            </div>
          </div>
        </div>

        {/* Video Preview */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video bg-slate-900 group cursor-pointer">
          <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Video cover" className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center text-scholarly-dark shadow-lg transform group-hover:scale-110 transition-transform duration-300">
              <Play className="ml-1" size={32} fill="currentColor" />
            </div>
          </div>
        </div>

        {/* Course Narrative */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-1.5 h-6 bg-scholarly-accent rounded-full"></div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Course Narrative</h2>
          </div>
          <div className="text-slate-600 leading-relaxed text-[15px] space-y-4">
            <p>
              In this comprehensive masterclass, we transcend traditional design methodologies. You won't just learn tools; you will learn the <em className="text-scholarly-dark font-semibold">feeling</em> of luxury interface design. We explore the psychology of spacing and how intentional asymmetry creates a sense of curated exclusivity.
            </p>
            <p>
              The curriculum is structured around the "Academic Atelier" philosophy—treating every pixel as a deliberate brushstroke in a larger digital masterpiece. We will dissect the "No-Line" rule, mastering the art of separating content through tonal shifts.
            </p>
          </div>
        </div>

        {/* Pre-requisites */}
        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
          <h4 className="text-xs font-bold text-scholarly-dark tracking-widest uppercase mb-4">Pre-requisites</h4>
          <div className="grid md:grid-cols-2 gap-y-4 gap-x-8 text-sm text-slate-700">
            <div className="flex items-start space-x-3">
              <Check className="text-scholarly-dark mt-0.5 flex-shrink-0" size={16} strokeWidth={3} />
              <span>Foundational knowledge of Figma or Adobe Creative Suite.</span>
            </div>
            <div className="flex items-start space-x-3">
              <Check className="text-scholarly-dark mt-0.5 flex-shrink-0" size={16} strokeWidth={3} />
              <span>Understanding of basic color theory and typography principles.</span>
            </div>
            <div className="flex items-start space-x-3">
              <Check className="text-scholarly-dark mt-0.5 flex-shrink-0" size={16} strokeWidth={3} />
              <span>A portfolio showing at least 2 completed UI projects.</span>
            </div>
            <div className="flex items-start space-x-3">
              <Check className="text-scholarly-dark mt-0.5 flex-shrink-0" size={16} strokeWidth={3} />
              <span>Willingness to unlearn standard template-driven habits.</span>
            </div>
          </div>
        </div>

        {/* Curriculum Accordion */}
        <div className="space-y-6 pt-4">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Curriculum</h2>
          <div className="space-y-4">
            {[ 
              { num: '01', title: 'The Psychology of Negative Space', details: '6 lessons • 45 mins' },
              { num: '02', title: 'Asymmetric Structural Integrity', details: '8 lessons • 1h 12 mins' },
              { num: '03', title: 'Tonal Layering & Depth Theory', details: '12 lessons • 2h 05 mins', open: true }
            ].map((section, idx) => (
              <div key={idx} className={`border rounded-2xl p-6 transition-colors ${openSection === parseInt(section.num) ? 'border-scholarly-dark bg-[#F9FCFC]' : 'border-slate-200 hover:border-slate-300'}`}>
                <div onClick={() => setOpenSection(openSection === parseInt(section.num) ? null : parseInt(section.num))} className="flex justify-between items-center cursor-pointer">
                  <div className="flex items-center space-x-6">
                    <span className={`text-3xl font-extrabold ${openSection === parseInt(section.num) ? 'text-scholarly-dark' : 'text-slate-200'}`}>{section.num}</span>
                    <div>
                      <h4 className="font-bold text-slate-800">{section.title}</h4>
                      <p className="text-sm text-slate-500 mt-1">{section.details}</p>
                    </div>
                  </div>
                  {openSection === parseInt(section.num) ? <ChevronUp className="text-scholarly-dark" /> : <ChevronDown className="text-slate-400" />}
                </div>
                {openSection === parseInt(section.num) && (
                  <div className="mt-6 pt-6 border-t border-slate-200 pl-16">
                    <ul className="space-y-4">
                      {['Mastering Asymmetrical Layouts', 'Depth through Tonal Layering', 'The "No-Line" Rule Applied'].map((lesson, i) => (
                        <li key={i} className="flex justify-between items-center text-sm">
                          <div className="flex items-center space-x-3 text-slate-700">
                            <span className="p-1.5 rounded-full bg-white border border-slate-200 text-slate-400"><Play size={10} fill="currentColor" /></span>
                            <span>{lesson}</span>
                          </div>
                          <span className="text-slate-400">12:45</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Link to="/lesson/3" className="text-sm font-bold text-scholarly-dark hover:underline">Preview Lesson →</Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Sticky Sidebar Area */}
      <div className="lg:w-1/3 mt-12 lg:mt-0 relative">
        <div className="sticky top-8 bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
          
          <div className="flex items-end space-x-2 mb-2">
            <span className="text-4xl font-extrabold text-slate-800">{formatPrice(currentPrice)}</span>
            <span className="text-lg text-slate-400 line-through pb-1">{formatPrice(originalPrice)}</span>
          </div>
          <div className="bg-yellow-100/50 text-yellow-700 text-xs font-bold inline-block px-3 py-1 rounded-md uppercase tracking-wider mb-8">
            Early Bird Special - 2 Days Left
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleEnroll}
              className="block text-center w-full bg-scholarly-dark text-white font-bold py-4 rounded-lg hover:bg-opacity-90 transition-all shadow-md"
            >
              {isEnrolled ? 'Go to My Learning' : 'Enroll Now'}
            </button>
            <button
              type="button"
              onClick={handleWishlist}
              className="w-full bg-white text-slate-700 border-2 border-slate-200 font-bold py-4 rounded-lg hover:bg-slate-50 transition-all"
            >
              {isWishlisted ? 'View Wishlist' : 'Add to Wishlist'}
            </button>
          </div>

          <div className="mt-10 space-y-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Included in Course</h4>
            <ul className="space-y-4 text-sm text-slate-600">
              <li className="flex items-center space-x-3">
                <MonitorPlay size={18} className="text-scholarly-dark" />
                <span>24.5 Hours of HD Video Content</span>
              </li>
              <li className="flex items-center space-x-3">
                <FileText size={18} className="text-scholarly-dark" />
                <span>15 Downloadable Premium Templates</span>
              </li>
              <li className="flex items-center space-x-3">
                <Infinity size={18} className="text-scholarly-dark" />
                <span>Full Lifetime Access</span>
              </li>
              <li className="flex items-center space-x-3">
                <Award size={18} className="text-scholarly-dark" />
                <span>Certificate of Excellence</span>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle size={18} className="text-scholarly-dark" />
                <span>Access to Private Scholarly Discord</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-start space-x-4">
            <Building size={24} className="text-scholarly-dark mt-1 flex-shrink-0" />
            <div>
              <h5 className="font-bold text-slate-800 text-sm">Training for your team?</h5>
              <a href="#" className="text-xs font-bold text-scholarly-dark hover:underline mt-1 block">View Enterprise Pricing</a>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default CourseOverview;
