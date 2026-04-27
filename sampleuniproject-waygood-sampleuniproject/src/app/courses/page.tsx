'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useStore } from '@/store/useStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CoursesPage() {
  const { courses, setCourses } = useStore();
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');

  const fetchCourses = async (searchQuery = '') => {
    setIsLoading(true);
    try {
      // Check client-side caching
      const cacheKey = `courses_cache_${searchQuery}`;
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        setCourses(JSON.parse(cached));
        setIsLoading(false);
        return;
      }

      const response = await axios.get(`http://localhost:5000/api/courses?search=${searchQuery}`);
      setCourses(response.data.data);
      // set client-side caching
      sessionStorage.setItem(cacheKey, JSON.stringify(response.data.data));
    } catch (err) {
      console.error('Failed to fetch courses', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    // basic debounce
    setTimeout(() => {
        if (val === e.target.value) {
            fetchCourses(val);
        }
    }, 500);
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="font-headline text-4xl font-bold mb-2 text-primary">All Courses</h1>
      <p className="text-muted-foreground mb-8">Browse and search for courses from various universities.</p>
      
      <div className="mb-6 relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input 
             placeholder="Search courses by title or description..." 
             className="pl-10" 
             value={search}
             onChange={handleSearch}
          />
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-12">
            <Loader2 className="animate-spin h-8 w-8 text-accent" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.length === 0 ? (
                <p className="text-muted-foreground col-span-full">No courses found matching your criteria.</p>
            ) : (
                courses.map((course: any, idx: number) => (
                    <Card key={course.course_id || idx} className="flex flex-col">
                        <CardHeader>
                            <div className="flex justify-between items-start mb-2">
                                <Badge>{course.category || 'General'}</Badge>
                            </div>
                            <CardTitle className="line-clamp-2">{course.title || course['Course Name']}</CardTitle>
                            <CardDescription>{course.instructor || course['Professor Name'] || 'Various Instructors'}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground line-clamp-3">
                                {course.description || course['Overview/Description']}
                            </p>
                        </CardContent>
                    </Card>
                ))
            )}
        </div>
      )}
    </div>
  );
}
