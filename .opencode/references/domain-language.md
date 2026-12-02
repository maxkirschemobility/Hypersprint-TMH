---
description: Code uses terms from docs/domain-glossary.md verbatim; new terms get added to the glossary in the same commit
paths:
  - "src/**"
  - "app/**"
  - "lib/**"
  - "packages/**"
  - "docs/domain-glossary.md"
---

# Domain language is the contract

We name code after the domain. The glossary in `docs/domain-glossary.md` is
the canonical list of terms; code must use them verbatim.

## Three rules

1. **Glossary terms verbatim.** If the glossary has `Sprint`, code must not
   use `Project` for the same concept. No translations, no synonyms, no
   abbreviations unless the glossary lists them.
2. **New term → new glossary row.** If you write code that names a domain
   concept, ensure that term appears in `docs/domain-glossary.md` in the
   same commit. A row is enough: name + one-line definition + (optional)
   aliases to avoid.
3. **Cross-context references go through a translator.** When a value crosses
   a bounded-context boundary, an explicit adapter function maps shapes /
   terms. No direct field access into another context's types.

## Why

- Reading the code becomes reading the domain. Onboarding shrinks.
- Terminology drift across modules is the main symptom of an unclear domain
  model. Catching it at edit time is cheaper than after a release.
- A glossary that grows in lockstep with the code stays accurate; one
  written once at the start always rots.

## When in doubt

If you're not sure whether a concept is "domain" or just "implementation
detail", ask: would the customer recognise this name? If yes, it's domain.
If no, it doesn't need to be in the glossary, but it shouldn't shadow a
glossary term either.
