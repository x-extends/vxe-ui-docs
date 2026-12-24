<template>
  <div>
    <CodeLight>
      <template #tip>
        <!--打印-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printGlobalPrint')">
          <div>提供全局调用方法，可直接调用 VxeUI.print 打印指定内容</div>
        </vxe-tip>
        <!--调用打印-->
        <vxe-tip status="success" :title="$t('app.compTips.printGlobalPrintD12')">
          <div>调用打印：VxeUI.print({})</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
