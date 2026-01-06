// importando o useRef do react para manipular elementos do DOM , dom quer dizer a estrutura html
import { useRef } from "react";

// importando o axios para fazer requisições HTTP
import  api  from "../../services/api.js";

// importando o componente de background criado em TopBackGround/ index.jsx
import TopBackground from "../../components/TopBackGround";

// importando o useNavigate do react-router-dom para navegar entre as páginas
import { useNavigate } from "react-router-dom";


// importando os estilos e as imagens criados em styles.js dessa pasta home
import {
  Title,
  Container,
  Form,
  ContainerInputs,
  Input,
  InputLabel,

} from "./styles.js";

import Button from "../../components/Button";

function Home() {

  // Criando variáveis de referência para os inputs do formulário ou seja pra guardar o valor digitado neles
  const inputNameRef = useRef();
  const inputAgeRef = useRef();
  const inputEmailRef = useRef();

  const navigate = useNavigate(); // criando a variável navigate para navegar entre as páginas

  async function registerNewUser() {

    await api.post('/usuarios', {
      email: inputEmailRef.current.value,
      name: inputNameRef.current.value,
      age: parseInt(inputAgeRef.current.value), // O parseInt converte a string digitada no input para número inteiro
    })
    
    navigate('/lista-de-usuarios'); // navegando para a página de listagem de usuários após cadastrar um novo usuário

  }

  return (


    <Container>

      <TopBackground /> {/* Importando o componente de background criado em TopBackGround/ index.jsx */}

      <Form>

        <Title>Cadastrar Usuários</Title>

        <ContainerInputs>



          <div>
            <InputLabel>Nome <span>  *</span></InputLabel>
            <Input type="text" placeholder="Nome do usuário" ref={inputNameRef} />
          </div>

          <div>
            <InputLabel>Idade<span>  *</span></InputLabel>
            <Input type="number" placeholder="Idade do usuário" ref={inputAgeRef} />
          </div>



        </ContainerInputs>

        <div style={{ width: "100%" }}> {/* estilizando o input de email para ocupar 100% da largura do form */}
          <InputLabel>E-mail<span>  *</span></InputLabel>

          <Input type="email" placeholder="E-mail do usuário" ref={inputEmailRef} />
        </div>



        <Button type="button" onClick={registerNewUser} theme="primary">Cadastrar Usuário</Button> {/* Chamando a função registerNewUser ao clicar no botão */}

      </Form>

      <Button type="button" onClick={() => navigate('/lista-de-usuarios')}>Ver Lista de Usuários</Button> {/* Navegando para a página de listagem de usuários ao clicar no botão */}


    </Container>


  )
}

export default Home;
