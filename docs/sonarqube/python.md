# Python SonarQube Coding Standards (Full Catalog)

This document contains the complete and exhaustive list of all **Blocker and High** SonarQube rules (total **225 rules**) for **Python** development at Central Retail.

---

## 1. Summary Overview

| Language | Total Rules | Blocker & High Rules | Medium Rules | Total Cataloged |
|---|---|---|---|---|
| **Python (`py`)** | 498 | **225** (97 Blocker, 136 High) | **211** | **444 Rules** (Blocker + High + Medium) |

---

## 2. All 225 Python Blocker & High Rules

| STT | Rule Key | Rule Name | Type | Impact/Category |
|---|---|---|---|---|
| 1 | `pythonarchitecture:S7788` | Relationships should align with the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 2 | `pythonarchitecture:S7789` | Files should be located according to the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 3 | `pythonarchitecture:S8134` | Forbidden relationships should be removed to solve tangles as directed by the project's architect | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 4 | `pythonarchitecture:S8464` | Intended architecture components should be implemented | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 5 | `pythonarchitecture:S8483` | Architecture directive to rename a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 6 | `pythonarchitecture:S8484` | Architecture directive to move a component should be applied | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 7 | `pythonarchitecture:S8487` | Relationships should align with the interface design of the intended architecture | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 8 | `pythonenterprise:S7616` | Numerically stable PyTorch functions should be used instead of their unstable equivalents | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 9 | `pythonenterprise:S7675` | Tensor copying should use recommended methods | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 10 | `pythonenterprise:S7713` | Tensor operations should rely on automatic broadcasting instead of manual expansion | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 11 | `pythonenterprise:S7181` | PySpark Window functions should always specify a frame | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 12 | `pythonenterprise:S7468` | PySpark "dropDuplicates" subset argument should not be provided with an empty list | CODE_SMELL | RELIABILITY:HIGH / CONSISTENT |
| 13 | `pythonenterprise:S7469` | PySpark's "DataFrame" column names should be unique | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / CONSISTENT |
| 14 | `pythonenterprise:S7695` | "super()" calls should not be used in TorchScript methods | BUG | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / CONSISTENT |
| 15 | `pythonenterprise:S7702` | Specify "start_dim" when using "torch.flatten" to preserve batch dimension | CODE_SMELL | RELIABILITY:HIGH / CONSISTENT |
| 16 | `pythonenterprise:S7703` | Method calls should use parentheses when saving PyTorch model state | BUG | MAINTAINABILITY:HIGH, RELIABILITY:BLOCKER / INTENTIONAL |
| 17 | `pythonenterprise:S8434` | Time-dependent expressions should not be used in class attributes | BUG | SECURITY:HIGH, RELIABILITY:HIGH / INTENTIONAL |
| 18 | `pythonenterprise:S8435` | Sensitive data should not be passed in URL query parameters | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 19 | `pythonenterprise:S8437` | Class-Based Views should override "get_context_data" correctly | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 20 | `pythonenterprise:S8438` | Django view functions should declare URL parameters explicitly | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 21 | `pythonenterprise:S8439` | Django view functions should include all URL parameters in their signature | BUG | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 22 | `pythonenterprise:S8440` | Querysets should use "select_related()" or "prefetch_related()" to avoid N+1 queries | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 23 | `pythonenterprise:S8443` | Django Command classes should inherit from BaseCommand | BUG | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 24 | `pythonenterprise:S8486` | Django middleware should call super().__init__() with appropriate parameters | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 25 | `pythonsecurity:S5135` | Deserialization should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 26 | `pythonsecurity:S5334` | Dynamic code execution should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 27 | `pythonsecurity:S5131` | Endpoints should not be vulnerable to reflected cross-site scripting (XSS) attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 28 | `pythonsecurity:S5496` | Server-side templates should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 29 | `pythonsecurity:S2076` | OS commands should not be vulnerable to command injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 30 | `pythonsecurity:S2078` | LDAP queries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 31 | `pythonsecurity:S2083` | I/O function calls should not be vulnerable to path injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 32 | `pythonsecurity:S2631` | Regular expressions should not be vulnerable to Denial of Service attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 33 | `pythonsecurity:S3649` | Database queries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 34 | `pythonsecurity:S5146` | HTTP request redirections should not be open to forging attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 35 | `pythonsecurity:S5147` | NoSQL operations should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 36 | `pythonsecurity:S6680` | Loop boundaries should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 37 | `pythonsecurity:S6839` | HTTP response headers should not be vulnerable to response splitting attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 38 | `pythonsecurity:S2091` | XPath expressions should not be vulnerable to injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 39 | `pythonsecurity:S8701` | Agentic workflows should not be vulnerable to command injection attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 40 | `pythonsecurity:S8702` | Agentic workflows should not be vulnerable to SQL injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 41 | `pythonsecurity:S8704` | Agentic workflows should not be vulnerable to code injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 42 | `pythonsecurity:S8705` | Agentic workflows should not be vulnerable to argument injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 43 | `pythonsecurity:S8707` | Agentic workflows should not be vulnerable to path injection attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 44 | `pythonsecurity:S6096` | Extracting archives should not lead to zip slip vulnerabilities | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 45 | `python:S5852` | Regular expressions should not cause catastrophic backtracking | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 46 | `python:S1143` | Break, continue and return statements should not occur in "finally" blocks | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 47 | `python:S2115` | A secure password should be used when connecting to a database | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 48 | `python:S3329` | Cipher Block Chaining IVs should be unpredictable | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 49 | `python:S3776` | Cognitive Complexity of functions should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 50 | `python:S4502` | CSRF protections should not be disabled | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 51 | `python:S5712` | Some special methods should return "NotImplemented" instead of raising "NotImplementedError" | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 52 | `python:S5719` | Instance and class methods should have at least one positional parameter | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 53 | `python:S5747` | Bare "raise" statements should only be used in "except" blocks | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 54 | `python:S6928` | Python side effects should not be used inside a "tf.function" | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / CONSISTENT |
| 55 | `python:S2208` | Wildcard imports should not be used | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 56 | `python:S5607` | Operators should be used on compatible types | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 57 | `python:S5714` | Boolean expressions of exceptions should not be used in "except" statements | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 58 | `python:S5717` | Function parameters' default values should not be modified or assigned | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 59 | `python:S5720` | "self" should be the first argument to instance methods | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 60 | `python:S5722` | Special methods should have an expected number of parameters | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 61 | `python:S5724` | Property getter, setter and deleter methods should have the expected number of parameters | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 62 | `python:S5845` | Assertions comparing incompatible types should not be made | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 63 | `python:S5655` | Arguments given to functions should be of an expected type | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 64 | `python:S5659` | JWT should be signed and verified | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 65 | `python:S5727` | Comparison to None should not be constant | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 66 | `python:S6984` | Einops pattern should be valid | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 67 | `python:S6985` | Models should not be loaded with "torch.load" without restricting deserialization | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 68 | `python:S2159` | Unnecessary equality checks should not be made | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 69 | `python:S5547` | Cipher algorithms should be robust | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 70 | `python:S1186` | Functions and methods should not be empty | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 71 | `python:S2275` | String formatting should not lead to runtime errors | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 72 | `python:S4423` | Weak SSL/TLS protocols should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 73 | `python:S4426` | Cryptographic key generation should be based on strong parameters | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 74 | `python:S5542` | Encryption algorithms should be used with secure mode and padding scheme | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 75 | `python:S5549` | Function arguments should be passed only once | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 76 | `python:S5632` | Raised Exceptions must derive from BaseException | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 77 | `python:S5754` | "SystemExit" should be re-raised | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 78 | `python:S5756` | Calls should not be made to non-callable values | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 79 | `python:S6725` | Equality checks should not be made against "numpy.nan" | BUG | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 80 | `python:S7608` | S3 operations should verify bucket ownership using ExpectedBucketOwner parameter | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 81 | `python:S6727` | The abs_tol parameter should be provided when using math.isclose to compare values to 0 | BUG | SECURITY:LOW, RELIABILITY:HIGH, MAINTAINABILITY:LOW / INTENTIONAL |
| 82 | `python:S7931` | "NotImplemented" should not be used in boolean contexts | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 83 | `python:S2257` | Custom cryptographic algorithms should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 84 | `python:S5644` | Item operations should be done on objects supporting them | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 85 | `python:S6729` | np.nonzero should be preferred over np.where when only the condition parameter is set | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / CONSISTENT |
| 86 | `python:S6734` | inplace=True should not be used when modifying a Pandas DataFrame | CODE_SMELL | MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / CONSISTENT |
| 87 | `python:S6971` | Transformers should not be accessed directly when a Scikit-Learn Pipeline uses caching | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 88 | `python:S7943` | Template and str should not be concatenated directly | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 89 | `python:S4433` | LDAP connections should be authenticated | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 90 | `python:S4790` | Weak hashing algorithms should not be used | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 91 | `python:S5527` | Server hostnames should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 92 | `python:S5642` | "in" and "not in" operators should be used on objects supporting them | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 93 | `python:S6974` | Subclasses of Scikit-Learn's "BaseEstimator" should not set attributes ending with "_" in the "__init__" method | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / CONSISTENT |
| 94 | `python:S7942` | Template strings should be processed before use | BUG | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 95 | `python:S935` | Functions and methods should only return expected values | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 96 | `python:S2638` | Method overrides should not change contracts | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 97 | `python:S2734` | "__init__" should not return a value | BUG | RELIABILITY:BLOCKER / CONSISTENT |
| 98 | `python:S2755` | XML parsers should not be vulnerable to XXE attacks | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 99 | `python:S2876` | "__iter__" should return an iterator | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 100 | `python:S5905` | Assert should not be called on a tuple literal | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 101 | `python:S930` | The number and name of arguments passed to a function should match its parameters | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 102 | `python:S3403` | Identity operators should not be used with dissimilar types | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 103 | `python:S5707` | Exceptions' "__cause__" should be either an Exception or None | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 104 | `python:S5708` | Caught Exceptions must derive from BaseException | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 105 | `python:S5828` | The "open" builtin function should be called with a valid mode | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 106 | `python:S6900` | Numpy weekmask should have a valid value | CODE_SMELL | SECURITY:LOW, MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / CONSISTENT |
| 107 | `python:S6903` | Using timezone-aware "datetime" objects should be preferred over using "datetime.datetime.utcnow" and "datetime.datetime.utcfromtimestamp" | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / CONSISTENT |
| 108 | `python:S4828` | OS process signal parameters should be validated | CODE_SMELL | SECURITY:HIGH / CONSISTENT |
| 109 | `python:S5704` | Bare "raise" statements should not be used in "finally" blocks | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 110 | `python:S5709` | Custom Exception classes should inherit from "Exception" or one of its subclasses | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 111 | `python:S5915` | Assertions should not be made at the end of blocks expecting an exception | BUG | RELIABILITY:HIGH / ADAPTABLE |
| 112 | `python:S3862` | Iterable unpacking, "for-in" loops and "yield from" should use an Iterable object | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 113 | `python:S4830` | Server certificates should be verified during SSL/TLS connections | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 114 | `python:S5807` | Only defined names should be listed in "__all__" | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 115 | `python:S6265` | S3 buckets should not grant access to all users or authenticated users | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 116 | `python:S7488` | Use non-blocking sleep functions in asynchronous code | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 117 | `python:S7489` | Async functions should not contain synchronous OS calls | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 118 | `python:ExecStatementUsage` | The "exec" statement should not be used | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 119 | `python:S2710` | The first argument to class methods should follow the naming convention | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 120 | `python:S2711` | "yield" and "return" should not be used outside functions | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 121 | `python:S2823` | Only strings should be listed in "__all__" | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 122 | `python:S6270` | AWS resource-based policies should not grant public access | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 123 | `python:S7487` | Async functions should not contain synchronous subprocess calls | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 124 | `python:S134` | Control flow statements "if", "for", "while", "try" and "with" should not be nested too deeply | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 125 | `python:S1716` | "break" and "continue" should not be used outside a loop | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 126 | `python:S2712` | "return" with a value should not be used in a generator function | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 127 | `python:S7490` | Cancellation scopes should contain checkpoints | BUG | RELIABILITY:HIGH / CONSISTENT |
| 128 | `python:S7499` | Async functions should not contain synchronous HTTP client calls | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 129 | `python:S6281` | Amazon S3 bucket public access should be fully blocked | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 130 | `python:S7493` | Async functions should not contain synchronous file operations | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 131 | `python:S7497` | Cancellation exceptions should be re-raised after cleanup | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 132 | `python:S6304` | IAM policies should not grant access to all account resources | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 133 | `python:S7514` | Control flow statements should not be used inside TaskGroup or Nursery blocks | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 134 | `python:S6785` | GraphQL queries should not be vulnerable to Denial of Service attacks | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 135 | `python:S4487` | Unread "private" attributes should be removed | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 136 | `python:S6302` | Policies should not grant all privileges | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 137 | `python:S6781` | JWT secret keys should not be disclosed | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 138 | `python:S5344` | Passwords should not be stored in plaintext or with a fast hashing algorithm | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 139 | `python:S6317` | AWS IAM policies should limit the scope of permissions given | VULNERABILITY | SECURITY:HIGH / CONSISTENT |
| 140 | `python:S6437` | Credentials should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 141 | `python:S5797` | Constants should not be used as conditions | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 142 | `python:S6883` | The 12-hour format should be used with the AM/PM marker, otherwise the 24-hour format should be used | CODE_SMELL | MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / CONSISTENT |
| 143 | `python:S6887` | "pytz.timezone" should not be passed to the "datetime.datetime" constructor | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 144 | `python:S7613` | AWS Lambda handlers should return only JSON serializable values | BUG | RELIABILITY:HIGH, MAINTAINABILITY:LOW / CONSISTENT |
| 145 | `python:S7617` | Reserved environment variable names should not be overridden in Lambda functions | CODE_SMELL | MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / CONSISTENT |
| 146 | `python:S5439` | HTML autoescape mechanism should not be globally disabled | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 147 | `python:S7618` | Network calls in AWS Lambda functions shouldn't be made without explicit timeout parameters | BUG | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / INTENTIONAL |
| 148 | `python:S1192` | String literals should not be duplicated | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 149 | `python:S6882` | Constructor attributes of date and time objects should be in the range of possible values | CODE_SMELL | SECURITY:LOW, MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / CONSISTENT |
| 150 | `python:S6779` | Flask secret keys should not be disclosed | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 151 | `python:S7625` | Long-term AWS access keys should not be used directly in code | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 152 | `python:S5443` | Temporary files should not be created in publicly writable directories | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 153 | `python:S5445` | Insecure temporary file creation methods should not be used | VULNERABILITY | SECURITY:HIGH / INTENTIONAL |
| 154 | `python:S6894` | Dates should be formatted correctly when using "pandas.to_datetime" with "dayfirst" or "yearfirst" arguments | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / CONSISTENT |
| 155 | `python:S7506` | Dictionary comprehension should not use a static key | CODE_SMELL | RELIABILITY:HIGH / INTENTIONAL |
| 156 | `python:S2053` | Password hashing functions should use an unpredictable salt | VULNERABILITY | SECURITY:HIGH / RESPONSIBLE |
| 157 | `python:S6418` | Secrets should not be hard-coded | VULNERABILITY | SECURITY:BLOCKER / RESPONSIBLE |
| 158 | `python:S6890` | "zoneinfo" should be preferred to "pytz" when using Python 3.9 and later | CODE_SMELL | SECURITY:LOW, MAINTAINABILITY:HIGH, RELIABILITY:MEDIUM / CONSISTENT |
| 159 | `python:S7501` | Async functions should not contain input() calls | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 160 | `python:S7502` | Asyncio tasks should be saved to prevent premature garbage collection | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 161 | `python:S6329` | Public network access to cloud resources should be disabled | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 162 | `python:S6333` | AWS API Gateway should require authentication | VULNERABILITY | SECURITY:BLOCKER / INTENTIONAL |
| 163 | `python:S5779` | Assertions should not be made within the try block of a try-except catching AssertionError | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 164 | `python:S8385` | "send_file" should specify "mimetype" or "download_name" when used with file-like objects | BUG | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 165 | `python:S8389` | FastAPI file upload endpoints should use "Form()" with Pydantic validators instead of "Body()" or "Depends()" | VULNERABILITY | SECURITY:BLOCKER, MAINTAINABILITY:HIGH, RELIABILITY:BLOCKER / CONSISTENT |
| 166 | `python:S8392` | Web servers should not bind to all network interfaces | VULNERABILITY | SECURITY:BLOCKER / CONSISTENT |
| 167 | `python:S8396` | Optional Pydantic fields should have explicit default values | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 168 | `python:S8397` | FastAPI applications should be passed as import strings when using reload, debug, or workers | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 169 | `python:S8904` | BeautifulSoup elements should be checked for None before accessing | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 170 | `python:S8572` | "logging.exception()" should be used instead of "logging.error()" in exception handlers | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 171 | `python:S2187` | TestCases should contain tests | CODE_SMELL | MAINTAINABILITY:BLOCKER / ADAPTABLE |
| 172 | `python:S8370` | Query parameters should not be used in Flask POST requests | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 173 | `python:S8371` | HTTP headers should be accessed safely to avoid KeyError exceptions | BUG | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 174 | `python:S8374` | Flask class-based view decorators should be applied using the "decorators" attribute | BUG | SECURITY:BLOCKER, MAINTAINABILITY:HIGH, RELIABILITY:BLOCKER / INTENTIONAL |
| 175 | `python:S8375` | Flask "preprocess_request()" return values should be handled | BUG | SECURITY:BLOCKER, MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 176 | `python:S8490` | Enum classes should not be decorated with "@dataclass" | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 177 | `python:S8493` | "StopIteration" should not be raised inside generators | BUG | MAINTAINABILITY:HIGH, RELIABILITY:BLOCKER / INTENTIONAL |
| 178 | `python:S8494` | Attributes should only be assigned if they are declared in "__slots__" | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 179 | `python:S8495` | Functions should return tuples of consistent length | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 180 | `python:S8554` | Logging statements should follow Python best practices | CODE_SMELL | RELIABILITY:LOW, MAINTAINABILITY:HIGH / CONSISTENT |
| 181 | `python:S8966` | pydantic-core serialization calls should provide fallback handlers | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 182 | `python:S8973` | Double leading underscores should not be used for private attributes in Pydantic models | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 183 | `python:S8974` | "json_schema_input_type" should not be used with "mode='after'" field validators | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 184 | `python:S8400` | Endpoints returning 204 status should have an empty response body | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 185 | `python:S8401` | Child routers should be included before parent router registration | BUG | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 186 | `python:S8405` | TestClient requests should use "content" parameter for bytes or text | CODE_SMELL | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 187 | `python:S8411` | FastAPI path parameters should be included in route function signatures | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 188 | `python:S8413` | Router prefixes should be defined during "APIRouter" initialization | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 189 | `python:S8414` | CORSMiddleware should be added last in the middleware chain | CODE_SMELL | MAINTAINABILITY:BLOCKER, RELIABILITY:BLOCKER / INTENTIONAL |
| 190 | `python:S8415` | HTTPException responses should be documented in endpoint metadata | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 191 | `python:S8500` | Comparison methods should be defined completely | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 192 | `python:S8504` | Property methods should have a return statement | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 193 | `python:S8505` | "@singledispatch" and "@singledispatchmethod" should not be confused | BUG | MAINTAINABILITY:HIGH, RELIABILITY:BLOCKER / INTENTIONAL |
| 194 | `python:S8508` | Mutable default values should not be used with "dict.fromkeys()" or "ContextVar()" | BUG | MAINTAINABILITY:HIGH, RELIABILITY:BLOCKER / INTENTIONAL |
| 195 | `python:S8520` | "sum()" should not be used with an empty list to concatenate lists | CODE_SMELL | RELIABILITY:HIGH / INTENTIONAL |
| 196 | `python:S8509` | Classes should not inherit from the same base class multiple times | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 197 | `python:S8510` | Loop variables should not be reused in nested loops | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:HIGH / INTENTIONAL |
| 198 | `python:S8511` | Multiple inheritance should not create Method Resolution Order (MRO) conflicts | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 199 | `python:S8512` | Class fields should not be defined multiple times | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |
| 200 | `python:S8514` | Dataclass attributes should use type annotations | CODE_SMELL | RELIABILITY:HIGH, MAINTAINABILITY:MEDIUM / CONSISTENT |
| 201 | `python:S8515` | TypeVars should not be both covariant and contravariant | BUG | MAINTAINABILITY:HIGH, RELIABILITY:BLOCKER / INTENTIONAL |
| 202 | `python:S8516` | Group iterators from "itertools.groupby" should not be reused | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 203 | `pythonbugs:S3518` | Zero should not be a possible denominator | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 204 | `python:S2733` | "__exit__" should accept type, value, and traceback arguments | BUG | RELIABILITY:BLOCKER / CONSISTENT |
| 205 | `pythonbugs:S5633` | Dictionary unpacking should only be done with "mapping" objects | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 206 | `pythonbugs:S6899` | datetime.datetime objects should not be compared with datetime.date objects | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 207 | `pythonbugs:S6886` | offset-naive datetime.time and datetime.datetime objects should not be compared with offset-aware ones | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 208 | `python:BackticksUsage` | Backticks should not be used | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 209 | `python:S5953` | Variables, classes and functions should be either defined or imported | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 210 | `python:S1845` | Methods and field names should not differ only by capitalization | CODE_SMELL | MAINTAINABILITY:BLOCKER / CONSISTENT |
| 211 | `python:ClassComplexity` | Cyclomatic Complexity of classes should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / CONSISTENT |
| 212 | `python:S2190` | Recursion should not be infinite | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 213 | `python:S3827` | Variables, classes and functions should be defined before being used | BUG | RELIABILITY:BLOCKER / INTENTIONAL |
| 214 | `python:S1451` | Track lack of copyright and license headers | CODE_SMELL | MAINTAINABILITY:BLOCKER / RESPONSIBLE |
| 215 | `python:S3516` | Functions returns should not be invariant | CODE_SMELL | MAINTAINABILITY:BLOCKER / INTENTIONAL |
| 216 | `pythonbugs:S6464` | Non-existent dictionary keys should not be accessed | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 217 | `pythonbugs:S6465` | Unpacking should be done with the same number of elements of the iterable. | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 218 | `pythonbugs:S6466` | Accessing sequence elements should not trigger an IndexError | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 219 | `python:S5856` | Regular expressions should be syntactically valid | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 220 | `python:S6001` | Back references in regular expressions should only refer to capturing groups that are matched before the reference | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 221 | `python:S6002` | Regex lookahead assertions should not be contradictory | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 222 | `python:S5996` | Regex boundaries should not be used in a way that can never be matched | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 223 | `python:FunctionComplexity` | Cyclomatic Complexity of functions should not be too high | CODE_SMELL | MAINTAINABILITY:HIGH / ADAPTABLE |
| 224 | `python:S5994` | Regex patterns following a possessive quantifier should not always fail | BUG | RELIABILITY:HIGH / INTENTIONAL |
| 225 | `python:S5361` | `str.replace` should be preferred to `re.sub` | CODE_SMELL | MAINTAINABILITY:HIGH / INTENTIONAL |

