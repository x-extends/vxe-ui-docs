<template>
  <div>
    <CodeLight path="date-range-picker/date/valueType/Demo1">
      <template #tip>
        <!--绑定值类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDateValueType')">
          <div>绑定值，绑定的2个值用逗号分隔</div>
        </vxe-tip>
        <!--字符串类型-->
        <vxe-tip status="error" :title="$t('app.compTips.dateRangePickerDateValueTypeD12')">
          <div>默认是根据绑定值自动识别，如果需要固定类型，通过 <ApiLink name="date-range-picker" prop="value-type" />='string' 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/date/valueType/Demo2">
      <template #tip>
        <!--数组类型-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDateValueTypeD21')">
          <div>数组类型，绑定的2个值放数组中</div>
        </vxe-tip>
        <!--数组类型-->
        <vxe-tip status="error" :title="$t('app.compTips.dateRangePickerDateValueTypeD22')">
          <div>默认是根据绑定值自动识别，如果需要固定类型，通过 <ApiLink name="date-range-picker" prop="value-type" />='array' 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/date/valueType/Demo3">
      <template #tip>
        <!--数据格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDateValueTypeD31')">
          <div>数据格式，支持同时绑定2个字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
