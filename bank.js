window.studyQuestions = [
  {
    "id": "spring-1-choice-1",
    "course": "spring",
    "group": 1,
    "number": 1,
    "type": "choice",
    "prompt": "What is the entry-point code in a Spring Boot application's main class?",
    "explanation": "Spring Boot 应用通常通过主启动类中的 SpringApplication.run(DemoApplication.class, args) 启动。该方法会创建并刷新 Spring 应用上下文、加载配置并启动应用所需组件。其他选项分别是退出 JVM、直接启动 Tomcat 或执行操作系统命令，都不是 Spring Boot 标准启动入口。",
    "options": [
      "System.exit(0)",
      "new Tomcat().start()",
      "Runtime.getRuntime().exec(\"start\")",
      "SpringApplication.run(DemoApplication.class, args)"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-2",
    "course": "spring",
    "group": 1,
    "number": 2,
    "type": "choice",
    "prompt": "Which annotation should be used to map HTTP GET requests to /greeting to the greeting() method?",
    "explanation": "@GetMapping 是用于处理 HTTP GET 请求的组合注解。将它标注在方法上并指定 /greeting，即可把 GET /greeting 映射到 greeting() 方法。@PostMapping 对应 POST 请求；@ResponseBody 控制返回值写入响应体；@Service 用于标识业务层组件。",
    "options": [
      "@ResponseBody",
      "@Service",
      "@GetMapping(\"/greeting\")",
      "@PostMapping(\"/greeting\")"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-3",
    "course": "spring",
    "group": 1,
    "number": 3,
    "type": "choice",
    "prompt": "What is the main characteristic of the @RestController annotation?",
    "explanation": "@RestController 可以理解为 @Controller 与 @ResponseBody 的组合。控制器方法的返回值会写入 HTTP 响应体；返回 Java 对象时，Spring MVC 会通过 HttpMessageConverter（通常由 Jackson 提供 JSON 转换能力）将对象序列化为 JSON。它不是视图控制器，也不是 @Service 的别名。",
    "options": [
      "Method return values are written directly to the response body, and returned objects are automatically converted to JSON.",
      "Method return values are interpreted as view names.",
      "It can only be applied to methods.",
      "It is an alias for @Service."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-4",
    "course": "spring",
    "group": 1,
    "number": 4,
    "type": "choice",
    "prompt": "Where is application.properties located by default in a Spring Boot project?",
    "explanation": "Maven 项目中，application.properties 通常放在 src/main/resources 下。构建后该目录中的资源会进入 classpath，Spring Boot 因而能够加载配置文件。实际项目也可以使用 application.yml 或外部配置文件。",
    "options": [
      "The project root directory",
      "src/main/resources",
      "src/main/java",
      "The META-INF directory"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-5",
    "course": "spring",
    "group": 1,
    "number": 5,
    "type": "choice",
    "prompt": "In the standard Maven directory layout, where should Java source files be placed?",
    "explanation": "Maven 标准目录中，src/main/java 存放应用主代码；src/main/resources 存放配置文件和其他资源；src/test/java 存放测试代码。",
    "options": [
      "src/main/java",
      "src/main/resources",
      "src/test/java",
      "src/main/webapp"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-6",
    "course": "spring",
    "group": 1,
    "number": 6,
    "type": "choice",
    "prompt": "Which official tool is recommended by Spring Boot for initializing a project?",
    "explanation": "Spring Initializr 是 Spring 官方提供的项目初始化工具，可以选择 Spring Boot 版本、项目语言、构建工具及 Starter 依赖，并生成基础项目结构。",
    "options": [
      "Spring Initializr",
      "Git",
      "Manually creating the directory structure",
      "The Maven Archetype Plugin"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-7",
    "course": "spring",
    "group": 1,
    "number": 7,
    "type": "choice",
    "prompt": "Which software must be installed and configured before installing Maven?",
    "explanation": "Maven 运行在 Java 环境中，因此需要先安装并正确配置 JDK（包括 JAVA_HOME 等环境变量）。Tomcat、MySQL 和 IntelliJ IDEA 都不是 Maven 运行的必要前置条件。",
    "options": [
      "Tomcat",
      "MySQL",
      "JDK",
      "IntelliJ IDEA"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-8",
    "course": "spring",
    "group": 1,
    "number": 8,
    "type": "choice",
    "prompt": "When the startup console displays \"Tomcat started on port 8080\", what does 8080 represent?",
    "explanation": "Spring Boot Web 应用通常使用内嵌 Tomcat，默认监听端口为 8080。浏览器访问时通常使用 http://localhost:8080；可通过 server.port 修改端口。HTTPS 默认端口通常为 443，而不是 8080。",
    "options": [
      "The default port of the database service",
      "The default port of HTTPS",
      "A randomly assigned temporary port",
      "The default listening port of the embedded Tomcat server"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-9",
    "course": "spring",
    "group": 1,
    "number": 9,
    "type": "choice",
    "prompt": "Which statement about Spring Boot auto-configuration is correct?",
    "explanation": "自动配置会根据 classpath 中的依赖、已有 Bean、配置属性以及条件注解等信息，按条件创建并注册合适的 Bean，从而减少手工配置。它不仅适用于数据库，也适用于 Web、缓存、消息等多种功能。",
    "options": [
      "Developers must manually register every Bean using XML.",
      "After dependencies are added, Spring Boot can automatically configure required Beans and register them in the application context.",
      "Auto-configuration generates new Java source files.",
      "Auto-configuration only works for database features."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-10",
    "course": "spring",
    "group": 1,
    "number": 10,
    "type": "choice",
    "prompt": "What is the naming convention for official Spring Boot Starter dependencies?",
    "explanation": "官方 Starter 通常采用 spring-boot-starter-功能名 的命名方式，例如 spring-boot-starter-web、spring-boot-starter-test。Starter 将一组常用依赖整合起来，便于快速引入某类功能。",
    "options": [
      "spring-boot-feature-starter",
      "spring-boot-starter-feature",
      "starter-spring-boot-feature",
      "feature-spring-boot-starter"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-11",
    "course": "spring",
    "group": 1,
    "number": 11,
    "type": "choice",
    "prompt": "Which libraries are brought in by spring-boot-starter-web?",
    "explanation": "spring-boot-starter-web 面向 Web/MVC 开发，通常引入 Spring MVC、内嵌 Servlet 容器（默认通常为 Tomcat）以及 Jackson 等 JSON 处理依赖。JPA、测试框架和消息中间件分别属于其他依赖组合。",
    "options": [
      "JPA, Hibernate, and the MySQL driver",
      "Spring MVC, embedded Tomcat, and Jackson",
      "JUnit, Mockito, and Hamcrest",
      "Kafka, RabbitMQ, and Redis"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-12",
    "course": "spring",
    "group": 1,
    "number": 12,
    "type": "choice",
    "prompt": "What is the default packaging format of a Spring Boot application that can be run directly with java -jar?",
    "explanation": "Spring Boot 应用通常打包为可执行 JAR，其中可以包含应用类、依赖库以及启动所需信息，因此可使用 java -jar application.jar 运行。WAR 也可用于特定部署场景，但不是默认形式。",
    "options": [
      "WAR",
      "EAR",
      "JAR",
      "ZIP"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-13",
    "course": "spring",
    "group": 1,
    "number": 13,
    "type": "choice",
    "prompt": "Which of the following is NOT one of Spring Boot's default static resource locations?",
    "explanation": "Spring Boot 默认静态资源位置包括 classpath:/META-INF/resources/、classpath:/resources/、classpath:/static/ 和 classpath:/public/。classpath:/WEB-INF/resources/ 不属于这组默认位置。",
    "options": [
      "classpath:/META-INF/resources/",
      "classpath:/static/",
      "classpath:/public/",
      "classpath:/WEB-INF/resources/"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-14",
    "course": "spring",
    "group": 1,
    "number": 14,
    "type": "choice",
    "prompt": "Which of the following is NOT one of the commonly listed four core Spring Boot features?",
    "explanation": "Spring Boot 的核心特性常概括为 Starter 依赖、自动配置、Actuator 监控以及 Spring Boot CLI。Security Management（安全管理）不是这组核心特性的组成项；Spring Security 是可集成的安全框架。",
    "options": [
      "Starter Dependencies",
      "Auto-configuration",
      "Security Management",
      "Actuator"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-15",
    "course": "spring",
    "group": 1,
    "number": 15,
    "type": "choice",
    "prompt": "Before Spring Boot was introduced, what were two major pain points in Spring development?",
    "explanation": "传统 Spring 项目常需要较多 XML 或显式配置，配置较为繁重；同时依赖版本和依赖关系管理也较复杂。Spring Boot 通过自动配置和 Starter 依赖等方式降低了这些开发成本。",
    "options": [
      "Slow runtime performance and high memory usage",
      "No database support and no Web development support",
      "Complex syntax and difficult debugging",
      "Heavyweight configuration and complicated dependency management"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-16",
    "course": "spring",
    "group": 1,
    "number": 16,
    "type": "choice",
    "prompt": "Which two major techniques does the Spring Framework use to enable enterprise development with simple Java objects (POJOs)?",
    "explanation": "Spring 的两项重要能力是依赖注入（DI/IoC）和面向切面编程（AOP）。DI 将对象依赖交由容器管理；AOP 将日志、事务、安全等横切关注点从业务逻辑中分离。",
    "options": [
      "XML configuration and code generation",
      "Multithreading and reflection",
      "Dependency Injection and Aspect-Oriented Programming",
      "Serialization and deserialization"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-17",
    "course": "spring",
    "group": 1,
    "number": 17,
    "type": "choice",
    "prompt": "What is the primary goal of Spring Boot?",
    "explanation": "Spring Boot 的目标是简化 Spring 应用的创建、配置和部署，通过自动配置、Starter、内嵌服务器等能力提供开箱即用的开发体验。它并不取代 Java，也不直接以提升数据库执行速度为目标。",
    "options": [
      "To make developers write more XML configuration",
      "To simplify Spring application development and provide an out-of-the-box experience",
      "To replace the Java language",
      "To increase database execution speed"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-18",
    "course": "spring",
    "group": 1,
    "number": 18,
    "type": "choice",
    "prompt": "In Spring Boot 3.x, which classpath file lists candidate auto-configuration classes?",
    "explanation": "Spring Boot 3.x 使用 META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports 文件列出自动配置候选类。不能把旧版本中 spring.factories 的相关加载方式直接当作 3.x 自动配置候选清单的标准方式。",
    "options": [
      "META-INF/spring.factories",
      "META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports",
      "WEB-INF/web.xml",
      "application.properties"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-19",
    "course": "spring",
    "group": 1,
    "number": 19,
    "type": "choice",
    "prompt": "When injecting a property with @Value(\"${app.page-size:20}\"), what does the value 20 after the colon mean?",
    "explanation": "@Value 表达式中的冒号用于指定默认值。若配置中没有 app.page-size，则注入 20；若配置中存在该属性，则优先使用实际配置值。",
    "options": [
      "The default value used when the property is not defined",
      "The property value is multiplied by 20",
      "The value is written in hexadecimal",
      "The twentieth matching property is injected"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-20",
    "course": "spring",
    "group": 1,
    "number": 20,
    "type": "choice",
    "prompt": "Given server.port=8082 and server.servlet.context-path=/demo1, what is the application's base URL?",
    "explanation": "server.port 用于设置服务器监听端口，server.servlet.context-path 用于设置应用上下文路径。因此应用的基础访问地址为 http://localhost:8082/demo1，具体接口还需在其后追加路径。",
    "options": [
      "http://localhost:8080",
      "http://localhost:8082/demo1",
      "http://localhost:8080/demo1",
      "http://localhost:8082/"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-21",
    "course": "spring",
    "group": 1,
    "number": 21,
    "type": "choice",
    "prompt": "When the same property is configured in multiple sources, which source has the highest precedence among the following Spring Boot external configuration sources?",
    "explanation": "在题目给出的来源中，命令行参数优先级最高，其次通常是操作系统环境变量、配置文件和代码默认值。因而启动时传入 --server.port=8083 可以覆盖较低优先级来源中的端口配置。",
    "options": [
      "application.properties",
      "A default value in the code",
      "Operating system environment variables",
      "Command-line arguments (for example, --server.port=8083)"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-22",
    "course": "spring",
    "group": 1,
    "number": 22,
    "type": "choice",
    "prompt": "What is the default scope of a Spring Bean?",
    "explanation": "Spring Bean 默认作用域为 singleton，即同一个 IoC 容器中该 Bean 通常只有一个共享实例。它不是整个 JVM 全局唯一；prototype 则是在容器每次按需获取时创建新实例。",
    "options": [
      "prototype (a new instance is created for each request from the container)",
      "request",
      "session",
      "singleton (one shared instance in the container)"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-23",
    "course": "spring",
    "group": 1,
    "number": 23,
    "type": "choice",
    "prompt": "Which dependency injection method is officially recommended by Spring?",
    "explanation": "Spring 官方更推荐构造器注入，尤其适用于必需依赖。它有利于保证对象创建时依赖完整、支持不可变字段，也便于单元测试。字段注入虽然简洁，但不利于显式表达依赖和独立测试。",
    "options": [
      "Field injection",
      "Constructor injection",
      "Setter injection",
      "Direct assignment to static variables"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-24",
    "course": "spring",
    "group": 1,
    "number": 24,
    "type": "choice",
    "prompt": "What does the Negative matches section in the auto-configuration report indicate?",
    "explanation": "Negative matches 表示某项自动配置的条件没有满足，因此该自动配置没有生效或被跳过。它本身不代表应用启动失败，也不一定意味着配置文件有错误。",
    "options": [
      "An auto-configuration class was skipped because its conditions were not met.",
      "An auto-configuration class was successfully applied.",
      "The application failed to start.",
      "The configuration file contains a syntax error."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-25",
    "course": "spring",
    "group": 1,
    "number": 25,
    "type": "choice",
    "prompt": "What is the effect of setting debug=true in application.properties?",
    "explanation": "设置 debug=true 会让 Spring Boot 在启动过程中输出条件评估报告，帮助开发者查看自动配置为何匹配或未匹配。它不等同于开启远程调试，也不等同于开启 SQL 日志或将所有日志调整为 TRACE。",
    "options": [
      "It enables a remote debugging port.",
      "It prints all SQL statements.",
      "It prints the CONDITIONS EVALUATION REPORT to the console during startup.",
      "It lowers the logging level to TRACE."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-26",
    "course": "spring",
    "group": 1,
    "number": 26,
    "type": "choice",
    "prompt": "What is the condition for @ConditionalOnClass to match?",
    "explanation": "@ConditionalOnClass 用于判断 classpath 中是否存在指定类。常用于某项依赖存在时才启用对应自动配置。其他选项分别对应不同条件判断思路，例如缺少 Bean、Web 应用类型或配置属性条件。",
    "options": [
      "The specified class is present on the classpath.",
      "The specified Bean is absent from the container.",
      "The current application is a Servlet Web application.",
      "A specified property exists in the configuration file."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-27",
    "course": "spring",
    "group": 1,
    "number": 27,
    "type": "choice",
    "prompt": "Which is the correct simplified loading process for auto-configuration?",
    "explanation": "简化理解：Spring Boot 先加载自动配置候选类，再评估 @Conditional 等条件；条件满足时，相关配置类及其 Bean 定义才会生效并由容器创建、管理。自动配置不是先无条件创建所有 Bean 再删除，也不是由 Tomcat 扫描完成。",
    "options": [
      "Read the candidate list → evaluate condition annotations → instantiate and register Beans if the conditions match",
      "Register all Beans first, then remove those that are unnecessary",
      "Read class names directly from application.properties and instantiate them",
      "Let the embedded Tomcat scan JAR files to complete the process"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-28",
    "course": "spring",
    "group": 1,
    "number": 28,
    "type": "choice",
    "prompt": "What is the default scan scope of @ComponentScan?",
    "explanation": "@ComponentScan 默认从声明该注解的配置类所在包开始扫描，并包含其子包。因此通常建议把启动类放在项目根包下，以便扫描 Controller、Service、Repository 等组件。",
    "options": [
      "Every class on the entire classpath",
      "Only JDK classes",
      "The package containing the main application class and all its subpackages",
      "Only the src/main/resources directory"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-29",
    "course": "spring",
    "group": 1,
    "number": 29,
    "type": "choice",
    "prompt": "What is the responsibility of @SpringBootConfiguration?",
    "explanation": "@SpringBootConfiguration 是 Spring Boot 对 @Configuration 的专门化标记，表明该类是配置类，可通过 Java 配置方式声明 Bean。组件扫描和自动配置分别主要由 @ComponentScan 与 @EnableAutoConfiguration 负责。",
    "options": [
      "To scan components",
      "To enable auto-configuration",
      "To mark a configuration class and enable Java-based configuration",
      "To configure the logging level"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-30",
    "course": "spring",
    "group": 1,
    "number": 30,
    "type": "choice",
    "prompt": "Which annotation is NOT included in @SpringBootApplication?",
    "explanation": "@SpringBootApplication 组合了 @SpringBootConfiguration、@EnableAutoConfiguration 和 @ComponentScan。@RestController 是用于定义 REST 控制器的注解，不属于该组合注解。",
    "options": [
      "@SpringBootConfiguration",
      "@ComponentScan",
      "@EnableAutoConfiguration",
      "@RestController"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-31",
    "course": "spring",
    "group": 1,
    "number": 31,
    "type": "choice",
    "prompt": "Which three annotations are combined in @SpringBootApplication?",
    "explanation": "@SpringBootApplication 是一个组合注解，包含 @SpringBootConfiguration（配置类标记）、@EnableAutoConfiguration（启用自动配置）和 @ComponentScan（组件扫描），是 Spring Boot 主启动类常用注解。",
    "options": [
      "@SpringBootConfiguration, @EnableAutoConfiguration, and @ComponentScan",
      "@Controller, @Service, and @Repository",
      "@Autowired, @Value, and @Qualifier",
      "@Entity, @Table, and @Column"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-32",
    "course": "spring",
    "group": 1,
    "number": 32,
    "type": "choice",
    "prompt": "Which annotation marks a data access component (DAO) and allows it to be managed by the Spring container?",
    "explanation": "@Repository 是用于标识数据访问层组件的 stereotype 注解，组件扫描时可将其注册到 Spring 容器。它还可参与持久层异常转换。@Entity 用于标识 JPA 实体；@Bean 用于在配置方法上声明 Bean。",
    "options": [
      "@Repository",
      "@Entity",
      "@Bean",
      "@ComponentScan"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-33",
    "course": "spring",
    "group": 1,
    "number": 33,
    "type": "choice",
    "prompt": "Which statement correctly describes the responsibilities of the Controller, Service, and DAO layers?",
    "explanation": "典型三层架构中，Controller 接收并处理请求入口、组织响应；Service 承载业务规则和业务流程；DAO/Repository 负责数据访问。分层有助于职责清晰、降低耦合并便于维护和测试。",
    "options": [
      "Controller handles data storage.",
      "DAO handles business logic.",
      "Controller handles requests, Service handles business logic, and DAO handles data access.",
      "All three layers have exactly the same responsibility and exist only for appearance."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-34",
    "course": "spring",
    "group": 1,
    "number": 34,
    "type": "choice",
    "prompt": "Which REST-style endpoint is most appropriate for \"delete the employee with ID 5\"?",
    "explanation": "REST 风格通常使用资源路径表示对象、使用 HTTP 方法表达操作。删除员工 5 应使用 DELETE /employee/5。GET 应用于获取资源，不应承担删除等有副作用的操作。",
    "options": [
      "GET /employee/delete?id=5",
      "POST /employee/remove/5",
      "DELETE /employee/5",
      "GET /employee?id=5&do=delete"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-35",
    "course": "spring",
    "group": 1,
    "number": 35,
    "type": "choice",
    "prompt": "A user double-clicks \"Submit\" on POST /order because of a slow network, and two orders are created. What does this demonstrate?",
    "explanation": "按照 HTTP 语义，POST 通常不是幂等方法：重复提交可能重复创建资源。实际下单系统可通过幂等键、业务唯一约束、请求去重或状态校验等机制防止重复下单。不能只依赖前端按钮禁用。",
    "options": [
      "POST is a safe method.",
      "POST is not idempotent; repeated submissions may create duplicate resources.",
      "Each account can call POST only once.",
      "POST is faster than GET."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-36",
    "course": "spring",
    "group": 1,
    "number": 36,
    "type": "choice",
    "prompt": "Which HTTP method is used to replace an existing resource as a whole?",
    "explanation": "PUT 通常用于创建或整体替换目标资源的表示，常被视为幂等方法。PATCH 更常用于对资源进行部分更新；GET 用于获取，DELETE 用于删除。",
    "options": [
      "GET",
      "POST",
      "PUT",
      "DELETE"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-37",
    "course": "spring",
    "group": 1,
    "number": 37,
    "type": "choice",
    "prompt": "What is the Chinese translation of REST?",
    "explanation": "REST 是 Representational State Transfer 的缩写，中文通常译为“表述性状态转移”。RPC 是远程过程调用，SOAP 是简单对象访问协议，XML 是可扩展标记语言。",
    "options": [
      "Representational State Transfer",
      "Remote Procedure Call",
      "Simple Object Access Protocol",
      "Extensible Markup Language"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-38",
    "course": "spring",
    "group": 1,
    "number": 38,
    "type": "choice",
    "prompt": "Which annotation should be placed on a class to make its exception-handling methods apply across controllers?",
    "explanation": "@ControllerAdvice 用于定义全局控制器增强，可配合 @ExceptionHandler 统一处理多个 Controller 抛出的异常。若希望全局异常处理方法的返回值默认写入响应体，也常使用 @RestControllerAdvice。",
    "options": [
      "@RestController",
      "@Component",
      "@Configuration",
      "@ControllerAdvice"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-39",
    "course": "spring",
    "group": 1,
    "number": 39,
    "type": "choice",
    "prompt": "What does a custom error page named 4xx.html mean?",
    "explanation": "4xx.html 是按 HTTP 状态码系列定义的错误页，适用于 400 到 499 范围的客户端错误。若同时存在具体状态码页面（如 404.html），通常会优先匹配更具体的页面。",
    "options": [
      "It matches only the 404 error.",
      "It represents the fourth error category.",
      "It is an invalid filename.",
      "It is used for HTTP error status codes in the 400–499 range."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-40",
    "course": "spring",
    "group": 1,
    "number": 40,
    "type": "choice",
    "prompt": "Where can custom Spring Boot error pages be placed?",
    "explanation": "自定义错误页可以放在 classpath 下的 static/error 或 templates/error 目录中。前者适用于静态错误页面，后者可配合 Thymeleaf 等模板引擎进行动态渲染。",
    "options": [
      "In the static/error or templates/error directory",
      "Anywhere in the project root directory",
      "In any external folder beside the JAR file",
      "In a database table"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-41",
    "course": "spring",
    "group": 1,
    "number": 41,
    "type": "choice",
    "prompt": "What is the default path used by Spring Boot to handle errors?",
    "explanation": "Spring Boot 默认错误处理映射路径为 /error。发生错误时，框架会将错误处理交给相应机制，并可结合自定义错误控制器或错误页面展示结果。",
    "options": [
      "/exception",
      "/fault",
      "/crash",
      "/error"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-42",
    "course": "spring",
    "group": 1,
    "number": 42,
    "type": "choice",
    "prompt": "What happens by default when validation with @Valid fails?",
    "explanation": "当 @RequestBody 参数使用 @Valid 校验失败时，Spring MVC 默认会抛出 MethodArgumentNotValidException，通常返回 HTTP 400 Bad Request，并且不会继续执行该控制器方法体。项目可以通过全局异常处理自定义错误响应格式。",
    "options": [
      "Validation silently succeeds and the field remains null.",
      "HTTP 500 and a stack trace are returned.",
      "MethodArgumentNotValidException is thrown, the default response is HTTP 400, and the controller method body is not executed.",
      "The application automatically redirects to the home page."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-43",
    "course": "spring",
    "group": 1,
    "number": 43,
    "type": "choice",
    "prompt": "Which annotation validates that a String is not null and contains at least one non-whitespace character?",
    "explanation": "@NotBlank 要求字符串不为 null，且去除空白后仍有至少一个字符，因此可以拒绝 null、空字符串和纯空白字符串。@NotNull 只检查非 null；@NotEmpty 不允许 null 或长度为 0，但纯空格仍可能通过。",
    "options": [
      "@NotNull",
      "@NotEmpty",
      "@Size",
      "@NotBlank"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-44",
    "course": "spring",
    "group": 1,
    "number": 44,
    "type": "choice",
    "prompt": "Which implementation is commonly used for Jakarta Bean Validation in Spring Boot?",
    "explanation": "Hibernate Validator 是 Jakarta Bean Validation 规范的常见实现，提供 @NotBlank、@NotNull、@Size 等约束注解的校验能力。Jackson 主要负责 JSON 处理，Logback 负责日志，Tomcat 是 Web 容器。",
    "options": [
      "Jackson",
      "Logback",
      "Tomcat",
      "Hibernate Validator"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-45",
    "course": "spring",
    "group": 1,
    "number": 45,
    "type": "choice",
    "prompt": "What is the purpose of the @RequestBody annotation?",
    "explanation": "@RequestBody 告诉 Spring MVC 从 HTTP 请求体读取数据，并通过 HttpMessageConverter 将其反序列化为方法参数，例如把 JSON 转换为 Java DTO 或集合。它与 @PathVariable、@Transactional 等用途不同。",
    "options": [
      "To write a method's return value as JSON",
      "To obtain a parameter from the URL path",
      "To declare a transaction boundary",
      "To deserialize JSON in the request body into a Java object or collection"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-1-choice-46",
    "course": "spring",
    "group": 1,
    "number": 46,
    "type": "choice",
    "prompt": "What is the default JSON processor in a typical Spring Boot Web application?",
    "explanation": "典型的 Spring Boot Web Starter 默认引入 Jackson，用于 Java 对象与 JSON 之间的序列化和反序列化。若项目调整依赖或消息转换器，也可以使用其他 JSON 实现。",
    "options": [
      "Gson",
      "Fastjson",
      "Jackson",
      "JSON-B"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-1-choice-47",
    "course": "spring",
    "group": 1,
    "number": 47,
    "type": "choice",
    "prompt": "What is the difference between th:text and th:utext in Thymeleaf?",
    "explanation": "th:text 会对文本进行 HTML 转义，避免把内容中的标签当作 HTML 执行；th:utext 输出未转义的 HTML，标签会被浏览器解析。对于不可信用户输入应谨慎使用 th:utext，以防 XSS 风险。",
    "options": [
      "th:text escapes HTML special characters, while th:utext does not (HTML tags are rendered).",
      "th:utext escapes HTML, while th:text does not.",
      "They behave exactly the same.",
      "th:text can only be used with input fields."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-48",
    "course": "spring",
    "group": 1,
    "number": 48,
    "type": "choice",
    "prompt": "If a method in a class annotated with @Controller returns the string \"index\", what does it mean?",
    "explanation": "在普通 @Controller 中，若方法返回字符串 index，Spring MVC 通常将其解释为视图名，再由视图解析器定位模板，例如 Thymeleaf 项目中的 templates/index.html。若使用 @ResponseBody 或 @RestController，字符串才会作为响应体内容返回。",
    "options": [
      "The return value is treated as a view name, and the application looks for index.html under the templates directory.",
      "The value is written directly to the response body.",
      "The application redirects to the /index path.",
      "The method returns JSON data."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-1-choice-49",
    "course": "spring",
    "group": 1,
    "number": 49,
    "type": "choice",
    "prompt": "What does Thymeleaf's \"natural templating\" feature mean?",
    "explanation": "Thymeleaf 支持自然模板：模板文件即使不经过服务器，也能作为静态原型在浏览器中查看；浏览器通常会忽略 th:* 属性并显示原有 HTML 内容。经过服务器渲染时，Thymeleaf 再根据 th:* 属性动态替换内容。",
    "options": [
      "Half of the page is static and half is dynamic.",
      "A template can be opened as a static prototype in a browser because the browser ignores Thymeleaf attributes, while the server replaces content during rendering.",
      "Two separate template files must be maintained for front-end and back-end.",
      "Only purely static pages are supported."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-1-choice-50",
    "course": "spring",
    "group": 1,
    "number": 50,
    "type": "choice",
    "prompt": "Which template engine is recommended by Spring and has comprehensive auto-configuration support in Spring Boot?",
    "explanation": "Thymeleaf 与 Spring 集成良好，Spring Boot 提供相应 Starter 和自动配置支持，适合服务端 HTML 模板渲染。",
    "options": [
      "JSP",
      "Velocity",
      "Thymeleaf",
      "Mustache"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-1",
    "course": "spring",
    "group": 2,
    "number": 1,
    "type": "choice",
    "prompt": "Which is the correct way to implement pagination with PageHelper?",
    "explanation": "PageHelper.startPage(pageNum, pageSize) 通常应紧挨在目标 Mapper 查询之前。插件拦截随后执行的查询并生成数据库分页 SQL；PageInfo 主要封装分页结果与元信息，不是将全量结果再做内存筛选。",
    "options": [
      "Manually write LIMIT and offset calculations in the Mapper XML file.",
      "Call PageHelper.startPage(pageNum, pageSize) before the query; the immediately following query will be automatically paginated.",
      "Loop through a List and extract a sublist in the Controller.",
      "Load the entire table first and use PageInfo to filter the results."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-2",
    "course": "spring",
    "group": 2,
    "number": 2,
    "type": "choice",
    "prompt": "What should the namespace be in EmployeeMapper.xml, and how is a Mapper method associated with its SQL statement?",
    "explanation": "MyBatis XML 的 namespace 一般是 Mapper 接口的完整限定名（例如 com.example.mapper.EmployeeMapper）。select/update 等语句的 id 与接口方法名对应，便于 MyBatis 定位映射语句。",
    "options": [
      "Use any string as the namespace; bind SQL by the method's parameter count.",
      "Use the database URL as the namespace; bind SQL by the return type.",
      "Use the entity class name as the namespace; bind SQL in annotation order.",
      "Use the fully qualified name of the Mapper interface as the namespace; match the SQL statement id to the interface method name."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-3",
    "course": "spring",
    "group": 2,
    "number": 3,
    "type": "choice",
    "prompt": "What does @MapperScan(basePackages = \"...mapper\") do?",
    "explanation": "@MapperScan 负责扫描指定包下的 MyBatis Mapper 接口并注册代理 Bean，之后可使用依赖注入。它不负责建表、生成 XML，也不等于开启事务管理。",
    "options": [
      "Automatically generates database tables for Mapper interfaces.",
      "Automatically creates XML mapping files.",
      "Enables transaction management.",
      "Scans the specified packages and registers Mapper interfaces as Spring beans so they can be injected."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-4",
    "course": "spring",
    "group": 2,
    "number": 4,
    "type": "choice",
    "prompt": "Which of the following is the standard Java interface for obtaining and managing database connections through a data source?",
    "explanation": "DataSource 是 JDBC 标准的数据源接口，通过 getConnection() 获取 Connection；它也常用于连接池封装。DriverManager 是类而非接口，EntityManager 则属于 JPA 持久化 API。",
    "options": [
      "The java.sql.DriverManager class.",
      "The javax.sql.DataSource interface.",
      "The javax.persistence.EntityManager interface.",
      "The org.springframework.dao.Dao interface."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-5",
    "course": "spring",
    "group": 2,
    "number": 5,
    "type": "choice",
    "prompt": "In a MyBatis XML mapping file, resultType is set to \"employee\". Which configuration allows this short type alias to be resolved?",
    "explanation": "通过 mybatis.type-aliases-package 指定实体扫描包，可自动为 Employee 等类型注册简短别名。驼峰配置只影响列名与属性名的匹配，不负责类型别名注册。",
    "options": [
      "mybatis.type-aliases-package, which specifies packages to scan for entity aliases.",
      "server.servlet.context-path.",
      "spring.datasource.type.",
      "mybatis.configuration.map-underscore-to-camel-case."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-6",
    "course": "spring",
    "group": 2,
    "number": 6,
    "type": "choice",
    "prompt": "An employee table has columns last_name and d_id, while the entity has properties lastName and dId. Which setting enables automatic mapping?",
    "explanation": "开启 map-underscore-to-camel-case 后，MyBatis 可以把 last_name 对应到 lastName、d_id 对应到 dId。该功能仅按命名规则匹配，特殊字段仍可能需要显式 resultMap。",
    "options": [
      "mybatis.configuration.map-underscore-to-camel-case=true.",
      "mybatis.mapper-locations=classpath:mapper/*.xml.",
      "spring.jpa.hibernate.ddl-auto=update.",
      "mybatis.type-aliases-package."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-7",
    "course": "spring",
    "group": 2,
    "number": 7,
    "type": "choice",
    "prompt": "Which MyBatis starter dependency is appropriate for a Spring Boot 3.x application?",
    "explanation": "MyBatis 的 spring-boot-starter 3.0.x 系列面向 Spring Boot 3.x；早期 1.x/2.x 系列通常适配旧版 Boot。依赖坐标是 org.mybatis.spring.boot:mybatis-spring-boot-starter，并非 Spring Boot 自带的 spring-boot-starter-mybatis。",
    "options": [
      "mybatis-spring-boot-starter 2.1.3 (the version used in older course materials).",
      "The official MyBatis starter 1.3.0.",
      "mybatis-spring-boot-starter 3.0.x (for example, 3.0.4).",
      "spring-boot-starter-mybatis, officially provided by Spring Boot."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-8",
    "course": "spring",
    "group": 2,
    "number": 8,
    "type": "choice",
    "prompt": "Which comparison between Hibernate/Spring Data JPA and MyBatis is correct?",
    "explanation": "MyBatis 侧重 SQL 可控性，适合复杂查询；Hibernate 是 ORM 框架，按实体映射操作数据库，Spring Data JPA 常在其上减少 Repository 样板代码。二者可共存。",
    "options": [
      "MyBatis commonly uses handwritten SQL for flexibility; Hibernate provides comprehensive ORM and is popular in traditional enterprise applications.",
      "MyBatis never requires developers to write SQL.",
      "Hibernate supports only Oracle databases.",
      "The two technologies cannot coexist in the same enterprise application."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-9",
    "course": "spring",
    "group": 2,
    "number": 9,
    "type": "choice",
    "prompt": "Which annotation should be used when deleting an item to keep the cache consistent with the database?",
    "explanation": "@CacheEvict 用于清除指定缓存项或缓存区域，可在删除、修改数据后使旧缓存失效。@Cacheable 用于查缓存并按需加载，@EnableCaching 用于开启缓存注解支持。",
    "options": [
      "@Cacheable.",
      "@EnableCaching.",
      "@CacheEvict.",
      "@Transactional."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-10",
    "course": "spring",
    "group": 2,
    "number": 10,
    "type": "choice",
    "prompt": "What is the key difference between @CachePut and @Cacheable?",
    "explanation": "@Cacheable 在命中缓存时可跳过方法执行；@CachePut 一般仍执行方法，再把结果写入缓存。两者都可以指定 key、condition 等属性，实际是否执行还受条件配置影响。",
    "options": [
      "@CachePut generally executes the method and updates the cache using its return value; it is useful after creating or updating data.",
      "@CachePut executes only when the cache is hit.",
      "@CachePut cannot specify a cache key.",
      "The two annotations are completely interchangeable."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-11",
    "course": "spring",
    "group": 2,
    "number": 11,
    "type": "choice",
    "prompt": "How does @Cacheable behave?",
    "explanation": "@Cacheable 的核心是“先查缓存”：命中时直接返回缓存值，未命中时执行方法并缓存结果（受条件与缓存管理器配置约束）。这正是缓存读优化的典型流程。",
    "options": [
      "Always executes the method first and then updates the cache.",
      "Can only delete cache entries.",
      "Can only be used on Controller methods.",
      "Checks the cache first; on a hit it returns the cached value without running the method, and on a miss it executes the method and stores the result."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-12",
    "course": "spring",
    "group": 2,
    "number": 12,
    "type": "choice",
    "prompt": "At the READ_COMMITTED isolation level, which read anomaly is prevented, and which anomalies may still occur?",
    "explanation": "READ_COMMITTED（读已提交）保证不会读取其他事务尚未提交的数据，因此防止脏读；同一事务两次查询可能看到其他已提交事务带来的变化，故不可重复读、幻读仍可能发生。",
    "options": [
      "Dirty reads are prevented; non-repeatable reads and phantom reads may still occur.",
      "All three anomalies are prevented.",
      "Phantom reads are prevented; dirty reads may still occur.",
      "No read anomalies are prevented."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-13",
    "course": "spring",
    "group": 2,
    "number": 13,
    "type": "choice",
    "prompt": "What is the behavior of the REQUIRES_NEW transaction propagation mode?",
    "explanation": "REQUIRES_NEW 总是开启独立的新事务，若当前已有事务则先挂起原事务；两个事务可分别提交或回滚。NESTED 才通常利用保存点实现嵌套行为。",
    "options": [
      "Join an existing transaction, if any, without creating a new one.",
      "Always run without a transaction and throw an exception if one exists.",
      "Always start a new transaction, suspending any existing transaction.",
      "Run inside the current transaction using a savepoint."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-14",
    "course": "spring",
    "group": 2,
    "number": 14,
    "type": "choice",
    "prompt": "On which layer should @Transactional generally be placed?",
    "explanation": "事务边界通常对应完整的业务操作，因此优先加在 Service 业务方法上。例如转账需要同时扣款和入账，两个数据库操作应处于同一事务，而不是分别管理。",
    "options": [
      "Controller layer.",
      "Domain entity class.",
      "DAO/Repository interface only.",
      "Service-layer business methods."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-15",
    "course": "spring",
    "group": 2,
    "number": 15,
    "type": "choice",
    "prompt": "By default, what does Spring do when a method annotated with @Transactional throws a RuntimeException?",
    "explanation": "Spring 声明式事务默认遇到 RuntimeException 或 Error 会回滚；受检异常默认不触发回滚，可用 rollbackFor 配置。要注意事务代理是否生效以及异常是否被内部捕获。",
    "options": [
      "Commits the transaction.",
      "Suspends the transaction.",
      "Ignores the exception and continues.",
      "Rolls back the transaction."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-16",
    "course": "spring",
    "group": 2,
    "number": 16,
    "type": "choice",
    "prompt": "In a bank transfer, account A is debited successfully but crediting account B fails, so A's debit is rolled back. Which ACID property does this demonstrate?",
    "explanation": "原子性（Atomicity）指一个事务内的操作要么全部成功，要么全部撤销。扣款和入账必须作为不可分割的整体提交，任何一步失败都应回滚。",
    "options": [
      "Isolation.",
      "Durability.",
      "Atomicity.",
      "Consistency."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-17",
    "course": "spring",
    "group": 2,
    "number": 17,
    "type": "choice",
    "prompt": "After introducing Flyway to manage the database schema, which value is recommended for spring.jpa.hibernate.ddl-auto?",
    "explanation": "引入 Flyway 后，数据库结构变更交给版本化迁移脚本管理。JPA 的 ddl-auto 通常设置为 validate，以校验实体与现有表结构的一致性，避免 Hibernate 自动修改结构造成冲突。",
    "options": [
      "create.",
      "update.",
      "validate.",
      "create-drop."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-18",
    "course": "spring",
    "group": 2,
    "number": 18,
    "type": "choice",
    "prompt": "Why does Flyway advise against modifying a migration that has already been applied?",
    "explanation": "Flyway 会在 schema history 中记录迁移信息及 checksum。已执行脚本被修改后，校验值可能改变，导致 validate 或启动时报告校验失败；正确做法一般是新增后续版本迁移。",
    "options": [
      "Because edited scripts would become larger.",
      "Because databases cannot recognize SQL comments.",
      "Because Flyway records checksums; changing an applied script causes checksum validation to fail on a later startup.",
      "Because Flyway will automatically delete all database data."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-19",
    "course": "spring",
    "group": 2,
    "number": 19,
    "type": "choice",
    "prompt": "In the migration filename V2__add_category.sql, what does the double underscore (__) separate?",
    "explanation": "Flyway 版本迁移命名通常采用 V<版本>__<描述>.sql。例子中的 V2 表示版本 2，双下划线后是描述 add_category，便于排序和识别。",
    "options": [
      "The table name and column name.",
      "The version number and the description.",
      "The author and the date.",
      "The database name and the script type."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-20",
    "course": "spring",
    "group": 2,
    "number": 20,
    "type": "choice",
    "prompt": "Which special table does Flyway use by default to track migrations that have been executed?",
    "explanation": "Flyway 默认使用 flyway_schema_history 表记录迁移版本、描述、脚本名称、checksum、执行结果等信息。历史记录帮助检测重复执行和脚本篡改。",
    "options": [
      "sys_migration_log.",
      "schema_version_info.",
      "flyway_schema_history.",
      "hibernate_sequence."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-21",
    "course": "spring",
    "group": 2,
    "number": 21,
    "type": "choice",
    "prompt": "What is required when using @Query to execute an UPDATE or DELETE statement in Spring Data JPA?",
    "explanation": "使用 @Query 执行更新或删除时，通常还需 @Modifying 标识该语句不是普通查询，并保证处于事务中。事务可以加在 Service 层，也可以适当配置于 Repository 方法。",
    "options": [
      "Add @Modifying to the repository method and execute the operation in a transaction (for example, with @Transactional on the Service method).",
      "Only make the method name start with update.",
      "Only register the SQL statement in an XML file.",
      "Change the return type to int; the statement will then work automatically."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-22",
    "course": "spring",
    "group": 2,
    "number": 22,
    "type": "choice",
    "prompt": "Which two parameter-binding approaches are supported by @Query?",
    "explanation": "@Query 支持按位置绑定（?1、?2）和按名称绑定（:name，配合 @Param('name')）。部分版本也可基于 Java 参数名推断命名参数，但课堂题中 A 最符合规范。",
    "options": [
      "Positional placeholders such as ?1, and named placeholders such as :name used with @Param.",
      "#p0 placeholders and $param variables.",
      "Parameters can only be passed through a Map.",
      "Parameters can only be passed through entity objects."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-23",
    "course": "spring",
    "group": 2,
    "number": 23,
    "type": "choice",
    "prompt": "How can @Query execute native database SQL instead of JPQL?",
    "explanation": "@Query 默认解析 JPQL，面向实体名和实体属性；设置 nativeQuery=true 后可编写数据库原生 SQL，直接使用真实表名、列名及特定数据库语法。",
    "options": [
      "Make the repository method name start with runSql.",
      "Prefix the SQL with the exec keyword.",
      "Adding @Transactional is sufficient.",
      "Set nativeQuery = true."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-24",
    "course": "spring",
    "group": 2,
    "number": 24,
    "type": "choice",
    "prompt": "When using PageRequest.of for pagination, how should the page number be interpreted?",
    "explanation": "Spring Data 的 PageRequest.of(page, size) 使用从 0 开始的页码：第 1 页传 0，第 2 页传 1。这与部分 Web API 使用从 1 开始的页码不同，需要转换。",
    "options": [
      "Page numbering starts at 0, so use 0 for the first page.",
      "Page numbering starts at 1, so use 1 for the first page.",
      "The page number may be any negative number.",
      "The page number argument can be omitted."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-25",
    "course": "spring",
    "group": 2,
    "number": 25,
    "type": "choice",
    "prompt": "What is the difference among Containing, StartingWith, and EndingWith in derived query methods?",
    "explanation": "Containing 对应包含（LIKE '%x%'）；StartingWith 对应前缀匹配（LIKE 'x%'）；EndingWith 对应后缀匹配（LIKE '%x'）。Spring Data JPA 会适当处理通配符转义。",
    "options": [
      "They correspond to =, >, and < comparisons, respectively.",
      "They control case sensitivity, sorting, and deduplication, respectively.",
      "They are equivalent and interchangeable.",
      "They use LIKE patterns %x%, x%, and %x, respectively."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-26",
    "course": "spring",
    "group": 2,
    "number": 26,
    "type": "choice",
    "prompt": "Which naming convention is used for derived query methods?",
    "explanation": "派生查询常写成 findByNameAndAgeGreaterThan 等：方法前缀说明查询意图，By 后通过属性名与 And、Or、GreaterThan 等关键词组织条件。注意题目 C 的“必须”不够严谨：实际也支持 query、search、stream、count、exists、delete 等前缀。",
    "options": [
      "Method names must begin with select.",
      "Method names are arbitrary because @Query always parses them.",
      "Method names typically start with find/get/read; condition property names are capitalized and connected using condition keywords.",
      "Only primary-key queries are supported."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-27",
    "course": "spring",
    "group": 2,
    "number": 27,
    "type": "choice",
    "prompt": "Which method is used by Specification to construct query predicates?",
    "explanation": "Specification<T> 的核心方法是 toPredicate(root, query, criteriaBuilder)，返回 Predicate 作为筛选条件，可使用 CriteriaBuilder 拼接动态 where 条件。",
    "options": [
      "toSql().",
      "build().",
      "toPredicate().",
      "createCriteria()."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-28",
    "course": "spring",
    "group": 2,
    "number": 28,
    "type": "choice",
    "prompt": "Which statement about JpaSpecificationExecutor is correct?",
    "explanation": "JpaSpecificationExecutor 是独立的扩展接口，提供 findAll(Specification)、分页等条件查询能力。通常让同一个 Repository 同时继承 JpaRepository 与 JpaSpecificationExecutor。",
    "options": [
      "It directly extends CrudRepository.",
      "It extends JpaRepository and automatically inherits all CRUD methods.",
      "It is a separate interface that works with Specification to build Criteria-based conditional queries.",
      "It only supports full-table queries and cannot apply conditions."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-29",
    "course": "spring",
    "group": 2,
    "number": 29,
    "type": "choice",
    "prompt": "Which group contains methods specifically declared by JpaRepository rather than its parent interfaces?",
    "explanation": "JpaRepository 增加 flush、saveAndFlush、批量操作及 getReferenceById 等 JPA 特有能力。save、findById、count 等来源于 CRUD 层；分页排序方法属于父接口能力（具体继承结构会随 Spring Data 版本调整）。",
    "options": [
      "save / findById / findAll.",
      "flush / saveAndFlush / deleteAllInBatch / getReferenceById.",
      "findAll(Sort) / findAll(Pageable).",
      "count / existsById / deleteAll."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-30",
    "course": "spring",
    "group": 2,
    "number": 30,
    "type": "choice",
    "prompt": "Which interface provides both sorted retrieval of all results and page-based retrieval as a Page?",
    "explanation": "PagingAndSortingRepository 声明 findAll(Sort) 与 findAll(Pageable)，分别支持排序和分页查询。JpaRepository 通常通过继承关系提供这些能力。",
    "options": [
      "PagingAndSortingRepository.",
      "Repository.",
      "CrudRepository.",
      "JpaSpecificationExecutor."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-31",
    "course": "spring",
    "group": 2,
    "number": 31,
    "type": "choice",
    "prompt": "Which is the correct Spring Data Repository inheritance order, from parent to child, as presented in the course?",
    "explanation": "题目按常见教学简图，正确顺序是 Repository → CrudRepository → PagingAndSortingRepository → JpaRepository。版本提醒：Spring Data 3.x 中 PagingAndSortingRepository 不再直接继承 CrudRepository，而 JpaRepository 同时拥有两者相关能力，实际源码是分支接口关系。",
    "options": [
      "Repository → CrudRepository → PagingAndSortingRepository → JpaRepository.",
      "Repository → JpaRepository → CrudRepository → PagingAndSortingRepository.",
      "CrudRepository → Repository → JpaRepository → PagingAndSortingRepository.",
      "JpaRepository → CrudRepository → Repository."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-32",
    "course": "spring",
    "group": 2,
    "number": 32,
    "type": "choice",
    "prompt": "What is a key characteristic of Spring Data's Repository marker interface?",
    "explanation": "Repository<T, ID> 是标记接口，本身不声明 CRUD 方法。Spring Data 可为扫描到的具体 Repository 子接口生成代理实现；具体扫描仍需要相关自动配置或启用仓库支持。",
    "options": [
      "It provides default implementations for the entire CRUD API.",
      "It declares no methods; Spring Data can discover repository interfaces and create proxy beans for them.",
      "It requires developers to provide their own implementation classes.",
      "It can only be configured through XML."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-33",
    "course": "spring",
    "group": 2,
    "number": 33,
    "type": "choice",
    "prompt": "What is the return type of productRepository.findById(id)?",
    "explanation": "CrudRepository.findById(ID) 返回 Optional<T>；当记录不存在时返回 Optional.empty()，避免直接返回 null。使用时可以调用 orElse、orElseThrow、ifPresent 等方法处理缺失情形。",
    "options": [
      "Product.",
      "List<Product>.",
      "Optional<Product>.",
      "Page<Product>."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-34",
    "course": "spring",
    "group": 2,
    "number": 34,
    "type": "choice",
    "prompt": "What typically happens when JpaRepository.save() receives an entity with an existing primary-key value?",
    "explanation": "按题目假设“该主键对应记录已存在”，save 往往走合并（merge）路径以更新记录。注意真实行为取决于实体是否被判断为新对象、版本字段及记录是否存在；仅仅非空 ID 并不绝对保证 UPDATE。",
    "options": [
      "It always throws a primary-key conflict exception.",
      "It ignores the key and always inserts a new row.",
      "It updates the existing row identified by that primary key.",
      "It automatically deletes the row with that primary key."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-35",
    "course": "spring",
    "group": 2,
    "number": 35,
    "type": "choice",
    "prompt": "An entity property is named name, but the corresponding database column is uname. Which annotation defines this mapping?",
    "explanation": "@Column(name = 'uname') 用于将实体属性 name 映射到数据库列 uname。@Transient 表示属性不参与持久化；@JoinColumn 一般用于关联关系中的外键列。",
    "options": [
      "@Transient.",
      "@Column(name = \"uname\").",
      "@Query(\"uname\").",
      "@JoinColumn used to force the binding."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-36",
    "course": "spring",
    "group": 2,
    "number": 36,
    "type": "choice",
    "prompt": "The product table has an auto-increment primary key id (AUTO_INCREMENT). Which annotations should be used for the entity's primary-key field?",
    "explanation": "@Id 标注主键；@GeneratedValue(strategy = GenerationType.IDENTITY) 常用于依靠 MySQL AUTO_INCREMENT 产生主键。注意使用 Spring Boot 3.x 时注解应来自 jakarta.persistence。",
    "options": [
      "@Id together with @GeneratedValue(strategy = GenerationType.IDENTITY).",
      "@PrimaryKey(auto = true).",
      "@Column(unique = true) alone.",
      "@AutoIncrement."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-37",
    "course": "spring",
    "group": 2,
    "number": 37,
    "type": "choice",
    "prompt": "What is the greatest risk of setting spring.jpa.hibernate.ddl-auto to create?",
    "explanation": "ddl-auto=create 通常会在构建 schema 时先删除再创建受管表，因此可能丢失历史数据。生产环境应谨慎，尤其不要把 create 或 create-drop 当作常规迁移手段。",
    "options": [
      "The application will start more slowly.",
      "INSERT statements will become impossible.",
      "The number of database connections will surge.",
      "Existing tables may be dropped and recreated on startup, causing data loss."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-38",
    "course": "spring",
    "group": 2,
    "number": 38,
    "type": "choice",
    "prompt": "What does spring.jpa.hibernate.ddl-auto=update do?",
    "explanation": "update 尝试根据实体映射修改数据库表结构，通常不会主动清空已有数据；但它并非可靠的生产迁移管理方案，复杂变更建议使用 Flyway 或 Liquibase。validate 才是只校验。",
    "options": [
      "Drops and recreates tables every time the application starts.",
      "Creates or adjusts table structures to match entities while generally preserving existing data.",
      "Automatically drops tables when the application shuts down.",
      "Only checks whether entity mappings match the schema."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-39",
    "course": "spring",
    "group": 2,
    "number": 39,
    "type": "choice",
    "prompt": "Which two components are commonly added to the classpath by spring-boot-starter-data-jpa?",
    "explanation": "Spring Boot 的 data-jpa starter 默认引入 Hibernate ORM 作为常见 JPA 实现，并通过 JDBC starter 引入 HikariCP 连接池。具体依赖版本由 Spring Boot BOM 管理。",
    "options": [
      "JUnit and Mockito.",
      "Hibernate and HikariCP.",
      "Druid and Logback.",
      "Thymeleaf and Jackson."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-40",
    "course": "spring",
    "group": 2,
    "number": 40,
    "type": "choice",
    "prompt": "In a Spring Boot 3.x application, which package should be imported for the entity's @Id annotation?",
    "explanation": "Spring Boot 3.x 基于 Jakarta EE，JPA 注解包由旧的 javax.persistence 迁移为 jakarta.persistence；@Id、@Entity、@Column 等都应从新的命名空间导入。",
    "options": [
      "java.persistence.*.",
      "javax.persistence.*.",
      "org.hibernate.annotations.*.",
      "jakarta.persistence.*."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-41",
    "course": "spring",
    "group": 2,
    "number": 41,
    "type": "choice",
    "prompt": "What is the relationship between Spring Data JPA and Hibernate?",
    "explanation": "JPA 是持久化规范，Hibernate 可作为 JPA Provider 执行 ORM，Spring Data JPA 在 Repository 层提供额外抽象以减少 CRUD 代码。三者各司其职而非相互替代。",
    "options": [
      "Spring Data JPA completely replaces Hibernate, so they cannot coexist.",
      "They have no dependency relationship and must always be used separately.",
      "Hibernate belongs to the Controller layer, while Spring Data JPA belongs to the View layer.",
      "Spring Data JPA is a higher-level abstraction on top of JPA, commonly using Hibernate as the default JPA provider."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-42",
    "course": "spring",
    "group": 2,
    "number": 42,
    "type": "choice",
    "prompt": "Which statement correctly describes JPA?",
    "explanation": "JPA（Jakarta Persistence）定义实体映射及持久化操作的接口/规范，本身不是数据库或具体 ORM 实现。Hibernate、EclipseLink 等负责实现这些规范。",
    "options": [
      "JPA is another name for Hibernate.",
      "JPA is a new kind of database.",
      "JPA can only be used through XML and does not support annotations.",
      "JPA is a Jakarta EE specification for mapping objects to tables through annotations or XML; it does not itself provide an implementation."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-2-choice-43",
    "course": "spring",
    "group": 2,
    "number": 43,
    "type": "choice",
    "prompt": "What does ORM (Object-Relational Mapping) mean?",
    "explanation": "ORM 在面向对象模型与关系型数据库之间建立映射，例如 Product 类对应 product 表、字段对应列。开发者可通过实体对象进行持久化操作，由框架生成或执行相应 SQL。",
    "options": [
      "Automatically translating Java source code into HTML pages.",
      "A database backup technology.",
      "Mapping Java objects to relational database tables so that operating on objects can correspond to database operations.",
      "Compiling SQL statements into Java bytecode."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-44",
    "course": "spring",
    "group": 2,
    "number": 44,
    "type": "choice",
    "prompt": "How did the course verify that DataSource auto-configuration was effective?",
    "explanation": "在 @SpringBootTest 中注入 DataSource Bean 并输出 dataSource.getClass()，可验证容器是否创建数据源以及实际采用 HikariCP、Druid 等哪种实现。MySQL 的 3306 端口不是 HTTP 页面。",
    "options": [
      "Check whether a log file was generated under the target directory.",
      "Use an @SpringBootTest test class, inject DataSource, and print its actual implementation class.",
      "Restart the operating system before reconnecting to the database.",
      "Enter http://localhost:3306 in a web browser."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-45",
    "course": "spring",
    "group": 2,
    "number": 45,
    "type": "choice",
    "prompt": "What is a prerequisite for properties such as spring.datasource.druid.max-active to take effect?",
    "explanation": "Druid 特有的 spring.datasource.druid.* 配置需要相应的 Druid Spring Boot Starter 自动配置和属性绑定支持。仅添加核心包或单独写 YAML 不会自动完成这些参数的绑定。",
    "options": [
      "Add the druid-spring-boot-3-starter dependency.",
      "Add any version of the Druid core library only.",
      "Merely put the properties in application.yml.",
      "Enable a debug=true condition evaluation report."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-46",
    "course": "spring",
    "group": 2,
    "number": 46,
    "type": "choice",
    "prompt": "What is the correct way to switch the connection pool to Alibaba's open-source Druid?",
    "explanation": "可引入适配的 Druid Starter，并显式指定 spring.datasource.type=com.alibaba.druid.pool.DruidDataSource（也可按 Starter 的自动配置约定配置）。Druid 是 DataSource/连接池，不是 MySQL JDBC Driver。",
    "options": [
      "Add a Druid dependency and set spring.datasource.type to com.alibaba.druid.pool.DruidDataSource.",
      "Configure nothing; Spring Boot automatically prefers Druid.",
      "Leave the username and password blank.",
      "Change the JDBC driver class name to com.mysql.cj.jdbc.DruidDriver."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-47",
    "course": "spring",
    "group": 2,
    "number": 47,
    "type": "choice",
    "prompt": "A MySQL connection reports 'The server time zone value ... is unrecognized'. What is the most direct fix among the options?",
    "explanation": "这是典型的 JDBC 驱动无法识别服务器时区名称的问题。可在 JDBC URL 指定有效的 serverTimezone，例如 GMT%2B8（即 GMT+8，+ 需 URL 编码）；实际项目也可使用 Asia/Shanghai 或正确配置服务器时区。",
    "options": [
      "Append serverTimezone=GMT%2B8 to the JDBC URL.",
      "Upgrade the JDK to 21.",
      "Change the username to root.",
      "Comment out spring.datasource.url."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-2-choice-48",
    "course": "spring",
    "group": 2,
    "number": 48,
    "type": "choice",
    "prompt": "Under which conditions does Hikari data-source auto-configuration take effect in DataSourceConfiguration?",
    "explanation": "Hikari 自动配置不仅要求存在 Hikari 依赖，还应满足 Bean 缺失及类型条件；Spring Boot 一般遵循“用户自定义 Bean 优先”，显式 type 设置也会影响选择。",
    "options": [
      "Only the HikariDataSource class must exist on the classpath.",
      "It always overrides a user-defined DataSource bean.",
      "HikariCP is on the classpath, no existing DataSource bean is defined, and spring.datasource.type is compatible with Hikari or not set.",
      "spring.datasource.type=com.zaxxer.hikari.HikariDataSource must always be explicitly configured."
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-2-choice-49",
    "course": "spring",
    "group": 2,
    "number": 49,
    "type": "choice",
    "prompt": "What is Spring Boot's default preference order when choosing an available JDBC connection pool?",
    "explanation": "Spring Boot 默认优先选择 HikariCP，其次 Tomcat JDBC Pool，再次 Commons DBCP2（现代版本还可能继续尝试 Oracle UCP）。安装 JDBC/JPA starter 通常就会带来 HikariCP。",
    "options": [
      "DBCP2 → tomcat-jdbc → HikariCP.",
      "HikariCP → tomcat-jdbc → DBCP2.",
      "tomcat-jdbc → HikariCP → DBCP2.",
      "HikariCP → DBCP2 → tomcat-jdbc."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-2-choice-50",
    "course": "spring",
    "group": 2,
    "number": 50,
    "type": "choice",
    "prompt": "When Spring Boot auto-configures a DataSource without an explicit pool-type override, which implementation has the highest priority?",
    "explanation": "默认候选优先级最高的是 com.zaxxer.hikari.HikariDataSource。它具备较好的性能与稳定性，是 Spring Boot JDBC/JPA starter 的常见默认连接池；Druid 通常需要额外引入并配置。",
    "options": [
      "org.apache.commons.dbcp2.BasicDataSource.",
      "com.alibaba.druid.pool.DruidDataSource.",
      "org.apache.tomcat.jdbc.pool.DataSource.",
      "com.zaxxer.hikari.HikariDataSource."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-1",
    "course": "spring",
    "group": 3,
    "number": 1,
    "type": "choice",
    "prompt": "项目代码没有任何改动，但一个 Spring Security 依赖收到了高危 CVE 补丁，团队应该？  （2分）",
    "explanation": "安全漏洞是否存在不取决于业务代码是否修改。应核对 CVE 影响版本与攻击条件，升级到受支持的修复版本，并验证认证、授权、兼容性及关键业务流程，最后部署并监测。",
    "options": [
      "不处理——应用还能跑就没问题",
      "评审公告并确认受影响 → 升级到已修补版本 → 回归测试 → 重新部署修正版",
      "直接删除该依赖",
      "关闭全部安全配置重新打包"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-2",
    "course": "spring",
    "group": 3,
    "number": 2,
    "type": "choice",
    "prompt": "同步调用（直接调用并等待响应）的主要问题是？  （2分）",
    "explanation": "同步请求通常要求调用方在等待下游响应期间占用等待资源；下游超时或不可用会沿调用链传播失败。异步消息能解耦可用性，但会引入最终一致性、重试与幂等等问题。",
    "options": [
      "只能传输字符串，不能传对象",
      "速度一定比消息队列慢",
      "HTTP 协议不支持同步调用",
      "调用方被阻塞，双方必须同时在线；下游一挂调用立刻失败"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-3",
    "course": "spring",
    "group": 3,
    "number": 3,
    "type": "choice",
    "prompt": "OAuth2 授权码流程中 state 参数的作用是？  （2分）",
    "explanation": "state 用于将授权响应与发起授权的浏览器会话关联，帮助防止 OAuth 回调 CSRF 和授权响应注入；它应不可预测、与当前请求绑定并在回调时验证。",
    "options": [
      "记录用户在提供商处的偏好设置",
      "跳转前生成随机值存入会话、授权请求带上、认证后原样带回、回调端点比对一致才接受——防止攻击者把自己的授权码塞进别人的浏览器会话",
      "对 Access Token 做二次加密",
      "缩短回调 URL 的长度"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-4",
    "course": "spring",
    "group": 3,
    "number": 4,
    "type": "choice",
    "prompt": "OAuth2 与 OIDC 中两种令牌的分工是？  （2分）",
    "explanation": "ID Token 面向 OIDC 客户端，用于确认认证结果与身份信息，通常校验签名、iss、aud、exp、nonce 等。Access Token 面向资源服务器，用于访问受保护资源，可能是 JWT 也可能是不透明字符串，两者不能混用。",
    "options": [
      "ID Token 与 Access Token 完全等价，可互换使用",
      "ID Token（仅 OIDC）给应用验证“用户是谁”——装身份 claims、必然是 JWT；Access Token 用于调用提供商 API（如 userinfo），携带授权范围、格式由提供商自定",
      "Access Token 存放用户身份，ID Token 用于调 API",
      "两种令牌都不需要校验有效期"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-5",
    "course": "spring",
    "group": 3,
    "number": 5,
    "type": "choice",
    "prompt": "OAuth2 的 redirect URI 必须与提供商处注册的逐字符一致，原因是？  （2分）",
    "explanation": "严格匹配事先登记的重定向 URI，可降低授权码或令牌意外发送至恶意回调地址的风险。实际部署还应使用 PKCE、state 并保护回调端点。",
    "options": [
      "防止授权码被重定向到攻击者控制的地址——这是 OAuth2 的安全设计",
      "为了 URL 美观统一",
      "受浏览器 URL 长度限制",
      "节省服务器带宽"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-6",
    "course": "spring",
    "group": 3,
    "number": 6,
    "type": "choice",
    "prompt": "OAuth2 与 OpenID Connect（OIDC）的关系是？  （2分）",
    "explanation": "OAuth2 是授权框架，用于委托访问资源；OIDC 在 OAuth2 机制上增加用户认证与身份声明协议，核心是 ID Token 和标准化的用户信息。",
    "options": [
      "OIDC 是 OAuth2 的替代品，二者不能共存",
      "两者互不相关",
      "OIDC 在 OAuth2 之上增加身份层——应用通过 ID Token 知道“用户是谁”",
      "OAuth2 是 OIDC 之上的身份层"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-7",
    "course": "spring",
    "group": 3,
    "number": 7,
    "type": "choice",
    "prompt": "认证服务（签发方）与多个资源服务（校验方）分离的微服务架构，JWT 签名方案更适合的是？  （2分）",
    "explanation": "RS256 使用私钥签名、公钥验签，多个资源服务器可独立验证而不接触签名私钥。HS256 为共享密钥方案，任何持有密钥的服务都可能签发令牌。应确保公钥可信并支持轮换。",
    "options": [
      "HS256——所有服务共享同一个秘密字符串即可",
      "RS256（RSA 非对称）——私钥仅签发方持有，资源服务用公钥校验；公钥泄露无法伪造令牌，只泄露校验能力",
      "令牌不需要签名",
      "MD5 摘要代替签名"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-8",
    "course": "spring",
    "group": 3,
    "number": 8,
    "type": "choice",
    "prompt": "JWT 资源服务器收到一个签名合法、未过期，但 scope 不含所需权限的令牌，响应是？  （2分）",
    "explanation": "令牌有效说明认证已通过，但缺少操作所需的 scope 属于授权失败，通常按 OAuth2 Bearer Token 规范返回 403，并可通过 WWW-Authenticate 标示 insufficient_scope。",
    "options": [
      "401 invalid_token",
      "302 重定向到登录页",
      "500 内部服务器错误",
      "403 insufficient_scope——身份已立住、权限不够"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-9",
    "course": "spring",
    "group": 3,
    "number": 9,
    "type": "choice",
    "prompt": "Spring Security 6.5 下用 NimbusJwtEncoder 签发 JWT，只写 new ImmutableSecret<>(secretBytes) 作为 JwtEncoder，签发时报 “Failed to select a JWK signing key”，正确的修正是？  （2分）",
    "explanation": "该异常指向签名用 JWK 与请求算法选择条件不匹配。题目所述配置下，可以构造带签名用途和 HS256 算法信息的对称 JWK，并在 JwsHeader 指定 HS256；也可采用对应版本提供的兼容密钥构建方式。需确认密钥字节长度满足 HS256 要求。",
    "options": [
      "JDK 21 不支持 JWT，需要降级 JDK",
      "new ImmutableSecret<>(bytes) 未显式声明用于签名的 OCT JWK——须声明 keyUse=SIGNATURE、算法 HS256 的 OctetSequenceKey，签发时再显式指定 HS256 签名头",
      "必须把令牌改存数据库才能运行",
      "必须换成 RS256 才能签发"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-10",
    "course": "spring",
    "group": 3,
    "number": 10,
    "type": "choice",
    "prompt": "纯 Bearer 令牌的无状态 REST API 可以关闭 CSRF，根本原因是？  （2分）",
    "explanation": "CSRF 依赖浏览器自动附带认证凭据。纯粹从 Authorization: Bearer 头获取令牌、且不接受自动发送的 Cookie 等凭据时，通常可关闭 CSRF 保护。若仍使用 Cookie 存放访问令牌，风险需要重新评估。",
    "options": [
      "CSRF 攻击只针对表单页面，API 天然免疫",
      "Bearer 令牌不会像 Session Cookie 那样被浏览器自动附上——必须由前端代码显式写入 Authorization 头，第三方站点伪造的跨站请求拿不到令牌",
      "关闭 CSRF 能显著提升接口性能",
      "JWT 自带签名，可防御一切跨站攻击"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-11",
    "course": "spring",
    "group": 3,
    "number": 11,
    "type": "choice",
    "prompt": "REST API 采用 JWT 的无状态设计体现在哪？  （2分）",
    "explanation": "无状态认证不依赖服务端用户会话。请求携带令牌，服务端根据可信签名及声明做独立认证和授权。实际仍可能需要维护黑名单、密钥轮换等额外状态，但不等于传统 Session 登录。",
    "options": [
      "服务器为每个用户保存 Session 并定期同步",
      "客户端每个请求都重新走一遍用户名密码登录",
      "令牌永不过期，一次签发终身使用",
      "每个请求自带 Authorization: Bearer 头，服务器每次校验签名、过期时间与 claims，无需保存会话状态"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-12",
    "course": "spring",
    "group": 3,
    "number": 12,
    "type": "choice",
    "prompt": "关于 JWT 的 Payload，正确的说法是？  （2分）",
    "explanation": "常见的 JWS 形式 JWT 由 Base64URL 编码的段构成，Payload 并无机密性，签名仅保证完整性和来源验证。密码、验证码、私密信息不应放进 claims；加密 JWT（JWE）是另外的机制。",
    "options": [
      "已经加密，可以放心放入密码与 OTP",
      "服务器无法读取 Payload 内容",
      "只是 Base64 编码不是加密——任何拿到令牌的人都能解码阅读，敏感信息绝不能放进 claims",
      "Payload 必须是 XML 格式"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-13",
    "course": "spring",
    "group": 3,
    "number": 13,
    "type": "choice",
    "prompt": "JWT 的三段结构是？  （2分）",
    "explanation": "常见签名 JWT（JWS Compact Serialization）由 Header、Payload、Signature 三部分用点号连接；Header 声明算法等，Payload 承载 claims，Signature 用于防篡改。",
    "options": [
      "Header.Payload.Signature",
      "Header.Body.Footer",
      "URL.Payload.Hash",
      "Token.Key.Value"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-14",
    "course": "spring",
    "group": 3,
    "number": 14,
    "type": "choice",
    "prompt": "同一应用既要给浏览器用户提供表单登录，又要支持脚本用 curl -u 带用户名密码调用受保护接口，正确的配置是？  （2分）",
    "explanation": "Spring Security 可同时启用 formLogin() 与 httpBasic()。浏览器未认证时可跳转登录页，使用 HTTP Basic 的客户端在 Authorization 头携带凭据。应通过 HTTPS 传输，具体认证入口行为受请求头及配置影响。",
    "options": [
      "两者不能共存，只能选一种认证方式",
      "formLogin 与 httpBasic 组合——浏览器走登录表单，curl -u 走 HTTP Basic，双通道并存",
      "全部走表单登录，脚本手工抓取并回放 Cookie",
      "在 Controller 里手写 if 判断用户名密码"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-15",
    "course": "spring",
    "group": 3,
    "number": 15,
    "type": "choice",
    "prompt": "同一个 Service 类内，方法 A 直接调用标注了 @PreAuthorize 的方法 B（this.b()），方法级拦截会生效吗？  （2分）",
    "explanation": "默认基于 Spring AOP 代理的方法安全只拦截经过代理对象的方法调用。同一个对象内部的 this.b() 绕开代理，@PreAuthorize 不会执行。可改为跨 Bean 调用或按设计使用代理。",
    "options": [
      "生效——注解对类内所有调用一视同仁",
      "生效，但只拦截第一次调用",
      "不生效——自调用走 this，未经过 Spring 代理，方法拦截器没有机会介入；把 B 移到另一个 Bean（或经注入的代理对象调用）后才生效",
      "编译报错，注解不能标在同类被调用的方法上"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-16",
    "course": "spring",
    "group": 3,
    "number": 16,
    "type": "choice",
    "prompt": "收到 403 Forbidden 时，用“换用户／换端点”对比判定拦截来源，正确的是？  （2分）",
    "explanation": "Web 请求通常先经过 Spring Security 过滤器链中的 URL 授权规则，才进入 Controller / Service 的方法安全代理。若请求尚未进入业务方法就返回 403，应先检查 URL 授权、CSRF 等过滤器层拦截；进入方法后再看方法级授权。",
    "options": [
      "URL 规则先于方法规则执行——请求没进方法就 403，多半是 URL 规则拦下",
      "方法规则先于 URL 规则执行",
      "403 一定是数据库错误导致",
      "URL 与方法规则同时执行，无法区分"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-17",
    "course": "spring",
    "group": 3,
    "number": 17,
    "type": "choice",
    "prompt": "敏感 Service 方法今天从 REST 控制器调用，将来还会被定时报表任务调用。额外的授权检查应放在？  （2分）",
    "explanation": "Service 层的方法级权限约束比只在 URL 层限制更贴近业务能力，可覆盖不同入口的代理调用。注意定时任务等非 HTTP 调用仍须建立合适的认证上下文，并避开自调用绕过代理的问题。",
    "options": [
      "只在控制器方法里手写 if 判断用户角色",
      "方法级授权——@EnableMethodSecurity 开启后用 @PreAuthorize 标注在 Service 方法上",
      "URL 级 requestMatchers 规则就足够了",
      "不做检查，信任所有调用方"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-18",
    "course": "spring",
    "group": 3,
    "number": 18,
    "type": "choice",
    "prompt": "一个用户需要同时拥有 ROLE_ADMIN、REPORT_READ、RESULT_DELETE 三个权限，应使用？  （2分）",
    "explanation": "authorities() 按原样加入权限字符串，能同时授予角色权限与细粒度权限。roles() 会给每个参数自动加 ROLE_ 前缀，不适合混装 REPORT_READ 等非角色权限。",
    "options": [
      "roles(\"ADMIN\", \"REPORT_READ\", \"RESULT_DELETE\")",
      "三个 User.builder 各建一个用户",
      "authorities(\"ROLE_ADMIN\", \"REPORT_READ\", \"RESULT_DELETE\")",
      "Spring Security 不支持多权限"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-19",
    "course": "spring",
    "group": 3,
    "number": 19,
    "type": "choice",
    "prompt": "要求用户拥有精确权限值 attendance.update（非角色）的规则是？  （2分）",
    "explanation": "hasAuthority() 按指定字符串精确比较 GrantedAuthority；hasRole() 约定匹配带 ROLE_ 前缀的角色值。permitAll() 不限制权限，authenticated() 仅要求已登录。",
    "options": [
      "hasRole(\"attendance.update\")",
      "permitAll()",
      "authenticated()",
      "hasAuthority(\"attendance.update\")"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-20",
    "course": "spring",
    "group": 3,
    "number": 20,
    "type": "choice",
    "prompt": "authorizeHttpRequests 中授权规则的排列原则是？  （2分）",
    "explanation": "Spring Security 的请求匹配授权通常采用先匹配先应用的方式，需把特定路径规则放在宽泛规则之前，anyRequest() 作为兜底放最后，以免吞掉后续策略。",
    "options": [
      "任意顺序，Spring 会自动重排",
      "从具体到一般——公开 URL 在前、角色路径居中、anyRequest() 兜底放最后",
      "anyRequest() 放最前面，具体规则跟在后面",
      "全部规则都用 permitAll"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-21",
    "course": "spring",
    "group": 3,
    "number": 21,
    "type": "choice",
    "prompt": "任意组件（Controller／Service）想随时读取当前登录用户的用户名与权限，正确做法是？  （2分）",
    "explanation": "在常规同步 Servlet 请求中，可通过 SecurityContextHolder 获取当前 Authentication，再读取 getName() 与 getAuthorities()。默认上下文与当前线程关联；异步任务或跨线程调用需显式传播安全上下文，不可一概认为全线程共享。",
    "options": [
      "从 HttpSession 里读登录表单原文",
      "读操作系统环境变量",
      "读取前端请求头里自带的用户名",
      "SecurityContextHolder.getContext().getAuthentication()——当前请求的 Authentication 以 ThreadLocal 保存，调用链上处处可见"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-22",
    "course": "spring",
    "group": 3,
    "number": 22,
    "type": "choice",
    "prompt": "匿名浏览器（未登录）打开受保护的 /student/profile，表单登录应用返回的是？  （2分）",
    "explanation": "使用 formLogin() 且未认证用户访问受保护网页时，认证入口通常发起 302 重定向，让浏览器访问登录页面。纯 API 或自定义异常处理器可采用 401，因此与应用配置有关。",
    "options": [
      "401 Unauthorized 与 JSON 错误体",
      "403 Forbidden",
      "302 重定向到登录页——未认证请求被送去做表单登录",
      "200，页面内容为空"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-23",
    "course": "spring",
    "group": 3,
    "number": 23,
    "type": "choice",
    "prompt": "某部门希望新增和停用门户用户时不修改 Java 源代码，比内存用户更合适的方案是？  （2分）",
    "explanation": "数据库持久化用户与权限可在运行期由管理流程增删或停用，无需重新修改并发布 Java 源码。JdbcUserDetailsManager 提供 JDBC 方式的用户与权限管理，也可自行实现 UserDetailsService。",
    "options": [
      "继续用 InMemoryUserDetailsManager，改完代码重启即可",
      "把用户名硬编码到控制器里",
      "使用数据库表的 JDBC 认证，增停用户只是数据操作",
      "关闭安全检查"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-24",
    "course": "spring",
    "group": 3,
    "number": 24,
    "type": "choice",
    "prompt": "使用 JdbcUserDetailsManager 做 JDBC 认证时，约定使用的两张表是？  （2分）",
    "explanation": "默认 JDBC 用户模型使用 users（用户名、密码、enabled 等）与 authorities（用户名、权限字符串）。也支持自定义 SQL 和表结构，但题目问默认约定。",
    "options": [
      "users 与 authorities",
      "user 与 roles",
      "accounts 与 permissions",
      "members 与 groups"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-25",
    "course": "spring",
    "group": 3,
    "number": 25,
    "type": "choice",
    "prompt": "User.builder().roles(\"STUDENT\") 实际存储的权限值是？  （2分）",
    "explanation": "roles(\"STUDENT\") 是便捷方法，内部会为角色名称添加 ROLE_ 前缀，最终 GrantedAuthority 的值为 ROLE_STUDENT。",
    "options": [
      "STUDENT",
      "role.student",
      "STUDENT_ROLE",
      "ROLE_STUDENT"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-26",
    "course": "spring",
    "group": 3,
    "number": 26,
    "type": "choice",
    "prompt": "关于 BCrypt 存储密码，正确的理解是？  （2分）",
    "explanation": "BCrypt 是带随机盐且计算成本可配置的密码哈希算法。存储值中包含版本、成本、盐与哈希数据；验证时使用 matches(raw, encoded) 重算并比较，不需要解密。",
    "options": [
      "可逆加密算法，可用密钥还原明文",
      "单向哈希 + 盐 + 可调工作因子；同一密码每次生成的哈希都不同，但 matches() 仍能正确验证",
      "压缩算法，用于缩短密码的存储长度",
      "加了盐就能解密回明文"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-27",
    "course": "spring",
    "group": 3,
    "number": 27,
    "type": "choice",
    "prompt": "项目只引入 spring-boot-starter-security，未写任何安全配置，启动后访问任意端点的行为是？  （2分）",
    "explanation": "在未提供自定义安全配置且启用默认 Web 安全自动配置时，Spring Boot 通常保护所有请求，并生成默认用户名 user 及启动日志里的随机密码；浏览器可见默认登录页。实际行为也会受自定义 Bean 等配置影响。",
    "options": [
      "全部端点匿名可访问，与未引入时相同",
      "只有 /admin/** 要求登录，其余匿名放行",
      "全部端点立即要求认证——浏览器请求被重定向到自动生成的登录页，控制台打印随机用户与口令",
      "应用启动直接失败"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-28",
    "course": "spring",
    "group": 3,
    "number": 28,
    "type": "choice",
    "prompt": "Spring Boot 3.5 中配置安全规则的标准风格是？  （2分）",
    "explanation": "Spring Security 6 / Spring Boot 3 推荐使用基于 Bean 的 SecurityFilterChain 与 HttpSecurity Lambda DSL。WebSecurityConfigurerAdapter 已被移除，不再是现代版本的配置方式。",
    "options": [
      "继承 WebSecurityConfigurerAdapter 并重写 configure 方法",
      "在 web.xml 中注册安全过滤器",
      "声明 SecurityFilterChain bean，用 lambda 规则组装安全策略",
      "只能在 application.properties 里配置用户"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-29",
    "course": "spring",
    "group": 3,
    "number": 29,
    "type": "choice",
    "prompt": "Spring Security 过滤器链的正确顺序是？  （2分）",
    "explanation": "容器层通过 DelegatingFilterProxy 把请求交给 Spring 中的 FilterChainProxy；它匹配一个 SecurityFilterChain 执行其中的安全过滤器，随后放行到 Web MVC Controller。",
    "options": [
      "Controller → SecurityFilterChain → FilterChainProxy → DelegatingFilterProxy",
      "DelegatingFilterProxy → FilterChainProxy → SecurityFilterChain → Controller",
      "FilterChainProxy → DelegatingFilterProxy → Controller → SecurityFilterChain",
      "SecurityFilterChain → DelegatingFilterProxy → FilterChainProxy → Controller"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-30",
    "course": "spring",
    "group": 3,
    "number": 30,
    "type": "choice",
    "prompt": "学生登录成功，但打开 /admin/users 时收到 access denied。这个拒绝源于哪个安全决定？  （2分）",
    "explanation": "认证负责确认用户身份，授权负责判定是否具备访问资源的权限。学生已成功登录但访问管理资源被拒绝，属于权限不足，一般对应 403。",
    "options": [
      "认证失败——用户名或密码错误",
      "授权失败——身份已认证成功，但没有管理员权限",
      "密码哈希计算失败",
      "会话已超时"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-31",
    "course": "spring",
    "group": 3,
    "number": 31,
    "type": "choice",
    "prompt": "应用安全的五大领域是？  （2分）",
    "explanation": "按本套试题的分类，应用安全覆盖身份认证、访问授权、密码安全存储、接口保护与持续维护（补丁、配置、审计等）。其他选项只列举了部分技术手段或基础设施。",
    "options": [
      "认证、授权、密码保护、API 保护、维护",
      "加密、解密、签名、验签、审计",
      "登录、注销、会话、Cookie、令牌",
      "防火墙、杀毒、入侵检测、备份、恢复"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-32",
    "course": "spring",
    "group": 3,
    "number": 32,
    "type": "choice",
    "prompt": "至少一次投递下，消费者处理到一半宕机、消息重回队列再消费，避免重复处理副作用的通用做法是？  （2分）",
    "explanation": "至少一次投递允许消息重复，关键是业务侧幂等：用稳定事件 ID 或业务 ID 做去重，并将去重记录与业务更新置于正确的事务边界，结合唯一索引抵御并发竞态。单靠先查再写而无并发控制仍可能重复执行。",
    "options": [
      "要求 broker 保证绝不重复投递",
      "把消费者线程数调大，让重复消息被并行稀释",
      "消费逻辑设计为幂等——按业务键（如 paymentId／事件 ID）处理前先查已处理记录去重，落库再用唯一约束兜底",
      "关闭重试，失败消息直接丢弃"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-33",
    "course": "spring",
    "group": 3,
    "number": 33,
    "type": "choice",
    "prompt": "RabbitMQ 队列配了 DLX，但死信消息却被无限重回队列，永远到不了 DLQ。直接原因是？  （2分）",
    "explanation": "监听器异常后，若容器以 requeue=true 拒绝消息，消息会重新入原队列，而不是进入死信交换机。将 default-requeue-rejected 设为 false，且正确配置 DLX 及绑定后，可让拒绝消息进入死信流程。还可通过有限次数重试后拒绝的策略避免误伤瞬时故障。",
    "options": [
      "队列名太长导致参数失效",
      "默认 default-requeue-rejected=true——监听器抛异常后消息重回队列无限重试；须设 spring.rabbitmq.listener.simple.default-requeue-rejected=false，让被拒绝的消息按 x-dead-letter-exchange 参数转发到 DLX",
      "交换机类型必须换成 Fanout 才能进死信",
      "guest 账号密码不对"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-34",
    "course": "spring",
    "group": 3,
    "number": 34,
    "type": "choice",
    "prompt": "Kafka 侧配置 DefaultErrorHandler + DeadLetterPublishingRecoverer 后，重试耗尽的消息会？  （2分）",
    "explanation": "DeadLetterPublishingRecoverer 在消费重试耗尽后可将失败记录发送到专用死信主题，供定位与补偿，避免无限阻塞主消费。注意死信主题命名取决于 Spring Kafka 版本及 DestinationResolver 配置：部分版本默认使用“.DLT”，新版本文档也有“-dlt”后缀；题干的 A 表示该处理机制，实际项目应检查配置。",
    "options": [
      "被发布到原主题名加 .DLT 后缀的死信主题（如 orders-topic.DLT），消息不丢",
      "被直接删除",
      "触发 broker 重启",
      "被退回给生产者"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-35",
    "course": "spring",
    "group": 3,
    "number": 35,
    "type": "choice",
    "prompt": "暂时性失败与永久性失败的消息，对策分别是？  （2分）",
    "explanation": "瞬时故障可能在延迟后恢复，适合指数退避或有限重试；无法自动恢复的永久异常不应无休止重试，应路由到 DLQ/DLT，保留错误上下文、监控报警并安排人工处理或修复重放。",
    "options": [
      "都直接丢弃，不做区分",
      "暂时性（如数据库短暂不可用）→ Retry 有限次重试；永久性（如畸形消息）→ 重试耗尽后移入死信队列，人工检查／重放，不阻塞主流",
      "暂时性 → 直接进死信队列；永久性 → 无限重试",
      "都用无限重试直到成功"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-36",
    "course": "spring",
    "group": 3,
    "number": 36,
    "type": "choice",
    "prompt": "关于领域事件的正确实践是？  （2分）",
    "explanation": "领域事件表示已经发生的业务事实，例如 PaymentSucceeded；事件内容应尽量精简、可序列化且不可变。对外发布应与事务提交一致，可通过事务提交后回调或 Outbox 模式避免数据库回滚而消息先发出的不一致。",
    "options": [
      "用可变的实体对象在服务之间到处传递",
      "小而不可变的 record 描述“已发生的事”，在业务变更提交后发布——消息始终反映已保存的状态",
      "在事务提交前发布，越早越好",
      "事件里携带整个数据库的数据"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-37",
    "course": "spring",
    "group": 3,
    "number": 37,
    "type": "choice",
    "prompt": "需要高吞吐事件流、按业务键保序、历史消息可被多个消费组回放重读，更合适的消息中间件是？  （2分）",
    "explanation": "Kafka 的 Topic 分区提供分区内有序读写，并保留日志记录供不同消费组独立推进 Offset，适用于事件流、回放和高吞吐场景。保序范围是同一分区而非整个 Topic。",
    "options": [
      "RabbitMQ——交换机路由规则最灵活",
      "Kafka——分布式事件流平台：分区按键保序、消息按保留策略不随消费消失、高吞吐",
      "两者能力完全相同，任意选",
      "应用内存里的阻塞队列"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-38",
    "course": "spring",
    "group": 3,
    "number": 38,
    "type": "choice",
    "prompt": "用 RabbitTemplate 发送 record 对象（如 PaymentEvent）而非字符串，需要？  （2分）",
    "explanation": "对象经消息转换器序列化为 JSON 后可通过 RabbitMQ 传输；消费端配置兼容的转换器，@RabbitListener 方法即可接收相应 Java 类型。不同 Spring AMQP 版本的具体 Jackson 转换器类名可能存在差异。",
    "options": [
      "把对象 toString 后按字符串发送",
      "只能换用 Kafka 才能发对象",
      "配置 Jackson2JsonMessageConverter 并设置到 RabbitTemplate，监听器方法参数直接声明为事件类型",
      "先把对象存进数据库，再传主键"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-39",
    "course": "spring",
    "group": 3,
    "number": 39,
    "type": "choice",
    "prompt": "RabbitMQ 队列声明为 durable，broker 重启后队列与消息的状态是？  （2分）",
    "explanation": "durable 只决定队列定义可跨 broker 重启保留；消息还要设置 persistent 投递属性，通常还需确保持久化路径工作正常。持久化不是绝对零丢失保证，生产端可配合 publisher confirms。",
    "options": [
      "队列和消息全部消失",
      "队列还在，消息不一定在——队列持久化与消息持久化是两层，缺一不可；消息要在重启后留存还需持久化投递模式（deliveryMode=2）",
      "队列消失，消息还在",
      "队列和消息必然都在"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-40",
    "course": "spring",
    "group": 3,
    "number": 40,
    "type": "choice",
    "prompt": "Fanout 交换机的行为是？  （2分）",
    "explanation": "Fanout Exchange 不依赖 routing key，只要队列绑定到该交换机就会收到对应消息副本；适合广播通知和发布订阅。",
    "options": [
      "按 binding key 精确匹配后投递",
      "广播给所有绑定的队列，完全忽略 routing key",
      "只投递给第一个绑定的队列",
      "丢弃所有收到的消息"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-41",
    "course": "spring",
    "group": 3,
    "number": 41,
    "type": "choice",
    "prompt": "三种交换机的路由方式对应正确的是？  （2分）",
    "explanation": "Direct Exchange 比较 routing key 与 binding key 是否相同；Topic Exchange 使用 *（一个词）和 #（零个或多个词）进行模式匹配；Fanout Exchange 向所有绑定队列广播。",
    "options": [
      "Direct 精确匹配 / Topic 通配符模式匹配 / Fanout 广播所有绑定队列且忽略 routing key",
      "Direct 广播 / Topic 精确匹配 / Fanout 通配符匹配",
      "Direct 通配符匹配 / Fanout 精确匹配 / Topic 广播",
      "三种交换机都只做精确匹配"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-42",
    "course": "spring",
    "group": 3,
    "number": 42,
    "type": "choice",
    "prompt": "RabbitMQ 中负责把消息路由到一个或多个队列的组件是？  （2分）",
    "explanation": "Exchange 接收生产者发布的消息，再根据交换机类型及 Binding 路由到队列。包括向默认交换机发布以路由到指定队列的情况，底层仍经由交换机。",
    "options": [
      "Queue",
      "Binding",
      "Exchange——生产者从不直接发队列，总是把消息发到 Exchange",
      "Channel"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-43",
    "course": "spring",
    "group": 3,
    "number": 43,
    "type": "choice",
    "prompt": "Spring Kafka 默认的投递语义，以及它对消费逻辑的要求是？  （2分）",
    "explanation": "常见 Spring Kafka 消费流程采用至少一次效果：记录处理成功后才确认 Offset，崩溃时可能重读。它要求下游副作用具备幂等性。具体语义受 ack 模式、事务及配置影响，不能把它理解成所有配置下无条件固定。",
    "options": [
      "至多一次——消费逻辑无需任何特殊考虑",
      "恰好一次——框架自动保证，无需考虑",
      "至少一次——处理完再提交位移，崩溃后重放可能重复投递，消费逻辑必须幂等",
      "零投递——消息只存不投"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-44",
    "course": "spring",
    "group": 3,
    "number": 44,
    "type": "choice",
    "prompt": "把方法注册为从 Kafka topic 接收消息的注解是？  （2分）",
    "explanation": "@KafkaListener 是 Spring Kafka 的注解式消费者入口，可指定 topics、groupId、containerFactory 等；@EventListener 面向 Spring 应用内部事件。",
    "options": [
      "@EventListener",
      "@KafkaListener",
      "@MessageMapping",
      "@KafkaConsumer"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-45",
    "course": "spring",
    "group": 3,
    "number": 45,
    "type": "choice",
    "prompt": "需要保证“同一订单的所有事件按序处理”，正确做法是？  （2分）",
    "explanation": "给订单相关消息使用一致的 key（订单 ID）可让同一订单的记录通常落在同一个分区，分区内按 Offset 有序。实际还须保证生产时的发送顺序，并避免消费者把处理异步乱序化；增加分区数量时也要考虑映射变化。",
    "options": [
      "多建几个 Topic 分摊流量",
      "把消费者线程数调到最大",
      "关闭 Consumer Group",
      "用订单 ID 作为分区键——Kafka 把同键记录路由到同一分区，分区内严格有序"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "spring-3-choice-46",
    "course": "spring",
    "group": 3,
    "number": 46,
    "type": "choice",
    "prompt": "Kafka 分区内每条记录的单调递增编号叫什么？它如何支撑“多个消费组各自按进度读取同一流”？  （2分）",
    "explanation": "Offset 是记录在分区日志中的位置。不同消费组为每个分区分别维护自己的已提交 Offset，因此独立消费同一流；换新的 group.id 并设置适当 auto.offset.reset，可从保留的历史记录开始读取。",
    "options": [
      "Offset（位移）——消费者组按位移记录“已消费到哪”，位移是组级状态；换 group-id 等于换一本账，历史消息可重读",
      "Session ID——每个消费者一个，互不影响",
      "消息 UUID——消费成功后立即删除",
      "分区号——所有组共用一个游标"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-47",
    "course": "spring",
    "group": 3,
    "number": 47,
    "type": "choice",
    "prompt": "决定 Kafka Consumer Group 内消息消费并行度的组件是？  （2分）",
    "explanation": "在经典 Kafka 消费组分配模型下，一个分区在同一消费组内同一时刻只分给一个成员，因此有效并行度不超过所订阅 Topic 的分区总数；更多消费者可能空闲。",
    "options": [
      "Topic 的数量",
      "Partition 的数量——组内每分区至多一个活跃消费者，并行度上限等于分区数",
      "broker 的数量",
      "消费者线程的命名"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "spring-3-choice-48",
    "course": "spring",
    "group": 3,
    "number": 48,
    "type": "choice",
    "prompt": "关于 Kafka 的保留策略，正确的说法是？  （2分）",
    "explanation": "Kafka 将消息写入持久化日志，依据 retention.ms、retention.bytes 等保留策略清理，与某个消费组是否已读无直接关系。不同消费组可以在数据尚未被清理时独立读取。",
    "options": [
      "消息被消费后立即从 broker 删除",
      "Kafka 只保留每个分区的最后一条消息",
      "消息按时间或大小保留，被消费后不消失，多个独立消费者可按自己的节奏重复读取同一流",
      "Kafka 不持久化消息，全在内存"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "spring-3-choice-49",
    "course": "spring",
    "group": 3,
    "number": 49,
    "type": "choice",
    "prompt": "Queue（点对点）与 Topic（发布/订阅）两种投递模型的区别是？  （2分）",
    "explanation": "在典型点对点模型中，多个竞争消费者共享一个队列时，每条消息通常只由其中一个消费者处理；发布/订阅模型让每个独立订阅者（或订阅组）收到自己的副本或消费视图。具体系统的队列与 Topic 语义存在实现差别。",
    "options": [
      "Queue 每条消息投递给恰好一个消费者；Topic 每条消息投递给所有订阅者",
      "Queue 负责广播；Topic 负责单播",
      "两者投递方式完全相同",
      "Queue 只能被一个消费者组使用"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "spring-3-choice-50",
    "course": "spring",
    "group": 3,
    "number": 50,
    "type": "choice",
    "prompt": "异步解耦带来的两大好处是？  （2分）",
    "explanation": "消息中间件通过缓冲消息削峰、分离生产与消费的时间依赖，有利于故障恢复；还可通过消费者实例扩容提升处理能力。需要配合限流、积压监控、死信与幂等处理，异步并不意味着绝不会阻塞或丢消息。",
    "options": [
      "弹性（下游不可用时消息在 broker 排队，恢复后继续处理）+ 可扩展（多消费者并行处理，生产者不被慢消费者阻塞）",
      "省电 + 省流量",
      "自动加密 + 自动压缩",
      "减少代码量 + 减少注释"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-1",
    "course": "android",
    "group": 1,
    "number": 1,
    "type": "choice",
    "prompt": "A team is developing an app for senior citizens. Which of the following features would be most appropriate based on the examples provided in the chapter?",
    "explanation": "面向老年用户的软件通常强调易用性与辅助功能。语音转文字可以减少键盘输入困难，因此比大型多人游戏、社交媒体或 FTP 客户端更符合老年用户的使用需求。",
    "options": [
      "A complex multiplayer game like PUBG Mobile.",
      "A speech-to-text tool like Dragon Dictation.",
      "A social media app like Instagram.",
      "An FTP client like AndFTP."
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-2",
    "course": "android",
    "group": 1,
    "number": 2,
    "type": "choice",
    "prompt": "What is the primary function of an Integrated Development Environment (IDE) in mobile app development?",
    "explanation": "IDE（Integrated Development Environment，集成开发环境）的核心作用是提供完整的开发环境，包括编写、编辑、编译、调试代码以及管理项目。模拟器可以集成在 IDE 中，但不是 IDE 的主要定义。",
    "options": [
      "To act as a marketplace for distributing apps.",
      "To provide an emulator for testing apps.",
      "To provide the core libraries and APIs for the platform.",
      "To write, edit, compile, debug, and manage app components as a project."
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-3",
    "course": "android",
    "group": 1,
    "number": 3,
    "type": "choice",
    "prompt": "Before starting development, a team identifies that their app will need to access the user's SD card and internet connection. Which factor of mobile app development does this refer to?",
    "explanation": "应用访问 SD 卡、网络、摄像头、联系人等受保护资源时，需要声明或申请相应权限，因此这里考查的是 Resource Permissions（资源权限）。",
    "options": [
      "Resource Permissions",
      "Target Mobile Devices",
      "Usability",
      "Functionality"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-4",
    "course": "android",
    "group": 1,
    "number": 4,
    "type": "choice",
    "prompt": "A developer is creating an app for a specific group of users. The app needs to track ingredients, provide nutritional information, and allow parents to restrict access to other apps on the device. Which target group is this app designed for?",
    "explanation": "题干中的食品成分追踪、营养信息以及限制孩子访问其他应用等功能，都与家长管理家庭和儿童设备使用的场景高度相关，因此目标群体是 Parents。",
    "options": [
      "Parents",
      "Senior Citizens",
      "Professionals",
      "Younger Generation"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-5",
    "course": "android",
    "group": 1,
    "number": 5,
    "type": "choice",
    "prompt": "A developer is building an app that needs to manage files, control the flashlight, and access the device's contact list. According to the chapter's table, which app type does this fall under?",
    "explanation": "文件管理、手电筒和联系人管理都属于手机的实用工具类功能，因此该应用类型属于 Utilities（实用工具）。",
    "options": [
      "Productivity",
      "Web-based",
      "Multimedia",
      "Utilities"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-6",
    "course": "android",
    "group": 1,
    "number": 6,
    "type": "choice",
    "prompt": "A mobile app development team needs a tool that provides libraries, APIs, compilers, and documentation specific to the platform they are targeting. What is this collection of tools called?",
    "explanation": "SDK（Software Development Kit，软件开发工具包）是一组面向特定平台的开发资源，通常包括库、API、编译器、文档以及调试工具等。",
    "options": [
      "Mobile Emulator",
      "Integrated Development Environment (IDE)",
      "Software Development Kit (SDK)",
      "Gradle Build System"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-7",
    "course": "android",
    "group": 1,
    "number": 7,
    "type": "choice",
    "prompt": "A developer needs to create an app for a platform that is completely object-oriented, written in C++, and was originally designed for devices with limited hardware resources. Which platform is this?",
    "explanation": "Symbian 是早期重要的移动操作系统，主要采用 C++ 开发，并针对当时手机有限的内存、处理能力和电池资源进行了设计，因此符合题干描述。",
    "options": [
      "iOS",
      "Android",
      "Windows Mobile",
      "Symbian"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-8",
    "course": "android",
    "group": 1,
    "number": 8,
    "type": "choice",
    "prompt": "A business professional is looking for a mobile platform that prioritizes strong security for sensitive data and seamless integration with corporate email systems. Which platform was specifically designed with this target audience in mind?",
    "explanation": "BlackBerry 的传统定位就是企业与商务用户，尤其强调数据安全、企业邮件、加密通信和企业服务器集成，因此最符合题意。",
    "options": [
      "Symbian",
      "BlackBerry",
      "Windows Mobile",
      "Android"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-9",
    "course": "android",
    "group": 1,
    "number": 9,
    "type": "choice",
    "prompt": "A user has an older iPhone that runs iOS 12, while their friend has a new iPhone running iOS 16. They both try to download the same new game from the App Store. The game works on the friend's phone but crashes on the older phone. What key issue does this scenario illustrate?",
    "explanation": "该情景体现的是平台版本兼容性问题。同一个应用在某个系统版本上可以正常运行，并不代表它在其他版本上一定能够正常运行。",
    "options": [
      "An app that runs on one version of a platform may not run successfully on another.",
      "The game was developed only for Android platforms.",
      "iPhones with older iOS versions cannot connect to the internet.",
      "The App Store only allows downloads on the latest iOS version."
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-10",
    "course": "android",
    "group": 1,
    "number": 10,
    "type": "choice",
    "prompt": "What does OHA stand for?",
    "explanation": "OHA 的全称是 Open Handset Alliance（开放手机联盟），该联盟与 Android 生态的发展密切相关。",
    "options": [
      "Open Hardware Association",
      "Open Hybrid Alliance",
      "Open Handset Alliance",
      "Official Handset Agreement"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-11",
    "course": "android",
    "group": 1,
    "number": 11,
    "type": "choice",
    "prompt": "Which of the following is an example of a Gaming app?",
    "explanation": "Angry Birds 是典型的移动游戏，因此属于 Gaming App。Adobe Reader 属于文档工具，Baidu Maps 属于地图导航类，WeChat 属于通信/社交类。",
    "options": [
      "Adobe Reader",
      "Angry Birds",
      "Baidu Maps",
      "WeChat"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-12",
    "course": "android",
    "group": 1,
    "number": 12,
    "type": "choice",
    "prompt": "Which app type is used for audio/video players and Internet TV?",
    "explanation": "音频播放器、视频播放器以及 Internet TV 都用于处理和播放多媒体内容，因此属于 Multimedia（多媒体）应用。",
    "options": [
      "Gaming",
      "Travel",
      "Multimedia",
      "Utilities"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-13",
    "course": "android",
    "group": 1,
    "number": 13,
    "type": "choice",
    "prompt": "What is a Mobile Emulator?",
    "explanation": "Mobile Emulator（移动设备模拟器）是在电脑上模拟真实移动设备运行环境的软件，可用于运行和测试移动应用，而不必始终依赖真机。",
    "options": [
      "A physical mobile device",
      "A type of mobile app",
      "A programming language",
      "Software that imitates a real mobile device for testing"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-14",
    "course": "android",
    "group": 1,
    "number": 14,
    "type": "choice",
    "prompt": "What is the official IDE for Android development?",
    "explanation": "Android Studio 是 Android 官方主要开发环境，提供代码编辑、构建、调试、模拟器和性能分析等 Android 开发功能。",
    "options": [
      "Qt Creator",
      "Visual Studio",
      "Android Studio",
      "Xcode"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-15",
    "course": "android",
    "group": 1,
    "number": 15,
    "type": "choice",
    "prompt": "Android is based on which operating system?",
    "explanation": "Android 的底层建立在 Linux Kernel（Linux 内核）之上，因此本题答案是 Linux。",
    "options": [
      "Windows",
      "macOS",
      "iOS",
      "Linux"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-16",
    "course": "android",
    "group": 1,
    "number": 16,
    "type": "choice",
    "prompt": "What is the target audience for BlackBerry?",
    "explanation": "BlackBerry 的传统核心用户是企业家、公司员工和商务专业人士，其安全、企业邮件与设备管理能力均围绕企业使用场景设计。",
    "options": [
      "Children and teenagers",
      "Gamers only",
      "Entrepreneurs and business professionals",
      "Senior citizens only"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-17",
    "course": "android",
    "group": 1,
    "number": 17,
    "type": "choice",
    "prompt": "What is a major limitation of the iOS platform?",
    "explanation": "iOS 生态相对封闭，并且主要与 Apple 自身硬件紧密结合。其余选项要么不是限制，要么明显不符合 iOS 的实际特点。",
    "options": [
      "It has too many developers",
      "It is a closed platform tightly bound to Apple hardware",
      "It is an open platform",
      "It does not support touch events"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-18",
    "course": "android",
    "group": 1,
    "number": 18,
    "type": "choice",
    "prompt": "What is the development environment for iOS called?",
    "explanation": "Xcode 是 Apple 官方开发环境，用于开发 iOS、macOS、watchOS 和 tvOS 等平台的应用。",
    "options": [
      "Android Studio",
      "Xcode",
      "Eclipse",
      "Visual Studio"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-19",
    "course": "android",
    "group": 1,
    "number": 19,
    "type": "choice",
    "prompt": "What is a key issue with platform versions?",
    "explanation": "不同平台版本之间可能存在 API、系统行为和兼容性差异，因此应用在一个版本上正常运行，不代表在另一个版本上也一定正常。",
    "options": [
      "Newer versions are always slower",
      "An app that runs on one version may not run on another",
      "All versions are exactly the same",
      "Older versions cannot run any apps"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-20",
    "course": "android",
    "group": 1,
    "number": 20,
    "type": "choice",
    "prompt": "Which of the following is an example of a Free and Open Source Platform?",
    "explanation": "在本题教材语境中，Android 被视为典型的自由和开源平台。更严格地说，其开源核心是 AOSP（Android Open Source Project）。",
    "options": [
      "iOS",
      "Windows Mobile",
      "BlackBerry",
      "Android"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-21",
    "course": "android",
    "group": 1,
    "number": 21,
    "type": "choice",
    "prompt": "Windows Mobile is an example of which type of platform?",
    "explanation": "Windows Mobile 由 Microsoft 开发，并授权给不同硬件厂商使用。它不是由某一家手机制造商仅为自家硬件打造的平台，因此按该教材分类属于 Third-party Proprietary Platform。",
    "options": [
      "Free and Open Source Platform",
      "Manufacturer-built Proprietary Platform",
      "Third-party Proprietary Platform",
      "Open Handset Alliance Platform"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-22",
    "course": "android",
    "group": 1,
    "number": 22,
    "type": "choice",
    "prompt": "Which company developed the BlackBerry platform?",
    "explanation": "BlackBerry 平台最初由加拿大公司 Research In Motion（RIM）开发。该公司后来更名为 BlackBerry Limited。",
    "options": [
      "Apple",
      "Research In Motion (RIM)",
      "Google",
      "Microsoft"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-23",
    "course": "android",
    "group": 1,
    "number": 23,
    "type": "choice",
    "prompt": "Which category does iOS belong to?",
    "explanation": "iOS 由 Apple 开发，而 Apple 同时也是 iPhone 等硬件的制造商，因此按照题目分类属于 Manufacturer-built Proprietary Platform。",
    "options": [
      "Web-based Platform",
      "Free and Open Source Platform",
      "Third-party Proprietary Platform",
      "Manufacturer-built Proprietary Platform"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-24",
    "course": "android",
    "group": 1,
    "number": 24,
    "type": "choice",
    "prompt": "Can a single mobile app work perfectly on all platforms?",
    "explanation": "不同移动平台拥有不同的 API、开发工具、运行环境和系统规范，因此应用通常需要针对具体平台开发或适配。虽然存在跨平台框架，但按本章基础知识应选 C。",
    "options": [
      "Yes, all apps work on all platforms",
      "Yes, if it is built with Java",
      "No, apps are developed for a particular platform",
      "No, only games work on all platforms"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-25",
    "course": "android",
    "group": 1,
    "number": 25,
    "type": "choice",
    "prompt": "Which of the following is a key function of a mobile platform?",
    "explanation": "移动平台通过系统服务、API 和运行环境决定设备能够向应用和用户提供哪些软件功能与能力，而不是负责制造电池、设计屏幕或销售设备。",
    "options": [
      "It manufactures the device's battery",
      "It designs the device's screen",
      "It sells the device to customers",
      "It determines the features and functions the device can offer"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-26",
    "course": "android",
    "group": 1,
    "number": 26,
    "type": "choice",
    "prompt": "What is a mobile platform?",
    "explanation": "Mobile Platform 指移动设备上的软件平台或操作环境，例如 Android、iOS、Windows Mobile 和 Symbian，而不是某个硬件部件或具体 App。",
    "options": [
      "A type of mobile app",
      "A hardware component",
      "A physical device like a phone",
      "The software that runs on a mobile device"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-27",
    "course": "android",
    "group": 1,
    "number": 27,
    "type": "choice",
    "prompt": "What is the key difference between Android SDK and Android NDK?",
    "explanation": "Android SDK 适合一般 Android 应用开发；NDK（Native Development Kit）允许使用 C/C++ 编写本地代码，常用于性能敏感、底层库复用、音视频或图形处理等场景。",
    "options": [
      "SDK uses C++, NDK uses Java",
      "SDK is for iOS development, NDK is for Android",
      "SDK is free, NDK requires payment",
      "SDK is preferred for general Android app development, NDK is for performance-critical native code"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-28",
    "course": "android",
    "group": 1,
    "number": 28,
    "type": "choice",
    "prompt": "A broadcast receiver in an app listens for system-wide events. Which of the following is a common system broadcast it might respond to?",
    "explanation": "Broadcast Receiver 用于接收系统或应用发送的广播事件。低电量和网络连接状态变化都是典型的系统级事件，因此 A 最符合题意。",
    "options": [
      "Battery low or Internet connection lost",
      "User opening the app",
      "Screen brightness changing",
      "App being installed"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-29",
    "course": "android",
    "group": 1,
    "number": 29,
    "type": "choice",
    "prompt": "Which component of the Android Runtime provides basic Java tools for app development?",
    "explanation": "Android Runtime 中的 Core Libraries 提供大量 Java 核心类和基础功能；DVM 的主要职责是执行 Android 应用字节码，而不是提供这些基础类库。",
    "options": [
      "SQLite",
      "Core Libraries",
      "WebKit",
      "DVM"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-30",
    "course": "android",
    "group": 1,
    "number": 30,
    "type": "choice",
    "prompt": "A hardware manufacturer wants to change the camera module on their Android device without affecting existing apps. Which part of the Android architecture allows this flexibility?",
    "explanation": "HAL（Hardware Abstraction Layer，硬件抽象层）用于屏蔽具体硬件实现差异，并向上层提供统一接口，因此更换摄像头等硬件时可以减少对已有应用的影响。严格来说，现代 Android 架构中 HAL 与 Linux Kernel 是不同层次，但按本题选项应选 B。",
    "options": [
      "Content Providers",
      "Hardware Abstraction Layer (HAL) in the Linux Kernel",
      "Android Runtime",
      "Application Framework"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-31",
    "course": "android",
    "group": 1,
    "number": 31,
    "type": "choice",
    "prompt": "What is the primary function of the Dalvik Virtual Machine (DVM) in Android?",
    "explanation": "DVM（Dalvik Virtual Machine）的主要作用是运行 Android 应用字节码。传统 Android 中，Java 源代码经编译和转换后生成 .dex 字节码，再由 DVM 执行。现代 Android 已主要使用 ART。",
    "options": [
      "To manage the device's battery",
      "To display web pages",
      "To run bytecode that is compiled from Java code",
      "To store application data"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-32",
    "course": "android",
    "group": 1,
    "number": 32,
    "type": "choice",
    "prompt": "In the Android software stack, what is the role of Middleware?",
    "explanation": "Middleware（中间件）位于操作系统与应用程序之间，为应用提供系统服务、接口和运行支持，可理解为连接底层系统和上层应用的桥梁。",
    "options": [
      "It acts as an interface between the operating system and the apps",
      "It provides the user interface for apps",
      "It manages the device hardware directly",
      "It stores all app data permanently"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-33",
    "course": "android",
    "group": 1,
    "number": 33,
    "type": "choice",
    "prompt": "A developer wants to test their app on different Android versions and screen sizes without buying multiple physical devices. What tool should they use?",
    "explanation": "AVD（Android Virtual Device）Manager 可以创建不同 Android 版本、屏幕尺寸和硬件配置的虚拟设备，再通过 Emulator 运行和测试应用。",
    "options": [
      "AndroidManifest.xml",
      "Gradle Build System",
      "AVD Manager and Emulator",
      "Android SDK Manager"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-34",
    "course": "android",
    "group": 1,
    "number": 34,
    "type": "choice",
    "prompt": "Which building block listens for system-wide events like battery low or Internet lost?",
    "explanation": "Broadcast Receiver 是 Android 四大组件之一，专门用于接收广播事件，例如低电量、网络状态变化、开机完成等。",
    "options": [
      "Activity",
      "Service",
      "Content Provider",
      "Broadcast Receiver"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-35",
    "course": "android",
    "group": 1,
    "number": 35,
    "type": "choice",
    "prompt": "Which building block runs in the background without a user interface?",
    "explanation": "Service 用于在后台执行任务，通常不直接提供用户界面，例如后台播放音乐、数据同步或持续执行某些操作。",
    "options": [
      "Broadcast Receiver",
      "Content Provider",
      "Service",
      "Activity"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-36",
    "course": "android",
    "group": 1,
    "number": 36,
    "type": "choice",
    "prompt": "Which building block of an Android app provides a visual user interface?",
    "explanation": "Activity 是 Android 四大组件之一，主要负责提供可见的用户界面，并承载用户与应用之间的交互。",
    "options": [
      "Activity",
      "Broadcast Receiver",
      "Content Provider",
      "Service"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-37",
    "course": "android",
    "group": 1,
    "number": 37,
    "type": "choice",
    "prompt": "What does an Android app receive when it is installed for security purposes?",
    "explanation": "Android 为应用分配独立的 Linux UID，并利用 Linux 权限机制实现进程和数据隔离。这是 Android 应用沙箱安全机制的重要基础。",
    "options": [
      "A license",
      "A password",
      "A special key",
      "A unique Linux User ID (UID)"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-38",
    "course": "android",
    "group": 1,
    "number": 38,
    "type": "choice",
    "prompt": "What is a Sandbox in Android security?",
    "explanation": "Android Sandbox（沙箱）表示每个应用运行在相对隔离的环境中，默认不能任意访问其他应用的数据和资源，从而提升系统安全性。",
    "options": [
      "An isolated environment where each app runs",
      "A development tool",
      "A type of game",
      "A physical box for storing phones"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-39",
    "course": "android",
    "group": 1,
    "number": 39,
    "type": "choice",
    "prompt": "Which Application Framework component handles phone calls and SMS?",
    "explanation": "在本题给出的选项中，Telephony Manager 与电话网络和移动通信功能最相关，因此应选 A。实际 Android API 中，短信发送等具体操作还会涉及 SmsManager 等组件。",
    "options": [
      "Telephony Manager",
      "Content Providers",
      "View System",
      "Location Manager"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-40",
    "course": "android",
    "group": 1,
    "number": 40,
    "type": "choice",
    "prompt": "Which Application Framework component controls the app lifecycle?",
    "explanation": "Activity Manager 负责管理应用组件、Activity 运行状态、任务栈以及生命周期相关行为，因此是本题正确答案。",
    "options": [
      "Window Manager",
      "Resource Manager",
      "Notification Manager",
      "Activity Manager"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-41",
    "course": "android",
    "group": 1,
    "number": 41,
    "type": "choice",
    "prompt": "Which library is used to display web pages in Android?",
    "explanation": "WebKit 是网页渲染引擎。在经典 Android 架构中，它用于支持浏览器和 WebView 等网页内容的显示。",
    "options": [
      "WebKit",
      "libc",
      "OpenGL ES",
      "SQLite"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-42",
    "course": "android",
    "group": 1,
    "number": 42,
    "type": "choice",
    "prompt": "Which library is used for drawing 2D and 3D graphics in Android?",
    "explanation": "OpenGL ES 是面向嵌入式和移动设备的图形 API，可用于 2D/3D 图形绘制以及硬件加速渲染。",
    "options": [
      "Media Framework",
      "WebKit",
      "SQLite",
      "OpenGL ES"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-43",
    "course": "android",
    "group": 1,
    "number": 43,
    "type": "choice",
    "prompt": "What does HAL stand for in the Linux Kernel layer?",
    "explanation": "HAL 的全称是 Hardware Abstraction Layer，即硬件抽象层。其作用是屏蔽不同硬件实现的差异，为上层系统提供统一接口。",
    "options": [
      "High Access Layer",
      "Hardware Access Layer",
      "Hybrid Abstraction Layer",
      "Hardware Abstraction Layer"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-44",
    "course": "android",
    "group": 1,
    "number": 44,
    "type": "choice",
    "prompt": "Which layer is the foundation of the Android Architecture?",
    "explanation": "Linux Kernel 位于 Android 架构的底层，是整个系统的基础，负责进程管理、内存管理、设备驱动、安全机制等核心功能。",
    "options": [
      "Linux Kernel",
      "Application Framework",
      "Libraries and Android Runtime",
      "Applications"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-1-choice-45",
    "course": "android",
    "group": 1,
    "number": 45,
    "type": "choice",
    "prompt": "Which Android version has the codename \"Cupcake\"?",
    "explanation": "Android 1.5 的版本代号是 Cupcake。Android 早期版本常使用甜点名称作为代号。",
    "options": [
      "Android 1.6",
      "Android 2.2",
      "Android 1.5",
      "Android 2.0"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-46",
    "course": "android",
    "group": 1,
    "number": 46,
    "type": "choice",
    "prompt": "Android apps are written in which programming language?",
    "explanation": "按照这套教材的传统 Android 开发知识，Android 应用主要使用 Java 编写，因此选 C。现代 Android 开发中 Kotlin 也非常主流，但本题没有 Kotlin 选项。",
    "options": [
      "Python",
      "Swift",
      "Java",
      "C++"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-47",
    "course": "android",
    "group": 1,
    "number": 47,
    "type": "choice",
    "prompt": "What is the name of the virtual machine that runs Android apps?",
    "explanation": "在经典 Android 架构中，运行 Android 应用字节码的虚拟机是 Dalvik Virtual Machine（DVM）。现代 Android 已主要由 ART 取代 DVM。",
    "options": [
      "Linux VM",
      "Java VM",
      "Python VM",
      "Dalvik Virtual Machine (DVM)"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-1-choice-48",
    "course": "android",
    "group": 1,
    "number": 48,
    "type": "choice",
    "prompt": "Which built-in database system does Android use to store application data?",
    "explanation": "SQLite 是 Android 内置的轻量级关系型数据库，常用于应用在本地保存结构化数据。",
    "options": [
      "Oracle",
      "SQLite",
      "PostgreSQL",
      "MySQL"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-1-choice-49",
    "course": "android",
    "group": 1,
    "number": 49,
    "type": "choice",
    "prompt": "What is the role of the Operating System in the Android software stack?",
    "explanation": "操作系统负责管理设备硬件资源，并向用户和应用提供使用这些资源的软件环境。四个选项中，C 最符合操作系统在软件栈中的基本作用。",
    "options": [
      "It displays ads",
      "It creates graphics for games",
      "It is an interface between device hardware and the user",
      "It stores app data only"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-1-choice-50",
    "course": "android",
    "group": 1,
    "number": 50,
    "type": "choice",
    "prompt": "Android is an example of what type of software stack?",
    "explanation": "Android 的核心系统基于 AOSP（Android Open Source Project），因此在该题的分类中属于 Open-source（开源）软件栈。",
    "options": [
      "Open-source",
      "Licensed",
      "Closed-source",
      "Proprietary"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-1",
    "course": "android",
    "group": 2,
    "number": 1,
    "type": "choice",
    "prompt": "A TableLayout has stretchColumns=\"1\". Which column gets wider?",
    "explanation": "TableLayout 的 stretchColumns 属性使用从 0 开始的列索引。值为 1 表示第 2 列可以拉伸，以利用布局中剩余的水平空间。",
    "options": [
      "The second column",
      "The first column",
      "Both columns equally",
      "The row height"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-2",
    "course": "android",
    "group": 2,
    "number": 2,
    "type": "choice",
    "prompt": "Why use wrap_content for a Button's width?",
    "explanation": "wrap_content 表示控件宽度由其内容和内边距决定，按钮会根据显示文字所需的宽度调整，而不是铺满父布局。",
    "options": [
      "To fit the text inside it",
      "To fill the whole screen",
      "To set a fixed pixel size",
      "To overlap other views"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-3",
    "course": "android",
    "group": 2,
    "number": 3,
    "type": "choice",
    "prompt": "What is the best way to write a listener for a single-line action?",
    "explanation": "在给定选项中，匿名内部类适合就地实现简单监听逻辑，不必为一次性操作额外创建类。现代 Java 的函数式监听接口还可用 Lambda 表达式进一步简化。",
    "options": [
      "An anonymous inner class",
      "Implement in Activity",
      "A separate class",
      "onTouchEvent()"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-4",
    "course": "android",
    "group": 2,
    "number": 4,
    "type": "choice",
    "prompt": "How do you send a name from MainActivity to ProfileActivity?",
    "explanation": "在启动 ProfileActivity 的 Intent 中调用 putExtra(\"name\", value) 传递字符串；目标 Activity 可通过 getIntent().getStringExtra(\"name\") 读取。",
    "options": [
      "Use putExtra()",
      "Use setData()",
      "Use setAction()",
      "Use ACTION_VIEW"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-5",
    "course": "android",
    "group": 2,
    "number": 5,
    "type": "choice",
    "prompt": "Several apps can share text. What does Android show to the user?",
    "explanation": "当有多个应用可处理分享操作时，Android 可以显示系统应用选择界面（Chooser / Sharesheet），由用户选择分享目标。",
    "options": [
      "The first installed app",
      "A system chooser",
      "The last used app",
      "An error message"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-6",
    "course": "android",
    "group": 2,
    "number": 6,
    "type": "choice",
    "prompt": "You want to pause only when a loop runs 5 times. Which tool do you use?",
    "explanation": "条件断点可以设置例如 i == 5 的条件，只有条件成立时才暂停执行；普通断点在每次经过该行时都可能触发。",
    "options": [
      "A Log.v() message",
      "A conditional breakpoint",
      "A watch expression",
      "A standard breakpoint"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-7",
    "course": "android",
    "group": 2,
    "number": 7,
    "type": "choice",
    "prompt": "Which Log method is used for serious error messages?",
    "explanation": "Log.e() 对应 Error 级别，通常记录严重错误；Log.d() 用于调试信息，Log.i() 用于一般信息，Log.w() 用于警告。",
    "options": [
      "Log.d()",
      "Log.e()",
      "Log.i()",
      "Log.w()"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-8",
    "course": "android",
    "group": 2,
    "number": 8,
    "type": "choice",
    "prompt": "Which command runs the current line and moves to the next line?",
    "explanation": "Step Over（单步跳过）会执行当前行并停在下一可执行位置；如果当前行调用方法，通常不会进入该方法内部逐行调试。",
    "options": [
      "Resume (F9)",
      "Step Over (F8)",
      "Step Into (F7)",
      "Step Out (Shift+F8)"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-9",
    "course": "android",
    "group": 2,
    "number": 9,
    "type": "choice",
    "prompt": "Why use ContentValues instead of execSQL() for insert?",
    "explanation": "使用 ContentValues 配合 SQLiteDatabase.insert() 传入列和值，可避免手工拼接 INSERT SQL 时的注入风险。关键在于参数化处理，并非 ContentValues 本身能防住所有 SQL 注入。",
    "options": [
      "It creates tables",
      "It runs faster",
      "It runs SELECT queries",
      "It prevents SQL injection"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-2-choice-10",
    "course": "android",
    "group": 2,
    "number": 10,
    "type": "choice",
    "prompt": "What is the role of a ContentResolver?",
    "explanation": "ContentResolver 是应用访问 ContentProvider 的统一入口，可通过 query()、insert()、update()、delete() 等方法向数据提供者发送操作请求。",
    "options": [
      "Sends requests to a provider",
      "Defines the URI",
      "Creates database tables",
      "Handles the UI"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-11",
    "course": "android",
    "group": 2,
    "number": 11,
    "type": "choice",
    "prompt": "How does an app access gallery photos?",
    "explanation": "MediaStore 是系统提供的媒体数据接口，应用可通过 ContentResolver 查询设备媒体资源。现代 Android 也支持系统照片选择器，但本题所列最佳答案是 MediaStore。",
    "options": [
      "An Intent only",
      "Its own SQLite database",
      "A native provider (MediaStore)",
      "A custom provider"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-12",
    "course": "android",
    "group": 2,
    "number": 12,
    "type": "choice",
    "prompt": "Which layout puts a TextView and EditText side-by-side in one row?",
    "explanation": "TableLayout 中的每个 TableRow 表示一行，把 TextView 和 EditText 放入同一个 TableRow，即可让它们按列横向排列。",
    "options": [
      "TableLayout with TableRow",
      "FrameLayout",
      "Vertical LinearLayout",
      "ConstraintLayout chain"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-13",
    "course": "android",
    "group": 2,
    "number": 13,
    "type": "choice",
    "prompt": "What does an ArrayAdapter do for a ListView?",
    "explanation": "ArrayAdapter 是数据与 ListView 之间的适配器，它把数组或列表数据转换为可显示的列表项；也可以使用指定的行布局。",
    "options": [
      "Scrolls the list",
      "Connects data to the list",
      "Handles click events",
      "Provides the row layout"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-14",
    "course": "android",
    "group": 2,
    "number": 14,
    "type": "choice",
    "prompt": "What is wrong with the image name \"My_Photo.PNG\"?",
    "explanation": "Android 的 drawable 等资源文件名要求使用小写字母、数字和下划线等合法字符。My_Photo.PNG 包含大写字母，应改为类似 my_photo.png。",
    "options": [
      "The extension is wrong",
      "It is in the wrong folder",
      "It has capital letters",
      "It has an underscore"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-15",
    "course": "android",
    "group": 2,
    "number": 15,
    "type": "choice",
    "prompt": "What is the difference between onPause() and onStop()?",
    "explanation": "onPause() 一般表示 Activity 正失去前台交互焦点；onStop() 表示 Activity 对用户已不可见。二者分别对应不同的生命周期状态。",
    "options": [
      "Pause = Back button; Stop = Home button",
      "Pause = save data; Stop = free memory",
      "Pause = lost focus; Stop = not visible",
      "Pause = destroyed; Stop = created"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-16",
    "course": "android",
    "group": 2,
    "number": 16,
    "type": "choice",
    "prompt": "How do you open a URL without knowing the browser app?",
    "explanation": "用隐式 Intent 设置 ACTION_VIEW，并通过 Uri.parse(url) 指定网址，Android 会寻找能够打开该网页的应用，不必写死浏览器组件名。",
    "options": [
      "Explicit Intent",
      "Explicit Intent with ACTION_MAIN",
      "Implicit Intent with ACTION_VIEW",
      "Implicit Intent with CATEGORY_HOME"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-17",
    "course": "android",
    "group": 2,
    "number": 17,
    "type": "choice",
    "prompt": "What is onRestart() called for?",
    "explanation": "当 Activity 已经过 onStop()，之后又要重新进入运行流程时，会调用 onRestart()，接着通常执行 onStart()。",
    "options": [
      "Releasing resources",
      "First creation",
      "Partial obscuring",
      "Starting again after being stopped"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-2-choice-18",
    "course": "android",
    "group": 2,
    "number": 18,
    "type": "choice",
    "prompt": "What is an Activity in Android?",
    "explanation": "Activity 是 Android 应用的主要界面组件之一，通常负责一个用户可交互的界面或一项屏幕级操作。",
    "options": [
      "A database table",
      "A background process",
      "A single screen with a UI",
      "A type of Intent"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-19",
    "course": "android",
    "group": 2,
    "number": 19,
    "type": "choice",
    "prompt": "Which is a common cause of an app crash?",
    "explanation": "若布局尚未通过 setContentView() 加载，findViewById() 可能找不到目标视图并返回 null；继续调用该视图的方法可能触发 NullPointerException 导致崩溃。",
    "options": [
      "Using findViewById() before setContentView()",
      "Declaring an Activity in the manifest",
      "Using wrap_content",
      "Using dp for margins"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-20",
    "course": "android",
    "group": 2,
    "number": 20,
    "type": "choice",
    "prompt": "Which panes show the method stack and variable values?",
    "explanation": "调试器的 Frames 面板展示当前调用栈及各层方法；Variables 面板展示选中栈帧中的局部变量、参数与对象值。",
    "options": [
      "Layout Inspector and CPU Profiler",
      "Frames and Variables",
      "Logcat and Profiler",
      "Threads and Watches"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-21",
    "course": "android",
    "group": 2,
    "number": 21,
    "type": "choice",
    "prompt": "When is onCreate() called in SQLiteOpenHelper?",
    "explanation": "SQLiteOpenHelper.onCreate() 在数据库文件首次创建时执行，通常用于建表和初始化；版本升级对应 onUpgrade()。如果数据库被删除后重新创建，也会再次触发 onCreate()。",
    "options": [
      "Only when the database is first created",
      "Every time the app opens the database",
      "When the database version is upgraded",
      "When the user deletes app data"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-22",
    "course": "android",
    "group": 2,
    "number": 22,
    "type": "choice",
    "prompt": "What does Intent.createChooser() do?",
    "explanation": "Intent.createChooser() 为已有 Intent 创建系统选择界面，让用户明确选择由哪个可用应用来处理该操作。",
    "options": [
      "Shows a system app chooser",
      "Creates a custom dialog",
      "Sends data directly",
      "Selects the default app"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-23",
    "course": "android",
    "group": 2,
    "number": 23,
    "type": "choice",
    "prompt": "What does android:authorities define for a Content Provider?",
    "explanation": "android:authorities 指定内容提供者的 authority，用于标识 content:// URI 中的提供者部分，通常需要在设备上保持唯一。",
    "options": [
      "The required permissions",
      "The unique URI identifier",
      "The Java class name",
      "The UI layout"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-24",
    "course": "android",
    "group": 2,
    "number": 24,
    "type": "choice",
    "prompt": "Which file defines the screen layout in Android?",
    "explanation": "传统 Android View 界面通常在 res/layout 下使用 XML 文件声明控件层级及其布局属性，Java/Kotlin 代码再加载和操作这些界面。",
    "options": [
      "Manifest file",
      "Java file",
      "XML file",
      "Gradle file"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-25",
    "course": "android",
    "group": 2,
    "number": 25,
    "type": "choice",
    "prompt": "Which object sends requests to a Content Provider?",
    "explanation": "ContentResolver 负责通过 Content URI 向 ContentProvider 发起读取或修改请求；Cursor 主要用于接收和遍历查询结果。",
    "options": [
      "ContentResolver",
      "Intent",
      "Cursor",
      "ArrayAdapter"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-26",
    "course": "android",
    "group": 2,
    "number": 26,
    "type": "choice",
    "prompt": "Which view is used to display text?",
    "explanation": "TextView 是 Android 中显示文字内容的基础控件；EditText 更侧重接收用户文本输入。",
    "options": [
      "Button",
      "ImageView",
      "TextView",
      "EditText"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-27",
    "course": "android",
    "group": 2,
    "number": 27,
    "type": "choice",
    "prompt": "Which view lets a user type text?",
    "explanation": "EditText 提供可编辑文本区域，用户点击后通常会弹出软键盘以输入或修改文字。",
    "options": [
      "ImageView",
      "TextView",
      "EditText",
      "Button"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-28",
    "course": "android",
    "group": 2,
    "number": 28,
    "type": "choice",
    "prompt": "Which view is a two-state ON/OFF switch?",
    "explanation": "ToggleButton 专门提供开/关两种切换状态，通常显示 ON/OFF；CheckBox 虽也有选中与未选中状态，但不是本题所指的切换按钮。",
    "options": [
      "Button",
      "ToggleButton",
      "TextView",
      "CheckBox"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-29",
    "course": "android",
    "group": 2,
    "number": 29,
    "type": "choice",
    "prompt": "Which control shows a drop-down list?",
    "explanation": "Spinner 允许用户点击后从下拉选项中选择一项；ListView 通常直接展示可滚动的列表。",
    "options": [
      "ListView",
      "Spinner",
      "ScrollView",
      "TextView"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-30",
    "course": "android",
    "group": 2,
    "number": 30,
    "type": "choice",
    "prompt": "Which layout arranges views vertically or horizontally?",
    "explanation": "LinearLayout 使用 orientation 属性控制子控件的排列方向，vertical 为纵向，horizontal 为横向。",
    "options": [
      "LinearLayout",
      "FrameLayout",
      "AbsoluteLayout",
      "TableLayout"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-31",
    "course": "android",
    "group": 2,
    "number": 31,
    "type": "choice",
    "prompt": "Which layout places views on top of each other?",
    "explanation": "FrameLayout 默认将子控件放在同一个容器区域中，因此多个子控件可以发生层叠覆盖；后添加的视图一般绘制在上层。",
    "options": [
      "LinearLayout",
      "TableLayout",
      "FrameLayout",
      "RelativeLayout"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-32",
    "course": "android",
    "group": 2,
    "number": 32,
    "type": "choice",
    "prompt": "Where should images be placed in an Android project?",
    "explanation": "通常用于界面显示的图片资源应放在 res/drawable（或对应的密度资源目录）下，并通过 R.drawable.资源名引用。",
    "options": [
      "res/values",
      "res/drawable",
      "res/layout",
      "res/raw"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-33",
    "course": "android",
    "group": 2,
    "number": 33,
    "type": "choice",
    "prompt": "Which Java method finds a view by its ID?",
    "explanation": "findViewById(R.id.xxx) 可按资源 ID 查找当前布局层级中的 View；找到后可进行赋值、事件绑定等操作。",
    "options": [
      "startActivity()",
      "findViewById()",
      "setContentView()",
      "setText()"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-34",
    "course": "android",
    "group": 2,
    "number": 34,
    "type": "choice",
    "prompt": "What is an Intent used for?",
    "explanation": "Intent 用于描述要执行的操作，可启动 Activity 实现界面跳转，也能启动服务或发送广播。就本题选项而言，C 最符合。",
    "options": [
      "Drawing graphics",
      "Storing data",
      "Navigating between screens",
      "Playing audio"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-35",
    "course": "android",
    "group": 2,
    "number": 35,
    "type": "choice",
    "prompt": "Which Intent type names the exact target component?",
    "explanation": "显式 Intent 直接指定目标组件的类名或 ComponentName，系统按指定目标启动组件。",
    "options": [
      "Sticky Intent",
      "Broadcast Intent",
      "Explicit Intent",
      "Implicit Intent"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-36",
    "course": "android",
    "group": 2,
    "number": 36,
    "type": "choice",
    "prompt": "Which Intent type specifies an action but not the exact component?",
    "explanation": "隐式 Intent 指定 ACTION_VIEW、ACTION_SEND 等动作及可选数据，由 Android 根据 Intent Filter 匹配能处理的应用组件。",
    "options": [
      "Implicit Intent",
      "Service Intent",
      "System Intent",
      "Explicit Intent"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-37",
    "course": "android",
    "group": 2,
    "number": 37,
    "type": "choice",
    "prompt": "Which method reads extra data in the second Activity?",
    "explanation": "目标 Activity 可以先调用 getIntent() 取得启动它的 Intent，再调用 getExtras() 获得 Bundle 并读取其中的附加参数；也可以使用 getStringExtra() 等方法。",
    "options": [
      "startActivity()",
      "getIntent().getExtras()",
      "putExtra()",
      "setContentView()"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-38",
    "course": "android",
    "group": 2,
    "number": 38,
    "type": "choice",
    "prompt": "What does ACTION_SEND do?",
    "explanation": "Intent.ACTION_SEND 常用于把文本或图片等内容交给其他应用进行分享，通常还要设置 MIME type 和 EXTRA_TEXT/EXTRA_STREAM。",
    "options": [
      "Edits data",
      "Views a web page",
      "Opens the dialer",
      "Shares data with another app"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-2-choice-39",
    "course": "android",
    "group": 2,
    "number": 39,
    "type": "choice",
    "prompt": "What does the Android Sharesheet do?",
    "explanation": "Android Sharesheet 呈现可用的分享目标，允许用户选择应用或分享对象来处理要发送的内容。",
    "options": [
      "Deletes files",
      "Saves data",
      "Lets the user pick an app to share content",
      "Opens the camera"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-40",
    "course": "android",
    "group": 2,
    "number": 40,
    "type": "choice",
    "prompt": "What is debugging?",
    "explanation": "调试是利用日志、断点、变量检查和单步执行等方式定位程序问题并验证修复效果的过程。",
    "options": [
      "Writing new code",
      "Designing UI",
      "Testing hardware",
      "Finding and fixing errors"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-2-choice-41",
    "course": "android",
    "group": 2,
    "number": 41,
    "type": "choice",
    "prompt": "Which tool shows app logs in real time?",
    "explanation": "Logcat 用于查看 Android 设备或模拟器输出的日志，可以按应用、日志级别或关键词过滤信息。",
    "options": [
      "Logcat",
      "Emulator",
      "AVD Manager",
      "Gradle"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-42",
    "course": "android",
    "group": 2,
    "number": 42,
    "type": "choice",
    "prompt": "What is a breakpoint used for?",
    "explanation": "断点让程序运行到指定代码位置时暂停，便于检查调用栈、变量值和程序执行路径。",
    "options": [
      "Adding images",
      "Deleting code",
      "Pausing code execution",
      "Starting the app"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-43",
    "course": "android",
    "group": 2,
    "number": 43,
    "type": "choice",
    "prompt": "What does the Android Profiler monitor?",
    "explanation": "Android Profiler 提供 CPU、内存和网络等性能分析信息，用于发现资源占用异常及性能瓶颈；具体工具界面随 Android Studio 版本而变化。",
    "options": [
      "CPU, memory, and network",
      "Only text logs",
      "Only the layout",
      "Only the manifest"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-44",
    "course": "android",
    "group": 2,
    "number": 44,
    "type": "choice",
    "prompt": "What does ADB stand for?",
    "explanation": "ADB 的全称是 Android Debug Bridge，是用于连接、调试和管理 Android 设备或模拟器的命令行工具。",
    "options": [
      "App Debug Board",
      "Android Device Builder",
      "Android Data Base",
      "Android Debug Bridge"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-2-choice-45",
    "course": "android",
    "group": 2,
    "number": 45,
    "type": "choice",
    "prompt": "What is SQLite?",
    "explanation": "SQLite 是轻量级嵌入式关系型数据库，适合在本地保存结构化数据，Android 平台提供相应的数据库访问 API。",
    "options": [
      "A web browser",
      "A layout file",
      "A lightweight database",
      "A debugging tool"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-46",
    "course": "android",
    "group": 2,
    "number": 46,
    "type": "choice",
    "prompt": "Which class helps create and manage an SQLite database?",
    "explanation": "SQLiteOpenHelper 通过 onCreate()、onUpgrade() 等回调帮助管理数据库创建、版本升级，并提供可读写数据库对象。",
    "options": [
      "ArrayAdapter",
      "ContentResolver",
      "Logcat",
      "SQLiteOpenHelper"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-2-choice-47",
    "course": "android",
    "group": 2,
    "number": 47,
    "type": "choice",
    "prompt": "Which method executes a SQL statement directly?",
    "explanation": "SQLiteDatabase.execSQL() 可执行不返回结果集的 SQL 语句（例如 CREATE TABLE）；查询结果集应使用 query() 或 rawQuery()。",
    "options": [
      "execSQL()",
      "insert()",
      "query()",
      "delete()"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-2-choice-48",
    "course": "android",
    "group": 2,
    "number": 48,
    "type": "choice",
    "prompt": "Which object holds column-value pairs for insert or update?",
    "explanation": "ContentValues 以键值对形式保存列名与对应的值，常作为 insert() 或 update() 的参数。",
    "options": [
      "Bundle",
      "ContentValues",
      "Intent",
      "Cursor"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-2-choice-49",
    "course": "android",
    "group": 2,
    "number": 49,
    "type": "choice",
    "prompt": "What is a Cursor used for?",
    "explanation": "Cursor 表示数据库查询结果的游标，可逐行移动并读取相应列的值；使用后应及时关闭，避免资源泄漏。",
    "options": [
      "Drawing images",
      "Starting Activities",
      "Reading query results",
      "Writing XML"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-2-choice-50",
    "course": "android",
    "group": 2,
    "number": 50,
    "type": "choice",
    "prompt": "What is a Content Provider used for?",
    "explanation": "ContentProvider 通过统一的 URI 和数据访问接口向其他组件或应用提供受控的数据共享能力，同时可结合权限机制限制访问。",
    "options": [
      "Handling clicks",
      "Sharing data between apps",
      "Playing music",
      "Drawing UI"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-1",
    "course": "android",
    "group": 3,
    "number": 1,
    "type": "choice",
    "prompt": "Why do apps store small pieces of data like high scores in files?\n中文题意：为什么应用会将最高分等少量数据存储在文件中？",
    "explanation": "文件可以将数据持久化保存。应用关闭后，保存在文件中的数据通常不会随进程结束而消失，因此下次打开应用时仍能读取，例如游戏最高分、用户设置等。",
    "options": [
      "To increase the app size",
      "So data remains even after the app is closed",
      "To make the app slower",
      "To prevent the app from running"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-2",
    "course": "android",
    "group": 3,
    "number": 2,
    "type": "choice",
    "prompt": "Which storage type is used for saving private app data?\n中文题意：哪种存储方式用于保存应用的私有数据？",
    "explanation": "Internal file storage（内部文件存储）属于应用私有存储区域，默认只有本应用可以访问，适合保存不希望其他应用直接读取的数据。",
    "options": [
      "Static files",
      "Cloud storage",
      "External storage",
      "Internal file storage"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-3",
    "course": "android",
    "group": 3,
    "number": 3,
    "type": "choice",
    "prompt": "What happens to internal storage files when the user uninstalls the app?\n中文题意：用户卸载应用时，内部存储中的文件会发生什么？",
    "explanation": "应用卸载时，系统会清理该应用专属的内部存储数据。因此，内部存储适合保存应用私有数据，但不适合保存需要在卸载后继续保留的用户文件。",
    "options": [
      "They are automatically deleted",
      "They remain forever",
      "They are moved to the SD card",
      "They are converted to static files"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-4",
    "course": "android",
    "group": 3,
    "number": 4,
    "type": "choice",
    "prompt": "Which method is used to save data to internal storage?\n中文题意：使用哪个方法将数据写入内部存储？",
    "explanation": "openFileOutput() 用于打开应用内部存储中的文件输出流，可以通过该流写入数据。openFileInput() 用于读取文件，getFilesDir() 用于获取应用内部文件目录。",
    "options": [
      "openRawResource()",
      "openFileInput()",
      "getFilesDir()",
      "openFileOutput()"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-5",
    "course": "android",
    "group": 3,
    "number": 5,
    "type": "choice",
    "prompt": "What does MODE_PRIVATE do when writing a file?\n中文题意：写入文件时，MODE_PRIVATE 有什么作用？",
    "explanation": "MODE_PRIVATE 表示文件仅供当前应用私有访问；如果文件不存在则创建，如果文件已存在则覆盖原有内容。它不是追加写入模式，追加应使用 MODE_APPEND。",
    "options": [
      "Appends data to the existing file",
      "Makes the file public",
      "Deletes the file after writing",
      "Creates a new file or overwrites an existing one"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-6",
    "course": "android",
    "group": 3,
    "number": 6,
    "type": "choice",
    "prompt": "Which mode adds new data to the end of a file without deleting old data?\n中文题意：哪种模式可以在不删除旧数据的情况下，将新数据追加到文件末尾？",
    "explanation": "MODE_APPEND 表示追加模式。打开文件后，新写入的数据会接在原有内容后面，而不是从头覆盖原文件。",
    "options": [
      "MODE_CREATE",
      "MODE_APPEND",
      "MODE_PRIVATE",
      "MODE_WORLD_READABLE"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-7",
    "course": "android",
    "group": 3,
    "number": 7,
    "type": "choice",
    "prompt": "In the file-writing code, why is fos.close() called?\n中文题意：在文件写入代码中，为什么要调用 fos.close()？",
    "explanation": "close() 用于关闭文件输出流，释放系统资源，并确保缓冲区中的数据得到正确处理。实际开发中也可以使用 try-with-resources 自动关闭流。",
    "options": [
      "To delete the file",
      "To always close the stream",
      "To rename the file",
      "To read the file"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-8",
    "course": "android",
    "group": 3,
    "number": 8,
    "type": "choice",
    "prompt": "Which class is used to read a file line-by-line?\n中文题意：哪个类用于逐行读取文件？",
    "explanation": "BufferedReader 提供 readLine() 方法，可以一次读取一行文本，直到文件末尾返回 null。FileOutputStream 是用于写入字节数据的输出流。",
    "options": [
      "Resources",
      "BufferedReader",
      "StringBuilder",
      "FileOutputStream"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-9",
    "course": "android",
    "group": 3,
    "number": 9,
    "type": "choice",
    "prompt": "Which method shows the folder path for your app's files?\n中文题意：哪个方法可以获取应用文件目录的路径？",
    "explanation": "getFilesDir() 返回应用内部文件目录对应的 File 对象，可通过它获取目录路径。它用于定位目录，不负责列出文件或读取文件内容。",
    "options": [
      "openFileInput()",
      "deleteFile()",
      "fileList()",
      "getFilesDir()"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-10",
    "course": "android",
    "group": 3,
    "number": 10,
    "type": "choice",
    "prompt": "Which method lists all files saved by your app?\n中文题意：哪个方法可以列出应用保存的所有文件？",
    "explanation": "fileList() 返回应用内部文件目录中的文件名数组。getFilesDir() 获取目录位置，deleteFile() 删除指定文件。",
    "options": [
      "openRawResource()",
      "deleteFile()",
      "getFilesDir()",
      "fileList()"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-11",
    "course": "android",
    "group": 3,
    "number": 11,
    "type": "choice",
    "prompt": "What is a key characteristic of static files in res/raw?\n中文题意：res/raw 中静态文件的一个关键特点是什么？",
    "explanation": "res/raw 中的资源属于应用打包时包含的只读资源，运行时可以读取，但不能像普通文件一样直接修改其资源内容。若需要运行时修改数据，应使用合适的文件存储方式。",
    "options": [
      "They can be edited at runtime",
      "They are automatically deleted on uninstall",
      "They are stored on the SD card",
      "They are read-only and cannot be changed after the app is built"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-12",
    "course": "android",
    "group": 3,
    "number": 12,
    "type": "choice",
    "prompt": "Which storage type is used for large files such as images, videos, and music?\n中文题意：哪种存储方式通常用于保存图片、视频和音乐等较大的文件？",
    "explanation": "外部存储通常用于保存图片、视频、音乐等较大的用户文件。SharedPreferences 更适合保存少量键值设置；内部存储则常用于应用私有数据。",
    "options": [
      "Shared preferences",
      "External storage",
      "Static files",
      "Internal storage"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-13",
    "course": "android",
    "group": 3,
    "number": 13,
    "type": "choice",
    "prompt": "What is a privacy characteristic of files on external storage?\n中文题意：外部存储中的文件在隐私方面有什么特点？",
    "explanation": "按本题采用的传统 Android 教学模型，外部存储中的公共文件可能被其他应用或用户访问，因此不应默认视为私有数据。注意：较新 Android 版本引入了分区存储（Scoped Storage）等机制，实际访问范围还取决于文件位置、系统版本和权限，并非所有外部存储文件都对所有应用开放。",
    "options": [
      "They are public and accessible by all apps and users",
      "They are encrypted by default",
      "Only the app can read them",
      "They are deleted on uninstall"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-14",
    "course": "android",
    "group": 3,
    "number": 14,
    "type": "choice",
    "prompt": "Which Environment constant indicates storage is ready for read/write?\n中文题意：哪个 Environment 常量表示存储设备已准备好进行读写？",
    "explanation": "Environment.MEDIA_MOUNTED 表示外部存储已挂载并可读写。MEDIA_MOUNTED_READ_ONLY 表示只能读取，不能写入。",
    "options": [
      "MEDIA_MOUNTED_READ_ONLY",
      "MEDIA_UNMOUNTED",
      "MEDIA_REMOVED",
      "MEDIA_MOUNTED"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-15",
    "course": "android",
    "group": 3,
    "number": 15,
    "type": "choice",
    "prompt": "Which Android component performs background tasks without a UI?\n中文题意：Android 中哪个组件可以在没有用户界面的情况下执行后台任务？",
    "explanation": "Service 是 Android 组件之一，可用于执行不直接提供界面的任务。它本身不负责显示 Activity 界面；具体后台执行方式还需要遵守 Android 对后台服务的限制。",
    "options": [
      "Broadcast Receiver",
      "Activity",
      "Service",
      "Content Provider"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-16",
    "course": "android",
    "group": 3,
    "number": 16,
    "type": "choice",
    "prompt": "Which Android component manages and shares data between apps?\n中文题意：Android 中哪个组件负责管理数据并在应用之间共享数据？",
    "explanation": "Content Provider 用于封装和管理结构化数据，并通过统一接口向其他应用提供受控的数据访问能力，常见操作包括查询、插入、更新和删除。",
    "options": [
      "Activity",
      "Service",
      "Broadcast Receiver",
      "Content Provider"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-17",
    "course": "android",
    "group": 3,
    "number": 17,
    "type": "choice",
    "prompt": "Which type of service shows a notification and makes the user aware it is running?\n中文题意：哪种 Service 会显示通知，让用户知道它正在运行？",
    "explanation": "Foreground Service（前台服务）用于用户可感知、需要持续运行的任务，通常必须显示状态栏通知，并遵循相应的启动和权限要求。",
    "options": [
      "Foreground Service",
      "Started Service",
      "Background Service",
      "Bound Service"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-18",
    "course": "android",
    "group": 3,
    "number": 18,
    "type": "choice",
    "prompt": "Which type of service runs only as long as a component is bound to it?\n中文题意：哪种 Service 通常只在有组件绑定它期间运行？",
    "explanation": "Bound Service 通过 bindService() 与 Activity 等组件建立绑定关系。当所有客户端都解除绑定，且服务没有以 started 状态继续运行时，系统可以销毁该服务。",
    "options": [
      "Bound Service",
      "Background Service",
      "Static Service",
      "Foreground Service"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-19",
    "course": "android",
    "group": 3,
    "number": 19,
    "type": "choice",
    "prompt": "Which method does an Activity call to start a Started Service?\n中文题意：Activity 使用哪个方法启动 Started Service？",
    "explanation": "startService() 是由组件调用的启动服务方法。服务启动后，系统会回调服务的 onStartCommand()。较新 Android 版本中，启动前台服务通常需要使用 startForegroundService()。",
    "options": [
      "bindService()",
      "startService()",
      "onStartCommand()",
      "stopSelf()"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-20",
    "course": "android",
    "group": 3,
    "number": 20,
    "type": "choice",
    "prompt": "Which lifecycle method of a Started Service runs only once when the service is created?\n中文题意：Started Service 创建时，哪个生命周期方法只会在服务创建时调用一次？",
    "explanation": "onCreate() 在 Service 实例首次创建时调用一次，适合进行初始化。之后每次通过 startService() 启动或再次启动服务时，通常会调用 onStartCommand()。",
    "options": [
      "onDestroy()",
      "onBind()",
      "onStartCommand()",
      "onCreate()"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-21",
    "course": "android",
    "group": 3,
    "number": 21,
    "type": "choice",
    "prompt": "Which method is called when the service begins its task in a Started Service?\n中文题意：在 Started Service 中，服务开始执行任务时会调用哪个方法？",
    "explanation": "onStartCommand() 在服务通过 startService() 启动时被调用，服务可以在该方法中处理启动 Intent 并开始相应任务。每次新的启动请求都可能再次触发该回调。",
    "options": [
      "onCreate()",
      "onBind()",
      "onStartCommand()",
      "onDestroy()"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-22",
    "course": "android",
    "group": 3,
    "number": 22,
    "type": "choice",
    "prompt": "Which method extracts the integer value from the Intent in the Broadcast Receiver?\n中文题意：在 Broadcast Receiver 中，使用哪个方法从 Intent 中提取整数值？",
    "explanation": "getIntExtra(key, defaultValue) 根据键读取 Intent 中的 int 类型数据。如果对应数据不存在，会返回指定的默认值。其他方法分别用于读取字符串、布尔值或 Parcelable 对象。",
    "options": [
      "getStringExtra()",
      "getIntExtra()",
      "getBooleanExtra()",
      "getParcelableExtra()"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-23",
    "course": "android",
    "group": 3,
    "number": 23,
    "type": "choice",
    "prompt": "Which class is used with LocalBroadcastManager to specify the action \"TIMER_UPDATE\"?\n中文题意：与 LocalBroadcastManager 配合使用、用于指定 “TIMER_UPDATE” 这个 action 的类是什么？",
    "explanation": "Intent 可以通过 setAction(\"TIMER_UPDATE\") 设置广播动作标识。接收端通常使用 IntentFilter 添加相同的 action，以便匹配并接收对应广播。",
    "options": [
      "Bundle",
      "PendingIntent",
      "Intent",
      "IntentFilter"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-24",
    "course": "android",
    "group": 3,
    "number": 24,
    "type": "choice",
    "prompt": "What does onStartCommand() return to tell Android to restart the service if it is killed due to low memory?\n中文题意：如果服务因内存不足被系统杀死，onStartCommand() 返回什么值可以告诉 Android 尝试重新创建服务？",
    "explanation": "START_STICKY 表示服务被系统因资源原因终止后，系统可以在条件允许时重新创建服务；重新创建时传入的 Intent 可能为 null。",
    "options": [
      "START_STICKY",
      "START_NOT_STICKY",
      "START_REDELIVER_INTENT",
      "START_NONE"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-25",
    "course": "android",
    "group": 3,
    "number": 25,
    "type": "choice",
    "prompt": "What is crucial to do in onDestroy() to prevent memory leaks in the TimerService?\n中文题意：为了防止 TimerService 出现内存泄漏，在 onDestroy() 中最关键的操作是什么？",
    "explanation": "销毁服务时应停止定时任务，并移除 Handler 中尚未执行的 Runnable 回调，避免任务继续持有 Service 或相关对象的引用，从而造成资源浪费或内存泄漏。",
    "options": [
      "Call startService() again",
      "Register a new BroadcastReceiver",
      "Return null",
      "Set running = false and call handler.removeCallbacks()"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-26",
    "course": "android",
    "group": 3,
    "number": 26,
    "type": "choice",
    "prompt": "Why does onBind() return null in a Started Service?\n中文题意：为什么题目中的 Started Service 会让 onBind() 返回 null？",
    "explanation": "本题所描述的服务采用 Started Service 模式，不向客户端提供绑定接口，因此 onBind() 返回 null。需要注意，Android Service 在设计上也可以同时具备 started 和 bound 两种使用方式。",
    "options": [
      "Because it is a Bound Service",
      "Because the timer is running",
      "Because it is a Started Service, not a Bound Service",
      "Because the service is destroyed"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-27",
    "course": "android",
    "group": 3,
    "number": 27,
    "type": "choice",
    "prompt": "Which method does the Activity call to stop the service when the user clicks \"Stop\"?\n中文题意：用户点击 “Stop” 时，Activity 调用哪个方法停止 Service？",
    "explanation": "Activity 等外部组件可以调用 stopService(intent) 请求停止一个 Started Service。onDestroy() 是服务销毁时的生命周期回调，不是由 Activity 直接调用的停止方法。",
    "options": [
      "stopSelf()",
      "unbindService()",
      "stopService()",
      "onDestroy()"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-28",
    "course": "android",
    "group": 3,
    "number": 28,
    "type": "choice",
    "prompt": "What is the difference between stopService() and stopSelf()?\n中文题意：stopService() 和 stopSelf() 有什么区别？",
    "explanation": "stopService() 通常由 Activity 等外部组件调用，用于请求停止服务；stopSelf() 由 Service 自身调用，用于让服务停止自己。",
    "options": [
      "stopService() is called from inside the Service; stopSelf() from the Activity",
      "stopService() is called from the Activity (outside); stopSelf() is called from the Service (inside)",
      "They are exactly the same",
      "stopSelf() only works for Bound Services"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-29",
    "course": "android",
    "group": 3,
    "number": 29,
    "type": "choice",
    "prompt": "Which menu appears when the user clicks the overflow icon (three dots) or presses the MENU button?\n中文题意：用户点击右上角溢出图标（三个点）或 MENU 按钮时，会出现哪种菜单？",
    "explanation": "Options Menu（选项菜单）用于展示 Activity 的主要操作选项。在较新的界面中，常通过工具栏右侧的三个点图标打开。",
    "options": [
      "Popup Menu",
      "Tab Menu",
      "Context Menu",
      "Options Menu"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-30",
    "course": "android",
    "group": 3,
    "number": 30,
    "type": "choice",
    "prompt": "Which gesture detection method is called for a very fast swipe?\n中文题意：检测到快速滑动（甩动）手势时，会调用哪个方法？",
    "explanation": "onFling() 用于处理快速滑动手势，通常会结合触摸起点、终点以及速度信息判断。长按对应 onLongPress()，双击对应 onDoubleTap()。",
    "options": [
      "onLongPress()",
      "onSingleTapUp()",
      "onFling()",
      "onDoubleTap()"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-31",
    "course": "android",
    "group": 3,
    "number": 31,
    "type": "choice",
    "prompt": "Which method is called once when the Options Menu is first opened?\n中文题意：Options Menu 第一次创建时会调用哪个方法？",
    "explanation": "onCreateOptionsMenu() 用于首次创建 Options Menu，并在其中通过 MenuInflater 加载菜单资源或添加菜单项。",
    "options": [
      "onOptionsItemSelected()",
      "onCreateOptionsMenu()",
      "onPrepareOptionsMenu()",
      "registerForContextMenu()"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-32",
    "course": "android",
    "group": 3,
    "number": 32,
    "type": "choice",
    "prompt": "Which method is called every time the Options Menu is opened and is used to dynamically update items?\n中文题意：每次打开 Options Menu 时，哪个方法会被调用并用于动态更新菜单项？",
    "explanation": "onPrepareOptionsMenu() 会在菜单显示前调用，适合根据当前状态动态修改菜单项的可见性、启用状态或标题。",
    "options": [
      "onPrepareOptionsMenu()",
      "onOptionsItemSelected()",
      "onCreateContextMenu()",
      "onCreateOptionsMenu()"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-33",
    "course": "android",
    "group": 3,
    "number": 33,
    "type": "choice",
    "prompt": "Which menu appears when the user long-presses a specific view, like a list item?\n中文题意：用户长按某个特定 View（例如列表项）时，会出现哪种菜单？",
    "explanation": "Context Menu（上下文菜单）针对某个具体 View 提供相关操作，常通过长按该 View 触发。",
    "options": [
      "Options Menu",
      "Context Menu",
      "Popup Menu",
      "Overflow Menu"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-34",
    "course": "android",
    "group": 3,
    "number": 34,
    "type": "choice",
    "prompt": "Which method must you call to register a view for a Context Menu?\n中文题意：要让一个 View 支持 Context Menu，必须调用哪个方法进行注册？",
    "explanation": "registerForContextMenu(view) 用于注册需要显示上下文菜单的 View。菜单内容通常在 onCreateContextMenu() 中创建，用户选择菜单项后由 onContextItemSelected() 处理。",
    "options": [
      "setContentView(view)",
      "onContextItemSelected()",
      "registerForContextMenu(view)",
      "onCreateContextMenu()"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-35",
    "course": "android",
    "group": 3,
    "number": 35,
    "type": "choice",
    "prompt": "Which menu is a small, floating vertical list anchored to a specific view?\n中文题意：哪种菜单是锚定在某个特定 View 附近的小型浮动纵向列表？",
    "explanation": "Popup Menu（弹出菜单）通常锚定在某个 View 上方或附近，以小型浮动列表形式显示相关操作。",
    "options": [
      "Context Menu",
      "Options Menu",
      "Popup Menu",
      "Tab Menu"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-36",
    "course": "android",
    "group": 3,
    "number": 36,
    "type": "choice",
    "prompt": "What are Tabs used for in an Activity?\n中文题意：Activity 中的 Tabs（选项卡）有什么用途？",
    "explanation": "Tabs 用于在同一个 Activity 中切换不同内容区域或页面，方便用户在相关功能模块之间导航。",
    "options": [
      "To switch between different sections or screens within a single Activity",
      "To create background services",
      "To send notifications",
      "To store private data"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-37",
    "course": "android",
    "group": 3,
    "number": 37,
    "type": "choice",
    "prompt": "What do Styles define in Android?\n中文题意：Android 中的 Style（样式）定义什么？",
    "explanation": "Style 用于定义单个或一组 View 的外观属性，例如文字大小、颜色、背景、间距等，可以应用于 Button、TextView 等 UI 控件。",
    "options": [
      "The app's permissions",
      "The appearance of individual UI elements like a Button or TextView",
      "The app's database schema",
      "The overall appearance of the entire app"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-38",
    "course": "android",
    "group": 3,
    "number": 38,
    "type": "choice",
    "prompt": "What do Themes define in Android?\n中文题意：Android 中的 Theme（主题）定义什么？",
    "explanation": "Theme 用于定义应用或 Activity 的整体视觉风格，可以影响窗口背景、状态栏以及控件默认样式等。Theme 的作用范围通常比单个控件的 Style 更广。",
    "options": [
      "The app's menu structure",
      "The app's file storage mode",
      "The appearance of individual UI elements only",
      "The overall appearance of the entire app or activity, including the status bar and window background"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-39",
    "course": "android",
    "group": 3,
    "number": 39,
    "type": "choice",
    "prompt": "Which approach involves taking an existing view like a Button and adding extra features to it?\n中文题意：哪种方式是基于已有 View（例如 Button）并为其增加额外功能？",
    "explanation": "Extended Views（扩展 View）是在已有控件的基础上进行扩展，通常通过继承现有控件类并增加属性或行为来实现，而不是完全从零创建。",
    "options": [
      "Bound Views",
      "Static Views",
      "Extended Views",
      "Custom Views"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-40",
    "course": "android",
    "group": 3,
    "number": 40,
    "type": "choice",
    "prompt": "Which approach involves creating a completely new UI element from scratch?\n中文题意：哪种方式是从零开始创建一个全新的 UI 元素？",
    "explanation": "Custom View（自定义 View）用于创建满足特定需求的新 UI 控件，开发者可以自行定义绘制逻辑、测量过程和交互行为。",
    "options": [
      "Options Menu",
      "Custom Views",
      "Popup Menu",
      "Extended Views"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-41",
    "course": "android",
    "group": 3,
    "number": 41,
    "type": "choice",
    "prompt": "Which method handles the click event on an Options Menu item?\n中文题意：Options Menu 菜单项被点击时，由哪个方法处理点击事件？",
    "explanation": "onOptionsItemSelected() 用于处理 Options Menu 菜单项的选择事件，通常根据 item.getItemId() 判断用户点击了哪一个菜单项。",
    "options": [
      "onPrepareOptionsMenu()",
      "onOptionsItemSelected()",
      "onContextItemSelected()",
      "onCreateOptionsMenu()"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-42",
    "course": "android",
    "group": 3,
    "number": 42,
    "type": "choice",
    "prompt": "Which notification shows a brief message and disappears automatically without requiring interaction?\n中文题意：哪种提示会短暂显示一条消息，并自动消失，不要求用户进行交互？",
    "explanation": "Toast 用于显示简短的提示信息，通常在一段时间后自动消失，不需要用户点击确认。它适合反馈轻量级操作结果。",
    "options": [
      "Dialog",
      "AlertDialog",
      "ProgressDialog",
      "Toast"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-43",
    "course": "android",
    "group": 3,
    "number": 43,
    "type": "choice",
    "prompt": "Which method is used to change the position of a Toast?\n中文题意：使用哪个方法改变 Toast 的显示位置？",
    "explanation": "setGravity() 用于设置 Toast 的对齐位置或显示重心，并可配合偏移量调整位置。setDuration() 设置显示时长，setText() 设置文本。",
    "options": [
      "setGravity()",
      "setDuration()",
      "setView()",
      "setText()"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "android-3-choice-44",
    "course": "android",
    "group": 3,
    "number": 44,
    "type": "choice",
    "prompt": "In setGravity(gravity, xOffset, yOffset), what does a negative yOffset do?\n中文题意：在 setGravity(gravity, xOffset, yOffset) 中，负数 yOffset 会产生什么效果？",
    "explanation": "yOffset 控制 Toast 在垂直方向上的偏移量。负值表示沿垂直坐标的反方向偏移，在本题所采用的坐标约定下即向上移动。",
    "options": [
      "Moves the toast left",
      "Moves the toast up",
      "Moves the toast right",
      "Moves the toast down"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-45",
    "course": "android",
    "group": 3,
    "number": 45,
    "type": "choice",
    "prompt": "Which class is used to load a custom XML layout into a View object for a Custom Toast?\n中文题意：在 Custom Toast 中，使用哪个类将自定义 XML 布局加载为 View 对象？",
    "explanation": "LayoutInflater 用于把 XML 布局文件实例化为 View 对象，例如通过 inflate() 加载自定义布局。这样可以将自定义界面用于相应的 UI 展示。",
    "options": [
      "AlarmManager",
      "BroadcastReceiver",
      "AlertDialog.Builder",
      "LayoutInflater"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-46",
    "course": "android",
    "group": 3,
    "number": 46,
    "type": "choice",
    "prompt": "Which type of Dialog locks the background Activity and requires user interaction?\n中文题意：哪种 Dialog 会阻止用户与背景 Activity 交互，并要求用户先处理对话框？",
    "explanation": "本题指模态 Dialog。它显示时会要求用户先处理对话框，通常不能同时操作其背后的 Activity 界面。Toast 和 Notification 不具有这种模态交互特征。",
    "options": [
      "Popup Menu",
      "Toast",
      "Notification",
      "Dialog"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-47",
    "course": "android",
    "group": 3,
    "number": 47,
    "type": "choice",
    "prompt": "Which Dialog is the most flexible and can show a title, message, and up to three buttons?\n中文题意：哪种 Dialog 最灵活，可以显示标题、消息以及最多三个按钮？",
    "explanation": "AlertDialog 可以组合标题、消息、列表或自定义内容，并支持 Positive、Negative、Neutral 三种按钮，是常见且灵活的对话框类型。",
    "options": [
      "TimePickerDialog",
      "DatePickerDialog",
      "AlertDialog",
      "ProgressDialog"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "android-3-choice-48",
    "course": "android",
    "group": 3,
    "number": 48,
    "type": "choice",
    "prompt": "Which class is used to create an Alert Dialog?\n中文题意：创建 Alert Dialog 时使用哪个类？",
    "explanation": "AlertDialog.Builder 使用建造者模式配置对话框的标题、消息、按钮和其他属性，最后通过 create() 或 show() 创建并显示对话框。",
    "options": [
      "ProgressDialog.Builder",
      "AlertDialog.Builder",
      "Toast.Builder",
      "Notification.Builder"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "android-3-choice-49",
    "course": "android",
    "group": 3,
    "number": 49,
    "type": "choice",
    "prompt": "Which class manages and schedules alarms in Android?\n中文题意：Android 中哪个类负责管理和安排定时任务（Alarm）？",
    "explanation": "AlarmManager 是 Android 提供的系统服务，用于安排在指定时间触发的操作。它负责管理闹钟任务，触发时通常通过 PendingIntent 通知系统执行相应操作。",
    "options": [
      "PendingIntent",
      "BroadcastReceiver",
      "Intent",
      "AlarmManager"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "android-3-choice-50",
    "course": "android",
    "group": 3,
    "number": 50,
    "type": "choice",
    "prompt": "What is a PendingIntent described as in the context of alarms?\n中文题意：在 Alarm 的语境中，PendingIntent 被比喻成什么？",
    "explanation": "PendingIntent 可以理解为交给系统的一份“封装好的信封”：其中包含待执行的 Intent 及相关信息，系统可以在指定时间或条件满足时代表应用执行该操作。AlarmManager 负责安排触发时间，PendingIntent 描述触发后要执行的动作。",
    "options": [
      "The \"Note\" that says what action to perform",
      "The \"Messenger\" class that wakes up when the alarm fires",
      "The \"Manager\" that schedules the alarm",
      "The \"Sealed Envelope\" given to the system that holds the Intent"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-1-choice-1",
    "course": "se",
    "group": 1,
    "number": 1,
    "type": "choice",
    "prompt": "关于“软件”的定义，下列说法正确的是？",
    "explanation": "软件不仅包括程序，也包括数据和相关文档。",
    "options": [
      "软件就是程序，即能够在计算机上运行的代码",
      "软件是程序、数据及相关文档的完整集合",
      "软件是程序及其运行环境（硬件、网络）的总和",
      "软件是指源代码以及编译后生成的目标文件"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-choice-2",
    "course": "se",
    "group": 1,
    "number": 2,
    "type": "choice",
    "prompt": "与其他物理产品相比，软件最突出的特点之一是？",
    "explanation": "软件不发生机械磨损，但不受控的修改可能导致结构退化和缺陷增加。",
    "options": [
      "软件存在机械磨损，使用年限越长故障率越高",
      "软件是逻辑产品而非物理产品，不存在物理磨损，但会因反复修改而“退化”",
      "软件一旦开发完成，就不需要再进行任何修改",
      "软件的生产已进入完全自动化的流水线阶段"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-choice-3",
    "course": "se",
    "group": 1,
    "number": 3,
    "type": "choice",
    "prompt": "“软件工程”这一术语诞生于哪次会议？",
    "explanation": "课程通常将 1968 年 NATO 软件工程会议视为软件工程学科的标志性起点。",
    "options": [
      "1968 年 NATO 在德国召开的学术会议，Fritz Bauer 给出最早定义",
      "1983 年 IEEE 软件工程标准会议，Barry Boehm 给出最早定义",
      "1970 年 Winston Royce 发表瀑布模型论文的会议上",
      "2001 年美国犹他州雪鸟会议发布《敏捷软件开发宣言》"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-1-choice-4",
    "course": "se",
    "group": 1,
    "number": 4,
    "type": "choice",
    "prompt": "下列不属于软件危机典型表现的是？",
    "explanation": "硬件性价比提升不是软件危机的表现；延期、超支、质量及维护困难才是。",
    "options": [
      "开发进度难以预测，拖延数月甚至数年并不罕见",
      "开发成本难以控制，实际成本常比预算高出一个数量级",
      "软件缺少适当的文档资料，给开发和维护带来严重困难",
      "计算机硬件价格持续下降、性能持续提升"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-1-choice-5",
    "course": "se",
    "group": 1,
    "number": 5,
    "type": "choice",
    "prompt": "软件工程奠基者之一 Barry Boehm 对软件工程贡献卓著。下列哪一项不属于他的贡献？",
    "explanation": "Boehm 的代表性贡献包括成本估算、风险驱动的螺旋模型及 Win-Win 方法。",
    "options": [
      "提出 COCOMO 模型",
      "提出软件过程中的螺旋模型",
      "提出适用软件管理和需求决断的 win-win 理论",
      "起草《敏捷软件开发宣言》"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-1-choice-6",
    "course": "se",
    "group": 1,
    "number": 6,
    "type": "choice",
    "prompt": "布鲁克斯 Brooks 撰写的经典书籍是？",
    "explanation": "预期选 A（软件工程管理经典）；但 D 也是 Brooks 的著作，单选题存在歧义。Pearson 的作者介绍确认两书均由他撰写。",
    "options": [
      "《人月神话》",
      "《软件工程经济学》",
      "《代码大全》",
      "《设计原本》"
    ],
    "answer": [
      "A",
      "D"
    ],
    "note": "原资料标记 A/D*，按参考答案复核"
  },
  {
    "id": "se-1-choice-7",
    "course": "se",
    "group": 1,
    "number": 7,
    "type": "choice",
    "prompt": "2026 年《财富》世界 500 强中，按营业收入排名第一的企业是？",
    "explanation": "2026 年榜单由亚马逊登顶；注意营业收入与净利润是不同指标。",
    "options": [
      "沃尔玛（WALMART），7132 亿美元",
      "亚马逊（AMAZON.COM），7170 亿美元",
      "国家电网有限公司（STATE GRID），5554 亿美元",
      "苹果公司（APPLE），4162 亿美元"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-choice-8",
    "course": "se",
    "group": 1,
    "number": 8,
    "type": "choice",
    "prompt": "2026 年《财富》世界 500 强中，按净利润（最赚钱）排名第一的企业是？",
    "explanation": "2026 年《财富》官方发布确认 Alphabet 净利润排名第一。",
    "options": [
      "苹果公司（APPLE），1120.10 亿美元",
      "英伟达公司（NVIDIA），1200.67 亿美元",
      "Alphabet 公司（ALPHABET），1321.70 亿美元",
      "微软（MICROSOFT），1018.32 亿美元"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-1-choice-9",
    "course": "se",
    "group": 1,
    "number": 9,
    "type": "choice",
    "prompt": "关于中国汽车企业上榜情况，下列说法正确的是：",
    "explanation": "按命题排除法可能预期 B，但“全球前五”的口径不清；若指单家车企营收排名，官方车辆与零部件榜不支持该表述。应向老师核实，勿当作确定事实。",
    "options": [
      "2001 年中国加入世界贸易组织时，已有 10 家中国汽车企业达到上榜标准",
      "2026 年《财富》世界 500 强排行榜上，中国汽车企业的营业额已经占据全球前五",
      "中国汽车企业直到 2026 年才第一次出现在世界 500 强榜单上",
      "汽车制造属于与 IT 完全无关的传统行业，不值得软件人关注"
    ],
    "answer": [
      "B"
    ],
    "note": "原资料标记 B?，按参考答案复核"
  },
  {
    "id": "se-1-choice-10",
    "course": "se",
    "group": 1,
    "number": 10,
    "type": "choice",
    "prompt": "为什么字节跳动不是《财富》世界 500 强？最主要的原因是：",
    "explanation": "按题意，关键是榜单所需财务信息的可核验性，而不是是否上市或是否属于互联网行业。",
    "options": [
      "字节跳动的营业收入规模太小",
      "《财富》世界 500 强只收录上市公司，字节跳动尚未上市",
      "《财富》要求可核验的全年合并审计营收数据，而字节跳动从未对外发布过完整的财报",
      "《财富》世界 500 强不收录互联网企业"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-1-choice-11",
    "course": "se",
    "group": 1,
    "number": 11,
    "type": "choice",
    "prompt": "关于“文档”在软件中的地位，下列说法正确的是：",
    "explanation": "文档贯穿生命周期，承担沟通、约束、验收、使用和维护等职责。",
    "options": [
      "文档是代码写完后补交的附属材料，可有可无",
      "文档是软件必不可少的重要组成部分：对开发组织与用户是“合同书”，对管理者与设计者是“任务书”，对维护人员是“技术指导手册”，对用户是“操作说明书”",
      "文档只对维护阶段有意义，开发阶段不需要",
      "有了源代码就不需要文档，代码本身就是文档"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-choice-12",
    "course": "se",
    "group": 1,
    "number": 12,
    "type": "choice",
    "prompt": "TIOBE 编程语言排行榜 2026 年 8 月的数据显示，排名第一的语言是：",
    "explanation": "2026 年 8 月榜单存档显示 Python 排名第一。榜单是特定时间和口径的数据。",
    "options": [
      "Python（大模型/AI 是时代热点）",
      "Java（跨平台开发是最大主题）",
      "C（基础的就是无敌的）",
      "Visual Basic（微软的独宠）"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-1-choice-13",
    "course": "se",
    "group": 1,
    "number": 13,
    "type": "choice",
    "prompt": "关于 TIOBE 榜单的局限性，下列说法正确的是：",
    "explanation": "TIOBE 衡量的是特定口径下的语言热度，不能等同于真实项目的采用率；不同榜单口径也不同。",
    "options": [
      "Visual Basic 排名靠前（2026 年 8 月第 7），说明大厂新项目正大量采用它",
      "TypeScript 排名很低（第 44），说明它在产业界几乎无人使用",
      "TypeScript 在 TIOBE 仅第 44（0.37%），却是大厂前端绝对的“常客”",
      "TIOBE 与 PYPL 两个榜单的排名结果完全一致"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-1-choice-14",
    "course": "se",
    "group": 1,
    "number": 14,
    "type": "choice",
    "prompt": "“Prompt”最接近下列哪一种含义？",
    "explanation": "Prompt 是提供给模型的指令、目标、上下文和约束，不是 Agent 本身。",
    "options": [
      "一种可以自主调用外部工具的智能体程序",
      "人向 AI 输入的指令与上下文，即“提示词”，用于把需求说清楚以约束模型输出",
      "AI 生成代码后自动运行的测试流水线",
      "一种把多个 Agent 串联起来的工程化平台"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-choice-15",
    "course": "se",
    "group": 1,
    "number": 15,
    "type": "choice",
    "prompt": "AI 编程工具按自主度递增分为四类，由低到高排序正确的是：",
    "explanation": "按课程分类，逐步从局部补全、交互修改，到自主执行任务和工程化协作。",
    "options": [
      "工程化平台，智能体，对话编辑式，补全式",
      "补全式，对话编辑式，智能体，工程化平台",
      "对话编辑式，补全式，工程化平台，智能体",
      "智能体，补全式，对话编辑式，工程化平台"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-judge-1",
    "course": "se",
    "group": 1,
    "number": 1,
    "type": "judge",
    "prompt": "（    ）软件危机是 20 世纪 60—70 年代的历史名词；今天硬件极其强大、开发工具高度智能（含 AI 编程工具），软件危机已不复存在。",
    "explanation": "复杂性、质量、需求变更和管理风险仍然存在。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-judge-2",
    "course": "se",
    "group": 1,
    "number": 2,
    "type": "judge",
    "prompt": "（    ）一个真实的短视频/电商 App 通常只用一种编程语言开发完成。",
    "explanation": "前端、后端、算法、数据和底层常采用不同技术。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-judge-3",
    "course": "se",
    "group": 1,
    "number": 3,
    "type": "judge",
    "prompt": "（    ）COBOL 已基本退出历史舞台，已有的业务系统仍需维护，仅在必要条件下才迁移到新的语言。",
    "explanation": "按试卷意图强调遗留系统维护与审慎迁移；“基本退出历史舞台”不严谨，COBOL 仍在金融等领域运行。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ],
    "note": "原资料标记 √*，按参考答案复核"
  },
  {
    "id": "se-1-judge-4",
    "course": "se",
    "group": 1,
    "number": 4,
    "type": "judge",
    "prompt": "（    ）AI 生成的代码无需评审与测试，若出现问题由 AI 承担责任。",
    "explanation": "开发团队必须验证生成代码并对质量、安全和交付负责。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-1-judge-5",
    "course": "se",
    "group": 1,
    "number": 5,
    "type": "judge",
    "prompt": "（    ）任何程序都可由顺序、选择、循环三种基本控制结构构造而成，这一观点由 E.W. Dijkstra 于 1965 年提出。",
    "explanation": "课程可能预期 √；三种基本结构的核心观点正确，但结构化程序定理通常归于 Böhm 与 Jacopini（1966），严格按整句判断存在史实问题。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ],
    "note": "原资料标记 √*，按参考答案复核"
  },
  {
    "id": "se-1-written-1",
    "course": "se",
    "group": 1,
    "number": 1,
    "type": "written",
    "prompt": "某团队要开发一个“校园短视频 + 电商”App，用户量预计百万级，涉及推荐算法、短视频流、下单支付与后台运营。\n（1）请按“前端、后端、算法、数据库、底层、配置与脚本”六个位置，分别给出你推荐的语言/技术，并说明依据。\n（2）除“场景匹配”外，项目团队做语言与技术栈决策还应考虑哪些维度？请至少列出 4 个并各用一句话说明。",
    "explanation": "（1）前端：TypeScript + Vue/React（交互与组件化）；移动端可采用 Kotlin/Swift 或跨端框架。后端：Java + Spring Boot（业务、事务和成熟生态）；算法：Python + PyTorch（推荐模型开发）；数据库：SQL + MySQL，配合 Redis 缓存（订单一致性与热点读取）；底层：C/C++（视频编解码等性能敏感模块）；配置与脚本：YAML、Shell/Python（部署和自动化）。\n（2）团队能力与学习成本；生态和长期维护；性能与扩展性；安全与合规；开发、部署和运维成本；与已有系统的兼容性。至少答四项，每项说明作用。"
  },
  {
    "id": "se-1-written-2",
    "course": "se",
    "group": 1,
    "number": 2,
    "type": "written",
    "prompt": "1968 年的前辈面对的是“写代码太慢、太贵、太不可靠”；2026 年的你们面对的是“AI 让写代码几乎免费”。那么软件危机结束了吗？",
    "explanation": "没有。AI 降低了编码成本，但软件的本质复杂性、需求不确定性、系统集成、质量与安全、演化维护仍然存在。生成代码可能引入错误、依赖风险和架构破坏，仍需需求分析、架构设计、评审、测试和持续维护。软件工程的重点从单纯编写代码进一步转向正确地定义、验证和治理系统。"
  },
  {
    "id": "se-2-choice-1",
    "course": "se",
    "group": 2,
    "number": 1,
    "type": "choice",
    "prompt": "软件危机产生的主要原因之一是（ ）",
    "explanation": "规模与复杂度增长使个人式开发难以保证成本、进度和质量。",
    "options": [
      "软件规模与复杂度增长、缺乏工程化方法",
      "计算机太便宜",
      "程序员太多",
      "网速太快"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-2",
    "course": "se",
    "group": 2,
    "number": 2,
    "type": "choice",
    "prompt": "软件工程的三要素是（ ）",
    "explanation": "过程组织活动，方法指导工作，工具提供自动化支持。",
    "options": [
      "方法、工具、过程",
      "需求、设计、编码",
      "算法、数据结构、程序",
      "开发、测试、维护"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-3",
    "course": "se",
    "group": 2,
    "number": 3,
    "type": "choice",
    "prompt": "瀑布模型最显著的缺点是（ ）",
    "explanation": "阶段顺序推进，后期变更往往产生大量返工。",
    "options": [
      "缺乏文档",
      "难以适应需求变化",
      "没有测试阶段",
      "成本太高"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-4",
    "course": "se",
    "group": 2,
    "number": 4,
    "type": "choice",
    "prompt": "下列属于敏捷开发方法的是（ ）",
    "explanation": "Scrum 与极限编程 XP 是典型敏捷方法。",
    "options": [
      "螺旋模型",
      "Scrum / XP",
      "瀑布模型",
      "V 模型"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-5",
    "course": "se",
    "group": 2,
    "number": 5,
    "type": "choice",
    "prompt": "软件生命周期中，需求分析阶段的主要产物是（ ）",
    "explanation": "SRS 记录系统应满足的功能和质量要求。",
    "options": [
      "源程序",
      "需求规格说明书",
      "测试用例",
      "用户手册最终版"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-6",
    "course": "se",
    "group": 2,
    "number": 6,
    "type": "choice",
    "prompt": "软件需求三个层次中，最高层次的是（ ）",
    "explanation": "业务需求解释为何建设系统，用户需求描述目标，功能需求描述系统行为。",
    "options": [
      "业务需求",
      "用户需求",
      "功能需求",
      "非功能性需求"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-7",
    "course": "se",
    "group": 2,
    "number": 7,
    "type": "choice",
    "prompt": "下列描述正确的是（ ）",
    "explanation": "SRS 是双方达成共识及验收的重要依据；需求可经变更流程调整。",
    "options": [
      "需求分析只关心功能，不关心性能",
      "需求规格说明书是开发方与用户之间的合同性文档",
      "需求一旦确定就不能更改",
      "需求分析主要由程序员完成"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-8",
    "course": "se",
    "group": 2,
    "number": 8,
    "type": "choice",
    "prompt": "需求获取中，快速原型方法的主要作用是（ ）",
    "explanation": "原型使抽象需求可见、可体验，帮助澄清和验证需求。",
    "options": [
      "降低开发成本",
      "帮助用户明确需求",
      "替代需求规格说明书",
      "直接生成最终代码"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-9",
    "course": "se",
    "group": 2,
    "number": 9,
    "type": "choice",
    "prompt": "用例（Use Case）的正确理解是（ ）",
    "explanation": "用例体现参与者通过系统实现的目标，而非单个操作细节。",
    "options": [
      "一个界面按钮",
      "一个完整的有业务价值的用户目标",
      "一条 SQL 语句",
      "一段函数代码"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-10",
    "course": "se",
    "group": 2,
    "number": 10,
    "type": "choice",
    "prompt": "用例图中的 extend 表示（ ）",
    "explanation": "extend 是条件性扩展，基用例可独立完成。",
    "options": [
      "在特定扩展点、满足条件时才插入的行为",
      "永远执行",
      "参与者继承",
      "类组合"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-11",
    "course": "se",
    "group": 2,
    "number": 11,
    "type": "choice",
    "prompt": "用例图中 <<extend>> 关系的箭头方向是（ ）",
    "explanation": "扩展用例以带箭头虚线指向被扩展的基用例。",
    "options": [
      "基用例 → 扩展用例",
      "扩展用例 → 基用例",
      "参与者 → 用例",
      "用例 → 参与者"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-12",
    "course": "se",
    "group": 2,
    "number": 12,
    "type": "choice",
    "prompt": "用例图中 <<include>> 关系的箭头方向是（ ）",
    "explanation": "基用例调用公共、必需的行为，箭头指向被包含用例。",
    "options": [
      "基用例 → 被包含用例",
      "双向",
      "被包含用例 → 基用例",
      "无箭头"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-13",
    "course": "se",
    "group": 2,
    "number": 13,
    "type": "choice",
    "prompt": "软件可行性研究一般不包括（ ）",
    "explanation": "可行性研究是决定是否值得做，而不是完成全部实现。",
    "options": [
      "技术可行性",
      "经济可行性",
      "社会/操作可行性",
      "编写全部源代码"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-2-choice-14",
    "course": "se",
    "group": 2,
    "number": 14,
    "type": "choice",
    "prompt": "螺旋模型强调的核心是（ ）",
    "explanation": "螺旋模型每轮以风险识别、分析和控制为核心。",
    "options": [
      "线性顺序",
      "风险分析",
      "完全无文档",
      "只做编码"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-choice-15",
    "course": "se",
    "group": 2,
    "number": 15,
    "type": "choice",
    "prompt": "面向对象分析中，“对象”最核心的特征是（ ）",
    "explanation": "对象具有身份、状态和行为。",
    "options": [
      "有唯一标识、状态、行为",
      "只是一段数据",
      "等同于函数",
      "等同于数据库表行"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-16",
    "course": "se",
    "group": 2,
    "number": 16,
    "type": "choice",
    "prompt": "“用户登录”更适合作为（ ）",
    "explanation": "登录是用户可理解的完整目标或系统服务，不只是按钮事件。",
    "options": [
      "一个用例",
      "一个按钮点击事件",
      "数据库字段",
      "类属性"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-17",
    "course": "se",
    "group": 2,
    "number": 17,
    "type": "choice",
    "prompt": "参与者之间的继承关系采用（ ）",
    "explanation": "泛化用实线空心三角箭头，指向一般参与者。",
    "options": [
      "空心三角箭头（泛化）",
      "include",
      "extend",
      "虚线"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-choice-18",
    "course": "se",
    "group": 2,
    "number": 18,
    "type": "choice",
    "prompt": "非功能性需求不包括（ ）",
    "explanation": "修改密码是系统提供的功能；其余属于性能、容量、安全/合规约束。",
    "options": [
      "系统响应时间小于 2 秒",
      "支持 1000 并发用户",
      "用户能够修改密码",
      "数据库需符合萨班斯法案安全性要求"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-2-choice-19",
    "course": "se",
    "group": 2,
    "number": 19,
    "type": "choice",
    "prompt": "参与者与用例之间的关系是（ ）",
    "explanation": "通常以实线关联表示参与者与系统用例之间的交互。",
    "options": [
      "包含关系",
      "关联关系",
      "泛化关系",
      "依赖关系"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-judge-1",
    "course": "se",
    "group": 2,
    "number": 1,
    "type": "judge",
    "prompt": "（    ）需求规格说明书应描述“系统做什么”，也可以规定具体的解决方案。",
    "explanation": "SRS 原则上描述需求而非任意实现方案；必要的设计约束可以记录，但不能混淆需求和设计。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-judge-2",
    "course": "se",
    "group": 2,
    "number": 2,
    "type": "judge",
    "prompt": "（    ）“输入用户名”“点击提交按钮”这类界面操作应直接作为独立用例。",
    "explanation": "它们通常是用例流程中的步骤，不是独立业务目标。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-judge-3",
    "course": "se",
    "group": 2,
    "number": 3,
    "type": "judge",
    "prompt": "（    ）用例图中的用例应该用椭圆表示，Actor 通常画在系统边界之外。",
    "explanation": "椭圆表示用例，外部参与者位于系统边界外。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-judge-4",
    "course": "se",
    "group": 2,
    "number": 4,
    "type": "judge",
    "prompt": "（    ）数据流图（DFD）可以描述数据在软件中流动和被处理的逻辑过程。",
    "explanation": "DFD 描述外部实体、数据流、加工及数据存储之间的关系。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-judge-5",
    "course": "se",
    "group": 2,
    "number": 5,
    "type": "judge",
    "prompt": "（    ）在用例图中，参与者只能是人，不能是外部系统。",
    "explanation": "外部设备或系统也可以是 Actor。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-judge-6",
    "course": "se",
    "group": 2,
    "number": 6,
    "type": "judge",
    "prompt": "（    ）用例图中的包含关系（<<include>>）表示基用例每次执行时可以有选择地调用被包含用例。",
    "explanation": "包含是必需的复用行为；可选扩展使用 extend。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-2-judge-7",
    "course": "se",
    "group": 2,
    "number": 7,
    "type": "judge",
    "prompt": "（    ）数据字典是对数据流图中的所有元素进行定义和说明的集合。",
    "explanation": "按本卷常见教学口径理解为 DFD 的补充说明；严格定义时有教材主要强调数据元素、数据流和数据存储，具体范围以教材为准。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ],
    "note": "原资料标记 √*，按参考答案复核"
  },
  {
    "id": "se-2-judge-8",
    "course": "se",
    "group": 2,
    "number": 8,
    "type": "judge",
    "prompt": "（    ）结构化分析方法中，E-R 图用于描述数据对象及其之间的关系。",
    "explanation": "实体-联系图用于概念数据建模。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-2-written-1",
    "course": "se",
    "group": 2,
    "number": 1,
    "type": "written",
    "prompt": "设计一个“在线图书销售系统”的用例图，要求包含以下元素：\n参与者：顾客、管理员、支付系统。\n用例：浏览图书、加入购物车、提交订单、支付订单、管理图书、评价图书。\n关系：提交订单包含验证登录；支付订单扩展使用优惠券；顾客泛化为会员顾客。",
    "explanation": "系统边界内放置六个给定用例，另补“验证登录”和“使用优惠券”。顾客关联浏览图书、加入购物车、提交订单、支付订单、评价图书；管理员关联管理图书；支付系统关联支付订单。提交订单 → 验证登录（<<include>>）；使用优惠券 → 支付订单（<<extend>>，满足优惠条件）；会员顾客 → 顾客（泛化，空心三角指向顾客）。会员顾客继承顾客的用例关联。见后附示意图。\n参考用例图（系统边界、参与者与三类关系）",
    "image": "assets/image1.png"
  },
  {
    "id": "se-2-written-2",
    "course": "se",
    "group": 2,
    "number": 2,
    "type": "written",
    "prompt": "指出以下几个用户故事违反了哪些 INVEST 原则，并尝试用三段式分别修改（作为 r，我想 g，以便 b）。\nA. 实现支付功能。\nB. 作为一个电商平台用户，我想要完成一次完整的购物流程，以便买到我需要的商品。\nC. 作为一个用户，我想要在登录页面看到一个蓝色的、圆角为 8px 的登录按钮，按钮文字为“立即登录”，字号 16px，颜色白色，以便于点击登录。\nD. 作为一个用户，我想要系统使用 Redis 缓存我的购物车数据，以便于提升读取速度。\nE. 作为一个开发工程师，我想要重构数据库表结构，以便于提升系统性能。",
    "explanation": "INVEST：Independent 独立、Negotiable 可协商、Valuable 有价值、Estimable 可估算、Small 足够小、Testable 可测试。\nA：V/T/E 不充分（角色、价值、验收范围不明确）。作为顾客，我想用已支持的支付方式支付待付款订单，以便完成购买。\nB：S/E（范围过大，不易估算）；拆成浏览、加购、下单、支付等独立故事。示例：作为顾客，我想把选中的商品加入购物车，以便稍后统一购买。\nC：N/V（锁死 UI 实现、过度强调外观）。作为用户，我想在登录页面清楚找到登录入口，以便快速提交登录信息。\nD：N（提前限定 Redis），T 不够明确。作为顾客，我想在正常网络下 1 秒内打开购物车，以便快速查看已选商品（阈值为示例，需与需求方确认）。\nE：V/T（技术任务缺少明确用户价值和可验证性能目标）。作为顾客，我想在高峰期仍能在 2 秒内查看订单，以便及时了解购买状态（阈值为示例）；数据库重构作为实现任务。"
  },
  {
    "id": "se-3-choice-1",
    "course": "se",
    "group": 3,
    "number": 1,
    "type": "choice",
    "prompt": "UML 的全称是",
    "explanation": "UML 即统一建模语言。",
    "options": [
      "Unified Modeling Language",
      "Universal Modeling Language",
      "Unified Module Language",
      "Universal Module Library"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-choice-2",
    "course": "se",
    "group": 3,
    "number": 2,
    "type": "choice",
    "prompt": "面向对象分析（OOA）的主要目标是",
    "explanation": "OOA 研究问题域中的对象、职责和关系，而非具体实现。",
    "options": [
      "实现代码框架",
      "建立问题域的精确模型（做什么）",
      "设计数据库表",
      "编写测试用例"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-3",
    "course": "se",
    "group": 3,
    "number": 3,
    "type": "choice",
    "prompt": "面向对象设计中“封装”主要指",
    "explanation": "封装把状态与操作封装在对象内，通过接口限制外部访问。",
    "options": [
      "把数据和操作数据的方法绑定，并隐藏内部细节",
      "多个类继承同一父类",
      "对象之间消息传递",
      "将系统拆分成多个进程"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-choice-4",
    "course": "se",
    "group": 3,
    "number": 4,
    "type": "choice",
    "prompt": "下列 UML 图中属于静态结构图的是",
    "explanation": "类图描述类、属性、操作及静态关系。",
    "options": [
      "时序图",
      "状态图",
      "类图",
      "活动图"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-3-choice-5",
    "course": "se",
    "group": 3,
    "number": 5,
    "type": "choice",
    "prompt": "用例（Use Case）主要描述的是",
    "explanation": "用例从外部参与者视角描述系统提供的功能目标。",
    "options": [
      "类的内部属性",
      "系统与外部参与者之间的交互及功能需求",
      "对象的状态迁移",
      "硬件节点部署"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-6",
    "course": "se",
    "group": 3,
    "number": 6,
    "type": "choice",
    "prompt": "用例图中的“参与者（Actor）”可以是",
    "explanation": "Actor 是与系统交互的外部角色。",
    "options": [
      "仅人",
      "人或其他外部系统/设备",
      "仅子系统",
      "类"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-7",
    "course": "se",
    "group": 3,
    "number": 7,
    "type": "choice",
    "prompt": "在用例关系中，<<include>> 表示",
    "explanation": "include 表示必需的公共行为复用。",
    "options": [
      "一个用例失败导致另一用例执行",
      "基用例在某些条件下可选地插入另一行为",
      "基用例必然使用另一用例的行为",
      "用例之间的继承"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-3-choice-8",
    "course": "se",
    "group": 3,
    "number": 8,
    "type": "choice",
    "prompt": "<<extend>> 与 <<include>> 的关键区别是",
    "explanation": "extend 条件性扩展；include 必需包含。",
    "options": [
      "extend 是强制包含，include 是可选",
      "extend 是在特定条件下对基用例的可选扩展，include 是强制调用",
      "两者完全相同",
      "extend 只能用于参与者"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-9",
    "course": "se",
    "group": 3,
    "number": 9,
    "type": "choice",
    "prompt": "类图中，类与类之间的“关联（Association）”通常表示",
    "explanation": "关联表示对象之间的结构关系；临时使用更接近依赖。",
    "options": [
      "整体与部分的强拥有关系",
      "对象之间的结构化、较持久的联系",
      "临时使用关系",
      "继承"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-10",
    "course": "se",
    "group": 3,
    "number": 10,
    "type": "choice",
    "prompt": "多重性“0..1”表示",
    "explanation": "0..1 即可选且最多一个。",
    "options": [
      "至少 1 个",
      "0 个或 1 个",
      "恰好 1 个",
      "多个"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-11",
    "course": "se",
    "group": 3,
    "number": 11,
    "type": "choice",
    "prompt": "在 UML 类图中，“+”、“-”、“#”分别表示",
    "explanation": "+ public，- private，# protected。",
    "options": [
      "公有、私有、保护",
      "私有、公有、保护",
      "保护、私有、公有",
      "静态、抽象、友元"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-choice-12",
    "course": "se",
    "group": 3,
    "number": 12,
    "type": "choice",
    "prompt": "组合（Composition）与聚合（Aggregation）相比",
    "explanation": "组合表示强整体-部分关系，通常部分依附于整体，不能同时归属多个组合整体。",
    "options": [
      "组合的生命周期更强绑定，部分不能脱离整体存在",
      "聚合更强",
      "二者等价",
      "组合允许共享部分对象"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-choice-13",
    "course": "se",
    "group": 3,
    "number": 13,
    "type": "choice",
    "prompt": "时序图（Sequence Diagram）主要强调",
    "explanation": "时序图沿时间轴描述消息交互顺序。",
    "options": [
      "控制流的活动节点与分支",
      "对象间消息的时间顺序",
      "类之间的继承关系",
      "系统物理部署"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-14",
    "course": "se",
    "group": 3,
    "number": 14,
    "type": "choice",
    "prompt": "时序图中表示“对象创建”和“对象销毁”常用",
    "explanation": "创建消息指向新生命线头部，销毁用 X；创建箭头常画虚线，具体符号以 UML 约定为准。",
    "options": [
      "虚线箭头与 X 标记",
      "实心圆与空心圆",
      "菱形",
      "泳道"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-choice-15",
    "course": "se",
    "group": 3,
    "number": 15,
    "type": "choice",
    "prompt": "活动图（Activity Diagram）最适合描述",
    "explanation": "活动图描述活动之间控制流/对象流和分支并行。",
    "options": [
      "单个对象的生命周期状态变化",
      "业务流程或工作流（含并行、分支、汇合）",
      "类之间的静态关系",
      "硬件拓扑"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-16",
    "course": "se",
    "group": 3,
    "number": 16,
    "type": "choice",
    "prompt": "部署图（Deployment Diagram）描述的是",
    "explanation": "部署图描述运行环境节点、通信及软件制品分布。",
    "options": [
      "类在运行时的内存布局",
      "软件构件在硬件节点上的分布",
      "对象交互顺序",
      "数据库表结构"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-choice-17",
    "course": "se",
    "group": 3,
    "number": 17,
    "type": "choice",
    "prompt": "构件图（Component Diagram）主要关注",
    "explanation": "构件图描述模块化构件及提供/需要的接口和依赖。",
    "options": [
      "可执行构件及其依赖、接口",
      "用例与参与者",
      "对象状态",
      "网络协议"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-choice-18",
    "course": "se",
    "group": 3,
    "number": 18,
    "type": "choice",
    "prompt": "状态图（State Machine Diagram）用于",
    "explanation": "状态机刻画对象随事件发生的状态变化。",
    "options": [
      "描述一个对象的状态及状态转移事件",
      "描述所有类的继承层次",
      "描述系统部署",
      "描述数据流"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-choice-19",
    "course": "se",
    "group": 3,
    "number": 19,
    "type": "choice",
    "prompt": "类图中多重性“1..*”表示",
    "explanation": "下限为 1，上限不限。",
    "options": [
      "恰好 1 个",
      "0 或 1 个",
      "至少 1 个、可多个",
      "任意数量（含 0）"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-3-choice-20",
    "course": "se",
    "group": 3,
    "number": 20,
    "type": "choice",
    "prompt": "下列属于 UML 交互图的是",
    "explanation": "时序图是交互图，关注对象间消息。",
    "options": [
      "状态图",
      "时序图",
      "部署图",
      "类图"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-judge-1",
    "course": "se",
    "group": 3,
    "number": 1,
    "type": "judge",
    "prompt": "（    ）UML 不仅是一种画图符号规范，本身还包含软件开发/编程语言。",
    "explanation": "UML 是建模语言，不是具体开发方法或编程语言。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-judge-2",
    "course": "se",
    "group": 3,
    "number": 2,
    "type": "judge",
    "prompt": "（    ）用例图可用于捕获系统的功能需求及外部参与者。",
    "explanation": "用例图用于系统功能和外部交互建模。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-judge-3",
    "course": "se",
    "group": 3,
    "number": 3,
    "type": "judge",
    "prompt": "（    ）组合（Composition）关系中，部分对象可以独立于整体存在。",
    "explanation": "组合强调强拥有和生命周期约束。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-judge-4",
    "course": "se",
    "group": 3,
    "number": 4,
    "type": "judge",
    "prompt": "（    ）部署图描述源代码文件的目录结构。",
    "explanation": "部署图描述软件在运行环境节点上的部署，而非源代码目录。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-judge-5",
    "course": "se",
    "group": 3,
    "number": 5,
    "type": "judge",
    "prompt": "（    ）面向对象分析常通过领域词汇、用例描述来识别候选类。",
    "explanation": "从问题域的名词、职责及行为识别候选类，再筛选。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-judge-6",
    "course": "se",
    "group": 3,
    "number": 6,
    "type": "judge",
    "prompt": "（    ）依赖（Dependency）比关联（Association）关系更持久、更强。",
    "explanation": "依赖通常表示临时使用或变化影响，关联更具结构性。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-3-judge-7",
    "course": "se",
    "group": 3,
    "number": 7,
    "type": "judge",
    "prompt": "（    ）用例的泛化表示多个用例共享公共行为并可被特化。",
    "explanation": "子用例继承一般用例的行为并可扩展或特化。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-judge-8",
    "course": "se",
    "group": 3,
    "number": 8,
    "type": "judge",
    "prompt": "（    ）状态图适合描述单个对象在其生命周期中的状态变化。",
    "explanation": "事件触发状态转换，刻画生命周期。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-3-written-1",
    "course": "se",
    "group": 3,
    "number": 1,
    "type": "written",
    "prompt": "大语言模型本质上是“下一个 token 预测器”。请结合这一本质，分析在绘制系统设计图时：\n1. 为什么让 LLM 直接生成一张 PNG 架构图比生成一个 Mermaid 图（代码）更容易出错、更不可控？",
    "explanation": "Mermaid 是结构化文本，符合语言模型生成 token 的方式，可检查节点、边、关系语法，并用确定性渲染器绘图；PNG 是像素图，不易对结构作语义校验、局部修改或版本对比。应先生成可审查的图代码，再渲染。"
  },
  {
    "id": "se-3-written-2",
    "course": "se",
    "group": 3,
    "number": 2,
    "type": "written",
    "prompt": "绘制系统设计图时，如何确保架构图始终与代码同步？",
    "explanation": "采用 diagrams-as-code，将 Mermaid/PlantUML 源文件与代码一同纳入 Git；在代码变更时同步更新图或从代码/依赖分析自动生成图；在 CI 中自动渲染并检查差异，PR 评审核对结构和实现。"
  },
  {
    "id": "se-3-written-3",
    "course": "se",
    "group": 3,
    "number": 3,
    "type": "written",
    "prompt": "绘制系统设计图时，如何确保每次代码提交后，能自动检测“代码改动是否破坏了既定架构约束”？",
    "explanation": "将架构约束变为可执行测试，例如禁止 Controller 直接访问 Repository、禁止循环依赖；使用 ArchUnit 或静态分析，在每次提交/PR 的 CI 流水线执行，违反规则则构建失败并阻止合并。"
  },
  {
    "id": "se-3-written-4",
    "course": "se",
    "group": 3,
    "number": 4,
    "type": "written",
    "prompt": "场景：某“在线外卖订餐平台”，业务如下：\n顾客可注册账号、维护多个收货地址，浏览餐厅及菜品，将菜品加入购物车后提交订单。一个订单只属于一家餐厅，包含若干订单项（记录菜品与数量），并有状态（待支付/已支付/已完成等）。支付支持支付宝、微信等方式。骑手可承接配送任务。顾客可对已完成订单评价。\n要求：1. 提取类：列出至少 5 个核心类（如顾客、餐厅、订单、菜品等）。2. 属性与方法：为每个类列出关键属性和方法。3. 绘制类图：用 UML 类图表示上述类，并必须正确标注：①类之间的关联及多重性（如 1、*、0..* 等）；②至少一处组合（Composition）或聚合（Aggregation）关系；③至少一处泛化（Generalization/继承）关系。4. 设计说明：简述“订单”与“订单项”为何适合用组合关系。",
    "explanation": "参考建模见后附类图。核心类可选顾客、收货地址、餐厅、菜品、购物车、购物车项、订单、订单项、支付方式、骑手、配送任务、评价。图中用 - 表示属性，+ 表示方法。订单与订单项为 1 对 1..* 组合（实心菱形在订单端），订单项记录数量和对应菜品，依附订单存在；删除订单时其订单项应一起处理。支付宝支付和微信支付继承抽象支付方式，空心三角指向支付方式。多重性为一种合理设计，允许其他符合场景的方案。\n参考类图（图中属性、方法及多重性为一种合理建模方案）",
    "image": "assets/image2.png"
  },
  {
    "id": "se-4-choice-1",
    "course": "se",
    "group": 4,
    "number": 1,
    "type": "choice",
    "prompt": "不是 C 语言提供的合法关键字是（ ）",
    "explanation": "C 区分大小写，关键字是 char 而不是 Char。",
    "options": [
      "switch",
      "Char",
      "case",
      "default"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-4-choice-2",
    "course": "se",
    "group": 4,
    "number": 2,
    "type": "choice",
    "prompt": "下列 C 语言用户标识符中合法的是（ ）",
    "explanation": "sum 合法，int 是关键字，* 和 % 不能作为标识符的组成字符。",
    "options": [
      "*y",
      "sum",
      "int",
      "%5f"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-4-choice-3",
    "course": "se",
    "group": 4,
    "number": 3,
    "type": "choice",
    "prompt": "设整型变量 a=2，则执行下列语句后，浮点型变量 b 的值不为 0.5 的是（ ）",
    "explanation": "1/a 先执行整数除法得到 0，再转换为浮点数；其他表达式先转为浮点运算。",
    "options": [
      "b=1.0/a",
      "b=(float)(1/a)",
      "b=1/(float)a",
      "b=1/(a*1.0)"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-4-choice-4",
    "course": "se",
    "group": 4,
    "number": 4,
    "type": "choice",
    "prompt": "语句 printf(\"%3.1f\",20.16); 的结果是（ ）",
    "explanation": "3 是最小字段宽度，.1 保留一位小数，四舍五入为 20.2，宽度不足自动扩展。",
    "options": [
      "20.160",
      "020.16",
      "20.16",
      "20.2"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-4-choice-5",
    "course": "se",
    "group": 4,
    "number": 5,
    "type": "choice",
    "prompt": "设 a、b 和 c 都是 int 型变量，且 a=3，b=4，c=5，则下面表达式中，值为 0 的表达式是（ ）",
    "explanation": "A 为真，B 为真，C 中 a 非零所以逻辑或为真；D 中内层与 1 作逻辑或必为真，取反得到 0。题中“逻辑或”为 C 运算符双竖线。",
    "options": [
      "'a'&&'b'",
      "a<=b",
      "a||b+c&&b-c",
      "!((a<b)&&!c||1)"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-4-choice-6",
    "course": "se",
    "group": 4,
    "number": 6,
    "type": "choice",
    "prompt": "已知 int x=5,y=5,z=5；执行语句 x%=y+z；后，x 的值是（ ）",
    "explanation": "x=5%(5+5)=5。",
    "options": [
      "0",
      "1",
      "5",
      "6"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-4-choice-7",
    "course": "se",
    "group": 4,
    "number": 7,
    "type": "choice",
    "prompt": "已知字母 A 的 ASCII 码为十进制数 65，且 c2 为字符型，则执行语句 c2='A'+'6'-'3'; 后，c2 中的值为（ ）",
    "explanation": "'6'-'3'=3，65+3=68（字符 D）。",
    "options": [
      "68",
      "'E'",
      "62",
      "'d'"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-4-choice-8",
    "course": "se",
    "group": 4,
    "number": 8,
    "type": "choice",
    "prompt": "break 语句不能单独出现在（ ）语句内",
    "explanation": "break 只能跳出最近的循环或 switch；return 本身不是允许 break 的语句结构。",
    "options": [
      "switch",
      "for",
      "while",
      "return"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-4-choice-9",
    "course": "se",
    "group": 4,
    "number": 9,
    "type": "choice",
    "prompt": "字符串“ABCD”占用的内存字节数是（ ）。",
    "explanation": "4 个可见字符加终止符 '\\0'，共 5 字节。",
    "options": [
      "4",
      "6",
      "3",
      "5"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-4-choice-10",
    "course": "se",
    "group": 4,
    "number": 10,
    "type": "choice",
    "prompt": "char s[20]=\"programming\"; char *ps=s; 则不能引用字符 o 的表达式是（ ）",
    "explanation": "ps+2 是指向 o 的地址，不是字符本身，其余均取下标 2 的字符。",
    "options": [
      "ps[2]",
      "s[2]",
      "ps+2",
      "*(ps+2)"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-4-choice-11",
    "course": "se",
    "group": 4,
    "number": 11,
    "type": "choice",
    "prompt": "设 x 和 y 均为 int 型变量，则执行以下循环后，y 的值为（ ）：\nfor(y=1,x=1;y<=50;y++) {\n    if(x>=0) break;\n    if(x%2==1) {x+=5;continue;}\n    x-=3;\n}",
    "explanation": "初始 x=1，第一次进入循环即满足 x>=0 并 break，y 仍为 1。",
    "options": [
      "2",
      "4",
      "6",
      "1"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-4-choice-12",
    "course": "se",
    "group": 4,
    "number": 12,
    "type": "choice",
    "prompt": "对一维数组 a 进行初始化的语句是（ ）",
    "explanation": "数组以方括号声明，以花括号初始化。C 正确；其余语法错误。",
    "options": [
      "int a[5]=(0,1,2,3,4)",
      "int a(5)={}",
      "int a[3]={0,1,2}",
      "int a{5}={10*1}"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-4-choice-13",
    "course": "se",
    "group": 4,
    "number": 13,
    "type": "choice",
    "prompt": "对二维数组的正确定义是（ ）",
    "explanation": "二维数组初始化时可省略第一维，但不能省略第二维。",
    "options": [
      "int a[][]={1,2,3,4,5,6};",
      "int a[2][]={1,2,3,4,5,6};",
      "int a[][3]={1,2,3,4,5,6};",
      "int a[2,3]={1,2,3,4,5,6};"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-4-choice-14",
    "course": "se",
    "group": 4,
    "number": 14,
    "type": "choice",
    "prompt": "sum 函数的定义如下，请问 sum(4,2) 返回的值是（ ）：\nint sum(int m,int n) {\n    if(n==m||n==0) return 1;\n    else return sum(m-1,n)+sum(m-1,n-1);\n}",
    "explanation": "递推对应组合数 C(m,n)，sum(4,2)=sum(3,2)+sum(3,1)=3+3=6。原式“或”为双竖线逻辑或。",
    "options": [
      "3",
      "6",
      "9",
      "12"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-4-choice-15",
    "course": "se",
    "group": 4,
    "number": 15,
    "type": "choice",
    "prompt": "下面程序的输出结果是（ ）：\nint a[]={1,2,3,4,5,6,7,8,9,0};\nint* p=a;\nprintf(\"%d\", *(p+5)-5);",
    "explanation": "*(p+5)=a[5]=6，6-5=1。",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-4-choice-16",
    "course": "se",
    "group": 4,
    "number": 16,
    "type": "choice",
    "prompt": "以下程序段（ ）：\nint x=-1;\ndo { x=x*x; }\nwhile (x>0);",
    "explanation": "第一次平方得到 1，之后永远为 1，循环条件一直成立。",
    "options": [
      "是死循环",
      "循环执行 1 次",
      "循环执行 2 次",
      "有语法错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-4-written-1",
    "course": "se",
    "group": 4,
    "number": 1,
    "type": "written",
    "prompt": "找错题\n计算并输出 321-123 的结果。\nint a,b,c;\na=321\nb=123\nc=b-a\nprint(\"%d\", c)",
    "explanation": "各赋值语句和输出语句末尾缺少分号；减法顺序错误；C 标准输出函数为 printf。修正：\nint a,b,c;\na=321;\nb=123;\nc=a-b;\nprintf(\"%d\", c);\n输出 198。完整程序需包含 #include <stdio.h> 和 main 函数。"
  },
  {
    "id": "se-4-written-2",
    "course": "se",
    "group": 4,
    "number": 2,
    "type": "written",
    "prompt": "找错题\n打印一个 3×4 的二维数组，希望获得三行四列的效果。\nint n[][] = {1,2,3,4,5,6,7,8,9,10,11,12};\nfor (int i=0; i<=3; i++)\n    for (int j=0; j<=4; j++)\n        printf(\"%d \", n[i][j]);\nprintf(\"\\n\");",
    "explanation": "第二维必须指定；下标范围为 i=0..2、j=0..3；换行必须在外层循环内、内层循环后。修正：\nint n[3][4] = {{1,2,3,4},{5,6,7,8},{9,10,11,12}};\nfor (int i=0; i<3; i++) {\n    for (int j=0; j<4; j++)\n        printf(\"%d \", n[i][j]);\n    printf(\"\\n\");\n}"
  },
  {
    "id": "se-4-written-3",
    "course": "se",
    "group": 4,
    "number": 3,
    "type": "written",
    "prompt": "找错题\n求 n!\nint mi(int n) {\n    if(n>=1)\n        return 1;\n    else\n        return (n-1)*mi(n);\n}",
    "explanation": "递归终止条件反了，且递归实参没有减少、乘数也不正确。对非负整数：\nint mi(int n) {\n    if (n<=1) return 1;\n    return n*mi(n-1);\n}\n0!=1；实际使用应检查负数及整数溢出。"
  },
  {
    "id": "se-4-written-4",
    "course": "se",
    "group": 4,
    "number": 4,
    "type": "written",
    "prompt": "找错题\n判断一个数是否 7 的倍数。\nint a;\nscanf(\"%d\", a);\nif (a%7=0)\n    printf(yes);",
    "explanation": "scanf 需传入变量地址 &a；比较使用 ==；yes 必须是字符串字面量。\nint a;\nscanf(\"%d\", &a);\nif (a%7==0)\n    printf(\"yes\");\n可选补充 else printf(\"no\");。"
  },
  {
    "id": "se-4-written-5",
    "course": "se",
    "group": 4,
    "number": 5,
    "type": "written",
    "prompt": "分析题 / 编程题\n以下程序输出的是？\n#include <stdio.h>\n#include <string.h>\nint main() {\n    char s[] = \"12345\";\n    char *p;\n    for (p=s; p<s+strlen(s); p++)\n        printf(\"%s\\n\", p);\n    return 0;\n}",
    "explanation": "每次 p 指向下一个字符，%s 从当前地址输出到字符串结束符，输出：\n12345\n2345\n345\n45\n5"
  },
  {
    "id": "se-4-written-6",
    "course": "se",
    "group": 4,
    "number": 6,
    "type": "written",
    "prompt": "分析题 / 编程题\n请编写完整的程序，从小到大输出 1000 到 9999 之间的所有回文数字。\n注：一个数如果从左往右读和从右往左读数字是相同的，则称这个数为回文数，例如 11、898、1221 都是回文数。",
    "explanation": "四位回文数必须满足千位=个位、百位=十位。\n#include <stdio.h>\nint main(void) {\n    for (int n=1000; n<=9999; n++) {\n        int a=n/1000, b=n/100%10;\n        int c=n/10%10, d=n%10;\n        if (a==d && b==c) printf(\"%d\\n\", n);\n    }\n    return 0;\n}\n结果从 1001 到 9999，共 9×10=90 个。"
  },
  {
    "id": "se-4-written-7",
    "course": "se",
    "group": 4,
    "number": 7,
    "type": "written",
    "prompt": "思考题\n重构。重构是不改变代码外在行为的前提下，通过微小步骤改善内部结构的过程。\n某 Agent 对 2000 行遗留代码“重构”时，一次性重写 8 个文件，并顺手“修正”了几个像 bug 的地方。\n• 指出它违反了定义中哪 2 个约束。\n• 为保证“外在行为不变”，写出你会要求 Agent 遵守的 3 条工程约束。\n• 为什么“微小步骤”在 AI 自主执行的场景下尤其重要？",
    "explanation": "违反：外在行为不变（未经确认修改潜在 Bug）；微小步骤（一次重写 8 个文件）。\n三条约束示例：①重构前建立行为基线和回归测试，保持公开 API、输入输出与副作用不变；②每次只做一个小而明确的结构性修改，提交小 diff，禁止夹带功能变更；③每一步运行回归测试并进行人工审查，失败立即回滚，疑似 Bug 单独报告。\n小步便于定位回归原因、审查和撤销修改，降低模型错误累积和跨文件连锁影响。"
  },
  {
    "id": "se-5-choice-1",
    "course": "se",
    "group": 5,
    "number": 1,
    "type": "choice",
    "prompt": "对测试目的的表述，下列项最符合？",
    "explanation": "测试为质量与需求符合性提供证据，发现缺陷是重要成果；不能仅以 Bug 数量或机时衡量，也不能证明完全无错。",
    "options": [
      "测试的成败取决于提交的 Bug 数量，越多说明测试越充分",
      "测试的目的是验证需求，Bug 是这一过程中的产物而非目标",
      "测试的目标是证明程序中不存在错误",
      "测试工作量应以执行用例所消耗的运行机时衡量"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-5-choice-2",
    "course": "se",
    "group": 5,
    "number": 2,
    "type": "choice",
    "prompt": "某测试任务书要求“验证本次代码变更是正确的”。测试人员最应采取的态度是？",
    "explanation": "测试应主动寻找可能的缺陷，而不只是确认预期成功路径。",
    "options": [
      "假定变更已引入未知错误，主动设计攻击性用例去挑战软件",
      "按用例逐条确认功能正常，并给出“通过”结论",
      "直接阅读代码，确认改动符合编码规范",
      "把结论交给开发人员自行判断"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-choice-3",
    "course": "se",
    "group": 5,
    "number": 3,
    "type": "choice",
    "prompt": "一个长期存在的误区“程序开发完成后才开始测试”。下列哪一项最能说明这个误区为什么有害？",
    "explanation": "测试可以从需求和设计阶段开始，静态评审能尽早发现问题。",
    "options": [
      "测试人员早期介入会挤占开发时间",
      "早期没有可运行的程序，任何测试都无法开展",
      "单元测试必须在系统测试之后进行",
      "需求缺陷、设计缺陷同样是缺陷，且发现越晚修复成本越高"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-5-choice-4",
    "course": "se",
    "group": 5,
    "number": 4,
    "type": "choice",
    "prompt": "用两个维度把测试简化为四类，这两个维度分别是？",
    "explanation": "黑盒/白盒按是否关注内部结构划分；静态/动态按是否运行程序划分。",
    "options": [
      "是否了解内部设计与实现 × 是否需要运行程序",
      "是否自动化 × 是否由测试工程师执行",
      "功能测试 × 非功能测试",
      "单元/集成/系统/验收 × 手工/自动化"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-choice-5",
    "course": "se",
    "group": 5,
    "number": 5,
    "type": "choice",
    "prompt": "关于动态白盒测试与调试，下列说法正确的是？",
    "explanation": "测试发现、验证和报告缺陷；调试定位根因并修复。两者相关但不同。",
    "options": [
      "两者都要运行程序，因此属于同一活动",
      "调试由测试工程师负责，测试由开发工程师负责",
      "测试是为了发现并报告 Bug；调试需要修改代码以解决 Bug",
      "动态白盒测试的主要产出是修复后的代码"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-5-choice-6",
    "course": "se",
    "group": 5,
    "number": 6,
    "type": "choice",
    "prompt": "以下选项中，最贴近 Bug 定义的是？",
    "explanation": "缺陷可表现为实际行为偏离需求或合理预期，语法错误只是其中一类。",
    "options": [
      "代码中导致程序崩溃的语法错误",
      "用户提出的所有新需求",
      "与需求规格说明书不一致的设计文档",
      "预期结果与实际结果之间的差别"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-5-choice-7",
    "course": "se",
    "group": 5,
    "number": 7,
    "type": "choice",
    "prompt": "关于软件需求规格说明书 SRS，下列说法错误的是？",
    "explanation": "SRS 的重点是清晰表达、验证和管理需求，而非限定为 Word 格式。",
    "options": [
      "只能以正式 Word 文档形式存在",
      "它是用户与开发者对软件初始规定达成共同理解的基础",
      "可作为确认测试与验收的依据",
      "可包括手绘稿、文档、交互设计稿、原型系统等"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-choice-8",
    "course": "se",
    "group": 5,
    "number": 8,
    "type": "choice",
    "prompt": "Bug 状态变迁中，“一个已修复并关闭的 Bug 在新版本中又出现”对应哪个状态？",
    "explanation": "已关闭缺陷再次出现需重新打开（Re-Open）。",
    "options": [
      "Duplicated",
      "Re-Open",
      "Assigned",
      "Fixed"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-5-choice-9",
    "course": "se",
    "group": 5,
    "number": 9,
    "type": "choice",
    "prompt": "静态黑盒测试的主要工作是？",
    "explanation": "不运行程序，也不关注内部代码，主要评审外部需求和设计材料。",
    "options": [
      "评审需求规格说明书、交互设计稿、视觉设计稿等文档",
      "运行程序并检查界面输出",
      "阅读源代码并逐行检查逻辑",
      "用工具统计代码覆盖率"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-choice-10",
    "course": "se",
    "group": 5,
    "number": 10,
    "type": "choice",
    "prompt": "关于动态黑盒测试，正确的是？",
    "explanation": "动态黑盒通过运行程序并依据外部规格验证行为。",
    "options": [
      "动态=持续集成；黑盒=看不到测试报告",
      "它只依据程序内部结构设计用例",
      "它必须覆盖全部输入组合才能得出结论",
      "动态=运行被测程序；黑盒=不了解程序的设计与实现"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-5-choice-11",
    "course": "se",
    "group": 5,
    "number": 11,
    "type": "choice",
    "prompt": "关于有效等价类与无效等价类，正确的是？",
    "explanation": "有效类覆盖合法输入，无效类覆盖非法输入，两类都要测试。",
    "options": [
      "有效等价类用于检验程序对无效数据的处理能力",
      "无效等价类由对需求说明而言合理、有意义的输入构成",
      "设计测试用例时，既应包含合理输入条件，也应包含不合理输入条件",
      "每个输入条件只能划分出一个等价类"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-5-choice-12",
    "course": "se",
    "group": 5,
    "number": 12,
    "type": "choice",
    "prompt": "某输入项允许 1–100 之间的整数。按“场景：边界内外”的取值思路，下列哪组最贴近应优先选取的测试数据？",
    "explanation": "0 和 101 是紧邻边界外的值，1 和 100 为边界合法值；完整的边界分析还可测试 2、99 等。",
    "options": [
      "1, 50, 100",
      "25, 50, 75",
      "-1, 0, 200",
      "0, 1, 100, 101"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-5-choice-13",
    "course": "se",
    "group": 5,
    "number": 13,
    "type": "choice",
    "prompt": "动态白盒测试的界定是？",
    "explanation": "A 同时满足“运行程序”和“了解内部结构”；白盒测试也直接验证内部逻辑，目的不只限于验证需求。",
    "options": [
      "需要执行程序，了解设计与代码，目的是验证需求",
      "不执行程序，只阅读代码",
      "执行程序但不了解内部实现",
      "就是调试，目的是修改代码"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-choice-14",
    "course": "se",
    "group": 5,
    "number": 14,
    "type": "choice",
    "prompt": "某组用例让 if 判定的 TRUE 分支执行、达到 100% 语句覆盖，但其 FALSE 分支一次也没走到。下列判断最准确的是？",
    "explanation": "语句覆盖不保证所有判定真假结果均被执行；无 else 的 if 是典型例子。",
    "options": [
      "既然语句覆盖率 100%，测试已经充分",
      "语句覆盖率一定等于分支覆盖率",
      "此时条件覆盖率必然也是 100%",
      "100% 语句覆盖只说明每行代码跑过，不能说明判定结果都被验证，仍可能漏掉缺陷"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-5-choice-15",
    "course": "se",
    "group": 5,
    "number": 15,
    "type": "choice",
    "prompt": "条件覆盖要求？",
    "explanation": "原子条件分别取真、假；A 为判定覆盖，B 为语句覆盖，D 为路径覆盖。",
    "options": [
      "每个判定的整体结果取 TRUE 和 FALSE 各一次",
      "每条可执行语句至少执行一次",
      "每个原子条件取 TRUE 和 FALSE 至少一次",
      "覆盖程序中所有可能路径"
    ],
    "answer": [
      "C"
    ]
  },
  {
    "id": "se-5-choice-16",
    "course": "se",
    "group": 5,
    "number": 16,
    "type": "choice",
    "prompt": "关于几种覆盖准则的强弱关系，下列说法正确的是？",
    "explanation": "以 A&&B 为例，(真,假)、(假,真) 可满足逻辑条件取值却只得到假（需考虑短路实际求值）；判定真假也不保证每个原子条件真假均被求值。二者不是简单线性关系。",
    "options": [
      "语句覆盖 < 条件覆盖 < 分支覆盖，构成一条严格递增链",
      "条件覆盖与判定/分支覆盖互不蕴含：条件覆盖不保证分支覆盖，分支覆盖也不保证条件覆盖",
      "分支覆盖一定包含条件覆盖",
      "覆盖率越高，覆盖的路径一定越多"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-5-choice-17",
    "course": "se",
    "group": 5,
    "number": 17,
    "type": "choice",
    "prompt": "关于静态白盒测试（代码评审），正确的是？",
    "explanation": "静态白盒检查源代码、设计和内部结构，不要求执行程序。",
    "options": [
      "需要运行被测程序并观察输出",
      "只检查需求文档，不看代码",
      "由最终用户执行",
      "不运行被测程序、但需了解设计与代码，通常要求评审者具备编程经验"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-5-choice-18",
    "course": "se",
    "group": 5,
    "number": 18,
    "type": "choice",
    "prompt": "测试输出不确定的 LLM 应用时，哪个方式合适？",
    "explanation": "对开放式输出应按语义、事实、任务完成度、约束满足情况和后端状态评价，并以多次采样和质量阈值控制风险；具体 CI 门禁最终仍可转成通过/失败。",
    "options": [
      "仍可用“预期结果与实际结果之差”直接判定每个输出是否为 Bug",
      "只要跑通一次正确输出，即可判定系统合格",
      "覆盖率指标足以衡量 LLM 应用质量",
      "断言从“比较预期值”变为“查后端状态 + 打分”，CI 门禁是阈值而非布尔通过/失败"
    ],
    "answer": [
      "D"
    ]
  },
  {
    "id": "se-5-judge-1",
    "course": "se",
    "group": 5,
    "number": 1,
    "type": "judge",
    "prompt": "（    ）测试的目的是证明程序中不存在错误；只要设计的测试用例全部通过，就可以断言软件没有缺陷。",
    "explanation": "测试只能提供有限证据，不能证明不存在尚未发现的缺陷。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-5-judge-2",
    "course": "se",
    "group": 5,
    "number": 2,
    "type": "judge",
    "prompt": "（    ）缺陷发现得越晚修复成本越高，因此测试活动不应等到编码完成后才开始，而应覆盖需求、设计等早期阶段。",
    "explanation": "越早发现问题，通常越能减少返工和传播成本。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-judge-3",
    "course": "se",
    "group": 5,
    "number": 3,
    "type": "judge",
    "prompt": "（    ）等价类划分的基本假设是：若划分合理，同一等价类中的输入会被程序以相同方式处理，因此从每一类中取一个代表值即可。",
    "explanation": "这是等价类划分的基本假设，实际仍可结合边界值等方法加强覆盖。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-judge-4",
    "course": "se",
    "group": 5,
    "number": 4,
    "type": "judge",
    "prompt": "（    ）覆盖率越高，测试发现缺陷的能力一定越强；因此把覆盖率作为测试的最终目标是合理的。",
    "explanation": "覆盖率只是测试充分性的一个代理指标，不保证断言质量和缺陷检出能力。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-5-judge-5",
    "course": "se",
    "group": 5,
    "number": 5,
    "type": "judge",
    "prompt": "（    ）测试人员必须在所有已发现的缺陷都修复完后，才允许软件验收通过。",
    "explanation": "验收以预设退出准则、风险等级、剩余缺陷影响和相关方批准为依据，并非所有缺陷都必须清零。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "B"
    ]
  },
  {
    "id": "se-5-judge-6",
    "course": "se",
    "group": 5,
    "number": 6,
    "type": "judge",
    "prompt": "（    ）ISTQB 的两条认证线中，CT-AI 针对测试 AI 系统，CT-GenAI 针对用生成式 AI 做测试，两者不是同一件事。",
    "explanation": "CT-AI 涉及 AI 系统测试等内容；CT-GenAI 侧重生成式 AI 在软件测试中的应用。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": [
      "A"
    ]
  },
  {
    "id": "se-5-written-1",
    "course": "se",
    "group": 5,
    "number": 1,
    "type": "written",
    "prompt": "某城市电话号码由三部分组成：（地区码）前缀-后缀。地区码为空白或三位数字；前缀为非“0”和“1”开头的三位数字；后缀为 4 位数字。假定被测程序能接受一切符合上述规定的电话号码（如：(635)805-9321），拒绝所有不符合规定的电话号码。\n根据上述说明，作等价类的划分，并设计测试方案。",
    "explanation": "有效等价类：地区码为空（V1）、3 位数字（V2）；前缀为 2–9 开头的 3 位数字（V3）；后缀为 4 位数字（V4）。\n无效等价类：地区码非空且少于 3 位（I1）、多于 3 位（I2）、含非数字（I3）；前缀少于 3 位（I4）、多于 3 位（I5）、0 开头（I6）、1 开头（I7）、含非数字（I8）；后缀少于 4 位（I9）、多于 4 位（I10）、含非数字（I11）。\n测试用例见后附表。有效类尽可能合并覆盖；无效用例每次只改变一个条件以便定位错误。括号、连字符的格式可另作为测试条件；题目未明确其全部允许形式。\n\n覆盖等价类  |  输入电话号码  |  预期结果\nV1,V3,V4  |  805-9321  |  接受\nV2,V3,V4  |  (635)805-9321  |  接受\nI1  |  (63)805-9321  |  拒绝\nI2  |  (6350)805-9321  |  拒绝\nI3  |  (6A5)805-9321  |  拒绝\nI4  |  (635)80-9321  |  拒绝\nI5  |  (635)8050-9321  |  拒绝\nI6  |  (635)005-9321  |  拒绝\nI7  |  (635)105-9321  |  拒绝\nI8  |  (635)8A5-9321  |  拒绝\nI9  |  (635)805-932  |  拒绝\nI10  |  (635)805-93210  |  拒绝\nI11  |  (635)805-93A1  |  拒绝"
  },
  {
    "id": "se-5-written-2",
    "course": "se",
    "group": 5,
    "number": 2,
    "type": "written",
    "prompt": "某同学提交了一条缺陷报告：\n登录功能有问题，输入正确密码后页面卡住，希望尽快修复。\n根据对 Bug 的理解，指出这条报告至少缺了哪两类关键信息，并各用一句话说明缺了会造成什么后果。",
    "explanation": "①复现条件和步骤：账号类型、具体输入、操作顺序等，否则开发者难以稳定重现。②预期结果：例如成功登录后跳转首页，否则无法判断实际行为是否偏离需求。③环境和版本：设备、系统、浏览器、应用版本等，否则难以定位特定环境问题。④实际结果细节/证据：卡住多久、错误提示、日志或截图，否则难以判断原因及影响。至少答两类，分别说明后果。"
  },
  {
    "id": "se-5-written-3",
    "course": "se",
    "group": 5,
    "number": 3,
    "type": "written",
    "prompt": "临上线前，测试报告显示：“语句覆盖率 100%，全部用例通过”。项目经理据此说：“测试已经证明没问题，可以发布。”\n请指出这句话至少两处问题，并说明测试报告应该为发布决策提供什么价值？",
    "explanation": "①语句覆盖率 100% 不代表分支、条件、路径或需求覆盖充分，也不证明断言正确；②现有测试全部通过不能证明软件无缺陷，未覆盖场景仍可能失败；③能否发布取决于风险和验收标准，而非仅看覆盖率。\n测试报告应说明测试范围与环境、通过/失败情况、覆盖程度、未测试范围、缺陷严重度、剩余风险及是否满足退出准则，为项目负责人和利益相关方作出有依据的发布决策提供证据。"
  },
  {
    "id": "se-5-written-4",
    "course": "se",
    "group": 5,
    "number": 4,
    "type": "written",
    "prompt": "某 AI 客服连续两次被问同一个订单问题，给出了措辞不同、但都正确的答复。\n请问“预期结果与实际结果有区别”在两次问答中至少存在一次，能否直接判定为 Bug？请说明理由，并写出至少一条你认为应该用的判据。",
    "explanation": "不能。LLM 输出可能非确定，正确答复不要求字面完全一致；措辞不同本身不构成缺陷。应判断语义正确性、事实与订单状态一致性、是否完成用户意图、是否违反业务/安全约束等。示例：答案中的订单状态必须与后台订单记录一致；若状态错误，即使措辞自然也应判为缺陷。"
  }
];
