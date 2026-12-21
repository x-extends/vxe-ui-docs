<template>
  <div>
    <CodeLight path="gantt/scrollbar/useScrollbar/fluentOverlay/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="悬浮滚动条">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="fluent-overlay" /> 是否启用悬浮叠加滚动条，默认细线，鼠标悬浮上去滑块变宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scrollbar/useScrollbar/fluentOverlay/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="配合自动隐藏">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="fluentOverlay" /> 启用悬浮叠加滚动条，并结合 <ApiLink name="gantt" prop="autoHide" /> 实现自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
