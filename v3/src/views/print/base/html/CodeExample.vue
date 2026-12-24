<template>
  <div>
    <CodeLight path="print/base/html/Demo1">
      <template #tip>
        <!--打印 HTML-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printBaseHtml')">
          <div>演示 <ApiLink name="print" /> 的打印 Html 标签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
