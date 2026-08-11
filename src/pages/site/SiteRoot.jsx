import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../../layouts/Header";
import Footer from "../../layouts/Footer";
import styled from "styled-components";
const SiteRoot = () => {
  return (
    <SiteWrapper>
      <Header />
      <Outlet />
      <Footer />
    </SiteWrapper>
  );
};
const SiteWrapper = styled.div`
`;
export default SiteRoot;
