# Translation review

Status: **drafts only. None of these locales are live.** The site serves English only (`src/i18n/index.js`, `LIVE_LOCALES`). Nothing below appears on the site until you review and approve it.

## Process
1. You review each draft for accuracy, tone and terminology, especially technical terms.
2. Mark each string Approved or send corrections.
3. Only approved locales are added to `LIVE_LOCALES`. The locale tests (`npm test`) must still pass.
4. Browser-language selection then applies automatically, via `pickLocale`.

## Scope
Currently translated: navigation links and three hero buttons. Section headings, project copy, experience and the rest of the site are still English only. Those need a second pass once the first set is approved.

## Draft strings (not live)

| Key | English | DE (draft) | FR (draft) | HI (draft) | MR (draft) |
|---|---|---|---|---|---|
| nav.about | About | Über mich | À propos | मेरे बारे में | माझ्याविषयी |
| nav.work | Work | Projekte | Projets | कार्य | कार्य |
| nav.experience | Experience | Erfahrung | Expérience | अनुभव | अनुभव |
| nav.capabilities | Capabilities | Fähigkeiten | Compétences | क्षमताएँ | क्षमता |
| nav.contact | Contact | Kontakt | Contact | संपर्क | संपर्क |
| hero.viewWork | View work | Arbeiten ansehen | Voir les projets | कार्य देखें | कार्य पहा |
| hero.getInTouch | Get in touch | Kontakt aufnehmen | Me contacter | संपर्क करें | संपर्क साधा |
| hero.about | About | Über mich | À propos | परिचय | परिचय |

Notes for the reviewer:
- Terminology such as "Capabilities" and "Experience" may read differently in professional German, French, Hindi and Marathi. Please check.
- Keep the technical proper nouns unchanged (Rust, Django, MCP, Omni, NexusAgent).
- The drafts were written without a native-speaker check and must be reviewed before use.
