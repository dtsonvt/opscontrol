# Go SonarQube Coding Standards (Full Catalog)

This document contains the complete and exhaustive list of all **Blocker and High** SonarQube rules (total **36 rules**) for **Go** development at Central Retail.

---

## 1. Summary Overview

| Impact Severity | Rule Count | Primary Focus Areas |
|---|---|---|
| **BLOCKER & HIGH** | **36** | SQL Injection, Command Execution, HTTP Body Closure, DB Transaction Rollback, Goroutine Panics, Context Leaks |
| **MEDIUM** | **32** | Channel safety, Deadlock avoidance, Format string validation, Error wrapping |
| **TOTAL** | **68** | Complete Static Analysis Suite (Blocker + High + Medium) |

---

## 2. All 36 Go Blocker & High Rules

| STT | Rule Key | Rule Name | Type | Impact/Category |
|---|---|---|---|---|
| 1 | `go:S5659` | JWT should be signed and verified with strong cipher algorithms | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 2 | `go:S1186` | Functions should not be empty | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 3 | `go:S3329` | Cipher Block Chaining IVs should be unpredictable | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 4 | `go:S5344` | Passwords should not be stored in plaintext or with a fast hashing algorithm | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 5 | `go:S5542` | Encryption algorithms should be used with secure mode and padding scheme | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 6 | `go:S5547` | Cipher algorithms should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 7 | `go:S6437` | Credentials should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 8 | `go:S3776` | Cognitive Complexity of functions should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 9 | `go:S4423` | Weak SSL/TLS protocols should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 10 | `go:S4426` | Cryptographic keys should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 11 | `go:S1192` | String literals should not be duplicated | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 12 | `go:S131` | "switch" statements should have "default" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 13 | `go:S134` | Control flow statements "if", "for" and "switch" should not be nested too deeply | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 14 | `go:S4830` | Server certificates should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 15 | `go:S5443` | Temporary files should not be created in publicly writable directories | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 16 | `go:S5445` | Insecure temporary file creation methods should not be used | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 17 | `go:S2053` | Password hashing functions should use an unpredictable salt | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 18 | `go:S4790` | Weak hashing algorithms should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 19 | `go:S5527` | Server hostnames should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 20 | `go:S6418` | Secrets should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 21 | `gosecurity:S2076` | OS commands should not be vulnerable to command injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 22 | `gosecurity:S2083` | I/O function calls should not be vulnerable to path injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 23 | `gosecurity:S3649` | Database queries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 24 | `gosecurity:S5146` | HTTP request redirections should not be open to forging attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 25 | `gosecurity:S2091` | XPath expressions should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 26 | `gosecurity:S6096` | Extracting archives should not lead to zip slip vulnerabilities | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 27 | `godre:S8208` | HTTP response bodies should be closed to prevent resource leaks | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 28 | `godre:S8166` | Test functions should not call "t.Fatal" from separate goroutines | BUG | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 29 | `godre:S8168` | Database transactions should be properly handled with rollback mechanisms | BUG | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 30 | `godre:S8188` | Context cancellation functions should be deferred | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:LOW / INTENTIONAL |
| 31 | `godre:S8210` | Variables should be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 32 | `go:S1451` | Track lack of copyright and license headers | CODE_SMELL | MAINTAINABILITY:BLOCKER / RESPONSIBLE |
| 33 | `go:S1314` | Octal values should not be used | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 34 | `go:S1067` | Expressions should not be too complex | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 35 | `go:S126` | "if ... else if" constructs should end with "else" clauses | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 36 | `go:S1821` | "switch" statements should not be nested | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |

---

---

