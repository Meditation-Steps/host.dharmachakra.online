import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { usePageNavigation } from "../Layout/Navigation";
import MeditationTimer from "../Timer/MeditationTimer";
import "./Page.css";

export default function MeditationPage() {
  const { t } = useTranslation("pages");
  const [hideCursor, setHideCursor] = useState(false);

  usePageNavigation({ prev: "samgacchhadham-mantra", next: "nityam-shuddham-mantra" });

  useEffect(() => {
    let cursorTimeoutId: NodeJS.Timeout;

    const handleUserActivity = () => {
      setHideCursor(false);

      clearTimeout(cursorTimeoutId);

      cursorTimeoutId = setTimeout(() => {
        setHideCursor(true);
      }, 3000);
    };

    window.addEventListener("mousemove", handleUserActivity);
    window.addEventListener("click", handleUserActivity);

    // Initial timeout
    cursorTimeoutId = setTimeout(() => {
      setHideCursor(true);
    }, 3000);

    return () => {
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("click", handleUserActivity);
      clearTimeout(cursorTimeoutId);
    };
  }, []);

  return (
    <div className="page-container" style={{ cursor: hideCursor ? "none" : "auto" }}>
      <div className="page-main">
        <div className="page-side-image">
          <img src="/images/B_pratik_grey_gold_with_lights.png" alt="Pratik" />
        </div>

        <div className="page-side-image">
          <img src="/images/Baba_portrait_framed.png" alt="Guru" />
        </div>
      </div>
      <h1
        className="page-title font-title"
        style={{
          marginTop: "3rem",
          marginBottom: "-2rem",
        }}
      >
        {t("page05.title")}
      </h1>
      <MeditationTimer durationMinutes={30} />
    </div>
  );
}
