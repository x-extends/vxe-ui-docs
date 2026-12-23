# 项目编写规范

本文件用于约束所有 AI 编码助手在本项目中的行为。执行任务时，先阅读本文件，再阅读目标位置附近的同类实现；现有代码与本文件存在差异时，先确认，不要擅自重构。

## 1. 项目概述

本项目是 Vxe UI 官方文档仓库，主要用于组件、扩展插件、API 及安装使用方式的演示和说明，不是组件库本身的源码仓库。

仓库包含四个相对独立的文档应用：

| 目录 | 用途 | 主要技术栈 |
| --- | --- | --- |
| `v3/` | vxe 3.x 组件库文档 | Vue 2.6、Vue CLI、Vuex、Vue Router 3 |
| `v4/` | vxe 4.x 组件库文档 | Vue 3、Vite、Pinia、Vue Router 4 |
| `other3/` | vxe 3.x 扩展插件文档 | Vue 2.6、Vue CLI、Vuex、Vue Router 3 |
| `other4/` | vxe 4.x 扩展插件文档 | Vue 3、Vite、Pinia、Vue Router 4 |

其他重要目录：

- `i18n/`：共享国际化语言包，以 `zh-CN.json` 为基准。
- `scripts/`：根目录构建、打包、清理和 i18n 同步脚本；各应用另有自己的 `scripts/`，负责清理、示例源码编译等。
- `framework.md`：组件及依赖关系说明。
- 各应用的 `.env`/`.env.offline` 提供站点、CDN、API 地址等环境变量，`public/` 存放静态资源。
- 根目录的 `docs_*.zip`、`i18n.zip` 及各应用的 `dist/` 都是构建或打包产物，已被 .gitignore 忽略。

四个应用有各自的依赖、脚本和构建配置，不要把它们当作一个可以共用源码写法的应用。

## 2. 工作原则与改动边界

- 不确定需求、支持范围或 API 用法时先提问、先查证，不要臆测或编造。
- 改动前先说明将修改哪些文件、涉及哪些应用以及原因，再动手。
- 优先参考同组件、同功能或相邻目录的实现，保持目录、命名和代码风格一致。
- 只修改任务需要的文件，不做未要求的重构、升级、格式化或代码清理。
- 不删除、不重写与任务无关的代码，不顺手修复无关问题。
- 避免无必要地修改公开路由名称和路径；必须调整时评估旧链接兼容性，并按现有方式保留重定向。
- 生成代码后，简要说明改动内容、验证结果和潜在影响；未验证的项目要明确说明。

## 3. 目录结构约定

以下路径均相对于对应应用目录。

### 3.1 v3 / v4

```text
src/
  common/
    nav-config/
      modules/       # 每个组件的导航配置
      index.ts          # 导航入口，统一引入并注册组件导航
    nav.ts              # 导航类型及公共配置
    tmpl.ts             # Vue SFC 解析，供源码展示使用
    cache.ts            # 源码缓存
    modules.ts          # 仅 v4，import.meta.glob 加载 views 下的 .vue
  router/
    conf.ts             # 路由配置类型
    modules/         # 每个组件的路由配置
    global.ts           # 全局功能、全局渲染器等路由
    css-var.ts          # CSS 变量演示路由
    index.ts            # 路由入口，统一引入并注册
  views/
    api/                # 统一 API 页面入口
    start/              # 安装、使用、主题、国际化等指南
    global/             # 全局格式化、校验、命令、菜单、渲染器等演示
    vars/               # CSS 变量演示
    button/             # 普通组件演示
    table/              # Table 演示
    grid/               # Grid 演示，与 table 同级
    ...                 # 其他组件
  components/           # 文档站全局组件
  store/                # v3 使用 Vuex，v4 使用 Pinia
  i18n/                 # vue-i18n 接入，不是共享语言包目录
  styles/               # 文档站样式
  main.ts               # 应用入口及需要的全局注册
```

目录分组规则：

