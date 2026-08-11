import React from "react";
import { Container } from "../../../../styles/container";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import { useGet } from "../../../../utils/hooks/useCustomQuery";
import { ENDPOINTS } from "../../../../utils/constants/Endpoints";

const Service = () => {
  const { data: services } = useGet("services", ENDPOINTS.services);
  const servicesData = services?.data;

  const { t } = useTranslation();
  return (
    <Container>
      <Wrapper>
        <h1>{t("platformValue")}</h1>
        <ServiceDiv>
          {servicesData?.map((item) => (
            <ServiceCard key={item.id}>
              <img src={item.imageUrl} alt="" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </ServiceCard>
          ))}
        </ServiceDiv>
      </Wrapper>
    </Container>
  );
};

const Wrapper = styled.div`
  margin: 30px 0 90px 0;
  h1 {
    font-family: "Semibold";
    font-weight: 600;
    font-size: 32px;
    line-height: 36px;
    letter-spacing: 0%;
  }
  @media (max-width: 992px) {
    padding: 0 40px;
  }

  @media (max-width: 600px) {
    padding: 0 16px;
  }
`;
const ServiceDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin: 25px 0;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;
const ServiceCard = styled.div`
  border: 1px solid #fbbf24;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 16px;
  width: 100%;
  height: 176px;
  padding: 10px;
  text-align: center;
  h3 {
    font-size: 24px;
    line-height: 28px;
    font-weight: 500;
    font-family: "Medium";
  }
  p {
    font-size: 20px;
    line-height: 24px;
    font-weight: 300;
    letter-spacing: 0%;
  }
  img {
    padding-bottom: 10px;
  }
`;
export default Service;
