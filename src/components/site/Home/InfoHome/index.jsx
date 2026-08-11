import React from "react";
import { Container } from "../../../../styles/container";
import styled from "styled-components";
import { useTranslation } from "react-i18next";

function InfoHome() {
    const { t } = useTranslation();
  return (
    <Section>
      <Container>
        <Herodiv>
          <Leftdiv>
            <img src="/images/Homeicon.png" alt="rezerv icon" />
          </Leftdiv>

          <Rightdiv>
             <h1>{t("about")}</h1>

            <p>{t("aboutDesc1")}</p>
            <p>
              <span style={{ color: "#FBBF24" }}>
                {t("mission")}
              </span>
              {t("aboutDesc2")}
            </p>
          </Rightdiv>
        </Herodiv>
      </Container>
    </Section>
  );
}

const Section = styled.section`
  /* padding: 80px 0; */
`;

const Herodiv = styled.div`
  display: grid;
  margin-bottom: 50px;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  @media (max-width: 950px) {
    display: flex;
    flex-direction: column;
    padding: 20px;
    align-items: center;
    gap: 30px;
    justify-content: center;
  }
`;

const Leftdiv = styled.div`
  display: flex;
  justify-content: center;
  img {
    max-width: 380.41px;
    width: 100%;
  }
`;

const Rightdiv = styled.div`
  max-width: 550px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  p {
    font-size: 16px;
    line-height: 24px;
    font-family: "Regular";
    font-weight: 400;
    color: #474545;
  }
  h1 {
    font-family: "Semibold";
    font-weight: 600;
    font-size: 32px;
    line-height: 36px;
    letter-spacing: 0%;
  }
`;

export default InfoHome;
