# HTML & Web SonarQube Coding Standards (Full Catalog)

This document contains the complete list of all **Blocker and High** SonarQube rules (total **9 rules**) for **HTML / Web** markup at Central Retail.

---

## 1. Summary Overview

| Language / Domain | Total Rules | Blocker & High | Medium | Total Cataloged |
|---|---|---|---|---|
| **Web / HTML (`web`)** | 104 | **9** | **70** | **79 Rules** (Accessibility, WCAG, SEO, Clean Markup) |

---

## 2. All 9 Web / HTML Blocker & High Rules

| STT | Rule Key | Rule Name | Type | Impact/Category |
|---|---|---|---|---|
| 1 | `Web:S7927` | Visible label text should be part of the accessible name | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 2 | `Web:S7929` | Audio and video elements should not play automatically | CODE_SMELL | MAINTAINABILITY:HIGH / RESPONSIBLE |
| 3 | `Web:S5258` | Tables used for layout should not include semantic markup | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 4 | `Web:S5260` | Table cells should reference their headers | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 5 | `Web:S7930` | HTML elements should have unique "id" attribute values | BUG | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 6 | `Web:S7071` | Sandboxing should be enabled | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 7 | `Web:IllegalTagLibsCheck` | Disallowed "taglibs" should not be used | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 8 | `Web:LibraryDependencyCheck` | Some Java packages or classes should not be used in JSP files | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 9 | `Web:HeaderCheck` | Track lack of copyright and license headers | CODE_SMELL | MAINTAINABILITY:BLOCKER / RESPONSIBLE |

---

---

