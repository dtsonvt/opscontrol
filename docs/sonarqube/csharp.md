# C# (.NET) SonarQube Coding Standards (Full Catalog)

This document contains the complete and exhaustive list of all **Blocker (49 rules)** and **High / Critical (98 rules)** SonarQube rules (total **147 rules**) for **C# (.NET)** development at Central Retail.

---

## 1. Summary Overview

| Impact Severity | Rule Count | Primary Focus Areas |
|---|---|---|
| **BLOCKER** | **49** | Injection Attacks (SQL, Command, LDAP, XPath), Insecure Deserialization, Threading bugs, Resource leaks, Async void |
| **HIGH** | **98** | ReDoS, Crypto weaknesses (CBC IVs, weak hashes), Resource disposal, Lock synchronization, Async blocking |
| **MEDIUM** | **205** | Security hardening, Code Smells, Error Handling, Maintainability, Architectural conventions |
| **TOTAL** | **352** | Complete Static Analysis Catalog (Blocker + High + Medium) |

---

## 2. All 49 C# Blocker Rules (Impact Severity = BLOCKER)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|:---:|---|---|---|---|
| 1 | `roslyn.sonaranalyzer.security.cs:S5135` | Deserialization should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 2 | `roslyn.sonaranalyzer.security.cs:S5334` | Dynamic code execution should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 3 | `roslyn.sonaranalyzer.security.cs:S7714` | XSLT Transformations should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 4 | `roslyn.sonaranalyzer.security.cs:S2076` | OS commands should not be vulnerable to command injection attacks | VULNERABILITY | INTENTIONAL |
| 5 | `roslyn.sonaranalyzer.security.cs:S2078` | LDAP queries should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 6 | `roslyn.sonaranalyzer.security.cs:S2083` | I/O function calls should not be vulnerable to path injection attacks | VULNERABILITY | INTENTIONAL |
| 7 | `roslyn.sonaranalyzer.security.cs:S3649` | Database queries should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 8 | `roslyn.sonaranalyzer.security.cs:S5131` | Endpoints should not be vulnerable to reflected cross-site scripting (XSS) attacks | VULNERABILITY | INTENTIONAL |
| 9 | `roslyn.sonaranalyzer.security.cs:S5146` | HTTP request redirections should not be open to forging attacks | VULNERABILITY | INTENTIONAL |
| 10 | `roslyn.sonaranalyzer.security.cs:S5147` | NoSQL operations should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 11 | `roslyn.sonaranalyzer.security.cs:S6096` | Extracting archives should not lead to zip slip vulnerabilities | VULNERABILITY | INTENTIONAL |
| 12 | `roslyn.sonaranalyzer.security.cs:S2091` | XPath expressions should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 13 | `csharpsquid:S2115` | A secure password should be used when connecting to a database | VULNERABILITY | RESPONSIBLE |
| 14 | `csharpsquid:S3433` | Test method signatures should be correct | CODE_SMELL | INTENTIONAL |
| 15 | `csharpsquid:S3443` | Type should not be examined on "System.Type" instances | CODE_SMELL | INTENTIONAL |
| 16 | `csharpsquid:S2699` | Tests should include assertions | CODE_SMELL | ADAPTABLE |
| 17 | `csharpsquid:S3237` | "value" contextual keyword should be used | CODE_SMELL | INTENTIONAL |
| 18 | `csharpsquid:S3427` | Method overloads with default parameter values should not overlap | CODE_SMELL | INTENTIONAL |
| 19 | `csharpsquid:S2275` | Composite format strings should not lead to unexpected behavior at runtime | BUG | INTENTIONAL |
| 20 | `csharpsquid:S2368` | Public methods should not have multidimensional array parameters | CODE_SMELL | INTENTIONAL |
| 21 | `csharpsquid:S1048` | Finalizers should not throw exceptions | BUG | INTENTIONAL |
| 22 | `csharpsquid:S3464` | Type inheritance should not be recursive | BUG | INTENTIONAL |
| 23 | `csharpsquid:S2755` | XML parsers should not be vulnerable to XXE attacks | VULNERABILITY | INTENTIONAL |
| 24 | `csharpsquid:S2970` | Assertions should be complete | CODE_SMELL | ADAPTABLE |
| 25 | `csharpsquid:S3875` | "operator==" should not be overloaded on reference types | CODE_SMELL | INTENTIONAL |
| 26 | `csharpsquid:S2306` | "async" and "await" should not be used as identifiers | CODE_SMELL | INTENTIONAL |
| 27 | `csharpsquid:S3877` | Exceptions should not be thrown from unexpected methods | CODE_SMELL | INTENTIONAL |
| 28 | `csharpsquid:S3884` | "CoSetProxyBlanket" and "CoInitializeSecurity" should not be used | VULNERABILITY | INTENTIONAL |
| 29 | `csharpsquid:S2437` | Unnecessary bit operations should not be performed | CODE_SMELL | INTENTIONAL |
| 30 | `csharpsquid:S3889` | "Thread.Resume" and "Thread.Suspend" should not be used | BUG | INTENTIONAL |
| 31 | `csharpsquid:S3869` | "SafeHandle.DangerousGetHandle" should not be called | BUG | CONSISTENT |
| 32 | `csharpsquid:S2930` | "IDisposables" should be disposed | BUG | INTENTIONAL |
| 33 | `csharpsquid:S2953` | Methods named "Dispose" should implement "IDisposable.Dispose" | CODE_SMELL | CONSISTENT |
| 34 | `csharpsquid:S2931` | Classes with "IDisposable" members should implement "IDisposable" | BUG | INTENTIONAL |
| 35 | `csharpsquid:S2187` | Test classes should contain at least one test case | CODE_SMELL | ADAPTABLE |
| 36 | `csharpsquid:S6422` | Calls to "async" methods should not be blocking in Azure Functions | CODE_SMELL | INTENTIONAL |
| 37 | `csharpsquid:S6424` | Interfaces for durable entities should satisfy the restrictions | CODE_SMELL | INTENTIONAL |
| 38 | `csharpsquid:S6781` | JWT secret keys should not be disclosed | VULNERABILITY | RESPONSIBLE |
| 39 | `csharpsquid:S2190` | Loops and recursions should not be infinite | BUG | INTENTIONAL |
| 40 | `csharpsquid:S4462` | Calls to "async" methods should not be blocking | CODE_SMELL | INTENTIONAL |
| 41 | `csharpsquid:S2178` | Short-circuit logic should be used in boolean contexts | CODE_SMELL | INTENTIONAL |
| 42 | `csharpsquid:S6418` | Secrets should not be hard-coded | VULNERABILITY | RESPONSIBLE |
| 43 | `csharpsquid:S3060` | "is" should not be used with "this" | CODE_SMELL | INTENTIONAL |
| 44 | `csharpsquid:S4159` | Classes should implement their "ExportAttribute" interfaces | BUG | INTENTIONAL |
| 45 | `csharpsquid:S8717` | Multiple "[Key]" attributes should not be used to define a composite key | BUG | INTENTIONAL |
| 46 | `csharpsquid:S1147` | Exit methods should not be called | CODE_SMELL | CONSISTENT |
| 47 | `csharpsquid:S2387` | Child class fields should not shadow parent class fields | CODE_SMELL | INTENTIONAL |
| 48 | `csharpsquid:S2857` | SQL keywords should be delimited by whitespace | BUG | INTENTIONAL |
| 49 | `csharpsquid:S1451` | Track lack of copyright and license headers | CODE_SMELL | RESPONSIBLE |

