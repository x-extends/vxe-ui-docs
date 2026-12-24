<template>
  <div>
    <CodeLight path="tree/scrollbar/useScrollbar/autoHide/Demo1">
      <template #tip>
        <!--自动隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollbarUseScrollbarAutoHide')">
          <div>开启 <ApiLink name="tree" prop="scrollbar-config" />.<ApiLink name="tree" prop="autoHide" /> 后，滚动条会在不悬浮时自动隐藏，鼠标悬浮到树上时再显示，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
