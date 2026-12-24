<template>
  <div>
    <CodeLight path="gantt/scrollbar/useScrollbar/scrollbar/Demo1">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScrollbarUseScrollbarScrollbar')">
          <div>默认是使用原生滚动条，可以通过 <ApiLink name="gantt" prop="use-scrollbar" /> 使用虚拟滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scrollbar/useScrollbar/scrollbar/Demo2">
      <template #tip>
        <!--使用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScrollbarUseScrollbarScrollbarD21')">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="visible" /> 来禁用滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
