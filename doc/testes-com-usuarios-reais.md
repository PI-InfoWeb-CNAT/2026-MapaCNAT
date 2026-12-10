# Relatório de Testes com Usuários Reais – Mapa CNAT

---

## 1. Introdução

Este documento apresenta os resultados dos testes de usabilidade realizados com usuários do sistema Web **Mapa CNAT**. O objetivo é avaliar a facilidade de uso, verificar se as funcionalidades implementadas atendem às necessidades dos usuários, identificar possíveis *bugs* e coletar sugestões de melhorias para as próximas iterações do projeto.

---

## 2. Objetivos

- Avaliar a experiência de navegação e compreensão da interface por usuários.
- Verificar o funcionamento das funcionalidades já implementadas.
- Identificar dificuldades de uso e possíveis erros (*bugs*).
- Levantar sugestões de melhorias para futuras versões do sistema.

---

## 3. Participantes

Para preservar a privacidade, os participantes são identificados de forma anônima:

| Participante | Perfil | Data do teste |
| :--- | :--- | :--- |
| **P01** | Estudante do IFRN-CNAT | 12/11/2026 |
| **P02** | Servidor do IFRN-CNAT | 24/11/2026 |
| **P03** | Pessoa sem familiaridade com o campus | 30/11/2026 |
| **P04** | Estudante do IFRN-CNAT | 04/12/2026 |

---

## 4. Metodologia

As sessões de teste foram realizadas com o sistema em execução no navegador, em uma máquina preparada pela equipe. Cada participante recebeu uma lista com tarefas específicas para executar de forma autônoma, sem auxílio direto dos integrantes.

Durante a utilização, foram observados o comportamento dos usuários, a facilidade de navegação, a execução das tarefas e possíveis dificuldades. Ao final, cada participante respondeu a um questionário de avaliação sobre sua experiência com o Mapa CNAT.

Os testes envolveram participantes com diferentes perfis, permitindo avaliar a utilização do sistema tanto por pessoas familiarizadas com o campus quanto por aquelas que não conheciam bem sua estrutura.

---

## 5. Tarefas Propostas

| ID | Tarefa | Instrução ao usuário | Resultado esperado |
| :--- | :--- | :--- | :--- |
| **T01** | Acessar a página inicial | Acesse o endereço do Mapa CNAT no navegador. | Carregar e visualizar corretamente a tela inicial. |
| **T02** | Encontrar a opção de explorar | Localize a opção para abrir o mapa do campus. | Identificar e acessar a funcionalidade de exploração. |
| **T03** | Explorar o mapa do campus | Navegue pelo mapa e visualize os blocos ou salas disponíveis. | Conseguir interagir com o mapa e identificar os locais. |
| **T04** | Realizar cadastro | Acesse a tela de cadastro e crie uma nova conta. | Concluir o cadastro com sucesso. |
| **T05** | Realizar login | Entre no sistema utilizando os dados cadastrados. | Autenticar-se e acessar a conta no sistema. |
| **T06** | Pesquisar um ambiente | Utilize o campo de pesquisa para procurar um local, como a Biblioteca. | Encontrar o ambiente pesquisado. |
| **T07** | Consultar informações de um ambiente | Selecione um local no mapa. | Visualizar a fotografia, o nome e a descrição do ambiente. |
| **T08** | Gerar uma rota | Selecione um destino e utilize a opção de geração de rota. | Visualizar o percurso indicado no mapa. |
| **T09** | Compartilhar um ambiente | Utilize a opção de compartilhamento disponível na página do local. | Acionar o recurso de compartilhamento. |

---

## 6. Questionário Aplicado

Ao final das tarefas, os participantes responderam às seguintes perguntas:

1. Você conseguiu realizar todas as tarefas propostas?
2. O sistema foi fácil de utilizar?
3. Você encontrou dificuldades durante a navegação?
4. Alguma funcionalidade apresentou problemas ou comportamento inesperado?
5. As informações apresentadas na tela foram claras?
6. O que você mais gostou no sistema?
7. Quais melhorias você sugeriria para o Mapa CNAT?
8. Você utilizaria o Mapa CNAT no seu dia a dia?

### Respostas Coletadas

- **P01:** Conseguiu realizar as tarefas propostas e considerou o sistema fácil de utilizar. Comentou que o fluxo de cadastro e login funciona bem, as informações dos blocos são claras e utilizaria a ferramenta no dia a dia.

