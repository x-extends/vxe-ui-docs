<template>
  <div>
    <CodeLight path="gantt/base/columns/Demo1">
      <template #tip>
        <!--列配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseColumns')">
          <div>表格列 <ApiLink name="gantt" prop="columns" /> 和数据 <ApiLink name="gantt" prop="data" /> 都是双向同步，改变对应的属性即可更新</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/columns/Demo2">
      <template #tip>
        <!--增加、删除列配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseColumnsD21')">
          <div>动态向 <ApiLink name="gantt" prop="columns" /> 中增加或删除列配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
