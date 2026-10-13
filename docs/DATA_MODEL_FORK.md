# Data-model fork lock (private WebCAD working copy)

This **private** `webcad-standalone` working copy consumes a **public** fork of
MLightCAD RealDWG-Web for CAD fidelity work.

| Repo | Visibility | Role |
|------|------------|------|
| [OuroborosNo2/realdwg-web](https://github.com/OuroborosNo2/realdwg-web) | **Public** | `@mlightcad/data-model` source; Tracks A/B/C |
| [OuroborosNo2/webcad-standalone](https://github.com/OuroborosNo2/webcad-standalone) | **Private** | Viewer / PDF / HTTP shell |

Roadmap (entities, parameters, blocks):  
https://github.com/OuroborosNo2/realdwg-web/blob/main/EXTENSIONS.md

Issues:

- Track A: https://github.com/OuroborosNo2/realdwg-web/issues/2
- Track B: https://github.com/OuroborosNo2/realdwg-web/issues/3
- Track C: https://github.com/OuroborosNo2/realdwg-web/issues/4

## Local layout

```text
E:\realdwg-web          ← clone of public fork (build here)
E:\webcad-standalone    ← this private working copy
```

## Overrides

`pnpm-workspace.yaml` uses `link:` overrides for:

- `@mlightcad/data-model`
- `@mlightcad/common`
- `@mlightcad/geometry-engine`
- `@mlightcad/graphic-interface`
- `@mlightcad/emf-converter`

## Setup

```bash
cd E:/realdwg-web
pnpm install
pnpm build

cd E:/webcad-standalone
pnpm install
pnpm build
```

Pin a git tag on `realdwg-web` before Hub acceptance; do not push this private
repo to SirCesium without explicit authorization.
