<template>
  <div>
    <CodeLight path="date-range-picker/datetime/defVal/Demo1">
      <template #tip>
        <!--面板的默认日期-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dateRangePickerDatetimeDefVal')">
          <div>打开面板时，默认是自适应已选时间或当前时间，也可以通过 <ApiLink name="date-range-picker" prop="default-date" /> 和 <ApiLink name="date-range-picker" prop="default-time" /> 分别自定义设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/defVal/Demo2">
      <template #tip>
        <!--面板默认时间值-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeDefValD21')">
          <div>演示 <ApiLink name="date-range-picker" /> 的面板默认时间值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/defVal/Demo3">
      <template #tip>
        <!--面板默认日期和时间值-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeDefValD31')">
          <div>演示 <ApiLink name="date-range-picker" /> 的面板默认日期和时间值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/defVal/Demo4">
      <template #tip>
        <!--默认时间-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeDefValD41')">
          <div>字符串类型逗号分隔，分别设置面板不同的默认时间</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.dateRangePickerDatetimeDefValD42')">
          <div>需要注意结束时间必须大于或等于开始时间，否则将会出现错误</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="date-range-picker/datetime/defVal/Demo5">
      <template #tip>
        <!--默认时间-->
        <vxe-tip status="primary" :title="$t('app.compTips.dateRangePickerDatetimeDefValD51')">
          <div>数组类型逗号，分别设置面板不同的默认时间</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.dateRangePickerDatetimeDefValD52')">
          <div>需要注意结束时间必须大于或等于开始时间，否则将会出现错误</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
