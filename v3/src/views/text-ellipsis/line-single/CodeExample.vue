<template>
  <div>
    <CodeLight path="text-ellipsis/line-single/Demo1">
      <template #tip>
        <!--单行溢出省略-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textEllipsisIconLineSingle')">
          <div>演示 <ApiLink name="text-ellipsis" /> 的单行文字溢出</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
