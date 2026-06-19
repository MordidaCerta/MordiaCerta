import "./Lista.css";

// Importação de imagens:
import Editar from "../../assets/img/pen-to-square-solid.svg";
import Excluir from "../../assets/img/trash-can-regular.svg";
import Visualizar from "../../assets/img/eye.svg";
import api, { localAPIImagePath } from "../../services/Services";
import DefaultImg from "../../assets/img/default.webp";


const Lista = (props) => {
    const getCategoriaNome = (item) => {
        // suporta vários formatos de retorno da API
        const nav = item.idCategoriaNavigation || item.categoria || item.categoriaNavigation;
        if (nav && (nav.titulo || nav.nome)) return nav.titulo || nav.nome;

        // tenta resolver pelo array de categorias recebido como prop
        if (props.listaCategorias && props.listaCategorias.length && item.idCategoria) {
            const targetId = String(item.idCategoria).toLowerCase();
            const cat = props.listaCategorias.find(c => {
                const cid = String(c.idCategoria || c.id || c.idCategoriaNavigation || '').toLowerCase();
                return cid === targetId;
            });
            if (cat) return cat.titulo || cat.nome || '-';
        }

        // fallback final — não mostra o id cru, mostra '-' para indicar ausência de título
        return "-";
    };

    const getImagemSrc = (item) => {
        if (!item || !item.imagem) return DefaultImg;
        const img = item.imagem;
        if (typeof img !== 'string') return DefaultImg;
        const trimmed = img.trim();
        if (!trimmed) return DefaultImg;
        if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) return trimmed;
        if (trimmed.startsWith('/')) return `${localAPIImagePath}${trimmed}`;
        return `${localAPIImagePath}/${trimmed}`;
    };

    return (
        <section className="layout_grid">
            <div className="listagem">

                <h1>{props.tituloLista}</h1>
                <hr />
                <div className="tabela">
                    <table>
                        {/* cabeçalho da tabela: */}
                        <thead>
                            {/* tr => table row */}
                            <tr className="table_cabecalho">
                                {/* th => table head */}
                                <th>Nome</th>
                                <th style={{ display: props.visibilidade }}>Categoria</th>
                                <th style={{ display: props.visibilidade }}>Imagem</th>
                                <th>Editar</th>
                                {props.fnResumo && <th> Resumo</th>}


                                <th>Excluir</th>
                            </tr>
                        </thead>
                        {/* tbody => corpo da tabela */}
                        <tbody>
                            {/* Verifica se a lista existe e tem itens */}
                            {props.lista && props.lista.length > 0 ? (
                                // Se houver itens, faz um map (laço) para renderizar cada item da lista
                                props.lista.map((item) => (
                                    <tr className="item_lista" key={item.idComida || item.id || Math.random()}>
                                        {/* {console.log(index)} */}
                                        {/* {console.log(item.idGenero)} */}
                                        <td data-cell="Nome">
                                            {/* Primeira célula da linha: mostra o nome (se for gênero) ou título (se for filme) */}
                                            {/* titulo == filme */}
                                            {props.tipoLista === "categoria" ? item.titulo : item.nome}
                                        </td>
                                        <td data-cell="Categoria" style={{ display: props.visibilidade }}>
                                            {props.tipoLista === "comida" ? getCategoriaNome(item) : "-"}
                                        </td>
                                        <td data-cell="Imagem" style={{ display: props.visibilidade }}>
                                            {/* Segunda célula: mostra o nome do gênero caso o tipo da lista seja "filme".*/}
                                            {/* adicionar essa linha depois de fazer o metd de lista filme: */}
                                            {props.tipoLista === "comida" ? (
                                                <img src={getImagemSrc(item)} alt={item.nome} onError={(e)=>{e.currentTarget.src = DefaultImg}} />
                                            ) : '-'}
                                        </td>
                                        <td data-cell="Editar">
                                            <button className="icon" onClick={() => (props.funcEditar(item))}>
                                                <img src={Editar} alt="Caneta" />
                                            </button>
                                        </td>


                                        { 

                                        props.fnResumo && (

                                        <td data-cell="Editar">
                                            <button className="icon" onClick={() => (props.fnResumo(item))}>
                                                <img src={Visualizar} alt="Olhos" />
                                            </button>
                                        </td>

                                        )

                                        }





                                        <td data-cell="Excluir">
                                            <button className="icon" onClick={() => props.funcExcluir(item)}>
                                                <img src={Excluir} alt="Lixeira" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                // Caso a lista esteja vazia ou não exista, mostra uma linha dizendo que não há registros
                                <tr>
                                    <td>Nenhum registro encontrado.</td>
                                </tr>
                            )
                            }


                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default Lista;