import styled from "styled-components";

export const SkillsSection = styled.section`
  padding: 110px 24px;
  background: ${({ theme }) => theme.colors.background};
  scroll-margin-top: 90px;
`;

export const SectionHeader = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto 50px;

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

export const SkillsGrid = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const SkillCard = styled.article`
  min-height: 210px;
  padding: 28px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.colors.primary};
  }

  .number {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.85rem;
    font-weight: 700;
  }

  h3 {
    margin: 18px 0 10px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 1.1rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.92rem;
    line-height: 1.7;
  }
`;