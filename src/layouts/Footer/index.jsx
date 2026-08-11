import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Container } from "../../styles/container";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <div>
      <FooterWrapper>
        <Container>
          <Item2>
            <ItemLink to="/">{t("homePage")}</ItemLink>
            <ItemLink to="/bizness">{t("business")}</ItemLink>
            <ItemLink to="/privacyPolicy">{t("privacyPolicy")}</ItemLink>
            <ItemLink to="/contact">{t("contact")}</ItemLink>
            <ItemLink to="/support">{t("support")}</ItemLink>
            <ItemLink to="/faq">{t("faq")}</ItemLink>
          </Item2>

          <YearDiv>
            &copy; {new Date().getFullYear()} {t("allRightsReserved")}
          </YearDiv>
        </Container>
      </FooterWrapper>
    </div>
  );
};

const FooterWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  background-color: black;
  width: 100%;
  padding: 30px 0;
`;

const Item2 = styled.div`
  text-decoration: none;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
`;

const YearDiv = styled.div`
  color: white;
  text-align: center;
  margin-top: 10px;
`;
const ItemLink = styled(Link)`
  text-decoration: none;
  font-size: 20px;
  font-weight: 400;
  line-height: 24px;
  color: white;
    &:hover {
    color: #FBBF24;
  }

  @media (max-width: 900px) {
    font-size: 16px;
  }
`;
export default Footer;
