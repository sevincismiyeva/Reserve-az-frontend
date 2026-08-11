import React, { useContext } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Container } from "../../styles/container";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import { LangContext } from "../../Context/LangContext";

const Header = () => {
  const { t } = useTranslation();

  const { setLang } = useContext(LangContext);

  return (
    <Container>
      <HeaderTop>
        <Link to="/">
          <img src="/icons/siteIcon.png" alt="logo" />
        </Link>
        <Item2>
          <ItemLink to="/">{t("homePage")}</ItemLink>
          <ItemLink to="/bizness">{t("business")}</ItemLink>
          <ItemLink to="/faq">{t("faq")}</ItemLink>
        </Item2>
        <div>
          <Select
            onChange={(e) => setLang(e.target.value)}
            defaultValue={i18n.language}
          >
            <option value="az">AZ</option>
            <option value="en">EN</option>
            <option value="ru">RU</option>
          </Select>
        </div>
      </HeaderTop>
    </Container>
  );
};

const HeaderTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  padding: 20px 0;

  img {
    width: 60px;
    height: 60px;
    @media (max-width: 900px) {
      width: 40px;
      height: 40px;
    }
    @media (max-width: 468px) {
      width: 25px;
      height: 25px;
    }
  }
`;

const Item2 = styled.div`
  text-decoration: none;
  display: flex;
  gap: 20px;
  color: black;
`;
const ItemLink = styled(Link)`
  text-decoration: none;
  color: black;
  font-size: 20px;
  font-weight: 400;
  line-height: 24px;
  padding-bottom: 4px;
  border-bottom: 2px solid transparent;

  &:hover {
    border-bottom: 2px solid #fbbf24;
  }

  @media (max-width: 900px) {
    font-size: 16px;
  }
`;

const Select = styled.select`
  background-color: initial;
  border: 1px solid #f1f5f9;
  border-radius: 2px;
  padding: 5px;
  cursor: pointer;
  option {
    /* border: 1px solid #F1F5F9; */
    border-radius: 2px;
    appearance: none; /* Removes OS-level default styling */
    -webkit-appearance: none; /* Safari and Chrome */
    -moz-appearance: none; /* Firefox */
    border: none;
  }
  @media (max-width: 480px) {
    font-size: 10px;
  }
`;
export default Header;
