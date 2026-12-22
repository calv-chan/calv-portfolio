# Locale pack: Hong Kong Traditional Chinese (`zh-HK`)

> Part of the locale-pack system. See [`README.md`](README.md) for architecture and [`_template.md`](_template.md) for the shared schema. Shared adaptation rules: [`../adaptation.md`](../adaptation.md).

Hong Kong Traditional Chinese is specified once here and then applied differently per brand.

## Character set and lexical defaults

Use Traditional characters and Hong Kong lexical preferences.

**Preferred defaults (examples)**  
資訊, 軟件, 質素, 帳戶, 登入, 應用程式, 優惠, 顧客, 服務, 通知, 設定, 更新, 確認, 取消

**Avoid (Mainland-leaning or less natural in HK UI)**  
信息 (prefer 資訊), 软件 (use 軟件), 登录 (use 登入), 应用程序 / 应用 (prefer 應用程式), 账户 in some contexts (prefer 帳戶), 质量 when 質素 is the local norm for service/product quality.

Always run a Simplified-character leak check in audit.

## English retention

It is normal in Hong Kong UI for some English to remain:

- Product feature names and proper nouns
- Codes, flight numbers, reference IDs
- Certain buttons or short labels where the English form is the established product language

Each brand states its own mix in its guidelines. Do not force full Chinese if the brand voice and local usage keep the English term.

## Pronouns and register

Market default allows direct address. Brands set the mix:

- **Halden**: 你 is acceptable and often preferred (warm, direct).
- **Lumen Route**: respectful without turning every line into 您. Prefer clear, calm address; use 您 only where formality is genuinely required.
- **Folio Lane**: 你 in product UI; more formal register in status, policy, and rejection language.

## Punctuation, dates, times, currency

- Prefer full-width punctuation where it matches local UI convention; stay consistent within a surface.
- Dates: prefer formats familiar to Hong Kong readers (e.g., YYYY年M月D日 or DD/MM/YYYY depending on surface). Confirm with brand guidelines if a surface has an established pattern.
- Times: 24-hour or clear AM/PM; be explicit about time zones when relevant (especially for travel).
- Currency: HKD formatting — e.g., HK$1,280 or 港幣 1,280. Stay consistent with the product’s existing pattern.

## Cultural and domain notes (real usage only)

- **Folio Lane**: CV / 履歷, notice period, MPF language. Keep practical and non-judgmental.
- **Lumen Route**: travel documents, connections, irregular operations. Lead with facts and next actions.
- No festival stereotypes. No superstition used as a writing device.

## Adaptation principles

zh-HK is an adaptation pass, not a translation dump (see also `system/adaptation.md`).

- Restructure when English rhythm or information order does not serve the Chinese reader.
- Record what changed, what English was kept, and any line that grew past the UI budget.
- Naturalness and register matter as much as term accuracy. A technically correct but Mainland-sounding or overly formal line still fails the zh-HK quality rubric.
