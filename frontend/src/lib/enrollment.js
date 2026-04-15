import { getStoredUser } from './auth';

const ENROLLMENTS_STORAGE_KEY = 'scholarlyEnrollments';
const ENROLLMENTS_CHANGE_EVENT = 'scholarly-enrollments-change';

const getEnrollmentMap = () => {
  try {
    const rawEnrollments = localStorage.getItem(ENROLLMENTS_STORAGE_KEY);
    return rawEnrollments ? JSON.parse(rawEnrollments) : {};
  } catch {
    return {};
  }
};

const saveEnrollmentMap = (enrollmentMap) => {
  localStorage.setItem(ENROLLMENTS_STORAGE_KEY, JSON.stringify(enrollmentMap));
  window.dispatchEvent(new Event(ENROLLMENTS_CHANGE_EVENT));
};

export const getEnrolledCourses = () => {
  const user = getStoredUser();
  if (!user) return [];

  const enrollmentMap = getEnrollmentMap();
  return enrollmentMap[user.id] || [];
};

export const isCourseEnrolled = (courseId) => {
  return getEnrolledCourses().some((course) => String(course.id) === String(courseId));
};

export const enrollCourse = (course) => {
  const user = getStoredUser();
  if (!user) {
    return { ok: false, reason: 'auth' };
  }

  const enrollmentMap = getEnrollmentMap();
  const userCourses = enrollmentMap[user.id] || [];
  const alreadyEnrolled = userCourses.some((existingCourse) => String(existingCourse.id) === String(course.id));

  if (alreadyEnrolled) {
    return { ok: true, alreadyEnrolled: true };
  }

  enrollmentMap[user.id] = [
    ...userCourses,
    {
      ...course,
      progress: course.progress || '0%',
      duration: course.duration || 'Start your first lesson',
    },
  ];

  saveEnrollmentMap(enrollmentMap);
  return { ok: true, alreadyEnrolled: false };
};

export const subscribeToEnrollments = (callback) => {
  const handleChange = () => callback(getEnrolledCourses());

  window.addEventListener('storage', handleChange);
  window.addEventListener(ENROLLMENTS_CHANGE_EVENT, handleChange);

  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(ENROLLMENTS_CHANGE_EVENT, handleChange);
  };
};
