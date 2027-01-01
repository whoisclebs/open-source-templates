# Contributing

Each template is its own repository. Open issues and pull requests about one stack there.

This repository owns the files that every template shares: the community documents, the forms, the setup scripts and three workflows. To change one of them:

1. Edit it in `common/`. `{{repo}}` becomes `whoisclebs/<template>` and `{{name}}` becomes the name of the template.
2. Clone the templates next to this repository and run `node sync.mjs ../*-template`.
3. Check the result in at least two stacks, before and after `sh scripts/setup.sh`.
4. Open the pull request here. After the merge, a maintainer opens one in each template.

To propose a new stack, open an issue with the name, who would use it and the repository you would test it with. A template stays only while someone keeps its dependencies up to date.

Write pull request titles as [Conventional Commits](https://www.conventionalcommits.org/).
