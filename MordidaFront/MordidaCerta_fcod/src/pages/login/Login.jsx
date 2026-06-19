import "./Login.css";
import Botao from "../../components/botao/Botao";
import Logo from "../../assets/img/logo.svg";
import { useContext, useEffect, useState } from "react";
import { UsuarioContext } from "../../context/UsuarioContext";
import { useNavigate } from "react-router-dom";
import { Alerta } from "../../components/alerta/Alerta";
import api from "../../services/Services";

// Decodificador simples de JWT (base64url) sem depender de pacotes
const decodeJwt = (token) => {
  if (!token || typeof token !== "string") return null;
  try {
    const parts = token.split(".");
    if (parts.length < 2) return null;
    const payload = parts[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, "=");
    const binary = atob(padded);
    const json = decodeURIComponent(
      Array.prototype.map
        .call(binary, (c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(json);
  } catch (err) {
    console.error("decodeJwt error:", err);
    return null;
  }
};

const Login = () => {
  //   state global (UsuarioContext)
  const { usuario, setUsuario } = useContext(UsuarioContext);
  // state local
  //******************** novoUsuario = email **************
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    // validação no formulário

    if (email.trim().length == 0 || senha.trim().length == 0) {
      //deixou de preencher
      Alerta({
        title: "Login",
        text: "Preencher todos os campos",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return false;
    }

    const dadosLogin = {
      email: email,
      senha: senha,
    };

    try {
      const retornoAPI = await api.post("/Login", dadosLogin);
      console.log("Retorno da API");
      console.log(retornoAPI.data);
      // analisa a resposta da API — pode retornar { token: '...', usuario: {...} } ou somente usuario
      const data = retornoAPI.data;
      let usuarioDecoded = null;
      let token = null;

      if (data && typeof data === "object") {
        token = data.token || data.accessToken || data.access_token || null;
        if (token && typeof token === "string") {
          usuarioDecoded = decodeJwt(token);
          localStorage.setItem("token", token);
        } else if (data.usuario || data.user) {
          usuarioDecoded = data.usuario || data.user;
        } else {
          usuarioDecoded = data;
        }
      } else if (typeof data === "string") {
        token = data;
        try {
          usuarioDecoded = decodeJwt(token);
          localStorage.setItem("token", token);
        } catch (err) {
          usuarioDecoded = { raw: data };
        }
      }

      // guarda os dados na Context do Usuário (global)
      setUsuario(usuarioDecoded);
      // guarda os dados no navegador localStorage
      localStorage.setItem("usuario", JSON.stringify(usuarioDecoded)); // pegar o dado e colocar no storage
      // limpa os campos do formulário
      setEmail("");
      setSenha("");
      // envia o usuário logado para a rota de gêneros
      navigate("/Categorias");

    } catch (error) {
      console.log(error);
      
      Alerta({
        title: "Login",
        text: "Usuário ou senha inválidos",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  }//fim do login

  const verificaLogin = () => {
    const usuarioStorage = localStorage.getItem("usuario");

    if (usuarioStorage) {
      try {
        const usuarioParseado = JSON.parse(usuarioStorage);
        setUsuario(usuarioParseado);
        navigate("/Categorias");
      } catch (err) {
        console.error("Erro ao ler usuário do localStorage:", err);
      }
    }
  };

  // carrega os dados do login
  useEffect(() => {
    verificaLogin();
  }, []);

  return (
    <main className="main_login">
      <div className="banner"></div>
      <section className="section_login">
        <img src={Logo} alt="Logo do Filmoteca" />
        <form action="" className="form_login">
          <h1>Login</h1>
          <div className="campos_login">
            <div className="campo_input">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                name="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            <div className="campo_input">
              <label htmlFor="senha">Senha:</label>
              <input
                type="password"
                name="senha"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => {
                  setSenha(e.target.value);
                }}
              />
            </div>
          </div>
          <Botao nomeDoBotao="Entrar" btnLogin={true} fnLogin={login} />
        </form>
      </section>
    </main>
  );
};

export default Login;
