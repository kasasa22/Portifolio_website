import styled from "styled-components";

const Head = styled.header`
  width: 100%;
  margin-bottom: 44px;
  text-align: left;
`;

const Title = styled.h2`
  font-size: 44px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.5px;
  color: ${({ theme }) => theme.text_primary};

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Desc = styled.p`
  margin-top: 12px;
  max-width: 620px;
  font-size: 17px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

const SectionHeader = ({ title, children }) => (
  <Head>
    <Title>{title}</Title>
    {children && <Desc>{children}</Desc>}
  </Head>
);

export default SectionHeader;
