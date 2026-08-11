import React from "react";
import { Container } from "../../../../styles/container";
import styled from "styled-components";
import { useTranslation } from "react-i18next";

function SimpleSystem() {
  const { t } = useTranslation();
  return (
    <BaseContainer>
      <Title>{t("simpleSystemStrongResult")}</Title>
      <Content>
        <Leftdiv>
          <Leftimg src="/images/System.png" alt="system stats" />
        </Leftdiv>

        <Rightdiv>
          <p>{t("system_text_1")}</p>
          <p>{t("system_text_2")}</p>
        </Rightdiv>
      </Content>
    </BaseContainer>
  );
}

const BaseContainer = styled(Container)`
  margin-top: 50px;
  margin-bottom: 50px;
`;
const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;

  @media (max-width: 950px) {
    grid-template-columns: 1fr;
    padding: 20px;
    gap: 30px;
    justify-items: center;
  }
`;

const Title = styled.h4`
  font-size: 36px;
  font-weight: 500;
  padding-bottom: 20px;
  font-family: "Medium";

  @media (max-width: 950px) {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 20px;
  }
`;

const Leftdiv = styled.div``;
const Leftimg = styled.img`
  width: 100%;
  max-width: 480px;

  @media (max-width: 950px) {
    justify-items: center;
  }
`;

const Rightdiv = styled.div`
  p {
    font-size: 16px;
    color: #474545;
    font-family: "Medium";
  }
`;

export default SimpleSystem;