---

---

## 3. All 211 Python Medium Rules (Impact Severity = MEDIUM)

| STT | Rule Key | Rule Name | Type | Clean Code Category |
|---|---|---|---|---|
| 1 | `pythonenterprise:S7698` | AI agent code execution should be sandboxed | VULNERABILITY | RESPONSIBLE |
| 2 | `pythonenterprise:S7191` | "withColumns" method should be preferred over "withColumn" when multiple columns are specified | CODE_SMELL | INTENTIONAL |
| 3 | `pythonenterprise:S7192` | The "how" parameter should be specified when joining two PySpark DataFrames | CODE_SMELL | CONSISTENT |
| 4 | `pythonenterprise:S7193` | PySpark DataFrame toPandas function should be avoided | CODE_SMELL | INTENTIONAL |
| 5 | `pythonenterprise:S7182` | The "subset" argument should be provided when using PySpark DataFrame "dropDuplicates" method | CODE_SMELL | CONSISTENT |
| 6 | `pythonenterprise:S7187` | PySpark Pandas DataFrame columns should not use a reserved name | CODE_SMELL | CONSISTENT |
| 7 | `pythonenterprise:S7195` | PySpark lit(None) should be used when populating empty columns | CODE_SMELL | CONSISTENT |
| 8 | `pythonenterprise:S7196` | Complex logic provided to PySpark "withColumn", "filter" and "when"  methods should be refactored into separate expressions | CODE_SMELL | ADAPTABLE |
| 9 | `pythonenterprise:S7469` | PySpark's "DataFrame" column names should be unique | CODE_SMELL | CONSISTENT |
| 10 | `pythonenterprise:S7470` | PySpark's "RDD.groupByKey", when used in conjunction with "RDD.mapValues" with a commutative and associative operation, should be replaced by "RDD.reduceByKey" | CODE_SMELL | INTENTIONAL |
| 11 | `pythonenterprise:S7471` | "master" and "appName" should be set when constructing PySpark "SparkContext"s and "SparkSession"s | CODE_SMELL | CONSISTENT |
| 12 | `pythonenterprise:S7693` | AI agents should be protected with guardrails | VULNERABILITY | CONSISTENT |
| 13 | `pythonenterprise:S7704` | PyTorch module classes should not be instantiated inline in forward methods | CODE_SMELL | CONSISTENT |
| 14 | `pythonenterprise:S7706` | Use PyTorch Lightning's built-in checkpointing instead of manual checkpoint saving | CODE_SMELL | CONSISTENT |
| 15 | `pythonenterprise:S7708` | Tensors should not be concatenated incrementally in loops | CODE_SMELL | INTENTIONAL |
| 16 | `pythonenterprise:S7189` | PySpark DataFrames used multiple times should be cached or persisted | CODE_SMELL | INTENTIONAL |
| 17 | `pythonenterprise:S8437` | Class-Based Views should override "get_context_data" correctly | BUG | INTENTIONAL |
| 18 | `pythonsecurity:S5144` | Server-side requests should not be vulnerable to forging attacks | VULNERABILITY | INTENTIONAL |
| 19 | `pythonsecurity:S6287` | Applications should not create session cookies from untrusted input | VULNERABILITY | INTENTIONAL |
| 20 | `pythonsecurity:S6350` | System command arguments constructed from user input should be validated | VULNERABILITY | INTENTIONAL |
| 21 | `pythonsecurity:S6639` | Memory allocations should not be vulnerable to Denial of Service attacks | VULNERABILITY | INTENTIONAL |
| 22 | `pythonsecurity:S7044` | Server-side requests should not be vulnerable to traversing attacks | VULNERABILITY | INTENTIONAL |
| 23 | `pythonsecurity:S6547` | Environment variables should not be defined from untrusted input | VULNERABILITY | RESPONSIBLE |
| 24 | `pythonsecurity:S6549` | Accessing files should not lead to filesystem oracle attacks | VULNERABILITY | RESPONSIBLE |
| 25 | `pythonsecurity:S8703` | Agentic workflows should not be vulnerable to server-side request forgery | VULNERABILITY | INTENTIONAL |
| 26 | `pythonsecurity:S8706` | Agentic workflows should not be vulnerable to connection string injection | VULNERABILITY | INTENTIONAL |
| 27 | `python:S1134` | Track uses of "FIXME" tags | CODE_SMELL | INTENTIONAL |
| 28 | `python:NoSonar` | Track uses of "NOSONAR" comments | CODE_SMELL | INTENTIONAL |
| 29 | `python:S1144` | Unused class-private methods should be removed | CODE_SMELL | INTENTIONAL |
| 30 | `python:S2201` | Return values from functions without side effects should not be ignored | BUG | INTENTIONAL |
| 31 | `python:S5860` | Names of regular expressions named groups should be used | CODE_SMELL | INTENTIONAL |
| 32 | `python:S5864` | Type checks shouldn't be confusing | CODE_SMELL | INTENTIONAL |
| 33 | `python:S6709` | Results that depend on random number generation should be reproducible | CODE_SMELL | CONSISTENT |
| 34 | `python:S6711` | numpy.random.Generator should be preferred to numpy.random.RandomState | CODE_SMELL | CONSISTENT |
| 35 | `python:S6714` | Passing a list to np.array should be preferred over passing a generator | CODE_SMELL | INTENTIONAL |
| 36 | `python:S6928` | Python side effects should not be used inside a "tf.function" | CODE_SMELL | CONSISTENT |
| 37 | `python:S6925` | The "validate_indices" argument should not be set for "tf.gather" function call | CODE_SMELL | CONSISTENT |
| 38 | `python:S6929` | The reduction axis/dimension should be specified when using reduction operations | CODE_SMELL | INTENTIONAL |
| 39 | `python:InequalityUsage` | "<>" should not be used to test inequality | CODE_SMELL | CONSISTENT |
| 40 | `python:S1244` | Floating point numbers should not be tested for equality | BUG | INTENTIONAL |
| 41 | `python:S5843` | Regular expressions should not be too complicated | CODE_SMELL | INTENTIONAL |
| 42 | `python:S5899` | Test methods should be discoverable | CODE_SMELL | INTENTIONAL |
| 43 | `python:S6740` | 'dtype' parameter should be provided when using 'pandas.read_csv' or 'pandas.read_table' | CODE_SMELL | INTENTIONAL |
| 44 | `python:S6741` | The "pandas.DataFrame.to_numpy()" method should be preferred to the "pandas.DataFrame.values" attribute | CODE_SMELL | CONSISTENT |
| 45 | `python:S6742` | pandas.pipe method should be preferred over long chains of instructions | CODE_SMELL | CONSISTENT |
| 46 | `python:S6982` | "model.eval()" or "model.train()" should be called after loading the state of a PyTorch model | CODE_SMELL | INTENTIONAL |
| 47 | `python:S5890` | Values assigned to variables should match their type annotations | CODE_SMELL | INTENTIONAL |
| 48 | `python:S2245` | Pseudorandom number generators (PRNGs) should not be used in security contexts | VULNERABILITY | RESPONSIBLE |
| 49 | `python:S3457` | String formatting should be used correctly | CODE_SMELL | INTENTIONAL |
| 50 | `python:S3699` | The output of functions that don't return anything should not be used | BUG | INTENTIONAL |
| 51 | `python:S5780` | Expressions creating dictionaries should not have duplicate keys | CODE_SMELL | INTENTIONAL |
| 52 | `python:S5781` | Expressions creating sets should not have duplicate values | CODE_SMELL | INTENTIONAL |
| 53 | `python:S7609` | AWS CloudWatch metrics namespace should not begin with `AWS/` | CODE_SMELL | CONSISTENT |
| 54 | `python:S1045` | All "except" blocks should be able to catch exceptions | BUG | INTENTIONAL |
| 55 | `python:S5886` | Function return types should be consistent with their type hint | CODE_SMELL | INTENTIONAL |
| 56 | `python:S6730` | Deprecated NumPy aliases of built-in types should not be used | CODE_SMELL | CONSISTENT |
| 57 | `python:S6734` | inplace=True should not be used when modifying a Pandas DataFrame | CODE_SMELL | CONSISTENT |
| 58 | `python:S6735` | When using pandas.merge or pandas.join, the parameters on, how and validate should be provided | CODE_SMELL | INTENTIONAL |
| 59 | `python:S6971` | Transformers should not be accessed directly when a Scikit-Learn Pipeline uses caching | BUG | INTENTIONAL |
| 60 | `python:S6972` | Nested estimator parameters modification in a Pipeline should refer to valid parameters | CODE_SMELL | CONSISTENT |
| 61 | `python:S6973` | Important hyperparameters should be specified for machine learning libraries' estimators and optimizers | CODE_SMELL | CONSISTENT |
| 62 | `python:S6978` | Subclasses of "torch.nn.Module" should call the initializer | BUG | INTENTIONAL |
| 63 | `python:S6974` | Subclasses of Scikit-Learn's "BaseEstimator" should not set attributes ending with "_" in the "__init__" method | CODE_SMELL | CONSISTENT |
| 64 | `python:S6979` | "torch.tensor" should be used instead of "torch.autograd.Variable" | CODE_SMELL | CONSISTENT |
| 65 | `python:S1515` | Functions and lambdas should not reference variables defined in enclosing loops | CODE_SMELL | INTENTIONAL |
| 66 | `python:S1542` | Function names should comply with a naming convention | CODE_SMELL | CONSISTENT |
| 67 | `python:S1763` | All code should be reachable | BUG | INTENTIONAL |
| 68 | `python:S1764` | Identical expressions should not be used on both sides of a binary operator | BUG | INTENTIONAL |
| 69 | `python:S1871` | Two branches in a conditional structure should not have exactly the same implementation | CODE_SMELL | ADAPTABLE |
| 70 | `python:S2612` | File permissions should not be set to world-accessible values | VULNERABILITY | CONSISTENT |
| 71 | `python:S905` | Non-empty statements should change control flow or have at least one side-effect | BUG | INTENTIONAL |
| 72 | `python:S6900` | Numpy weekmask should have a valid value | CODE_SMELL | CONSISTENT |
| 73 | `python:S6903` | Using timezone-aware "datetime" objects should be preferred over using "datetime.datetime.utcnow" and "datetime.datetime.utcfromtimestamp" | CODE_SMELL | CONSISTENT |
| 74 | `python:S6908` | "tensorflow.function" should not be recursive | CODE_SMELL | CONSISTENT |
| 75 | `python:S6911` | "tf.function" should not depend on global or free Python variables | CODE_SMELL | CONSISTENT |
| 76 | `python:S6918` | "tf.Variable" objects should be singletons when created inside of a "tf.function" | CODE_SMELL | CONSISTENT |
| 77 | `python:S5706` | Special method "__exit__" should not re-raise the provided exception | CODE_SMELL | INTENTIONAL |
| 78 | `python:S5914` | Assertions should not fail or succeed unconditionally | CODE_SMELL | INTENTIONAL |
| 79 | `python:S6919` | The "input_shape" parameter should not be specified for "tf.keras.Model" subclasses | CODE_SMELL | CONSISTENT |
| 80 | `python:S3984` | Exceptions should not be created without being raised | BUG | INTENTIONAL |
| 81 | `python:S3985` | Unused private nested classes should be removed | CODE_SMELL | INTENTIONAL |
| 82 | `python:S5806` | Builtins should not be shadowed by local variables | CODE_SMELL | INTENTIONAL |
| 83 | `python:S6275` | EBS volumes should be encrypted | VULNERABILITY | RESPONSIBLE |
| 84 | `python:S6396` | Superfluous curly brace quantifiers should be avoided | CODE_SMELL | INTENTIONAL |
| 85 | `python:S7484` | Events should be used instead of `sleep` in asynchronous loops | CODE_SMELL | INTENTIONAL |
| 86 | `python:S1854` | Unused assignments should be removed | CODE_SMELL | INTENTIONAL |
| 87 | `python:S2836` | Loops without "break" should not have "else" clauses | CODE_SMELL | INTENTIONAL |
| 88 | `python:S5042` | Expanding archive files should not be done without controlling resource consumption | CODE_SMELL | INTENTIONAL |
| 89 | `python:S6243` | Reusable resources should be initialized at construction time of Lambda functions | CODE_SMELL | INTENTIONAL |
| 90 | `python:S6377` | XML signatures should be validated securely | VULNERABILITY | CONSISTENT |
| 91 | `python:S7483` | Asynchronous functions should not accept timeout parameters | CODE_SMELL | ADAPTABLE |
| 92 | `python:S7497` | Cancellation exceptions should be re-raised after cleanup | BUG | INTENTIONAL |
| 93 | `python:S2068` | Credentials should not be hard-coded | VULNERABILITY | RESPONSIBLE |
| 94 | `python:S6542` | Any should not be used as a type hint | CODE_SMELL | INTENTIONAL |
| 95 | `python:S6543` | Type hints of generic types should specify their type parameters | CODE_SMELL | INTENTIONAL |
| 96 | `python:S6546` | Union type expressions should be preferred over "typing.Union" in type hints | CODE_SMELL | INTENTIONAL |
| 97 | `python:S6663` | Sequence indexes must have an __index__ method | BUG | CONSISTENT |
| 98 | `python:S7510` | The "sorted" function call should not be passed to the "reversed" function as an argument | CODE_SMELL | CONSISTENT |
| 99 | `python:S7511` | Passing a reversed iterable to "set()", "sorted()", or "reversed()" should be avoided | CODE_SMELL | CONSISTENT |
| 100 | `python:S7517` | Iteration over a dictionary key value pairs should be done with the items() method call | CODE_SMELL | CONSISTENT |
| 101 | `python:S7632` | Issue suppression comment should have the correct format | CODE_SMELL | CONSISTENT |
| 102 | `python:S112` | "Exception" and "BaseException" should not be raised | CODE_SMELL | INTENTIONAL |
| 103 | `python:S6786` | GraphQL introspection should be disabled in production | VULNERABILITY | RESPONSIBLE |
| 104 | `python:S107` | Functions, methods and lambdas should not have too many parameters | CODE_SMELL | ADAPTABLE |
| 105 | `python:S6303` | Amazon RDS resources should be encrypted at rest | VULNERABILITY | RESPONSIBLE |
| 106 | `python:S6308` | OpenSearch domains should have encryption at rest enabled | VULNERABILITY | RESPONSIBLE |
| 107 | `python:S6540` | Function parameters should have type hints | CODE_SMELL | INTENTIONAL |
| 108 | `python:S6662` | Set members and dictionary keys should be hashable | BUG | CONSISTENT |
| 109 | `python:S6554` | Django models should define a "__str__" method | CODE_SMELL | INTENTIONAL |
| 110 | `python:S6559` | Fields of a Django ModelForm should be defined explicitly | CODE_SMELL | CONSISTENT |
| 111 | `python:S6795` | Generic type statements should not use "TypeVars" | CODE_SMELL | CONSISTENT |
| 112 | `python:S6799` | "f-strings" should not be nested too deeply | CODE_SMELL | CONSISTENT |
| 113 | `python:S2077` | SQL queries should not be dynamically formatted | VULNERABILITY | INTENTIONAL |
| 114 | `python:S6319` | SageMaker notebook instances should be encrypted at rest | VULNERABILITY | RESPONSIBLE |
| 115 | `python:S6792` | Generic classes should be defined using the type parameter syntax | CODE_SMELL | CONSISTENT |
| 116 | `python:S6796` | Generic functions should be defined using the type parameter syntax | CODE_SMELL | CONSISTENT |
| 117 | `python:S5795` | Identity comparisons should not be used with cached types | CODE_SMELL | CONSISTENT |
| 118 | `python:S5796` | New objects should not be created only to check their identity | BUG | INTENTIONAL |
| 119 | `python:S5799` | Implicit string and byte concatenations should not be confusing | CODE_SMELL | INTENTIONAL |
| 120 | `python:S6552` | The '@receiver' (Django) and '@route' (Flask) decorators should be the outermost decorators | BUG | INTENTIONAL |
| 121 | `python:S6794` | Type aliases should be declared with a "type" statement | CODE_SMELL | CONSISTENT |
| 122 | `python:S6883` | The 12-hour format should be used with the AM/PM marker, otherwise the 24-hour format should be used | CODE_SMELL | CONSISTENT |
| 123 | `python:S7617` | Reserved environment variable names should not be overridden in Lambda functions | CODE_SMELL | CONSISTENT |
| 124 | `python:S7618` | Network calls in AWS Lambda functions shouldn't be made without explicit timeout parameters | BUG | INTENTIONAL |
| 125 | `python:S6882` | Constructor attributes of date and time objects should be in the range of possible values | CODE_SMELL | CONSISTENT |
| 126 | `python:S7503` | Async functions should use async features | CODE_SMELL | CONSISTENT |
| 127 | `python:S7619` | "botocore.exceptions.ClientError" should be explicitly caught and handled | CODE_SMELL | CONSISTENT |
| 128 | `python:S6538` | Function returns should have type hints | CODE_SMELL | INTENTIONAL |
| 129 | `python:S6894` | Dates should be formatted correctly when using "pandas.to_datetime" with "dayfirst" or "yearfirst" arguments | CODE_SMELL | CONSISTENT |
| 130 | `python:S7620` | AWS Lambda handlers should clean up temporary files in /tmp directory | BUG | INTENTIONAL |
| 131 | `python:S7621` | AWS waiters should be used instead of custom polling loops | CODE_SMELL | INTENTIONAL |
| 132 | `python:S6468` | ExceptionGroup and BaseExceptionGroup should not be caught with except* | BUG | INTENTIONAL |
| 133 | `python:S6890` | "zoneinfo" should be preferred to "pytz" when using Python 3.9 and later | CODE_SMELL | CONSISTENT |
| 134 | `python:S7507` | "defaultdict" should not be initialized with "default_factory" as a keyword argument | CODE_SMELL | CONSISTENT |
| 135 | `python:S7622` | boto3 operations that support pagination should be performed using paginators or manual pagination handling | CODE_SMELL | CONSISTENT |
| 136 | `python:S5247` | Auto-escaping in HTML template engines should not be disabled | VULNERABILITY | INTENTIONAL |
| 137 | `python:S6328` | Replacement strings should reference existing regular expression groups | BUG | INTENTIONAL |
| 138 | `python:S6330` | SQS queues should be encrypted | VULNERABILITY | RESPONSIBLE |
| 139 | `python:S6463` | Security groups should not allow unrestricted outbound traffic | VULNERABILITY | INTENTIONAL |
| 140 | `python:S5122` | Cross-Origin Resource Sharing (CORS) policy should be restricted to trusted origins | VULNERABILITY | INTENTIONAL |
| 141 | `python:S6331` | Regular expressions should not contain empty groups | CODE_SMELL | INTENTIONAL |
| 142 | `python:S6332` | Amazon EFS file systems should be encrypted | VULNERABILITY | RESPONSIBLE |
| 143 | `python:S5863` | Assertions should not be given twice the same argument | BUG | INTENTIONAL |
| 144 | `python:S5976` | Similar tests should be grouped in a single Parameterized test | CODE_SMELL | CONSISTENT |
| 145 | `python:S3415` | Assertion arguments should be passed in the correct order | CODE_SMELL | INTENTIONAL |
| 146 | `python:S5778` | Only one method invocation is expected when testing runtime exceptions | CODE_SMELL | INTENTIONAL |
| 147 | `python:S5958` | Tests should check which exception is thrown | CODE_SMELL | ADAPTABLE |
| 148 | `python:S6863` | Flask error handlers should set HTTP status code | BUG | ADAPTABLE |
| 149 | `python:S6965` | REST API actions should be annotated with an HTTP verb attribute | CODE_SMELL | CONSISTENT |
| 150 | `python:S8900` | Deprecated Beautiful Soup methods should be replaced with their modern equivalents | CODE_SMELL | CONSISTENT |
| 151 | `python:S8903` | HTML elements should be created with "new_tag()" instead of inserting raw HTML strings | CODE_SMELL | CONSISTENT |
| 152 | `python:S8905` | BeautifulSoup parser should be explicitly specified | CODE_SMELL | INTENTIONAL |
| 153 | `python:S8906` | CSS selectors should be used when selecting elements with multiple required classes | BUG | INTENTIONAL |
| 154 | `python:S8685` | Mutable or stateful values should not be used as default values in dataclass attributes | BUG | INTENTIONAL |
| 155 | `python:S8786` | Regular expressions should not cause non-linear backtracking | CODE_SMELL | INTENTIONAL |
| 156 | `python:S8963` | Pydantic models should not use multiple inheritance with conflicting configurations | CODE_SMELL | INTENTIONAL |
| 157 | `python:S8503` | Membership tests should not use empty collections | BUG | INTENTIONAL |
| 158 | `python:S8507` | TypeVar, ParamSpec, and NewType names should match their assigned variable names | CODE_SMELL | INTENTIONAL |
| 159 | `python:S8513` | "startswith" and "endswith" calls should use tuples instead of multiple "or" operators | CODE_SMELL | INTENTIONAL |
| 160 | `python:S8514` | Dataclass attributes should use type annotations | CODE_SMELL | CONSISTENT |
| 161 | `python:S8517` | "sorted()" should not be used with indexing to find minimum or maximum values | CODE_SMELL | INTENTIONAL |
| 162 | `python:S8518` | "enumerate()" values should be unpacked instead of using index lookups | CODE_SMELL | INTENTIONAL |
| 163 | `python:S8519` | "list(...)[0]" should not be used to get the first element | CODE_SMELL | INTENTIONAL |
| 164 | `python:S1172` | Unused function parameters should be removed | CODE_SMELL | INTENTIONAL |
| 165 | `python:PreIncrementDecrement` | Increment and decrement operators should not be used | BUG | INTENTIONAL |
| 166 | `python:S3801` | Functions should use "return" consistently | CODE_SMELL | INTENTIONAL |
| 167 | `python:S3923` | All branches in a conditional structure should not have exactly the same implementation | BUG | INTENTIONAL |
| 168 | `python:S1717` | "\" should only be used as an escape character outside of raw strings | BUG | CONSISTENT |
| 169 | `python:CommentRegularExpression` | Track comments matching a regular expression | CODE_SMELL | CONSISTENT |
| 170 | `python:S1720` | Docstrings should be defined | CODE_SMELL | CONSISTENT |
| 171 | `python:S1656` | Variables should not be self-assigned | BUG | INTENTIONAL |
| 172 | `python:S2757` | Non-existent operators like "=+" should not be used | BUG | INTENTIONAL |
| 173 | `python:S6553` | 'null=True' should not be used on string-based fields in Django models | CODE_SMELL | CONSISTENT |
| 174 | `python:S6556` | "locals()" should not be passed to a Django "render()" function | CODE_SMELL | CONSISTENT |
| 175 | `python:S1751` | Loops with at most one iteration should be refactored | BUG | INTENTIONAL |
| 176 | `python:FileComplexity` | Files should not be too complex | CODE_SMELL | CONSISTENT |
| 177 | `python:S6537` | Octal escape sequences should not be used in regular expressions | CODE_SMELL | INTENTIONAL |
| 178 | `python:S2761` | Doubled prefix operators "not" and "~" should not be used | CODE_SMELL | INTENTIONAL |
| 179 | `python:S3981` | Collection sizes and array length comparisons should make sense | BUG | INTENTIONAL |
| 180 | `python:S6560` | The "safe" flag should be set to "False" when serializing non-dictionary objects in Django JSON-encoded responses. | BUG | INTENTIONAL |
| 181 | `pythonbugs:S2259` | Attributes should not be accessed on "None" values | BUG | INTENTIONAL |
| 182 | `pythonbugs:S2589` | Boolean expressions should not be gratuitous | CODE_SMELL | INTENTIONAL |
| 183 | `pythonbugs:S2583` | Conditionally executed code should be reachable | BUG | INTENTIONAL |
| 184 | `pythonbugs:S6417` | Collections should not be modified while they are iterated | BUG | INTENTIONAL |
| 185 | `python:S5850` | Alternatives in regular expressions should be grouped when used with anchors | BUG | INTENTIONAL |
| 186 | `python:S5855` | Regex alternatives should not be redundant | BUG | INTENTIONAL |
| 187 | `python:S1142` | Functions should not contain too many return statements | CODE_SMELL | INTENTIONAL |
| 188 | `python:S1700` | A field should not duplicate the name of its containing class | CODE_SMELL | CONSISTENT |
| 189 | `python:S5868` | Unicode Grapheme Clusters should be avoided inside regex character classes | BUG | INTENTIONAL |
| 190 | `python:S5869` | Character classes in regular expressions should not contain the same character twice | CODE_SMELL | INTENTIONAL |
| 191 | `python:S6019` | Reluctant quantifiers in regular expressions should be followed by an expression that can't match the empty string | CODE_SMELL | INTENTIONAL |
| 192 | `python:S6035` | Single-character alternations in regular expressions should be replaced with character classes | CODE_SMELL | INTENTIONAL |
| 193 | `python:S6395` | Non-capturing groups without quantifier should not be used | CODE_SMELL | INTENTIONAL |
| 194 | `python:S6397` | Character classes in regular expressions should not contain only one character | CODE_SMELL | INTENTIONAL |
| 195 | `python:S1066` | Mergeable "if" statements should be combined | CODE_SMELL | INTENTIONAL |
| 196 | `python:S1862` | Related "if/else if" statements should not have the same condition | BUG | INTENTIONAL |
| 197 | `python:S3358` | Conditional expressions should not be nested | CODE_SMELL | INTENTIONAL |
| 198 | `python:S5603` | Unused scope-limited definitions should be removed | CODE_SMELL | INTENTIONAL |
| 199 | `python:S125` | Sections of code should not be commented out | CODE_SMELL | INTENTIONAL |
| 200 | `python:S138` | Functions should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 201 | `python:S1607` | A reason should be provided when skipping a test | CODE_SMELL | ADAPTABLE |
| 202 | `python:LineLength` | Lines should not be too long | CODE_SMELL | CONSISTENT |
| 203 | `python:ParsingError` | Python parser failure | CODE_SMELL | CONSISTENT |
| 204 | `python:PrintStatementUsage` | The "print" statement should not be used | CODE_SMELL | CONSISTENT |
| 205 | `python:S104` | Files should not have too many lines of code | CODE_SMELL | ADAPTABLE |
| 206 | `python:S108` | Nested blocks of code should not be left empty | CODE_SMELL | INTENTIONAL |
| 207 | `python:OneStatementPerLine` | Statements should be on separate lines | CODE_SMELL | CONSISTENT |
| 208 | `python:S4144` | Functions and methods should not have identical implementations | CODE_SMELL | ADAPTABLE |
| 209 | `python:S6323` | Alternation in regular expressions should not contain empty alternatives | BUG | INTENTIONAL |
| 210 | `python:S6326` | Regular expressions should not contain multiple spaces | CODE_SMELL | INTENTIONAL |
| 211 | `python:S4143` | Collection content should not be replaced unconditionally | BUG | INTENTIONAL |

---

## 4. Key Python Best Practices

### 3.1. Zero SQL Injection (`pythonsecurity:S3649`)
- Parameterize all SQL queries (`%s` in psycopg or parameterized ORM queries).

### 3.2. Zero Insecure Deserialization (`pythonsecurity:S5135`)
- Never use `pickle`, `shelve`, or `marshal` to deserialize untrusted data. Use Pydantic and JSON.

### 3.3. Proper Exception Hierarchy & Blocks (`python:S5708`, `python:S5714`)
- Inherit custom exceptions from `Exception`.
- Never use boolean expressions in `except` clauses (e.g. `except (A, B):` NOT `except (A or B):`).