---

## 3. All 98 C# High Rules (Impact Severity = HIGH)

| STT | Rule Key | Rule Name | Type | Impact/Category |
|---|---|---|---|---|
| 1 | `roslyn.sonaranalyzer.security.cs:S2631` | Regular expressions should not be vulnerable to Denial of Service attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 2 | `roslyn.sonaranalyzer.security.cs:S6680` | Loop boundaries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 3 | `csharpsquid:S2222` | Locks should be released on all paths | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 4 | `csharpsquid:S2223` | Non-constant static fields should not be visible | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 5 | `csharpsquid:S2346` | Flags enumerations zero-value members should be named "None" | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 6 | `csharpsquid:S2479` | Whitespace and control characters in string literals should be explicit | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 7 | `csharpsquid:S3447` | "[Optional]" should not be used on "ref" or "out" parameters | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 8 | `csharpsquid:S4524` | "default" clauses should be first or last | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 9 | `csharpsquid:S5856` | Regular expressions should be syntactically valid | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 10 | `csharpsquid:S3329` | Cipher Block Chaining IVs should be unpredictable | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 11 | `csharpsquid:S3449` | Right operands of shift operators should be integers | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 12 | `csharpsquid:S3776` | Cognitive Complexity of methods should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 13 | `csharpsquid:S4502` | CSRF protections should not be disabled | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 14 | `csharpsquid:S4635` | Start index should be used instead of calling Substring | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 15 | `csharpsquid:S1006` | Method overrides should not change parameter defaults | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 16 | `csharpsquid:S2692` | "IndexOf" checks should not be for positive numbers | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 17 | `csharpsquid:S2696` | Instance members should not write to "static" fields | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 18 | `csharpsquid:S3353` | Unchanged variables should be marked as "const" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 19 | `csharpsquid:S5547` | Cipher algorithms should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 20 | `csharpsquid:S5659` | JWT should be signed and verified with strong cipher algorithms | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 21 | `csharpsquid:S1186` | Methods should not be empty | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 22 | `csharpsquid:S5542` | Encryption algorithms should be used with secure mode and padding scheme | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 23 | `csharpsquid:S2365` | Properties should not make collection or array copies | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 24 | `csharpsquid:S4423` | Weak SSL/TLS protocols should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 25 | `csharpsquid:S4426` | Cryptographic keys should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 26 | `csharpsquid:S6967` | ModelState.IsValid should be called in controller actions | CODE_SMELL | SECURITY:HIGH, RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / RESPONSIBLE |
| 27 | `csharpsquid:S3217` | "Explicit" conversions of "foreach" loops should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 28 | `csharpsquid:S3218` | Inner class members should not shadow outer class "static" or type members | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 29 | `csharpsquid:S3451` | "[DefaultValue]" should not be used when "[DefaultParameterValue]" is meant | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 30 | `csharpsquid:S2257` | Custom cryptographic algorithms should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 31 | `csharpsquid:S2360` | Optional parameters should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 32 | `csharpsquid:S4433` | LDAP connections should be authenticated | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 33 | `csharpsquid:S927` | Parameter names should match base declaration and other partial definitions | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 34 | `csharpsquid:S1163` | Exceptions should not be thrown in finally blocks | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 35 | `csharpsquid:S1994` | "for" loop increment clauses should modify the loops' counters | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 36 | `csharpsquid:S3600` | "params" should not be introduced on overrides | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 37 | `csharpsquid:S4790` | Weak hashing algorithms should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 38 | `csharpsquid:S2302` | "nameof" should be used | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 39 | `csharpsquid:S1215` | "GC.Collect" should not be called | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 40 | `csharpsquid:S1699` | Constructors should only call non-overridable methods | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 41 | `csharpsquid:S3871` | Exception types should be "public" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 42 | `csharpsquid:S3874` | "out" and "ref" parameters should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 43 | `csharpsquid:S3998` | Threads should not lock on objects with weak identity | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 44 | `csharpsquid:S2551` | Shared resources should not be used for locking | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 45 | `csharpsquid:S3972` | Conditionals should start on new lines | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 46 | `csharpsquid:S3973` | A conditionally executed single line should be denoted by indentation | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 47 | `csharpsquid:S4830` | Server certificates should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 48 | `csharpsquid:S1944` | Invalid casts should be avoided | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 49 | `csharpsquid:S2701` | Literal boolean values should not be used in assertions | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 50 | `csharpsquid:S2952` | Classes should "Dispose" of members from the classes' own "Dispose" methods | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 51 | `csharpsquid:S5034` | "ValueTask" should be consumed correctly | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 52 | `csharpsquid:S131` | "switch/Select" statements should contain a "default/Case Else" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 53 | `csharpsquid:S134` | Control flow statements "if", "switch", "for", "foreach", "while", "do"  and "try" should not be nested too deeply | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 54 | `csharpsquid:S7131` | A write lock should not be released when a read lock has been acquired and vice versa | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 55 | `csharpsquid:S7133` | Locks should be released within the same method | BUG | RELIABILITY:HIGH / CONSISTENT |
| 56 | `csharpsquid:S3904` | Assemblies should have version information | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 57 | `csharpsquid:S4487` | Unread "private" fields should be removed | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 58 | `csharpsquid:S2198` | Unnecessary mathematical comparisons should not be made | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 59 | `csharpsquid:S4015` | Inherited member visibility should not be decreased | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 60 | `csharpsquid:S4019` | Base class methods should not be hidden | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 61 | `csharpsquid:S5344` | Passwords should not be stored in plaintext or with a fast hashing algorithm | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 62 | `csharpsquid:S6674` | Log message template should be syntactically correct | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 63 | `csharpsquid:S4347` | Secure random number generators should not output predictable values | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 64 | `csharpsquid:S4586` | Non-async "Task/Task<T>" methods should not return null | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 65 | `csharpsquid:S2053` | Password hashing functions should use an unpredictable salt | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 66 | `csharpsquid:S2290` | Field-like events should not be virtual | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 67 | `csharpsquid:S2291` | Overflow checking should not be disabled for "Enumerable.Sum" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 68 | `csharpsquid:S3265` | Non-flags enums should not be used in bitwise operations | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 69 | `csharpsquid:S4583` | Calls to delegate's method "BeginInvoke" should be paired with calls to "EndInvoke" | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 70 | `csharpsquid:S5443` | Temporary files should not be created in publicly writable directories | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 71 | `csharpsquid:S5445` | Insecure temporary file creation methods should not be used | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 72 | `csharpsquid:S4039` | Interface methods should be callable by derived types | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 73 | `csharpsquid:S4275` | Getters and setters should access the expected fields | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 74 | `csharpsquid:S4277` | "Shared" parts should not be created with "new" | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 75 | `csharpsquid:S8367` | Identifiers should not conflict with the C# 14 "field" contextual keyword | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 76 | `csharpsquid:S8368` | Identifiers should not conflict with the C# 14 "extension" contextual keyword | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 77 | `csharpsquid:S8380` | Return types named "partial" should be escaped with "@" | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 78 | `csharpsquid:S8381` | "scoped" should be escaped when used as an identifier or type name in parenthesized lambda parameter lists | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 79 | `csharparchitecture:S7788` | Relationships should align with the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 80 | `csharparchitecture:S7789` | Classes should be located according to the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 81 | `csharparchitecture:S8134` | Forbidden relationships should be removed to solve tangles as directed by the project's architect | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 82 | `csharparchitecture:S8464` | Intended architecture components should be implemented | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 83 | `csharparchitecture:S8483` | Architecture directive to rename a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 84 | `csharparchitecture:S8487` | Relationships should align with the interface design of the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 85 | `csharparchitecture:S8484` | Architecture directive to move a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 86 | `csharpsquid:S2330` | Array covariance should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 87 | `csharpsquid:S2339` | Public constant members should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 88 | `csharpsquid:S1067` | Expressions should not be too complex | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 89 | `csharpsquid:S3215` | "interface" instances should not be cast to concrete types | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 90 | `csharpsquid:S3216` | "ConfigureAwait(false)" should be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 91 | `csharpsquid:S1541` | Methods and properties should not be too complex | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 92 | `csharpsquid:S3937` | Number patterns should be regular | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 93 | `csharpsquid:S1821` | "switch" statements should not be nested | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 94 | `csharpsquid:S126` | "if ... else if" constructs should end with "else" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 95 | `csharpsquid:S4000` | Pointers to unmanaged memory should not be visible | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 96 | `csharpsquid:S121` | Control structures should use curly braces | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 97 | `csharpsquid:S2197` | Modulus results should not be checked for direct equality | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 98 | `csharpsquid:S4025` | Child class fields should not differ from parent class fields only by capitalization | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |

