<template>
  <div>
    <CodeLight path="gantt/scrollbar/useScrollbar/fluentOverlay/Demo1">
      <template #tip>
        <!--悬浮滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScrollbarUseScrollbarFluentOverlay')">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="fluent-overlay" /> 是否启用悬浮叠加滚动条，默认细线，鼠标悬浮上去滑块变宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scrollbar/useScrollbar/fluentOverlay/Demo2">
      <template #tip>
        <!--配合自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScrollbarUseScrollbarFluentOverlayD21')">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="fluentOverlay" /> 启用悬浮叠加滚动条，并结合 <ApiLink name="gantt" prop="autoHide" /> 实现自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
