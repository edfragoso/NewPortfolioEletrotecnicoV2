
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

export const ProjectFooterContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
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

// Botão de acesso à aplicação externa
export const ProjectExternalButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 9px 13px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 5px;
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.background};
  }
`;

// Fundo do modal
export const ExternalModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.78);
  backdrop-filter: blur(5px);
`;

// Conteúdo do modal
export const ExternalModalContent = styled.div`
  width: 100%;
  max-width: 430px;
  padding: 32px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);

  h3 {
    margin: 16px 0 12px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 1.35rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.92rem;
    line-height: 1.7;
  }
`;

// Ícone do modal
export const ExternalModalIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.surfaceSecondary};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.3rem;
`;

// Área dos botões do modal
export const ExternalModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 28px;

  @media (max-width: 400px) {
    flex-direction: column-reverse;
  }
`;

// Botões do modal
export const ExternalModalButton = styled.button<{ $primary?: boolean }>`
  padding: 11px 18px;
  border: 1px solid
    ${({ theme, $primary }) =>
      $primary ? theme.colors.primary : theme.colors.border};
  border-radius: 5px;
  background: ${({ theme, $primary }) =>
    $primary ? theme.colors.primary : "transparent"};
  color: ${({ theme, $primary }) =>
    $primary ? theme.colors.background : theme.colors.textSecondary};
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
`;
