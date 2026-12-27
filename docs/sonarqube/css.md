# CSS SonarQube Coding Standards (Full Catalog)

This document contains the complete list of all **Blocker and High** SonarQube rules (total **13 rules**) for **CSS** styling at Central Retail.

---

## 1. Summary Overview

| Language / Domain | Total Rules | Blocker & High | Medium | Total Cataloged |
|---|---|---|---|---|
| **CSS (`css`)** | 43 | **13** | **25** | **38 Rules** (Syntax, Modern CSS, Specificity, Clean Selectors) |

---

## 2. All 13 CSS Blocker & High Rules

| STT | Rule Key | Rule Name | Type | Impact/Category |
|---|---|---|---|---|
| 1 | `css:S4647` | Color definitions should be valid | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 2 | `css:S4654` | CSS properties should be valid | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 3 | `css:S4651` | "linear-gradient" directions should be valid | BUG | RELIABILITY:HIGH / CONSISTENT |
| 4 | `css:S4657` | Shorthand properties that override related longhand properties should be avoided | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 5 | `css:S4653` | Units should be valid | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 6 | `css:S5362` | Expressions within "calc" should be valid | BUG | RELIABILITY:HIGH / CONSISTENT |
| 7 | `css:S8765` | Custom properties should be wrapped in "var()" when used as values | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 8 | `css:S8775` | At-rule descriptor values should be valid | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 9 | `css:S8774` | An+B selectors should be matchable | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 10 | `css:S4650` | "calc" operands should be correctly spaced | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 11 | `css:S4668` | Single line comment syntax should not be used | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 12 | `css:S4664` | Selectors of lower specificity should come before overriding selectors of higher specificity | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 13 | `css:S4670` | Selectors should be known | BUG | RELIABILITY:HIGH / INTENTIONAL |

---

---

## 3. All 25 CSS Medium Rules (Impact Severity = MEDIUM)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|---|---|---|---|---|
| 1 | `css:S4661` | Media features should be valid | BUG | INTENTIONAL |
| 2 | `css:S4666` | Selectors should not be duplicated | CODE_SMELL | INTENTIONAL |
| 3 | `css:S4649` | Font declarations should contain at least one generic font family | BUG | INTENTIONAL |
| 4 | `css:S4655` | "!important" should not be used on "keyframes" | BUG | INTENTIONAL |
| 5 | `css:S7923` | CSS should not restrict page orientation using transform properties | CODE_SMELL | RESPONSIBLE |
| 6 | `css:S7924` | Text and background colors should have sufficient contrast | CODE_SMELL | CONSISTENT |
| 7 | `css:S4652` | Strings should not contain new lines | CODE_SMELL | INTENTIONAL |
| 8 | `css:S8769` | Redundant nested style rules should be removed | CODE_SMELL | INTENTIONAL |
| 9 | `css:S8767` | CSS declarations should be placed in valid positions | BUG | INTENTIONAL |
| 10 | `css:S2260` | CSS parser failure | CODE_SMELL | CONSISTENT |
| 11 | `css:S8757` | CSS annotations should be known | BUG | INTENTIONAL |
| 12 | `css:S8759` | "at-rules" should not be vendor-prefixed | CODE_SMELL | CONSISTENT |
| 13 | `css:S8776` | Nesting selectors should have a scoping root | BUG | INTENTIONAL |
| 14 | `css:S8777` | "at-rule" preludes should be valid | BUG | INTENTIONAL |
| 15 | `css:S8778` | "@import" rules should precede all other statements | BUG | INTENTIONAL |
| 16 | `css:S8773` | Keyframe selectors should not be duplicated | BUG | INTENTIONAL |
| 17 | `css:S8770` | Descriptors within "at-rules" should be valid | BUG | INTENTIONAL |
| 18 | `css:S125` | Sections of code should not be commented out | CODE_SMELL | INTENTIONAL |
| 19 | `css:S4648` | Duplicated font names should be removed | CODE_SMELL | INTENTIONAL |
| 20 | `css:S4660` | Pseudo-element selectors should be valid | BUG | INTENTIONAL |
| 21 | `css:S4662` | "at-rules" should be valid | BUG | INTENTIONAL |
| 22 | `css:S4667` | CSS files should not be empty | CODE_SMELL | INTENTIONAL |
| 23 | `css:S4656` | Properties should not be duplicated | BUG | INTENTIONAL |
| 24 | `css:S4658` | Empty blocks should be removed | CODE_SMELL | INTENTIONAL |
| 25 | `css:S4659` | Pseudo-class selectors should be valid | BUG | INTENTIONAL |

---

## 4. Key CSS Best Practices

### 3.1. Valid Color Hex & Functions (`css:S4647`)
- Ensure hex colors have 3, 4, 6, or 8 valid hexadecimal digits (e.g., `#FFF`, `#FFFFFF`, `#FFFFFF80`).

### 3.2. Valid CSS Property Names (`css:S4654`)
- Disallow misspelled or non-standard CSS properties. Use vendor prefixes or standard W3C CSS properties.

### 3.3. Correct Spacing in `calc()` Operands (`css:S4650`)
- Addition `+` and subtraction `-` operators inside `calc()` must always be surrounded by whitespace:
  - **Noncompliant**: `width: calc(100%-20px);`
  - **Compliant**: `width: calc(100% - 20px);`

### 3.4. CSS Custom Properties (`css:S8765`)
- When using CSS variables, wrap them inside `var()`:
  - **Noncompliant**: `color: --main-accent;`
  - **Compliant**: `color: var(--main-accent);`
