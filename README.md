# Mein Norden // Heimdall OS 

Painel pessoal em tema escuro com foco em autonomia local, acompanhamento de metas (*Jornada do Herói*), relógio duplo e o assistente visual **Heimdall Mark 01**.

## Sumário 
- [Visão Geral](#visao-geral)
- [Funcionalidades Atuais](#funcionalidades-atuais)
- [Heimdall Mark 01](#heimdall-mark-01)
- [Estrutura de Arquivos](#estrutura-de-arquivos)
- [Roadmap e Próximos Passos](#roadmap-e-proximos-passos)

## Visão Geral
Projeto pessoal voltado à organização diária, evolução na lógica de programação e transição gradual de dependência de nuvem para controle local de arquivos e projetos.

## Funcionalidades Atuais
- **Relógio Duplo:** Exibe o horário local detectado automaticamente junto com o horário de referência no Brasil (*Heimatland*), atualizando a cada segundo.
- **Jornada do Herói:** Lista de marcos clicáveis com persistência local via `localStorage` para acompanhar etapas importantes.
- **Responsividade:** Adaptação para visualização em desktop, celular e layout circular de referência.

## Heimdall Mark 01
Widget interativo fixo na tela com estética escura e detalhes em roxo:
- **Animações:** Anel orbital girando continuamente, movimento suave de flutuação e olhos com animação de piscar.
- **Estados:** Alternância manual entre `IDLE` e `ACTIVE` ao clicar, com transição suave de opacidade no status e destaque visual nos olhos.

## Estrutura de Arquivos
- `index.html`: Estrutura da interface e scripts de comportamento da página.
- `css/style.css`: Variáveis de tema, layout em grade, animações e regras responsivas.

## Roadmap e Próximos Passos
- Expandir a lógica das funções e estados do Heimdall conforme novas ações forem adicionadas.
- Manter organização local de dados e documentação clara no repositório.
- Evoluir a integração com projetos de hardware e estudo no dia a dia.