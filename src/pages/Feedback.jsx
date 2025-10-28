import React from "react";
import apiClient from "../axios/apiClient";
import { useState } from "react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./Genaral.css"

function Feedback() {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);

  async function getFlowers() {
    try {
      const res = await apiClient.get("/flowers");
      setItems(res.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getFlowers();
  }, []);

  return (
    <div className="feedback-page">
      <div className="feedback-container">
        <div className="feedback-header">
          <h1>{t("feedback")}</h1>
        </div>

        <div className="feedback-grid">
          {items.map((item) => (
            <div key={item.id} className="feedback-card">
              <p className="feedback-text">
                 {item.feedback}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Feedback;