---

---

## 4. All 205 C# Medium Rules (Impact Severity = MEDIUM)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|---|---|---|---|---|
| 1 | `roslyn.sonaranalyzer.security.cs:S6547` | Environment variables should not be defined from untrusted input | VULNERABILITY | RESPONSIBLE |
| 2 | `roslyn.sonaranalyzer.security.cs:S6549` | Accessing files should not lead to filesystem oracle attacks | VULNERABILITY | RESPONSIBLE |
| 3 | `roslyn.sonaranalyzer.security.cs:S6641` | Connection strings should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 4 | `roslyn.sonaranalyzer.security.cs:S5144` | Server-side requests should not be vulnerable to forging attacks | VULNERABILITY | INTENTIONAL |
| 5 | `roslyn.sonaranalyzer.security.cs:S6173` | Reflection should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 6 | `roslyn.sonaranalyzer.security.cs:S6287` | Applications should not create session cookies from untrusted input | VULNERABILITY | INTENTIONAL |
| 7 | `roslyn.sonaranalyzer.security.cs:S6350` | System command arguments constructed from user input should be validated | VULNERABILITY | INTENTIONAL |
| 8 | `roslyn.sonaranalyzer.security.cs:S6399` | XML operations should not be vulnerable to injection attacks | VULNERABILITY | INTENTIONAL |
| 9 | `roslyn.sonaranalyzer.security.cs:S6639` | Memory allocations should not be vulnerable to Denial of Service attacks | VULNERABILITY | INTENTIONAL |
| 10 | `roslyn.sonaranalyzer.security.cs:S7044` | Server-side requests should not be vulnerable to traversing attacks | VULNERABILITY | INTENTIONAL |
| 11 | `csharpsquid:S1134` | Track uses of "FIXME" tags | CODE_SMELL | INTENTIONAL |
| 12 | `csharpsquid:S2114` | Collections should not be passed as arguments to their own methods | BUG | INTENTIONAL |
| 13 | `csharpsquid:S2225` | "ToString()" method should not return null | BUG | INTENTIONAL |
| 14 | `csharpsquid:S2583` | Conditionally executed code should be reachable | BUG | INTENTIONAL |
| 15 | `csharpsquid:S2589` | Boolean expressions should not be gratuitous | CODE_SMELL | INTENTIONAL |
| 16 | `csharpsquid:S3431` | "[ExpectedException]" should not be used | CODE_SMELL | INTENTIONAL |
| 17 | `csharpsquid:S3445` | Exceptions should not be explicitly rethrown | CODE_SMELL | INTENTIONAL |
| 18 | `csharpsquid:S1144` | Unused private types or members should be removed | CODE_SMELL | INTENTIONAL |
| 19 | `csharpsquid:S3442` | "abstract" classes should not have "public" constructors | CODE_SMELL | CONSISTENT |
| 20 | `csharpsquid:S1117` | Local variables should not shadow class fields or properties | CODE_SMELL | INTENTIONAL |
| 21 | `csharpsquid:S1479` | "switch" statements with many "case" clauses should have only one statement | CODE_SMELL | ADAPTABLE |
| 22 | `csharpsquid:S2201` | Methods without side effects should not have their return values ignored | BUG | INTENTIONAL |
| 23 | `csharpsquid:S2445` | Blocks should be synchronized on read-only fields | BUG | INTENTIONAL |
| 24 | `csharpsquid:S2681` | Multiline blocks should be enclosed in curly braces | CODE_SMELL | CONSISTENT |
| 25 | `csharpsquid:S3655` | Empty nullable value should not be accessed | BUG | INTENTIONAL |
| 26 | `csharpsquid:S3898` | Value types should implement "IEquatable<T>" | CODE_SMELL | INTENTIONAL |
| 27 | `csharpsquid:S6800` | Component parameter type should match the route parameter type constraint | BUG | INTENTIONAL |
| 28 | `csharpsquid:S6802` | Using lambda expressions in loops should be avoided in Blazor markup section | CODE_SMELL | INTENTIONAL |
| 29 | `csharpsquid:S6803` | Parameters with SupplyParameterFromQuery attribute should be used only in routable components | CODE_SMELL | INTENTIONAL |
| 30 | `csharpsquid:S881` | Increment (++) and decrement (--) operators should not be used in a method call or mixed with other operators in an expression | CODE_SMELL | INTENTIONAL |
| 31 | `csharpsquid:S6931` | ASP.NET controller actions should not have a route template starting with "/" | CODE_SMELL | INTENTIONAL |
| 32 | `csharpsquid:S6932` | Use model binding instead of reading raw request data | CODE_SMELL | ADAPTABLE |
| 33 | `csharpsquid:S1121` | Assignments should not be made from within sub-expressions | CODE_SMELL | INTENTIONAL |
| 34 | `csharpsquid:S1244` | Floating point numbers should not be tested for equality | BUG | INTENTIONAL |
| 35 | `csharpsquid:S5773` | Types allowed to be deserialized should be restricted | VULNERABILITY | RESPONSIBLE |
| 36 | `csharpsquid:S6930` | Backslash should be avoided in route templates | BUG | INTENTIONAL |
| 37 | `csharpsquid:S6934` | A Route attribute should be added to the controller when a route template is specified at the action level | CODE_SMELL | INTENTIONAL |
| 38 | `csharpsquid:S1172` | Unused method parameters should be removed | CODE_SMELL | INTENTIONAL |
| 39 | `csharpsquid:S3005` | "ThreadStatic" should not be used on non-static fields | BUG | INTENTIONAL |
| 40 | `csharpsquid:S3249` | Classes directly extending "object" should not call "base" in "GetHashCode" or "Equals" | BUG | INTENTIONAL |
| 41 | `csharpsquid:S4456` | Parameter validation in yielding methods should be wrapped | CODE_SMELL | CONSISTENT |
| 42 | `csharpsquid:S4457` | Parameter validation in "async"/"await" methods should be wrapped | CODE_SMELL | CONSISTENT |
| 43 | `csharpsquid:S6507` | Blocks should not be synchronized on local variables | BUG | INTENTIONAL |
| 44 | `csharpsquid:S3244` | Anonymous delegates should not be used to unsubscribe from Events | BUG | INTENTIONAL |
| 45 | `csharpsquid:S3457` | Composite format strings should be used correctly | CODE_SMELL | INTENTIONAL |
| 46 | `csharpsquid:S4211` | Members should not have conflicting transparency annotations | VULNERABILITY | INTENTIONAL |
| 47 | `csharpsquid:S4212` | Serialization constructors should be secured | VULNERABILITY | INTENTIONAL |
| 48 | `csharpsquid:S2123` | Values should not be uselessly incremented | BUG | INTENTIONAL |
| 49 | `csharpsquid:S2245` | Pseudorandom number generators (PRNGs) should not be used in security contexts | VULNERABILITY | RESPONSIBLE |
| 50 | `csharpsquid:S3453` | Classes should not have only "private" constructors | BUG | INTENTIONAL |
| 51 | `csharpsquid:S6960` | Controllers should not have mixed responsibilities | CODE_SMELL | ADAPTABLE |
| 52 | `csharpsquid:S6964` | Value type property used as input in a controller action should be nullable, required or annotated with the JsonRequiredAttribute to avoid under-posting. | CODE_SMELL | RESPONSIBLE |
| 53 | `csharpsquid:S6965` | REST API actions should be annotated with an HTTP verb attribute | CODE_SMELL | CONSISTENT |
| 54 | `csharpsquid:S6966` | Awaitable method should be used | CODE_SMELL | INTENTIONAL |
| 55 | `csharpsquid:S6967` | ModelState.IsValid should be called in controller actions | CODE_SMELL | RESPONSIBLE |
| 56 | `csharpsquid:S4428` | "PartCreationPolicyAttribute" should be used with "ExportAttribute" | BUG | INTENTIONAL |
| 57 | `csharpsquid:S5753` | ASP.NET Request Validation should not be disabled | VULNERABILITY | INTENTIONAL |
| 58 | `csharpsquid:S6961` | API Controllers should derive from ControllerBase instead of Controller | CODE_SMELL | INTENTIONAL |
| 59 | `csharpsquid:S6962` | You should pool HTTP connections with HttpClientFactory | CODE_SMELL | INTENTIONAL |
| 60 | `csharpsquid:S6968` | Actions that return a value should be annotated with ProducesResponseTypeAttribute containing the return type | CODE_SMELL | INTENTIONAL |
| 61 | `csharpsquid:S2252` | For-loop conditions should be true at least once | BUG | INTENTIONAL |
| 62 | `csharpsquid:S2259` | Null pointers should not be dereferenced | BUG | INTENTIONAL |
| 63 | `csharpsquid:S3343` | Caller information parameters should come at the end of the parameter list | BUG | INTENTIONAL |
| 64 | `csharpsquid:S3346` | Expressions used in "Debug.Assert" should not produce side effects | BUG | INTENTIONAL |
| 65 | `csharpsquid:S5766` | Serializable objects should validate data during deserialization | VULNERABILITY | INTENTIONAL |
| 66 | `csharpsquid:S2139` | Exceptions should be either logged or rethrown but not both | CODE_SMELL | ADAPTABLE |
| 67 | `csharpsquid:S1656` | Variables should not be self-assigned | BUG | INTENTIONAL |
| 68 | `csharpsquid:S1751` | Loops with at most one iteration should be refactored | BUG | INTENTIONAL |
| 69 | `csharpsquid:S1764` | Identical expressions should not be used on both sides of operators | BUG | INTENTIONAL |
| 70 | `csharpsquid:S1871` | Two branches in a conditional structure should not have exactly the same implementation | CODE_SMELL | ADAPTABLE |
| 71 | `csharpsquid:S2251` | A "for" loop update clause should move the counter in the right direction | BUG | INTENTIONAL |
| 72 | `csharpsquid:S2629` | Logging templates should be constant | CODE_SMELL | INTENTIONAL |
| 73 | `csharpsquid:S2971` | LINQ expressions should be simplified | CODE_SMELL | ADAPTABLE |
| 74 | `csharpsquid:S2995` | "Object.ReferenceEquals" should not be used for value types | BUG | INTENTIONAL |
| 75 | `csharpsquid:S2997` | "IDisposables" created in a "using" statement should not be returned | BUG | INTENTIONAL |
| 76 | `csharpsquid:S3603` | Methods with "Pure" attribute should return a value | BUG | INTENTIONAL |
| 77 | `csharpsquid:S3949` | Calculations should not overflow | BUG | INTENTIONAL |
| 78 | `csharpsquid:S3956` | "Generic.List" instances should not be part of public APIs | CODE_SMELL | CONSISTENT |
| 79 | `csharpsquid:S3966` | Objects should not be disposed more than once | CODE_SMELL | INTENTIONAL |
| 80 | `csharpsquid:S2612` | File permissions should not be set to world-accessible values | VULNERABILITY | CONSISTENT |
| 81 | `csharpsquid:S1696` | NullReferenceException should not be caught | CODE_SMELL | CONSISTENT |
| 82 | `csharpsquid:S3885` | "Assembly.Load" should be used | CODE_SMELL | INTENTIONAL |
| 83 | `csharpsquid:S3993` | Custom attributes should be marked with "System.AttributeUsageAttribute" | CODE_SMELL | CONSISTENT |
| 84 | `csharpsquid:S3610` | Nullable type comparison should not be redundant | BUG | INTENTIONAL |
| 85 | `csharpsquid:S3881` | "IDisposable" should be implemented correctly | CODE_SMELL | INTENTIONAL |
| 86 | `csharpsquid:S3984` | Exceptions should not be created without being thrown | BUG | INTENTIONAL |
| 87 | `csharpsquid:S1854` | Unused assignments should be removed | CODE_SMELL | INTENTIONAL |
| 88 | `csharpsquid:S5042` | Expanding archive files should not be done without controlling resource consumption | CODE_SMELL | INTENTIONAL |
| 89 | `csharpsquid:S6377` | XML signatures should be validated securely | VULNERABILITY | CONSISTENT |
| 90 | `csharpsquid:S7039` | Content Security Policies should be restrictive | VULNERABILITY | INTENTIONAL |
| 91 | `csharpsquid:S127` | "for" loop stop conditions should be invariant | CODE_SMELL | INTENTIONAL |
| 92 | `csharpsquid:S1862` | Related "if/else if" statements should not have the same condition | BUG | INTENTIONAL |
| 93 | `csharpsquid:S2925` | "Thread.Sleep" should not be used in tests | CODE_SMELL | INTENTIONAL |
| 94 | `csharpsquid:S3925` | "ISerializable" should be implemented correctly | CODE_SMELL | INTENTIONAL |
| 95 | `csharpsquid:S3927` | Serialization event handlers should be implemented correctly | BUG | INTENTIONAL |
| 96 | `csharpsquid:S3928` | Parameter names used into ArgumentException constructors should match an existing one | CODE_SMELL | INTENTIONAL |
| 97 | `csharpsquid:S7130` | First/Single should be used instead of FirstOrDefault/SingleOrDefault on collections that are known to be non-empty | CODE_SMELL | INTENTIONAL |
| 98 | `csharpsquid:S1607` | Tests should not be ignored | CODE_SMELL | ADAPTABLE |
| 99 | `csharpsquid:S2933` | Fields that are only assigned in the constructor should be "readonly" | CODE_SMELL | INTENTIONAL |
| 100 | `csharpsquid:S3900` | Arguments of public methods should be validated against null | CODE_SMELL | INTENTIONAL |
| 101 | `csharpsquid:S3903` | Types should be defined in named namespaces | BUG | ADAPTABLE |
| 102 | `csharpsquid:S3906` | Event Handlers should have the correct signature | CODE_SMELL | CONSISTENT |
| 103 | `csharpsquid:S112` | General or reserved exceptions should never be thrown | CODE_SMELL | INTENTIONAL |
| 104 | `csharpsquid:S2068` | Credentials should not be hard-coded | VULNERABILITY | RESPONSIBLE |
| 105 | `csharpsquid:S4002` | Disposable types should declare finalizers | CODE_SMELL | CONSISTENT |
| 106 | `csharpsquid:S4004` | Collection properties should be readonly | CODE_SMELL | CONSISTENT |
| 107 | `csharpsquid:S5693` | HTTP request content length should be limited | VULNERABILITY | RESPONSIBLE |
| 108 | `csharpsquid:S6420` | Client instances should not be recreated on each Azure Function invocation | CODE_SMELL | INTENTIONAL |
| 109 | `csharpsquid:S6421` | Azure Functions should use Structured Error Handling | CODE_SMELL | INTENTIONAL |
| 110 | `csharpsquid:S6423` | Azure Functions should log all failures | CODE_SMELL | INTENTIONAL |
| 111 | `csharpsquid:S106` | Standard outputs should not be used directly to log anything | CODE_SMELL | ADAPTABLE |
| 112 | `csharpsquid:S107` | Methods should not have too many parameters | CODE_SMELL | ADAPTABLE |
| 113 | `csharpsquid:S108` | Nested blocks of code should not be left empty | CODE_SMELL | INTENTIONAL |
| 114 | `csharpsquid:S109` | Magic numbers should not be used | CODE_SMELL | INTENTIONAL |
| 115 | `csharpsquid:S122` | Statements should be on separate lines | CODE_SMELL | CONSISTENT |
| 116 | `csharpsquid:S2077` | SQL queries should not be dynamically formatted | VULNERABILITY | INTENTIONAL |
| 117 | `csharpsquid:S3168` | "async" methods should not return "void" | BUG | CONSISTENT |
| 118 | `csharpsquid:S3169` | Multiple "OrderBy" calls should not be used | CODE_SMELL | INTENTIONAL |
| 119 | `csharpsquid:S6673` | Log message template placeholders should be in the right order | CODE_SMELL | CONSISTENT |
| 120 | `csharpsquid:S6677` | Message template placeholders should be unique | BUG | INTENTIONAL |
| 121 | `csharpsquid:S6797` | Blazor query parameter type should be supported | BUG | INTENTIONAL |
| 122 | `csharpsquid:S6798` | [JSInvokable] attribute should only be used on public methods | BUG | INTENTIONAL |
| 123 | `csharpsquid:S3011` | Reflection should not be used to increase accessibility of classes, methods, or fields | CODE_SMELL | ADAPTABLE |
| 124 | `csharpsquid:S4220` | Events should have proper arguments | CODE_SMELL | INTENTIONAL |
| 125 | `csharpsquid:S4581` | "new Guid()" should not be used | CODE_SMELL | CONSISTENT |
| 126 | `csharpsquid:S6640` | Unsafe code blocks should not be used | VULNERABILITY | CONSISTENT |
| 127 | `csharpsquid:S4055` | Literals should not be passed as localized parameters | CODE_SMELL | INTENTIONAL |
| 128 | `csharpsquid:S6419` | Azure Functions should be stateless | CODE_SMELL | INTENTIONAL |
| 129 | `csharpsquid:S6580` | Use a format provider when parsing date and time | CODE_SMELL | CONSISTENT |
| 130 | `csharpsquid:S4050` | Operators should be overloaded consistently | CODE_SMELL | INTENTIONAL |
| 131 | `csharpsquid:S6561` | Avoid using "DateTime.Now" for benchmarking or timing operations | CODE_SMELL | CONSISTENT |
| 132 | `csharpsquid:S6566` | Use "DateTimeOffset" instead of "DateTime" | CODE_SMELL | CONSISTENT |
| 133 | `csharpsquid:S3063` | "StringBuilder" data should be used | CODE_SMELL | INTENTIONAL |
| 134 | `csharpsquid:S4260` | "ConstructorArgument" parameters should exist in constructors | BUG | INTENTIONAL |
| 135 | `csharpsquid:S5122` | Cross-Origin Resource Sharing (CORS) policy should be restricted to trusted origins | VULNERABILITY | INTENTIONAL |
| 136 | `csharpsquid:S6562` | Always set the "DateTimeKind" when creating new "DateTime" instances | CODE_SMELL | INTENTIONAL |
| 137 | `csharpsquid:S6563` | Use UTC when recording DateTime instants | CODE_SMELL | INTENTIONAL |
| 138 | `csharpsquid:S6575` | Use "TimeZoneInfo.FindSystemTimeZoneById" without converting the timezones with "TimezoneConverter" | CODE_SMELL | INTENTIONAL |
| 139 | `csharpsquid:S125` | Sections of code should not be commented out | CODE_SMELL | INTENTIONAL |
| 140 | `csharpsquid:S110` | Inheritance tree of classes should not be too deep | CODE_SMELL | ADAPTABLE |
| 141 | `csharpsquid:S2357` | Fields should be private | CODE_SMELL | ADAPTABLE |
| 142 | `csharpsquid:S2234` | Arguments should be passed in the same order as the method parameters | CODE_SMELL | INTENTIONAL |
| 143 | `csharpsquid:S1118` | Utility classes should not have public constructors | CODE_SMELL | INTENTIONAL |
| 144 | `csharpsquid:S2688` | "NaN" should not be used in comparisons | BUG | INTENTIONAL |
| 145 | `csharpsquid:S2326` | Unused type parameters should be removed | CODE_SMELL | INTENTIONAL |
| 146 | `csharpsquid:S2327` | "try" statements with identical "catch" and/or "finally" blocks should be merged | CODE_SMELL | ADAPTABLE |
| 147 | `csharpsquid:S3415` | Assertion arguments should be passed in the correct order | CODE_SMELL | INTENTIONAL |
| 148 | `csharpsquid:S1123` | "Obsolete" attributes should include explanations | CODE_SMELL | INTENTIONAL |
| 149 | `csharpsquid:S3358` | Ternary operators should not be nested | CODE_SMELL | INTENTIONAL |
| 150 | `csharpsquid:S3597` | "ServiceContract" and "OperationContract" attributes should be used together | CODE_SMELL | INTENTIONAL |
| 151 | `csharpsquid:S3598` | One-way "OperationContract" methods should have "void" return type | BUG | INTENTIONAL |
| 152 | `csharpsquid:S4200` | Native methods should be wrapped | CODE_SMELL | CONSISTENT |
| 153 | `csharpsquid:S3246` | Generic type parameters should be co/contravariant when possible | CODE_SMELL | ADAPTABLE |
| 154 | `csharpsquid:S4214` | "P/Invoke" methods should not be visible | CODE_SMELL | CONSISTENT |
| 155 | `csharpsquid:S1066` | Mergeable "if" statements should be combined | CODE_SMELL | INTENTIONAL |
| 156 | `csharpsquid:S3366` | "this" should not be exposed from constructors | CODE_SMELL | INTENTIONAL |
| 157 | `csharpsquid:S4210` | Windows Forms entry points should be marked with STAThread | BUG | INTENTIONAL |
| 158 | `csharpsquid:S4545` | "DebuggerDisplayAttribute" strings should reference existing members | CODE_SMELL | INTENTIONAL |
| 159 | `csharpsquid:S1151` | "switch case" clauses should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 160 | `csharpsquid:S1168` | Empty arrays and collections should be returned instead of null | CODE_SMELL | INTENTIONAL |
| 161 | `csharpsquid:S3466` | Optional parameters should be passed to "base" calls | BUG | INTENTIONAL |
| 162 | `csharpsquid:S2376` | Write-only properties should not be used | CODE_SMELL | INTENTIONAL |
| 163 | `csharpsquid:S2372` | Exceptions should not be thrown from property getters | CODE_SMELL | INTENTIONAL |
| 164 | `csharpsquid:S2743` | Static fields should not be used in generic types | CODE_SMELL | INTENTIONAL |
| 165 | `csharpsquid:S907` | "goto" statement should not be used | CODE_SMELL | INTENTIONAL |
| 166 | `csharpsquid:S2757` | Non-existent operators like "=+" should not be used | BUG | INTENTIONAL |
| 167 | `csharpsquid:S2996` | "ThreadStatic" fields should not be initialized | BUG | INTENTIONAL |
| 168 | `csharpsquid:S3996` | URI properties should not be strings | CODE_SMELL | CONSISTENT |
| 169 | `csharpsquid:S3997` | String URI overloads should call "System.Uri" overloads | CODE_SMELL | CONSISTENT |
| 170 | `csharpsquid:S3992` | Assemblies should explicitly specify COM visibility | CODE_SMELL | INTENTIONAL |
| 171 | `csharpsquid:S3994` | URI Parameters should not be strings | CODE_SMELL | CONSISTENT |
| 172 | `csharpsquid:S3995` | URI return values should not be strings | CODE_SMELL | CONSISTENT |
| 173 | `csharpsquid:S3990` | Assemblies should be marked as CLS compliant | CODE_SMELL | INTENTIONAL |
| 174 | `csharpsquid:S2436` | Types and methods should not have too many generic parameters | CODE_SMELL | ADAPTABLE |
| 175 | `csharpsquid:S3880` | Finalizers should not be empty | CODE_SMELL | INTENTIONAL |
| 176 | `csharpsquid:S1200` | Classes should not be coupled to too many other classes | CODE_SMELL | ADAPTABLE |
| 177 | `csharpsquid:S2761` | Doubled prefix operators "!!" and "~~" should not be used | BUG | INTENTIONAL |
| 178 | `csharpsquid:S3971` | "GC.SuppressFinalize" should not be called | CODE_SMELL | INTENTIONAL |
| 179 | `csharpsquid:S3981` | Collection sizes and array length comparisons should make sense | BUG | INTENTIONAL |
| 180 | `csharpsquid:S3908` | Generic event handlers should be used | CODE_SMELL | CONSISTENT |
| 181 | `csharpsquid:S3909` | Collections should implement the generic interface | CODE_SMELL | INTENTIONAL |
| 182 | `csharpsquid:S4070` | Non-flags enums should not be marked with "FlagsAttribute" | CODE_SMELL | INTENTIONAL |
| 183 | `csharpsquid:S3923` | All branches in a conditional structure should not have exactly the same implementation | BUG | INTENTIONAL |
| 184 | `csharpsquid:S3926` | Deserialization methods should be provided for "OptionalField" members | BUG | INTENTIONAL |
| 185 | `csharpsquid:S1848` | Objects should not be created to be dropped immediately without being used | BUG | INTENTIONAL |
| 186 | `csharpsquid:S138` | Functions should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 187 | `csharpsquid:S3902` | "Assembly.GetExecutingAssembly" should not be called | CODE_SMELL | INTENTIONAL |
| 188 | `csharpsquid:S4005` | "System.Uri" arguments should be used instead of strings | CODE_SMELL | CONSISTENT |
| 189 | `csharpsquid:S103` | Lines should not be too long | CODE_SMELL | CONSISTENT |
| 190 | `csharpsquid:S104` | Files should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 191 | `csharpsquid:S4016` | Enumeration members should not be named "Reserved" | CODE_SMELL | CONSISTENT |
| 192 | `csharpsquid:S4017` | Method signatures should not contain nested generic types | CODE_SMELL | INTENTIONAL |
| 193 | `csharpsquid:S2166` | Classes named like "Exception" should extend "Exception" or a subclass | CODE_SMELL | CONSISTENT |
| 194 | `csharpsquid:S3010` | Static fields should not be updated in constructors | CODE_SMELL | INTENTIONAL |
| 195 | `csharpsquid:S3262` | "params" should be used on overrides | CODE_SMELL | INTENTIONAL |
| 196 | `csharpsquid:S3264` | Events should be invoked | CODE_SMELL | INTENTIONAL |
| 197 | `csharpsquid:S3263` | Static fields should appear in the order they must be initialized | BUG | INTENTIONAL |
| 198 | `csharpsquid:S4057` | Locales should be set for data types | CODE_SMELL | CONSISTENT |
| 199 | `csharpsquid:S4059` | Property names should not match get methods | CODE_SMELL | CONSISTENT |
| 200 | `csharpsquid:S6354` | Use a testable date/time provider | CODE_SMELL | ADAPTABLE |
| 201 | `csharpsquid:S3059` | Types should not have members with visibility set higher than the type's visibility | CODE_SMELL | INTENTIONAL |
| 202 | `csharpsquid:S4144` | Methods should not have identical implementations | CODE_SMELL | ADAPTABLE |
| 203 | `csharpsquid:S3172` | Delegates should not be subtracted | BUG | INTENTIONAL |
| 204 | `csharpsquid:S4143` | Collection elements should not be replaced unconditionally | BUG | INTENTIONAL |
| 205 | `csharpsquid:S4035` | Classes implementing "IEquatable<T>" should be sealed | CODE_SMELL | INTENTIONAL |

