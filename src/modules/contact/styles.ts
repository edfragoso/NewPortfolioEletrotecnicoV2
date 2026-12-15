import styled from "styled-components";

export const ContactSection = styled.section`
  padding: 110px 24px;
  background: ${({ theme }) => theme.colors.background};
  scroll-margin-top: 90px;

  @media (max-width: 550px) {
    padding: 80px 20px;
  }
`;

export const ContactContent = styled.div`
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
`;

export const ContactHeader = styled.div`
  span {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 3px;
  }

  h2 {
    margin-top: 20px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: clamp(2.3rem, 5vw, 4rem);
    line-height: 1.2;
  }

  strong {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const ContactDescription = styled.p`
  max-width: 650px;
  margin: 25px auto 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1rem;
  line-height: 1.8;
`;

export const ContactActions = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 38px;

  @media (max-width: 550px) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`;

export const ContactLink = styled.a<{ $primary?: boolean }>`
  min-width: 145px;
  min-height: 48px;
  padding: 0 22px;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.sm};

  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.primary : "transparent"};

  color: ${({ $primary, theme }) =>
    $primary ? theme.colors.background : theme.colors.text};

  font-weight: 600;
  white-space: nowrap;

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
    background: ${({ theme }) => theme.colors.primaryHover};
    border-color: ${({ theme }) => theme.colors.primaryHover};
    color: ${({ theme }) => theme.colors.background};
    transform: translateY(-3px);

    svg {
      transform: scale(1.08);
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 4px;
  }

  @media (max-width: 550px) {
    min-width: 0;
    width: 100%;
    padding: 0 12px;
    font-size: 0.85rem;
  }
`;

export const ContactNote = styled.p`
  margin-top: 35px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.8rem;
  line-height: 1.7;
`;
