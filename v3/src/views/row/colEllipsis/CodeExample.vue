<template>
  <div>
    <CodeLight path="row/colEllipsis/Demo1">
      <template #tip>
        <!--溢出隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rowColEllipsis')">
          <div>演示 <ApiLink name="row" /> 的溢出隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
