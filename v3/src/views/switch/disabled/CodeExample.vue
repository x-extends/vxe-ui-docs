<template>
  <div>
    <CodeLight path="switch/disabled/Demo1">
      <template #tip>
        <!--禁用状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchDisabled')">
          <div>通过 <ApiLink name="switch" prop="disabled" /> 设置禁用，禁用后不能点击切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
