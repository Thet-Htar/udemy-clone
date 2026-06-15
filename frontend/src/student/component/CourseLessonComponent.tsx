import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useGetCourseLesson } from "../../course/Query/CourseHookQuery";
import type { Lesson } from "../../course/data/Lessons";

export default function CourseLessonsComponent() {
  const { id } = useParams<{ id: string }>();
  const courseId = parseInt(id || "0", 10);

  const { data: courseLessons, isLoading } = useGetCourseLesson(courseId);

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  const lessonsList: Lesson[] = Array.isArray(courseLessons)
    ? courseLessons
    : [];

  useEffect(() => {
    if (lessonsList.length > 0 && !activeLesson) {
      setActiveLesson(lessonsList[0]);
    }
  }, [lessonsList, activeLesson]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-950 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 overflow-hidden">
      {/* Left Side */}
      <div className="flex-1 flex flex-col p-6 overflow-y-auto space-y-6">
        {/* No Lesson State */}
        {lessonsList.length === 0 && (
          <div className="flex h-full items-center justify-center">
            <div className="text-center p-6 rounded-xl border border-slate-800 bg-slate-900">
              <div className="text-3xl mb-2">📚</div>
              <h3 className="text-lg font-semibold text-white">
                No Lessons Yet
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                This course doesn’t have any lessons available yet.
              </p>
            </div>
          </div>
        )}

        {/* Video */}
        {lessonsList.length > 0 && activeLesson && (
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-700 shadow-2xl">
            <iframe
              key={activeLesson.lessonLinked}
              src={activeLesson.lessonLinked}
              className="w-full h-full border-0"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title={activeLesson.lessonName}
            />
          </div>
        )}

        {/* Title */}
        {lessonsList.length > 0 && activeLesson && (
          <div>
            <h1 className="text-2xl font-bold text-white">
              {activeLesson.lessonName}
            </h1>
          </div>
        )}
      </div>

      {/* Right Side (Slidebar) */}
      <div className="w-80 border-l border-slate-800 bg-slate-950 flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <h2 className="text-lg font-semibold">Course Lessons</h2>
          <p className="text-xs text-slate-400">{lessonsList.length} lessons</p>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {lessonsList.map((lesson, index) => {
            const isActive = activeLesson?.lessonLinked === lesson.lessonLinked;

            return (
              <button
                key={lesson.lessonLinked}
                onClick={() => setActiveLesson(lesson)}
                className={`w-full text-left p-3 rounded-lg transition border ${
                  isActive
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "bg-slate-900 border-slate-800 hover:bg-slate-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Number / Icon */}
                  <div
                    className={`w-6 h-6 flex items-center justify-center rounded ${
                      isActive
                        ? "bg-white text-indigo-600"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {isActive ? "▶" : index + 1}
                  </div>

                  {/* Title */}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{lesson.lessonName}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
