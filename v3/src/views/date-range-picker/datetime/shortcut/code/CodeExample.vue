<template>
  <div>
    <CodeLight path="date-range-picker/datetime/shortcut/code/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="快捷按钮">
          <div>通过 <ApiLink name="date-range-picker" prop="shortcut-config" />.<ApiLink name="date-range-picker" prop="options" /> 配置快捷按钮</div>
        </vxe-tip>
        <vxe-tip status="success" title="快捷按钮指令">
          <div>通过 <ApiLink name="date-range-picker" prop="code" /> 可以使用内置功能，也可以通过 <vxe-link status="primary" :router-link="{name: 'GlobalCommandsDateRangePickerBase'}">自定义快捷按钮指令</vxe-link> 自定义 code</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
