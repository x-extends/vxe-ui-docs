# 生成组件库 skill 规则

> 可以直接生成 vxe 系组件库 skill 技能包

## 知识库目录

本文件引用的知识库与官网仓库资料统一在此列出，正文不再重复绝对路径。

| 资料 | 路径 | 用途 |
| --- | --- | --- |
| 组件库 skill 规则生成 | `../../knowledge/组件库 skill 规则生成组件库 skill 规则生成.md` | 用于生成 vxe v4|v3 系组件库 skill 技能包 |

## 生成目录

生成目录：当前库名 vxe-ui-【v4|v3】

```text
skill
└─ vxe-ui-v4/
   ├─ SKILL.md
   ├─ README.md
   └─ references/
      ├─ tree.md
      ├─ list.md
      ├─ ...
└─ vxe-ui-v3/
   ├─ SKILL.md
   ├─ README.md
   └─ references/
      ├─ table.md
      ├─ grid.md
      ├─ ...
```

## 生成步骤

- 根据指定的组件或者全量组件，从官网抓取对应的 api
- 然后根据当前项目对应的版本目录 v4|v3/views/* 里面读取组件示例代码
- 整合官网 api 和当前组件库的示例代码，输出到 skill 目录中


