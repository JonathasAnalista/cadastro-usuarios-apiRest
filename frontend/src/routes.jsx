import { createBrowserRouter } from "react-router-dom"; // importando o createBrowserRouter do react-router-dom para criar as rotas da aplicação
import Home from "./pages/Home"; // importando o componente Home para ser usado na rota da página inicial
import ListUsers from "./pages/ListUsers"; // importando o componente ListUsers para ser usado na rota da página de listagem de usuários    

const router = createBrowserRouter([  // criando as rotas da aplicação com o createBrowserRouter

    {
        path: "/", // caminho da rota, quando acessar a raiz do site vai ser renderizado o componente Home e mostrar só o / na url
        element: <Home />, // componente que será renderizado nessa rota
    },
    {
        path: "/lista-de-usuarios", // caminho da rota, quando acessar /list vai ser renderizado o componente ListUsers e mostrar /list na url
        element: <ListUsers />, // componente que será renderizado nessa rota
    }

])

export default router; // exportando o router para ser usado no main.jsx
