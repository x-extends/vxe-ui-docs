<template>
  <div>
    <CodeLight path="radio/disabled/Demo1">
      <template #tip>
        <!--禁用状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioDisabled')">
          <div>通过 <ApiLink name="radio" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
