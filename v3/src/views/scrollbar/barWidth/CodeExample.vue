<template>
  <div>
    <CodeLight path="scrollbar/barWidth/Demo1">
      <template #tip>
        <!--滚动条宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarBarWidth')">
          <div>通过 <ApiLink name="scrollbar" prop="x-config" />.<ApiLink name="scrollbar" prop="height" /> 和<ApiLink name="scrollbar" prop="y-config" />.<ApiLink name="scrollbar" prop="width" /> 设置任意一个都会同步滚动条宽度和高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="scrollbar/barWidth/Demo2">
      <template #tip>
        <!--滚动条宽度-->
        <vxe-tip status="primary" :title="$t('app.compTips.scrollbarBarWidthD21')">
          <div>通过 <ApiLink name="scrollbar" prop="x-config" />.<ApiLink name="scrollbar" prop="height" /> 和<ApiLink name="scrollbar" prop="y-config" />.<ApiLink name="scrollbar" prop="width" /> 单独设置滚动条宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
