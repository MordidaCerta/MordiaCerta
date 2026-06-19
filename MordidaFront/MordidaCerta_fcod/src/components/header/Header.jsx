import "./Header.css";
import Logo from "../../assets/img/logo.svg"
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UsuarioContext } from "../../context/UsuarioContext";

const Header = () => {
    const navigate = useNavigate();
    const { setUsuario } = useContext(UsuarioContext);

    const logout = () => {
        localStorage.removeItem("usuario");
        localStorage.removeItem("token");
        setUsuario(null);
        navigate("/");
    };

    return (
        <header>
            <div className="layout_grid cabecalho">
                {/* Ao clicar no link, redireciona para a tela login */}
                <Link to="/">
                    <img src={Logo} alt="Logo do Restaurante" />
                </Link>

                <nav className="nav_header">
                    <Link className="link_header" to="/Comidas">Comida</Link>
                    <Link className="link_header" to="/Categorias">Categoria</Link>
                    <button className="link_header" onClick={logout}>Logout</button>
                </nav>
            </div>
        </header>
    )
}

export default Header;