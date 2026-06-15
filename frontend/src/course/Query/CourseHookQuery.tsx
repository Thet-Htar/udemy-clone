import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Course } from "../data/Course";
import {
  addLessonsRequest,
  createCourseRequest,
  getAllCoursesRequest,
  getCoursesRequest,
  getEnrolledCorusesRequest,
  getLessonsRequest,
} from "../service/CourseService";
import type { Lesson } from "../data/Lessons";
import { getToken } from "../../auth/service/AuthService";

//for teahcers
export function useGetCourses() {
  return useQuery<Course[]>({
    queryKey: ["teacher-courses"],
    queryFn: getCoursesRequest, //function as a object
    staleTime: 1000 * 5,
  });
}

//for student enrolled courses
export function useGetAllEnrolledCourses() {
  return useQuery<Course[]>({
    queryKey: ["enrolled-courses"], //cache data
    queryFn: getEnrolledCorusesRequest, //function as a object
    enabled: !!getToken() //this means this fun doesn't work without token get
  
  });
}

//for students
export function useGetAllCourses() {
  return useQuery<Course[]>({
    queryKey: ["student-courses"], //this query key and mutation query key need to be same
    queryFn: getAllCoursesRequest, //function as a object
    enabled: !!getToken()//this means this fun doesn't work without token get
  
  });
}

export function useCreateCourse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCourseRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
    },
  });
}

//for lesson create
export function useCreateLesson(courseId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    // 1. Pass the lesson payload here so it can be provided dynamically during .mutate()
    mutationFn: (newLesson: Lesson) => addLessonsRequest(courseId, newLesson),
    onSuccess: () => {
      // 2. Fix the cache key to match the query we want to refresh
      queryClient.invalidateQueries({
        queryKey: ["course-lessons", courseId],
      });
    },
  });
}
export function useGetCourseLesson(id: number) {
  return useQuery<Lesson[]>({
    queryKey: ["course-lessons", id],
    queryFn: () => getLessonsRequest(id),
    staleTime: 1000 * 5,
  });
}
