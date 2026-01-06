// importando a função createGlobalStyle do styled-components para criar estilos globais
import { createGlobalStyle } from "styled-components";

// criando um componente de estilos globais
export const GlobalStyles = createGlobalStyle`

  /* Resetando margens e paddings padrão */
  * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Roboto", sans-serif;

  }

`
 