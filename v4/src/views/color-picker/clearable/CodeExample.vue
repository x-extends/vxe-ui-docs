<template>
  <div>
    <CodeLight path="color-picker/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.colorPickerClearable')">
          <div>通过 <ApiLink name="color-picker" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
