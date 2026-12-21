<template>
  <div>
    <CodeLight path="checkbox/button/Demo1">
      <template #tip>
        <!--复选按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxButton')">
          <div>演示 <ApiLink name="checkbox-button" /> 的复选按钮</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Tab | 切换到上一个 |
            | Shift + Tab | 切换到下一个 |
            | Spacebar | 按下勾选 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="checkbox/button/Demo2">
      <template #tip>
        <!--使用垂直布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.checkboxButtonD21')">
          <div>通过 <ApiLink name="checkbox-group" prop="vertical" /> 开启垂直布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
