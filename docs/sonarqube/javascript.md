# JavaScript SonarQube Coding Standards (Full Catalog)

This document contains the complete and exhaustive list of all **Blocker and High** SonarQube rules (total **142 rules**) for **JavaScript** development at Central Retail.

---

## 1. Summary Overview

| Language | Total Rules | Blocker & High Rules | Medium Rules | Total Cataloged |
|---|---|---|---|---|
| **JavaScript (`js`)** | 500+ | **142** (42 Blocker, 100 High) | **272** | **414 Rules** (Blocker + High + Medium) |

---

## 2. All 142 JavaScript Blocker & High Rules

| STT | Rule Key | Rule Name | Type | Impact/Category |
|---|---|---|---|---|
| 1 | `jsarchitecture:S7788` | Relationships should align with the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 2 | `jsarchitecture:S7789` | Files should be located according to the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 3 | `jsarchitecture:S8134` | Forbidden relationships should be removed to solve tangles as directed by the project's architect | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 4 | `jsarchitecture:S8464` | Intended architecture components should be implemented | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 5 | `jsarchitecture:S8483` | Architecture directive to rename a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 6 | `jsarchitecture:S8484` | Architecture directive to move a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 7 | `jsarchitecture:S8487` | Relationships should align with the interface design of the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 8 | `jssecurity:S2076` | OS commands should not be vulnerable to command injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 9 | `jssecurity:S2631` | Regular expressions should not be vulnerable to Denial of Service attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 10 | `jssecurity:S3649` | Database queries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 11 | `jssecurity:S5131` | Endpoints should not be vulnerable to reflected cross-site scripting (XSS) attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 12 | `jssecurity:S5146` | HTTP request redirections should not be open to forging attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 13 | `jssecurity:S5147` | NoSQL operations should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 14 | `jssecurity:S5334` | Dynamic code execution should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 15 | `jssecurity:S5696` | DOM updates should not lead to cross-site scripting (XSS) attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 16 | `jssecurity:S6105` | DOM updates should not lead to open redirect vulnerabilities | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 17 | `jssecurity:S2083` | I/O function calls should not be vulnerable to path injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 18 | `jssecurity:S6096` | Extracting archives should not lead to zip slip vulnerabilities | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 19 | `jssecurity:S2078` | LDAP queries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 20 | `jssecurity:S4684` | Database Operations should not be vulnerable to mass assignment | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 21 | `jssecurity:S5335` | Imports should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 22 | `jssecurity:S5496` | Server-side templates should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 23 | `jssecurity:S6109` | Objects should not be vulnerable to Prototype Pollution attacks | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 24 | `jssecurity:S8387` | Inter-process communication should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 25 | `jssecurity:S8480` | Streaming connections should not be vulnerable to hijacking attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 26 | `jssecurity:S8689` | Confidential data should not be logged | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 27 | `jssecurity:S8690` | Confidential data should not be sent in HTTP GET parameters | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 28 | `jssecurity:S8691` | Confidential data should not be indexed into AI pipelines | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 29 | `jssecurity:S8701` | Agentic workflows should not be vulnerable to command injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 30 | `jssecurity:S8702` | Agentic workflows should not be vulnerable to SQL injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 31 | `jssecurity:S8704` | Agentic workflows should not be vulnerable to code injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 32 | `jssecurity:S8705` | Agentic workflows should not be vulnerable to argument injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 33 | `jssecurity:S8707` | Agentic workflows should not be vulnerable to path injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 34 | `jssecurity:S2091` | XPath expressions should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 35 | `jssecurity:S8475` | Browser storage should not be poisoned | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 36 | `jssecurity:S8476` | Client-side requests should not be vulnerable to forging attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 37 | `jssecurity:S8477` | Client-side database connections should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 38 | `jssecurity:S8478` | CSS should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 39 | `jssecurity:S8678` | Confidential data should not be sent to a remote LLM | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 40 | `javascript:S3796` | Callbacks of array methods should have return statements | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 41 | `javascript:S4524` | "default" clauses should be last | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 42 | `javascript:S5852` | Regular expressions should not cause catastrophic backtracking | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 43 | `javascript:S1143` | Jump statements should not occur in "finally" blocks | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 44 | `javascript:S2598` | File uploads should be restricted | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 45 | `javascript:S3776` | Cognitive Complexity of functions should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 46 | `javascript:S4502` | CSRF protections should not be disabled | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 47 | `javascript:S6958` | Literals should not be used as functions | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 48 | `javascript:S2699` | Tests should include assertions | CODE_SMELL | MAINTAINABILITY:BLOCKER / ADAPTABLE |
| 49 | `javascript:S3785` | "in" should not be used with primitive types | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 50 | `javascript:S3353` | Unchanged variables should be marked as "const" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 51 | `javascript:S5659` | JWT should be signed and verified with strong cipher algorithms | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 52 | `javascript:S6861` | Mutable variables should not be exported | CODE_SMELL | MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / ADAPTABLE |
| 53 | `javascript:S1186` | Functions should not be empty | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 54 | `javascript:S5542` | Encryption algorithms should be used with secure mode and padding scheme | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 55 | `javascript:S5547` | Cipher algorithms should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 56 | `javascript:S7724` | ESLint disable comments should specify which rules to disable | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 57 | `javascript:S7725` | Getters and setters should not recursively access the same property | BUG | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 58 | `javascript:S7727` | Function references should not be passed directly to iterator methods | BUG | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 59 | `javascript:S2004` | Functions should not be nested too deeply | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 60 | `javascript:S4423` | Weak SSL/TLS protocols should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 61 | `javascript:S4426` | Cryptographic keys should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 62 | `javascript:S5876` | A new session should be created during user authentication | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 63 | `javascript:S6859` | Imports should not use absolute paths | CODE_SMELL | RELIABILITY:LOW, MAINTAINABILITY:HIGH / ADAPTABLE |
| 64 | `javascript:S1539` | "strict" mode should be used with caution | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 65 | `javascript:S3834` | "new" operator should not be used with Symbol and BigInt | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 66 | `javascript:S4790` | Weak hashing algorithms should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 67 | `javascript:S5527` | Server hostnames should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 68 | `javascript:S930` | Function calls should not pass extra arguments | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 69 | `javascript:S2871` | "Array.prototype.sort()" and "Array.prototype.toSorted()" should use a compare function | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 70 | `javascript:S1527` | Future reserved words should not be used as identifiers | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 71 | `javascript:S1994` | "for" loop increment clauses should modify the loops' counters | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 72 | `javascript:S2755` | XML parsers should not be vulnerable to XXE attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 73 | `javascript:S2970` | Assertions should be complete | CODE_SMELL | MAINTAINABILITY:BLOCKER / ADAPTABLE |
| 74 | `javascript:S3812` | Parentheses should be used when negating "in" and "instanceof" operations | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 75 | `javascript:S3827` | Variables should be defined before being used | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 76 | `javascript:S7059` | Constructors should not contain asynchronous operations | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / ADAPTABLE |
| 77 | `javascript:S1523` | Dynamic code execution should not use user-controlled data | VULNERABILITY | SECURITY:HIGH, MAINTAINABILITY:LOW / RESPONSIBLE |
| 78 | `javascript:S3516` | Function returns should not be invariant | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 79 | `javascript:S1314` | Octal values should not be used | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 80 | `javascript:S2430` | Constructor names should start with an upper case letter | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 81 | `javascript:S3735` | "void" should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 82 | `javascript:S3854` | "super()" should be invoked appropriately | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 83 | `javascript:S3972` | Conditionals should start on new lines | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 84 | `javascript:S3504` | Variables should be declared with "let" or "const" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 85 | `javascript:S4830` | Server certificates should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 86 | `javascript:S6265` | S3 buckets should not grant access to all users or authenticated users | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 87 | `javascript:S6268` | Angular built-in sanitization should not be disabled | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 88 | `javascript:S2703` | Variables should be declared explicitly | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 89 | `javascript:S6270` | AWS resource-based policies should not grant public access | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 90 | `javascript:S128` | Switch cases should end with an unconditional "break" statement | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 91 | `javascript:S131` | "switch" statements should have "default" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 92 | `javascript:S134` | Control flow statements "if", "for", "while", "switch" and "try" should not be nested too deeply | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 93 | `javascript:S2819` | Origins should be verified during cross-origin communications | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 94 | `javascript:S6079` | Tests should not execute any code after "done()" is called | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 95 | `javascript:S6281` | Amazon S3 bucket public access should be fully blocked | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 96 | `javascript:S2817` | Web SQL databases should not be used | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 97 | `javascript:S6304` | IAM policies should not grant access to all account resources | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 98 | `javascript:S4123` | "await" should only be used with promises | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 99 | `javascript:S2187` | Test files should contain at least one test case | CODE_SMELL | MAINTAINABILITY:BLOCKER / ADAPTABLE |
| 100 | `javascript:S2189` | Loops should not be infinite | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 101 | `javascript:S4125` | "typeof" expressions should only be compared to valid values | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 102 | `javascript:S6302` | Policies should not grant all privileges | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 103 | `javascript:S7639` | Wallet phrases should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 104 | `javascript:S121` | Control structures should use curly braces | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 105 | `javascript:S6317` | AWS IAM policies should limit the scope of permissions given | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 106 | `javascript:S6437` | Credentials should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 107 | `javascript:S7767` | Bitwise operators should not be used to truncate numbers | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 108 | `javascript:S7768` | Modern DOM manipulation methods should be used instead of legacy alternatives | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 109 | `javascript:S7761` | Data attributes should be accessed using ".dataset" | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 110 | `javascript:S1192` | String literals should not be duplicated | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 111 | `javascript:S5443` | Temporary files should not be created in publicly writable directories | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 112 | `javascript:S7739` | Objects should not have a "then" property | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 113 | `javascript:S7746` | Promise.resolve() and Promise.reject() should not be used in async functions or promise callbacks | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 114 | `javascript:S6418` | Secrets should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 115 | `javascript:S7740` | Variables should not be assigned the value of "this" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 116 | `javascript:S5260` | Table cells should reference their headers | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 117 | `javascript:S6329` | Public network access to cloud resources should be disabled | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 118 | `javascript:S7774` | Methods should be accessed from prototypes, not instances | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 119 | `javascript:S888` | Equality operators should not be used in "for" loop termination conditions | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 120 | `javascript:S6333` | AWS API Gateway should require authentication | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 121 | `javascript:S4275` | Getters and setters should access the expected fields | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 122 | `javascript:S7783` | "trimLeft()" and "trimRight()" should be replaced with "trimStart()" and "trimEnd()" | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 123 | `javascript:S5845` | Assertions comparing incompatible types should not be made | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 124 | `javascript:S8932` | Lodash and Underscore.js `memoize` calls on functions with multiple parameters should use an explicit cache key function | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 125 | `javascript:S8479` | DOMPurify configuration should not be bypassable | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 126 | `javascript:S8780` | Async test assertions should be awaited or returned | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 127 | `javascript:S8967` | Inline snapshots should not contain interpolations | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 128 | `javascript:S8968` | Tests should be skipped explicitly | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 129 | `javascript:S8982` | HTML elements with v-for should have a :key attribute | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 130 | `javascript:S8984` | Vue v-for directives should be valid | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 131 | `javascript:S8990` | Promises should not be passed to "fireEvent" | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 132 | `javascript:S1219` | "switch" statements should not contain non-case labels | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 133 | `javascript:S1451` | Track lack of copyright and license headers | CODE_SMELL | MAINTAINABILITY:BLOCKER / RESPONSIBLE |
| 134 | `javascript:S1526` | Variables declared with "var" should be declared before they are used | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 135 | `javascript:S5856` | Regular expressions should be syntactically valid | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 136 | `javascript:S2208` | Wildcard imports should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 137 | `javascript:S1067` | Expressions should not be too complex | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 138 | `javascript:S1541` | Cyclomatic Complexity of functions should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 139 | `javascript:S3525` | Class methods should be used instead of "prototype" assignments | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 140 | `javascript:S3973` | A conditionally executed single line should be denoted by indentation | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 141 | `javascript:S126` | "if ... else if" constructs should end with "else" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 142 | `javascript:S1821` | "switch" statements should not be nested | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |

