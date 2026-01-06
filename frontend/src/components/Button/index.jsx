import { Button } from "./styles" // importando o componente estilizado MyButton de styles.js
import PropTypes from "prop-types" // importando o PropTypes para validar as props do componente


function DefaultButton({ children, theme, ...props }) { // chamando a propiedade children para receber o texto do botão e tbm as outras props que forem passadas para o botão
                                                // esse spread operator ...props pega todas as outras propriedades que forem passadas para o componente Button e passa para o componente estilizado MyButton    


    return (
        <Button {...props} theme={theme}>{children}</Button>
    )
}

// validando as props do componente DefaultButton, informando que a prop children é obrigatória e pode ser qualquer nó renderizável do React
DefaultButton.propTypes = {
    children: PropTypes.node.isRequired, // validando que a prop children é obrigatória e pode ser qualquer nó renderizável do React
    theme: PropTypes.string, // validando que a prop theme é uma string
}


export default DefaultButton