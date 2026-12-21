<template>
  <div>
    <CodeLight path="date-picker/datetime/parseMethod/Demo1">
      <template #tip>
        <!--自定义解析-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeParseMethod')">
          <div>在某些特定的场景，需要同时支持手动输入多种特定格式时，可以通过 <ApiLink name="date-picker" prop="parse-input-method" /> 来重写解析逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
