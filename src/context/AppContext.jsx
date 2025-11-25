import { createContext, useEffect, useState } from "react";
import { dummyCourses } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();
  const [allCourses, setAllCourses] = useState([]);
  const [isEducator, setisEducator] = useState(true);
  const [enrolledcourses, setenrolledcourses] = useState([]);
  // fetch all courses

  const fetchAllCourses = async () => {
    setAllCourses(dummyCourses);
  };
  // function to calculate the average rating of course
  const calculateRating = (course) => {
    const rating = course?.courseRatings || [];
    if (rating.length == 0) return 0;
    const totalRating = rating.reduce((sum, r) => sum + r.rating, 0);
    return totalRating / rating.length;
  };

  //function to add and calculate course chapyer time
  const calculateChapterTime = (chapter) => {
    let time = 0;
    chapter.chapterContent.map((lecture) => (time += lecture.lectureDuration));

    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  // function to calculate course duration
  const calculateDuratrion = (course) => {
    let time = 0;

    course.courseContent.map((chapter) =>
      chapter.chapterContent.map((lecture) => (time += lecture.lectureDuration))
    );
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  //function to calculate the no of chapter in the leacture
  const calculatenoofLeactures = (course) => {
    let totalLeactures = 0;

    course.courseContent.forEach((chapter) => {
      if (Array.isArray(chapter.chapterContent)) {
        totalLeactures += chapter.chapterContent.length;
      }
    });
    return totalLeactures;
  };

  //fetch user enrolled courses
  const fetchUserenrolledcourses = async () => {
    setenrolledcourses(dummyCourses);
  };

  useEffect(() => {
    fetchAllCourses();
    fetchUserenrolledcourses();
  }, []);

  const value = {
    currency,
    allCourses,
    navigate,
    calculateRating,
    isEducator,
    setisEducator,
    calculateChapterTime,
    calculateDuratrion,
    calculatenoofLeactures,
    enrolledcourses,
    fetchUserenrolledcourses,
  };
  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
