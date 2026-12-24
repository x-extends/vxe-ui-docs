<template>
  <div>
    <CodeLight path="scrollbar/fluentOverlay/Demo1">
      <template #tip>
        <!--悬浮滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarFluentOverlay')">
          <div>通过 <ApiLink name="scrollbar" prop="fluent-overlay" /> 是否启用悬浮叠加滚动条，默认细线，鼠标悬浮上去滑块变宽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="scrollbar/fluentOverlay/Demo2">
      <template #tip>
        <!--配合自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compTips.scrollbarFluentOverlayD21')">
          <div>通过 <ApiLink name="scrollbar" prop="fluent-overlay" /> 设置配合自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
