<template>
  <div>
    <CodeLight path="gantt/scrollbar/useScrollbar/autoHide/Demo1">
      <template #tip>
        <!--自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScrollbarUseScrollbarAutoHide')">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="autoHide" /> 设置滚动条自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
