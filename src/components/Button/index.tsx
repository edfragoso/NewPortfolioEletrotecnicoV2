import type { AnchorHTMLAttributes } from "react";
import { ButtonContainer } from "./styles";


interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary";
}

export function Button({
  children,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <ButtonContainer $variant={variant} {...props}>
      {children}
    </ButtonContainer>
  );
}
