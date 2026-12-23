<template>
  <div>
    <CodeLight path="list/scrollbar/useScrollbar/position/Demo1">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollbarUseScrollbarPosition')">
          <div>通过 <ApiLink name="list" prop="scrollbar-config" />.<ApiLink name="list" prop="xConfig" />.<ApiLink name="list" prop="position" /> 设置横向滚动条的显示位置（top/bottom），通过 <ApiLink name="list" prop="scrollbar-config" />.<ApiLink name="list" prop="yConfig" />.<ApiLink name="list" prop="position" /> 设置纵向滚动条的显示位置（left/right），示例中通过单选按钮动态切换</div>
          <div>开启 <ApiLink name="list" prop="scrollbar-config" />.<ApiLink name="list" prop="padding" /> 后，滚动区域会预留出滚动条的边距，内容不会与滚动条重叠，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
