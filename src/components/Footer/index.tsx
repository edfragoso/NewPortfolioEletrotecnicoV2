
import { Mail, ArrowUp } from "lucide-react";

import {CiLinkedin,} from "react-icons/ci";
import { SiGithub, SiWhatsapp } from "react-icons/si";

import {
  FooterContainer,
  FooterContent,
  FooterBrand,
  FooterDescription,
  FooterSocial,
  SocialLink,
  FooterBottom,
  BackToTop,
} from "./styles";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ednilsonfragoso/",
    icon: CiLinkedin,
    external: true,
  },
  {
    name: "GitHub",
    href: "https://github.com/edfragoso",
    icon: SiGithub,
    external: true,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/5551994260927",
    icon: SiWhatsapp,
    external: true,
  },
  {
    name: "E-mail",
    href: "mailto:ednilson.fragoso@hotmail.com",
    icon: Mail,
    external: false,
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
            Profissional da área elétrica, com mais de 20 anos de experiência e
            em constante evolução técnica.
          </FooterDescription>
        </FooterBrand>

        <FooterSocial>
          <h3>CONEXÕES</h3>

          <div className="social-links">
            {socialLinks.map(({ name, href, icon: Icon, external }) => (
              <SocialLink
                key={name}
                href={href}
                aria-label={name}
                title={name}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <Icon size={20} />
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
