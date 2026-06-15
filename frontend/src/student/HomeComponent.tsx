import { Link } from "react-router-dom";
import useCart from "../cart/useCartHook";
import {
  useGetAllCourses,
  useGetAllEnrolledCourses,
} from "../course/Query/CourseHookQuery";

// Interface for type safety
export interface Course {
  title: string;
  description: string;
  fees: number;
  category: string;
  teacherName: string;
  imageBase64: string;
  courseId: number;
}

interface CourseCard {
  course: Course;
  enrolledIds: Set<number>;
}

export default function HomeComponent() {
  const { data: courses, isLoading, error } = useGetAllCourses();
  const { data: enrolledCourses } = useGetAllEnrolledCourses();

  const enrolledIds = new Set(enrolledCourses?.map((c) => c.courseId) ?? []);

  const isEnrolled = enrolledIds.has(courses?.courseId);

  // const availableCourses = courses?.filter(
  //   (course) => !enrolledIds.has(course.courseId),
  // );

  // 1. Loading State with a Tailwind Spinner
  if (isLoading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
        <p className="text-sm font-medium text-gray-500 animate-pulse">
          Loading amazing courses...
        </p>
      </div>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div className="mx-auto max-w-md p-6 my-8 text-center bg-red-50 rounded-xl border border-red-200">
        <p className="text-red-600 font-semibold">Failed to load courses</p>
        <p className="text-sm text-red-500 mt-1">
          Please try refreshing the page.
        </p>
      </div>
    );
  }

  // 3. Main Render Grid
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white-800 mb-8">
        Explore Courses
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses?.map((course: Course) => (
          <CourseCard
            key={course.courseId}
            course={course}
            enrolledIds={enrolledIds}
          />
        ))}
      </div>
    </div>
  );
}

// interface CourseCardType {
//   course: Course;
//   addItem: (course:Course) => void;
// }

// Sub-component for the Beautiful Tailwind Card
function CourseCard({ course }: { course: Course }) {
  const { data: courses } = useGetAllCourses();
  const { data: enrolledCourses } = useGetAllEnrolledCourses();

  const enrolledIds = new Set(enrolledCourses?.map((c) => c.courseId) ?? []);
  const { addItem } = useCart();

  // Base64 image handler helper
  const imageSrc = course.imageBase64.startsWith("data:")
    ? course.imageBase64
    : `data:image/jpeg;base64,${course.imageBase64}`;

  const isEnrolled = enrolledIds.has(course.courseId);
  //console.log("Course Id::" + course.courseId);
  console.log("Enrolled: " + isEnrolled);

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-gray-100
      ${isEnrolled ? "opacity-95 ring-1 ring-green-100" : ""}`}
    >
      {/* Image Container with Padding */}
      <div className="p-4 bg-gray-50">
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-gray-200">
          <img
            src={imageSrc}
            alt={course.title}
            className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              // Fallback placeholder if image fails to load
              (e.target as HTMLImageElement).src =
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600";
            }}
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category Badge */}
        <span className="self-start rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-600 uppercase tracking-wider">
          {course.category}
        </span>
        {isEnrolled && (
          <span className="mt-2 inline-flex items-center rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-600">
            Your Enrolled Course
          </span>
        )}

        {/* Title & Description */}
        <h3 className="mt-3 text-lg font-bold text-gray-900 line-clamp-1">
          {course.title}
        </h3>
        <p className="mt-2 text-sm text-gray-500 line-clamp-2 flex-1">
          {course.description}
        </p>

        {/* Divider */}
        <hr className="my-4 border-gray-100" />

        {/* Footer: Instructor & Price */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Instructor</span>
            <span className="text-sm font-medium text-gray-700">
              {course.teacherName}
            </span>
          </div>
          <div>
            <div>
              {isEnrolled ? (
                <Link
                  to={`/enrolled-courses/${course.courseId}/lessons`}
                  className="btn btn-success"
                >
                  Learn
                </Link>
              ) : (
                <button
                  onClick={() => addItem(course)}
                  className="btn btn-primary"
                >
                  Enroll
                </button>
              )}
            </div>
          </div>
          <div className="text-right">
            <span className="text-xl font-black text-gray-900">
              ${course.fees}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
