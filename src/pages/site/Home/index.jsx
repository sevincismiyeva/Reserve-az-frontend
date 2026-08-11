import React, { useRef } from "react";
import Banner from "../../../components/common/Banner";
import Service from "../../../components/site/Home/Service";
import { useTranslation } from "react-i18next";
import PhoneOne from "../../../components/common/PhoneOne";
import PhoneTwo from "../../../components/common/PhoneTwo";
import Phone1 from "/images/PhoneOne.png";
import Phone2 from "/images/PhoneTwo.png";
import Phone3 from "/images/PhoneThree.png";
import DownloadBanner from "../../../components/common/DownloadBanner";
import InfoHome from "../../../components/site/Home/InfoHome";

const Home = () => {
  const { t } = useTranslation();
  const downloadRef = useRef(null);

  return (
    <div>
      <Banner
        titleName={t("lifeSentence")}
        titleText={t("reserveServices")}
        titleButton={t("downloadApp")}
        scrollToDownload={() =>
          downloadRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      <InfoHome />
      <Service />

      <PhoneOne
        phoneImg={Phone1}
        titleName={t("selectServiceTitle")}
        text={t("selectServiceText")}
      />

      <PhoneTwo
        phoneImg={Phone2}
        titleName={t("chooseTimeTitle")}
        text={t("chooseTimeText")}
      />

      <PhoneOne
        phoneImg={Phone3}
        titleName={t("reserveGoTitle")}
        text={t("reserveGoText")}
      />

      <div ref={downloadRef}>
        <DownloadBanner DownloadText={t("downloadText")} />
      </div>
    </div>
  );
};

export default Home;