- 每个可独立访问的功能页通常有单独目录，标准演示页一般包含 `CodeExample.vue` 和 `Demo1.vue`、`Demo2.vue` 等文件。
- 安装页、API 页及特殊页面不必机械套用上述文件结构，应沿用同类页面实现。
- 大型组件可按功能组继续分层；不要为了统一层级而调整现有目录。
- `table`、`grid`、`gantt` 等是独立组件目录，不要误建为彼此的子目录。
- `global/`、`vars/`、`api/`、`start/` 是 `views/` 下的独立功能目录，不是每个组件都必须拥有的子目录。

### 3.2 other3 / other4

```text
src/
  common/
    nav-config.ts       # 插件文档导航配置
    nav.ts
  router/
    index.ts            # 插件路由集中配置
  views/
    api/                # 统一 API 页面入口
    start/              # 公共指南页面
    other-iconfont/     # 图标字体相关页面
    plugin-*/           # 各扩展插件文档
      start/            # 安装指南
      table/            # Table 使用演示
      grid/             # Grid 使用演示
      form/             # Form 使用演示
      form-design/      # 表单设计器演示（仅部分插件）
      install/          # 仅提供安装说明的插件
      ...
  components/
  store/
  i18n/
  styles/
  main.ts
```

插件目录及具体功能页保持 other3、other4 对应；某版本没有的插件或能力不要为了形式一致而强行新增。

## 4. Vue 版本与代码转换规则

同步代码时只做必要的版本适配，不得直接复制后放任报错。

### v3 / other3

- 遵循 Vue 2 现有写法，通常使用 `Vue.extend`、Options API、`data`、`mounted` 等。
- 使用 Vuex、Vue Router 3 和 `process.env`。
- 全局注册、插件安装及样式引入方式参照现有 v3/other3 入口文件。
- 不要引入 `<script setup>`、Pinia、Vue Router 4 或 `import.meta.env`。

### v4 / other4

- 遵循 Vue 3 现有写法，通常使用 `<script setup>`、Composition API、`ref`、`onMounted` 等。
- 使用 Pinia、Vue Router 4 和 `import.meta.env`。
- 全局注册、插件安装及样式引入方式参照现有 v4/other4 入口文件。
- 不要把 Vue 3 写法反向套用到 Vue 2 项目。

### 同步转换注意事项

- 转换响应式状态、生命周期、组件引用、事件和插槽时，保持行为一致。
- 不为了同步而新增依赖、升级依赖或改变示例功能。
- TypeScript 类型应与目标版本已有写法一致，避免无必要的 `any` 和类型断言。

## 5. 新增或修改文档页面的操作清单

根据任务类型检查相关步骤，不要求每个改动都机械执行全部步骤。

### 5.1 示例文件

1. 在正确的 `src/views/` 组件或插件目录下新增、修改功能目录。
2. 标准功能页使用 `CodeExample.vue` 组织说明和示例，具体交互放在 `DemoN.vue`。
3. 使用 `<CodeLight path="...">` 关联示例：
   - `path` 相对于 `src/views/`。
   - `path` 不带 `.vue` 扩展名。
   - 路径必须与真实目录和文件名一致。
4. 示例依赖额外的本地组件、TS、TSX 或其他需要展示的源码文件时，在 `<CodeLight>` 上通过 `:extra-imports="['./demo1.xxx.ts']"` 声明数组，路径相对示例所在目录，避免在线源码展示缺文件。
5. 示例应保持单一、清晰、可运行，不加入与演示目标无关的业务逻辑。

### 5.2 路由

- v3/v4：
  - 修改对应组件的 `src/router/modules/<component>.ts`。
  - 新增组件时，还需在 `src/router/index.ts` 引入并注册路由配置。
  - 全局功能和 CSS 变量页面分别维护 `src/router/global.ts`、`src/router/css-var.ts`。
- other3/other4：按现有结构维护 `src/router/index.ts`。
- 路由 `name` 必须唯一，命名遵循相邻配置；`path`、组件路径和菜单一一对应。

### 5.3 导航菜单

