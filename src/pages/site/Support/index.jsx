import { useState } from "react";
import styled, { keyframes } from "styled-components";

function Support() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  setSubmitted(true);

  setForm({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  setTimeout(() => {
    setSubmitted(false);
  }, 2500);
};

  return (
<>


    <Page>
        <BannerGradient />

      <Card>
        <Title>Support Center</Title>

        <Subtitle>
          Send us your request and our team will get back to you shortly.
        </Subtitle>

        <form onSubmit={handleSubmit}>
          <Row>
            <div>
              <Label>Full Name</Label>

              <Input
                name="fullName"
                placeholder="Your name"
                value={form.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label>Email</Label>

              <Input
                name="email"
                type="email"
                placeholder="mail@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </Row>

          <Row>
            <div>
              <Label>Phone</Label>

              <Input
                name="phone"
                placeholder="+994 __ ___ __ __"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label>
                Company Name <span>(optional)</span>
              </Label>

              <Input
                name="company"
                placeholder="Your company"
                value={form.company}
                onChange={handleChange}
              />
            </div>
          </Row>

          <Label>Message</Label>

          <Textarea
            name="message"
            placeholder="Write your message here..."
            value={form.message}
            onChange={handleChange}
            required
          />

          <Button type="submit" disabled={submitted}>
            {submitted ? "Sent ✓" : "Send Message"}
          </Button>

        </form>
      </Card>
    </Page>
    </>
  );
}

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;
const BannerGradient = styled.div`
  background-color: #fbbf24;
  filter: blur(250px);
  width: 624px;
  height: 424px;
  position: absolute;
  z-index: -1;
  border-radius: 100%;
  @media (max-width: 768px) {
    width: 224px;
    height: 224px;
  }
`;
const Page = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  font-family: "Segoe UI", sans-serif;

  @media (max-width: 768px) {
    padding: 40px 16px;
    align-items: flex-start;
  }
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 8px 40px rgba(255, 140, 0, 0.1);
  padding: 48px 44px;
  width: 100%;
  max-width: 560px;
  animation: ${fadeUp} 0.5s ease both;

  @media (max-width: 768px) {
    padding: 36px 24px;
    border-radius: 20px;
  }

  @media (max-width: 480px) {
    padding: 28px 18px;
  }
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  line-height: 1.2;

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

const Subtitle = styled.p`
  font-size: 15px;
  color: #888;
  margin: 0 0 36px 0;
  line-height: 1.6;

  @media (max-width: 480px) {
    font-size: 14px;
    margin-bottom: 28px;
  }
`;

const Label = styled.label`
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #444;
  margin-bottom: 6px;
  margin-top: 20px;

  span {
    color: #bbb;
    font-weight: 400;
    margin-left: 4px;
  }
`;

const inputStyles = `
  width: 100%;
  padding: 13px 16px;
  border: 1.5px solid #e8e8e8;
  border-radius: 12px;
  font-size: 14px;
  color: #1a1a1a;
  background: #fafafa;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;

  &:focus {
    border-color: #FF8C00;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(255, 140, 0, 0.1);
  }

  &::placeholder {
    color: #bbb;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    padding: 12px 14px;
  }
`;

const Input = styled.input`
  ${inputStyles}
`;

const Textarea = styled.textarea`
  ${inputStyles}
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
`;

const Button = styled.button`
  width: 100%;
  padding: 15px;
  margin-top: 32px;
  background: #ff8c00;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  letter-spacing: 0.3px;
  transition: background 0.2s, transform 0.1s, box-shadow 0.2s;
  box-shadow: 0 4px 16px rgba(255, 140, 0, 0.3);

  &:hover {
    background: #e07b00;
    box-shadow: 0 6px 20px rgba(255, 140, 0, 0.4);
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    background: #ffd199;
    box-shadow: none;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    padding: 14px;
    font-size: 14px;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 4px;
  }
`;


export default Support;