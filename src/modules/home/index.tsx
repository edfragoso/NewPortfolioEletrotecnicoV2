import profileImage from "../../assets/images/WhatsApp Image 2026-12-09 at 17.50.27 (2).jpeg";
import {
  HomeSection,
  HeroContent,
  HeroLabel,
  HeroTitle,
  HeroDescription,
  HeroActions,
  HeroButton,
  HeroVisual,
  VisualFrame,
  VisualMonogram,
  VisualCaption,
} from "./styles";

export function Home() {
  return (
    <HomeSection id="inicio">
      <HeroContent>
        <HeroLabel>
          <span />
          PROFISSIONAL DA ÁREA ELÉTRICA
        </HeroLabel>

        <HeroTitle>
          Experiência prática.
          <br />
          <strong>Evolução técnica.</strong>
        </HeroTitle>

        <HeroDescription>
          Mais de 20 anos de experiência em instalações e manutenção elétrica
          industrial. Em constante evolução, direcionando conhecimentos para
          proteção, supervisão, controle e automação de sistemas elétricos.
        </HeroDescription>

        <HeroActions>
          <HeroButton href="#projetos">Conheça meus projetos</HeroButton>

          <HeroButton href="#sobre">Sobre minha trajetória</HeroButton>
        </HeroActions>
      </HeroContent>

      <HeroVisual>
        <VisualFrame>
          <VisualMonogram>
            <img src={profileImage} alt="Foto profissional" />
          </VisualMonogram>
          <VisualCaption>
            <span>ELÉTRICA</span>
            <span>ELETROTÉCNICA</span>
            <span>TECNOLOGIA</span>
          </VisualCaption>
        </VisualFrame>
      </HeroVisual>
    </HomeSection>
  );
}
