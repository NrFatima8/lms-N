import React from "react";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="flex md:flex-row flex-col-reverse items-center justify-between text-left w-full px-8 border-t">
      <div className="flex items-center gap-4">
        <img className="hidden md:block w-20" src={assets.logo} alt="logo " />
        <div className="hidden md:block h-7 w-px bg-gray-500/60"></div>
        <p className="py-4 items-center text-xs md:text-sm">
          All right reserved. Copyright @Edemy.
        </p>
      </div>
      <div className="flex text-center gap-4 max-md:mt-4">
        <a href="#">
          <img src={assets.facebook_icon} alt="facebook" />
        </a>
        <a href="#">
          <img src={assets.twitter_icon} alt="twitter" />
        </a>
        <a href="#">
          <img src={assets.instagram_icon} alt="instagram" />
        </a>
      </div>
    </div>
  );
};

export default Footer;
