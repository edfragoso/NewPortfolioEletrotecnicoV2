
import styled from "styled-components";

const Main = styled.main`
  min-height: 100vh;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
`;

function App() {
  return (
    <Main>
      {/* EF Portfolio - Aplicação principal */}
    </Main>
  );
}

export default App;
