<template>
  <div>
    <CodeLight path="print/page/footer/Demo1">
      <template #tip>
        <!--页尾/页码-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageFooter')">
          <div>显示页码</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="print/page/footer/Demo2">
      <template #tip>
        <!--自定义页尾-->
        <vxe-tip status="primary" :title="$t('app.compTips.printPageFooterD21')">
          <div>通过自定义插槽实现页尾，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
