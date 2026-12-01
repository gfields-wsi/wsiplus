# Editable source

This is the canonical editable WSI+ project. Start with [README.md](README.md) for development, deployment and the source map.

Application code is in `src/`. Static assets and the fixed report are in `public/`. Dependencies are defined by `package.json` and pinned in `pnpm-lock.yaml`.

The separately verified deployment release is in `../upload-to-semi/`; it is not part of this Git repository. Build fresh deployment files with `pnpm build`.
