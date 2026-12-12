import styled from "styled-components";

export const DevelopmentSection = styled.section`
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
    max-width: 650px;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }
`;

export const DevelopmentContent = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
`;

export const FormationCard = styled.article`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  padding: 35px;
  margin-bottom: 25px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 3px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.md};

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 25px;
  }
`;

export const FormationInfo = styled.div`
  .formation-label {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 2px;
  }

  h3 {
    margin: 12px 0 5px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 1.4rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .formation-description {
    max-width: 650px;
    margin-top: 15px;
    font-size: 0.95rem;
    line-height: 1.7;
  }
`;

export const Workload = styled.div`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: 4px;

  strong {
    color: ${({ theme }) => theme.colors.primary};
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 2rem;
  }

  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.85rem;
  }
`;

export const KnowledgeGrid = styled.div`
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

export const KnowledgeCard = styled.article`
  min-height: 245px;
  padding: 28px;
  background: ${({ theme }) => theme.colors.background};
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
    min-height: 75px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.92rem;
    line-height: 1.7;
  }
`;

export const TechnologyList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
`;

export const TechnologyTag = styled.span`
  padding: 6px 10px;
  color: ${({ theme }) => theme.colors.textSecondary};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 0.75rem;
`;

export const ClosingText = styled.p`
  max-width: 850px;
  margin: 35px auto 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.95rem;
  line-height: 1.8;
  text-align: center;
`;
export const StackSection = styled.div`
  margin-top: 65px;
  padding-top: 40px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const StackHeader = styled.div`
  margin-bottom: 28px;

  span {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 2px;
  }

  h3 {
    margin: 12px 0 8px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: clamp(1.3rem, 3vw, 1.7rem);
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.95rem;
  }
`;

export const StackGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const StackItem = styled.div`
  padding: 20px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  strong {
    display: block;
    margin-bottom: 7px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 0.95rem;
  }

  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.82rem;
    line-height: 1.5;
  }
`;