---

## 5. Key C# Architectural Best Practices & Compliant Patterns

### 4.1. Prevention of SQL Injection (`roslyn.sonaranalyzer.security.cs:S3649`)
- **Never** concatenate unvalidated string inputs into ADO.NET, Dapper, or Entity Framework `FromSqlRaw`.
- **Compliant Pattern**:
  ```csharp
  // ADO.NET Parameterized Query
  const string sql = "SELECT Id, Name, Balance FROM Accounts WHERE CustomerId = @CustomerId";
  using var cmd = new SqlCommand(sql, connection);
  cmd.Parameters.Add(new SqlParameter("@CustomerId", SqlDbType.VarChar) { Value = customerId });
  using var reader = await cmd.ExecuteReaderAsync();
  ```

### 4.2. Insecure Deserialization Prevention (`roslyn.sonaranalyzer.security.cs:S5135`, `csharpsquid:S5773`)
- **Never** use `BinaryFormatter`, `NetDataContractSerializer`, or enable `TypeNameHandling.All` in Newtonsoft.Json.
- **Compliant Pattern**:
  ```csharp
  // Use System.Text.Json with explicit type binding
  var userProfile = JsonSerializer.Deserialize<UserProfileDto>(jsonString, new JsonSerializerOptions
  {
      PropertyNameCaseInsensitive = true,
      MaxDepth = 32
  });
  ```

### 4.3. Command & Subprocess Injection Prevention (`roslyn.sonaranalyzer.security.cs:S2076`, `S6350`)
- **Never** invoke system processes with `UseShellExecute = true` or concatenated user commands.
- **Compliant Pattern**:
  ```csharp
  var psi = new ProcessStartInfo
  {
      FileName = "ffmpeg",
      UseShellExecute = false,
      RedirectStandardOutput = true,
      CreateNoWindow = true
  };
  psi.ArgumentList.Add("-i");
  psi.ArgumentList.Add(sanitizedInputPath);
  using var process = Process.Start(psi);
  ```

### 4.4. Elimination of "async void" (`csharpsquid:S3168`)
- `async void` methods cannot be awaited and unhandled exceptions immediately terminate the worker process.
- **Rule**: Always return `Task` or `Task<T>`, reserving `async void` strictly for UI event handler delegates.

### 4.5. Complete Resource Disposal (`csharpsquid:S2930`, `csharpsquid:S2931`)
- Classes containing `IDisposable` or `IAsyncDisposable` members must implement `IDisposable` and release unmanaged resources deterministically.
- Always utilize C# 8+ `using var` declaration syntax.
