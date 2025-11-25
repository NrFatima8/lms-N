import React from "react";
import { Route, Routes, useMatch } from "react-router-dom";
import Home from "./pages/student/Home";
import Courseslist from "./pages/student/Courseslist";
import Coursedetail from "./pages/student/Coursedetail";
import Myenrollments from "./pages/student/Myenrollments";
import Player from "./pages/student/Player";
import Loading from "./components/student/Loading";
import Educator from "./pages/educator/Educator";
import Dashboard from "./pages/educator/Dashboard";
import Addcourse from "./pages/educator/Addcourse";
import Mycourses from "./pages/educator/Mycourses";
import Studentsenrolled from "./pages/educator/Studentsenrolled";
import Navbar from "./components/student/Navbar";
import Login from "./pages/student/Login";
import "quill/dist/quill.snow.css";

const App = () => {
  const isEducatorRoute = useMatch("/educator/*");
  return (
    <div
      className="text-default min-h-screen
      bg-white"
    >
      {!isEducatorRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courses-list" element={<Courseslist />} />
        <Route path="/courses-list/:input" element={<Courseslist />} />
        <Route path="/course/:id" element={<Coursedetail />} />
        <Route path="/My-enrollments" element={<Myenrollments />} />
        <Route path="/player/:courseId" element={<Player />} />
        <Route path="/loading/:path" element={<Loading />} />

        <Route path="/educator" element={<Educator />}>
          <Route path="/educator" element={<Dashboard />} />
          <Route path="add-courses" element={<Addcourse />} />
          <Route path="my-courses" element={<Mycourses />} />
          <Route path="student-enrolled" element={<Studentsenrolled />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
