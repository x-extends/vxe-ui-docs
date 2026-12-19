# 生成组件库 skill 规则

> 直接生成 vxe 系组件库 skill 技能包。任何 AI 按本文件执行即可实现，如果未指定本地 api 目录，则默认从官网 
https://vxeui.com/component-api/vxe-pc-ui-v4/api/button.json 抓取。

执行规范：从官网 API 源数据 + 官方文档仓库示例，整合出可被 Agent 加载的 vxe 组件库 skill。产出物包含 `SKILL.md`、`README.md`、`references/<组件>.md`。

## 2. 生成目录

在当前工作目录（本仓库根）下生成，库名格式 `vxe-ui-【v4|v3】`：
输出到 skill 目录中

```text
vxe-ui-v4/
├─ SKILL.md
├─ README.md
└─ references/
   ├─ button.md
   ├─ link.md
   ├─ select.md
   └─ ...（每个组件一个文件，文件名为组件短名）
```

约定：
- 组件短名取 API 文件名去掉 `vxe-` 前缀、`.json` 后缀（如 `vxe-button.json` → `button.md`）；含子组件的在文件内合并（如 button 合并 `vxe-button-group`、select 合并 `vxe-option`/`vxe-optgroup`）。
- 生成的 zip 包为 `vxe-ui-v4.zip`（与目录同名），放在当前工作目录根。

## 3. 生成步骤

按顺序执行，跳过任何一步都会导致产出不完整。

### 3.1 确定范围
- 用户指定组件 → 只生成这些；未指定 → 全量（API 目录下所有 `vxe-*.json`）。
- 确定版本 v4 或 v3，全程只用该版本的数据源与示例，禁止混写（v4 用 Vue 3 `<script setup lang="ts">`，v3 用 Vue 2 Options API）。

### 3.2 抽取官方 API 表（确定性步骤，用脚本）
每个 `vxe-*.json` 顶层是数组，分组为 `Props`/`Slots`/`Events`/`Methods`，每组 `{ name, descKey, list[] }`。条目字段：`name`、`typeDesc`、`type`、`enum`、`defVal`、`version`、`list[]`（嵌套子项）。

- 用 `.` 展开嵌套项（如 `popupConfig.placement`），生成表格行：名称、类型、默认值、可选值、版本、说明。
- 说明文案按以下顺序取值，取到即停：
  1. `zh-CN.json` 的 `components.<组件短名>.<section前缀>_<name 的 kebab-case>`；嵌套项用点号路径各段 kebab 后以下划线连接（如 `popupConfig.placement` → `props_popup-config_placement`）。
  2. 条目自身 `desc` 字段。
  3. 留空（不要编造）。
- section 前缀：`Props→props`、`Slots→slots`、`Events→events`、`Methods→methods`。
- 保留原始「版本」列，不臆测缺失版本号。

### 3.3 读取文档示例
对目标组件，遍历 `v4/src/views/<组件>/` 各场景目录：
- `CodeExample.vue` 的 `#tip` 说明与 `ApiLink` 的 `prop` 用于理解设计意图、确认属性名。
- `DemoN.vue` 是可用代码，按功能归类（尺寸、状态、图标、加载、路由、多选、远程搜索……）写进「关键用法模式」。
- `config` 场景为配置式写法（`options` / `v-bind`），`base` 场景为模板式写法，两者都保留。
- 同名场景存在多个 Demo 时合并到一节，用 `Demo1-3` 之类概括（仅内部理解，不写进成品）。

### 3.4 整合输出 references/<组件>.md
结构固定（模板见第 4 节）：frontmatter → 标题 → 硬性约束说明 → 最小示例 → 关键用法模式 → `## API` + 3.2 生成的完整表格 → 已知差异（如有）。

**禁止写入的内容**：
- 不要写 `（来源：`xxx/DemoN.vue`）` 之类来源标注，标题直接写 `### 1. 尺寸`。
- 不要写 `## 文档源码位置` 章节。
- 不要写「文中以「来源：...」标注」等描述性文字。

### 3.5 输出 SKILL.md / README.md
按第 4 节模板生成；`description` 必须列出覆盖组件与不适用范围。

## 4. 成品文件模板

### 4.1 SKILL.md
```yaml
---
name: vxe-ui-v4
description: 基于 vxe-pc-ui 4.x（Vue 3）编写组件代码，当前覆盖 button（含 button-group）、link、select（含 option、optgroup）三个组件。当用户要求使用 vxe-button / vxe-link / vxe-select 创建或修改按钮、文字链接、下拉选择框（含多选、远程搜索、分组、配置式 options）时使用。不适用于 Vue 2 / vxe 3.x、vxe-table / vxe-grid / vxe-gantt 等其他库，也不适用于本技能未列出的组件。
---
```
正文依次包含：`## 工作流程`（定位组件→加载文档→核对版本→生成代码→自检）、`### API 白名单（强制）`（Props/Methods/Events/Slots 只用表中列出的，禁止猜测或操作 DOM）、`### 核心原则`、`## 安装与导入`（全局注册 / 按需引入 / CDN kebab-case）、`## 全局约定`（命名、类型、版本锁定、图标）、`## 常见误用` 表格、`## References` 三列表（组件名｜文件｜何时读取）、`## 数据来源与扩展`。

### 4.2 README.md
标题 + 组件清单表（组件｜说明｜参考文件）+ `## 使用方式` + `## 数据来源` + `## 已知差异与说明`。

### 4.3 references/<组件>.md
```yaml
---
name: vxe-button
description: 生成或修改基于 vxe-pc-ui 的 Vue 3 按钮代码。当用户要求使用 vxe-button / vxe-button-group 创建按钮、按钮组、下拉按钮、带图标/加载/禁用/权限码状态的按钮，或调整 mode、status、size、trigger、router-link 等属性时使用。不适用于表格单元格内的操作按钮列配置。
---
```
正文：
1. `# vxe-button 按钮（含 vxe-button-group）` + 命名约定/易混点提示（如 `type` vs `mode`）。
2. `## 最小示例`：一个最简可运行 Demo。
3. `## 关键用法模式`：`### 1. 尺寸` … 每节一个功能点，代码块为官方示例改写，正文说明属性取值与语义。
4. `## API`：3.2 生成的完整表格，子组件按 `### vxe-<子组件> Props/Slots/Events/Methods` 依次排列。
5. `## 已知差异`（可选）：API 表与示例不一致处（如示例用到 API 表未列的事件）。

## 5. 全局写作约定

- 模板中一律 kebab-case（`<vxe-button>`、`prefix-icon`），SFC 中 camelCase 有效；CDN 场景必须 kebab-case。
- API 表路径：`.` 表示对象嵌套，`[]` 表示数组项（如 `options[].content`）。
- 类型从 `vxe-pc-ui` 导入：`VxeXxxProps`、`VxeXxxEvents.Click`、`VxeXxxInstance`、`VxeXxxPropTypes.Options`、`VxeXxxPropTypes.RemoteConfig` 等，避免无必要的 `any`。
- `status` 值域 `primary/success/info/warning/error`（危险语义用 `error` 不用 `danger`）；`size` 值域 `xlarge/large/default/medium/small/mini`。
- 图标用 `vxe-icon-*` 前缀。
- v4 依赖锁定 `vxe-pc-ui ~4.21.31`、Vue 3.5.16；用 `~` 不用 `^`。
- API 表即白名单：未列出的 API 禁止猜测、禁止套用其他组件、禁止操作 DOM；示例与 API 表冲突时以示例为准并在「已知差异」标注。
