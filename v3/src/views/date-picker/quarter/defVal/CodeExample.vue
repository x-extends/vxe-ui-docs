<template>
  <div>
    <CodeLight path="date-picker/quarter/defVal/Demo1">
      <template #tip>
        <!--面板的默认日期-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerQuarterDefVal')">
          <div>打开面板时，默认是自适应已选时间或当前时间，也可以通过 <ApiLink name="date-picker" prop="default-date" /> 自定义设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
