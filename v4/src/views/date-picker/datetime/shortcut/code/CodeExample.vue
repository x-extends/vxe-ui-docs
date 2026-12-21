<template>
  <div>
    <CodeLight path="date-picker/datetime/shortcut/code/Demo1">
      <template #tip>
        <!--内置 Code-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeShortcutCode')">
          <div>通过 <ApiLink name="date-picker" prop="shortcut-config" />.<ApiLink name="date-picker" prop="options" /> 配置快捷按钮</div>
        </vxe-tip>
        <!--快捷按钮指令-->
        <vxe-tip status="success" :title="$t('app.compTips.datePickerDatetimeShortcutCodeD12')">
          <div>通过 <ApiLink name="date-picker" prop="code" /> 可以使用内置功能，也可以通过 <vxe-link status="primary" :router-link="{name: 'GlobalCommandsDatePickerBase'}">自定义快捷按钮指令</vxe-link> 自定义 code</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
