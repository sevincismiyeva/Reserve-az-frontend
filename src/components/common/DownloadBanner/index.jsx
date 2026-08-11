import React from "react";
import styled from "styled-components";
import { Container } from "../../../styles/container";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const DownloadBanner = ({ DownloadText }) => {
  const { t } = useTranslation();
  return (
    <Container>
      <H2>{DownloadText}</H2>
      <DownloadWrapper>
        <LeftDiv>
          <h1>{t("download_now_title")}</h1>
          <p>{t("download_now_text")}</p>
          <Link to="/">
            <img src="/images/DownloadApp.png" alt="img" />
          </Link>
          <Link to="/">
            <img src="/images/DownloadStore.png" alt="img" />
          </Link>
        </LeftDiv>
        <RightDiv>
          <img src="/images/DownloadImg.png" alt="img" />
        </RightDiv>
      </DownloadWrapper>
    </Container>
  );
};

const H2 = styled.h2`
  color: #fbbf24;
  text-align: center;
  margin: 50px;
  font-size: 24px;
  font-weight: 400;
  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

const DownloadWrapper = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  margin: 30px 0;
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 30px;
  }
`;

const LeftDiv = styled.div`
  flex: 1;
  h1 {
    font-size: 32px;
    font-weight: 600;
    font-family: "Semibold";
    @media (max-width: 768px) {
      font-size: 20px;
    }
  }
  p {
    font-size: 18px;
    font-weight: 400;
    line-height: 24px;
    margin: 20px 0;
    color: #474545;
    width: 90%;
    @media (max-width: 768px) {
      font-size: 16px;
      width: 100%;
    }
    @media (max-width: 480px) {
      font-size: 14px;
    }
  }
  img {
    width: 160px;
    height: 50px;
    margin-right: 10px;
    @media (max-width: 768px) {
      width: 130px;
      height: 40px;
    }
    @media (max-width: 480px) {
      width: 100px;
      height: 30px;
    }
  }
`;

const RightDiv = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  img {
    width: 250px;
    height: 250px;
    @media (max-width: 768px) {
      width: 200px;
      height: 200px;
    }
    @media (max-width: 480px) {
      width: 150px;
      height: 150px;
    }
  }
`;

export default DownloadBanner;
