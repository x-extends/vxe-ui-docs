<template>
  <div>
    <CodeLight path="gantt/editTemplate/vxe-select/Demo1">
      <template #tip>
        <!--VxeSelect 下拉选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditTemplateVxeSelect')">
          <div>查看 <ApiLink name="select" redirect /> 文档 API，支持流畅的加载大数据量选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/editTemplate/vxe-select/Demo2">
      <template #tip>
        <!--下拉分组选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttEditTemplateVxeSelectD21')">
          <div>在编辑插槽中使用 <ApiLink name="select" redirect /> 组件实现下拉分组选项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/editTemplate/vxe-select/Demo3">
      <template #tip>
        <!--下拉大数据量选项-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttEditTemplateVxeSelectD31')">
          <div>在编辑插槽中使用 <ApiLink name="select" redirect /> 组件实现大数据量下拉选项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
