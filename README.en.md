# Turkish text editor

**v1.1.0** · [Türkçe](README.md) · [Examples](ORNEKLER.md) · [MIT](LICENSE)

Use these Turkish instructions to edit a manuscript, technical report, thesis or formal email. Choose one way to start.

1. Paste the [short prompt](dist/kisa-talimat.txt) and your passage into a chat. For a specific audience use the [academic](dist/akademik-talimat.txt), [engineering](dist/teknik-talimat.txt), [thesis](dist/tez-talimat.txt) or [email](dist/eposta-talimat.txt) prompt.
2. Upload the [full instructions](Turkce-Metin-Dogallastirici.txt) and ask for an edit in Turkish. For example, “Use medium editing. Preserve LTspice and VGS − VTH. Show changes and check citations.”
3. Download the [release](https://github.com/has-yasar/turkish-humanizer-chatgpt/releases/tag/v1.1.0). In tools that support SKILL.md, keep the references directory and LICENSE alongside SKILL.md.

Light editing fixes mechanics. Medium editing also improves flow. Extensive editing can reorganize material within a section. Request “Sadece denetle” for comments only. With the full instructions, label context separately from the passage and list protected terms after “Koru” separated by vertical bars.

## Offline review

Download Metin-Kontrolu.html from the release and open it locally. Click **Örneği dene** to see a sample. Paste the original on the left and the revision on the right. Enter optional protected terms, one per line. Click **Karşılaştır** to see counts before and after. No network requests or persistent storage are used by the page. Run `node test.cjs` to reproduce 17 checks.

## FAQ

**Does a clean result prove fidelity?** No. The scanner recognizes selected patterns and counts occurrences. Moved citations, swapped values and paraphrases can escape detection.

**Can it verify references?** No. Review the source material yourself. Remove sensitive information before using an external chat service.

Adapted from [Enes Ozturk’s project](https://github.com/DevVettel/turkish-humanizer). [Vale](https://github.com/vale-cli/vale) and [textlint](https://github.com/textlint/textlint) informed the rule-based design. Neither is a dependency.