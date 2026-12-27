import { Link } from "react-router-dom";
import styled from "styled-components";
import { projects } from "../../data/constants";
import ProjectCard from "../cards/ProjectCard";
import Metrics from "../Metrics";
import SectionHeader from "../SectionHeader";

const CARD_COUNT = 3;
const INDEX_COUNT = 7;

const Container = styled.section`
  display: flex;
  justify-content: center;
  padding: 100px 24px 40px;
  scroll-margin-top: 40px;

  @media (max-width: 768px) {
    padding: 70px 16px 24px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1180px;
`;

const Flagship = styled(Link)`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  margin-bottom: 28px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  overflow: hidden;
  background: ${({ theme }) => theme.card};
  color: inherit;
  text-decoration: none;
  transition: border-color 0.25s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }

  &:nth-of-type(even) > img {
    order: 2;
  }

  > img {
    width: 100%;
    height: 100%;
    min-height: 380px;
    object-fit: cover;
    object-position: center top;
  }

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);

    &:nth-of-type(even) > img {
      order: 0;
    }

    > img {
      min-height: 0;
      height: auto;
      aspect-ratio: 16 / 9;
    }
  }
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40px;

  @media (max-width: 768px) {
    padding: 26px 22px;
  }
`;

const Name = styled.h3`
  font-size: 30px;
  font-weight: 700;
  line-height: 1.2;
  color: ${({ theme }) => theme.text_primary};

  @media (max-width: 768px) {
    font-size: 25px;
  }
`;

const Sub = styled.p`
  margin-top: 4px;
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.accent};
`;

const Text = styled.p`
  margin: 16px 0 24px;
  font-size: 16px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

const ReadMore = styled.span`
  margin-top: 26px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  text-decoration: underline;
  text-underline-offset: 5px;
`;

const Cards = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 28px;
  padding: 20px 0 44px;
`;

const Row = styled(Link)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) 170px;
  align-items: baseline;
  gap: 24px;
  padding: 18px 4px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: ${({ theme }) => theme.text_secondary};
  font-size: 14px;
  text-decoration: none;

  strong {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_primary};
  }

  span:last-child {
    text-align: right;
  }

  &:hover strong {
    color: ${({ theme }) => theme.accent};
  }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 2px;

    span:last-child {
      text-align: left;
    }
  }
`;

const ViewAll = styled(Link)`
  display: inline-block;
  margin-top: 32px;
  padding: 13px 28px;
  border: 1px solid ${({ theme }) => theme.accent};
  border-radius: 10px;
  color: ${({ theme }) => theme.accent};
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #fff;
  }
`;

const flagships = projects.filter((p) => p.flagship);
const others = projects.filter((p) => !p.flagship);
const cards = others.slice(0, CARD_COUNT);
const index = others.slice(CARD_COUNT, CARD_COUNT + INDEX_COUNT);

const Projects = () => (
  <Container id="Projects">
    <Wrapper>
      <SectionHeader title="Selected projects">
        The two large platforms I work on with a team, then products and client
        systems. Most are live, so you can open them and look around.
      </SectionHeader>

      {flagships.map((p) => (
        <Flagship key={p.id} to={`/projects/${p.id}`}>
          <img src={p.image} alt={`${p.title} homepage`} loading="lazy" />
          <Body>
            <Name>{p.title}</Name>
            <Sub>{p.subtitle}</Sub>
            <Text>{p.description}</Text>
            <Metrics items={p.metrics} />
            <ReadMore>What I built</ReadMore>
          </Body>
        </Flagship>
      ))}

      <Cards>
        {cards.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </Cards>

      {index.map((p) => (
        <Row key={p.id} to={`/projects/${p.id}`}>
          <strong>{p.title}</strong>
          <span>{p.subtitle}</span>
          <span>{p.date}</span>
        </Row>
      ))}

      <ViewAll to="/projects">View all {projects.length} projects</ViewAll>
    </Wrapper>
  </Container>
);

export default Projects;
