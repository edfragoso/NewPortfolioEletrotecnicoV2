import styled from "styled-components";

interface ButtonStyleProps {
  $variant: "primary" | "secondary";
}

export const ButtonContainer = styled.a<ButtonStyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 13px 22px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 13px;
  font-weight: 700;
  transition: 0.25s ease;

  background: ${({ $variant, theme }) =>
    $variant === "primary" ? theme.colors.primary : "transparent"};

  color: ${({ $variant, theme }) =>
    $variant === "primary" ? theme.colors.background : theme.colors.text};

  border: 1px solid
    ${({ $variant, theme }) =>
      $variant === "primary" ? theme.colors.primary : theme.colors.border};

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ $variant, theme }) =>
      $variant === "primary" ? theme.colors.primaryHover : "transparent"};
    color: ${({ $variant, theme }) =>
      $variant === "primary" ? theme.colors.background : theme.colors.primary};
  }
`;
