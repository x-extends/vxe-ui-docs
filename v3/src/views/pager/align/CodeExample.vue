<template>
  <div>
    <CodeLight path="pager/align/Demo1">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pagerAlign')">
          <div>通过 <ApiLink name="pager" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Arrow Up ↑ | 如果在当前页输入框内则向上翻页 |
            | Arrow Down ↓ | 如果在当前页输入框内则向下翻页 |
            | Tab | 切换到上一个 |
            | Shift + Tab | 切换到下一个 |
            | Spacebar | 按下点击 |
            | Enter | 点击 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="pager/align/Demo2">
      <template #tip>
        <!--居中对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerAlignD21')">
          <div>通过 <ApiLink name="pager" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pager/align/Demo3">
      <template #tip>
        <!--右对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.pagerAlignD31')">
          <div>通过 <ApiLink name="pager" prop="align" /> 设置对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
