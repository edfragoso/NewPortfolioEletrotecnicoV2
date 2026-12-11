import { useState } from "react";
import {
  HeaderContainer,
  HeaderContent,
  Logo,
  LogoSymbol,
  MenuButton,
  Navigation,
} from "./styles";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Competências", href: "#competencias" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Formação", href: "#formacao" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo href="#inicio" onClick={closeMenu}>
          <LogoSymbol>EF</LogoSymbol>
          <span>
            Ednilson Fragoso<small>PORTFÓLIO TÉCNICO</small>
          </span>
        </Logo>

        <Navigation $open={menuOpen}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </Navigation>

        <MenuButton
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </MenuButton>
      </HeaderContent>
    </HeaderContainer>
  );
}
