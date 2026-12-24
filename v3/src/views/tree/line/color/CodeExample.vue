<template>
  <div>
    <CodeLight path="tree/line/color/Demo1">
      <template #tip>
        <!--线颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeLineColor')">
          <div>通过 <ApiLink name="tree" prop="show-line" /> 开启连接线后，通过 css 变量来全局设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/line/color/Demo2">
      <template #tip>
        <!--线颜色配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeLineColorD21')">
          <div>还可以通过 <ApiLink name="tree" prop="line-config" />.<ApiLink name="tree" prop="lineColor" /> 来设置连接线颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
