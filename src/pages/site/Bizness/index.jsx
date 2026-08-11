import React, { useRef } from "react";
import Info from "../../../components/site/Biznes/Info";
import SimpleSystem from "../../../components/site/Biznes/SimpleSystem";
import Banner from "../../../components/common/Banner";
import { useTranslation } from "react-i18next";
import PhoneOne from "../../../components/common/PhoneOne";
import PhoneTwo from "../../../components/common/PhoneTwo";
import Phone1 from "/images/Phone1.png";
import Phone2 from "/images/Phone2.png";
import Phone3 from "/images/Phone3.png";
import DownloadBanner from "../../../components/common/DownloadBanner";

const Bizness = () => {
  const { t } = useTranslation();
  const downloadRef = useRef(null);

  const scrollToDownload = () => {
    downloadRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <Banner
        titleName={t("businessBannerTitle")}
        titleText={t("businessBannerText")}
        titleButton={t("downloadApp")}
        scrollToDownload={scrollToDownload}
      />

      <Info />
      <SimpleSystem />

      <PhoneOne phoneImg={Phone1} titleName={t("registerTitle")} />
      <PhoneTwo phoneImg={Phone2} titleName={t("createProfileTitle")} />
      <PhoneOne phoneImg={Phone3} titleName={t("manageReservationsTitle")} />
      <div ref={downloadRef}>
        <DownloadBanner DownloadText={t("businessOnlineText")} />
      </div>
    </div>
  );
};

export default Bizness;
