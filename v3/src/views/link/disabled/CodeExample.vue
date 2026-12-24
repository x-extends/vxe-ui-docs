<template>
  <div>
    <CodeLight path="link/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkDisabled')">
          <div>通过 <ApiLink name="link" prop="disabled" /> 禁用链接，禁用后不可点击</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
