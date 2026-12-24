<template>
  <div>
    <CodeLight path="gantt/base/data/Demo1">
      <template #tip>
        <!--数据格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseData')">
          <div>支持字符串日期、Date 类型、Number 时间戳</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/data/Demo2">
      <template #tip>
        <!--Date 类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseDataD21')">
          <div>日期字段使用 Date 类型，组件会按 taskConfig 中配置的日期格式解析</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/data/Demo3">
      <template #tip>
        <!--Number 时间戳-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseDataD31')">
          <div>日期字段使用 Number 时间戳，组件会按 taskConfig 中配置的日期格式解析</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
