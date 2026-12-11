

import {
  Link,
  MessageCircle,
  Mail,
  ArrowUp,
} from "lucide-react";

import {
  FooterContainer,
  FooterContent,
  FooterBrand,
  FooterDescription,
  //FooterNavigation, 
  FooterSocial,
  SocialLink,
  FooterBottom,
  BackToTop,
} from "./styles";

// Substitua pelos seus endereços reais
const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ednilsonfragoso/",
    icon: Link,
  },
  {
    name: "GitHub",
    href: "https://github.com/edfragoso",
    icon: ArrowUp,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/5551994260927",
    icon: MessageCircle,
  },
  {
    name: "E-mail",
    href: "ednilson.fragoso@hotmail.com",
    icon: Mail,
  },
];

export function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterBrand>
          <a href="#inicio" className="brand">
            EF<span>.</span>
          </a>

          <FooterDescription>
            Profissional da área elétrica, com mais de 20 anos de
            experiência e em constante evolução técnica.
          </FooterDescription>
        </FooterBrand>

        {/*<FooterNavigation>
          <h3>NAVEGAÇÃO</h3>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre mim</a>
          <a href="#competencias">Competências</a>
          <a href="#experiencia">Experiência</a>
          <a href="#projetos">Projetos</a>
          <a href="#formacao">Formação</a>
          <a href="#contato">Contato</a>
        </FooterNavigation>*/}

        <FooterSocial>
          <h3>CONEXÕES</h3>

          <div className="social-links">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <SocialLink
                key={name}
                href={href}
                aria-label={name}
                title={name}
                target="_blank"
                rel="noreferrer"
              >
                <Icon size={21} strokeWidth={1.8} />
              </SocialLink>
            ))}
          </div>

          <p>Vamos construir novas conexões profissionais.</p>
        </FooterSocial>
      </FooterContent>

      <FooterBottom>
        <span>
          © {new Date().getFullYear()} EF Portfolio. Todos os direitos
          reservados.
        </span>

        <BackToTop href="#inicio" aria-label="Voltar ao início">
          Voltar ao início <ArrowUp size={15} />
        </BackToTop>
      </FooterBottom>
    </FooterContainer>
  );
}
