<template>
  <div>
    <CodeLight path="print/base/img/Demo1">
      <template #tip>
        <!--打印图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printBaseImg')">
          <div>演示 <ApiLink name="print" /> 的打印图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
