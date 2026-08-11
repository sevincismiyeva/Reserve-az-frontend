import React from "react";
import { Container } from "../../../styles/container";
import styled from "styled-components";
import BannerImg from "/images/Banner.png";
const Banner = ({ titleName, titleText, titleButton, scrollToDownload }) => {
  return (
    <Basediv>
      <Container>
        <BannerDiv>
          <BannerLeft>
            <BannerGradient />
            <h1>{titleName}</h1>
            <p>{titleText}</p>
            <Button
              onClick={() => {
                scrollToDownload && scrollToDownload();
              }}
            >
              {titleButton}
            </Button>
          </BannerLeft>

          <BannerRight>
            <img src={BannerImg} alt="" />
          </BannerRight>
        </BannerDiv>
      </Container>
    </Basediv>
  );
};

const BannerGradient = styled.div`
  background-color: #fbbf24;
  filter: blur(210px);
  width: 424px;
  height: 424px;
  position: absolute;
  z-index: -1;
  border-radius: 100%;
  @media (max-width: 768px) {
    width: 224px;
    height: 224px;
  }
`;

const Basediv = styled.div``;
const BannerDiv = styled.div`
  display: flex;
  /* display: grid;
  grid-template-columns: 1fr 1fr; */
  align-items: center;
  width: 100%;

  @media (max-width: 992px) {
    gap: 30px;
    padding: 0 30px;
  }

  @media (max-width: 768px) {
    display: block;
    /* grid-template-columns: 1fr; */
    text-align: center;
  }

  @media (max-width: 480px) {
    padding: 0 16px;
  }
`;

const BannerLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 740px;
  h1 {
    color: #010101;
    font-size: 64px;
    line-height: 1.2;
    font-family: "Semibold";
    max-width: 100%;

    @media (max-width: 992px) {
      font-size: 48px;
    }

    @media (max-width: 768px) {
      font-size: 36px;
    }

    @media (max-width: 480px) {
      font-size: 28px;
    }
  }

  p {
    color: #474545;
    font-size: 20px;

    @media (max-width: 768px) {
      font-size: 18px;
    }

    @media (max-width: 480px) {
      font-size: 16px;
    }
  }
`;

const BannerRight = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 100%;
    max-width: 575px;

    @media (max-width: 768px) {
      max-width: 400px;
      padding: 30px;
    }

    @media (max-width: 480px) {
      max-width: 300px;
    }
  }
`;

const Button = styled.button`
  background-color: #fbbf24;
  width: 202px;
  height: 48px;
  color: white;
  font-size: 17px;
  border: none;
  border-radius: 24px;
  cursor: pointer;
  &:hover{
    background-color:#EFA000;
  }
  @media (max-width: 768px) {
    margin: 0 auto;
  }

  @media (max-width: 480px) {
    width: 100%;
    max-width: 250px;
    font-size: 15px;
  }
`;

export default Banner;
