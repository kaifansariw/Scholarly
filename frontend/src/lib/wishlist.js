import { getStoredUser } from './auth';

const WISHLIST_STORAGE_KEY = 'scholarlyWishlist';
const WISHLIST_CHANGE_EVENT = 'scholarly-wishlist-change';

const getWishlistMap = () => {
  try {
    const rawWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return rawWishlist ? JSON.parse(rawWishlist) : {};
  } catch {
    return {};
  }
};

const saveWishlistMap = (wishlistMap) => {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistMap));
  window.dispatchEvent(new Event(WISHLIST_CHANGE_EVENT));
};

export const getWishlistCourses = () => {
  const user = getStoredUser();
  if (!user) return [];

  const wishlistMap = getWishlistMap();
  return wishlistMap[user.id] || [];
};

export const isCourseWishlisted = (courseId) => {
  return getWishlistCourses().some((course) => String(course.id) === String(courseId));
};

export const addCourseToWishlist = (course) => {
  const user = getStoredUser();
  if (!user) {
    return { ok: false, reason: 'auth' };
  }

  const wishlistMap = getWishlistMap();
  const userWishlist = wishlistMap[user.id] || [];
  const alreadySaved = userWishlist.some((existingCourse) => String(existingCourse.id) === String(course.id));

  if (alreadySaved) {
    return { ok: true, alreadySaved: true };
  }

  wishlistMap[user.id] = [...userWishlist, course];
  saveWishlistMap(wishlistMap);
  return { ok: true, alreadySaved: false };
};

export const removeCourseFromWishlist = (courseId) => {
  const user = getStoredUser();
  if (!user) return;

  const wishlistMap = getWishlistMap();
  const userWishlist = wishlistMap[user.id] || [];
  wishlistMap[user.id] = userWishlist.filter((course) => String(course.id) !== String(courseId));
  saveWishlistMap(wishlistMap);
};

export const subscribeToWishlist = (callback) => {
  const handleChange = () => callback(getWishlistCourses());

  window.addEventListener('storage', handleChange);
  window.addEventListener(WISHLIST_CHANGE_EVENT, handleChange);

  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(WISHLIST_CHANGE_EVENT, handleChange);
  };
};
