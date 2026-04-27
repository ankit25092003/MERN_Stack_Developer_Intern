import { create } from 'zustand';

interface Course {
  course_id: string;
  title: string;
  description: string;
  category: string;
  instructor: string;
  duration: string;
}

interface AppState {
  token: string | null;
  courses: Course[];
  setToken: (token: string | null) => void;
  setCourses: (courses: Course[]) => void;
}

export const useStore = create<AppState>((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  courses: [],
  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
    set({ token });
  },
  setCourses: (courses) => set({ courses }),
}));
