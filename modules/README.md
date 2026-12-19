# modules/

Modules that are published on atproto and are not part of lopecode's core, such as the laser cutting
notebooks and what they import. Core modules are in [lopecode's `modules/`](https://github.com/tomlarkworthy/lopecode/tree/main/modules),
and its README describes the files and the `lope` commands. Both directories work the same way.

**A module is in one of the two directories, never in both.** Each publishes to the same atproto
repository, and would refuse to publish over the other's version. Nothing checks this: look in
`../lopecode/modules` before you add one.

## To add or change a module

From this repository, inside a lopecode-dev checkout:

```sh
# a new module
../tools/lope publish notebooks/nb.html:@user/name --to modules

# a changed one: this prints the publish command to run, or says to compare first when your copy may lack newer changes
node ../lopecode/scripts/check-modules.mjs --from modules notebooks/nb.html

# what a push would publish; needs no sign-in
bun ../tools/atproto-publish-modules.ts --dry-run --all --modules modules \
  --did did:plc:j7nm3lrd5h7fm3sfhcv3lhfv --publisher ../lopecode/notebooks/atproto.html
```

**A push to `main` publishes** each module it changes, as a new `com.lopecode.module` record. A record is
never rewritten. Read "imports without a record" in the dry run first: such an import is named in the
record with no version. Add the imported module here, unless it is core. A module whose id starts with `d/`
(an ObservableHQ notebook with no name) cannot be added.

When a notebook is committed, the pre-commit hook compares its copies of these modules with this directory.
The publish job compares only the core ones.

## Where these came from

Added 2026-12-19. `lazer-cut-plant-pot` is from its own notebook, the others from
`notebooks/@tomlarkworthy_lazer-cut-shell-joints.html`. The three modules below were exported from ObservableHQ and then changed
here. The same changes were pushed there on 2026-12-19:
[lazer-cut-plant-pot](https://observablehq.com/@tomlarkworthy/lazer-cut-plant-pot) (version 711),
[lazer-cut-shell-joints](https://observablehq.com/@tomlarkworthy/lazer-cut-shell-joints) (version 12067) and
[single-stroke-font](https://observablehq.com/@tomlarkworthy/single-stroke-font) (version 565).

- `lazer-cut-plant-pot` takes the wood thickness, width, depth, height and kerf, and imports nothing. Its art and saucer were removed. Parts cut from an earlier
  version do not fit the new ones: the fingers are in other places.
- `footer` is here for `lazer-cut-shell-joints` only.
- `lazer-cut-shell-joints` makes its zip with `@tomlarkworthy/jszip-3-10-1`. With `@fil/jszip` the download button
  failed in lopecode with `invalid module`. Its import of `extra_excludes`, which `robocoop` does not define, is gone, and its
  panels take the theme's background instead of white.
- `single-stroke-font` asks for `opentype.js@1.3.4`. With no version it got 2.0.2, where `opentype.load` never answers,
  and the part plans wait on it.
