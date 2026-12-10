
import styled from "styled-components";

export const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(11, 20, 32, 0.94);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const HeaderContent = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  min-height: 76px;
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
`;

export const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 11px;
  font-family: ${({ theme }) => theme.typography.heading};
  font-weight: 800;
  font-size: 20px;

  span {
    display: flex;
    flex-direction: column;
  }

  small {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.typography.body};
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 2px;
  }
`;

export const LogoSymbol = styled.div`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 9px;
  color: ${({ theme }) => theme.colors.primary};
`;

export const Navigation = styled.nav<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: 23px;

  a {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 12px;
    transition: color 0.2s;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  @media (max-width: 850px) {
    display: ${({ $open }) => ($open ? "flex" : "none")};
    position: absolute;
    top: 76px;
    left: 0;
    right: 0;
    padding: 25px 28px;
    background: ${({ theme }) => theme.colors.surface};
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
`;

export const MenuButton = styled.button`
  display: none;
  background: transparent;
  border: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: 27px;

  @media (max-width: 850px) {
    display: block;
  }
`;
