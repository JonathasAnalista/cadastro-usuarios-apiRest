import styled from 'styled-components';
import { BackGround } from '../TopBackGround/styles';


export const Button = styled.button` // estilizando o botão e avisando ao styled-components que é um botão button...
        
        border: ${(props) =>
        props.theme === 'primary'
            ? 'none'
            : '2px solid #fff'};

        background: ${(props) =>
        props.theme === 'primary'
            ? 'linear-gradient(180deg, #FE7E5D 0%, #FF6378 100%)'
            : 'transparent'};
            
        color: #fff;
        padding: 16px 32px;
        border-radius: 30px;

        &:hover {
        ${(props) =>
        props.theme === 'primary'
            ? 'opacity: 0.8'
            : 'background: #fff; color: #7f3841;'};
        }

        &:active {
        ${(props) =>
        props.theme === 'primary'
            ? 'opacity: 0.5'
            : 'background: #fff; color: #7f3841; opacity: 0.5;'};
        }


`