<template>
  <div>
    <CodeLight path="date-picker/date/autoClose/Demo1">
      <template #tip>
        <!--自动关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDateAutoClose')">
          <div>通过设置 <ApiLink name="date-picker" prop="auto-close" /> 日期面板是否自动关闭，关闭后可以通过点击确认按钮关闭日期面板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/date/autoClose/Demo2">
      <template #tip>
        <!--同时显示清除按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDateAutoCloseD21')">
          <div>通过 <ApiLink name="date-picker" prop="auto-close" /> 设置同时显示清除按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
