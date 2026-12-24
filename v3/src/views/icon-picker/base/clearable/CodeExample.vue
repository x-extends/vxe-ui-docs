<template>
  <div>
    <CodeLight path="icon-picker/base/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseClearable')">
          <div>通过 <ApiLink name="icon-picker" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
