# Preservation and reproduction

This handover collects the project releases identified in the working files and saved project materials. Unrelated projects and duplicate working copies are excluded. The same art can appear both in a playable and as an original. Keep both when the playable needs its embedded copy to work offline.

## What was preserved

| Record | Purpose |
| --- | --- |
| [Originals.csv](Originals.csv) | 113 original releases. The original filenames, lengths and SHA-256 digests are retained. The collection has 76 original PNG plates, three further PNG renders, 16 standalone HTML files, seven films, a PDF, a standalone GLB and nine expanded archives. |
| [Archive-members.csv](Archive-members.csv) | All 372 original files inside the nine archives, including their original relative names, stored paths and hashes. Shared files map to one stored copy where appropriate. |
| [Catalogue.csv](../Art/Catalogue.csv) | A01–A76 and R01–R03 with source dimensions, filenames, locations and hashes. |
| [Embedded-art.csv](../Source/Supplement/Embedded-art.csv) | All 62 raster references inside the 16 released HTML files mapped to 41 unique originals. |
| [SHA256SUMS](SHA256SUMS) | Integrity record for the extracted package, excluding the checksum list itself. Verify a fresh copy before making changes. |

The archive containers have been unpacked. The preserved bytes are the actual files within them. Container order, metadata and compression are not reproduced. The nine old ZIP checksums identify the original releases. Check restored files against their member hashes. Two earlier gate kits share most of their files with the fixed edition. The full fixed project is ready for use in place.

## Recreate an original kit

Use Python 3 from the top of the extracted handover. The first command lists all nine bundle names. The second verifies releases, archive members and the complete distribution. The last restores all constituent files of one bundle with their original folder layout in a new directory. No network or third-party packages are used.

```sh
python3 Inventory/restore.py
python3 Inventory/restore.py --verify
python3 Inventory/restore.py Akhu-Field-Kit.zip ../Restored-Akhu
```

Working on a copy keeps the snapshot verifiable. Godot may add import metadata to a working project. The scripts included here do not rebuild external chat history, user saves or editable layers for a finished flattened painting.

## Update the written record

The chapters are separate files. The combined Markdown is compiled from them. From the package root, run the first command only if you intend to refresh the eight generated campaign documents from the JS edition. The second builds a new consolidated handover at the path you supply. Choose a new filename.

```sh
node Docs/Crossings/extract.cjs
python3 Inventory/compile.py ../Revised-Handover.md
```

The extraction covers the six scripts, encounter index and city text. Review the other chapters by hand after a rules change. The compilation preserves the internal story links and expects the complete asset folders beside the compiled document for local links to work. Move a revised document back to the project root when ready.

## Status of the checks

- The browser builds of Crossings, the E and F character tools and the modular Workshop were rebuilt from their released source and compared with the standalone pages. All four matched exactly.
- The [additional source collection](../Source/Supplement/README.md) rebuilds eight older standalone pages. All eight matched. The story assembly also matched the Crossings story file.
- The three campaign tests passed. All 192 story nodes were reachable. The test harness exercised 19,056 settled expeditions. See the [rules](../Docs/Crossings/Rules.md) for what these figures mean.
- The collection includes 194 PNGs and 18 WebPs across every folder, including textures, studies and duplicate dependencies. Those counts are file counts. The 76 original concept plates are individually indexed.
- Working programs retain incidental button labels, feedback messages and behavior. The narrative chapters transcribe game material and add navigation. The design synthesis separates recommendations from the released behavior. The creative record preserves the substantive briefs. No claim is made to a verbatim transcript of every conversational reply.
