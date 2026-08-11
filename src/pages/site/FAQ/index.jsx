import React, { useState } from "react";
import styled from "styled-components";
import { Container } from "../../../styles/container";

import { useGet } from "../../../utils/hooks/useCustomQuery";
import { ENDPOINTS } from "../../../utils/constants/Endpoints";

const FAQ = () => {
  const [openId, setOpenId] = useState(null);
  const {
    data: faq,
    isLoading,
    error,
  } = useGet("faqs", `${ENDPOINTS.faqs}?lang=az`);

  const faqData = faq?.data || [];

  const toggleFAQ = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Container>
      <Wrapper>
        <LeftDiv>
          <BlurDiv />
          {isLoading &&
            Array(4)
              .fill(0)
              .map((_, i) => (
                <SkeletonItem key={i}>
                  <SkeletonTitle />
                  <SkeletonText />
                </SkeletonItem>
              ))}

          {error &&
            Array(4)
              .fill(0)
              .map((_, i) => (
                <SkeletonItem key={i}>
                  <SkeletonTitle />
                  <SkeletonText />
                </SkeletonItem>
              ))}

          {!isLoading &&
            faqData.map((item) => (
              <Item key={item._id || item.id}>
                <Question onClick={() => toggleFAQ(item.id)}>
                  <p>{openId === item.id ? "-" : "+"}</p>
                  {item.question}
                </Question>
                <Answer $isOpen={openId === item.id}>{item.answer}</Answer>
              </Item>
            ))}
        </LeftDiv>

        <RightDiv>
          <img src="/images/faqImg.png" alt="FAQ Image" />
        </RightDiv>
      </Wrapper>
    </Container>
  );
};

const SkeletonItem = styled.div`
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 10px;
  background: #eee;
`;

const SkeletonTitle = styled.div`
  height: 25px;
  width: 60%;
  background: #ddd;
  border-radius: 6px;
  margin-bottom: 10px;
`;

const SkeletonText = styled.div`
  height: 20px;
  width: 80%;
  background: #ddd;
  border-radius: 6px;
`;

const Wrapper = styled.div`
  display: flex;
  gap: 30px;
  min-height: 80vh;
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const LeftDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  @media (max-width: 900px) {
    gap: 15px;
  }

  @media (max-width: 480px) {
    gap: 10px;
  }
`;
const BlurDiv = styled.div`
  background-color: #fbbf24;
  filter: blur(300px);
  width: 500px;
  height: 500px;
  position: absolute;
  z-index: -1;
  border-radius: 100%;
  @media (max-width: 768px) {
    background-color: #fbbf24;
    filter: blur(150px);
    margin-top: 20px;
    width: 250px;
    height: 250px;
  }
`;
const Item = styled.div`
  border: 1px solid #ffffff;
  background-color: #ffffff;
  padding: 15px;

  @media (max-width: 900px) {
    padding: 12px;
  }

  @media (max-width: 480px) {
    padding: 10px;
  }
`;

const Question = styled.div`
  cursor: pointer;
  font-weight: bold;
  font-size: 18px;
  display: flex;
  align-items: center;
  p {
    color: #fbbf24;
    font-size: 20px;
    font-family: "Semibold";
    font-weight: 600;
    line-height: 24px;
    margin-right: 20px;
    @media (max-width: 900px) {
      font-size: 22px;
      margin-right: 15px;
    }

    @media (max-width: 480px) {
      font-size: 20px;
      margin-right: 10px;
    }
  }
  @media (max-width: 900px) {
    font-size: 16px;
  }
  @media (max-width: 700px) {
    font-size: 14px;
  }
`;

const Answer = styled.div`
  max-height: ${({ isOpen }) => (isOpen ? "200px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease;
  margin-left: 25px;
  color: #555;

  @media (max-width: 900px) {
    margin-left: 20px;
  }

  @media (max-width: 480px) {
    margin-left: 15px;
  }
`;

const RightDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  img {
    width: 400px;
    height: 400px;
    @media (max-width: 900px) {
      width: 300px;
      height: 300px;
    }
    @media (max-width: 600px) {
      width: 250px;
      height: 250px;
    }
    @media (max-width: 480px) {
      width: 200px;
      height: 200px;
    }
  }
`;

export default FAQ;