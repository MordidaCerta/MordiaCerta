import api from "./Services";


const API_KEY = "";

export const gerarResumo = async (titulo, descricao = "") => {
  try {
    const resposta = await api.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        temperature: 0.4,
        max_tokens: 180,
        messages: [
          {
            role: "user",
            content: `
              Somos um restaurante com temática de vampiros e queremos criar um resumo para o nosso cardápio. O resumo deve ser curto, atraente e destacar os pratos mais populares. Use uma linguagem que combine com a temática de vampiros, mas mantenha o tom leve e divertido.:

              Título: ${titulo}

              - Não responda em markdown, apenas texto simples.
            `,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    return resposta.data.choices[0].message.content;
  } catch (erro) {
    console.error(erro);
    return "Erro ao gerar resumo.";
  }
};


//  Descrição:
// ${descricao}