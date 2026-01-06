import { BackGround } from "./styles";
import UsersImage from "../../assets/users.png";


function TopBackground() {

    return (
        <BackGround>

            <img src={UsersImage} alt="Imagem de usuários" />

        </BackGround>
    )


}

export default TopBackground;