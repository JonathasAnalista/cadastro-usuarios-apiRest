import axios from "axios"; // importando o axios para fazer requisições HTTP


// criando uma instância do axios com a URL base da API para guardar em uma variável as configurações padrão
const api = axios.create({
    baseURL: "http://localhost:3000" // URL base da API
});

export default api; // exportando a variável api para ser usada em outros arquivos