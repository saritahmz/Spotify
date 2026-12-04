
import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const formulario = document.getElementById("formulario");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("lista");

// ---------- LER os dados do banco ----------
async function carregarMensagens() {

    lista.innerHTML = "";

    const consulta = query(
        collection(db, "mensagens"),
        orderBy("criadoEm", "desc")
    );

    const resultado = await getDocs(consulta);

    resultado.forEach((documento) => {

        const dados = documento.data();

        const item = document.createElement("li");

        item.textContent = dados.nome + ": " + dados.mensagem;

        lista.appendChild(item);

    });

}


formulario.addEventListener("submit", async (evento) => {

    evento.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    try {

        await addDoc(collection(db, "mensagens"), {

            nome: nome,
            email: email,
            mensagem: mensagem,
            criadoEm: serverTimestamp()

        });

        aviso.textContent = "Mensagem enviada com sucesso!";

        formulario.reset();

        carregarMensagens();

    } catch (erro) {

        console.error(erro);

        aviso.textContent = "Erro ao enviar. Aperte F12 e veja o Console.";

    }

});


carregarMensagens();
