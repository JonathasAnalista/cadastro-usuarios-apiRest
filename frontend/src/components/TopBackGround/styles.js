import styled from "styled-components"; // importando o styled-components para criar componentes estilizados

// criando um componente estilizado chamado TopBackGround
export const BackGround = styled.div`

    // Estilizando a div primeiro onde vai a imagem
    background: linear-gradient(to right, #fe7e5d, #7f3841);
    height: 30vh;
    width: 90vw;
    max-width: 800px;
    border-radius: 30px;


    display: flex;
    align-items: center;
    justify-content: center;

    // Estilizando a imagem dentro da div
    img {
        max-width: 100%; // largura máxima de 100% do contêiner pai não ultrapassa a div pai "container"
        max-height: 100%; // altura máxima de 100% do contêiner pai nao ultrapassa a div pai "container"
    }

`