
import styled from "styled-components";

export const EducationSection = styled.section`
  padding: 110px 24px;
  background: ${({ theme }) => theme.colors.surface};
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
    max-width: 620px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const EducationGrid = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;

  @media (max-width: 750px) {
    grid-template-columns: 1fr;
  }
`;

export const EducationCard = styled.article`
  padding: 32px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};

  h3 {
    margin: 16px 0 8px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 1.35rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.92rem;
    line-height: 1.7;
  }

  .institution {
    margin-bottom: 18px;
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }

  .status {
    display: inline-block;
    margin-top: 22px;
    padding: 7px 12px;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: 20px;
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.75rem;
  }
`;

export const EducationType = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 2px;
`;

export const EducationList = styled.ul`
  margin-top: 20px;
  padding-left: 20px;
  color: ${({ theme }) => theme.colors.textSecondary};

  li {
    margin-bottom: 12px;
    padding-left: 5px;
    line-height: 1.5;
  }

  li::marker {
    color: ${({ theme }) => theme.colors.primary};
  }
`;
