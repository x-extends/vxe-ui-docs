<template>
  <div>
    <CodeLight path="tree/scrollbar/useScrollbar/fluentOverlay/Demo1">
      <template #tip>
        <!--悬浮滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollbarUseScrollbarFluentOverlay')">
          <div>开启 <ApiLink name="tree" prop="scrollbar-config" />.<ApiLink name="tree" prop="fluent-overlay" /> 后会使用悬浮叠加滚动条，默认显示为细线，鼠标悬浮到滚动条上时滑块变宽，示例中通过开关动态切换自动隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/scrollbar/useScrollbar/fluentOverlay/Demo2">
      <template #tip>
        <!--配合自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeScrollbarUseScrollbarFluentOverlayD21')">
          <div>在悬浮叠加滚动条的基础上开启 <ApiLink name="tree" prop="scrollbar-config" />.<ApiLink name="tree" prop="autoHide" /> 后，滚动条会在不悬浮时自动隐藏，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
