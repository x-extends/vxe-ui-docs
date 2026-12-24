<template>
  <div>
    <CodeLight path="tree/scrollbar/useScrollbar/position/Demo1">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollbarUseScrollbarPosition')">
          <div>通过 <ApiLink name="tree" prop="scrollbar-config" />.<ApiLink name="tree" prop="yConfig" />.<ApiLink name="tree" prop="position" /> 设置纵向滚动条的显示位置（left/right），示例中通过单选按钮动态切换</div>
          <div>开启 <ApiLink name="tree" prop="scrollbar-config" />.<ApiLink name="tree" prop="padding" /> 后，滚动区域会预留出滚动条的边距，内容不会与滚动条重叠，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
