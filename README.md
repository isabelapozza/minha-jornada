# Portfólio de Desenvolvimento - Minha Jornada Backend

Este projeto é um portfólio web full-stack, de página única, criado para documentar e apresentar os aprendizados e projetos ("Missões") desenvolvidos ao longo da disciplina de Backend.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🚀 Sobre o Projeto

O objetivo deste portfólio não é apenas ser uma página estática, mas sim uma aplicação **full-stack** real. Ele demonstra na prática o fluxo completo de uma aplicação web moderna:

* O **Backend** (feito em Node.js e Express) atua como um servidor web e uma API.
* O **Frontend** (feito em HTML, CSS e JavaScript) é o que o usuário vê. Ele é responsável por "consumir" os dados da API do backend para exibir dinamicamente o conteúdo.

## ✨ Funcionalidades

* **Design Sofisticado:** Layout de página única (SPA) com rolagem suave, focado em uma estética elegante e profissional.
* **Seções de Portfólio:** O site é dividido em seções claras:
    * **Sobre Mim:** Uma introdução profissional.
    * **Missões:** Uma galeria de projetos dinâmica.
    * **Desenvolvimento Pessoal:** Destaque para competências comportamentais.
    * **Temas Estudados:** Uma nuvem de tags com os pilares teóricos.
    * **Contato:** Links diretos para redes sociais e e-mail.
* **Carregamento Dinâmico:** Os cards da seção "Missões" não estão fixos no HTML; eles são carregados dinamicamente via JavaScript (`fetch`) a partir da API do backend.
* **Pop-ups (Modal):** Ao clicar em uma missão, um pop-up exibe informações detalhadas sobre aquele projeto, como aprendizados e tecnologias.

---

## 🛠️ Tecnologias Utilizadas

### Backend
* **Node.js:** Ambiente de execução para o JavaScript no servidor.
* **Express.js:** Framework para criar o servidor web e a API REST.

### Frontend
* **HTML5:** Estrutura semântica do site.
* **CSS3:** Estilização sofisticada, layout (grid) e responsividade.
* **JavaScript (ES6+):** Manipulação do DOM, interatividade (modais) e consumo da API com `fetch`.

### Ambiente
* **Replit:** Plataforma de desenvolvimento e hospedagem do projeto.

---

## 🏛️ Arquitetura do Projeto (Full-Stack)

O projeto é dividido em duas partes principais que rodam no mesmo servidor:

1.  **O Servidor (`index.js`)**
    * **Servidor Web:** Responsável por "atender" as requisições do navegador e enviar os arquivos do frontend (`index.html`, `style.css`, `script.js`).
    * **API (Fonte de Dados):** Expõe o endpoint `GET /api/missoes`. Quando o frontend chama esse endereço, o backend responde com a lista de projetos (o array `missoes`) em formato JSON.

2.  **O Cliente (`index.html`, `style.css`, `script.js`)**
    * **Renderização:** O `index.html` é a "casca" do site.
    * **Dinamismo:** O `script.js`, assim que a página carrega, faz uma chamada `fetch` para a API (`/api/missoes`), recebe os dados JSON e os utiliza para construir os cards de missão na tela.

---

## 🏃‍♀️ Como Executar

### No Replit (Recomendado)
1.  Basta clicar no botão **"► Run"** no topo da tela.
2.  O Replit irá instalar as dependências (Express) e iniciar o servidor.
3.  Acesse a URL gerada na janela "Webview" para ver o site ao vivo.

### Localmente (Na sua máquina)
1.  **Clone o repositório:**
    ```bash
    git clone [URL_DO_SEU_REPOSITORIO]
    ```
2.  **Entre na pasta do projeto:**
    ```bash
    cd [NOME_DA_PASTA]
    ```
3.  **Instale as dependências:**
    ```bash
    npm install express
    ```
4.  **Inicie o servidor:**
    ```bash
    node index.js
    ```
5.  Abra seu navegador e acesse `http://localhost:3000`.

---

## ✏️ Como Personalizar

* **Para adicionar/editar Missões:** Modifique o array `missoes` dentro do arquivo `index.js`.
* **Para alterar textos (Sobre Mim, Aprendizados):** Edite diretamente o conteúdo no arquivo `index.html`.
* **Para atualizar os links de Contato:** Altere os links `<a>` dentro da `<section id="contato">` no `index.html`.
