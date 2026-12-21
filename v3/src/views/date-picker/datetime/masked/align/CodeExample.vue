<template>
  <div>
    <CodeLight path="date-picker/datetime/masked/align/Demo1">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeMaskedAlign')">
          <div>通过 <ApiLink name="date-picker" prop="masked-config" />.<ApiLink name="date-picker" prop="align" /> 来设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