## 3. All 70 Web / HTML Medium Rules (Impact Severity = MEDIUM)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|---|---|---|---|---|
| 1 | `Web:S1134` | Track uses of "FIXME" tags | CODE_SMELL | INTENTIONAL |
| 2 | `Web:S6821` | DOM elements with ARIA roles should have a valid non-abstract role | CODE_SMELL | INTENTIONAL |
| 3 | `Web:S6822` | No redundant ARIA role | CODE_SMELL | CONSISTENT |
| 4 | `Web:S6823` | DOM elements with the `aria-activedescendant` property should be accessible via the tab key | CODE_SMELL | INTENTIONAL |
| 5 | `Web:S6824` | No ARIA role or property for unsupported DOM elements | CODE_SMELL | CONSISTENT |
| 6 | `Web:S6825` | Focusable elements should not have "aria-hidden" attribute | CODE_SMELL | CONSISTENT |
| 7 | `Web:S1827` | Attributes deprecated in HTML5 should not be used | CODE_SMELL | CONSISTENT |
| 8 | `Web:S4084` | Videos should have subtitles | CODE_SMELL | INTENTIONAL |
| 9 | `Web:S6793` | ARIA properties in DOM elements should have valid values | CODE_SMELL | INTENTIONAL |
| 10 | `Web:S7926` | Meta viewport tags should allow users to zoom | CODE_SMELL | RESPONSIBLE |
| 11 | `Web:FileLengthCheck` | Files should not have too many lines | CODE_SMELL | ADAPTABLE |
| 12 | `Web:InputWithoutLabelCheck` | "input", "select" and "textarea" tags should be labeled | BUG | CONSISTENT |
| 13 | `Web:JspScriptletCheck` | JSP expressions should not be used | CODE_SMELL | CONSISTENT |
| 14 | `Web:LinksIdenticalTextsDifferentTargetsCheck` | Links with identical texts should have identical targets | CODE_SMELL | CONSISTENT |
| 15 | `Web:S5254` | "<html>" or "<body>" element should have a language attribute | BUG | INTENTIONAL |
| 16 | `Web:S5255` | "aria-label" or "aria-labelledby" attributes should be used to differentiate similar elements | CODE_SMELL | INTENTIONAL |
| 17 | `Web:S5256` | Tables should have headers | BUG | INTENTIONAL |
| 18 | `Web:S5257` | HTML "<table>" should not be used for layout purposes | CODE_SMELL | INTENTIONAL |
| 19 | `Web:S6807` | DOM elements with ARIA roles should have the required properties | CODE_SMELL | CONSISTENT |
| 20 | `Web:S6811` | DOM elements with ARIA role should only have supported properties | CODE_SMELL | CONSISTENT |
| 21 | `Web:S6819` | Prefer tag over ARIA role | CODE_SMELL | CONSISTENT |
| 22 | `Web:TableHeaderHasIdOrScopeCheck` | "<th>" tags should have "id" or "scope" attributes | BUG | CONSISTENT |
| 23 | `Web:UnsupportedTagsInHtml5Check` | Elements deprecated in HTML5 should not be used | BUG | CONSISTENT |
| 24 | `Web:S5247` | Auto-escaping in HTML template engines should not be disabled | VULNERABILITY | INTENTIONAL |
| 25 | `Web:S6840` | DOM elements should use the "autocomplete" attribute correctly | CODE_SMELL | CONSISTENT |
| 26 | `Web:S6841` | "tabIndex" values should be 0 or -1 | CODE_SMELL | CONSISTENT |
| 27 | `Web:S6842` | Non-interactive DOM elements should not have interactive ARIA roles | CODE_SMELL | CONSISTENT |
| 28 | `Web:S6843` | Interactive DOM elements should not have non-interactive ARIA roles | CODE_SMELL | CONSISTENT |
| 29 | `Web:S6844` | Anchor tags should not be used as buttons | CODE_SMELL | CONSISTENT |
| 30 | `Web:S6845` | Non-interactive DOM elements should not have the `tabIndex` property | CODE_SMELL | CONSISTENT |
| 31 | `Web:S6846` | DOM elements should not use the "accesskey" property | CODE_SMELL | CONSISTENT |
| 32 | `Web:S6847` | Non-interactive elements shouldn't have event handlers | CODE_SMELL | CONSISTENT |
| 33 | `Web:S6848` | Non-interactive DOM elements should not have an interactive handler | CODE_SMELL | CONSISTENT |
| 34 | `Web:S6850` | Heading elements should have accessible content | CODE_SMELL | CONSISTENT |
| 35 | `Web:S6851` | Images should have a non-redundant alternate description | CODE_SMELL | CONSISTENT |
| 36 | `Web:S6852` | Elements with an interactive role should support focus | CODE_SMELL | CONSISTENT |
| 37 | `Web:S6853` | Label elements should have a text label and an associated control | CODE_SMELL | INTENTIONAL |
| 38 | `Web:S7074` | webSecurity should be enabled | VULNERABILITY | CONSISTENT |
| 39 | `Web:S8687` | Enforce the HTML "lang" attribute against a configured list of ISO 639-1 language codes | CODE_SMELL | CONSISTENT |
| 40 | `Web:S8720` | The "role" attribute should be used instead of "aria-role" | BUG | INTENTIONAL |
| 41 | `Web:S8732` | "<legend>" tags should be direct children of "<fieldset>" or "<optgroup>" elements | BUG | INTENTIONAL |
| 42 | `Web:S140` | Track breaches of an XPath rule | CODE_SMELL | CONSISTENT |
| 43 | `Web:S7039` | Content Security Policies should be restrictive | VULNERABILITY | INTENTIONAL |
| 44 | `Web:S8488` | Track lack of required attributes | CODE_SMELL | CONSISTENT |
| 45 | `Web:S8551` | Track uses of disallowed elements | CODE_SMELL | CONSISTENT |
| 46 | `Web:AvoidCommentedOutCodeCheck` | Sections of code should not be commented out | CODE_SMELL | INTENTIONAL |
| 47 | `Web:ChildElementRequiredCheck` | Track lack of required child elements | CODE_SMELL | CONSISTENT |
| 48 | `Web:DoctypePresenceCheck` | "<!DOCTYPE>" declarations should appear before "<html>" tags | BUG | CONSISTENT |
| 49 | `Web:DynamicJspIncludeCheck` | Dynamic includes should not be used | CODE_SMELL | CONSISTENT |
| 50 | `Web:IllegalElementCheck` | Track uses of disallowed elements | CODE_SMELL | CONSISTENT |
| 51 | `Web:IllegalNamespaceCheck` | Track uses of disallowed namespaces in XHTML documents | CODE_SMELL | CONSISTENT |
| 52 | `Web:MaxLineLengthCheck` | Lines should not be too long | CODE_SMELL | CONSISTENT |
| 53 | `Web:PageWithoutTitleCheck` | "<title>" should be present in all pages | BUG | CONSISTENT |
| 54 | `Web:ParentElementRequiredCheck` | Track lack of required parent elements | CODE_SMELL | CONSISTENT |
| 55 | `Web:RequiredAttributeCheck` | Track lack of required attributes | CODE_SMELL | CONSISTENT |
| 56 | `Web:S4645` | <script>...</script> elements should not be nested | BUG | INTENTIONAL |
| 57 | `Web:ChildElementIllegalCheck` | Track uses of disallowed child elements | CODE_SMELL | CONSISTENT |
| 58 | `Web:ComplexityCheck` | Files should not be too complex | CODE_SMELL | CONSISTENT |
| 59 | `Web:IllegalAttributeCheck` | Track uses of disallowed attributes | CODE_SMELL | CONSISTENT |
| 60 | `Web:ImgWithoutWidthOrHeightCheck` | Image tags should have "width" and "height" attributes | BUG | CONSISTENT |
| 61 | `Web:InlineStyleCheck` | The "style" attribute should not be used | CODE_SMELL | CONSISTENT |
| 62 | `Web:InternationalizationCheck` | Labels should be defined in the resource bundle | BUG | CONSISTENT |
| 63 | `Web:LinkToImageCheck` | Links should not directly target images | CODE_SMELL | CONSISTENT |
| 64 | `Web:LinkToNothingCheck` | Links should not target "#" or "javascript:void(0)" | CODE_SMELL | CONSISTENT |
| 65 | `Web:LongJavaScriptCheck` | JavaScript scriptlets should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 66 | `Web:MetaRefreshCheck` | Meta tags should not be used to refresh or redirect | CODE_SMELL | CONSISTENT |
| 67 | `Web:PageWithoutFaviconCheck` | Favicons should be used in all pages | CODE_SMELL | CONSISTENT |
| 68 | `Web:S1436` | Track lack of required an element with the required "id" | CODE_SMELL | CONSISTENT |
| 69 | `Web:S1829` | Web pages should not contain absolute URIs | CODE_SMELL | CONSISTENT |
| 70 | `Web:UnifiedExpressionCheck` | JSF expressions should be syntactically valid | BUG | INTENTIONAL |

---

## 4. Key HTML Best Practices

### 3.1. Prevent Reverse Tabnabbing (`web:S5148`)
- **Noncompliant**: `<a href="https://external.site" target="_blank">Link</a>`
- **Compliant**: `<a href="https://external.site" target="_blank" rel="noopener noreferrer">Link</a>`

### 3.2. Element ID Uniqueness (`web:S5256`)
- Every `id` attribute in a DOM document must be unique to avoid broken query selectors, form bindings, and accessibility tree corruption.

### 3.3. Accessible Forms and Media (`web:S1082`, `web:S1077`, `web:S5257`)
- Always associate input elements with `<label>` via `for="inputId"` or wrapping.
- All non-decorative `<img>` elements must provide descriptive `alt` attributes.
- All `<iframe>` elements must provide a descriptive `title` attribute.