- v3/v4：
  - 修改 `src/common/nav-config/modules/<component>.ts`。
  - 新增组件时，还需在 `src/common/nav-config/index.ts` 引入并注册导航配置。
  - 菜单优先通过 `routerLink: { name: '...' }` 关联路由，并使用已有 `i18nKey` 规则。
- other3/other4：维护 `src/common/nav-config.ts`，标题写法沿用现有 `title` 风格。
- 路由配置完成后再配置菜单；新增页面不能只加文件而漏掉路由或菜单入口。

### 5.4 特殊页面与全局注册

- 组件 API 通过统一的 `DocsApi` 页面（`views/api/DocsApi.vue` 仅包装 `PageApi` 组件）、`:name/api` 动态路由及远程 `component-api` 资源配置加载（由 `App.vue` 按 `resBaseUrl` 请求），仓库内不含该数据。修改 API 文档前先确认数据来源，不要在 `views/api/` 下虚构独立组件 API 页面。
- 新增全局格式化、校验、命令、菜单、拦截器、渲染器等示例时，除页面、路由和菜单外，还要按现有 `import '@/views/...'` 方式在 `src/main.ts` 引入注册文件，并在对应 `<CodeLight>` 的 `:extra-imports` 中声明同一文件。
- 辅助组件需要在源码展示中出现时，同样检查 `extra-imports`。
- 静态图片、预览资源及远程资源路径沿用现有配置，不要写死成本机路径。

### 5.5 菜单配置注释与 `i18nKey` 命名规范

维护 v3/v4 的 `src/common/nav-config/modules/<component>.ts` 时遵循以下规则。

#### 中文注释

- 每个带 `i18nKey` 的菜单项上方必须加一行中文注释，注释内容等于该 key 在 `i18n/zh-CN.json` 中的当前值；根级、分组项、子级都要加。`app.compNames.*` 例外：该值为「组件名 + 中文名」，注释只写中文名部分（如 `// 警告提示` 对应 `app.compNames.alert` 的 `Alert 警告提示`）。
- 没有 `i18nKey` 的项（如 `{ title: 'API', ... }`）不加注释。
- 多行对象的注释放在 `i18nKey` 正上方，不要放在 `{` 上方；避免同一分组出现“`{` 上方一行注释 + `i18nKey` 上方又一行注释”的重复。
- `i18n/zh-CN.json` 中对应文案调整后，组件里的注释要同步更新。

#### `i18nKey` 命名

- 根级沿用组件名 key `app.compNames.<文件名>`（连字符文件名转驼峰，如 `app.compNames.alert`、`app.compNames.datePicker`）；菜单项统一使用 `app.compMenu.*`。
- 子级 key 由 `routerLink.name` 推导：去掉前缀 `Component`，其余部分首字母小写，即 `app.compMenu.<去 Component 后的驼峰名>`，例如 `ComponentAlertIcon` → `app.compMenu.alertIcon`。
- 新增 key 时先在 `i18n/zh-CN.json` 添加文案，再按第 7 节同步翻译所有语言包。

#### 特殊情况：多个菜单项共用同一个 `routerLink.name`

企业版预览等场景多项指向同一路由，例如 `{ i18nKey: '...', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { ... } } }`。此时按 `routerLink.name` 推导会全部得到 `enterprisePreview` 而冲突，处理规则：

1. 先统计该组件所有子级推导出的新 key；
2. 若某个 `routerLink.name` 出现多次，这些项改用**原 key 的后缀**，不使用 name 推导；例如 gantt 中的 `ganttTaskBarDraggable`、`ganttConnectionLine`、`ganttTaskDragAutoMoveDate`、`ganttTaskDragAutoResizeDate`、`ganttAutoScheduleAfterDrag`、`ganttConfigConnectionLine`、`ganttVisualCreateLine`、`ganttAutoCalculateCriticalPath` 仍保持 `app.compMenu.<原后缀>`；
3. 其余子级仍按常规规则推导。

## 示例页面标题国际化