## 3. All 32 Go Medium Rules (Impact Severity = MEDIUM)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|---|---|---|---|---|
| 1 | `go:S1134` | Track uses of "FIXME" tags | CODE_SMELL | INTENTIONAL |
| 2 | `go:S2068` | Credentials should not be hard-coded | VULNERABILITY | RESPONSIBLE |
| 3 | `go:S103` | Lines should not be too long | CODE_SMELL | CONSISTENT |
| 4 | `go:S107` | Functions should not have too many parameters | CODE_SMELL | ADAPTABLE |
| 5 | `go:S108` | Nested blocks of code should not be left empty | CODE_SMELL | INTENTIONAL |
| 6 | `go:S1145` | Useless "if(true) {...}" and "if(false){...}" blocks should be removed | BUG | CONSISTENT |
| 7 | `go:S2077` | SQL queries should not be dynamically formatted | VULNERABILITY | INTENTIONAL |
| 8 | `go:S2245` | Pseudorandom number generators (PRNGs) should not be used in security contexts | VULNERABILITY | RESPONSIBLE |
| 9 | `go:S1763` | All code should be reachable | BUG | INTENTIONAL |
| 10 | `go:S1764` | Identical expressions should not be used on both sides of a binary operator | BUG | INTENTIONAL |
| 11 | `go:S1871` | Two branches in a conditional structure should not have exactly the same implementation | CODE_SMELL | ADAPTABLE |
| 12 | `go:S2612` | File permissions should not be set to world-accessible values | VULNERABILITY | CONSISTENT |
| 13 | `gosecurity:S5144` | Server-side requests should not be vulnerable to forging attacks | VULNERABILITY | INTENTIONAL |
| 14 | `gosecurity:S6350` | System command arguments constructed from user input should be validated | VULNERABILITY | INTENTIONAL |
| 15 | `godre:S8259` | Busy waiting loops should use proper synchronization | BUG | INTENTIONAL |
| 16 | `godre:S8205` | Named types should be used instead of anonymous structs for complex nested structures | CODE_SMELL | INTENTIONAL |
| 17 | `godre:S8213` | Package imports should be consistent and avoid redundancy | CODE_SMELL | CONSISTENT |
| 18 | `godre:S8239` | Context parameters should be reused instead of creating new background contexts | CODE_SMELL | INTENTIONAL |
| 19 | `godre:S8242` | Context should not be stored in struct fields | CODE_SMELL | CONSISTENT |
| 20 | `godre:S8261` | File existence checks followed by file creation should use atomic operations | VULNERABILITY | INTENTIONAL |
| 21 | `go:S2260` | Go parser failure | CODE_SMELL | CONSISTENT |
| 22 | `go:S104` | Files should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 23 | `go:S1110` | Redundant pairs of parentheses should be removed | CODE_SMELL | INTENTIONAL |
| 24 | `go:S1151` | "switch case" clauses should not have too many lines | CODE_SMELL | ADAPTABLE |
| 25 | `go:S122` | Statements should be on separate lines | CODE_SMELL | CONSISTENT |
| 26 | `go:S138` | Functions and methods should not have too many lines | CODE_SMELL | ADAPTABLE |
| 27 | `go:S1479` | "switch" statements should not have too many "case" clauses | CODE_SMELL | ADAPTABLE |
| 28 | `go:S1656` | Variables should not be self-assigned | BUG | INTENTIONAL |
| 29 | `go:S1862` | Related "if/else if" statements should not have the same condition | BUG | INTENTIONAL |
| 30 | `go:S2757` | Non-existent operators like "=+" should not be used | BUG | INTENTIONAL |
| 31 | `go:S3923` | All branches in a conditional structure should not have exactly the same implementation | BUG | INTENTIONAL |
| 32 | `go:S4144` | Functions should not have identical implementations | CODE_SMELL | ADAPTABLE |

---

## 4. Key Go Best Practices & Compliant Patterns

### 3.1. HTTP Response Body Closure (`godre:S8208`)
- Always close `resp.Body` after error checking to prevent socket connection exhaustion:
  ```go
  resp, err := client.Do(req)
  if err != nil {
      return nil, fmt.Errorf("http request failed: %w", err)
  }
  defer resp.Body.Close()
  ```

### 3.2. Database Transaction Safe Rollback (`godre:S8168`)
- Ensure transaction rollback is deferred immediately upon transaction begin:
  ```go
  tx, err := db.BeginTx(ctx, &sql.TxOptions{Isolation: sql.LevelReadCommitted})
  if err != nil {
      return err
  }
  defer tx.Rollback() // Safe: ignored if tx.Commit() succeeds

  if err := executeOperations(tx); err != nil {
      return err
  }
  return tx.Commit()
  ```

### 3.3. Context Cancellation Deferral (`godre:S8188`)
- Always call `cancel()` via `defer` to prevent timer / context goroutine leaks:
  ```go
  ctx, cancel := context.WithTimeout(parentCtx, 5*time.Second)
  defer cancel()
  ```

### 3.4. Goroutine Error & Panic Handling (`godre:S8166`)
- Never call testing fatal methods (`t.Fatal`, `t.FailNow`) from separate goroutines. Use channels to coordinate errors.
