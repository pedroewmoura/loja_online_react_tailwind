
---

# 🛒 Loja Online - React + Tailwind CSS v4

Este é um projeto de estudo desenvolvido para uma workshop introdutório de **React**, focado na criação de componentes de interface modernos e responsivos utilizando o **Tailwind CSS v4**.



## 🚀 Tecnologias Utilizadas

* **React 18** (Vite)
* **Tailwind CSS v4** (Estilização Utilitária)
* **PostCSS** (Processamento de CSS)
* **Lucide React** (Ícones - *Opcional*)

## 📦 Funcionalidades

* **Renderização Dinâmica:** Lista de produtos gerada a partir de um Array de objetos usando `.map()`.
* **Design Responsivo:** Layout que se adapta a diferentes tamanhos de tela.
* **Efeitos de Hover:** Animações suaves de escala e sombra nos cards de produto.
* **Tailwind v4 Engine:** Configuração utilizando o novo motor de estilização zero-config.

## 🛠️ Como rodar o projeto localmente

Siga os passos abaixo para configurar o ambiente:

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/loja_online_react_tailwind.git
    ```

2.  **Entre na pasta do projeto:**
    ```bash
    cd loja_online_react_tailwind
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

5.  Acesse `http://localhost:5173` no seu navegador.

## ⚠️ Notas de Configuração (Solução de Erros)

Durante o desenvolvimento, enfrentamos desafios comuns com a **v4 do Tailwind**. Este projeto já está configurado com as correções para:
* **Erro 403 no Git:** Resolvido limpando as credenciais do Windows.
* **PostCSS Plugin:** Configurado para usar `@tailwindcss/postcss` em vez do plugin antigo.
* **Importação Moderna:** Uso de `@import "tailwindcss";` no `index.css`.

---

### 👨‍🏫 Autor
Desenvolvido por **Pedro Moura** (ou seu nome) durante a aula de Programação.

---

### Como adicionar isso ao seu GitHub?
1.  No VS Code, crie um novo arquivo chamado `README.md` (com as letras maiúsculas).
2.  Cole o conteúdo acima.
3.  Salve o arquivo.
4.  No terminal, envie a atualização:
    ```bash
    git add README.md
    git commit -m "docs: adicionando readme explicativo"
    git push origin main
    ```




