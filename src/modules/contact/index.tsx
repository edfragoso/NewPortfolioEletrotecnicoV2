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
          Estou aberto a oportunidades profissionais, projetos técnicos
          e conexões nas áreas de manutenção elétrica, eletrotécnica,
          proteção, supervisão, controle e automação.
        </ContactDescription>

        <ContactActions>
          <ContactLink
            href="ednilson.fragoso@hotmail.com"
            $primary
          >
            Enviar e-mail
          </ContactLink>

          <ContactLink
            href="https://www.linkedin.com/in/ednilsonfragoso/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </ContactLink>

          <ContactLink
            href="https://github.com/edfragoso"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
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
