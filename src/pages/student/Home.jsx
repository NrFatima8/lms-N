import React from "react";
import Hero from "../../components/student/Hero";
import Companies from "../../components/student/Companies";
import Coursessection from "../../components/student/Coursessection";
import Testimonialsection from "../../components/student/Testimonialsection";
import Calltoaction from "../../components/student/Calltoaction";
import Footer from "../../components/student/Footer";

const Home = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-7">
      <Hero />
      <Companies />
      <Coursessection />
      <Testimonialsection />
      <Calltoaction />
      <Footer />
    </div>
  );
};

export default Home;
