import { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { Bio } from "../../data/constants";
import snapshot from "../../data/contributions.json";
import Metrics from "../Metrics";
import SectionHeader from "../SectionHeader";

const DAY = 864e5;
const CELL = 14;
const TOP = 20;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const total = (days, counts) => days.reduce((n, d) => n + (counts[d] || 0), 0);
const longDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const fetchGithub = async (signal) => {
  const r = await fetch("https://github-contributions-api.jogruber.de/v4/kasasa22?y=last", { signal });
  if (!r.ok) throw new Error("GitHub activity unavailable");
  const { contributions } = await r.json();
  return Object.fromEntries(contributions.map((d) => [d.date, d.count]));
};

const fetchGitlab = async (signal) => {
  const r = await fetch("/api/gitlab", { signal });
  if (!r.ok) throw new Error("GitLab activity unavailable");
  return r.json();
};

const Container = styled.section`
  display: flex;
  justify-content: center;
  padding: 100px 24px 60px;
  scroll-margin-top: 40px;

  @media (max-width: 768px) {
    padding: 70px 16px 40px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1120px;
`;

const Graph = styled.figure`
  margin-top: 44px;
`;

const GraphHead = styled.figcaption`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 20px;
  margin-bottom: 14px;
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};

  a {
    font-size: 18px;
    font-weight: 600;
    color: ${({ theme }) => theme.text_primary};
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
`;

const Scroller = styled.div`
  overflow-x: auto;
  padding-bottom: 6px;

  svg {
    display: block;
    width: 100%;
    min-width: 742px;
    height: auto;
  }

  text {
    font-size: 10px;
    fill: ${({ theme }) => theme.text_secondary};
  }
`;

const Heatmap = ({ name, url, color, note, days, counts }) => {
  const scroller = useRef(null);

  // On narrow screens the graph scrolls: start at the most recent weeks.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, []);

  const offset = new Date(days[0]).getUTCDay();
  const active = days.map((d) => counts[d] || 0).filter(Boolean).sort((a, b) => a - b);
  const quartile = (q) => active[Math.floor(active.length * q)] || 0;
  const steps = [quartile(0.25), quartile(0.5), quartile(0.75)];
  const opacity = (n) => [0.3, 0.52, 0.76, 1][steps.filter((s) => n > s).length];
  const sum = total(days, counts);

  const columns = Math.ceil((offset + days.length) / 7);
  const labels = days
    .map((d, i) => ({ d, x: Math.ceil((i + offset) / 7) * CELL }))
    .filter(({ d, x }) => d.endsWith("-01") && x < (columns - 1) * CELL);

  return (
    <Graph>
      <GraphHead>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
        <span>
          {sum.toLocaleString("en")} {note}
        </span>
      </GraphHead>
      <Scroller ref={scroller} tabIndex={0} role="region" aria-label={`${name} activity graph`}>
        <svg viewBox={`0 0 ${columns * CELL} ${TOP + 7 * CELL}`} role="img" aria-label={`${sum} ${note} on ${name}`}>
          {labels.map(({ d, x }) => (
            <text key={d} x={x} y={10}>
              {MONTHS[Number(d.slice(5, 7)) - 1]}
            </text>
          ))}
          {days.map((d, i) => {
            const n = counts[d] || 0;
            const slot = i + offset;
            return (
              <rect
                key={d}
                x={Math.floor(slot / 7) * CELL}
                y={TOP + (slot % 7) * CELL}
                width={CELL - 3}
                height={CELL - 3}
                rx={2.5}
                fill={n ? color : "#fff"}
                fillOpacity={n ? opacity(n) : 0.06}
              >
                <title>{`${n} on ${longDate(d)}`}</title>
              </rect>
            );
          })}
        </svg>
      </Scroller>
    </Graph>
  );
};

const Activity = () => {
  const [live, setLive] = useState({});

  useEffect(() => {
    const ctrl = new AbortController();
    const load = (key, fetcher) =>
      fetcher(ctrl.signal)
        .then((data) => setLive((prev) => ({ ...prev, [key]: data })))
        .catch(() => {}); // the bundled snapshot stays on screen
    load("github", fetchGithub);
    load("gitlab", fetchGitlab);
    return () => ctrl.abort();
  }, []);

  const { days, github, gitlab, gitlabIsLive, metrics } = useMemo(() => {
    const today = Math.floor(Date.now() / DAY) * DAY;
    const days = Array.from({ length: 365 }, (_, i) => iso(today - (364 - i) * DAY));

    const github = live.github || snapshot.github;
    // GitLab hides private work unless the profile opts in, so the public calendar
    // can be near-empty. Use it only once it shows at least what the snapshot does.
    const gitlabIsLive = Boolean(live.gitlab) && total(days, live.gitlab) >= total(days, snapshot.gitlab);
    const gitlab = gitlabIsLive ? live.gitlab : snapshot.gitlab;

    const perDay = days.map((d) => (github[d] || 0) + (gitlab[d] || 0));
    let run = 0;
    let streak = 0;
    perDay.forEach((n) => {
      run = n ? run + 1 : 0;
      streak = Math.max(streak, run);
    });
    return {
      days,
      github,
      gitlab,
      gitlabIsLive,
      metrics: [
        { value: perDay.reduce((a, b) => a + b, 0).toLocaleString("en"), label: "contributions across both" },
        { value: perDay.filter(Boolean).length, label: "active days out of 365" },
        { value: `${streak} days`, label: "longest streak" },
      ],
    };
  }, [live]);

  return (
    <Container id="Activity">
      <Wrapper>
        <SectionHeader title="A year of shipping">
          My own products and AI work live on GitHub. The government platform
          lives on GitLab, in private repositories.
        </SectionHeader>
        <Metrics items={metrics} />
        <Heatmap name="GitHub" url={Bio.github} color="#a370ff" note="contributions in the last 12 months" days={days} counts={github} />
        <Heatmap
          name="GitLab"
          url={Bio.gitlab}
          color="#fc6d26"
          note={
            gitlabIsLive
              ? "contributions in the last 12 months"
              : `merged commits in the last 12 months, counted ${longDate(snapshot.generatedAt)}`
          }
          days={days}
          counts={gitlab}
        />
      </Wrapper>
    </Container>
  );
};

export default Activity;
