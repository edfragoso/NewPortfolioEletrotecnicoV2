import styled from "styled-components";

export const FooterContainer = styled.footer`
  padding: 65px 24px 25px;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FooterContent = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto 50px;

  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 60px;

  @media (max-width: 800px) {
    gap: 40px;
  }

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
    gap: 35px;
  }
`;

export const FooterBrand = styled.div`
  .brand {
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 2.5rem;
    font-weight: 700;
    letter-spacing: -2px;
  }

  .brand span {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const FooterDescription = styled.p`
  max-width: 300px;
  margin-top: 15px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.8;
`;

export const FooterNavigation = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;

  h3 {
    margin-bottom: 8px;
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.75rem;
    letter-spacing: 2px;
  }

  a {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.88rem;
    transition: color 0.25s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const FooterSocial = styled.div`
  h3 {
    margin-bottom: 20px;
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.75rem;
    letter-spacing: 2px;
  }

  .social-links {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  p {
    max-width: 260px;
    margin-top: 20px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.85rem;
    line-height: 1.7;
  }
`;

export const SocialLink = styled.a`
  width: 46px;
  height: 46px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.textSecondary};

  transition:
    color 0.25s ease,
    background 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease;

  svg {
    flex-shrink: 0;
    transition: transform 0.25s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    background: rgba(24, 185, 157, 0.08);
    transform: translateY(-3px);

    svg {
      transform: scale(1.08);
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
  }
`;

export const FooterBottom = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding-top: 22px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;

  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.75rem;
  }

  @media (max-width: 550px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const BackToTop = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.8rem;

  transition:
    color 0.25s ease,
    transform 0.25s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
  }
`;
