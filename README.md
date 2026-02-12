# Challenge: Bug Hunt 🐛

Bem-vindo Candidato(a)!
Você recebeu a tarefa de corrigir o módulo de **Safras**. 
Os usuários relataram lentidão e comportamentos estranhos na busca e no cadastro.

**Sua missão:**
1. Rodar o projeto.
2. Identificar e corrigir os bugs que encontrar.
3. Explicar brevemente (em comentários ou texto) o que causava cada erro.

## Observações
- O projeto usa **Vite, React, TypeScript, Material-UI e React Query**.

Boa caçada! 🕵️‍♂️


----------------------------------

# Relatório de Bugs 🐞

**Para:** Time de Desenvolvimento <br>
**De:** Product Owner (PO) <br>
**Data:** 12/02/2025 <br>
**Assunto:** Problemas críticos identificados no módulo de Safras

Pessoal, realizei os testes de aceitação na nova tela de Safras e encontrei diversos problemas que impedem o lançamento. Abaixo os detalhes para correção urgente.

---

## 1. Filtro de pesquisa não funciona corretamente
**Prioridade:** Alta <br>
**Descrição:** Ao digitar no campo de busca, o filtro parece estar sempre "um passo atrás" do que eu digito. <br>

**Passo a passo:**
1. Abra a tela de Safras.
2. Digite "Soja" devagar.
3. Observe que ao digitar o "S", nada acontece. Ao digitar o "o", ele filtra por "S".

**Esperado:** A lista deve filtrar exatamente pelo termo que está visível no campo de texto.

---

## 2. Lentidão e travamento do navegador
**Prioridade:** Crítica 🔴 <br>
**Descrição:** Assim que abro a tela de Safras, notei que o ventilador do meu notebook dispara e o navegador fica lento. Olhando o "Network" (F12), parece que o sistema não para de chamar a API. <br>

**Passo a passo:**
1. Abra a tela de Safras.
2. Abra o Developer Tools (F12) > Aba Network.
3. Observe a contagem de requisições `/safra`.

**Esperado:** A API deve ser chamada apenas uma vez ao carregar a tela (ou quando eu filtrar).

---

## 3. Novo cadastro não aparece na lista
**Prioridade:** Alta <br>
**Descrição:** Eu cadastro uma nova safra, o sistema diz que salvou, mas ela não aparece na tabela até eu atualizar a página (F5). <br>

**Passo a passo:**
1. Clique em "NOVA SAFRA".
2. Preencha os campos obrigatórios (Nome, Datas, Cultura, Status).
3. Clique em "SALVAR".
4. O modal fecha.
5. Procure pelo item que você acabou de criar na lista.

**Esperado:** A lista deve atualizar automaticamente exibindo o novo registro sem precisar recarregar a página.

---

## 4. Tela em branco (Crash) ao visualizar certas safras
**Prioridade:** Crítica 🔴 <br>
**Descrição:** Percebi que a safra "2024/2025 - Algodão" (ID 4) faz a tabela sumir ou a tela ficar branca em alguns computadores. <br>

**Passo a passo:**
1. Garanta que o registro de ID 4 (Algodão) esteja vindo da API.
2. Tente carregar a lista.
3. A tela quebra ou a data aparece como "Inválida" / data estranha (ex: 1969).

**Esperado:** Se a data não estiver preenchida (nula), o sistema deve exibir um traço "-" ou texto vazio, mas nunca quebrar a tela.

---

## 5. Console lotado de logs (Performance)
**Prioridade:** Média <br>
**Descrição:** O time de arquitetura reclamou que deixaram muitos `console.log` no código e que a tabela está renderizando mais vezes do que deveria. <br>

**Passo a passo:**
1. Abra o Console do Developer Tools (F12).
2. Passe o mouse sobre as linhas da tabela ou digite algo no filtro.
3. Note logs repetitivos como "Render Row X".

**Esperado:** O componente de linha da tabela não deve ser renderizado novamente se os dados dele não mudaram. O console deve estar limpo em produção.

---

Fico no aguardo das correções!