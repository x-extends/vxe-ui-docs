<template>
  <div>
    <CodeLight path="print/page/margin/Demo1">
      <template #tip>
        <!--设置边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageMargin')">
          <div>通过设置 <ApiLink name="print" prop="page-style" />.<ApiLink name="print" prop="margin" /> 设置打印的页面边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/margin/Demo2">
      <template #tip>
        <!--设置头部和页尾高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.printPageMarginD21')">
          <div>通过设置 <ApiLink name="print" prop="page-style" />.<ApiLink name="print" prop="header" />.<ApiLink name="print" prop="height" /> 设置打印的页面头部高度、<ApiLink name="print" prop="page-style" />.<ApiLink name="print" prop="footer" />.<ApiLink name="print" prop="height" /> 设置打印的页面尾部高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
