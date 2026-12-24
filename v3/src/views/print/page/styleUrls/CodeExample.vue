<template>
  <div>
    <CodeLight path="print/page/styleUrls/Demo1">
      <template #tip>
        <!--引入样式文件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageStyleUrls')">
          <div>通过 <ApiLink name="print" prop="style-urls" /> 来引入样式文件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
