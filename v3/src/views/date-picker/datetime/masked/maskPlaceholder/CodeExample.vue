<template>
  <div>
    <CodeLight path="date-picker/datetime/masked/maskPlaceholder/Demo1">
      <template #tip>
        <!--自定义占位符-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeMaskedMaskPlaceholder')">
          <div>通过 <ApiLink name="date-picker" prop="masked-config" />.<ApiLink name="date-picker" prop="maskPlaceholder" /> 来自定义掩码占位符</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
