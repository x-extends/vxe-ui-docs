<template>
  <div>
    <CodeLight path="date-picker/datetime/masked/isArrow/Demo1">
      <template #tip>
        <!--方向键操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.datePickerDatetimeMaskedIsArrow')">
          <div>通过 <ApiLink name="date-picker" prop="masked-config" />.<ApiLink name="date-picker" prop="isArrow" /> 来启用方向键操作，对于全键盘操作时该功能将非常适用</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Arrow Up ↑ | 当前选择的值递增 |
            | Arrow Down ↓ | 向左移动数值输入区间 |
            | Arrow Left ← | 当前选择的值递减 |
            | Arrow Right → | 向右移动数值输入区间 |
            | Enter | 按回车确认输入 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="date-picker/datetime/masked/isArrow/Demo2">
      <template #tip>
        <!--关闭日期面板-->
        <vxe-tip status="primary" :title="$t('app.compTips.datePickerDatetimeMaskedIsArrowD21')">
          <div>还可以通过 <ApiLink name="date-picker" prop="popup-config" />.<ApiLink name="date-picker" prop="enabled" /> 来关闭日期面板，也可以全局设置启用和关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
