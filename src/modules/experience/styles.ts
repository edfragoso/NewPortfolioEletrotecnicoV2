import styled from "styled-components";

export const ExperienceSection = styled.section`
  padding: 110px 24px;
  background: ${({ theme }) => theme.colors.surface};
  scroll-margin-top: 90px;
`;

export const SectionHeader = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto 55px;

  span {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 3px;
  }

  h2 {
    margin: 12px 0;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: clamp(2rem, 4vw, 3rem);
  }

  p {
    max-width: 600px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const ExperienceList = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

export const ExperienceItem = styled.article`
  display: grid;
  grid-template-columns: 65px 1fr;
  gap: 20px;
  min-height: 165px;

  .timeline {
    display: flex;
    flex-direction: column;
    align-items: center;

    span {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      border: 1px solid ${({ theme }) => theme.colors.primary};
      border-radius: 50%;
      color: ${({ theme }) => theme.colors.primary};
      font-size: 0.8rem;
      font-weight: 700;
    }

    div {
      flex: 1;
      width: 1px;
      margin: 10px 0;
      background: ${({ theme }) => theme.colors.border};
    }
  }

  &:last-child .timeline div {
    display: none;
  }

  .content {
    padding-bottom: 35px;
  }

  .period {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 1.5px;
  }

  h3 {
    margin: 8px 0;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 1.2rem;
  }

  p {
    max-width: 700px;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }
`;