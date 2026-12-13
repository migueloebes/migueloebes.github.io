# Site do Catther-Doortable

> **Este site foi criado com ajuda de IA** (Claude, da Anthropic), a partir de pedidos e revisões de uma pessoa.
> Revise os textos antes de publicar: eles descrevem o projeto e fazem promessas sobre ele.

Site de distribuição do **Catther-Doortable**, pronto para o **GitHub Pages** (sem servidor para manter).
Este mesmo repositório serve para as pessoas tirarem **dúvidas** (Discussões) e relatarem **erros** (issues).

- Estilo inspirado em sites de distribuições como o da Ubuntu: página inicial escura com título grande e botão de
  destaque, e página de download clara com um bloco por arquitetura, botão com o tamanho e link de downloads alternativos.
  Não usa logos, textos nem imagens de terceiros.
- **Sem JavaScript, sem cookies, sem fontes ou recursos de terceiros.** Cada página traz uma política de conteúdo (CSP)
  que bloqueia scripts.
- Só usa a biblioteca padrão do Python para gerar as páginas.

## Páginas

Início, **Baixar** (uma seção por edição e arquitetura, com SHA-256 e "Em breve" enquanto não há ISO), **Downloads alternativos**,
**Como instalar**, **Apps** (os `.deb` do Painel de Controle, Boas-vindas, Temas e KLoja), **Verificar downloads**,
**Segurança e privacidade**, **Dúvidas** (FAQ e links para o GitHub) e a página 404.

## Publicar em 5 minutos

Veja o passo a passo em [`guia/PUBLICAR.md`](guia/PUBLICAR.md). Em resumo: crie o repositório, envie estes arquivos,
e em *Settings → Pages* escolha a branch `main` e a pasta `/docs`.

## Onde mudar as coisas

| Quero mudar | Arquivo |
|---|---|
| Nome, slogan, organização/repositório do GitHub, domínio, hosts aprovados, chave GPG | `data/site.json` |
| Links, tamanhos e SHA-256 das ISOs; versão; apps (`.deb`) | `data/releases.json` |
| Cores e aparência | `assets/site.css` |
| Textos das páginas | `tools/build.py` (funções `pg_...`) |

Depois de editar, gere o site e confira:

    python3 tools/build.py          # gera a pasta docs/ (e .github/ISSUE_TEMPLATE/config.yml)
    python3 tools/check.py          # segurança e links
    python3 -m unittest discover -s tests

Para atualizar o SHA-256 e o tamanho dos `.deb` sem digitar nada:

    python3 tools/atualizar_hashes.py PASTA_COM_OS_DEB

Mais detalhes em [`guia/ATUALIZAR.md`](guia/ATUALIZAR.md). A segurança do repositório está em
[`guia/SEGURANCA-DO-REPOSITORIO.md`](guia/SEGURANCA-DO-REPOSITORIO.md).

## O que o GitHub confere sozinho

A cada envio, o fluxo **Conferir o site** (`.github/workflows/conferir.yml`) roda os testes, confirma que `docs/` está
em dia com `data/` e roda a verificação de segurança. Se alguém colocar um link de download http, de um endereço fora da
lista aprovada, ou um script nas páginas, a conferência falha.

## Ver no seu computador

    cd docs && python3 -m http.server 8000     # abra http://localhost:8000

## Estrutura

    data/           site.json e releases.json: tudo que você edita
    assets/         site.css e o logo (SVG)
    tools/          build.py (gera), check.py (confere), atualizar_hashes.py, capturas.py (opcional)
    docs/           o site pronto (é isso que o GitHub Pages publica)
    tests/          testes
    guia/           guias em português
    .github/        fluxo de conferência, Dependabot, formulários de issue

## Licença

Ainda não definida pelo autor. Escolha uma licença antes de publicar o repositório.
