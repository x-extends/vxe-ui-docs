<template>
  <div>
    <CodeLight path="radio/button/Demo1">
      <template #tip>
        <!--单选按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioButton')">
          <div>演示 <ApiLink name="radio" /> 的单选按钮</div>
        </vxe-tip>
        <!--重要提示-->
        <vxe-tip status="error" :title="$t('app.compTips.radioButtonD12')">
          <div>参数 <ApiLink name="radio-button" prop="label" /> 已不建议使用，最新版本统一 <ApiLink name="radio-button" prop="checked-value" /></div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Tab | 切换到上一个 |
            | Shift + Tab | 切换到下一个 |
            | Arrow Up ↑ | 如果在分组内则移动到上一个选项 |
            | Arrow Left ← | 如果在分组内则移动到上一个选项 |
            | Arrow Down ↓ | 如果在分组内则移动到下一个选项 |
            | Arrow Right → | 如果在分组内则移动到下一个选项 |
            | Spacebar | 按下勾选 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="radio/button/Demo2">
      <template #tip>
        <!--使用垂直布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.radioButtonD21')">
          <div>演示 <ApiLink name="radio" /> 的使用垂直布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
