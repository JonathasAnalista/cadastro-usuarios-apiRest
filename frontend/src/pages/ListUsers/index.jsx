import Button from '../../components/Button'; // importando o componente de botão criado em components/Button/ index.jsx
import {useNavigate} from 'react-router-dom'; // importando o hook useNavigate do react-router-dom para navegar entre as telas
import TopBackground from '../../components/TopBackGround'; // importando o componente de background criado em TopBackGround/ index.jsx
import api from '../../services/api'; // importando a api para fazer requisições ao backend
import { use, useEffect, useState } from 'react'; // importando o useEffect  do react para gerenciar o estado e os efeitos colaterais
import { Container, Title, ContainerUsers, CardUsers, TrashIcon, AvatarUser } from './styles'; // importando os estilos do arquivo styles.js
import Trash from '../../assets/trash.svg'; // importando o ícone de lixeira



function ListUsers() {

    const [users, setUsers] = useState([]); // criando uma variável de estado  para guardar os usuários buscados no backend
    const navigate = useNavigate(); // criando a variável navigate para navegar entre as telas



    // Toda vez que a tela for carregada, o useEffect vai chamar a api para buscar os usuários cadastrados no backend
    // Toda vez que uma determinada variável muda de valor, o useEffect é chamado novamente
    useEffect(() => {

        async function getUsers() {
            const { data } = await api.get('/usuarios'); // fazendo uma requisição GET para a rota /usuarios da API para buscar os usuários cadastrados
            console.log(data); // exibindo no console os dados retornados pela API
            setUsers(data); // guardando os usuários buscados no backend na variável users
        }

        getUsers(); // chamando a função getUsers para buscar os usuários cadastrados no backend

    }, []); // o array vazio indica que o useEffect será chamado apenas uma vez, quando o componente for montado




    async function deleteUsers (id) {
        await api.delete(`/usuarios/${id}`); // fazendo uma requisição DELETE para a rota /usuarios/:id da API para deletar o usuário com id passado como parâmetro
   
        const updatedUsers = users.filter((user) => user.id !== id); // filtrando a lista de usuários para remover o usuário deletado
        setUsers (updatedUsers); // atualizando a variável de estado users com a lista de usuários atualizada
    }




    return ( // return é onde fica o HTML do componente
        <Container>

            <TopBackground /> {/* Importando o componente de background criado em TopBackGround/ index.jsx */}

            <Title>Lista de Usuários</Title>

            {/* Percorrendo a lista de usuários com um map e exibindo o nome, email e idade de cada usuário */}
            <ContainerUsers>
                {users.map((user) => (
                    <CardUsers key={user.id}>
                        <AvatarUser src={`https://avatar.iran.liara.run/public?username= ${user.id}`} alt="Avatar do usuário" />
                        <div >
                            <h3>{user.name}</h3>
                            <p>{user.age} anos</p>
                            <p>{user.email}</p>
                        </div>
                        <TrashIcon src={Trash} alt="Lixeira" onClick={() => deleteUsers(user.id)} /> {/* ao clicar no ícone de lixeira, chama a função deleteUsers passando o id do usuário como parâmetro */}
                    </CardUsers>
                ))}
            </ContainerUsers>

            <Button type="button" onClick={() => navigate('/')}>Voltar</Button> {/* importando o componente de botão criado em components/Button/ index.jsx e navegando para a tela principal ao clicar no botão*/}

        </Container>
    )


}

export default ListUsers;

// para essa tela ser chamada na tela principal, é necessário instalar o react-router-dom e configurar as rotas no App.jsx
// depois importar esse componente ListUsers no App.jsx e criar uma rota para ele.