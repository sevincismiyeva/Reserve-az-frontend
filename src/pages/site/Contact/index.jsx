import React from "react";
import { Container } from "../../../styles/container";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <Container>
      <HeaderWrapper>
        <HeaderDiv>
          <h1>{t("contactTitle")}</h1>
          <p>{t("contactText")}</p>
        </HeaderDiv>

        <ContactWrapper>
          <LeftDiv>
            <BlurDiv />
            <ContactImg src="/images/imgContact.png" alt="contactImg" />

            <MediaDiv>
              <PFollow>{t("followUs")}</PFollow>

              <IconsRow>
                <MediaLink to="/">
                  <MediaIcon src="/icons/iconFaacebook.png" alt="" />
                </MediaLink>

                <MediaLink to="/">
                  <MediaIcon src="/icons/iconTwitter.png" alt="" />
                </MediaLink>

                <MediaLink to="/">
                  <MediaIcon src="/icons/iconInsta.png" alt="" />
                </MediaLink>

                <MediaLink to="/">
                  <MediaIcon src="/icons/iconLinkedn.png" alt="" />
                </MediaLink>
              </IconsRow>
            </MediaDiv>
          </LeftDiv>

          <RightDiv>
            <Div1>
              <div>
                <img src="/icons/iconPhone.png" alt="" />
              </div>
              <div>
                <P1>{t("phone")}</P1>
                <p>+1 (555) 123-4567</p>
                <p>+1 (555) 987-6543</p>
              </div>
            </Div1>

            <Div1>
              <div>
                <img src="/icons/iconEmail.png" alt="" />
              </div>
              <div>
                <P1>{t("email")}</P1>
                <p>info@company.com</p>
                <p>support@company.com</p>
              </div>
            </Div1>

            <Div1>
              <div>
                <img src="/icons/iconLocation.png" alt="" />
              </div>
              <div>
                <P1>{t("address")}</P1>
                <p>123 Business Street</p>
                <p>New York, NY 10001</p>
                <p>United States</p>
              </div>
            </Div1>
          </RightDiv>
        </ContactWrapper>
      </HeaderWrapper>
    </Container>
  );
};

export default Contact;

/* ================= STYLES ================= */

const HeaderWrapper = styled.div`
  margin-bottom: 50px;
`;

const HeaderDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  margin-bottom: 20px;

  h1 {
    font-size: 44px;
    font-weight: 700;
    font-family: 'Bold';
    color: #fbbf24;

    @media (max-width: 900px) {
      font-size: 32px;
    }
    @media (max-width: 468px) {
      font-size: 24px;
    }
  }

  p {
    font-size: 24px;
    width: 50%;
    text-align: center;

    @media (max-width: 900px) {
      font-size: 18px;
      width: 60%;
    }
    @media (max-width: 468px) {
      font-size: 14px;
      width: 70%;
    }
  }
`;

const ContactWrapper = styled.div`
  display: flex;
  gap: 20px;
  width: 100%;

  @media (max-width: 600px) {
    flex-direction: column-reverse;
  }
`;

const LeftDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
`;
const BlurDiv = styled.p`
  background-color: #fbbf24;
  filter: blur(300px);
  width: 400px;
  height: 400px;
  position: absolute;
  z-index: -1;
  border-radius: 100%;
  @media (max-width: 768px) {
    width: 224px;
    height: 224px;
  }
`;
const ContactImg = styled.img`
  /* max-width: 430px; */
  width: 100%;
  object-fit: cover;

  @media (max-width: 900px) {
    width: 100%;
  }

  @media (max-width: 768px) {
    width: 100%;
  }

  @media (max-width: 600px) {
    /* width: auto;
    height: auto; */
  }
`;

const MediaDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
`;

const IconsRow = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  align-items: center;
`;

const MediaLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  border: 1px solid #fbbf24;
    @media (max-width: 480px) {
    /* width: auto;
    height: auto; */
  }

`;

const MediaIcon = styled.img`
  width: 50px;
  height: 50px;
  padding: 15px;
  transition: 0.3s;
  &:hover {
    transform: scale(1.2);
  }

  @media (max-width: 468px) {
    /* width: 35px;
    height: 35px;
    padding: 10px; */
  }
`;

const RightDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 45px;
`;

const Div1 = styled.div`
  border: 1px solid #fbbf24;
  padding: 12px;
  border-radius: 10px;
  width: 100%;
  display: flex;
  gap: 20px;

  img {
    background-color: #fbbf24;
    padding: 6px;
    border-radius: 30%;
    width: 30px;
    height: 30px;
  }
`;

const PFollow = styled.p`
  color: #fbbf24;
  font-size: 30px;
  font-family: 'Semibold';
  font-weight: 600;
  margin-bottom: 10px;

  @media (max-width: 900px) {
    font-size: 24px;
  }
`;

const P1 = styled.p`
  font-weight: 600;
  font-size: 20px;
  margin-bottom: 5px;
  color: #fbbf24;
`;
