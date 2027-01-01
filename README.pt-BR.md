<p align="center">
  <a href="https://whoisclebs.com/"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="common/.template/logo-dark.svg">
    <img src="common/.template/logo-light.svg" width="260" alt="whoisclebs">
  </picture></a>
</p>

<h1 align="center">Open source templates</h1>

<p align="center"><a href="README.md">English</a> · <strong>Português</strong></p>

<p align="center"><strong>Comece um projeto público pronto para receber o primeiro contribuidor.<br>Go, TypeScript, Rust, Python, Java, Paco, React, SvelteKit, Astro e skills para agentes.</strong></p>

<p align="center"><a href="#escolha-um-template">Escolha um template</a> · <a href="#comece">Comece</a> · <a href="#o-que-todo-template-tem">O que todo template tem</a> · <a href="#contribua">Contribua</a></p>

## Escolha um template

### Bibliotecas

| Template | Tecnologia |  |
| --- | --- | --- |
| [go-library-template](https://github.com/whoisclebs/go-library-template) | Go | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=go-library-template) |
| [typescript-library-template](https://github.com/whoisclebs/typescript-library-template) | TypeScript | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=typescript-library-template) |
| [rust-library-template](https://github.com/whoisclebs/rust-library-template) | Rust | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=rust-library-template) |
| [python-library-template](https://github.com/whoisclebs/python-library-template) | Python | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=python-library-template) |
| [java-library-template](https://github.com/whoisclebs/java-library-template) | Java | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=java-library-template) |
| [paco-library-template](https://github.com/whoisclebs/paco-library-template) | Paco | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=paco-library-template) |

### Ferramentas de linha de comando

| Template | Tecnologia |  |
| --- | --- | --- |
| [go-cli-template](https://github.com/whoisclebs/go-cli-template) | Go | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=go-cli-template) |
| [typescript-cli-template](https://github.com/whoisclebs/typescript-cli-template) | TypeScript | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=typescript-cli-template) |
| [rust-cli-template](https://github.com/whoisclebs/rust-cli-template) | Rust | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=rust-cli-template) |
| [python-cli-template](https://github.com/whoisclebs/python-cli-template) | Python | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=python-cli-template) |
| [paco-cli-template](https://github.com/whoisclebs/paco-cli-template) | Paco | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=paco-cli-template) |

### APIs

| Template | Tecnologia |  |
| --- | --- | --- |
| [go-api-template](https://github.com/whoisclebs/go-api-template) | Go e Golpher | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=go-api-template) |
| [fastify-typescript-template](https://github.com/whoisclebs/fastify-typescript-template) | Fastify e TypeScript | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=fastify-typescript-template) |
| [spring-boot-api-template](https://github.com/whoisclebs/spring-boot-api-template) | Spring Boot e Java | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=spring-boot-api-template) |

### Web

| Template | Tecnologia |  |
| --- | --- | --- |
| [react-typescript-template](https://github.com/whoisclebs/react-typescript-template) | React e TypeScript | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=react-typescript-template) |
| [sveltekit-cloudflare-template](https://github.com/whoisclebs/sveltekit-cloudflare-template) | SvelteKit e Cloudflare Workers | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=sveltekit-cloudflare-template) |
| [astro-website-template](https://github.com/whoisclebs/astro-website-template) | Astro | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=astro-website-template) |

### IA

| Template | Tecnologia |  |
| --- | --- | --- |
| [agent-skills-template](https://github.com/whoisclebs/agent-skills-template) | Skills para agentes | [Usar](https://github.com/new?template_owner=whoisclebs&template_name=agent-skills-template) |

## Comece

Abra **Usar** nas tabelas acima ou use a [CLI do GitHub](https://cli.github.com/):

```sh
gh repo create my-app --public --clone --template whoisclebs/go-cli-template
cd my-app
sh scripts/setup.sh
```

O script de configuração renomeia o exemplo, coloca o seu nome nos links e troca o README pelo do seu projeto. No Windows, rode no Git Bash. Depois do primeiro push, `sh scripts/github-settings.sh` liga as configurações do GitHub que um template não consegue copiar.

## O que todo template tem

- **Um exemplo pequeno e testado**, com as ferramentas comuns da linguagem e sem framework que você não pediu.
- **Uma porta de entrada para contribuidores:** guias de contribuição e de desenvolvimento, formulários para bugs, ideias e perguntas, e boas-vindas no primeiro pull request.
- **Regras claras:** governança, roadmap, código de conduta e relato privado de falhas de segurança.
- **Releases a partir dos títulos dos pull requests:** versão, changelog, tag e pacotes, sem token guardado no repositório quando o registro permite.
- **Padrões seguros:** actions fixadas por commit, tokens de leitura, atualizações agrupadas e `main` protegida.
- **Instruções para agentes de código** em `AGENTS.md`.

Cada template explica as próprias escolhas em `.template/GUIDE.md`. Os templates estão em inglês, para receber contribuidores de qualquer lugar.

## Contribua

Um problema em uma tecnologia vai para o repositório daquele template. Mudanças para todas, e ideias para uma nova, vêm para cá. O [guia de contribuição](CONTRIBUTING.md) explica como os arquivos comuns chegam aos templates.

## Licença

[MIT](LICENSE). Projetos criados a partir dos templates podem usar qualquer licença.
