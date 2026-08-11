import React from "react";
import { Container } from "../../../styles/container";
import styled from "styled-components";

const PhoneOne = ({ phoneImg, titleName, text }) => {
  return (
    <Container>
      <PhoneDiv>
        <img src={phoneImg} alt="" />
        <PhoneRight>
          <P1>{titleName}</P1>
          <P2>{text}</P2>
        </PhoneRight>
      </PhoneDiv>
    </Container>
  );
};

const PhoneDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 40px;
  img {
    width: 515px;
    max-width: 100%;
  }

  @media (max-width: 992px) {
    margin-bottom: 25px;
    img {
      width: 400px;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;

    img {
      width: 100%;
    }
  }
`;

const PhoneRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;

  @media (max-width: 768px) {
    gap: 25px;
  }
  @media (max-width: 320px) {
    gap: 5px;
  }
`;

const P1 = styled.p`
  font-weight: 500;
  font-family: "Medium";
  font-size: 36px;
  line-height: 40px;

  @media (max-width: 768px) {
    font-size: 26px;
    line-height: 32px;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

const P2 = styled.p`
  color: #475569;
  font-weight: 400;
  font-family: "Regular";
  font-size: 32px;
  line-height: 36px;

  @media (max-width: 768px) {
    font-size: 22px;
    line-height: 28px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

export default PhoneOne;
