import { useTranslation } from "react-i18next";
import { usePageNavigation } from "../Layout/Navigation";
import "./Page.css";

export default function PrabhatSamgiita() {
  const { t } = useTranslation("pages");

  usePageNavigation({ prev: "index", next: "kirtan" });

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title font-title">{t("page01.title")}</h1>
        {/* Requested to be removed */}
        {/* <a className="page-subtitle font-regular" href="https://psbot.eu/" target="_blank" rel="noopener noreferrer">
          https://psbot.eu/
        </a> */}
      </header>

      <div className="page-main">
        <div className="page-side-image">
          <img src="/images/B_pratik_grey_gold_with_lights.png" alt="Pratik" />
        </div>

        <div className="page-side-image">
          <img src="/images/Baba_portrait_framed.png" alt="Guru" />
        </div>
      </div>
    </div>
  );
}
