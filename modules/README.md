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

Added 2026-12-19. `lazer-cut-plant-pot`, `footer` and `single-stroke-font` are from notebooks in this repository.
`lazer-cut-shell-joints` (version 12061 on ObservableHQ), `ndd`, `robocoop` and `highlight` are from an export of
[lazer-cut-shell-joints](https://observablehq.com/@tomlarkworthy/lazer-cut-shell-joints) made that day. No notebook
here has those four. To change one, change it on ObservableHQ, export it with `../tools/lope-jumpgate.js` to a
file outside `notebooks/`, and run the check above on that file.
