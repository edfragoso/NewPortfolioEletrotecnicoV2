
import styled from "styled-components";

export const ProjectsSection = styled.section`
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
    max-width: 620px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const ProjectsGrid = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

export const ProjectCard = styled.article`
  min-height: 390px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.colors.primary};
  }

  h3 {
    margin: 16px 0 12px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 1.3rem;
    line-height: 1.4;
  }
`;

export const ProjectNumber = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 2rem;
  font-weight: 700;
`;

export const ProjectCategory = styled.span`
  margin-top: 18px;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 1.5px;
`;

export const ProjectDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.75;
`;

export const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;

  span {
    padding: 6px 10px;
    color: ${({ theme }) => theme.colors.textSecondary};
    background: ${({ theme }) => theme.colors.surfaceSecondary};
    border-radius: 4px;
    font-size: 0.72rem;
  }
`;

export const ProjectFooter = styled.div`
  margin-top: auto;
  padding-top: 25px;
`;

export const ProjectStatus = styled.span`
  display: inline-block;
  padding: 7px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.75rem;
  font-weight: 600;
`;

