<template>
  <div>
    <CodeLight path="date-range-picker/date/autoClose/Demo1">
      <template #tip>
        <!--自动关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDateAutoClose')">
          <div>通过设置 <ApiLink name="date-range-picker" prop="auto-close" /> 日期面板是否自动关闭，关闭后可以通过点击确认按钮关闭日期面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
