<template>
  <div>
    <CodeLight path="gantt/editTemplate/select/Demo1">
      <template #tip>
        <!--select 原生-下拉框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditTemplateSelect')">
          <div>在编辑插槽中使用原生 <code>select</code> 渲染下拉框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
