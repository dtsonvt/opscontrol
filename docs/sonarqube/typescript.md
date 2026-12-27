# TypeScript SonarQube Coding Standards (Full Catalog)

This document contains the complete and exhaustive list of all **Blocker and High** SonarQube rules (total **146 rules**) for **TypeScript** development at Central Retail.

---

## 1. Summary Overview

| Language | Total Rules | Blocker & High Rules | Medium Rules | Total Cataloged |
|---|---|---|---|---|
| **TypeScript (`ts`)** | 500+ | **146** (48 Blocker, 99 High) | **273** | **420 Rules** (Blocker + High + Medium) |

---

## 2. All 146 TypeScript Blocker & High Rules

| STT | Rule Key | Rule Name | Type | Impact/Category |
|---|---|---|---|---|
| 1 | `typescript:S4524` | "default" clauses should be last | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 2 | `typescript:S1143` | Jump statements should not occur in "finally" blocks | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 3 | `typescript:S2598` | File uploads should be restricted | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 4 | `typescript:S5852` | Regular expressions should not cause catastrophic backtracking | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 5 | `typescript:S6958` | Literals should not be used as functions | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 6 | `typescript:S3776` | Cognitive Complexity of functions should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 7 | `typescript:S4621` | Union and intersection types should not include duplicated constituents | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 8 | `typescript:S4502` | CSRF protections should not be disabled | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 9 | `typescript:S2699` | Tests should include assertions | CODE_SMELL | MAINTAINABILITY:BLOCKER / ADAPTABLE |
| 10 | `typescript:S3353` | Unchanged variables should be marked as "const" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 11 | `typescript:S5659` | JWT should be signed and verified with strong cipher algorithms | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 12 | `typescript:S6861` | Mutable variables should not be exported | CODE_SMELL | MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / ADAPTABLE |
| 13 | `typescript:S4335` | Type intersections should use meaningful types | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 14 | `typescript:S7724` | ESLint disable comments should specify which rules to disable | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 15 | `typescript:S5547` | Cipher algorithms should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 16 | `typescript:S7725` | Getters and setters should not recursively access the same property | BUG | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 17 | `typescript:S1186` | Functions should not be empty | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 18 | `typescript:S5542` | Encryption algorithms should be used with secure mode and padding scheme | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 19 | `typescript:S5876` | A new session should be created during user authentication | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 20 | `typescript:S7727` | Function references should not be passed directly to iterator methods | BUG | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 21 | `typescript:S4423` | Weak SSL/TLS protocols should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 22 | `typescript:S2004` | Functions should not be nested too deeply | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 23 | `typescript:S4426` | Cryptographic keys should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 24 | `typescript:S5527` | Server hostnames should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 25 | `typescript:S6859` | Imports should not use absolute paths | CODE_SMELL | RELIABILITY:LOW, MAINTAINABILITY:HIGH / ADAPTABLE |
| 26 | `typescript:S1539` | "strict" mode should be used with caution | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 27 | `typescript:S1994` | "for" loop increment clauses should modify the loops' counters | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 28 | `typescript:S2755` | XML parsers should not be vulnerable to XXE attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 29 | `typescript:S2871` | "Array.prototype.sort()" and "Array.prototype.toSorted()" should use a compare function | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 30 | `typescript:S4790` | Weak hashing algorithms should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 31 | `typescript:S7059` | Constructors should not contain asynchronous operations | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / ADAPTABLE |
| 32 | `typescript:S2970` | Assertions should be complete | CODE_SMELL | MAINTAINABILITY:BLOCKER / ADAPTABLE |
| 33 | `typescript:S3812` | Parentheses should be used when negating "in" and "instanceof" operations | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 34 | `typescript:S1523` | Dynamic code execution should not use user-controlled data | VULNERABILITY | SECURITY:HIGH, MAINTAINABILITY:LOW / RESPONSIBLE |
| 35 | `typescript:S2430` | Constructor names should start with an upper case letter | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 36 | `typescript:S3516` | Function returns should not be invariant | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 37 | `typescript:S3854` | "super()" should be invoked appropriately | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 38 | `typescript:S1314` | Octal values should not be used | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 39 | `typescript:S3504` | Variables should be declared with "let" or "const" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 40 | `typescript:S3735` | "void" should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 41 | `typescript:S3972` | Conditionals should start on new lines | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 42 | `typescript:S4830` | Server certificates should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 43 | `typescript:S6265` | S3 buckets should not grant access to all users or authenticated users | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 44 | `typescript:S6268` | Angular built-in sanitization should not be disabled | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 45 | `typescript:S6270` | AWS resource-based policies should not grant public access | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 46 | `typescript:S128` | Switch cases should end with an unconditional "break" statement | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 47 | `typescript:S131` | "switch" statements should have "default" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 48 | `typescript:S134` | Control flow statements "if", "for", "while", "switch" and "try" should not be nested too deeply | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 49 | `typescript:S2819` | Origins should be verified during cross-origin communications | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 50 | `typescript:S6079` | Tests should not execute any code after "done()" is called | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 51 | `typescript:S6281` | Amazon S3 bucket public access should be fully blocked | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 52 | `typescript:S2817` | Web SQL databases should not be used | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 53 | `typescript:S6304` | IAM policies should not grant access to all account resources | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 54 | `typescript:S2187` | Test files should contain at least one test case | CODE_SMELL | MAINTAINABILITY:BLOCKER / ADAPTABLE |
| 55 | `typescript:S4123` | "await" should only be used with promises | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 56 | `typescript:S6302` | Policies should not grant all privileges | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 57 | `typescript:S7639` | Wallet phrases should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 58 | `typescript:S121` | Control structures should use curly braces | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 59 | `typescript:S6317` | AWS IAM policies should limit the scope of permissions given | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 60 | `typescript:S6437` | Credentials should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 61 | `typescript:S7647` | Empty Angular lifecycle methods should be removed | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 62 | `typescript:S7648` | Components, Directives, and Pipes should use standalone architecture | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 63 | `typescript:S7649` | Input bindings should not be aliased | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 64 | `typescript:S7767` | Bitwise operators should not be used to truncate numbers | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 65 | `typescript:S7768` | Modern DOM manipulation methods should be used instead of legacy alternatives | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 66 | `typescript:S7641` | Angular lifecycle methods should be used in the correct context | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 67 | `typescript:S7761` | Data attributes should be accessed using ".dataset" | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 68 | `typescript:S1192` | String literals should not be duplicated | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 69 | `typescript:S5443` | Temporary files should not be created in publicly writable directories | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 70 | `typescript:S7739` | Objects should not have a "then" property | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 71 | `typescript:S7746` | Promise.resolve() and Promise.reject() should not be used in async functions or promise callbacks | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 72 | `typescript:S6418` | Secrets should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 73 | `typescript:S7740` | Variables should not be assigned the value of "this" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 74 | `typescript:S5260` | Table cells should reference their headers | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 75 | `typescript:S6329` | Public network access to cloud resources should be disabled | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 76 | `typescript:S7653` | Output bindings should not be aliased | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 77 | `typescript:S7654` | The "outputs" metadata property should not be used in Angular components and directives | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 78 | `typescript:S7655` | Angular classes should implement lifecycle interfaces for their lifecycle methods | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 79 | `typescript:S7774` | Methods should be accessed from prototypes, not instances | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 80 | `typescript:S6333` | AWS API Gateway should require authentication | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 81 | `typescript:S7650` | Components and directives should not use the "inputs" metadata property | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 82 | `typescript:S7651` | Output bindings should not be named as standard DOM events | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 83 | `typescript:S7652` | Output bindings should not be named "on" or prefixed with "on" | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 84 | `typescript:S7656` | Angular Pipes should implement PipeTransform interface | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:BLOCKER / CONSISTENT |
| 85 | `typescript:S888` | Equality operators should not be used in "for" loop termination conditions | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 86 | `typescript:S4275` | Getters and setters should access the expected fields | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 87 | `typescript:S7783` | "trimLeft()" and "trimRight()" should be replaced with "trimStart()" and "trimEnd()" | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 88 | `typescript:S5845` | Assertions comparing incompatible types should not be made | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 89 | `typescript:S8932` | Lodash and Underscore.js `memoize` calls on functions with multiple parameters should use an explicit cache key function | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 90 | `typescript:S8479` | DOMPurify configuration should not be bypassable | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 91 | `typescript:S8780` | Async test assertions should be awaited or returned | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 92 | `typescript:S8967` | Inline snapshots should not contain interpolations | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 93 | `typescript:S8968` | Tests should be skipped explicitly | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 94 | `typescript:S8982` | HTML elements with v-for should have a :key attribute | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 95 | `typescript:S8984` | Vue v-for directives should be valid | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 96 | `typescript:S8990` | Promises should not be passed to "fireEvent" | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 97 | `tsarchitecture:S7788` | Relationships should align with the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 98 | `tsarchitecture:S7789` | Files should be located according to the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 99 | `tsarchitecture:S8134` | Forbidden relationships should be removed to solve tangles as directed by the project's architect | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 100 | `tsarchitecture:S8464` | Intended architecture components should be implemented | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 101 | `tsarchitecture:S8483` | Architecture directive to rename a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 102 | `tsarchitecture:S8484` | Architecture directive to move a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 103 | `tsarchitecture:S8487` | Relationships should align with the interface design of the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 104 | `tssecurity:S2076` | OS commands should not be vulnerable to command injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 105 | `tssecurity:S2631` | Regular expressions should not be vulnerable to Denial of Service attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 106 | `tssecurity:S3649` | Database queries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 107 | `tssecurity:S5131` | Endpoints should not be vulnerable to reflected cross-site scripting (XSS) attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 108 | `tssecurity:S5146` | HTTP request redirections should not be open to forging attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 109 | `tssecurity:S5147` | NoSQL operations should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 110 | `tssecurity:S5334` | Dynamic code execution should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 111 | `tssecurity:S5696` | DOM updates should not lead to cross-site scripting (XSS) attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 112 | `tssecurity:S6105` | DOM updates should not lead to open redirect vulnerabilities | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 113 | `tssecurity:S2083` | I/O function calls should not be vulnerable to path injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 114 | `tssecurity:S6096` | Extracting archives should not lead to zip slip vulnerabilities | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 115 | `tssecurity:S2078` | LDAP queries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 116 | `tssecurity:S4684` | Database Operations should not be vulnerable to mass assignment | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 117 | `tssecurity:S5335` | Imports should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 118 | `tssecurity:S5496` | Server-side templates should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 119 | `tssecurity:S6109` | Objects should not be vulnerable to Prototype Pollution attacks | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 120 | `tssecurity:S8480` | Streaming connections should not be vulnerable to hijacking attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 121 | `tssecurity:S8689` | Confidential data should not be logged | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 122 | `tssecurity:S2091` | XPath expressions should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 123 | `tssecurity:S8387` | Inter-process communication should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 124 | `tssecurity:S8475` | Browser storage should not be poisoned | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 125 | `tssecurity:S8476` | Client-side requests should not be vulnerable to forging attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 126 | `tssecurity:S8477` | Client-side database connections should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 127 | `tssecurity:S8478` | CSS should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 128 | `tssecurity:S8678` | Confidential data should not be sent to a remote LLM | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 129 | `tssecurity:S8690` | Confidential data should not be sent in HTTP GET parameters | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 130 | `tssecurity:S8691` | Confidential data should not be indexed into AI pipelines | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 131 | `tssecurity:S8701` | Agentic workflows should not be vulnerable to command injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 132 | `tssecurity:S8702` | Agentic workflows should not be vulnerable to SQL injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 133 | `tssecurity:S8704` | Agentic workflows should not be vulnerable to code injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 134 | `tssecurity:S8705` | Agentic workflows should not be vulnerable to argument injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 135 | `tssecurity:S8707` | Agentic workflows should not be vulnerable to path injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 136 | `typescript:S1219` | "switch" statements should not contain non-case labels | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 137 | `typescript:S1451` | Track lack of copyright and license headers | CODE_SMELL | MAINTAINABILITY:BLOCKER / RESPONSIBLE |
| 138 | `typescript:S1526` | Variables declared with "var" should be declared before they are used | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 139 | `typescript:S5856` | Regular expressions should be syntactically valid | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 140 | `typescript:S1067` | Expressions should not be too complex | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 141 | `typescript:S2208` | Wildcard imports should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 142 | `typescript:S1541` | Cyclomatic Complexity of functions should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 143 | `typescript:S3525` | Class methods should be used instead of "prototype" assignments | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 144 | `typescript:S126` | "if ... else if" constructs should end with "else" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 145 | `typescript:S1821` | "switch" statements should not be nested | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 146 | `typescript:S3973` | A conditionally executed single line should be denoted by indentation | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |

