<template>
  <div>
    <CodeLight path="gantt/editTemplate/input/Demo1">
      <template #tip>
        <!--input 原生-输入框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditTemplateInput')">
          <div>在编辑插槽中使用原生 <code>input</code> 渲染输入框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
