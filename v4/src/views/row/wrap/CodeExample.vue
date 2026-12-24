<template>
  <div>
    <CodeLight path="row/wrap/Demo1">
      <template #tip>
        <!--自动换行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rowWrap')">
          <div>通过 <ApiLink name="row" prop="wrap" /> 设置内容超出自动换行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