---

---

## 3. All 272 JavaScript Medium Rules (Impact Severity = MEDIUM)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|---|---|---|---|---|
| 1 | `jssecurity:S5144` | Server-side requests should not be vulnerable to forging attacks | VULNERABILITY | INTENTIONAL |
| 2 | `jssecurity:S7044` | Server-side requests should not be vulnerable to traversing attacks | VULNERABILITY | INTENTIONAL |
| 3 | `jssecurity:S6350` | System command arguments constructed from user input should be validated | VULNERABILITY | INTENTIONAL |
| 4 | `jssecurity:S6287` | Applications should not create session cookies from untrusted input | VULNERABILITY | INTENTIONAL |
| 5 | `jssecurity:S6547` | Environment variables should not be defined from untrusted input | VULNERABILITY | RESPONSIBLE |
| 6 | `jssecurity:S6549` | Accessing files should not lead to filesystem oracle attacks | VULNERABILITY | RESPONSIBLE |
| 7 | `jssecurity:S6641` | Connection strings should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 8 | `jssecurity:S8378` | DOM XPath queries should not be vulnerable to injection attacks | VULNERABILITY | RESPONSIBLE |
| 9 | `jssecurity:S8703` | Agentic workflows should not be vulnerable to server-side request forgery | VULNERABILITY | INTENTIONAL |
| 10 | `jssecurity:S8706` | Agentic workflows should not be vulnerable to connection string injection | VULNERABILITY | INTENTIONAL |
| 11 | `jssecurity:S8466` | LLM inference scores should not be leaked | VULNERABILITY | RESPONSIBLE |
| 12 | `javascript:S6821` | DOM elements with ARIA roles should have a valid non-abstract role | CODE_SMELL | INTENTIONAL |
| 13 | `javascript:S1134` | Track uses of "FIXME" tags | CODE_SMELL | INTENTIONAL |
| 14 | `javascript:S2589` | Boolean expressions should not be gratuitous | CODE_SMELL | INTENTIONAL |
| 15 | `javascript:S3799` | Destructuring patterns should not be empty | BUG | INTENTIONAL |
| 16 | `javascript:S5850` | Alternatives in regular expressions should be grouped when used with anchors | BUG | INTENTIONAL |
| 17 | `javascript:S5973` | Tests should be stable | CODE_SMELL | ADAPTABLE |
| 18 | `javascript:S6822` | No redundant ARIA role | CODE_SMELL | CONSISTENT |
| 19 | `javascript:S6823` | DOM elements with the `aria-activedescendant` property should be accessible via the tab key | CODE_SMELL | INTENTIONAL |
| 20 | `javascript:S6824` | No ARIA role or property for unsupported DOM elements | CODE_SMELL | CONSISTENT |
| 21 | `javascript:S6825` | Focusable elements should not have "aria-hidden" attribute | CODE_SMELL | CONSISTENT |
| 22 | `javascript:S2234` | Parameters should be passed in the correct order | CODE_SMELL | INTENTIONAL |
| 23 | `javascript:S3686` | Functions should be called consistently with or without "new" | CODE_SMELL | INTENTIONAL |
| 24 | `javascript:S5860` | Names of regular expressions named groups should be used | CODE_SMELL | INTENTIONAL |
| 25 | `javascript:S5863` | Assertions should not be given twice the same argument | BUG | INTENTIONAL |
| 26 | `javascript:S5869` | Character classes in regular expressions should not contain the same character twice | CODE_SMELL | INTENTIONAL |
| 27 | `javascript:S6836` | "case" and "default" clauses should not contain lexical declarations | CODE_SMELL | CONSISTENT |
| 28 | `javascript:S881` | Increment (++) and decrement (--) operators should not be used in a method call or mixed with other operators in an expression | CODE_SMELL | INTENTIONAL |
| 29 | `javascript:S1119` | Labels should not be used | CODE_SMELL | CONSISTENT |
| 30 | `javascript:S2201` | Return values from functions without side effects should not be ignored | BUG | INTENTIONAL |
| 31 | `javascript:S2681` | Multiline blocks should be enclosed in curly braces | CODE_SMELL | CONSISTENT |
| 32 | `javascript:S2685` | "arguments.caller" and "arguments.callee" should not be used | CODE_SMELL | CONSISTENT |
| 33 | `javascript:S2688` | "NaN" should not be used in comparisons | BUG | INTENTIONAL |
| 34 | `javascript:S3531` | Generators should explicitly "yield" a value | BUG | INTENTIONAL |
| 35 | `javascript:S4624` | Template literals should not be nested | CODE_SMELL | INTENTIONAL |
| 36 | `javascript:S6807` | DOM elements with ARIA roles should have the required properties | CODE_SMELL | CONSISTENT |
| 37 | `javascript:S6959` | "Array.reduce()" calls should include an initial value | BUG | CONSISTENT |
| 38 | `javascript:S878` | Comma operator should not be used | CODE_SMELL | INTENTIONAL |
| 39 | `javascript:S1117` | Variables should not be shadowed | CODE_SMELL | INTENTIONAL |
| 40 | `javascript:S1479` | "switch" statements should not have too many "case" clauses | CODE_SMELL | ADAPTABLE |
| 41 | `javascript:S3415` | Assertion arguments should be passed in the correct order | CODE_SMELL | INTENTIONAL |
| 42 | `javascript:S5843` | Regular expressions should not be too complicated | CODE_SMELL | INTENTIONAL |
| 43 | `javascript:S5958` | Tests should check which exception is thrown | CODE_SMELL | ADAPTABLE |
| 44 | `javascript:S6811` | DOM elements with ARIA role should only have supported properties | CODE_SMELL | CONSISTENT |
| 45 | `javascript:S1121` | Assignments should not be made from within sub-expressions | CODE_SMELL | INTENTIONAL |
| 46 | `javascript:S2692` | "indexOf" checks should not be for positive numbers | CODE_SMELL | INTENTIONAL |
| 47 | `javascript:S3358` | Ternary operators should not be nested | CODE_SMELL | INTENTIONAL |
| 48 | `javascript:S3782` | Arguments to built-in functions should match documented types | CODE_SMELL | INTENTIONAL |
| 49 | `javascript:S3786` | Template literal placeholder syntax should not be used in regular strings | BUG | INTENTIONAL |
| 50 | `javascript:S4634` | Shorthand promises should be used | CODE_SMELL | INTENTIONAL |
| 51 | `javascript:S5604` | Sensitive permissions should not be requested unnecessarily | VULNERABILITY | INTENTIONAL |
| 52 | `javascript:S6819` | Prefer tag over ARIA role | CODE_SMELL | CONSISTENT |
| 53 | `javascript:S6746` | In React "this.state" should not be mutated directly | CODE_SMELL | INTENTIONAL |
| 54 | `javascript:S6747` | JSX elements should not use unknown properties and attributes | CODE_SMELL | INTENTIONAL |
| 55 | `javascript:S6748` | React "children" should not be passed as prop | CODE_SMELL | INTENTIONAL |
| 56 | `javascript:S6861` | Mutable variables should not be exported | CODE_SMELL | ADAPTABLE |
| 57 | `javascript:S1068` | Unused private class members should be removed | CODE_SMELL | INTENTIONAL |
| 58 | `javascript:S6756` | "setState" should use a callback when referencing the previous state | BUG | INTENTIONAL |
| 59 | `javascript:S6757` | "this" should not be used in functional components | BUG | INTENTIONAL |
| 60 | `javascript:S7721` | Functions should be moved to the highest possible scope | CODE_SMELL | INTENTIONAL |
| 61 | `javascript:S2392` | Variables should be used in the blocks where they are declared | CODE_SMELL | INTENTIONAL |
| 62 | `javascript:S6638` | Binary expressions should not always return the same value | BUG | INTENTIONAL |
| 63 | `javascript:S6750` | The return value of "ReactDOM.render" should not be used | CODE_SMELL | INTENTIONAL |
| 64 | `javascript:S7729` | Array method callbacks should not use the "thisArg" parameter | CODE_SMELL | INTENTIONAL |
| 65 | `javascript:S2245` | Pseudorandom number generators (PRNGs) should not be used in security contexts | VULNERABILITY | RESPONSIBLE |
| 66 | `javascript:S3579` | Array indexes should be numeric | CODE_SMELL | INTENTIONAL |
| 67 | `javascript:S3696` | Literals should not be thrown | CODE_SMELL | CONSISTENT |
| 68 | `javascript:S3699` | The return value of void functions should not be used | BUG | INTENTIONAL |
| 69 | `javascript:S6840` | DOM elements should use the "autocomplete" attribute correctly | CODE_SMELL | CONSISTENT |
| 70 | `javascript:S6843` | Interactive DOM elements should not have non-interactive ARIA roles | CODE_SMELL | CONSISTENT |
| 71 | `javascript:S6844` | Anchor tags should not be used as buttons | CODE_SMELL | CONSISTENT |
| 72 | `javascript:S6845` | Non-interactive DOM elements should not have the `tabindex` attribute | CODE_SMELL | CONSISTENT |
| 73 | `javascript:S6846` | DOM elements should not use the "accesskey" property | CODE_SMELL | CONSISTENT |
| 74 | `javascript:S6841` | "tabIndex" values should be 0 or -1 | CODE_SMELL | CONSISTENT |
| 75 | `javascript:S2137` | Special identifiers should not be bound or assigned | BUG | CONSISTENT |
| 76 | `javascript:S2259` | Properties of variables with "null" or "undefined" values should not be accessed | BUG | INTENTIONAL |
| 77 | `javascript:S2376` | Property getters and setters should come in pairs | CODE_SMELL | INTENTIONAL |
| 78 | `javascript:S6842` | Non-interactive DOM elements should not have interactive ARIA roles | CODE_SMELL | CONSISTENT |
| 79 | `javascript:S6847` | Non-interactive elements shouldn't have event handlers | CODE_SMELL | CONSISTENT |
| 80 | `javascript:S6848` | Non-interactive DOM elements should not have an interactive handler | CODE_SMELL | CONSISTENT |
| 81 | `javascript:S6850` | Heading elements should have accessible content | CODE_SMELL | CONSISTENT |
| 82 | `javascript:S6851` | Images should have a non-redundant alternate description | CODE_SMELL | CONSISTENT |
| 83 | `javascript:S6852` | Elements with an interactive role should support focus | CODE_SMELL | CONSISTENT |
| 84 | `javascript:S6853` | Label elements should have a text label and an associated control | CODE_SMELL | INTENTIONAL |
| 85 | `javascript:S1534` | Member names should not be duplicated within a class or object literal | BUG | INTENTIONAL |
| 86 | `javascript:S1536` | Function argument names should be unique | BUG | INTENTIONAL |
| 87 | `javascript:S1656` | Variables should not be self-assigned | BUG | INTENTIONAL |
| 88 | `javascript:S1774` | The ternary operator should not be used | CODE_SMELL | CONSISTENT |
| 89 | `javascript:S2251` | A "for" loop update clause should move the counter in the right direction | BUG | INTENTIONAL |
| 90 | `javascript:S905` | Non-empty statements should change control flow or have at least one side-effect | BUG | INTENTIONAL |
| 91 | `javascript:S2639` | Empty character classes should not be used | BUG | INTENTIONAL |
| 92 | `javascript:S2870` | "delete" should not be used on arrays | CODE_SMELL | INTENTIONAL |
| 93 | `javascript:S2999` | "new" should only be used with functions and classes | BUG | INTENTIONAL |
| 94 | `javascript:S1515` | Functions should not be defined inside loops | CODE_SMELL | INTENTIONAL |
| 95 | `javascript:S1529` | Bitwise operators should not be used in boolean contexts | BUG | CONSISTENT |
| 96 | `javascript:S1751` | Loops with at most one iteration should be refactored | BUG | INTENTIONAL |
| 97 | `javascript:S1763` | All code should be reachable | BUG | INTENTIONAL |
| 98 | `javascript:S1764` | Identical expressions should not be used on both sides of a binary operator | BUG | INTENTIONAL |
| 99 | `javascript:S1788` | Function parameters with default values should be last | CODE_SMELL | ADAPTABLE |
| 100 | `javascript:S1871` | Two branches in a conditional structure should not have exactly the same implementation | CODE_SMELL | ADAPTABLE |
| 101 | `javascript:S2612` | File permissions should not be set to world-accessible values | VULNERABILITY | CONSISTENT |
| 102 | `javascript:S6080` | Disabling Mocha timeouts should be explicit | BUG | INTENTIONAL |
| 103 | `javascript:S2301` | Methods should not contain selector parameters | CODE_SMELL | ADAPTABLE |
| 104 | `javascript:S2424` | Built-in objects should not be overridden | BUG | INTENTIONAL |
| 105 | `javascript:S3523` | Function constructors should not be used | CODE_SMELL | CONSISTENT |
| 106 | `javascript:S3757` | Arithmetic operations should not result in "NaN" | CODE_SMELL | INTENTIONAL |
| 107 | `javascript:S4721` | OS commands should not be executed using a shell interpreter | VULNERABILITY | RESPONSIBLE |
| 108 | `javascript:S6092` | Chai assertions should have only one reason to succeed | CODE_SMELL | ADAPTABLE |
| 109 | `javascript:S7060` | Module should not import itself | CODE_SMELL | ADAPTABLE |
| 110 | `javascript:S1439` | Only "while", "do", "for" and "switch" statements should be labelled | CODE_SMELL | INTENTIONAL |
| 111 | `javascript:S2310` | Loop counters should not be assigned within the loop body | CODE_SMELL | INTENTIONAL |
| 112 | `javascript:S2432` | Setters should not return values | BUG | INTENTIONAL |
| 113 | `javascript:S3403` | Strict equality operators should not be used with dissimilar types | BUG | INTENTIONAL |
| 114 | `javascript:S3616` | Comma and logical OR operators should not be used in switch cases | BUG | INTENTIONAL |
| 115 | `javascript:S3760` | Arithmetic operators should only have numbers as operands | CODE_SMELL | INTENTIONAL |
| 116 | `javascript:S4619` | "in" should not be used on arrays | CODE_SMELL | INTENTIONAL |
| 117 | `javascript:S4822` | Promise rejections should not be caught by "try" blocks | BUG | INTENTIONAL |
| 118 | `javascript:S1440` | "===" and "!==" should be used instead of "==" and "!=" | CODE_SMELL | INTENTIONAL |
| 119 | `javascript:S1441` | Quotes for string literals should be used consistently | CODE_SMELL | CONSISTENT |
| 120 | `javascript:S3500` | "const" variables should not be reassigned | BUG | INTENTIONAL |
| 121 | `javascript:S3984` | Errors should not be created without being thrown | BUG | INTENTIONAL |
| 122 | `javascript:S1854` | Unused assignments should be removed | CODE_SMELL | INTENTIONAL |
| 123 | `javascript:S5042` | Expanding archive files should not be done without controlling resource consumption | CODE_SMELL | INTENTIONAL |
| 124 | `javascript:S6275` | EBS volumes should be encrypted | VULNERABILITY | RESPONSIBLE |
| 125 | `javascript:S6397` | Character classes in regular expressions should not contain only one character | CODE_SMELL | INTENTIONAL |
| 126 | `javascript:S6480` | Disallow `.bind()` and arrow functions in JSX props | CODE_SMELL | INTENTIONAL |
| 127 | `javascript:S6481` | React Context Provider values should have stable identities | CODE_SMELL | INTENTIONAL |
| 128 | `javascript:S6486` | JSX list components keys should match up between renders | CODE_SMELL | INTENTIONAL |
| 129 | `javascript:S125` | Sections of code should not be commented out | CODE_SMELL | INTENTIONAL |
| 130 | `javascript:S1862` | "if/else if" chains and "switch" cases should not have the same condition | BUG | INTENTIONAL |
| 131 | `javascript:S3800` | Functions should always return the same type | CODE_SMELL | INTENTIONAL |
| 132 | `javascript:S3801` | Functions should use "return" consistently | CODE_SMELL | INTENTIONAL |
| 133 | `javascript:S1607` | Tests should not be skipped without providing a reason | CODE_SMELL | ADAPTABLE |
| 134 | `javascript:S1848` | Objects should not be created to be dropped immediately without being used | BUG | INTENTIONAL |
| 135 | `javascript:S2814` | Variables and functions should not be redeclared | CODE_SMELL | INTENTIONAL |
| 136 | `javascript:S6426` | Exclusive tests should not be committed to version control | BUG | INTENTIONAL |
| 137 | `javascript:S6788` | React's "findDOMNode" should not be used | CODE_SMELL | CONSISTENT |
| 138 | `javascript:S6789` | React's "isMounted" should not be used | CODE_SMELL | CONSISTENT |
| 139 | `javascript:S7753` | "indexOf()" and "lastIndexOf()" should be used instead of "findIndex()" and "findLastIndex()" for simple equality searches | CODE_SMELL | INTENTIONAL |
| 140 | `javascript:S103` | Lines should not be too long | CODE_SMELL | CONSISTENT |
| 141 | `javascript:S2068` | Credentials should not be hard-coded | VULNERABILITY | RESPONSIBLE |
| 142 | `javascript:S5691` | Hidden files should not be served statically | VULNERABILITY | INTENTIONAL |
| 143 | `javascript:S6303` | Amazon RDS resources should be encrypted at rest | VULNERABILITY | RESPONSIBLE |
| 144 | `javascript:S6308` | OpenSearch domains should have encryption at rest enabled | VULNERABILITY | RESPONSIBLE |
| 145 | `javascript:S6544` | Promises should not be misused | BUG | INTENTIONAL |
| 146 | `javascript:S6660` | If statements should not be the only statement in else blocks | CODE_SMELL | CONSISTENT |
| 147 | `javascript:S6661` | Object spread syntax should be used instead of "Object.assign" | CODE_SMELL | CONSISTENT |
| 148 | `javascript:S6666` | Spread syntax should be used instead of "apply()" | CODE_SMELL | CONSISTENT |
| 149 | `javascript:S7750` | Array methods ".find()" and ".findLast()" should be preferred over ".filter()" for single element retrieval | CODE_SMELL | INTENTIONAL |
| 150 | `javascript:S7751` | Array flattening should use the native "flat()" method | CODE_SMELL | CONSISTENT |
| 151 | `javascript:S106` | Standard outputs should not be used directly to log anything | CODE_SMELL | ADAPTABLE |
| 152 | `javascript:S107` | Functions should not have too many parameters | CODE_SMELL | ADAPTABLE |
| 153 | `javascript:S5693` | HTTP request content length should be limited | VULNERABILITY | RESPONSIBLE |
| 154 | `javascript:S108` | Nested blocks of code should not be left empty | CODE_SMELL | INTENTIONAL |
| 155 | `javascript:S109` | Magic numbers should not be used | CODE_SMELL | INTENTIONAL |
| 156 | `javascript:S6435` | React "render" functions should return a value | BUG | INTENTIONAL |
| 157 | `javascript:S6438` | Comments inside JSX expressions should be enclosed in curly braces | BUG | INTENTIONAL |
| 158 | `javascript:S6439` | React components should not render non-boolean condition values | BUG | INTENTIONAL |
| 159 | `javascript:S6557` | Ends of strings should be checked with "startsWith()" and "endsWith()" | CODE_SMELL | INTENTIONAL |
| 160 | `javascript:S6679` | "Number.isNaN()" should be used to check for "NaN" value | CODE_SMELL | CONSISTENT |
| 161 | `javascript:S122` | Statements should be on separate lines | CODE_SMELL | CONSISTENT |
| 162 | `javascript:S2077` | SQL queries should not be dynamically formatted | VULNERABILITY | INTENTIONAL |
| 163 | `javascript:S6319` | SageMaker notebook instances should be encrypted at rest | VULNERABILITY | RESPONSIBLE |
| 164 | `javascript:S6671` | Literals should not be used for promise rejection | CODE_SMELL | CONSISTENT |
| 165 | `javascript:S6676` | Calls to ".call()" and ".apply()" methods should not be redundant | CODE_SMELL | CONSISTENT |
| 166 | `javascript:S6791` | React legacy lifecycle methods should not be used | CODE_SMELL | CONSISTENT |
| 167 | `javascript:S7760` | Default parameters should be used instead of reassigning parameters with literal fallback values | CODE_SMELL | INTENTIONAL |
| 168 | `javascript:S6763` | "shouldComponentUpdate" should not be defined when extending "React.PureComponent" | CODE_SMELL | INTENTIONAL |
| 169 | `javascript:S6766` | JSX special characters should be escaped | CODE_SMELL | INTENTIONAL |
| 170 | `javascript:S6790` | String references should not be used | CODE_SMELL | CONSISTENT |
| 171 | `javascript:S6793` | ARIA properties in DOM elements should have valid values | CODE_SMELL | INTENTIONAL |
| 172 | `javascript:S7734` | Default imports and exports should use the dedicated syntax | CODE_SMELL | CONSISTENT |
| 173 | `javascript:S7737` | Objects should not be used as default parameters | CODE_SMELL | INTENTIONAL |
| 174 | `javascript:S7762` | DOM nodes should be removed using "remove()" instead of "removeChild()" | CODE_SMELL | INTENTIONAL |
| 175 | `javascript:S6523` | Optional chaining should not be used if returning "undefined" throws an error | BUG | INTENTIONAL |
| 176 | `javascript:S6643` | Prototypes of builtin objects should not be modified | CODE_SMELL | INTENTIONAL |
| 177 | `javascript:S7733` | HTTP GET and HEAD requests should not include a request body | BUG | INTENTIONAL |
| 178 | `javascript:S6522` | Import variables should not be reassigned | CODE_SMELL | INTENTIONAL |
| 179 | `javascript:S6534` | Numbers should not lose precision | BUG | INTENTIONAL |
| 180 | `javascript:S6535` | Unnecessary character escapes should be removed | CODE_SMELL | INTENTIONAL |
| 181 | `javascript:S6657` | Octal escape sequences should not be used | CODE_SMELL | CONSISTENT |
| 182 | `javascript:S6761` | "children" and "dangerouslySetInnerHTML" should not be used together | BUG | ADAPTABLE |
| 183 | `javascript:S6774` | React components should validate prop types | CODE_SMELL | CONSISTENT |
| 184 | `javascript:S7739` | Objects should not have a "then" property | BUG | INTENTIONAL |
| 185 | `javascript:S7742` | Polyfills should not be used when native support is available in target environments | CODE_SMELL | INTENTIONAL |
| 186 | `javascript:S4043` | Array-mutating methods should not be used misleadingly | CODE_SMELL | INTENTIONAL |
| 187 | `javascript:S4165` | Assignments should not be redundant | CODE_SMELL | INTENTIONAL |
| 188 | `javascript:S5254` | HTML elements should have a valid language attribute | CODE_SMELL | INTENTIONAL |
| 189 | `javascript:S5256` | Tables should have headers | BUG | INTENTIONAL |
| 190 | `javascript:S5257` | HTML "<table>" should not be used for layout purposes | CODE_SMELL | INTENTIONAL |
| 191 | `javascript:S6477` | JSX list components should have a key property | CODE_SMELL | INTENTIONAL |
| 192 | `javascript:S6478` | React components should not be nested | CODE_SMELL | INTENTIONAL |
| 193 | `javascript:S6479` | JSX list components should not use array indexes as key | CODE_SMELL | INTENTIONAL |
| 194 | `javascript:S6772` | Spacing between inline elements should be explicit | CODE_SMELL | CONSISTENT |
| 195 | `javascript:S7790` | Templates should not be constructed dynamically | VULNERABILITY | INTENTIONAL |
| 196 | `javascript:S6326` | Regular expressions should not contain multiple spaces | CODE_SMELL | INTENTIONAL |
| 197 | `javascript:S6351` | Regular expressions with the global flag should be used with caution | BUG | INTENTIONAL |
| 198 | `javascript:S6328` | Replacement strings should reference existing regular expression groups | BUG | INTENTIONAL |
| 199 | `javascript:S4140` | Sparse arrays should not be created with extra commas | CODE_SMELL | INTENTIONAL |
| 200 | `javascript:S4144` | Functions should not have identical implementations | CODE_SMELL | ADAPTABLE |
| 201 | `javascript:S6324` | Regular expressions should not contain control characters | BUG | INTENTIONAL |
| 202 | `javascript:S6440` | React Hooks should be properly called | BUG | INTENTIONAL |
| 203 | `javascript:S6441` | Unused methods of React components should be removed | CODE_SMELL | INTENTIONAL |
| 204 | `javascript:S6442` | React's useState hook should not be used directly in the render function or body of a component | BUG | INTENTIONAL |
| 205 | `javascript:S6443` | React state setter function should not be called with its matching state variable | BUG | INTENTIONAL |
| 206 | `javascript:S7772` | Node.js built-in modules should be imported using the "node:" protocol | CODE_SMELL | CONSISTENT |
| 207 | `javascript:S7773` | Number static methods and properties should be preferred over global equivalents | CODE_SMELL | CONSISTENT |
| 208 | `javascript:S7775` | Use "RegExp.test()" instead of "String.match()" or "RegExp.exec()" when only checking for pattern existence | CODE_SMELL | INTENTIONAL |
| 209 | `javascript:S7776` | Arrays used only for existence checks should be Sets | CODE_SMELL | INTENTIONAL |
| 210 | `javascript:S7785` | Top-level await should be preferred over promise chains and async wrappers | CODE_SMELL | CONSISTENT |
| 211 | `javascript:S4030` | Collection contents should be used | CODE_SMELL | INTENTIONAL |
| 212 | `javascript:S5122` | Cross-Origin Resource Sharing (CORS) policy should be restricted to trusted origins | VULNERABILITY | INTENTIONAL |
| 213 | `javascript:S5247` | Auto-escaping in HTML template engines should not be disabled | VULNERABILITY | INTENTIONAL |
| 214 | `javascript:S6330` | SQS queues should be encrypted | VULNERABILITY | RESPONSIBLE |
| 215 | `javascript:S6331` | Regular expressions should not contain empty groups | CODE_SMELL | INTENTIONAL |
| 216 | `javascript:S6332` | Amazon EFS file systems should be encrypted | VULNERABILITY | RESPONSIBLE |
| 217 | `javascript:S1244` | Floating point numbers should not be tested for equality | BUG | INTENTIONAL |
| 218 | `javascript:S5976` | Similar tests should be grouped in a single Parameterized test | CODE_SMELL | CONSISTENT |
| 219 | `javascript:S8907` | Native APIs should be preferred over Lodash and Underscore.js methods | CODE_SMELL | CONSISTENT |
| 220 | `javascript:S9011` | "<button>" elements should have an explicit "type" attribute | CODE_SMELL | INTENTIONAL |
| 221 | `javascript:S9012` | Snapshots should not be generated inside Testing Library async utilities | BUG | INTENTIONAL |
| 222 | `javascript:S9019` | Vue refs should not be used as operands | BUG | INTENTIONAL |
| 223 | `javascript:S5914` | Assertions should not be trivially true | CODE_SMELL | INTENTIONAL |
| 224 | `javascript:S9020` | Use "find*" to query Testing Library elements that may not be available yet | CODE_SMELL | CONSISTENT |
| 225 | `javascript:S9025` | Asynchronous actions should not be used in Vue computed properties | BUG | INTENTIONAL |
| 226 | `javascript:S9026` | Promises returned by Testing Library async queries should be handled | BUG | INTENTIONAL |
| 227 | `javascript:S9027` | Testing Library queries should match presence assertions | CODE_SMELL | CONSISTENT |
| 228 | `javascript:S2925` | Fixed waits should not be used in tests | CODE_SMELL | INTENTIONAL |
| 229 | `javascript:S8441` | Static Assets should not serve session cookies | VULNERABILITY | RESPONSIBLE |
| 230 | `javascript:S8780` | Async test assertions should be awaited or returned | BUG | INTENTIONAL |
| 231 | `javascript:S8781` | Test and suite titles should not be empty or whitespace-only | CODE_SMELL | INTENTIONAL |
| 232 | `javascript:S8782` | Lifecycle hooks should not be interleaved with test cases or nested suites | CODE_SMELL | INTENTIONAL |
| 233 | `javascript:S8783` | Forced browser interactions should not bypass actionability checks | CODE_SMELL | INTENTIONAL |
| 234 | `javascript:S8784` | Assertions should be placed inside test cases or hooks | CODE_SMELL | CONSISTENT |
| 235 | `javascript:S8785` | Tests should not be registered asynchronously in suite callbacks | BUG | INTENTIONAL |
| 236 | `javascript:S8786` | Regular expressions should not cause non-linear backtracking | CODE_SMELL | INTENTIONAL |
| 237 | `javascript:S8960` | Test and hook callbacks should use a single completion style | BUG | INTENTIONAL |
| 238 | `javascript:S8961` | Vue component events should be explicitly declared | CODE_SMELL | INTENTIONAL |
| 239 | `javascript:S8951` | Vue component props should not be mutated directly | CODE_SMELL | INTENTIONAL |
| 240 | `javascript:S8959` | UI test debug commands should not be committed to version control | BUG | INTENTIONAL |
| 241 | `javascript:S8754` | Test titles should be unique within the same suite | CODE_SMELL | INTENTIONAL |
| 242 | `javascript:S8980` | React Testing Library calls should not be wrapped in "act()" | CODE_SMELL | CONSISTENT |
| 243 | `javascript:S8981` | Regular expressions used in Testing Library queries should not have the global flag | CODE_SMELL | CONSISTENT |
| 244 | `javascript:S8985` | Side effects should not be performed inside "waitFor" callbacks | BUG | INTENTIONAL |
| 245 | `javascript:S8987` | "v-if" and "v-for" should not be used on the same element | CODE_SMELL | INTENTIONAL |
| 246 | `javascript:S8988` | Side effects should not be performed inside Vue computed properties | CODE_SMELL | INTENTIONAL |
| 247 | `javascript:S1291` | Track uses of "NOSONAR" comments | CODE_SMELL | INTENTIONAL |
| 248 | `javascript:S6627` | Users should not use internal APIs | CODE_SMELL | ADAPTABLE |
| 249 | `javascript:S3513` | "arguments" should not be accessed directly | CODE_SMELL | INTENTIONAL |
| 250 | `javascript:S3723` | Trailing commas should be used | CODE_SMELL | CONSISTENT |
| 251 | `javascript:S3798` | Variables and functions should not be declared in the global scope | CODE_SMELL | INTENTIONAL |
| 252 | `javascript:S1110` | Redundant pairs of parentheses should be removed | CODE_SMELL | INTENTIONAL |
| 253 | `javascript:S5868` | Unicode Grapheme Clusters should be avoided inside regex character classes | BUG | INTENTIONAL |
| 254 | `javascript:S1172` | Unused function parameters should be removed | CODE_SMELL | INTENTIONAL |
| 255 | `javascript:S2260` | JavaScript parser failure | CODE_SMELL | CONSISTENT |
| 256 | `javascript:S1066` | Mergeable "if" statements should be combined | CODE_SMELL | INTENTIONAL |
| 257 | `javascript:S1154` | Results of operations on strings should not be ignored | BUG | CONSISTENT |
| 258 | `javascript:S2123` | Values should not be uselessly incremented | BUG | INTENTIONAL |
| 259 | `javascript:S3003` | Comparison operators should not be used with strings | CODE_SMELL | INTENTIONAL |
| 260 | `javascript:S1535` | "for...in" loops should filter properties before acting on them | BUG | CONSISTENT |
| 261 | `javascript:S2757` | Non-existent operators '=+', '=-' and '=!' should not be used | BUG | INTENTIONAL |
| 262 | `javascript:S3758` | Values not convertible to numbers should not be used in numeric comparisons | CODE_SMELL | INTENTIONAL |
| 263 | `javascript:S3981` | Collection size and array length comparisons should make sense | BUG | INTENTIONAL |
| 264 | `javascript:S124` | Track comments matching a regular expression | CODE_SMELL | CONSISTENT |
| 265 | `javascript:S138` | Functions should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 266 | `javascript:S3923` | All branches in a conditional structure should not have exactly the same implementation | BUG | INTENTIONAL |
| 267 | `javascript:S6019` | Reluctant quantifiers in regular expressions should be followed by an expression that can't match the empty string | CODE_SMELL | INTENTIONAL |
| 268 | `javascript:S6035` | Single-character alternations in regular expressions should be replaced with character classes | CODE_SMELL | INTENTIONAL |
| 269 | `javascript:S104` | Files should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 270 | `javascript:S4139` | "for in" should not be used with iterables | CODE_SMELL | INTENTIONAL |
| 271 | `javascript:S4143` | Collection elements should not be replaced unconditionally | BUG | INTENTIONAL |
| 272 | `javascript:S6323` | Alternation in regular expressions should not contain empty alternatives | BUG | INTENTIONAL |

---

## 4. Key JavaScript Best Practices

### 3.1. Prevent DOM XSS (`javascript:S5131`, `javascript:S5696`)
- Never assign unvalidated user input to `innerHTML`, `outerHTML`, or `document.write`. Use `textContent` or sanitized DOM nodes.

### 3.2. Strict Equality Operator (`javascript:S1440`)
- Always use `===` and `!==` instead of loose equality `==` and `!=` to avoid unexpected type coercion.

### 3.3. Safe Regex Execution (`javascript:S5852`)
- Validate regular expressions against Denial of Service attacks when parsing user-submitted input.
