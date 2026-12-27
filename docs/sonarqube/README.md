# Central Retail SonarQube Coding Standards Catalog

Comprehensive, exhaustive repository of all **Blocker**, **High / Critical**, and **Medium** SonarQube static analysis rules enforced across Central Retail core engineering stacks.

---

## 1. Executive Summary & Full Rule Metrics

Every rule in this catalog is derived directly from the official **Central Retail SonarQube Server** (`https://sonarqube.centralretail.com.vn/coding_rules`), ensuring 100% parity with production quality gates.

| Language | Total Active Rules | Blocker | High | Medium | Total Cataloged (Blocker + High + Medium) | Full Specification Link |
|---|:---:|:---:|:---:|:---:|:---:|---|
| **Python (`py`)** | 498 | 97 | 136 | 211 | **444** | [Python Documentation](./python.md) |
| **TypeScript (`ts`)** | 500+ | 48 | 99 | 273 | **420** | [TypeScript Documentation](./typescript.md) |
| **JavaScript (`js`)** | 500+ | 42 | 100 | 272 | **414** | [JavaScript Documentation](./javascript.md) |
| **C# (.NET) (`cs`)** | 500+ | 49 | 98 | 205 | **352** | [C# Documentation](./csharp.md) |
| **HTML / Web (`web`)** | 104 | 3 | 6 | 70 | **79** | [HTML Documentation](./html.md) |
| **Go (`go`)** | 90 | 10 | 26 | 32 | **68** | [Go Documentation](./go.md) |
| **CSS (`css`)** | 43 | 7 | 6 | 25 | **38** | [CSS Documentation](./css.md) |
| **TOTAL** | **2,200+** | **256** | **471** | **1,088** | **1,815 Rules** | **Exhaustively Cataloged** |

---

## 2. Language-Specific Catalogs

1. [**C# (.NET) Standards**](./csharp.md) (**352 rules**):
   - **49 Blocker** + **98 High** + **205 Medium** rules.
   - Covers SQL injection, insecure deserialization, command execution, `async void` elimination, resource disposal, locking, and clean code conventions.

2. [**Python Standards**](./python.md) (**444 rules**):
   - **97 Blocker** + **136 High** + **211 Medium** rules.
   - Covers SQL injection, pickle security, command injection, NaN comparisons, inequality operator `<>` (`python:InequalityUsage`), and PEP compliance.

3. [**TypeScript Standards**](./typescript.md) (**420 rules**):
   - **48 Blocker** + **99 High** + **273 Medium** rules.
   - Covers prototype pollution, ReDoS, safe async/promise execution, and strict type constraints.

4. [**JavaScript Standards**](./javascript.md) (**414 rules**):
   - **42 Blocker** + **100 High** + **272 Medium** rules.
   - Covers DOM XSS, prototype pollution, safe regex, loose equality pitfalls, and modern ES standards.

5. [**Go Standards**](./go.md) (**68 rules**):
   - **10 Blocker** + **26 High** + **32 Medium** rules.
   - Covers HTTP body cleanup, database transaction rollback, goroutine safety, context cancellation, and channel deadlocks.

6. [**HTML / Web Standards**](./html.md) (**79 rules**):
   - **3 Blocker** + **6 High** + **70 Medium** rules.
   - Covers reverse tabnabbing (`target="_blank"`), duplicate IDs, WCAG accessibility, form labels, and image alt text.

7. [**CSS Standards**](./css.md) (**38 rules**):
   - **7 Blocker** + **6 High** + **25 Medium** rules.
   - Covers syntax validity, calc spacing, custom property usage, vendor prefixes, and specificity ordering.

---

## 3. Enforcement & Tooling
- **SonarLint**: Install SonarLint in Visual Studio, VS Code, or JetBrains IDEs and connect to the Central Retail SonarQube instance to catch violations in real-time.
- **CI/CD Quality Gates**: All PRs must maintain 0 Blocker and 0 High violations to pass deployment pipelines, with Medium violations flagged for technical debt remediation.
