<template>
  <div>
    <CodeLight path="icon-picker/base/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseDisabled')">
          <div>通过 <ApiLink name="icon-picker" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
