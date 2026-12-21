<template>
  <div>
    <CodeLight path="date-picker/date/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateSize')">
          <div>通过 <ApiLink name="date-picker" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
