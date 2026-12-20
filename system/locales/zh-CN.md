# Locale pack: Simplified Chinese — Mainland-oriented (`zh-CN`)

**Status: planned stub.** Do not treat as final. Native review required before production use.

> Schema: [`_template.md`](_template.md) · Architecture: [`README.md`](README.md)

## Character set / script

- Required: Simplified Chinese.
- Leak: Traditional characters in zh-CN surfaces; mixed script without a product reason.

## Lexical defaults

**Preferred (illustrative — confirm with native review)**  
信息, 软件, 质量, 账户, 登录, 应用, 优惠, 用户 / 顾客 (context-dependent)

**Avoid for this pack**  
HK-only defaults used without intent (資訊, 軟件, 登入, 應用程式 as the only form, etc.) when the surface is Mainland-targeted.

*Note: Hong Kong also has Simplified-facing contexts; do not assume zh-CN = “all Simplified.” If a HK Simplified pack is needed later, add it separately rather than overloading this file.*

## Source-language retention

TBD — product-dependent. English feature names often remain in tech/UI; confirm per brand.

## Pronouns and register

TBD — market and brand specific. Do not copy zh-HK pronoun rules blindly.

## Numbers, dates, times, currency

TBD — typically RMB formatting for Mainland surfaces; date orders vary by product.

## Domain notes

TBD. No festival stereotypes. No superstition-as-copy.

## Adaptation principles

Follow `system/adaptation.md`. Restructure for natural Mainland Simplified reading; do not treat as a character-conversion of zh-HK.

## Review

- Native or near-native review required: **yes**
- Known gaps: full lexicon, pronoun policy, currency/date standards, brand overrides