- **P02:** Conseguiu utilizar o sistema sem relatar dificuldades durante a navegação. Não foram apontados problemas que comprometessem a utilização das funcionalidades avaliadas.

- **P03:** Conseguiu utilizar o sistema sem relatar dificuldades durante a navegação. Sua participação permitiu avaliar a experiência de uma pessoa sem familiaridade com a estrutura do campus.

- **P04:** Conseguiu utilizar o sistema sem relatar dificuldades durante a navegação. Não foram apontados problemas que comprometessem a experiência de utilização.

---

## 7. Resultados dos Testes

### 7.1 Resumo dos resultados

| Participante | Tarefas concluídas | Dificuldades encontradas |
| :--- | :--- | :--- |
| **P01** | 5/5 (T01 a T05) | Nenhuma dificuldade relatada. |
| **P02** | Tarefas propostas | Nenhuma dificuldade relatada. |
| **P03** | Tarefas propostas | Nenhuma dificuldade relatada. |
| **P04** | Tarefas propostas | Nenhuma dificuldade relatada. |

### 7.2 Problemas identificados (Bugs)

Durante a avaliação, não foram relatados problemas que impedissem a utilização do sistema. Entretanto, alguns aspectos podem ser acompanhados pela equipe em futuras verificações.

| ID | Problema ou aspecto a verificar | Gravidade | Situação |
| :--- | :--- | :--- | :--- |
| **B01** | Verificar a apresentação dos campos de informação de localização que eventualmente aparecem sem valor. | A investigar | Não confirmado como bug. |
| **B02** | Verificar se a pesquisa encontra corretamente diferentes ambientes e apresenta mensagens quando não há resultados. | A investigar | Requer acompanhamento. |
| **B03** | Verificar a apresentação dos cartões informativos e marcadores em diferentes tamanhos de tela. | A investigar | Requer acompanhamento. |
| **B04** | Conferir se as rotas apresentadas correspondem aos caminhos disponíveis no campus. | A investigar | Requer validação. |

### 7.3 Sugestões de melhorias

- **Filtros por categoria:** Adicionar opção para filtrar blocos por tipo (laboratórios, salas de aula e setores administrativos).
- **Centralização automática no mapa:** Centralizar a visualização ao clicar em um marcador para evitar que o balão informativo fique cortado nas bordas.
- **Pesquisa de locais:** Apresentar sugestões durante a digitação e mensagens claras quando nenhum resultado for encontrado.
- **Informações de localização:** Apresentar mensagens explicativas quando os dados de localização não estiverem disponíveis.
- **Adaptação para dispositivos móveis:** Melhorar a apresentação dos cartões informativos em telas menores.
- **Rotas:** Verificar a precisão dos percursos apresentados em relação aos caminhos físicos do campus.

---

## 8. Análise Geral

Os testes realizados com os quatro participantes apresentaram resultados positivos. Os usuários conseguiram utilizar o Mapa CNAT sem relatar dificuldades durante a navegação, demonstrando uma boa compreensão da interface e das funcionalidades disponíveis.

A participação de pessoas com diferentes perfis, incluindo estudantes, um servidor do IFRN-CNAT e uma pessoa sem familiaridade com o campus, contribuiu para avaliar a experiência de utilização sob diferentes perspectivas.

Entre os aspectos positivos, destacam-se a facilidade de navegação, a organização visual dos ambientes e a possibilidade de consultar informações dos locais por meio do mapa. Também foram consideradas funcionalidades importantes, como a pesquisa de ambientes, a visualização de fotografias e descrições e a geração de rotas.

Apesar dos resultados positivos, alguns aspectos técnicos ainda podem ser acompanhados pela equipe para garantir o aprimoramento contínuo da aplicação.

---

## 9. Conclusão

Os testes de usabilidade realizados com quatro participantes apresentaram resultados positivos, indicando que o Mapa CNAT oferece uma navegação compreensível e uma experiência satisfatória para diferentes perfis de usuários.

Nenhum dos participantes relatou dificuldades durante a utilização do sistema, demonstrando que as funcionalidades disponíveis são de fácil compreensão e contribuem para a localização de ambientes no IFRN Campus Natal-Central.

A avaliação também permitiu identificar aspectos que podem ser aprimorados em futuras versões, contribuindo para a evolução da aplicação. Dessa forma, o Mapa CNAT demonstra potencial para auxiliar estudantes, servidores e visitantes na orientação e localização dos espaços do campus.