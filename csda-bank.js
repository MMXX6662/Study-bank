window.csdaQuestions = [
  {
    "id": "csda-1-choice-1",
    "course": "csda",
    "group": 1,
    "number": 1,
    "type": "choice",
    "prompt": "What is an architectural view?",
    "options": [
      "The entire architecture stored in one diagram",
      "A representation of architectural elements and relationships selected for particular stakeholder concerns",
      "A list of source-code defects",
      "A database query used by the application"
    ],
    "answer": [
      "B"
    ],
    "explanation": "架构视图（architectural view）是针对特定利益相关者的关注点，从系统架构中选择相关的架构元素及其关系进行表达。它不是把整个系统的所有架构信息都放在一张图里，而是从某个关注角度对架构进行抽象和展示。"
  },
  {
    "id": "csda-1-choice-2",
    "course": "csda",
    "group": 1,
    "number": 2,
    "type": "choice",
    "prompt": "What does the statement every software system has an architecture mean?",
    "options": [
      "Only documented systems have an architecture",
      "Only large systems require architecture",
      "Architectural structures exist whether or not they were intentionally designed or documented",
      "Architecture exists only after deployment"
    ],
    "answer": [
      "C"
    ],
    "explanation": "只要软件系统存在，就一定存在某种结构和元素之间的关系，因此也就存在架构。即使开发者没有主动设计或没有形成架构文档，这些结构仍然客观存在。架构文档只是对架构的描述，不等同于架构本身。"
  },
  {
    "id": "csda-1-choice-3",
    "course": "csda",
    "group": 1,
    "number": 3,
    "type": "choice",
    "prompt": "Which module structure shows that one module depends on another module for correct operation?",
    "options": [
      "Uses structure",
      "Deployment structure",
      "Concurrency structure",
      "Work-assignment structure"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Uses structure（使用结构）用于表示一个模块为了正确完成自身功能而依赖另一个模块。例如模块 A 调用模块 B 提供的服务才能正常工作，则可以说 A uses B。"
  },
  {
    "id": "csda-1-choice-4",
    "course": "csda",
    "group": 1,
    "number": 4,
    "type": "choice",
    "prompt": "Which combination best supports modularity?",
    "options": [
      "Weak cohesion and strong coupling",
      "Large modules with hidden interfaces",
      "Direct access to the internal data of every module",
      "Strong cohesion, weak coupling, and well-defined interfaces"
    ],
    "answer": [
      "D"
    ],
    "explanation": "良好的模块化通常依赖三个关键原则：高内聚、低耦合以及清晰且稳定的接口。模块内部职责应高度相关，模块之间应尽量减少依赖，并通过明确接口交互，从而提高可维护性、可测试性和可复用性。"
  },
  {
    "id": "csda-1-choice-5",
    "course": "csda",
    "group": 1,
    "number": 5,
    "type": "choice",
    "prompt": "Which allocation structure shows where running software is placed on hardware?",
    "options": [
      "Uses structure",
      "Layered structure",
      "Class structure",
      "Deployment structure"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Deployment structure（部署结构）描述运行中的软件元素被部署到哪些硬件节点、服务器或处理器上，是典型的 allocation structure（分配结构）。题干中的 running software 和 hardware 是判断该结构的关键。"
  },
  {
    "id": "csda-1-choice-6",
    "course": "csda",
    "group": 1,
    "number": 6,
    "type": "choice",
    "prompt": "Which structure is most suitable for showing components and their runtime interactions?",
    "options": [
      "Component-and-connector structure",
      "Work-assignment structure",
      "Data-model structure",
      "Implementation structure"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Component-and-connector structure（组件-连接件结构）关注系统运行时的组件、连接件以及它们之间的交互，例如客户端、服务器、数据库之间通过 HTTP、消息队列或数据库连接进行通信。"
  },
  {
    "id": "csda-1-choice-7",
    "course": "csda",
    "group": 1,
    "number": 7,
    "type": "choice",
    "prompt": "Which architectural structure primarily shows the static organization of source code?",
    "options": [
      "Component-and-connector structure",
      "Allocation structure",
      "Module structure",
      "Concurrency structure"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Module structure（模块结构）主要描述源代码的静态组织方式，例如包、层、类、子系统和模块之间的关系。相对而言，component-and-connector 主要关注运行时结构。"
  },
  {
    "id": "csda-1-choice-8",
    "course": "csda",
    "group": 1,
    "number": 8,
    "type": "choice",
    "prompt": "Which statement about modules and runtime components is correct?",
    "options": [
      "Every module always becomes exactly one runtime component",
      "One module may create several runtime component instances, and several modules may be packaged into one component",
      "Modules and components cannot be related",
      "Runtime components exist only in allocation views"
    ],
    "answer": [
      "B"
    ],
    "explanation": "模块和运行时组件并不存在固定的一对一关系。一个模块可能在运行时产生多个组件实例，例如多个服务实例；反过来，多个模块也可能被打包到同一个运行时组件中。因此 B 最准确。"
  },
  {
    "id": "csda-1-choice-9",
    "course": "csda",
    "group": 1,
    "number": 9,
    "type": "choice",
    "prompt": "What does a work-assignment structure show?",
    "options": [
      "The allocation of modules or responsibilities to teams or individuals",
      "The mapping of processes to processors",
      "The sequence of runtime messages",
      "The inheritance relationship among classes"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Work-assignment structure（工作分配结构）用于描述软件模块、子系统或开发责任如何分配给团队或个人，帮助项目管理者明确人员职责和组织边界。"
  },
  {
    "id": "csda-1-choice-10",
    "course": "csda",
    "group": 1,
    "number": 10,
    "type": "choice",
    "prompt": "Which structure maps software elements to hardware, files, or teams?",
    "options": [
      "Module structure",
      "Class structure",
      "Service structure",
      "Allocation structure"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Allocation structure（分配结构）描述软件元素与外部环境之间的映射关系，包括软件到硬件的部署、软件到文件或仓库的实现映射，以及软件模块到开发团队的工作分配。"
  },
  {
    "id": "csda-1-choice-11",
    "course": "csda",
    "group": 1,
    "number": 11,
    "type": "choice",
    "prompt": "What is the most accurate definition of software architecture?",
    "options": [
      "The complete source code of a software system",
      "The structures needed to reason about a system, including software elements, their relationships, and relevant properties",
      "A collection of user-interface diagrams only",
      "The detailed design of every class and method"
    ],
    "answer": [
      "B"
    ],
    "explanation": "软件架构关注的是为了理解和推理整个系统而需要的结构，其中包括软件元素、元素之间的关系以及这些元素和关系的重要属性。它并不等于完整源代码，也不是每个类和方法的详细设计。"
  },
  {
    "id": "csda-1-choice-12",
    "course": "csda",
    "group": 1,
    "number": 12,
    "type": "choice",
    "prompt": "How should the quality of a software architecture be judged?",
    "options": [
      "By how well it supports the system's specific goals, constraints, and quality requirements",
      "By the number of diagrams it contains",
      "By whether it uses the newest technology",
      "By whether it follows one universal architectural style"
    ],
    "answer": [
      "A"
    ],
    "explanation": "软件架构没有脱离上下文的绝对好坏。评价一个架构，应看它是否能够支持该系统的具体业务目标、约束以及性能、可用性、安全性、可维护性等质量属性要求，而不是图表数量或技术是否最新。"
  },
  {
    "id": "csda-1-choice-13",
    "course": "csda",
    "group": 1,
    "number": 13,
    "type": "choice",
    "prompt": "What should primarily guide the selection of architectural views?",
    "options": [
      "The drawing tool preferred by the architect",
      "The number of pages required in the document",
      "The questions and concerns of important stakeholders",
      "The programming language used by the project"
    ],
    "answer": [
      "C"
    ],
    "explanation": "架构视图的选择应由重要利益相关者的关注点和问题驱动。不同角色关心不同内容，例如开发人员关注模块组织，运维人员关注部署，项目经理关注职责分配，因此需要选择相应视图来回答这些问题。"
  },
  {
    "id": "csda-1-choice-14",
    "course": "csda",
    "group": 1,
    "number": 14,
    "type": "choice",
    "prompt": "What does an implementation structure map?",
    "options": [
      "Runtime components to network messages",
      "Users to system functions",
      "Modules to files, folders, repositories, or build units",
      "Processes to processors"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Implementation structure（实现结构）描述软件模块如何映射到开发环境中的文件、文件夹、代码仓库、包或构建单元。它关注的是代码资产在实现环境中的组织，而不是运行时部署。"
  },
  {
    "id": "csda-1-choice-15",
    "course": "csda",
    "group": 1,
    "number": 15,
    "type": "choice",
    "prompt": "Which structure focuses on entities, their attributes, and relationships among stored information?",
    "options": [
      "Service structure",
      "Concurrency structure",
      "Work-assignment structure",
      "Data-model structure"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Data-model structure（数据模型结构）关注持久化信息中的实体、实体属性以及实体之间的关系，与数据库设计中的实体关系模型思想密切相关。"
  },
  {
    "id": "csda-1-choice-16",
    "course": "csda",
    "group": 1,
    "number": 16,
    "type": "choice",
    "prompt": "Why is a minimal architectural skeleton useful during incremental implementation?",
    "options": [
      "It removes the need for architectural evaluation",
      "It completes every feature before integration",
      "It prevents later refactoring",
      "It exercises the main communication paths early while functionality is still limited"
    ],
    "answer": [
      "D"
    ],
    "explanation": "最小架构骨架的作用是在功能尚不完整时，尽早让系统的主要通信路径、组件连接和关键集成点运行起来。这样可以尽早暴露架构、通信和集成问题，为后续增量开发降低风险。"
  },
  {
    "id": "csda-1-choice-17",
    "course": "csda",
    "group": 1,
    "number": 17,
    "type": "choice",
    "prompt": "To which major structure family does a concurrency structure belong?",
    "options": [
      "Module structures",
      "Component-and-connector structures",
      "Allocation structures",
      "Data structures"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Concurrency structure（并发结构）描述运行时的进程、线程、并行执行以及同步关系，因此属于 component-and-connector structures。该结构族的核心关注点就是系统运行时的组件和交互。"
  },
  {
    "id": "csda-1-choice-18",
    "course": "csda",
    "group": 1,
    "number": 18,
    "type": "choice",
    "prompt": "When is system behavior part of software architecture?",
    "options": [
      "Only when behavior is written as source code",
      "When the behavior helps stakeholders reason about system-wide qualities and interactions",
      "Only when the behavior belongs to the user interface",
      "Behavior is never architectural information"
    ],
    "answer": [
      "B"
    ],
    "explanation": "当系统行为有助于利益相关者分析系统级交互以及性能、可用性、安全性等质量属性时，它就是重要的架构信息。架构不仅包含静态结构，也可能包含对于系统推理至关重要的行为描述。"
  },
  {
    "id": "csda-1-choice-19",
    "course": "csda",
    "group": 1,
    "number": 19,
    "type": "choice",
    "prompt": "What is the main purpose of abstraction in software architecture?",
    "options": [
      "To retain information needed for reasoning while omitting unnecessary detail",
      "To remove every implementation decision from the system",
      "To describe only the external user interface",
      "To replace architecture with source code"
    ],
    "answer": [
      "A"
    ],
    "explanation": "抽象的核心是保留当前分析和推理所需要的信息，同时隐藏与当前关注点无关的细节。这样可以降低复杂度，使架构师和利益相关者更容易理解系统的关键结构和行为。"
  },
  {
    "id": "csda-1-choice-20",
    "course": "csda",
    "group": 1,
    "number": 20,
    "type": "choice",
    "prompt": "What is a central idea of a layered structure?",
    "options": [
      "Every layer must run on a different server",
      "Every layer must use the same database table",
      "The system is organized into abstraction levels that offer services to permitted layers",
      "All modules communicate with all other modules directly"
    ],
    "answer": [
      "C"
    ],
    "explanation": "分层结构（layered structure）的核心是按抽象层次组织系统。每一层向允许使用它的层提供服务，并对更低层的实现细节进行封装，从而控制依赖关系并增强模块化。"
  },
  {
    "id": "csda-1-choice-21",
    "course": "csda",
    "group": 1,
    "number": 21,
    "type": "choice",
    "prompt": "Which example is a measurable performance scenario?",
    "options": [
      "The system should be very fast",
      "Users prefer a modern interface",
      "The server should use a popular framework",
      "During peak load, 95 percent of registration requests complete within two seconds"
    ],
    "answer": [
      "D"
    ],
    "explanation": "可测量的性能场景必须包含明确、可验证的量化标准。D 指定了环境（peak load）、对象（registration requests）、比例（95 percent）以及时间限制（within two seconds），因此可以通过测试直接验证。"
  },
  {
    "id": "csda-1-choice-22",
    "course": "csda",
    "group": 1,
    "number": 22,
    "type": "choice",
    "prompt": "Why is software architecture important for achieving quality attributes?",
    "options": [
      "Architecture guarantees every quality attribute without careful implementation",
      "Architecture provides the foundation for quality attributes, although later design and implementation can still weaken them",
      "Architecture affects only functional requirements",
      "Quality attributes are unrelated to architectural decisions"
    ],
    "answer": [
      "B"
    ],
    "explanation": "架构决定了性能、可用性、安全性、可修改性等质量属性能否获得良好的基础，但架构并不能自动保证这些属性最终达标。后续详细设计和实现如果处理不当，仍然可能削弱甚至破坏这些质量属性。"
  },
  {
    "id": "csda-1-choice-23",
    "course": "csda",
    "group": 1,
    "number": 23,
    "type": "choice",
    "prompt": "In a quality-attribute scenario, what does the environment describe?",
    "options": [
      "Who produces the stimulus",
      "Which component receives the stimulus",
      "How the system responds",
      "The operating condition in which the stimulus occurs"
    ],
    "answer": [
      "D"
    ],
    "explanation": "在质量属性场景中，environment（环境）描述刺激发生时系统所处的运行条件，例如正常运行、峰值负载、系统启动阶段或部分组件故障等。"
  },
  {
    "id": "csda-1-choice-24",
    "course": "csda",
    "group": 1,
    "number": 24,
    "type": "choice",
    "prompt": "Why should quality-attribute requirements be prioritized?",
    "options": [
      "All quality attributes can be maximized simultaneously at no cost",
      "Prioritization eliminates the need for stakeholders",
      "Priorities guide design choices when quality goals compete for resources or require trade-offs",
      "Priorities apply only after coding is complete"
    ],
    "answer": [
      "C"
    ],
    "explanation": "质量属性往往会竞争有限资源，并且彼此之间存在权衡。例如提高安全性可能增加性能开销，提高可用性可能增加成本。优先级能够帮助架构师在冲突的质量目标之间做出合理设计选择。"
  },
  {
    "id": "csda-1-choice-25",
    "course": "csda",
    "group": 1,
    "number": 25,
    "type": "choice",
    "prompt": "What is a sensitivity point?",
    "options": [
      "A requirement that has already been deleted",
      "A module that has no dependencies",
      "An architectural decision or parameter whose change strongly affects a quality attribute",
      "A user-interface field containing confidential data"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Sensitivity point（敏感点）是指某个架构决策或参数的变化会对某一质量属性产生显著影响。例如缓存大小显著影响性能时，缓存大小就是一个与性能有关的敏感点。"
  },
  {
    "id": "csda-1-choice-26",
    "course": "csda",
    "group": 1,
    "number": 26,
    "type": "choice",
    "prompt": "What is change coupling?",
    "options": [
      "Two services communicating through HTTP",
      "A module depending on a library at runtime",
      "A team sharing the same office",
      "Two or more files or modules frequently changing together"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Change coupling（变更耦合）关注的是不同文件或模块在历史修改中是否经常一起发生变化。如果两个模块总是需要同时修改，往往意味着它们之间存在隐藏依赖或模块边界划分不合理。"
  },
  {
    "id": "csda-1-choice-27",
    "course": "csda",
    "group": 1,
    "number": 27,
    "type": "choice",
    "prompt": "What is an architectural risk?",
    "options": [
      "A decision that has been fully validated",
      "A quality attribute that requires no response measure",
      "A pattern used in every system",
      "An unresolved architectural decision that may prevent an important requirement from being achieved"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Architectural risk（架构风险）是尚未解决或尚未充分验证的架构问题，它可能导致重要需求或质量属性无法实现。风险的关键在于其不确定性和潜在的负面影响。"
  },
  {
    "id": "csda-1-choice-28",
    "course": "csda",
    "group": 1,
    "number": 28,
    "type": "choice",
    "prompt": "What does a modularity violation indicate?",
    "options": [
      "Modules that are structurally separate but repeatedly change together",
      "A module that has no source-code comments",
      "A database that contains duplicate rows",
      "A server that has insufficient memory"
    ],
    "answer": [
      "A"
    ],
    "explanation": "如果两个模块在结构上被设计为彼此独立，但实际开发中却反复同时修改，这通常说明模块之间存在隐藏耦合，模块边界可能划分不合理，因此属于 modularity violation（模块化违规）。"
  },
  {
    "id": "csda-1-choice-29",
    "course": "csda",
    "group": 1,
    "number": 29,
    "type": "choice",
    "prompt": "Which type of change modifies the fundamental way architectural elements interact?",
    "options": [
      "Local change",
      "Cosmetic change",
      "Architectural change",
      "Data-entry change"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Architectural change（架构变化）会改变架构元素之间根本性的组织或交互方式，例如从单体架构迁移到微服务架构。它通常比局部修改影响更深、更广。"
  },
  {
    "id": "csda-1-choice-30",
    "course": "csda",
    "group": 1,
    "number": 30,
    "type": "choice",
    "prompt": "Which statement best distinguishes a tactic from an architectural pattern?",
    "options": [
      "A tactic is always larger than a complete architecture",
      "A tactic is a focused design decision, while a pattern coordinates several elements and tactics in a recurring solution",
      "A pattern is only a source-code naming convention",
      "Tactics and patterns have identical scope"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Tactic（战术）通常是针对某个具体质量属性问题的局部设计决策，例如冗余、心跳检测或缓存；architectural pattern（架构模式）则是更完整的、可重复使用的结构化解决方案，往往会组织多个元素、关系和战术。"
  },
  {
    "id": "csda-1-choice-31",
    "course": "csda",
    "group": 1,
    "number": 31,
    "type": "choice",
    "prompt": "What is architectural debt?",
    "options": [
      "The cost of purchasing development tools",
      "The time required to draw a deployment diagram",
      "The amount paid for cloud hosting",
      "Accumulated structural problems that make future change, testing, or operation more difficult"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Architectural debt（架构债务）是系统中长期积累的结构性问题，这些问题会增加未来修改、测试、部署或运维的难度和成本。它通常来源于短期妥协、设计缺陷或长期未治理的架构问题。"
  },
  {
    "id": "csda-1-choice-32",
    "course": "csda",
    "group": 1,
    "number": 32,
    "type": "choice",
    "prompt": "Which part of a quality-attribute scenario provides a measurable success criterion?",
    "options": [
      "Source",
      "Stimulus",
      "Response measure",
      "Artifact"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Response measure（响应度量）为系统响应提供可测量的成功标准，例如“95% 的请求在 2 秒内完成”中的“95%”和“2 秒”就是响应度量。"
  },
  {
    "id": "csda-1-choice-33",
    "course": "csda",
    "group": 1,
    "number": 33,
    "type": "choice",
    "prompt": "Which change affects several elements but preserves the system's fundamental architectural approach?",
    "options": [
      "Non-local change",
      "Local change",
      "Architectural change",
      "No change"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Non-local change（非局部变化）会影响多个架构元素，但不会改变系统的基本架构方法或核心组织原则。它比 local change 影响范围更广，但又没有达到 architectural change 那种根本性变化。"
  },
  {
    "id": "csda-1-choice-34",
    "course": "csda",
    "group": 1,
    "number": 34,
    "type": "choice",
    "prompt": "Which change is normally the least disruptive?",
    "options": [
      "Architectural change",
      "Local change",
      "Non-local change",
      "Technology-platform replacement"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Local change（局部变化）通常只影响单个元素或非常有限的范围，因此对其他结构和系统整体的扰动最小。相比之下，非局部变化和架构变化会涉及更多元素。"
  },
  {
    "id": "csda-1-choice-35",
    "course": "csda",
    "group": 1,
    "number": 35,
    "type": "choice",
    "prompt": "What is an architectural hotspot?",
    "options": [
      "A module with the shortest filename",
      "An area with unusually high dependency, change, risk, or quality impact",
      "A computer with a wireless connection",
      "A screen used most often by users"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Architectural hotspot（架构热点）是架构中依赖程度、修改频率、风险或质量影响异常高的区域。这类区域往往需要优先分析和治理，因为其问题可能对整个系统产生较大影响。"
  },
  {
    "id": "csda-1-choice-36",
    "course": "csda",
    "group": 1,
    "number": 36,
    "type": "choice",
    "prompt": "What problem is created by cyclic dependencies among modules?",
    "options": [
      "They make modules difficult to understand, test, reuse, and change independently",
      "They automatically improve portability",
      "They remove the need for interfaces",
      "They guarantee weak coupling"
    ],
    "answer": [
      "A"
    ],
    "explanation": "循环依赖会使模块之间形成紧密耦合，导致一个模块难以在不影响其他模块的情况下独立理解、测试、复用或修改，因此通常是模块化设计中需要避免的问题。"
  },
  {
    "id": "csda-1-choice-37",
    "course": "csda",
    "group": 1,
    "number": 37,
    "type": "choice",
    "prompt": "What should be recorded when conducting strategy- or policy-based architectural analysis?",
    "options": [
      "Support status, risks, decisions and locations, rationale, and assumptions",
      "Only the name of the architect",
      "Only source-code line counts",
      "Only the final deployment date"
    ],
    "answer": [
      "A"
    ],
    "explanation": "架构分析需要记录足够的信息以支持后续判断和追踪，包括策略或政策的支持情况、相关风险、架构决策及其位置、决策理由以及所基于的假设。只记录单一元数据无法支持有效的架构分析。"
  },
  {
    "id": "csda-1-choice-38",
    "course": "csda",
    "group": 1,
    "number": 38,
    "type": "choice",
    "prompt": "What does a Design Structure Matrix mainly help architects examine?",
    "options": [
      "User-interface colors",
      "Database backup schedules",
      "Dependencies among architectural elements and possible structural hotspots",
      "Employee attendance records"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Design Structure Matrix（DSM，设计结构矩阵）以矩阵方式表示架构元素之间的依赖关系，可用于发现高耦合、循环依赖、密集依赖区域以及潜在的结构热点。"
  },
  {
    "id": "csda-1-choice-39",
    "course": "csda",
    "group": 1,
    "number": 39,
    "type": "choice",
    "prompt": "Which list contains all six parts of a quality-attribute scenario?",
    "options": [
      "Source, stimulus, artifact, environment, response, and response measure",
      "User, module, class, database, network, and interface",
      "Requirement, design, code, test, deployment, and maintenance",
      "Risk, issue, assumption, decision, owner, and deadline"
    ],
    "answer": [
      "A"
    ],
    "explanation": "质量属性场景由六个部分组成：Source（刺激源）、Stimulus（刺激）、Environment（环境）、Artifact（受影响对象）、Response（响应）以及 Response Measure（响应度量）。A 包含了这六个要素。"
  },
  {
    "id": "csda-1-choice-40",
    "course": "csda",
    "group": 1,
    "number": 40,
    "type": "choice",
    "prompt": "What is a trade-off in architectural design?",
    "options": [
      "A decision that improves one concern but may impose a cost or reduce another quality",
      "A requirement that has no effect on design",
      "A defect that must always be removed",
      "A diagram that shows every system element"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Trade-off（权衡）指一个设计决策可能提升某一方面，却同时增加成本或降低另一项质量属性。例如增加冗余可以提高可用性，但会增加资源和运维成本。"
  },
  {
    "id": "csda-1-choice-41",
    "course": "csda",
    "group": 1,
    "number": 41,
    "type": "choice",
    "prompt": "Which view maps software elements to hardware, files, repositories, or teams?",
    "options": [
      "Module view",
      "Behavior view",
      "Quality view",
      "Allocation view"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Allocation view（分配视图）描述软件元素与外部环境之间的映射，包括软件到硬件的部署映射、软件到文件或仓库的实现映射，以及软件职责到团队的工作分配。"
  },
  {
    "id": "csda-1-choice-42",
    "course": "csda",
    "group": 1,
    "number": 42,
    "type": "choice",
    "prompt": "Which notation is normally considered informal?",
    "options": [
      "A box-and-line diagram whose meaning depends on an accompanying legend",
      "UML",
      "SysML",
      "A formal Architecture Description Language"
    ],
    "answer": [
      "A"
    ],
    "explanation": "如果一个方框和连线图的符号含义并没有统一标准，而必须依赖随附图例才能解释，那么它通常属于 informal notation（非正式表示法）。UML、SysML 和形式化 ADL 都具有更明确的语义规则。"
  },
  {
    "id": "csda-1-choice-43",
    "course": "csda",
    "group": 1,
    "number": 43,
    "type": "choice",
    "prompt": "Which stakeholder is most likely to need deployment locations, dependencies, and operational constraints?",
    "options": [
      "End user",
      "Operations or maintenance personnel",
      "Graphic designer",
      "Sales visitor"
    ],
    "answer": [
      "B"
    ],
    "explanation": "运维或维护人员最关心系统部署在哪些节点、依赖哪些服务和资源，以及运行和维护时受到哪些约束，因为这些信息直接关系到部署、监控、故障处理和日常运维。"
  },
  {
    "id": "csda-1-choice-44",
    "course": "csda",
    "group": 1,
    "number": 44,
    "type": "choice",
    "prompt": "What does architectural rationale explain?",
    "options": [
      "Only who drew the diagram",
      "Why a decision was made, including alternatives, assumptions, and trade-offs",
      "Only the final source-code location",
      "How to install the drawing tool"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Architectural rationale（架构决策理由）用于解释为什么做出某项架构决策，并记录考虑过的替代方案、相关假设以及各方案之间的权衡。这能够帮助后来者理解决策背景。"
  },
  {
    "id": "csda-1-choice-45",
    "course": "csda",
    "group": 1,
    "number": 45,
    "type": "choice",
    "prompt": "Which diagram describes states and transitions caused by events or conditions?",
    "options": [
      "Sequence diagram",
      "State-machine diagram",
      "Deployment diagram",
      "Uses view"
    ],
    "answer": [
      "B"
    ],
    "explanation": "State-machine diagram（状态机图）描述对象或系统可能处于的状态，以及在事件或条件触发下发生的状态转换。它特别适合表示生命周期和事件驱动行为。"
  },
  {
    "id": "csda-1-choice-46",
    "course": "csda",
    "group": 1,
    "number": 46,
    "type": "choice",
    "prompt": "What does a variability guide document?",
    "options": [
      "Only production defects",
      "Only version-control branches",
      "Available variation points, supported choices, constraints, and configuration guidance",
      "Only runtime performance data"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Variability guide（可变性指南）用于记录系统可配置或可变化的位置、支持的选项、选项之间的约束以及如何完成配置，常用于产品线或高度可配置的软件系统。"
  },
  {
    "id": "csda-1-choice-47",
    "course": "csda",
    "group": 1,
    "number": 47,
    "type": "choice",
    "prompt": "Which diagram best shows the chronological exchange of messages among participants?",
    "options": [
      "Deployment diagram",
      "Class diagram",
      "Data model",
      "Sequence diagram"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Sequence diagram（时序图）按照时间顺序显示参与者之间的消息交换，非常适合描述一次请求、业务流程或用例执行过程中各对象的交互先后关系。"
  },
  {
    "id": "csda-1-choice-48",
    "course": "csda",
    "group": 1,
    "number": 48,
    "type": "choice",
    "prompt": "Which view primarily describes runtime components, connectors, and interactions?",
    "options": [
      "Module view",
      "Work-assignment view",
      "Component-and-connector view",
      "Implementation view"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Component-and-connector view（组件-连接件视图）主要描述运行时组件、连接件及其交互方式。判断这类题时，runtime、components、connectors、interactions 都是关键提示词。"
  },
  {
    "id": "csda-1-choice-49",
    "course": "csda",
    "group": 1,
    "number": 49,
    "type": "choice",
    "prompt": "What is descriptive architecture documentation?",
    "options": [
      "A list of desired future features",
      "A policy that forbids every change",
      "A document describing only stakeholder names",
      "Documentation that records the architecture that currently exists or has already been implemented"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Descriptive architecture documentation（描述性架构文档）记录系统当前实际存在或已经实现的架构，也就是“as-is”状态。它与 prescriptive documentation 不同，后者描述系统应该如何构建或期望达到的架构。"
  },
  {
    "id": "csda-1-choice-50",
    "course": "csda",
    "group": 1,
    "number": 50,
    "type": "choice",
    "prompt": "In component-and-connector documentation, what is a port?",
    "options": [
      "A server's physical room",
      "A complete connector",
      "A component interaction point through which services are provided or required",
      "A team responsible for a module"
    ],
    "answer": [
      "C"
    ],
    "explanation": "在组件-连接件文档中，port（端口）是组件与外部交互的接口点，组件通过它提供服务或请求服务。端口属于组件边界的一部分，并不是完整的 connector。"
  },
  {
    "id": "csda-1-choice-51",
    "course": "csda",
    "group": 1,
    "number": 51,
    "type": "choice",
    "prompt": "What is the purpose of a context diagram?",
    "options": [
      "To show the system boundary and its external users, systems, and dependencies",
      "To show every class method",
      "To list all test cases",
      "To replace the deployment view"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Context diagram（上下文图）用于展示系统边界、外部用户、外部系统及其依赖关系，帮助利益相关者理解系统的范围及其与外部环境的联系。"
  },
  {
    "id": "csda-1-choice-52",
    "course": "csda",
    "group": 1,
    "number": 52,
    "type": "choice",
    "prompt": "How should architecture documentation be maintained?",
    "options": [
      "As a living knowledge asset that is reviewed and updated when the architecture changes",
      "As a paper document that is never revised",
      "As one diagram for every stakeholder",
      "As source code without explanations or rationale"
    ],
    "answer": [
      "A"
    ],
    "explanation": "架构文档应作为持续维护的知识资产，在架构发生变化时进行审查和更新，确保文档与实际架构保持一致。"
  },
  {
    "id": "csda-1-choice-53",
    "course": "csda",
    "group": 1,
    "number": 53,
    "type": "choice",
    "prompt": "Which item is not a core purpose of architecture documentation?",
    "options": [
      "Educating people about the system",
      "Supporting stakeholder communication",
      "Automatically generating all implementation code",
      "Supporting analysis and diagnosis"
    ],
    "answer": [
      "C"
    ],
    "explanation": "架构文档的核心目的包括帮助人员理解系统、支持利益相关者沟通以及支持分析和诊断。自动生成全部实现代码并不是架构文档的核心目的。"
  },
  {
    "id": "csda-1-choice-54",
    "course": "csda",
    "group": 1,
    "number": 54,
    "type": "choice",
    "prompt": "Which diagram is well suited to showing workflow, decisions, branching, and concurrent activities?",
    "options": [
      "Activity diagram",
      "Implementation view",
      "Context diagram",
      "Class diagram"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Activity diagram（活动图）适合描述工作流程、决策、条件分支以及并发活动。类图主要描述静态结构，上下文图主要描述系统边界及外部关系。"
  },
  {
    "id": "csda-1-choice-55",
    "course": "csda",
    "group": 1,
    "number": 55,
    "type": "choice",
    "prompt": "What should determine which views are included in architecture documentation?",
    "options": [
      "Stakeholder concerns and the questions the documentation must answer",
      "The maximum number of available diagram types",
      "The architect's favorite notation",
      "The number of pages in the template"
    ],
    "answer": [
      "A"
    ],
    "explanation": "架构视图的选择应由利益相关者的关注点以及文档需要回答的问题决定，而不是由图表数量、架构师的个人偏好或文档篇幅决定。"
  },
  {
    "id": "csda-2-choice-1",
    "course": "csda",
    "group": 2,
    "number": 1,
    "type": "choice",
    "prompt": "In an availability scenario, which part specifies a target such as reporting a database failure within three seconds?",
    "options": [
      "Source",
      "Artifact",
      "Response measure",
      "Environment"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Response measure（响应度量）用于描述系统响应是否满足要求的可衡量指标，例如在 3 秒内报告数据库故障。"
  },
  {
    "id": "csda-2-choice-2",
    "course": "csda",
    "group": 2,
    "number": 2,
    "type": "choice",
    "prompt": "Which pattern captures state so that it can be restored later?",
    "options": [
      "Memento",
      "Observer",
      "MVC",
      "Circuit breaker"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Memento（备忘录模式）保存对象在某一时刻的状态，以便之后恢复；常用于撤销、快照和存档。"
  },
  {
    "id": "csda-2-choice-3",
    "course": "csda",
    "group": 2,
    "number": 3,
    "type": "choice",
    "prompt": "Which formula represents steady-state availability in the chapter model?",
    "options": [
      "MTTR ÷ MTBF",
      "MTBF ÷ MTTR",
      "MTBF ÷ (MTBF + MTTR)",
      "MTTR ÷ (MTBF + MTTR)"
    ],
    "answer": [
      "C"
    ],
    "explanation": "稳态可用性公式为 A = MTBF / (MTBF + MTTR)，即平均正常运行时间除以平均运行与修复时间之和。"
  },
  {
    "id": "csda-2-choice-4",
    "course": "csda",
    "group": 2,
    "number": 4,
    "type": "choice",
    "prompt": "Two Tomcat instances use one unprotected MySQL database. Which statement is most accurate?",
    "options": [
      "MySQL remains a single point of failure",
      "The system can tolerate every database failure",
      "Tomcat redundancy removes the need for database recovery",
      "Both instances can operate normally without database access"
    ],
    "answer": [
      "A"
    ],
    "explanation": "两个 Tomcat 共用同一个未受保护的 MySQL 数据库，数据库仍是单点故障；应用层冗余不能消除数据库故障风险。"
  },
  {
    "id": "csda-2-choice-5",
    "course": "csda",
    "group": 2,
    "number": 5,
    "type": "choice",
    "prompt": "If MTBF is 720 hours and MTTR is 0.5 hour, what is the approximate availability percentage?",
    "options": [
      "90.0000 percent",
      "95.5000 percent",
      "99.0000 percent",
      "99.9306 percent"
    ],
    "answer": [
      "D"
    ],
    "explanation": "A = 720 / (720 + 0.5) ≈ 0.999306，因此可用性约为 99.9306%。"
  },
  {
    "id": "csda-2-choice-6",
    "course": "csda",
    "group": 2,
    "number": 6,
    "type": "choice",
    "prompt": "Which sequence correctly describes how a problem can develop into an observable service disruption?",
    "options": [
      "Fault, error, failure",
      "Failure, fault, error",
      "Error, failure, fault",
      "Fault, failure, error"
    ],
    "answer": [
      "A"
    ],
    "explanation": "典型顺序是 Fault → Error → Failure：故障原因导致内部错误状态，最终造成对外服务失效。"
  },
  {
    "id": "csda-2-choice-7",
    "course": "csda",
    "group": 2,
    "number": 7,
    "type": "choice",
    "prompt": "What does MTTR represent in availability measurement?",
    "options": [
      "Maximum time permitted for a request",
      "Mean time to repair or restore service",
      "Minimum time required between failures",
      "Mean number of successful requests"
    ],
    "answer": [
      "B"
    ],
    "explanation": "MTTR 是平均修复或恢复时间；MTBF 则是平均故障间隔时间。"
  },
  {
    "id": "csda-2-choice-8",
    "course": "csda",
    "group": 2,
    "number": 8,
    "type": "choice",
    "prompt": "Which concept describes continuity of correct service over a period?",
    "options": [
      "Robustness",
      "Modifiability",
      "Reliability",
      "Usability"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Reliability（可靠性）关注系统在指定条件和一段时间内持续正确提供服务的能力。"
  },
  {
    "id": "csda-2-choice-9",
    "course": "csda",
    "group": 2,
    "number": 9,
    "type": "choice",
    "prompt": "What should a Service Level Agreement define?",
    "options": [
      "Only the programming language and database version",
      "The promised service, measurement window, exclusions and consequences",
      "Only the number of application servers",
      "The names of every source-code file"
    ],
    "answer": [
      "B"
    ],
    "explanation": "SLA 应明确服务承诺、指标及统计周期、排除项，以及未达到承诺时的后果。"
  },
  {
    "id": "csda-2-choice-10",
    "course": "csda",
    "group": 2,
    "number": 10,
    "type": "choice",
    "prompt": "What does availability describe?",
    "options": [
      "How easily source code can be modified",
      "Whether a system can provide its required service when needed",
      "How quickly a new user learns the interface",
      "Whether all components use the same programming language"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Availability（可用性）关注系统在需要时能否提供所需服务；它不同于关注持续正确运行能力的 Reliability（可靠性）。"
  },
  {
    "id": "csda-2-choice-11",
    "course": "csda",
    "group": 2,
    "number": 11,
    "type": "choice",
    "prompt": "What happens when a circuit breaker is in the open state?",
    "options": [
      "Every request immediately retries the dependency",
      "Calls to the failing dependency stop and fail fast",
      "All application transactions roll back automatically",
      "The dependency receives unlimited recovery probes"
    ],
    "answer": [
      "B"
    ],
    "explanation": "熔断器处于 Open（打开）状态时会阻断对故障依赖的正常调用并快速失败，以减少等待和故障扩散。"
  },
  {
    "id": "csda-2-choice-12",
    "course": "csda",
    "group": 2,
    "number": 12,
    "type": "choice",
    "prompt": "Which redundancy pattern uses a primary instance while a backup receives state and waits to take over?",
    "options": [
      "Active redundancy",
      "Triple modular redundancy",
      "Spare",
      "Passive redundancy"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Passive redundancy（被动冗余）由主实例提供服务，备用实例等待并在主实例故障时接管。"
  },
  {
    "id": "csda-2-choice-13",
    "course": "csda",
    "group": 2,
    "number": 13,
    "type": "choice",
    "prompt": "Which detection mechanism involves a component periodically announcing that it is alive?",
    "options": [
      "Rollback",
      "Reconfiguration",
      "Compensation",
      "Heartbeat"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Heartbeat（心跳检测）通过周期性发送信号来判断组件是否仍然存活；心跳超时也可能由网络延迟导致。"
  },
  {
    "id": "csda-2-choice-14",
    "course": "csda",
    "group": 2,
    "number": 14,
    "type": "choice",
    "prompt": "Why should a retry mechanism use bounded attempts and delays?",
    "options": [
      "To ensure every failed operation is repeated indefinitely",
      "To remove the need for exception handling",
      "To reduce the risk of amplifying an outage",
      "To guarantee that the original request never committed"
    ],
    "answer": [
      "C"
    ],
    "explanation": "限制重试次数并设置延迟，可以避免持续重试增加过载服务的压力，从而降低故障被放大的风险。"
  },
  {
    "id": "csda-2-choice-15",
    "course": "csda",
    "group": 2,
    "number": 15,
    "type": "choice",
    "prompt": "A service has a 99.9 percent availability target over a complete 30-day period. How much downtime does this permit?",
    "options": [
      "43.2 minutes",
      "4.32 minutes",
      "432 minutes",
      "72 minutes"
    ],
    "answer": [
      "A"
    ],
    "explanation": "30 天共有 43,200 分钟；允许停机比例为 1 − 0.999 = 0.001，因此允许停机 43,200 × 0.001 = 43.2 分钟。"
  },
  {
    "id": "csda-2-choice-16",
    "course": "csda",
    "group": 2,
    "number": 16,
    "type": "choice",
    "prompt": "Which statement about usability support is most accurate?",
    "options": [
      "A Cancel button always stops a server-side transaction immediately",
      "An Undo button automatically reverses every external effect",
      "Usability depends only on the visual appearance of the page",
      "Cancel, undo, pause and resume require appropriate state handling"
    ],
    "answer": [
      "D"
    ],
    "explanation": "取消、撤销、暂停和恢复都需要正确处理后台状态；界面按钮本身不能保证服务器事务或外部影响自动逆转。"
  },
  {
    "id": "csda-2-choice-17",
    "course": "csda",
    "group": 2,
    "number": 17,
    "type": "choice",
    "prompt": "Which design best prevents a seat reduction from remaining committed when enrollment insertion fails?",
    "options": [
      "Perform both changes in separate transactions",
      "Commit or roll back both changes in one transaction",
      "Retry the seat reduction until it succeeds",
      "Update the JSP before inserting the enrollment"
    ],
    "answer": [
      "B"
    ],
    "explanation": "将座位扣减和选课记录插入放在同一事务中，全部成功才提交，任一失败则回滚，体现事务原子性。"
  },
  {
    "id": "csda-2-choice-18",
    "course": "csda",
    "group": 2,
    "number": 18,
    "type": "choice",
    "prompt": "Which circuit-breaker state permits limited calls to check whether a dependency has recovered?",
    "options": [
      "Closed",
      "Open",
      "Half open",
      "Disabled"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Half-open（半开）状态允许有限的试探请求检查依赖是否恢复；成功后通常关闭熔断器，失败则重新打开。"
  },
  {
    "id": "csda-2-choice-19",
    "course": "csda",
    "group": 2,
    "number": 19,
    "type": "choice",
    "prompt": "What does a successful JDBC SELECT 1 health check demonstrate?",
    "options": [
      "MySQL can execute a simple query",
      "Every registration operation will complete successfully",
      "The entire system meets its availability target",
      "All database records are correct"
    ],
    "answer": [
      "A"
    ],
    "explanation": "SELECT 1 成功说明数据库连接及简单查询路径在检查时可用，但不能证明所有业务操作成功或数据完全正确。"
  },
  {
    "id": "csda-2-choice-20",
    "course": "csda",
    "group": 2,
    "number": 20,
    "type": "choice",
    "prompt": "A registration system completes enrollment even when its optional email service is unavailable. Which concept does this demonstrate?",
    "options": [
      "Passive redundancy",
      "Fault prediction",
      "Rollback recovery",
      "Graceful degradation"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Graceful degradation（优雅降级）指非核心功能失效时，系统仍尽可能保留核心功能，例如邮件失败但注册成功。"
  },
  {
    "id": "csda-2-choice-21",
    "course": "csda",
    "group": 2,
    "number": 21,
    "type": "choice",
    "prompt": "How should an architecture address the performance cost of security controls?",
    "options": [
      "Measure both qualities and document decisions while preserving essential protection",
      "Remove authentication whenever response time increases",
      "Disable validation during peak demand",
      "Assume that security controls have no processing cost"
    ],
    "answer": [
      "A"
    ],
    "explanation": "应测量安全性与性能的影响，记录权衡决策，同时保留必要的安全保护；不应因性能压力随意关闭认证或校验。"
  },
  {
    "id": "csda-2-choice-22",
    "course": "csda",
    "group": 2,
    "number": 22,
    "type": "choice",
    "prompt": "What normally happens when requests arrive faster than the system can process them?",
    "options": [
      "Waiting time automatically decreases",
      "Database locks disappear",
      "Requests form a queue and waiting time increases",
      "Every request receives additional processing capacity"
    ],
    "answer": [
      "C"
    ],
    "explanation": "当请求到达速度超过系统处理能力时，请求通常会排队，等待时间随之增加；还可能出现超时或资源耗尽。"
  },
  {
    "id": "csda-2-choice-23",
    "course": "csda",
    "group": 2,
    "number": 23,
    "type": "choice",
    "prompt": "What is the main purpose of an intercepting validator?",
    "options": [
      "To distribute traffic across Tomcat instances",
      "To restore data from trusted backups",
      "To check input format, range and allowed values before controller processing",
      "To combine the results of parallel computations"
    ],
    "answer": [
      "C"
    ],
    "explanation": "拦截式校验器会在控制器处理前检查输入格式、范围和允许值，尽早拒绝非法输入。"
  },
  {
    "id": "csda-2-choice-24",
    "course": "csda",
    "group": 2,
    "number": 24,
    "type": "choice",
    "prompt": "What is the main purpose of a load balancer?",
    "options": [
      "To replace transaction management",
      "To distribute requests across equivalent service instances",
      "To encrypt stored passwords",
      "To prevent every possible database bottleneck"
    ],
    "answer": [
      "B"
    ],
    "explanation": "负载均衡器将请求分配给多个等价服务实例，以分散负载；它不能替代事务管理，也不能消除所有数据库瓶颈。"
  },
  {
    "id": "csda-2-choice-25",
    "course": "csda",
    "group": 2,
    "number": 25,
    "type": "choice",
    "prompt": "What is a bottleneck?",
    "options": [
      "A component that receives no requests",
      "A resource that limits overall system performance",
      "A backup server waiting to take over",
      "A security control that checks user identity"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Bottleneck（瓶颈）是限制系统整体吞吐量或性能的资源或环节，例如 CPU、数据库、锁或网络。"
  },
  {
    "id": "csda-2-choice-26",
    "course": "csda",
    "group": 2,
    "number": 26,
    "type": "choice",
    "prompt": "What does an attack tree represent?",
    "options": [
      "The hierarchy of application source-code folders",
      "The order in which database tables were created",
      "Alternative or combined paths toward an attacker’s goal",
      "The sequence of successful user registrations"
    ],
    "answer": [
      "C"
    ],
    "explanation": "攻击树以树状结构描述攻击者达成目标的不同路径；分支可表示替代方案，也可表示需要组合满足的条件。"
  },
  {
    "id": "csda-2-choice-27",
    "course": "csda",
    "group": 2,
    "number": 27,
    "type": "choice",
    "prompt": "Which security property protects information against unauthorized disclosure?",
    "options": [
      "Availability",
      "Integrity",
      "Scalability",
      "Confidentiality"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Confidentiality（机密性）防止信息被未授权披露；Integrity（完整性）关注信息是否被未授权篡改。"
  },
  {
    "id": "csda-2-choice-28",
    "course": "csda",
    "group": 2,
    "number": 28,
    "type": "choice",
    "prompt": "What does performance describe as an architectural quality attribute?",
    "options": [
      "Whether all modules use the same technology",
      "Whether a system meets timing requirements under stated conditions",
      "Whether every operation requires authentication",
      "Whether source code contains detailed comments"
    ],
    "answer": [
      "B"
    ],
    "explanation": "性能关注系统在指定条件下是否满足响应时间、吞吐量等时间相关要求。"
  },
  {
    "id": "csda-2-choice-29",
    "course": "csda",
    "group": 2,
    "number": 29,
    "type": "choice",
    "prompt": "Which statement best describes defense in depth?",
    "options": [
      "Applying one security control to every component",
      "Relying entirely on the database password",
      "Removing internal controls after installing a gateway",
      "Using multiple protective layers that address different points of attack"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Defense in depth（纵深防御）通过多层、互补的安全控制保护系统，即使一层失效，其他层仍可降低风险。"
  },
  {
    "id": "csda-2-choice-30",
    "course": "csda",
    "group": 2,
    "number": 30,
    "type": "choice",
    "prompt": "Why should thread and database connection pools have defined limits?",
    "options": [
      "To prevent demand from creating unlimited resource consumption",
      "To guarantee that no request will ever wait",
      "To remove the need for load measurement",
      "To ensure all requests execute simultaneously"
    ],
    "answer": [
      "A"
    ],
    "explanation": "线程池和数据库连接池设置上限，可以限制资源消耗，避免并发需求无限扩张并耗尽系统资源。"
  },
  {
    "id": "csda-2-choice-31",
    "course": "csda",
    "group": 2,
    "number": 31,
    "type": "choice",
    "prompt": "Which design property supports both modifiability and testability?",
    "options": [
      "Separation of concerns with high cohesion and low coupling",
      "Business rules duplicated across presentation and persistence layers",
      "Circular dependencies between all major components",
      "External dependencies constructed directly inside every method"
    ],
    "answer": [
      "A"
    ],
    "explanation": "关注点分离、高内聚、低耦合能限制变更影响范围，也便于隔离组件、替换依赖和编写测试。"
  },
  {
    "id": "csda-2-choice-32",
    "course": "csda",
    "group": 2,
    "number": 32,
    "type": "choice",
    "prompt": "Why does dependency injection improve testability?",
    "options": [
      "It removes the need for interfaces",
      "It allows controlled collaborators to be supplied from outside a component",
      "It guarantees that database operations never fail",
      "It prevents all changes to business rules"
    ],
    "answer": [
      "B"
    ],
    "explanation": "依赖注入允许从组件外部提供依赖，因此测试时可注入 mock 或 stub，隔离真实数据库、网络等外部系统。"
  },
  {
    "id": "csda-2-choice-33",
    "course": "csda",
    "group": 2,
    "number": 33,
    "type": "choice",
    "prompt": "What is the purpose of a test harness?",
    "options": [
      "To replace all production dependencies permanently",
      "To guarantee that every possible fault is detected",
      "To remove the need for expected results",
      "To control execution, record results and compare them with expectations"
    ],
    "answer": [
      "D"
    ],
    "explanation": "测试框架/测试支架（test harness）负责控制测试执行、收集结果，并将实际结果与预期结果比较；它不能保证发现所有缺陷。"
  },
  {
    "id": "csda-2-choice-34",
    "course": "csda",
    "group": 2,
    "number": 34,
    "type": "choice",
    "prompt": "Which design choice helps reduce coupling?",
    "options": [
      "Duplicating business rules across all layers",
      "Allowing JSP pages to access database tables directly",
      "Exposing every implementation detail to other modules",
      "Encapsulating implementation details behind stable interfaces"
    ],
    "answer": [
      "D"
    ],
    "explanation": "将实现细节封装在稳定接口之后，可减少模块间对内部实现的依赖，降低耦合。"
  },
  {
    "id": "csda-2-choice-35",
    "course": "csda",
    "group": 2,
    "number": 35,
    "type": "choice",
    "prompt": "What is the main purpose of an executable assertion such as “available seats must never be negative”?",
    "options": [
      "To increase database capacity",
      "To replace transaction management",
      "To prevent all concurrent requests",
      "To detect an invalid state when the condition is checked"
    ],
    "answer": [
      "D"
    ],
    "explanation": "可执行断言会在检查时验证不变量；若可用座位数为负，就能检测到无效状态。但断言不能替代事务或并发控制。"
  },
  {
    "id": "csda-2-choice-36",
    "course": "csda",
    "group": 2,
    "number": 36,
    "type": "choice",
    "prompt": "Which pattern places alternative algorithms behind a common interface?",
    "options": [
      "Client-server",
      "Intercepting filter",
      "Strategy",
      "Active redundancy"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Strategy（策略模式）将可互换的算法封装在统一接口后，使客户端可以选择不同实现而不必依赖具体算法细节。"
  },
  {
    "id": "csda-2-choice-37",
    "course": "csda",
    "group": 2,
    "number": 37,
    "type": "choice",
    "prompt": "Why should experiments use a separate MySQL test schema?",
    "options": [
      "To establish repeatable data without damaging production state",
      "To eliminate the need for database constraints",
      "To guarantee that all production workloads behave identically",
      "To avoid checking the final database state"
    ],
    "answer": [
      "A"
    ],
    "explanation": "独立测试 schema 可建立可重复的测试数据，避免实验污染或破坏生产数据，并便于清理和复现。"
  },
  {
    "id": "csda-2-choice-38",
    "course": "csda",
    "group": 2,
    "number": 38,
    "type": "choice",
    "prompt": "Which operation demonstrates deployment or startup binding?",
    "options": [
      "Selecting the MySQL connection URL through an environment variable",
      "Hard-coding the database URL inside a Java method",
      "Choosing a notification implementation for each request at runtime",
      "Replacing a component during compilation"
    ],
    "answer": [
      "A"
    ],
    "explanation": "通过环境变量在部署或启动时选择数据库连接 URL，属于部署/启动绑定；硬编码会降低配置灵活性。"
  },
  {
    "id": "csda-2-choice-39",
    "course": "csda",
    "group": 2,
    "number": 39,
    "type": "choice",
    "prompt": "Which question helps determine whether a change mechanism is worth creating?",
    "options": [
      "Will the expected savings from repeated changes justify its initial cost?",
      "Can the mechanism support every imaginable future requirement?",
      "Will the mechanism eliminate the need for regression testing?",
      "Can every architectural decision be postponed indefinitely?"
    ],
    "answer": [
      "A"
    ],
    "explanation": "应比较变更机制的初始建设成本与未来重复变更带来的预期节省，评估投入是否值得。"
  },
  {
    "id": "csda-2-choice-40",
    "course": "csda",
    "group": 2,
    "number": 40,
    "type": "choice",
    "prompt": "Which statement describes a tradeoff of the client-server pattern?",
    "options": [
      "Clients must always depend directly on one another",
      "Shared servers cannot become bottlenecks",
      "Network communication removes the need for security controls",
      "Stateful sessions can make scaling and failover more difficult"
    ],
    "answer": [
      "D"
    ],
    "explanation": "有状态会话可能把用户状态绑定到特定服务器，使负载扩展、请求迁移和故障切换更复杂。"
  },
  {
    "id": "csda-2-choice-41",
    "course": "csda",
    "group": 2,
    "number": 41,
    "type": "choice",
    "prompt": "What is the central idea of the plugin pattern?",
    "options": [
      "Every extension modifies the core application's internal classes",
      "All modules share one unrestricted database connection",
      "A stable core exposes extension interfaces for specialized functions",
      "Every feature must run in a separate server process"
    ],
    "answer": [
      "C"
    ],
    "explanation": "插件模式以稳定核心提供扩展接口，让专门功能以插件形式加入，尽量避免直接修改核心内部实现。"
  },
  {
    "id": "csda-2-choice-42",
    "course": "csda",
    "group": 2,
    "number": 42,
    "type": "choice",
    "prompt": "Which factor describes how closely related the responsibilities within a module are?",
    "options": [
      "Coupling",
      "Binding time",
      "Cohesion",
      "Throughput"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Cohesion（内聚）描述模块内部职责之间的关联程度；高内聚通常意味着模块职责集中、边界清晰。"
  },
  {
    "id": "csda-2-choice-43",
    "course": "csda",
    "group": 2,
    "number": 43,
    "type": "choice",
    "prompt": "Which statement best describes variability?",
    "options": [
      "Variation in response time during peak demand",
      "Movement of components between network locations",
      "Support for planned product variants from shared engineering assets",
      "Automatic recovery after a database failure"
    ],
    "answer": [
      "C"
    ],
    "explanation": "软件架构中的 Variability（可变性）指基于共享工程资产支持有计划的产品变体，而不是性能指标的波动。"
  },
  {
    "id": "csda-2-choice-44",
    "course": "csda",
    "group": 2,
    "number": 44,
    "type": "choice",
    "prompt": "In a modifiability scenario, which item is a response measure?",
    "options": [
      "A developer requests the change",
      "The seat-allocation rule must change",
      "The change occurs during implementation",
      "At most two modules change within four hours, with no side effects"
    ],
    "answer": [
      "D"
    ],
    "explanation": "响应度量必须可衡量。修改不超过两个模块、耗时不超过四小时且没有副作用，明确描述了变更效果的验收指标。"
  },
  {
    "id": "csda-2-choice-45",
    "course": "csda",
    "group": 2,
    "number": 45,
    "type": "choice",
    "prompt": "Which capability demonstrates controllability?",
    "options": [
      "Reading a log after a request finishes",
      "Setting the database to a known state before a test",
      "Displaying the final seat count after a test",
      "Inspecting an exception message"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Controllability（可控性）指能够控制系统输入、状态或执行条件；测试前将数据库设置为已知状态就是典型例子。"
  },
  {
    "id": "csda-2-choice-46",
    "course": "csda",
    "group": 2,
    "number": 46,
    "type": "choice",
    "prompt": "Where should seat-allocation business rules primarily belong in a layered Spring MVC application?",
    "options": [
      "In the JSP view",
      "In the registration service",
      "In the CSS file",
      "In the deployment script"
    ],
    "answer": [
      "B"
    ],
    "explanation": "座位分配属于业务规则，应主要放在注册服务层，而不是 JSP 展示层、CSS 或部署脚本中。"
  },
  {
    "id": "csda-2-choice-47",
    "course": "csda",
    "group": 2,
    "number": 47,
    "type": "choice",
    "prompt": "What does testability describe?",
    "options": [
      "The ease with which testing can expose software faults",
      "The guarantee that software contains no defects",
      "The number of classes in an application",
      "The speed at which a system processes requests"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Testability（可测试性）描述测试能否较容易地设计、执行并暴露软件故障；它不代表软件绝无缺陷。"
  },
  {
    "id": "csda-2-choice-48",
    "course": "csda",
    "group": 2,
    "number": 48,
    "type": "choice",
    "prompt": "What does modifiability describe?",
    "options": [
      "The number of requests processed per second",
      "The degree to which a system can be changed efficiently, safely and predictably",
      "The ability to prevent every runtime failure",
      "The amount of information stored in a database"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Modifiability（可修改性）描述系统能否高效、安全、可预测地完成变更，以及变更所需的成本和影响范围。"
  },
  {
    "id": "csda-2-choice-49",
    "course": "csda",
    "group": 2,
    "number": 49,
    "type": "choice",
    "prompt": "Which term describes moving software to another platform with limited change?",
    "options": [
      "Variability",
      "Portability",
      "Observability",
      "Elasticity"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Portability（可移植性）指软件迁移到另一平台或环境时，只需有限修改即可运行。"
  },
  {
    "id": "csda-2-choice-50",
    "course": "csda",
    "group": 2,
    "number": 50,
    "type": "choice",
    "prompt": "Which capability demonstrates observability?",
    "options": [
      "Selecting test input values",
      "Resetting sample data before execution",
      "Inspecting outcomes and final database state",
      "Injecting a fixed clock before execution"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Observability（可观测性）指通过输出、状态、日志或数据等信息了解系统内部行为；检查执行结果和最终数据库状态体现了可观测性。"
  },
  {
    "id": "csda-2-choice-51",
    "course": "csda",
    "group": 2,
    "number": 51,
    "type": "choice",
    "prompt": "Why can good average latency still hide a performance problem?",
    "options": [
      "Some slow responses may exceed the required response-time limit",
      "Average latency measures only database storage capacity",
      "Good average latency guarantees that every request meets its deadline",
      "Average latency automatically excludes unsuccessful requests"
    ],
    "answer": [
      "A"
    ],
    "explanation": "平均延迟可能掩盖少数响应速度非常慢的请求。即使平均响应时间满足要求，部分请求仍可能超过规定的响应时间限制，因此还需要结合 P95、P99 等尾部延迟指标进行评价。"
  },
  {
    "id": "csda-2-choice-52",
    "course": "csda",
    "group": 2,
    "number": 52,
    "type": "choice",
    "prompt": "What does jitter describe?",
    "options": [
      "The number of requests completed",
      "The proportion of database connections in use",
      "The maximum permitted queue length",
      "Variation in response time"
    ],
    "answer": [
      "D"
    ],
    "explanation": "Jitter（抖动）描述响应时间的变化程度。响应时间波动越大，说明系统响应的稳定性越差。平均响应时间较短并不代表抖动较小。"
  },
  {
    "id": "csda-2-choice-53",
    "course": "csda",
    "group": 2,
    "number": 53,
    "type": "choice",
    "prompt": "What does the principle of least privilege require?",
    "options": [
      "Granting only the minimum permissions needed for an action",
      "Giving every authenticated user administrative access",
      "Using the same account for all application roles",
      "Allowing unrestricted access within the internal network"
    ],
    "answer": [
      "A"
    ],
    "explanation": "Least privilege（最小权限原则）要求仅授予用户、进程或组件完成指定操作所必需的最低权限，从而减少未经授权的操作和潜在安全风险。"
  },
  {
    "id": "csda-2-choice-54",
    "course": "csda",
    "group": 2,
    "number": 54,
    "type": "choice",
    "prompt": "Which statement accurately describes a caching tradeoff?",
    "options": [
      "Caching always guarantees current information",
      "Caching removes the need for database access controls",
      "Caching can reduce latency but introduces stale-data and invalidation concerns",
      "Caching increases the accuracy of every performance measurement"
    ],
    "answer": [
      "C"
    ],
    "explanation": "Caching（缓存）能够降低响应延迟和后端负载，但可能引入陈旧数据（Stale data）和缓存失效（Invalidation）问题，体现了性能与数据一致性之间的权衡。"
  },
  {
    "id": "csda-2-choice-55",
    "course": "csda",
    "group": 2,
    "number": 55,
    "type": "choice",
    "prompt": "What is the purpose of threat modelling?",
    "options": [
      "To list only faults that have already occurred",
      "To identify assets, possible attacks, entry points and suitable controls",
      "To replace authentication with performance monitoring",
      "To guarantee that no security incident can occur"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Threat modelling（威胁建模）用于识别系统资产、潜在攻击、攻击入口以及适当的安全控制措施，从而在架构设计阶段提前发现并处理安全风险。"
  },
  {
    "id": "csda-3-choice-1",
    "course": "csda",
    "group": 3,
    "number": 1,
    "type": "choice",
    "prompt": "Which integration distance concerns incompatible assumptions about states, modes or control responsibilities?",
    "options": [
      "Syntactic distance",
      "Resource distance",
      "Data semantic distance",
      "Behavioral semantic distance"
    ],
    "answer": [
      "D"
    ],
    "explanation": "行为语义距离关注不同组件对状态、运行模式、控制权或行为规则的理解是否一致。如果组件对状态转换或控制责任存在不兼容假设，就会产生行为语义层面的集成问题。"
  },
  {
    "id": "csda-3-choice-2",
    "course": "csda",
    "group": 3,
    "number": 2,
    "type": "choice",
    "prompt": "Which integration distance concerns disagreements about rate, order or timing?",
    "options": [
      "Temporal distance",
      "Syntactic distance",
      "Resource distance",
      "Data semantic distance"
    ],
    "answer": [
      "A"
    ],
    "explanation": "时间距离关注交互在时间维度上的差异，例如事件发生频率、执行顺序、响应时机和时间约束。速率、顺序或时序不一致，属于时间距离问题。"
  },
  {
    "id": "csda-3-choice-3",
    "course": "csda",
    "group": 3,
    "number": 3,
    "type": "choice",
    "prompt": "Which pattern contains a particular component behind an alternative interface?",
    "options": [
      "Dynamic discovery",
      "Wrapper",
      "Canary release",
      "Power monitoring"
    ],
    "answer": [
      "B"
    ],
    "explanation": "Wrapper（包装器）模式通过额外的包装层向外提供另一种接口，把原组件封装在后面，从而隔离原组件的接口差异，便于与其他系统或组件集成。"
  },
  {
    "id": "csda-3-choice-4",
    "course": "csda",
    "group": 3,
    "number": 4,
    "type": "choice",
    "prompt": "Which deployment environment primarily validates software in a production-like configuration?",
    "options": [
      "Development",
      "Integration",
      "Pre-production",
      "Production"
    ],
    "answer": [
      "C"
    ],
    "explanation": "预生产环境（Pre-production）通常尽可能模拟真实生产环境，用于上线前验证软件、配置和部署流程，降低正式发布时的风险。"
  },
  {
    "id": "csda-3-choice-5",
    "course": "csda",
    "group": 3,
    "number": 5,
    "type": "choice",
    "prompt": "What does traceability support in a deployment pipeline?",
    "options": [
      "Connecting runtime behavior to code, configuration, version and evidence",
      "Removing all previous software versions",
      "Avoiding deployment verification",
      "Eliminating the need for configuration management"
    ],
    "answer": [
      "A"
    ],
    "explanation": "可追溯性用于建立运行结果与代码版本、配置、构建产物及验证证据之间的联系，便于定位问题、审计变更和进行部署回溯。"
  },
  {
    "id": "csda-3-choice-6",
    "course": "csda",
    "group": 3,
    "number": 6,
    "type": "choice",
    "prompt": "Which integration distance concerns differences in data types, structures or representations?",
    "options": [
      "Temporal distance",
      "Syntactic distance",
      "Resource distance",
      "Behavioral semantic distance"
    ],
    "answer": [
      "B"
    ],
    "explanation": "句法距离关注数据或消息的表达形式是否兼容，例如数据类型、字段结构、格式和编码方式不同。它主要是表示形式层面的差异，不一定意味着数据含义不同。"
  },
  {
    "id": "csda-3-choice-7",
    "course": "csda",
    "group": 3,
    "number": 7,
    "type": "choice",
    "prompt": "What does deployability describe?",
    "options": [
      "The ability to prevent every software defect",
      "The ability to distribute, install, configure and execute software in its target environment",
      "The number of dependencies within a module",
      "The amount of information stored in a database"
    ],
    "answer": [
      "B"
    ],
    "explanation": "可部署性描述软件能否在目标环境中顺利完成分发、安装、配置和运行。它关注软件从交付到在目标环境正常启动执行的能力。"
  },
  {
    "id": "csda-3-choice-8",
    "course": "csda",
    "group": 3,
    "number": 8,
    "type": "choice",
    "prompt": "Which integration distance concerns differences in the meaning or units of data?",
    "options": [
      "Resource distance",
      "Temporal distance",
      "Data semantic distance",
      "Syntactic distance"
    ],
    "answer": [
      "C"
    ],
    "explanation": "数据语义距离关注数据本身的含义、单位或解释是否一致。例如，一个系统用秒表示时长，另一个系统用毫秒表示；即使字段格式相同，含义或单位不一致仍会造成语义问题。"
  },
  {
    "id": "csda-3-choice-9",
    "course": "csda",
    "group": 3,
    "number": 9,
    "type": "choice",
    "prompt": "Which statement describes a potential cost of microservices?",
    "options": [
      "They eliminate network communication",
      "They guarantee simpler transaction management",
      "They introduce operational complexity and distributed interaction overhead",
      "They prevent independent releases"
    ],
    "answer": [
      "C"
    ],
    "explanation": "微服务将系统拆分为多个独立服务，带来独立部署等优势，但也增加了服务通信、分布式事务、监控、故障处理和运维管理的复杂度。"
  },
  {
    "id": "csda-3-choice-10",
    "course": "csda",
    "group": 3,
    "number": 10,
    "type": "choice",
    "prompt": "What does dependency size describe?",
    "options": [
      "The number of potential dependencies between a component and the system",
      "The physical size of a server",
      "The number of characters in a method name",
      "The duration of a deployment operation"
    ],
    "answer": [
      "A"
    ],
    "explanation": "依赖规模描述一个组件与系统中其他部分之间可能存在的依赖数量。依赖越多，组件受到外部变化影响的可能性通常越大，理解、修改和测试也可能更复杂。"
  },
  {
    "id": "csda-3-choice-11",
    "course": "csda",
    "group": 3,
    "number": 11,
    "type": "choice",
    "prompt": "Which deployment pattern creates and verifies new instances before switching traffic to them at once?",
    "options": [
      "Rolling upgrade",
      "Canary release",
      "Blue-green deployment",
      "A/B testing"
    ],
    "answer": [
      "C"
    ],
    "explanation": "蓝绿部署准备两套环境：当前承载流量的环境和部署新版本的环境。新环境验证通过后，再通过流量切换将用户请求整体转向新版本，必要时可以切回旧环境。"
  },
  {
    "id": "csda-3-choice-12",
    "course": "csda",
    "group": 3,
    "number": 12,
    "type": "choice",
    "prompt": "What is the purpose of abnormal task termination?",
    "options": [
      "To stop work that exceeds a resource or time boundary",
      "To guarantee that every task completes successfully",
      "To increase the execution time of every request",
      "To remove the need to monitor resource use"
    ],
    "answer": [
      "A"
    ],
    "explanation": "异常任务终止用于在任务超出时间限制、资源配额或其他执行边界时及时停止任务，避免单个任务持续消耗资源并影响系统整体稳定性。"
  },
  {
    "id": "csda-3-choice-13",
    "course": "csda",
    "group": 3,
    "number": 13,
    "type": "choice",
    "prompt": "Which statement describes a rolling upgrade?",
    "options": [
      "All users immediately receive an unverified version",
      "Every instance is permanently removed before deployment",
      "Two alternatives are compared only through user surveys",
      "One or a few instances are replaced at a time"
    ],
    "answer": [
      "D"
    ],
    "explanation": "滚动升级不是一次性替换所有实例，而是每次更新一个或少量实例，逐步完成整个系统的版本升级。这样通常可以减少停机时间，但需要兼容新旧版本并存的过程。"
  },
  {
    "id": "csda-3-choice-14",
    "course": "csda",
    "group": 3,
    "number": 14,
    "type": "choice",
    "prompt": "What does metering mean in resource utilization?",
    "options": [
      "Permanently disabling unused software",
      "Increasing every resource allocation",
      "Estimating only the initial hardware purchase cost",
      "Measuring resource consumption in near real time"
    ],
    "answer": [
      "D"
    ],
    "explanation": "资源计量（Metering）是对资源消耗进行持续或近实时测量，例如 CPU、内存、存储和网络使用量，为容量规划、成本核算和资源优化提供依据。"
  },
  {
    "id": "csda-3-choice-15",
    "course": "csda",
    "group": 3,
    "number": 15,
    "type": "choice",
    "prompt": "What does integrability primarily concern?",
    "options": [
      "The speed of individual processors",
      "The number of software releases per year",
      "The appearance of the user interface",
      "The cost and technical risk of making software units cooperate"
    ],
    "answer": [
      "D"
    ],
    "explanation": "可集成性关注不同软件单元能否协同工作，以及实现这种协作所需的成本和技术风险，包括接口兼容、数据交换、依赖关系和交互行为等。"
  },
  {
    "id": "csda-3-choice-16",
    "course": "csda",
    "group": 3,
    "number": 16,
    "type": "choice",
    "prompt": "What does deployment cycle time measure?",
    "options": [
      "The interval between hardware failures",
      "The duration of a single database query",
      "The time required to restart a failed device",
      "The elapsed time from code commit to successful production deployment"
    ],
    "answer": [
      "D"
    ],
    "explanation": "部署周期时间衡量从代码提交到成功部署到生产环境所经过的时间。该指标可以反映交付流程的效率和自动化程度。"
  },
  {
    "id": "csda-3-choice-17",
    "course": "csda",
    "group": 3,
    "number": 17,
    "type": "choice",
    "prompt": "What is the main purpose of a canary release?",
    "options": [
      "To limit initial exposure by releasing to a small user group or traffic share",
      "To eliminate monitoring during deployment",
      "To replace all instances simultaneously",
      "To prevent the system from supporting multiple versions"
    ],
    "answer": [
      "A"
    ],
    "explanation": "金丝雀发布先将新版本提供给少量用户或一小部分流量，通过监控错误率、性能和业务指标验证效果；确认稳定后再逐步扩大范围，从而控制发布风险。"
  },
  {
    "id": "csda-3-choice-18",
    "course": "csda",
    "group": 3,
    "number": 18,
    "type": "choice",
    "prompt": "Which pattern plans and performs translations between participants at runtime?",
    "options": [
      "Blue-green deployment",
      "Rolling upgrade",
      "Mediator",
      "Sensor fusion"
    ],
    "answer": [
      "C"
    ],
    "explanation": "中介者（Mediator）模式引入一个中介对象，集中协调参与者之间的交互，并在运行时处理参与者之间的消息或接口转换，减少参与者之间的直接耦合。"
  },
  {
    "id": "csda-3-choice-19",
    "course": "csda",
    "group": 3,
    "number": 19,
    "type": "choice",
    "prompt": "What is the purpose of a feature toggle?",
    "options": [
      "To replace every deployment script",
      "To disable selected functionality without another deployment",
      "To remove all dependencies from an application",
      "To guarantee that a release contains no faults"
    ],
    "answer": [
      "B"
    ],
    "explanation": "功能开关允许通过配置控制某项功能是否启用。功能出现问题时，可以关闭该功能而不必重新部署整个应用，但它不能保证版本没有缺陷。"
  },
  {
    "id": "csda-3-choice-20",
    "course": "csda",
    "group": 3,
    "number": 20,
    "type": "choice",
    "prompt": "What distinguishes A/B testing from a simple version rollout?",
    "options": [
      "It requires every participant to receive the same alternative",
      "It compares measured outcomes from alternatives used by selected groups",
      "It automatically identifies every architectural defect",
      "It removes the need for valid experiment design"
    ],
    "answer": [
      "B"
    ],
    "explanation": "A/B 测试将不同方案分配给不同用户组，并比较转化率、使用时长等实际测量结果，以判断方案效果。普通版本发布的核心目的则不一定是进行对照实验。"
  },
  {
    "id": "csda-3-choice-21",
    "course": "csda",
    "group": 3,
    "number": 21,
    "type": "choice",
    "prompt": "Which question helps determine whether a requirement is architecturally significant?",
    "options": [
      "Can its wording be shortened?",
      "Does it mention a particular programming language?",
      "Would removing it produce a substantially different architecture?",
      "Was it written before the other requirements?"
    ],
    "answer": [
      "C"
    ],
    "explanation": "判断需求是否具有架构重要性，可以思考移除该需求后架构是否会发生实质性变化。如果会显著影响架构结构、技术选择或关键设计决策，该需求通常具有架构重要性。"
  },
  {
    "id": "csda-3-choice-22",
    "course": "csda",
    "group": 3,
    "number": 22,
    "type": "choice",
    "prompt": "What does a utility tree refine overall system goodness into?",
    "options": [
      "Source files, methods and local variables",
      "Budgets, salaries and procurement documents",
      "Quality attributes, refinements and concrete leaf scenarios",
      "Servers, operating systems and device drivers only"
    ],
    "answer": [
      "C"
    ],
    "explanation": "效用树（Utility Tree）把系统整体质量目标逐层细化为质量属性、具体细化项和可评估的叶子场景，使抽象的质量要求变得更明确、可讨论和可优先级排序。"
  },
  {
    "id": "csda-3-choice-23",
    "course": "csda",
    "group": 3,
    "number": 23,
    "type": "choice",
    "prompt": "What should a design backlog contain?",
    "options": [
      "Only completed source-code changes",
      "Only the names of development tools",
      "Prioritized drivers, constraints, concerns, assumptions and unresolved risks",
      "Only requirements that have already been fully verified"
    ],
    "answer": [
      "C"
    ],
    "explanation": "设计待办列表应记录并排序影响架构设计的关键输入，包括架构驱动因素、约束、关注点、假设和未解决风险，而不只是已经完成的代码或已验证需求。"
  },
  {
    "id": "csda-3-choice-24",
    "course": "csda",
    "group": 3,
    "number": 24,
    "type": "choice",
    "prompt": "What happens when design concepts are instantiated into specific structures?",
    "options": [
      "All quality requirements are removed from the backlog",
      "Every design alternative becomes mandatory",
      "Elements, responsibilities, interfaces and properties are defined",
      "Architectural evaluation becomes unnecessary"
    ],
    "answer": [
      "C"
    ],
    "explanation": "设计概念被落实为具体结构时，需要明确系统元素、各自职责、元素之间的接口以及相关属性，从抽象设计思路形成可实现和可验证的架构结构。"
  },
  {
    "id": "csda-3-choice-25",
    "course": "csda",
    "group": 3,
    "number": 25,
    "type": "choice",
    "prompt": "Which statement best describes the relationship between business goals and architecture?",
    "options": [
      "Every business goal requires a new software architecture",
      "Business goals may lead to quality requirements, direct constraints or non-architectural actions",
      "Business goals are unrelated to architectural decisions",
      "Business goals should be considered only after implementation"
    ],
    "answer": [
      "B"
    ],
    "explanation": "业务目标可能转化为质量属性需求，也可能形成技术或平台约束；有些目标还可以通过组织、流程或其他非架构措施实现，因此并非每个业务目标都要求重新设计架构。"
  },
  {
    "id": "csda-3-choice-26",
    "course": "csda",
    "group": 3,
    "number": 26,
    "type": "choice",
    "prompt": "How should a scenario with high business value and high technical risk normally be handled?",
    "options": [
      "Design, prototype and validate it early",
      "Ignore it until after release",
      "Treat it as a minor documentation issue",
      "Remove it solely because it is difficult"
    ],
    "answer": [
      "A"
    ],
    "explanation": "高业务价值意味着该场景值得实现，高技术风险意味着实现方式存在较大不确定性。应尽早设计原型并验证关键技术假设，以便尽早暴露风险并降低后期返工成本。"
  },
  {
    "id": "csda-3-choice-27",
    "course": "csda",
    "group": 3,
    "number": 27,
    "type": "choice",
    "prompt": "Which statement about ASRs is correct?",
    "options": [
      "Only performance requirements can be ASRs",
      "Every requirement must be treated as architecturally significant",
      "Functional requirements can never influence architecture",
      "A functional requirement can be significant when it drives integration, deployment or technology choices"
    ],
    "answer": [
      "D"
    ],
    "explanation": "ASR（架构重要需求）不局限于性能等非功能需求。某个功能需求如果会决定系统集成方式、部署方案或关键技术选择，同样可能对架构产生重大影响。"
  },
  {
    "id": "csda-3-choice-28",
    "course": "csda",
    "group": 3,
    "number": 28,
    "type": "choice",
    "prompt": "When should architectural priorities be revisited?",
    "options": [
      "Only after the system is permanently retired",
      "Only when a new diagramming tool becomes available",
      "Never, once the first utility tree is created",
      "When business conditions, technology, load, budget or stakeholder expectations change"
    ],
    "answer": [
      "D"
    ],
    "explanation": "架构优先级应随着项目环境变化而重新评估。例如业务目标、技术条件、系统负载、预算或利益相关者期望发生变化时，原有优先级可能不再适用。"
  },
  {
    "id": "csda-3-choice-29",
    "course": "csda",
    "group": 3,
    "number": 29,
    "type": "choice",
    "prompt": "What is the first step of ADD in the notes?",
    "options": [
      "Deploy the completed system",
      "Review inputs and place drivers in the design backlog",
      "Select a programming language without examining requirements",
      "Finalize every interface before defining the iteration goal"
    ],
    "answer": [
      "B"
    ],
    "explanation": "ADD（属性驱动设计）的起始工作是审查设计输入，并将架构驱动因素整理到设计待办列表中，为后续确定迭代目标和开展架构设计建立依据。"
  },
  {
    "id": "csda-3-choice-30",
    "course": "csda",
    "group": 3,
    "number": 30,
    "type": "choice",
    "prompt": "What is the purpose of the final step in an ADD iteration?",
    "options": [
      "To guarantee that no future design change will be needed",
      "To replace preliminary documentation with source code only",
      "To classify every remaining requirement as unimportant",
      "To analyze the partial design, review the goal and update unresolved work"
    ],
    "answer": [
      "D"
    ],
    "explanation": "ADD 迭代结束时，需要分析当前形成的部分设计，检查本轮目标是否达成，并更新尚未解决的工作或风险，为下一轮迭代提供输入。"
  },
  {
    "id": "csda-3-choice-31",
    "course": "csda",
    "group": 3,
    "number": 31,
    "type": "choice",
    "prompt": "Which approach is recommended when interviewing stakeholders about quality requirements?",
    "options": [
      "Elicit concrete situations and discuss feasibility, cost and tradeoffs",
      "Ask only whether every quality attribute is important",
      "Accept every request as equally high priority",
      "Avoid discussing operating conditions"
    ],
    "answer": [
      "A"
    ],
    "explanation": "访谈时应引导利益相关者描述具体场景和运行条件，再讨论可行性、成本及质量属性之间的权衡。这样才能把笼统的质量期望转化为可分析、可验证的需求。"
  },
  {
    "id": "csda-3-choice-32",
    "course": "csda",
    "group": 3,
    "number": 32,
    "type": "choice",
    "prompt": "Which two ratings are assigned to utility-tree leaf scenarios?",
    "options": [
      "Code length and method count",
      "Storage size and processor frequency",
      "Release number and deployment date",
      "Business value and technical risk"
    ],
    "answer": [
      "D"
    ],
    "explanation": "效用树叶子场景通常从业务价值和技术风险两个维度进行评估。业务价值体现该场景对业务的重要程度，技术风险体现实现该场景的不确定性或难度。"
  },
  {
    "id": "csda-3-choice-33",
    "course": "csda",
    "group": 3,
    "number": 33,
    "type": "choice",
    "prompt": "What is an architecturally significant requirement?",
    "options": [
      "A requirement describing only a minor visual preference",
      "A requirement whose presence or absence profoundly affects the architecture",
      "A requirement that can be ignored during design",
      "A requirement concerning only source-code formatting"
    ],
    "answer": [
      "B"
    ],
    "explanation": "架构重要需求是指其存在与否会显著影响系统架构的需求，可能改变架构结构、关键技术决策、组件交互方式或部署方案。"
  },
  {
    "id": "csda-3-choice-34",
    "course": "csda",
    "group": 3,
    "number": 34,
    "type": "choice",
    "prompt": "What is Attribute-Driven Design?",
    "options": [
      "An iterative method for transforming architectural drivers into architectural structures",
      "A technique for replacing requirements with interface colors",
      "A method that postpones all architectural decisions until deployment",
      "A notation used only to record database tables"
    ],
    "answer": [
      "A"
    ],
    "explanation": "属性驱动设计（ADD）是一种迭代式架构设计方法，以架构驱动因素（如质量属性、约束和功能需求）为依据，逐步形成具体的架构结构和设计决策。"
  },
  {
    "id": "csda-3-choice-35",
    "course": "csda",
    "group": 3,
    "number": 35,
    "type": "choice",
    "prompt": "What does design purpose identify?",
    "options": [
      "The total number of implementation classes",
      "The goal of the current design iteration",
      "The names of all external suppliers",
      "The final production deployment date"
    ],
    "answer": [
      "B"
    ],
    "explanation": "设计目的用于明确当前设计迭代要解决什么问题、达到什么目标，使本轮架构工作保持聚焦，并为后续评估是否完成提供依据。"
  },
  {
    "id": "csda-3-choice-36",
    "course": "csda",
    "group": 3,
    "number": 36,
    "type": "choice",
    "prompt": "How should a scenario with low business value and high technical risk normally be considered?",
    "options": [
      "Implement it before every high-value requirement",
      "Challenge, simplify or defer it unless it protects a critical constraint",
      "Automatically classify it as a proven architectural decision",
      "Give it permanent priority regardless of changing conditions"
    ],
    "answer": [
      "B"
    ],
    "explanation": "低业务价值意味着收益有限，而高技术风险意味着实现成本和不确定性较高。因此通常应重新审视、简化或推迟该场景；但如果它关系到关键约束，则仍需保留并处理。"
  },
  {
    "id": "csda-3-choice-37",
    "course": "csda",
    "group": 3,
    "number": 37,
    "type": "choice",
    "prompt": "Which set identifies the three sources used to collect ASRs in the notes?",
    "options": [
      "Source-code comments, variable names and CSS rules",
      "Deployment logs, compiler warnings and file extensions",
      "Requirements documents, stakeholder interviews and business goals",
      "Hardware specifications, passwords and release labels"
    ],
    "answer": [
      "C"
    ],
    "explanation": "收集架构重要需求可以从需求文档、利益相关者访谈和业务目标三个来源入手。三者相互补充，有助于发现文档中未明确表达的质量要求和架构约束。"
  },
  {
    "id": "csda-3-choice-38",
    "course": "csda",
    "group": 3,
    "number": 38,
    "type": "choice",
    "prompt": "What distinguishes an architectural constraint from a general concern?",
    "options": [
      "A constraint imposes a mandatory technology, platform, standard or limit",
      "A constraint is always an optional preference",
      "A constraint describes only an unresolved stakeholder question",
      "A constraint must be expressed as a source-code method"
    ],
    "answer": [
      "A"
    ],
    "explanation": "架构约束具有强制性，可能规定必须采用的技术、平台、标准或资源限制；一般关注点则是需要考虑的问题，不一定构成不可违反的硬性要求。"
  },
  {
    "id": "csda-3-choice-39",
    "course": "csda",
    "group": 3,
    "number": 39,
    "type": "choice",
    "prompt": "Why are requirements documents often insufficient for architectural design?",
    "options": [
      "They always contain too many measurable quality scenarios",
      "They completely define every future operating condition",
      "They remove the need for stakeholder discussion",
      "They may emphasize functions while quality requirements remain vague or absent"
    ],
    "answer": [
      "D"
    ],
    "explanation": "需求文档往往更强调系统要实现哪些功能，而性能、安全性、可用性、可修改性等质量要求可能描述模糊甚至缺失。因此还需要通过访谈和场景分析补充架构设计所需的信息。"
  },
  {
    "id": "csda-3-choice-40",
    "course": "csda",
    "group": 3,
    "number": 40,
    "type": "choice",
    "prompt": "Which traceability chain should architectural work preserve?",
    "options": [
      "Driver to decision, structure, documentation and verification evidence",
      "File name to font, color and page margin",
      "Developer name to workstation brand and screen size",
      "Release date to document length only"
    ],
    "answer": [
      "A"
    ],
    "explanation": "架构工作应保留从架构驱动因素到设计决策、架构结构、相关文档及验证证据的完整追踪链，确保每项关键设计都有依据，并能验证其是否满足原始需求。"
  },
  {
    "id": "csda-3-choice-41",
    "course": "csda",
    "group": 3,
    "number": 41,
    "type": "choice",
    "prompt": "Which design property supports both modifiability and testability?",
    "options": [
      "Separation of concerns with high cohesion and low coupling",
      "Business rules duplicated across presentation and persistence layers",
      "Circular dependencies between all major components",
      "External dependencies constructed directly inside every method"
    ],
    "answer": [
      "A"
    ],
    "explanation": "关注点分离、高内聚和低耦合能够让模块职责清晰、依赖关系简单。修改某个模块时对其他模块影响较小，也更容易隔离依赖并进行独立测试。"
  },
  {
    "id": "csda-3-choice-42",
    "course": "csda",
    "group": 3,
    "number": 42,
    "type": "choice",
    "prompt": "Which statement best describes variability?",
    "options": [
      "Variation in response time during peak demand",
      "Movement of components between network locations",
      "Support for planned product variants from shared engineering assets",
      "Automatic recovery after a database failure"
    ],
    "answer": [
      "C"
    ],
    "explanation": "可变性（Variability）指系统能够基于共享的工程资产支持预先规划的不同产品变体或配置。它关注产品家族如何复用共同部分并体现差异，而不是运行性能波动。"
  },
  {
    "id": "csda-3-choice-43",
    "course": "csda",
    "group": 3,
    "number": 43,
    "type": "choice",
    "prompt": "What is the main purpose of an executable assertion such as “available seats must never be negative”?",
    "options": [
      "To increase database capacity",
      "To replace transaction management",
      "To prevent all concurrent requests",
      "To detect an invalid state when the condition is checked"
    ],
    "answer": [
      "D"
    ],
    "explanation": "可执行断言把系统必须满足的不变量写成可检查的条件。例如可用座位数不得为负数，断言在检查时发现条件不成立，就能及时暴露非法状态；它不能替代事务管理或并发控制。"
  },
  {
    "id": "csda-3-choice-44",
    "course": "csda",
    "group": 3,
    "number": 44,
    "type": "choice",
    "prompt": "Why should experiments use a separate MySQL test schema?",
    "options": [
      "To establish repeatable data without damaging production state",
      "To eliminate the need for database constraints",
      "To guarantee that all production workloads behave identically",
      "To avoid checking the final database state"
    ],
    "answer": [
      "A"
    ],
    "explanation": "独立测试 Schema 可以隔离实验数据和生产数据，便于初始化、清理和重复执行测试，同时避免测试操作污染或破坏生产环境中的真实数据。"
  },
  {
    "id": "csda-3-choice-45",
    "course": "csda",
    "group": 3,
    "number": 45,
    "type": "choice",
    "prompt": "What is the purpose of a test harness?",
    "options": [
      "To replace all production dependencies permanently",
      "To guarantee that every possible fault is detected",
      "To remove the need for expected results",
      "To control execution, record results and compare them with expectations"
    ],
    "answer": [
      "D"
    ],
    "explanation": "测试支架（Test Harness）提供测试执行所需的控制和辅助机制，例如准备输入、驱动被测对象、记录执行结果，并将实际结果与预期结果进行比较。"
  },
  {
    "id": "csda-3-choice-46",
    "course": "csda",
    "group": 3,
    "number": 46,
    "type": "choice",
    "prompt": "Which capability demonstrates observability?",
    "options": [
      "Selecting test input values",
      "Resetting sample data before execution",
      "Inspecting outcomes and final database state",
      "Injecting a fixed clock before execution"
    ],
    "answer": [
      "C"
    ],
    "explanation": "可观测性强调能够通过外部可获得的信息了解系统内部运行情况。检查执行结果、日志、指标以及最终数据库状态，有助于判断系统实际发生了什么。"
  },
  {
    "id": "csda-3-choice-47",
    "course": "csda",
    "group": 3,
    "number": 47,
    "type": "choice",
    "prompt": "Which operation demonstrates deployment or startup binding?",
    "options": [
      "Selecting the MySQL connection URL through an environment variable",
      "Hard-coding the database URL inside a Java method",
      "Choosing a notification implementation for each request at runtime",
      "Replacing a component during compilation"
    ],
    "answer": [
      "A"
    ],
    "explanation": "部署或启动时绑定，是指在部署或应用启动阶段根据环境配置确定依赖或参数。通过环境变量选择 MySQL 连接 URL，可以让同一份程序在不同环境使用不同配置，避免将环境信息硬编码进代码。"
  },
  {
    "id": "csda-3-choice-48",
    "course": "csda",
    "group": 3,
    "number": 48,
    "type": "choice",
    "prompt": "Which factor describes how closely related the responsibilities within a module are?",
    "options": [
      "Coupling",
      "Binding time",
      "Cohesion",
      "Throughput"
    ],
    "answer": [
      "C"
    ],
    "explanation": "内聚（Cohesion）衡量一个模块内部各项职责之间的关联程度。高内聚表示模块围绕相对集中的职责组织；耦合（Coupling）则衡量不同模块之间的依赖程度。"
  },
  {
    "id": "csda-3-choice-49",
    "course": "csda",
    "group": 3,
    "number": 49,
    "type": "choice",
    "prompt": "Which design choice helps reduce coupling?",
    "options": [
      "Duplicating business rules across all layers",
      "Allowing JSP pages to access database tables directly",
      "Exposing every implementation detail to other modules",
      "Encapsulating implementation details behind stable interfaces"
    ],
    "answer": [
      "D"
    ],
    "explanation": "通过稳定接口封装实现细节，其他模块只依赖接口而不依赖具体实现，可以降低模块之间的直接依赖。当内部实现变化时，只要接口保持兼容，其他模块通常无需同步修改。"
  },
  {
    "id": "csda-3-choice-50",
    "course": "csda",
    "group": 3,
    "number": 50,
    "type": "choice",
    "prompt": "What is the central idea of the plugin pattern?",
    "options": [
      "Every extension modifies the core application's internal classes",
      "All modules share one unrestricted database connection",
      "A stable core exposes extension interfaces for specialized functions",
      "Every feature must run in a separate server process"
    ],
    "answer": [
      "C"
    ],
    "explanation": "插件模式以稳定的核心系统为基础，对外提供明确的扩展接口。专门功能通过插件接入核心，而不必直接修改核心内部代码，从而提升系统的可扩展性和可维护性。"
  },
  {
    "id": "csda-3-choice-51",
    "course": "csda",
    "group": 3,
    "number": 51,
    "type": "choice",
    "prompt": "Which statement describes a tradeoff of the client-server pattern?\n哪项陈述描述了客户端—服务器模式的权衡？",
    "options": [
      "Clients must always depend directly on one another",
      "Shared servers cannot become bottlenecks",
      "Network communication removes the need for security controls",
      "Stateful sessions can make scaling and failover more difficult"
    ],
    "answer": [
      "D"
    ],
    "explanation": "客户端—服务器模式能够集中管理服务和资源，但有状态会话（Stateful sessions）会使客户端依赖特定服务器保存的会话状态，从而增加系统扩展（Scaling）和故障转移（Failover）的难度。"
  },
  {
    "id": "csda-3-choice-52",
    "course": "csda",
    "group": 3,
    "number": 52,
    "type": "choice",
    "prompt": "Which pattern places alternative algorithms behind a common interface?\n哪种模式将不同的可替换算法封装在一个共同接口之后？",
    "options": [
      "Client-server",
      "Intercepting filter",
      "Strategy",
      "Active redundancy"
    ],
    "answer": [
      "C"
    ],
    "explanation": "策略模式（Strategy Pattern）将不同算法封装为独立的实现，并提供统一的接口，使系统能够在不修改调用方代码的情况下切换算法，从而降低耦合，提高可修改性和灵活性。"
  },
  {
    "id": "csda-3-choice-53",
    "course": "csda",
    "group": 3,
    "number": 53,
    "type": "choice",
    "prompt": "Which question helps determine whether a change mechanism is worth creating?\n哪个问题有助于判断是否值得建立一个变更机制？",
    "options": [
      "Will the expected savings from repeated changes justify its initial cost?",
      "Can the mechanism support every imaginable future requirement?",
      "Will the mechanism eliminate the need for regression testing?",
      "Can every architectural decision be postponed indefinitely?"
    ],
    "answer": [
      "A"
    ],
    "explanation": "建立变更机制（Change mechanism）需要一定的初始设计和开发成本，但可以降低未来重复修改的成本。如果预期节省的成本能够抵消初始投入，则该变更机制值得建立。因此，需要综合考虑变更频率、初始成本和长期收益，避免过度设计。"
  },
  {
    "id": "csda-3-choice-54",
    "course": "csda",
    "group": 3,
    "number": 54,
    "type": "choice",
    "prompt": "What does testability describe?\n可测试性描述的是什么？",
    "options": [
      "The ease with which testing can expose software faults",
      "The guarantee that software contains no defects",
      "The number of classes in an application",
      "The speed at which a system processes requests"
    ],
    "answer": [
      "A"
    ],
    "explanation": "可测试性（Testability）描述通过测试发现软件缺陷的难易程度。提高可控制性（Controllability）和可观察性（Observability），有助于控制测试输入、检查系统状态和验证执行结果，从而更容易发现软件缺陷。可测试性高并不意味着软件不存在缺陷。"
  }
];
