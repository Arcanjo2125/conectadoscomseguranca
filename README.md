# 🛡️ Conectados com Segurança

**Educação digital e prevenção de golpes virtuais na comunidade**

Projeto de Extensão do curso de **Engenharia de Software** da **Universidade Veiga de Almeida (UVA)**, Rio de Janeiro, 2026.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![LGPD](https://img.shields.io/badge/LGPD-sem%20coleta%20de%20dados-0a2540)
![UML](https://img.shields.io/badge/UML-casos%20de%20uso-ff5c8a)

🔗 **[Acessar o site](https://arcanjo2125.github.io/conectadoscomseguranca/)**

![Página inicial do site](docs/img/pagina_inicial.png)

---

## 📌 Sobre o projeto

A internet facilita a comunicação, o acesso a bancos e a serviços públicos. Ao mesmo tempo, expõe as pessoas a **phishing, mensagens falsas, links maliciosos e vazamento de dados pessoais**. Quem tem pouca familiaridade com tecnologia corre mais risco.

O **Conectados com Segurança** traduz conceitos de segurança da informação para uma linguagem simples e prática, voltada a **jovens, adultos e idosos** da comunidade externa. O projeto tem dois produtos:

- 📘 **Cartilha digital ilustrada:** *Guia Prático de Educação Digital*, com 8 páginas e 7 módulos ([ver PDF](docs/cartilha/Cartilha_Conectados_com_Seguranca_Versao_Visual.pdf)).
- 🌐 **Site educativo:** reúne o conteúdo da cartilha para consulta permanente e acrescenta recursos interativos.

### Objetivos
- Ensinar a identificar mensagens, links e páginas suspeitas.
- Apresentar boas práticas de senhas fortes e autenticação em duas etapas (2FA).
- Orientar sobre o cuidado com dados pessoais e os direitos garantidos pela LGPD.
- Mostrar exemplos **fictícios** de golpes comuns.
- Manter materiais educativos disponíveis de forma contínua.

---

## ✨ Funcionalidades do site

| Seção | O que oferece |
|---|---|
| **1. Pare e confira** | Sinais de alerta (urgência, promessa boa demais, pedido de segredo, pedido de código) e a "regra de ouro" |
| **2. Phishing** | Exemplo fictício de mensagem falsa com os sinais de golpe marcados |
| **3. Links e arquivos** | Como conferir endereços, por que o cadeado (HTTPS) não basta, cuidados com anexos |
| **4. Senhas e 2FA** | Frases-senha e o passo a passo da autenticação em duas etapas |
| **5. Seus dados** | Privacidade em redes sociais e o golpe do falso conhecido |
| **6. Caí num golpe** | Cinco passos para reduzir os danos |
| **Teste interativo** | Sete situações do tipo "golpe ou seguro?", cada resposta com explicação |
| **7. Checklist** | Nove hábitos de segurança, com contador de progresso |
| **LGPD** | Conceitos (art. 5º), os 10 princípios (art. 6º), direitos do titular (art. 18) e aviso de privacidade |
| **Sobre o projeto** | Entregas, diagrama UML, ODS e fontes oficiais |

<p align="center">
  <img src="docs/img/teste_interativo.png" alt="Teste interativo golpe ou seguro" width="80%">
</p>

O site é **responsivo** (funciona no celular), tem **modo escuro** automático e foi feito com atenção à acessibilidade: navegação por teclado, foco visível, áreas de toque de 44 px e respeito à preferência de "reduzir movimento".

---

## 🔒 Privacidade e LGPD

O site segue a **Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)** desde a concepção (*privacy by design*):

- ❌ **Não coleta dados pessoais:** não há cadastro, login nem formulários.
- ❌ **Não usa cookies** de rastreamento, anúncios ou ferramentas de análise.
- 💻 **Teste e checklist rodam só no navegador.** Nada é salvo nem enviado, e tudo some ao fechar a página.
- 🎭 **Exemplos 100% fictícios:** nenhum dado real é exposto.
- 📄 **Aviso de privacidade** publicado no próprio site.

> A única requisição externa é o carregamento da fonte *Hanken Grotesk* pelo Google Fonts, informada no aviso de privacidade.

---

## 📐 Modelagem orientada a objetos (UML)

Os requisitos do site foram modelados com um **diagrama de casos de uso da UML**, como parte da Análise Orientada a Objetos (AOO).

![Diagrama de casos de uso](docs/diagrama/diagrama_casos_de_uso.png)

| Ator | Casos de uso |
|---|---|
| **Membro da comunidade** | UC01 Consultar guia · UC02 Realizar teste · UC03 Preencher checklist · UC04 Consultar direitos (LGPD) · UC05 Acessar fontes oficiais |
| **Equipe do projeto** | UC09 Publicar materiais · UC10 Atualizar conteúdo e alertas |

- **«include»:** ao realizar o teste (UC02), o usuário sempre recebe a explicação da resposta (UC07).
- **«extend»:** o exemplo fictício de golpe (UC06) estende o guia (UC01), e o aviso de privacidade (UC08) estende a seção da LGPD (UC04).

---

## 🗂️ Estrutura do repositório

```
conectadoscomseguranca/
├── index.html        # Estrutura e conteúdo do site
├── style.css         # Estilos, layout responsivo e modo escuro
├── script.js         # Teste interativo, checklist e conteúdo dinâmico
├── README.md
└── docs/
    ├── cartilha/     # Cartilha digital em PDF
    ├── diagrama/     # Diagrama de casos de uso (PNG e SVG)
    ├── img/          # Capturas de tela do site
    └── relatorio/    # Relatório final de extensão (PDF)
```

---

## 🚀 Como executar

O site é estático: não precisa de instalação, servidor ou dependências.

**Para ver localmente:**
1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/Arcanjo2125/conectadoscomseguranca.git
   ```
2. Abra o arquivo `index.html` no navegador.

**Para publicar no GitHub Pages:**
1. No repositório, vá em **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`.
3. Clique em **Save**. Em alguns minutos, o site fica disponível em `https://arcanjo2125.github.io/conectadoscomseguranca/`.

---

## 🛠️ Tecnologias

- **HTML5** semântico
- **CSS3**: Grid, Flexbox, `clamp()`, `light-dark()` e *media queries*
- **JavaScript** puro (sem bibliotecas)
- **SVG** para as ilustrações e o diagrama UML
- **UML 2.5** para a modelagem de casos de uso

---

## 🌍 Objetivos de Desenvolvimento Sustentável (ONU)

| ODS | Contribuição |
|---|---|
| **4 – Educação de qualidade** | Meta 4.4: competências digitais e de segurança para jovens e adultos |
| **10 – Redução das desigualdades** | Meta 10.2: inclusão digital de quem tem menos familiaridade com tecnologia |
| **16 – Paz, justiça e instituições eficazes** | Meta 16.10: acesso à informação e proteção de direitos no ambiente digital |

---

## 👥 Autores

- **Lucas Gonçalves Rego**
- **Ingrid Gonçalves Torres**

Curso de Engenharia de Software, Universidade Veiga de Almeida (UVA). Projeto de Extensão (AOO), 2026.

---

## 📚 Referências

- BRASIL. **Lei nº 13.709, de 14 de agosto de 2018.** Lei Geral de Proteção de Dados Pessoais (LGPD). [Texto oficial](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- BRASIL. Autoridade Nacional de Proteção de Dados. [Portal da ANPD](https://www.gov.br/anpd/)
- CERT.br. **Cartilha de Segurança para a Internet.** [cartilha.cert.br](https://cartilha.cert.br/)
- OBJECT MANAGEMENT GROUP. **OMG Unified Modeling Language (UML), version 2.5.1**, 2017. [Especificação](https://www.omg.org/spec/UML/2.5.1/)
- ONU. **Agenda 2030 para o Desenvolvimento Sustentável.** [Objetivos de Desenvolvimento Sustentável](https://brasil.un.org/pt-br/sdgs)

---

<p align="center"><i>Informação clara é uma forma de proteção. Leia, pratique e compartilhe com sua comunidade.</i></p>
<p align="center"><sub>Material educativo. Os exemplos de mensagens são fictícios e foram criados para fins de conscientização.</sub></p>
