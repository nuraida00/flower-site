import React from "react";
import "./Banner.css";
import { useTranslation } from "react-i18next";


function Banner() {
    const { t } = useTranslation()
  
  return (
    <div>
      <div className="banner-container">
        <div className="banner-img">
          <h1 className="big-text">           
            {t("6% off all pre-ordered bouquets for March 8th")}
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Banner;
