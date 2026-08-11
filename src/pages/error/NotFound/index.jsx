import React from "react";
import Header from "../../../layouts/Header";
import Footer from "../../../layouts/Footer";
import styled from "styled-components";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <SiteWrapper>
      <Header />
      <NotFoundWrapper>
        <h1>Sorry!Page not found</h1>
        <Img404 src="/images/image 404.png" alt="404 Not Found" />
        <Link to="/">
          <ReverseImg src="/images/img404.png" alt="" />
          Go Home
        </Link>
      </NotFoundWrapper>
      <Footer />
    </SiteWrapper>
  );
};
const SiteWrapper = styled.div`
  background: linear-gradient(
    to right,
    #fef3c7 0%,
    #fef3c7e6 30%,
    #fef3c799 60%,
    transparent 100%
  );
`;
const NotFoundWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 75vh;
  h1 {
    font-size: 40px;
    @media (max-width: 900px) {
      font-size: 30px;
    }
    @media (max-width: 480px) {
      font-size: 24px;
    }
  }
`;
const Img404 = styled.img`
  width: 550px;
  height: 500px;
  @media (max-width: 900px) {
    width: 400px;
    height: 400px;
  }
  @media (max-width: 600px) {
    width: 250px;
    height: 250px;
  }
`;

const ReverseImg = styled.img`
  width: 20px;
  height: 14px;
  margin-right: 10px;
`;
export default NotFound;
