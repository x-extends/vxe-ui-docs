<template>
  <div>
    <CodeLight path="gantt/toolbar/template/buttons/Demo1">
      <template #tip>
        <!--自定义左侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttToolbarTemplateButtons')">
          <div>通过插槽完全自定义工具栏左侧内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