---

---

## 3. All 273 TypeScript Medium Rules (Impact Severity = MEDIUM)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|---|---|---|---|---|
| 1 | `typescript:S2589` | Boolean expressions should not be gratuitous | CODE_SMELL | INTENTIONAL |
| 2 | `typescript:S3799` | Destructuring patterns should not be empty | BUG | INTENTIONAL |
| 3 | `typescript:S6821` | DOM elements with ARIA roles should have a valid non-abstract role | CODE_SMELL | INTENTIONAL |
| 4 | `typescript:S6822` | No redundant ARIA role | CODE_SMELL | CONSISTENT |
| 5 | `typescript:S6823` | DOM elements with the `aria-activedescendant` property should be accessible via the tab key | CODE_SMELL | INTENTIONAL |
| 6 | `typescript:S6824` | No ARIA role or property for unsupported DOM elements | CODE_SMELL | CONSISTENT |
| 7 | `typescript:S1134` | Track uses of "FIXME" tags | CODE_SMELL | INTENTIONAL |
| 8 | `typescript:S2234` | Parameters should be passed in the correct order | CODE_SMELL | INTENTIONAL |
| 9 | `typescript:S5850` | Alternatives in regular expressions should be grouped when used with anchors | BUG | INTENTIONAL |
| 10 | `typescript:S5860` | Names of regular expressions named groups should be used | CODE_SMELL | INTENTIONAL |
| 11 | `typescript:S5863` | Assertions should not be given twice the same argument | BUG | INTENTIONAL |
| 12 | `typescript:S5869` | Character classes in regular expressions should not contain the same character twice | CODE_SMELL | INTENTIONAL |
| 13 | `typescript:S5973` | Tests should be stable | CODE_SMELL | ADAPTABLE |
| 14 | `typescript:S6825` | Focusable elements should not have "aria-hidden" attribute | CODE_SMELL | CONSISTENT |
| 15 | `typescript:S6836` | "case" and "default" clauses should not contain lexical declarations | CODE_SMELL | CONSISTENT |
| 16 | `typescript:S881` | Increment (++) and decrement (--) operators should not be used in a method call or mixed with other operators in an expression | CODE_SMELL | INTENTIONAL |
| 17 | `typescript:S2688` | "NaN" should not be used in comparisons | BUG | INTENTIONAL |
| 18 | `typescript:S4622` | Union types should not have too many elements | CODE_SMELL | INTENTIONAL |
| 19 | `typescript:S6959` | "Array.reduce()" calls should include an initial value | BUG | CONSISTENT |
| 20 | `typescript:S878` | Comma operator should not be used | CODE_SMELL | INTENTIONAL |
| 21 | `typescript:S1117` | Variables should not be shadowed | CODE_SMELL | INTENTIONAL |
| 22 | `typescript:S1119` | Labels should not be used | CODE_SMELL | CONSISTENT |
| 23 | `typescript:S2201` | Return values from functions without side effects should not be ignored | BUG | INTENTIONAL |
| 24 | `typescript:S2681` | Multiline blocks should be enclosed in curly braces | CODE_SMELL | CONSISTENT |
| 25 | `typescript:S2685` | "arguments.caller" and "arguments.callee" should not be used | CODE_SMELL | CONSISTENT |
| 26 | `typescript:S3415` | Assertion arguments should be passed in the correct order | CODE_SMELL | INTENTIONAL |
| 27 | `typescript:S3531` | Generators should explicitly "yield" a value | BUG | INTENTIONAL |
| 28 | `typescript:S4623` | "undefined" should not be passed as the value of optional parameters | CODE_SMELL | INTENTIONAL |
| 29 | `typescript:S4624` | Template literals should not be nested | CODE_SMELL | INTENTIONAL |
| 30 | `typescript:S5958` | Tests should check which exception is thrown | CODE_SMELL | ADAPTABLE |
| 31 | `typescript:S6807` | DOM elements with ARIA roles should have the required properties | CODE_SMELL | CONSISTENT |
| 32 | `typescript:S1121` | Assignments should not be made from within sub-expressions | CODE_SMELL | INTENTIONAL |
| 33 | `typescript:S1479` | "switch" statements should not have too many "case" clauses | CODE_SMELL | ADAPTABLE |
| 34 | `typescript:S2692` | "indexOf" checks should not be for positive numbers | CODE_SMELL | INTENTIONAL |
| 35 | `typescript:S3786` | Template literal placeholder syntax should not be used in regular strings | BUG | INTENTIONAL |
| 36 | `typescript:S4634` | Shorthand promises should be used | CODE_SMELL | INTENTIONAL |
| 37 | `typescript:S5843` | Regular expressions should not be too complicated | CODE_SMELL | INTENTIONAL |
| 38 | `typescript:S6811` | DOM elements with ARIA role should only have supported properties | CODE_SMELL | CONSISTENT |
| 39 | `typescript:S3358` | Ternary operators should not be nested | CODE_SMELL | INTENTIONAL |
| 40 | `typescript:S4204` | The "any" type should not be used | CODE_SMELL | CONSISTENT |
| 41 | `typescript:S4327` | "this" should not be assigned to variables | CODE_SMELL | INTENTIONAL |
| 42 | `typescript:S5604` | Sensitive permissions should not be requested unnecessarily | VULNERABILITY | INTENTIONAL |
| 43 | `typescript:S6746` | In React "this.state" should not be mutated directly | CODE_SMELL | INTENTIONAL |
| 44 | `typescript:S6747` | JSX elements should not use unknown properties and attributes | CODE_SMELL | INTENTIONAL |
| 45 | `typescript:S6748` | React "children" should not be passed as prop | CODE_SMELL | INTENTIONAL |
| 46 | `typescript:S6819` | Prefer tag over ARIA role | CODE_SMELL | CONSISTENT |
| 47 | `typescript:S6861` | Mutable variables should not be exported | CODE_SMELL | ADAPTABLE |
| 48 | `typescript:S6756` | "setState" should use a callback when referencing the previous state | BUG | INTENTIONAL |
| 49 | `typescript:S1068` | Unused private class members should be removed | CODE_SMELL | INTENTIONAL |
| 50 | `typescript:S6757` | "this" should not be used in functional components | BUG | INTENTIONAL |
| 51 | `typescript:S2392` | Variables should be used in the blocks where they are declared | CODE_SMELL | INTENTIONAL |
| 52 | `typescript:S3699` | The return value of void functions should not be used | BUG | INTENTIONAL |
| 53 | `typescript:S6638` | Binary expressions should not always return the same value | BUG | INTENTIONAL |
| 54 | `typescript:S6750` | The return value of "ReactDOM.render" should not be used | CODE_SMELL | INTENTIONAL |
| 55 | `typescript:S6843` | Interactive DOM elements should not have non-interactive ARIA roles | CODE_SMELL | CONSISTENT |
| 56 | `typescript:S7721` | Functions should be moved to the highest possible scope | CODE_SMELL | INTENTIONAL |
| 57 | `typescript:S7729` | Array method callbacks should not use the "thisArg" parameter | CODE_SMELL | INTENTIONAL |
| 58 | `typescript:S6844` | Anchor tags should not be used as buttons | CODE_SMELL | CONSISTENT |
| 59 | `typescript:S2245` | Pseudorandom number generators (PRNGs) should not be used in security contexts | VULNERABILITY | RESPONSIBLE |
| 60 | `typescript:S3579` | Array indexes should be numeric | CODE_SMELL | INTENTIONAL |
| 61 | `typescript:S6840` | DOM elements should use the "autocomplete" attribute correctly | CODE_SMELL | CONSISTENT |
| 62 | `typescript:S6845` | Non-interactive DOM elements should not have the `tabindex` attribute | CODE_SMELL | CONSISTENT |
| 63 | `typescript:S6846` | DOM elements should not use the "accesskey" property | CODE_SMELL | CONSISTENT |
| 64 | `typescript:S2137` | Special identifiers should not be bound or assigned | BUG | CONSISTENT |
| 65 | `typescript:S2376` | Property getters and setters should come in pairs | CODE_SMELL | INTENTIONAL |
| 66 | `typescript:S3696` | Literals should not be thrown | CODE_SMELL | CONSISTENT |
| 67 | `typescript:S4782` | Optional property declarations should not use both '?' and 'undefined' syntax | CODE_SMELL | INTENTIONAL |
| 68 | `typescript:S6841` | "tabIndex" values should be 0 or -1 | CODE_SMELL | CONSISTENT |
| 69 | `typescript:S6842` | Non-interactive DOM elements should not have interactive ARIA roles | CODE_SMELL | CONSISTENT |
| 70 | `typescript:S6847` | Non-interactive elements shouldn't have event handlers | CODE_SMELL | CONSISTENT |
| 71 | `typescript:S6848` | Non-interactive DOM elements should not have an interactive handler | CODE_SMELL | CONSISTENT |
| 72 | `typescript:S6850` | Heading elements should have accessible content | CODE_SMELL | CONSISTENT |
| 73 | `typescript:S6851` | Images should have a non-redundant alternate description | CODE_SMELL | CONSISTENT |
| 74 | `typescript:S6852` | Elements with an interactive role should support focus | CODE_SMELL | CONSISTENT |
| 75 | `typescript:S6853` | Label elements should have a text label and an associated control | CODE_SMELL | INTENTIONAL |
| 76 | `typescript:S1534` | Member names should not be duplicated within a class or object literal | BUG | INTENTIONAL |
| 77 | `typescript:S1656` | Variables should not be self-assigned | BUG | INTENTIONAL |
| 78 | `typescript:S1751` | Loops with at most one iteration should be refactored | BUG | INTENTIONAL |
| 79 | `typescript:S1774` | The ternary operator should not be used | CODE_SMELL | CONSISTENT |
| 80 | `typescript:S1788` | Function parameters with default values should be last | CODE_SMELL | ADAPTABLE |
| 81 | `typescript:S1871` | Two branches in a conditional structure should not have exactly the same implementation | CODE_SMELL | ADAPTABLE |
| 82 | `typescript:S2251` | A "for" loop update clause should move the counter in the right direction | BUG | INTENTIONAL |
| 83 | `typescript:S2639` | Empty character classes should not be used | BUG | INTENTIONAL |
| 84 | `typescript:S2870` | "delete" should not be used on arrays | CODE_SMELL | INTENTIONAL |
| 85 | `typescript:S2999` | "new" should only be used with functions and classes | BUG | INTENTIONAL |
| 86 | `typescript:S905` | Non-empty statements should change control flow or have at least one side-effect | BUG | INTENTIONAL |
| 87 | `typescript:S1515` | Functions should not be defined inside loops | CODE_SMELL | INTENTIONAL |
| 88 | `typescript:S1529` | Bitwise operators should not be used in boolean contexts | BUG | CONSISTENT |
| 89 | `typescript:S1763` | All code should be reachable | BUG | INTENTIONAL |
| 90 | `typescript:S1764` | Identical expressions should not be used on both sides of a binary operator | BUG | INTENTIONAL |
| 91 | `typescript:S6080` | Disabling Mocha timeouts should be explicit | BUG | INTENTIONAL |
| 92 | `typescript:S2301` | Methods should not contain selector parameters | CODE_SMELL | ADAPTABLE |
| 93 | `typescript:S2310` | Loop counters should not be assigned within the loop body | CODE_SMELL | INTENTIONAL |
| 94 | `typescript:S2424` | Built-in objects should not be overridden | BUG | INTENTIONAL |
| 95 | `typescript:S2612` | File permissions should not be set to world-accessible values | VULNERABILITY | CONSISTENT |
| 96 | `typescript:S4619` | "in" should not be used on arrays | CODE_SMELL | INTENTIONAL |
| 97 | `typescript:S4721` | OS commands should not be executed using a shell interpreter | VULNERABILITY | RESPONSIBLE |
| 98 | `typescript:S6092` | Chai assertions should have only one reason to succeed | CODE_SMELL | ADAPTABLE |
| 99 | `typescript:S7060` | Module should not import itself | CODE_SMELL | ADAPTABLE |
| 100 | `typescript:S1439` | Only "while", "do", "for" and "switch" statements should be labelled | CODE_SMELL | INTENTIONAL |
| 101 | `typescript:S1440` | "===" and "!==" should be used instead of "==" and "!=" | CODE_SMELL | INTENTIONAL |
| 102 | `typescript:S1441` | Quotes for string literals should be used consistently | CODE_SMELL | CONSISTENT |
| 103 | `typescript:S3616` | Comma and logical OR operators should not be used in switch cases | BUG | INTENTIONAL |
| 104 | `typescript:S3984` | Errors should not be created without being thrown | BUG | INTENTIONAL |
| 105 | `typescript:S4822` | Promise rejections should not be caught by "try" blocks | BUG | INTENTIONAL |
| 106 | `typescript:S6275` | EBS volumes should be encrypted | VULNERABILITY | RESPONSIBLE |
| 107 | `typescript:S6397` | Character classes in regular expressions should not contain only one character | CODE_SMELL | INTENTIONAL |
| 108 | `typescript:S6480` | Disallow `.bind()` and arrow functions in JSX props | CODE_SMELL | INTENTIONAL |
| 109 | `typescript:S6481` | React Context Provider values should have stable identities | CODE_SMELL | INTENTIONAL |
| 110 | `typescript:S6486` | JSX list components keys should match up between renders | CODE_SMELL | INTENTIONAL |
| 111 | `typescript:S125` | Sections of code should not be commented out | CODE_SMELL | INTENTIONAL |
| 112 | `typescript:S1854` | Unused assignments should be removed | CODE_SMELL | INTENTIONAL |
| 113 | `typescript:S1862` | "if/else if" chains and "switch" cases should not have the same condition | BUG | INTENTIONAL |
| 114 | `typescript:S3801` | Functions should use "return" consistently | CODE_SMELL | INTENTIONAL |
| 115 | `typescript:S5042` | Expanding archive files should not be done without controlling resource consumption | CODE_SMELL | INTENTIONAL |
| 116 | `typescript:S1607` | Tests should not be skipped without providing a reason | CODE_SMELL | ADAPTABLE |
| 117 | `typescript:S1848` | Objects should not be created to be dropped immediately without being used | BUG | INTENTIONAL |
| 118 | `typescript:S2933` | Fields that are only assigned in the constructor should be "readonly" | CODE_SMELL | INTENTIONAL |
| 119 | `typescript:S6426` | Exclusive tests should not be committed to version control | BUG | INTENTIONAL |
| 120 | `typescript:S6788` | React's "findDOMNode" should not be used | CODE_SMELL | CONSISTENT |
| 121 | `typescript:S6789` | React's "isMounted" should not be used | CODE_SMELL | CONSISTENT |
| 122 | `typescript:S103` | Lines should not be too long | CODE_SMELL | CONSISTENT |
| 123 | `typescript:S2068` | Credentials should not be hard-coded | VULNERABILITY | RESPONSIBLE |
| 124 | `typescript:S4124` | Constructors should not be declared inside interfaces | BUG | INTENTIONAL |
| 125 | `typescript:S5691` | Hidden files should not be served statically | VULNERABILITY | INTENTIONAL |
| 126 | `typescript:S6303` | Amazon RDS resources should be encrypted at rest | VULNERABILITY | RESPONSIBLE |
| 127 | `typescript:S6308` | OpenSearch domains should have encryption at rest enabled | VULNERABILITY | RESPONSIBLE |
| 128 | `typescript:S6544` | Promises should not be misused | BUG | INTENTIONAL |
| 129 | `typescript:S6660` | If statements should not be the only statement in else blocks | CODE_SMELL | CONSISTENT |
| 130 | `typescript:S6666` | Spread syntax should be used instead of "apply()" | CODE_SMELL | CONSISTENT |
| 131 | `typescript:S7750` | Array methods ".find()" and ".findLast()" should be preferred over ".filter()" for single element retrieval | CODE_SMELL | INTENTIONAL |
| 132 | `typescript:S7751` | Array flattening should use the native "flat()" method | CODE_SMELL | CONSISTENT |
| 133 | `typescript:S7753` | "indexOf()" and "lastIndexOf()" should be used instead of "findIndex()" and "findLastIndex()" for simple equality searches | CODE_SMELL | INTENTIONAL |
| 134 | `typescript:S6661` | Object spread syntax should be used instead of "Object.assign" | CODE_SMELL | CONSISTENT |
| 135 | `typescript:S106` | Standard outputs should not be used directly to log anything | CODE_SMELL | ADAPTABLE |
| 136 | `typescript:S107` | Functions should not have too many parameters | CODE_SMELL | ADAPTABLE |
| 137 | `typescript:S108` | Nested blocks of code should not be left empty | CODE_SMELL | INTENTIONAL |
| 138 | `typescript:S109` | Magic numbers should not be used | CODE_SMELL | INTENTIONAL |
| 139 | `typescript:S5693` | HTTP request content length should be limited | VULNERABILITY | RESPONSIBLE |
| 140 | `typescript:S6438` | Comments inside JSX expressions should be enclosed in curly braces | BUG | INTENTIONAL |
| 141 | `typescript:S6439` | React components should not render non-boolean condition values | BUG | INTENTIONAL |
| 142 | `typescript:S6557` | Ends of strings should be checked with "startsWith()" and "endsWith()" | CODE_SMELL | INTENTIONAL |
| 143 | `typescript:S6679` | "Number.isNaN()" should be used to check for "NaN" value | CODE_SMELL | CONSISTENT |
| 144 | `typescript:S6435` | React "render" functions should return a value | BUG | INTENTIONAL |
| 145 | `typescript:S122` | Statements should be on separate lines | CODE_SMELL | CONSISTENT |
| 146 | `typescript:S2077` | SQL queries should not be dynamically formatted | VULNERABILITY | INTENTIONAL |
| 147 | `typescript:S6319` | SageMaker notebook instances should be encrypted at rest | VULNERABILITY | RESPONSIBLE |
| 148 | `typescript:S6550` | All enum members should be literals | CODE_SMELL | INTENTIONAL |
| 149 | `typescript:S6671` | Literals should not be used for promise rejection | CODE_SMELL | CONSISTENT |
| 150 | `typescript:S6676` | Calls to ".call()" and ".apply()" methods should not be redundant | CODE_SMELL | CONSISTENT |
| 151 | `typescript:S6766` | JSX special characters should be escaped | CODE_SMELL | INTENTIONAL |
| 152 | `typescript:S6790` | String references should not be used | CODE_SMELL | CONSISTENT |
| 153 | `typescript:S6791` | React legacy lifecycle methods should not be used | CODE_SMELL | CONSISTENT |
| 154 | `typescript:S6793` | ARIA properties in DOM elements should have valid values | CODE_SMELL | INTENTIONAL |
| 155 | `typescript:S7734` | Default imports and exports should use the dedicated syntax | CODE_SMELL | CONSISTENT |
| 156 | `typescript:S7760` | Default parameters should be used instead of reassigning parameters with literal fallback values | CODE_SMELL | INTENTIONAL |
| 157 | `typescript:S7762` | DOM nodes should be removed using "remove()" instead of "removeChild()" | CODE_SMELL | INTENTIONAL |
| 158 | `typescript:S7737` | Objects should not be used as default parameters | CODE_SMELL | INTENTIONAL |
| 159 | `typescript:S6523` | Optional chaining should not be used if returning "undefined" throws an error | BUG | INTENTIONAL |
| 160 | `typescript:S6763` | "shouldComponentUpdate" should not be defined when extending "React.PureComponent" | CODE_SMELL | INTENTIONAL |
| 161 | `typescript:S7733` | HTTP GET and HEAD requests should not include a request body | BUG | INTENTIONAL |
| 162 | `typescript:S6522` | Import variables should not be reassigned | CODE_SMELL | INTENTIONAL |
| 163 | `typescript:S6535` | Unnecessary character escapes should be removed | CODE_SMELL | INTENTIONAL |
| 164 | `typescript:S6643` | Prototypes of builtin objects should not be modified | CODE_SMELL | INTENTIONAL |
| 165 | `typescript:S6657` | Octal escape sequences should not be used | CODE_SMELL | CONSISTENT |
| 166 | `typescript:S6761` | "children" and "dangerouslySetInnerHTML" should not be used together | BUG | ADAPTABLE |
| 167 | `typescript:S7739` | Objects should not have a "then" property | BUG | INTENTIONAL |
| 168 | `typescript:S7742` | Polyfills should not be used when native support is available in target environments | CODE_SMELL | INTENTIONAL |
| 169 | `typescript:S6534` | Numbers should not lose precision | BUG | INTENTIONAL |
| 170 | `typescript:S6772` | Spacing between inline elements should be explicit | CODE_SMELL | CONSISTENT |
| 171 | `typescript:S4043` | Array-mutating methods should not be used misleadingly | CODE_SMELL | INTENTIONAL |
| 172 | `typescript:S4165` | Assignments should not be redundant | CODE_SMELL | INTENTIONAL |
| 173 | `typescript:S5254` | HTML elements should have a valid language attribute | CODE_SMELL | INTENTIONAL |
| 174 | `typescript:S5256` | Tables should have headers | BUG | INTENTIONAL |
| 175 | `typescript:S5257` | HTML "<table>" should not be used for layout purposes | CODE_SMELL | INTENTIONAL |
| 176 | `typescript:S6477` | JSX list components should have a key property | CODE_SMELL | INTENTIONAL |
| 177 | `typescript:S6479` | JSX list components should not use array indexes as key | CODE_SMELL | INTENTIONAL |
| 178 | `typescript:S6583` | Enum members should not mix value types | CODE_SMELL | INTENTIONAL |
| 179 | `typescript:S7790` | Templates should not be constructed dynamically | VULNERABILITY | INTENTIONAL |
| 180 | `typescript:S6351` | Regular expressions with the global flag should be used with caution | BUG | INTENTIONAL |
| 181 | `typescript:S6478` | React components should not be nested | CODE_SMELL | INTENTIONAL |
| 182 | `typescript:S6569` | Unnecessary type constraints should be removed | CODE_SMELL | INTENTIONAL |
| 183 | `typescript:S6590` | "as const" assertions should be preferred | CODE_SMELL | INTENTIONAL |
| 184 | `typescript:S4144` | Functions should not have identical implementations | CODE_SMELL | ADAPTABLE |
| 185 | `typescript:S6326` | Regular expressions should not contain multiple spaces | CODE_SMELL | INTENTIONAL |
| 186 | `typescript:S6328` | Replacement strings should reference existing regular expression groups | BUG | INTENTIONAL |
| 187 | `typescript:S6443` | React state setter function should not be called with its matching state variable | BUG | INTENTIONAL |
| 188 | `typescript:S7775` | Use "RegExp.test()" instead of "String.match()" or "RegExp.exec()" when only checking for pattern existence | CODE_SMELL | INTENTIONAL |
| 189 | `typescript:S7776` | Arrays used only for existence checks should be Sets | CODE_SMELL | INTENTIONAL |
| 190 | `typescript:S4140` | Sparse arrays should not be created with extra commas | CODE_SMELL | INTENTIONAL |
| 191 | `typescript:S6324` | Regular expressions should not contain control characters | BUG | INTENTIONAL |
| 192 | `typescript:S6440` | React Hooks should be properly called | BUG | INTENTIONAL |
| 193 | `typescript:S6441` | Unused methods of React components should be removed | CODE_SMELL | INTENTIONAL |
| 194 | `typescript:S6442` | React's useState hook should not be used directly in the render function or body of a component | BUG | INTENTIONAL |
| 195 | `typescript:S7772` | Node.js built-in modules should be imported using the "node:" protocol | CODE_SMELL | CONSISTENT |
| 196 | `typescript:S7773` | Number static methods and properties should be preferred over global equivalents | CODE_SMELL | CONSISTENT |
| 197 | `typescript:S7785` | Top-level await should be preferred over promise chains and async wrappers | CODE_SMELL | CONSISTENT |
| 198 | `typescript:S5247` | Auto-escaping in HTML template engines should not be disabled | VULNERABILITY | INTENTIONAL |
| 199 | `typescript:S6578` | Enum values should be unique | CODE_SMELL | INTENTIONAL |
| 200 | `typescript:S4030` | Collection contents should be used | CODE_SMELL | INTENTIONAL |
| 201 | `typescript:S5122` | Cross-Origin Resource Sharing (CORS) policy should be restricted to trusted origins | VULNERABILITY | INTENTIONAL |
| 202 | `typescript:S6330` | SQS queues should be encrypted | VULNERABILITY | RESPONSIBLE |
| 203 | `typescript:S6331` | Regular expressions should not contain empty groups | CODE_SMELL | INTENTIONAL |
| 204 | `typescript:S6332` | Amazon EFS file systems should be encrypted | VULNERABILITY | RESPONSIBLE |
| 205 | `typescript:S6572` | Enum member values should be either all initialized or none | CODE_SMELL | INTENTIONAL |
| 206 | `typescript:S5976` | Similar tests should be grouped in a single Parameterized test | CODE_SMELL | CONSISTENT |
| 207 | `typescript:S1244` | Floating point numbers should not be tested for equality | BUG | INTENTIONAL |
| 208 | `typescript:S8907` | Native APIs should be preferred over Lodash and Underscore.js methods | CODE_SMELL | CONSISTENT |
| 209 | `typescript:S9011` | "<button>" elements should have an explicit "type" attribute | CODE_SMELL | INTENTIONAL |
| 210 | `typescript:S9012` | Snapshots should not be generated inside Testing Library async utilities | BUG | INTENTIONAL |
| 211 | `typescript:S9019` | Vue refs should not be used as operands | BUG | INTENTIONAL |
| 212 | `typescript:S9020` | Use "find*" to query Testing Library elements that may not be available yet | CODE_SMELL | CONSISTENT |
| 213 | `typescript:S9025` | Asynchronous actions should not be used in Vue computed properties | BUG | INTENTIONAL |
| 214 | `typescript:S9026` | Promises returned by Testing Library async queries should be handled | BUG | INTENTIONAL |
| 215 | `typescript:S9027` | Testing Library queries should match presence assertions | CODE_SMELL | CONSISTENT |
| 216 | `typescript:S2925` | Fixed waits should not be used in tests | CODE_SMELL | INTENTIONAL |
| 217 | `typescript:S5914` | Assertions should not be trivially true | CODE_SMELL | INTENTIONAL |
| 218 | `typescript:S8441` | Static Assets should not serve session cookies | VULNERABILITY | RESPONSIBLE |
| 219 | `typescript:S8780` | Async test assertions should be awaited or returned | BUG | INTENTIONAL |
| 220 | `typescript:S8781` | Test and suite titles should not be empty or whitespace-only | CODE_SMELL | INTENTIONAL |
| 221 | `typescript:S8782` | Lifecycle hooks should not be interleaved with test cases or nested suites | CODE_SMELL | INTENTIONAL |
| 222 | `typescript:S8783` | Forced browser interactions should not bypass actionability checks | CODE_SMELL | INTENTIONAL |
| 223 | `typescript:S8784` | Assertions should be placed inside test cases or hooks | CODE_SMELL | CONSISTENT |
| 224 | `typescript:S8785` | Tests should not be registered asynchronously in suite callbacks | BUG | INTENTIONAL |
| 225 | `typescript:S8786` | Regular expressions should not cause non-linear backtracking | CODE_SMELL | INTENTIONAL |
| 226 | `typescript:S8951` | Vue component props should not be mutated directly | CODE_SMELL | INTENTIONAL |
| 227 | `typescript:S8959` | UI test debug commands should not be committed to version control | BUG | INTENTIONAL |
| 228 | `typescript:S8960` | Test and hook callbacks should use a single completion style | BUG | INTENTIONAL |
| 229 | `typescript:S8961` | Vue component events should be explicitly declared | CODE_SMELL | INTENTIONAL |
| 230 | `typescript:S8754` | Test titles should be unique within the same suite | CODE_SMELL | INTENTIONAL |
| 231 | `typescript:S8980` | React Testing Library calls should not be wrapped in "act()" | CODE_SMELL | CONSISTENT |
| 232 | `typescript:S8981` | Regular expressions used in Testing Library queries should not have the global flag | CODE_SMELL | CONSISTENT |
| 233 | `typescript:S8985` | Side effects should not be performed inside "waitFor" callbacks | BUG | INTENTIONAL |
| 234 | `typescript:S8987` | "v-if" and "v-for" should not be used on the same element | CODE_SMELL | INTENTIONAL |
| 235 | `typescript:S8988` | Side effects should not be performed inside Vue computed properties | BUG | INTENTIONAL |
| 236 | `tssecurity:S5144` | Server-side requests should not be vulnerable to forging attacks | VULNERABILITY | INTENTIONAL |
| 237 | `tssecurity:S7044` | Server-side requests should not be vulnerable to traversing attacks | VULNERABILITY | INTENTIONAL |
| 238 | `tssecurity:S6350` | System command arguments constructed from user input should be validated | VULNERABILITY | INTENTIONAL |
| 239 | `tssecurity:S6287` | Applications should not create session cookies from untrusted input | VULNERABILITY | INTENTIONAL |
| 240 | `tssecurity:S6547` | Environment variables should not be defined from untrusted input | VULNERABILITY | RESPONSIBLE |
| 241 | `tssecurity:S6549` | Accessing files should not lead to filesystem oracle attacks | VULNERABILITY | RESPONSIBLE |
| 242 | `tssecurity:S6641` | Connection strings should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 243 | `tssecurity:S8378` | DOM XPath queries should not be vulnerable to injection attacks | VULNERABILITY | RESPONSIBLE |
| 244 | `tssecurity:S8466` | LLM inference scores should not be leaked | VULNERABILITY | RESPONSIBLE |
| 245 | `tssecurity:S8703` | Agentic workflows should not be vulnerable to server-side request forgery | VULNERABILITY | INTENTIONAL |
| 246 | `tssecurity:S8706` | Agentic workflows should not be vulnerable to connection string injection | VULNERABILITY | INTENTIONAL |
| 247 | `typescript:S1291` | Track uses of "NOSONAR" comments | CODE_SMELL | INTENTIONAL |
| 248 | `typescript:S6627` | Users should not use internal APIs | CODE_SMELL | ADAPTABLE |
| 249 | `typescript:S3513` | "arguments" should not be accessed directly | CODE_SMELL | INTENTIONAL |
| 250 | `typescript:S6564` | Redundant type aliases should not be used | CODE_SMELL | INTENTIONAL |
| 251 | `typescript:S3723` | Trailing commas should be used | CODE_SMELL | CONSISTENT |
| 252 | `typescript:S5868` | Unicode Grapheme Clusters should be avoided inside regex character classes | BUG | INTENTIONAL |
| 253 | `typescript:S1066` | Mergeable "if" statements should be combined | CODE_SMELL | INTENTIONAL |
| 254 | `typescript:S1110` | Redundant pairs of parentheses should be removed | CODE_SMELL | INTENTIONAL |
| 255 | `typescript:S1172` | Unused function parameters should be removed | CODE_SMELL | INTENTIONAL |
| 256 | `typescript:S2260` | JavaScript parser failure | CODE_SMELL | CONSISTENT |
| 257 | `typescript:S3003` | Comparison operators should not be used with strings | CODE_SMELL | INTENTIONAL |
| 258 | `typescript:S4328` | Dependencies should be explicit | CODE_SMELL | INTENTIONAL |
| 259 | `typescript:S1154` | Results of operations on strings should not be ignored | BUG | CONSISTENT |
| 260 | `typescript:S2123` | Values should not be uselessly incremented | BUG | INTENTIONAL |
| 261 | `typescript:S4798` | Optional boolean parameters should have default value | CODE_SMELL | ADAPTABLE |
| 262 | `typescript:S1535` | "for...in" loops should filter properties before acting on them | BUG | CONSISTENT |
| 263 | `typescript:S2757` | Non-existent operators '=+', '=-' and '=!' should not be used | BUG | INTENTIONAL |
| 264 | `typescript:S124` | Track comments matching a regular expression | CODE_SMELL | CONSISTENT |
| 265 | `typescript:S138` | Functions should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 266 | `typescript:S3923` | All branches in a conditional structure should not have exactly the same implementation | BUG | INTENTIONAL |
| 267 | `typescript:S3981` | Collection size and array length comparisons should make sense | BUG | INTENTIONAL |
| 268 | `typescript:S6019` | Reluctant quantifiers in regular expressions should be followed by an expression that can't match the empty string | CODE_SMELL | INTENTIONAL |
| 269 | `typescript:S6035` | Single-character alternations in regular expressions should be replaced with character classes | CODE_SMELL | INTENTIONAL |
| 270 | `typescript:S104` | Files should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 271 | `typescript:S4139` | "for in" should not be used with iterables | CODE_SMELL | INTENTIONAL |
| 272 | `typescript:S6323` | Alternation in regular expressions should not contain empty alternatives | BUG | INTENTIONAL |
| 273 | `typescript:S4143` | Collection elements should not be replaced unconditionally | BUG | INTENTIONAL |

---

## 4. Key TypeScript Best Practices

### 3.1. Avoid Prototype Pollution (`typescript:S6324`)
- Never merge untrusted input directly into object prototypes without validation:
  ```typescript
  // Compliant: Map or Object.create(null)
  const safeMap = new Map<string, unknown>();
  ```

### 3.2. Strict Promise & Async Handling (`typescript:S4326`, `typescript:S6544`)
- Always handle rejected promises and avoid dangling async executions:
  ```typescript
  // Compliant
  await Promise.allSettled(tasks);
  ```

### 3.3. Prevent ReDoS (`typescript:S2631`, `typescript:S5852`)
- Avoid nested quantifiers `(a+)+` or catastrophic backtracking patterns in regular expressions.
