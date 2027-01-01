<p align="center">
  <a href="https://whoisclebs.com/en/"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="common/.template/logo-dark.svg">
    <img src="common/.template/logo-light.svg" width="260" alt="whoisclebs">
  </picture></a>
</p>

<h1 align="center">Open source templates</h1>

<p align="center"><strong>English</strong> · <a href="README.pt-BR.md">Português</a></p>

<p align="center"><strong>Start a public project that is ready for its first contributor.<br>Go, TypeScript, Rust, Python, Java, Paco, React, SvelteKit, Astro and agent skills.</strong></p>

<p align="center"><a href="#pick-a-template">Pick a template</a> · <a href="#start">Start</a> · <a href="#what-every-template-has">What every template has</a> · <a href="#contribute">Contribute</a></p>

## Pick a template

### Libraries

| Template | Stack |  |
| --- | --- | --- |
| [go-library-template](https://github.com/whoisclebs/go-library-template) | Go | [Use](https://github.com/new?template_owner=whoisclebs&template_name=go-library-template) |
| [typescript-library-template](https://github.com/whoisclebs/typescript-library-template) | TypeScript | [Use](https://github.com/new?template_owner=whoisclebs&template_name=typescript-library-template) |
| [rust-library-template](https://github.com/whoisclebs/rust-library-template) | Rust | [Use](https://github.com/new?template_owner=whoisclebs&template_name=rust-library-template) |
| [python-library-template](https://github.com/whoisclebs/python-library-template) | Python | [Use](https://github.com/new?template_owner=whoisclebs&template_name=python-library-template) |
| [java-library-template](https://github.com/whoisclebs/java-library-template) | Java | [Use](https://github.com/new?template_owner=whoisclebs&template_name=java-library-template) |
| [paco-library-template](https://github.com/whoisclebs/paco-library-template) | Paco | [Use](https://github.com/new?template_owner=whoisclebs&template_name=paco-library-template) |

### Command-line tools

| Template | Stack |  |
| --- | --- | --- |
| [go-cli-template](https://github.com/whoisclebs/go-cli-template) | Go | [Use](https://github.com/new?template_owner=whoisclebs&template_name=go-cli-template) |
| [typescript-cli-template](https://github.com/whoisclebs/typescript-cli-template) | TypeScript | [Use](https://github.com/new?template_owner=whoisclebs&template_name=typescript-cli-template) |
| [rust-cli-template](https://github.com/whoisclebs/rust-cli-template) | Rust | [Use](https://github.com/new?template_owner=whoisclebs&template_name=rust-cli-template) |
| [python-cli-template](https://github.com/whoisclebs/python-cli-template) | Python | [Use](https://github.com/new?template_owner=whoisclebs&template_name=python-cli-template) |
| [paco-cli-template](https://github.com/whoisclebs/paco-cli-template) | Paco | [Use](https://github.com/new?template_owner=whoisclebs&template_name=paco-cli-template) |

### APIs

| Template | Stack |  |
| --- | --- | --- |
| [go-api-template](https://github.com/whoisclebs/go-api-template) | Go and Golpher | [Use](https://github.com/new?template_owner=whoisclebs&template_name=go-api-template) |
| [fastify-typescript-template](https://github.com/whoisclebs/fastify-typescript-template) | Fastify and TypeScript | [Use](https://github.com/new?template_owner=whoisclebs&template_name=fastify-typescript-template) |
| [spring-boot-api-template](https://github.com/whoisclebs/spring-boot-api-template) | Spring Boot and Java | [Use](https://github.com/new?template_owner=whoisclebs&template_name=spring-boot-api-template) |

### Web

| Template | Stack |  |
| --- | --- | --- |
| [react-typescript-template](https://github.com/whoisclebs/react-typescript-template) | React and TypeScript | [Use](https://github.com/new?template_owner=whoisclebs&template_name=react-typescript-template) |
| [sveltekit-cloudflare-template](https://github.com/whoisclebs/sveltekit-cloudflare-template) | SvelteKit and Cloudflare Workers | [Use](https://github.com/new?template_owner=whoisclebs&template_name=sveltekit-cloudflare-template) |
| [astro-website-template](https://github.com/whoisclebs/astro-website-template) | Astro | [Use](https://github.com/new?template_owner=whoisclebs&template_name=astro-website-template) |

### AI

| Template | Stack |  |
| --- | --- | --- |
| [agent-skills-template](https://github.com/whoisclebs/agent-skills-template) | Agent skills | [Use](https://github.com/new?template_owner=whoisclebs&template_name=agent-skills-template) |

## Start

Open **Use** in the tables above, or use the [GitHub CLI](https://cli.github.com/):

```sh
gh repo create my-app --public --clone --template whoisclebs/go-cli-template
cd my-app
sh scripts/setup.sh
```

The setup script renames the example, writes your name in the links and swaps in a README for your project. On Windows, run it in Git Bash. After the first push, `sh scripts/github-settings.sh` turns on the GitHub settings that a template cannot copy.

## What every template has

- **A small, tested example** with the usual tools of its language, and no framework you did not ask for.
- **A way in for contributors:** contribution and development guides, forms for bugs, ideas and questions, and a welcome on the first pull request.
- **Clear rules:** governance, roadmap, code of conduct and private security reports.
- **Releases from pull request titles:** version, changelog, tag and packages, without tokens stored in the repository where the registry allows it.
- **Safe defaults:** actions pinned by commit, read-only tokens, grouped updates and a protected `main`.
- **Instructions for coding agents** in `AGENTS.md`.

Each template explains its own choices in `.template/GUIDE.md`.

## Contribute

A problem with one stack belongs in the repository of that template. Changes for every stack, and ideas for a new one, belong here. The [contribution guide](CONTRIBUTING.md) explains how the shared files reach the templates.

## License

[MIT](LICENSE). Projects created from the templates can use any license.
