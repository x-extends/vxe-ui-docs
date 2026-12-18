<template>
  <div>
    <CodeLight path="gantt/base/data/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="数据格式">
          <div>支持字符串日期、Date 类型、Number 时间戳</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/data/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="Date 类型">
          <div>日期字段使用 Date 类型，组件会按 taskConfig 中配置的日期格式解析</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/data/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="Number 时间戳">
          <div>日期字段使用 Number 时间戳，组件会按 taskConfig 中配置的日期格式解析</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
