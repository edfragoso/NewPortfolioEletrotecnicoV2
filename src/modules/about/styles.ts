import styled from "styled-components";

export const AboutSection = styled.section`
  padding: 110px 24px;
  background: ${({ theme }) => theme.colors.surface};
  scroll-margin-top: 90px;
`;

export const AboutContent = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 70px;

  .eyebrow {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 3px;
  }

  h2 {
    margin-top: 18px;
    max-width: 420px;
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.2;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

export const AboutText = styled.div`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.05rem;

  p {
    margin-bottom: 20px;
  }
  @media (max-width: 768px) {
    p:not(:first-child) {
      display: none;
    }

    &[data-expanded="true"] {
      p:not(:first-child) {
        display: block;
      }
    }
  }
`;


export const AboutReadMore = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: inline-block;
    margin-top: 8px;
    padding: 0;
    background: none;
    border: none;

    color: ${({ theme }) => theme.colors.primaryHover};
    font: inherit;
    font-weight: 100;
    cursor: pointer;
    text-align: left;

    &:hover {
      text-decoration: underline;
    }
  }
`;


export const AccentText = styled.strong`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
`;

export const AboutDetails = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 65px auto 0;
  padding-top: 35px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 25px;
  }
`;

export const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  strong {
    color: ${({ theme }) => theme.colors.primary};
    font-family: ${({ theme }) => theme.typography.heading};
    font-size: 1.5rem;
  }

  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.9rem;
  }
`;