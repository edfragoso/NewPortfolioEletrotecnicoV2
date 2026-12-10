
import styled from "styled-components";

export const HomeSection = styled.section`
  min-height: calc(100vh - 80px);
  max-width: 1440px;
  margin: 0 auto;
  padding: 100px 7%;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: center;
  gap: 60px;
  scroll-margin-top: 90px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    padding: 80px 24px;
    gap: 50px;
  }
`;

export const HeroContent = styled.div`
  max-width: 720px;
`;

export const HeroLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 28px;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 2px;

  span {
    width: 28px;
    height: 2px;
    background: ${({ theme }) => theme.colors.primary};
  }
`;

export const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: clamp(2.8rem, 6vw, 5rem);
  line-height: 1.12;
  letter-spacing: -2px;

  strong {
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 700;
  }
`;

export const HeroDescription = styled.p`
  max-width: 620px;
  margin-top: 28px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.05rem;
  line-height: 1.8;
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 38px;
`;

export const HeroButton = styled.a<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  padding: 0 24px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.primary : "transparent"};
  color: ${({ $primary, theme }) =>
    $primary ? theme.colors.background : theme.colors.text};
  font-weight: 600;
  transition: 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
    border-color: ${({ theme }) => theme.colors.primaryHover};
    color: ${({ theme }) => theme.colors.background};
    transform: translateY(-2px);
  }
`;

export const HeroVisual = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const VisualFrame = styled.div`
  position: relative;
  width: min(100%, 390px);
  aspect-ratio: 1 / 1.1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: linear-gradient(
    145deg,
    ${({ theme }) => theme.colors.surfaceSecondary},
    ${({ theme }) => theme.colors.surface}
  );

  &::before {
    content: "";
    position: absolute;
    width: 250px;
    height: 250px;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: 50%;
    opacity: 0.2;
  }

  &::after {
    content: "";
    position: absolute;
    width: 310px;
    height: 310px;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: 50%;
    opacity: 0.1;
  }
`;

export const VisualMonogram = styled.span`
  z-index: 1;
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: clamp(5rem, 12vw, 8rem);
  font-weight: 700;
  letter-spacing: -10px;
`;

export const VisualCaption = styled.div`
  position: absolute;
  bottom: 25px;
  left: 25px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.65rem;
  letter-spacing: 2px;
`;