`CodeExample.vue` 中第一个 `CodeLight` 的第 1 个 tip 仍用当前配置菜单的国际化 key，如 `:title="$t('app.compMenu.alertBase')"`；其余 tip 一律用 `app.compTips` 键，命名 `{组件}{页面}D{CodeLight 序号}{该 tip 在该 CodeLight 内的实际位置}`：第一个 `CodeLight` 的第 2 个 tip 为 `alertBaseD12`、第 3 个为 `alertBaseD13`；第二个 `CodeLight` 的第 1 个 tip 为 `alertBaseD21`、第 2 个为 `alertBaseD22`、第 3 个为 `alertBaseD23`，以此类推。例：`:title="$t('app.compTips.alertBaseD12')"`。
   - **中文注释（用户定案）**：每个已 $t 化 title 的 `vxe-tip`，在其正上方一行补对应中文注释，与 `vxe-tip` 同行缩进、标记内侧无空格；中文值 = 该 key 在 `i18n/zh-CN.json` 的当前值，zh-CN 值改动时注释同步改。例：`<!--基础-->` 写在 `<vxe-tip status="primary" :title="$t('app.compMenu.alertBase')">` 的上一行。
   - **适用范围**：每一个 compMenu/compTips title 的 `vxe-tip`（不只页面第 1 个）；v4/v3 双端都要加，`CodeExample.vue` 双端保持逐字节一致。同款逻辑见规则 16（菜单注释）。

## 6. 双版本同步与差异保留

- 同源功能原则上在 v3/v4、other3/other4 间同步；用户明确限定单版本时，以用户要求为准。
- 动手前先列出需要同步的文件及版本差异，再按第 4 节转换代码。
- 同步的是功能和文档结构，不是逐字复制；不得把目标版本不支持的 API、插件或语法带过去。
- 某版本不支持的功能保留现有差异或注释占位，不得为了“同步完成”而擅自启用。
- 不因为双版本同步而扩大为全仓格式化、依赖升级或目录重构。

### 6.1 v3 的 form-design / list-design 特殊规则

v3 与 v4 一样保留以下顶层引用和注册，不得删除或注释：

- `v3/src/router/index.ts` 中的 `formDesignRouteConfig`、`listDesignRouteConfig`。
- `v3/src/common/nav-config/index.ts` 中的 `formDesignNavConfig`、`listDesignNavConfig`。
- 对应的 `src/router/modules/`、`src/common/nav-config/modules/` 配置文件。

由于 v3 当前不支持这两个设计器的对应功能：

- 路由配置中的具体子项保持注释，`children` 内容为空。
- 菜单配置中的具体子项保持注释，`children` 内容为空。
- 不得将 v4 的具体子项直接取消注释或补齐到 v3。
- 后续支持状态变化时，必须由任务明确说明，不能根据目录是否存在自行判断并启用。

## 7. 国际化规则

- 共享语言包位于根目录 `i18n/`，以 `zh-CN.json` 为基准；现有 12 个语言包以 `scripts/sync-i18n.js` 的 `languages` 为准（zh-CN、zh-CHT、en-US、ja-JP、ko-KR、de-DE、fr-FR、es-ES、pt-BR、ru-RU、uk-UA、ar-EG）。
- 菜单沿用已有 `i18nKey` 前缀规则，例如组件名 `app.compNames.*`、菜单项 `app.compMenu.*`，新增 key 时保持同一层级。
- `app.compNames.*` 是组件名国际化：中文包（`zh-CN`、`zh-CHT`）的值采用「英文组件名 + 中文名」（如 `Alert 警告提示`、`Button 按钮`），其他语言包只用组件名（如 `Alert`、`Button`）；新增或修改翻译时按此格式处理，不要只写中文或只写本地语。
- v3/v4 新增或修改菜单等国际化文案时，必须同步翻译并维护所有现有语言包，不能只修改 `zh-CN.json`。
- 保持所有语言包的 key 层级一致，并检查插值占位符、HTML 片段及标点语境，不得因翻译改变含义。
- 不要把中文原文直接复制到其他语言后视为翻译完成；不确定语义时先结合页面上下文确认。
- `npm run sync:i18n` 以 `zh-CN.json` 为骨架重写其余 11 个语言文件：保留已有同 key 的翻译，最终每个语言文件的 key 集合与 `zh-CN.json` 一致（会移除其他语言独有的 key），不能替代人工翻译。
- 该命令会重写多个语言文件，执行前必须说明影响范围；执行后检查差异，避免覆盖已有翻译。
- `npm run pack:i18n` 只生成 `i18n.zip` 打包产物，不参与翻译流程。
- other3/other4 中沿用 `title` 的导航不要机械改造成 `i18nKey`；普通示例正文也不因本规则而强制全部国际化。

