<template>
  <div>
    <CodeLight path="space/wrap/Demo1">
      <template #tip>
        <!--自动换行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.spaceWrap')">
          <div>通过 <ApiLink name="space" prop="wrap" /> 设置自动换行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
