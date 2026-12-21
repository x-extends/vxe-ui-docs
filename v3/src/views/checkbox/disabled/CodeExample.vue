<template>
  <div>
    <CodeLight path="checkbox/disabled/Demo1">
      <template #tip>
        <!--禁用状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxDisabled')">
          <div>通过 <ApiLink name="checkbox" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
