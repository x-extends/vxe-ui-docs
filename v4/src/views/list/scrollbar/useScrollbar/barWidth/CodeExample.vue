<template>
  <div>
    <CodeLight path="list/scrollbar/useScrollbar/barWidth/Demo1">
      <template #tip>
        <!--滚动条宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollbarUseScrollbarBarWidth')">
          <div>通过 <ApiLink name="list" prop="scrollbar-config" />.<ApiLink name="list" prop="width" /> 设置纵向滚动条的厚度，通过 height 设置横向滚动条的厚度，示例中通过滑块动态调整滚动条厚度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
