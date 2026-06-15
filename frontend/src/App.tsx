import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HeaderComponent from "./component/HeaderComponent";
import HomeComponent from "./student/HomeComponent";
import { getRoleName, getToken, isLoggedIn } from "./auth/service/AuthService";
import { type ReactNode } from "react";
import Login from "./auth/component/Login";
import TeacherDashboard from "./teacher/TeacherDashboard";
import CourseCreateComponent from "./teacher/component/CourseCreateComponent";
import TeacherDashboardHome from "./teacher/component/TeacherDashboardHome";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RegisterComponent from "./auth/component/RegisterComponent";
import CartContentProvider from "./cart/CartContentProvider";
import CartViewComponent from "./cart/component/CartViewComponent";
import EnrolledCourseComponent from "./student/component/EnrolledCourseComponent";
import LessonCreateComponent from "./teacher/component/LessonCreateComponent";
import CourseLessonComponent from "./student/component/CourseLessonComponent";

function AuthGurd({ children }: { children: ReactNode }) {
  const beLogin = isLoggedIn();

  console.log("Role:", getRoleName());
  console.log("Token:", getToken());

  if (beLogin === false) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

console.log(getRoleName(), "in app role");

export function TeacherGuard({ children }: { children: ReactNode }) {
  const role = getRoleName();
  //console.log("In teacher guard", role);
  if (role !== "ROLE_TEACHER") {
    return <Navigate to="/" replace />;
  }

  return children;
}

function HomeRedirect() {
  const role = getRoleName();

  if (role === "ROLE_TEACHER") {
    return <Navigate to="/teacher" replace />;
  }

  return <HomeComponent />;
}

export default function App() {
  
  return (
    <>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <CartContentProvider>
            <HeaderComponent />
            <Routes>
              <Route
                path="/"
                element={
                  <AuthGurd>
                    <HomeRedirect />
                  </AuthGurd>
                }
              />
              <Route
                path="/cart"
                element={
                  <AuthGurd>
                    <CartViewComponent />
                  </AuthGurd>
                }
              ></Route>
              <Route
                path="/enrolled-courses"
                element={<EnrolledCourseComponent />}
              ></Route>
              <Route
                path="/enrolled-courses/:id/lessons"
                element={
                  <AuthGurd>
                    <CourseLessonComponent />
                  </AuthGurd>
                }
              ></Route>

              <Route path="/login" element={<Login />}></Route>
              <Route path="/register" element={<RegisterComponent />}></Route>
              {/* parent route */}
              <Route
                path="/teacher"
                element={
                  <AuthGurd>
                    <TeacherGuard>
                      <TeacherDashboard />
                    </TeacherGuard>
                  </AuthGurd>
                }
              >
                {/* child route ..don't use / */}
                <Route index element={<TeacherDashboardHome />} />
                <Route
                  path="create-course"
                  element={<CourseCreateComponent />}
                />
                {/* to pass the course id  */}
                <Route
                  path="create-lesson/:id"
                  element={<LessonCreateComponent />}
                ></Route>
              </Route>
            </Routes>
          </CartContentProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </>
  );
}
