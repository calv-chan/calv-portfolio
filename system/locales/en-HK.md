# Locale pack: English for Hong Kong market (`en-HK`)

**Status: planned stub.** English is often the **source** locale in this repo; this pack captures *Hong Kong market* conventions when English is a **target** or when EN UI is tuned for HK readers.

> Schema: [`_template.md`](_template.md) · Architecture: [`README.md`](README.md)

## Character set / script

- Required: Latin script; standard English orthography.
- Leak: accidental Traditional/Simplified Chinese in EN-only surfaces; inconsistent spelling systems in one surface without a rule.

## Lexical defaults

Prefer clear international English with HK-familiar terms where they are established:

- MPF (spell out once if needed): Mandatory Provident Fund
- Octopus (payment context) when relevant to product
- District/place names per common HK English usage

Avoid assuming US-only or UK-only idiom when the reader is in Hong Kong; prefer neutral phrasing or local conventional forms.

## Source-language retention

N/A when English is the only language. When EN sits beside Chinese, keep codes, flight numbers, and approved product names consistent across locales.

## Pronouns and register

Brand-controlled. Default to clear second person (“you”) unless the brand specifies otherwise.

## Numbers, dates, times, currency

- Currency: HKD — e.g. HK$1,280 (match product pattern)
- Dates: product-consistent; DD/MM/YYYY is widely understood in HK; ISO in technical surfaces
- Times: be explicit about HKT when relevant

## Domain notes

- Travel: documents, connections — same factual discipline as other locales
- Employment: notice period, MPF — practical, non-judgmental
- No stereotypes

## Adaptation principles

When adapting *into* en-HK from another source language, follow `system/adaptation.md`. When English is the source draft, this pack is mainly a **market checklist** (currency, place names, local institutions).

## Review

- Native or near-native review required: recommended for market-specific terms
- Known gaps: fuller HK English lexicon, product-specific spelling policy (organise/organize)
