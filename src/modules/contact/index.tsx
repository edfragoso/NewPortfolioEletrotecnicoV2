import { Mail } from "lucide-react";

import { SiWhatsapp, SiGithub } from "react-icons/si";
import {CiLinkedin,} from "react-icons/ci";

import {
  ContactSection,
  ContactContent,
  ContactHeader,
  ContactDescription,
  ContactActions,
  ContactLink,
  ContactNote,
} from "./styles";

export function Contact() {
  return (
    <ContactSection id="contato">
      <ContactContent>
        <ContactHeader>
          <span>VAMOS CONVERSAR</span>

          <h2>
            Novas oportunidades.
            <br />
            <strong>Conexões técnicas.</strong>
          </h2>
        </ContactHeader>

        <ContactDescription>
          Estou aberto a oportunidades profissionais, projetos técnicos e
          conexões nas áreas de manutenção elétrica, eletrotécnica, proteção,
          supervisão, controle e automação.
        </ContactDescription>

        <ContactActions>
          <ContactLink href="mailto:ednilson.fragoso@hotmail.com" >
            <Mail size={18} />
            <span>Enviar e-mail</span>
          </ContactLink>

          <ContactLink
            href="https://wa.me/5551994260927"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiWhatsapp size={18} />
            <span>WhatsApp</span>
          </ContactLink>

          <ContactLink
            href="https://www.linkedin.com/in/ednilsonfragoso/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <CiLinkedin size={18} />
            <span>LinkedIn</span>
          </ContactLink>

          <ContactLink
            href="https://github.com/edfragoso"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiGithub size={18} />
            <span>GitHub</span>
          </ContactLink>
        </ContactActions>

        <ContactNote>
          Disponível para conversar sobre oportunidades e desenvolvimento
          profissional.
        </ContactNote>
      </ContactContent>
    </ContactSection>
  );
}
