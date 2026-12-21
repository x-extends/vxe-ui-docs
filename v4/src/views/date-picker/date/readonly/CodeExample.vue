<template>
  <div>
    <CodeLight path="date-picker/date/readonly/Demo1">
      <template #tip>
        <!--查看模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateReadonly')">
          <div>通过设置 <ApiLink name="date-picker" prop="readonly" /> 设置为查看模式，显示为文本</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
