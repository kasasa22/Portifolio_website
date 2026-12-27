import { useState } from "react";
import styled from "styled-components";
import { experiences } from "../../data/constants";
import Metrics from "../Metrics";
import SectionHeader from "../SectionHeader";

const VISIBLE_HIGHLIGHTS = 4;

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
  max-width: 1120px;
`;

const Role = styled.article`
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 56px;
  padding: 44px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    padding: 34px 0;
  }
`;

const Aside = styled.div`
  align-self: start;
  position: sticky;
  top: 112px;

  @media (max-width: 860px) {
    position: static;
  }
`;

const Company = styled.h3`
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;

  a {
    color: ${({ theme }) => theme.text_primary};
    text-decoration: none;
  }

  a:hover {
    color: ${({ theme }) => theme.accent};
  }
`;

const Meta = styled.p`
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
`;

const DateLine = styled.p`
  margin-top: 12px;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme, $current }) => ($current ? theme.accent : theme.text_secondary)};
`;

const JobTitle = styled.p`
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.accent};
`;

const Summary = styled.p`
  margin: 8px 0 26px;
  max-width: 680px;
  font-size: 20px;
  font-weight: 500;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_primary};

  @media (max-width: 768px) {
    font-size: 17px;
  }
`;

const Highlights = styled.ul`
  list-style: none;
  margin: 28px 0 0;
`;

const Highlight = styled.li`
  display: grid;
  grid-template-columns: 116px minmax(0, 1fr);
  gap: 16px;
  padding: 11px 0;
  font-size: 15px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};

  strong {
    font-weight: 600;
    color: ${({ theme }) => theme.text_primary};
  }

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }
`;

const More = styled.button`
  margin-top: 10px;
  padding: 8px 0;
  border: 0;
  background: none;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.accent};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const Stack = styled.p`
  margin-top: 20px;
  font-size: 13.5px;
  line-height: 1.8;
  color: ${({ theme }) => theme.text_secondary};
`;

const ExperienceItem = ({ item }) => {
  const [open, setOpen] = useState(false);
  const hidden = item.highlights.length - VISIBLE_HIGHLIGHTS;
  const shown = open ? item.highlights : item.highlights.slice(0, VISIBLE_HIGHLIGHTS);
  const listId = `highlights-${item.id}`;

  return (
    <Role>
      <Aside>
        <Company>
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.company}
          </a>
        </Company>
        {item.via && <Meta>{item.via}</Meta>}
        <Meta>{item.place}</Meta>
        <DateLine $current={item.date.endsWith("Present")}>{item.date}</DateLine>
      </Aside>

      <div>
        <JobTitle>{item.role}</JobTitle>
        <Summary>{item.summary}</Summary>
        <Metrics items={item.metrics} />
        <Highlights id={listId}>
          {shown.map((h) => (
            <Highlight key={h.theme}>
              <strong>{h.theme}</strong>
              <span>{h.text}</span>
            </Highlight>
          ))}
        </Highlights>
        {hidden > 0 && (
          <More type="button" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
            {open ? "Show less" : `Show ${hidden} more`}
          </More>
        )}
        <Stack>{item.skills.join(", ")}</Stack>
      </div>
    </Role>
  );
};

const Experience = () => (
  <Container id="Experience">
    <Wrapper>
      <SectionHeader title="Experience">
        Government procurement, AI agents, misinformation research and sensor
        networks. Here is what I was responsible for in each, and what changed.
      </SectionHeader>
      {experiences.map((item) => (
        <ExperienceItem key={item.id} item={item} />
      ))}
    </Wrapper>
  </Container>
);

export default Experience;
