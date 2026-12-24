<template>
  <div>
    <CodeLight path="print/page/image/Demo1">
      <template #tip>
        <!--批量打印图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageImage')">
          <div>演示 <ApiLink name="print" /> 的分页打印多张图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
