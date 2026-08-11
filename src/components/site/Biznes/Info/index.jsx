import React from "react";
import { Container } from "../../../../styles/container";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
// import { ENDPOINTS } from "../../../../utils/constants/Endpoints";
// import { useGet } from "../../../../utils/hooks/useCustomQuery";




function Info() {
    const { t } = useTranslation();
  
  //  const { data: setting } = useGet(settingKey, ENDPOINTS.settings);

  // const settingItem = setting?.data?.find(
  //   (item) => item.key === settingKey
  // );

  // if (!setting?.data) return null;
  return (
    <Section>
      <Container>
        <Herodiv>
          <Leftdiv>
            <Leftimg src="/images/Biznesicon.png" alt="rezerv icon" />
          </Leftdiv>

          <Rightdiv>
            <p>{t("about_text_1")}</p>
            <p>{t("about_text_2")}</p>
          </Rightdiv>
        </Herodiv>
      </Container>
    </Section>
  );
}

const Section = styled.section`
  /* padding: 80px 0; */
`;
const Leftimg = styled.img`
  max-width: 280px;
  width: 100%;
`;
const Herodiv = styled.div`
  display: grid;
  margin-top: 50px;
  margin-bottom: 50px;
  grid-template-columns: 1fr 1fr;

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
`;

const Rightdiv = styled.div`
  p {
    font-size: 16px;
    line-height: 24px;
    font-family: "Regular";
    font-weight: 400;
    color: #474545;
  }
`;

export default Info;
