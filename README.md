# Pulse — Simulador educativo de triagem de incidentes

[**Acessar demonstração online**](https://pages.toqi.life/p/b7bs6abuhiq5r3bov6gcuublyi)

A demonstração é educativa e não se conecta a sistemas reais. Use apenas dados fictícios.

Aplicação de portfólio em português para exercitar a triagem inicial de incidentes de TI. Funciona localmente no navegador, sem dependências, servidor, conta ou integração externa.

## Como executar

1. Abra `index.html` diretamente em um navegador moderno. Não é necessário instalar ou compilar nada.
2. Preencha o resumo, a descrição breve e a abrangência; selecione impacto e urgência.
3. Clique em **Calcular prioridade**. O resultado mostra a prioridade da matriz, os níveis selecionados e uma orientação genérica.
4. Edite os valores nas células da matriz para simular regras diferentes. **Restaurar exemplo** volta aos valores iniciais. A personalização existe só enquanto a página está aberta.
5. Use o checklist demonstrativo, se desejar; suas caixas também são temporárias.

### Testes

Requer Node.js 18 ou superior (somente para executar os testes; a aplicação não requer Node.js):

```bash
node test/core.test.js
```

Os testes cobrem as 16 combinações da matriz, customização e restauração isolada, entradas inválidas, campos obrigatórios, limites de texto e cenários de prioridade alta e baixa.

## Matriz inicial — exemplo ilustrativo

As linhas são impacto e as colunas urgência. A prioridade P1 é a mais alta e P4 a mais baixa **neste exemplo**.

| Impacto ↓ / Urgência → | Imediata | Alta | Normal | Baixa |
|---|---:|---:|---:|---:|
| Crítico | P1 | P1 | P2 | P2 |
| Alto | P1 | P2 | P2 | P3 |
| Moderado | P2 | P2 | P3 | P3 |
| Baixo | P3 | P3 | P4 | P4 |

A matriz é configurável célula a célula na interface, mas não salva preferências e não pretende refletir uma matriz ITIL, política corporativa ou acordo de serviço real. Adapte qualquer uso profissional às regras aprovadas da organização e à validação da equipe responsável.

## Limites, privacidade e segurança

- Projeto educativo, sem integração com ferramentas de chamados, monitoramento, SAP ou outros sistemas; não consulta ambiente real.
- Dados de formulário não são gravados em armazenamento local, cookies, arquivos ou servidor, e não há função para enviar ou exportar dados. Ao recarregar ou fechar a página, o navegador descarta o estado da simulação.
- Use apenas cenários sintéticos. Não informe nomes, dados pessoais, credenciais, endereços internos, informações de clientes ou outros dados confidenciais.
- As orientações são genéricas e não prescrevem comandos, alterações ou procedimentos operacionais. A classificação é uma sugestão e exige validação humana; não determina causa-raiz, prazo, escalonamento obrigatório ou solução.
- O checklist apenas ajuda a lembrar aspectos da triagem; marcar itens não comprova que uma ação real foi executada.
- A lógica de inserção na interface usa nós DOM e `textContent` para conteúdo, valida enums e não injeta valores do formulário como HTML, reduzindo risco de XSS.
- O projeto não declara nem sugere certificações ou conformidade formal.

## Arquivos

- `index.html` — estrutura semântica e interface.
- `estilo-*.css` — identidade visual responsiva, dividida em partes.
- `app.js` — interações, validação da interface e renderização segura.
- `core.js` — matriz, validações, cálculo e orientação genérica, também testáveis via Node.js.
- `test/core.test.js` — testes automatizados sem bibliotecas de terceiros.

## Stack e descrição curta para GitHub

**HTML, CSS e JavaScript puro.** Aplicação local, sem dependências externas ou build, com formulário de triagem, matriz de prioridade editável por sessão, validação e testes Node.js.

> Projeto de portfólio criado com assistência de inteligência artificial para demonstrar lógica de classificação e construção de interface em cenário fictício. Não está conectado a serviços reais e não representa implantação corporativa ou experiência profissional em desenvolvimento.
