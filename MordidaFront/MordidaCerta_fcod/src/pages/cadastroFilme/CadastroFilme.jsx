import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import "./CadastroFilme.css";
import Cadastro from "../../components/cadastro/Cadastro";
import { Alerta } from "../../components/alerta/Alerta";
import { useEffect, useState } from "react";
import Lista from "../../components/lista/Lista";
import api from "../../services/Services";
import { gerarResumo } from "../../services/IAServices";

const CadastroFilme = () => {
  // States e Variáveis
  const [valor, setValor] = useState("");
  const [editar, setEditar] = useState(false);
  const [listaComidas, setListaComidas] = useState([]);
  const [valorCategoria, setValorCategoria] = useState("");
  const [imagem, setImagem] = useState(null);
  const [showLoading, setShowLoading] = useState(false)
  const [id, setId] = useState(0);

  const [listaCategorias, setListaCategorias] = useState([]);

  // Get
  // Busca os gêneros para colocar no select do formulário
  // Get
  const getCategorias = async () => {
    try {
      const retornoAPI = await api.get("/Categoria"); // chama a api
      setListaCategorias(retornoAPI.data); // preencher o array listaCategorias
    } catch (error) {
      alert("Problemas ao carregar os dados da API");
      Alerta({
        title: "Cadastro de Gênero",
        text: "Problemas ao carregar os dados da API",
        icon: "error",
        confirmButtonText: "OK",
      });
      console.log(error);
    }
  };

  const getComidas = async () => {
    try {
      const retornoAPI = await api.get("/Comida"); // chama a API
      console.log(retornoAPI.data);
      setListaComidas(retornoAPI.data);
    } catch (error) {
      console.log(error);

      Alerta({
        title: "Cadastro de Filme",
        text: "Erro ao listar os filmes",
        icon: "error",
        confirmButtonText: "Ok",
      });
    }
  };

  // Post
  const cadastrarComida = async (e) => {
    e.preventDefault();
    console.log(valorCategoria.trim().length);
    if (valor.trim().length == 0 || valorCategoria.trim().length == 0) {
      Alerta({
        title: "Cadastro de Comida",
        text: "Preencher os campos corretamente",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return false;
    }

    const formData = new FormData();
    formData.append("nome", valor);
    formData.append("idCategoria", valorCategoria);
    formData.append("imagem", imagem);

    try {
      const retornoAPI = await api.post("/Comida", formData);
      console.log(retornoAPI.data);

      Alerta({
        title: "Cadastro de Comida",
        text: `${valor} foi Cadastrado`,
        icon: "success",
        confirmButtonText: "Ok",
      });
      getComidas();
      limparFormulario();
    } catch (error) {
      console.log(error);

      Alerta({
        title: "Cadastro de Filme",
        text: "Erro ao Cadastrar",
        icon: "success",
        confirmButtonText: "Ok",
      });
    }
  };

  // Put
  const preEditar = (item) => {
    // console.log(item);

    setEditar(true);
    setValor(item.nome);
    setId(item.idComida);
    setImagem(item.imagem);
    setValorCategoria(item.idCategoria || "");
  };

  const editarComida = async (e) => {
    e.preventDefault();

    if (valor.trim().length == 0) {
      alert("Preencher a comida");
      return false;
    }

    const objEditar = new FormData();
    objEditar.append("nome", valor);
    objEditar.append("idCategoria", valorCategoria);
    objEditar.append("imagem", imagem);

    // cadastrar na api com o put
    try {
      const retornoAPI = await api.put(`/Comida/${id}`, objEditar);
      limparFormulario();
      getComidas();
      // alert("Comida atualizada");
      Alerta({
        title: "Cadastro de Comida",
        text: "Comida atualizada",
        icon: "success",
        confirmButtonText: "Ok",
      });
    } catch (error) {
      // alert("Erro ao atualiar os dados na API");
      Alerta({
        title: "Cadastro de Gênero",
        text: "Erro ao atualiar os dados na API",
        icon: "error",
        confirmButtonText: "Ok",
      });

      console.log(error);
    }
  };

  // Delete
  const excluirComida = async (item) => {
    const result = await Alerta({
      title: "Cadastro de Comida",
      text: `Quer apagar a comida ${item.titulo}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Apagar",
      cancelButtonText: "Jamais",
    });

    if (!result.isConfirmed) {
      //se não quer apagar para por aqui
      return false;
    }

    console.log(item);
    try {
      const retornoAPI = await api.delete(`/Comida/${item.idComida}`);
      console.log(retornoAPI);
      getComidas();
      Alerta({
        title: "Cadastro de Comida",
        text: `A comida ${item.nome} foi excluída`,
        icon: "success",
        confirmButtonText: "Ok",
      });
    } catch (error) {
      console.log(error);

      Alerta({
        title: "Cadastro de Filme",
        text: `Erro ao apagar o filme na API`,
        icon: "success",
        confirmButtonText: "Ok",
      });
    }
  };

  // Funções auxiliares

  const limparFormulario = () => {
    setEditar(false);
    setImagem(null);
    setValor("");
    setValorCategoria("");
  };


const redsumoDoPrato = async (comida) => {
  setShowLoading(true);
  try {
    const resumoIA = await gerarResumo(comida.nome || comida.titulo || "");
    setShowLoading(false);
    Alerta({
      title: `${comida.nome || comida.titulo}`,
      text: resumoIA,
      icon: "success",
      confirmButtonText: "Fechar",
    });
  } catch (error) {
    console.log(error);
    setShowLoading(false);
    Alerta({
      title: "Resumo",
      text: "Erro ao gerar resumo",
      icon: "error",
      confirmButtonText: "Fechar",
    });
  }

};



  // Ciclo de Vida do componente
  useEffect(() => {
    getCategorias();
    getComidas();
  }, []);
  return (
    <>
      <Header />

      <main>
        <Cadastro
          //Define o título que será exibido no formulário
          tituloCadastro="Cadastrar uma Comida"
          // esconde o select de genero
          // visibilidade="none"
          // Define o texto que aparece dentro do campo de input
          placeholder="comida"
          // ----------------------------------------------------
          // Propriedades voltada ao cadastro:

          //Função que será chamada ao enviar o formulário (onSubmit)
          funcCadastro={editar ? editarComida : cadastrarComida}
          //Valor atual do campo de texto
          valor={valor}
          //Função que atualiza o estado do valor no componente pai sempre que o usuário digita no campo
          setValor={setValor}
          btnEditar={editar}
          cancelarEdicao={limparFormulario}
          listaCategorias={listaCategorias}
          setValorCategoria={setValorCategoria}
          setImagem={setImagem}
        />

        {/* Lista de Categorias */}
        <Lista
          tituloLista="Lista de Comidas"
          // visibilidade="none"
          //Chama o método para validar:
          lista={listaComidas}
          //Identifica o tipo de lista:
          tipoLista="comida"
          listaCategorias={listaCategorias}
          funcExcluir={excluirComida}
          funcEditar={preEditar}
          fnResumo={redsumoDoPrato}
        />
      </main>
      <p>Comida - {valor}</p>
      <p>Categoria - {valorCategoria}</p>
      <p>imagem - {imagem?.name}</p>

      <Footer />
    </>
  );
};

export default CadastroFilme;