## 8. 编码、依赖与生成物约束

- 遵循目标应用的 ESLint 和 EditorConfig 配置，新增代码严格贴近现有风格。
- 通常使用 2 空格缩进、单引号、无分号及 `@/` 路径别名；以目标文件现状为准。
- 不默认运行 `esfix` 等写回命令处理整个应用，更不能为少量改动格式化全仓。
- 不擅自安装、升级或删除依赖，不擅自切换包管理器或生成 lockfile；确有需要时先说明原因和影响。
- 包管理器按现状混用：根目录及 other3/other4 使用 pnpm，v3/v4 同时存在 npm 与 pnpm 的 lockfile，各应用还有自己的 `pnpm-workspace.yaml`（allowBuilds 白名单）。按目标应用现有命令和 lockfile 执行，不统一包管理器、不删除或重新生成 lockfile。
- 不直接编辑 `dist/`、`docs/`、`temp/` 等生成目录。
- `dist/example/` 中的示例源码由 `src/views/` 经构建脚本生成，应修改源文件而不是生成物。
- 根目录的 `build:*`、`pack:*`、`clean:*` 脚本可能清理或生成大量文件，不能作为普通文档改动的默认验证方式。
- 未经明确要求，不执行全量构建、清理、发布或部署操作。

## 9. 分级验证要求

根据改动范围验证受影响的应用；双版本同步时分别检查对应版本，不无差别构建全部四个应用。

### 9.1 基础检查

代码改动后，在受影响应用目录按需执行：

当前目录检查，例如v4目录的tree：

```bash
./node_modules/.bin/eslint ./src/views/table/base/align/**
```

全量检查

```bash
npm run lint:es
```

- 编码规范严格以 eslint 为准，不执行其他格式检查命令。
- `npm run esfix` 会批量改写文件，仅在确认影响范围后按需执行。
- 只修正本次引入的问题，不为了通过检查而批量修改无关代码。
- 如果存在历史遗留错误，应区分本次错误与原有错误并如实说明。

### 9.2 构建与页面检查

如果只是简单修改页面，不需要频繁执行打包；
只有出现以下情况时，除基础检查外，还应在受影响应用执行 `npm run build`，并进行对应页面检查（v3/other3 为 `vue-cli-service build --no-module --no-clean`，v4/other4 为 `vue-tsc && vite build`；

- 修改组件库或相对包的版本号。
- 修改复杂交互、TypeScript 类型、构建配置或依赖。

页面检查至少关注：

- 页面可访问，菜单跳转和路由名称正确。
- 示例正常渲染，无新增控制台错误。
- 需要展示的 Demo 及 `extra-imports` 源码完整。
- 全局功能已完成必要注册，目标版本差异符合要求。

纯 Markdown 文档改动可不执行应用构建，但应检查路径、命令和描述是否与当前项目一致。

## 10. 完成标准

交付前确认：

- 改动范围与事先说明一致，没有无关文件变更。
- 页面、路由、菜单、i18n、全局注册及辅助源码之间没有遗漏。
- 双版本同步和 v3 设计器等特殊差异处理正确。
- 所有要求翻译的语言包均已同步，未用中文占位冒充翻译。
- 已按改动等级完成验证，并清楚报告执行结果及未验证项。
