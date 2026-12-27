import styled from "styled-components";

const List = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 18px 36px;
`;

const Item = styled.div`
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
`;

const Label = styled.dt`
  font-size: 13px;
  line-height: 1.4;
  color: ${({ theme }) => theme.text_secondary};
`;

const Value = styled.dd`
  font-size: 28px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.5px;
  color: ${({ theme }) => theme.text_primary};
`;

const Metrics = ({ items }) => (
  <List>
    {items.map((m) => (
      <Item key={m.label}>
        <Label>{m.label}</Label>
        <Value>{m.value}</Value>
      </Item>
    ))}
  </List>
);

export default Metrics;
