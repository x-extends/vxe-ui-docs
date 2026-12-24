<template>
  <div>
    <CodeLight path="textarea/readonly/Demo1">
      <template #tip>
        <!--查看模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textareaReadonly')">
          <div>通过 <ApiLink name="textarea" prop="readonly" /> 设置为只读查看模式，该模式下会渲染成文本，默认情况下是自适应高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/readonly/Demo2">
      <template #tip>
        <!--指定行高-->
        <vxe-tip status="primary" :title="$t('app.compTips.textareaReadonlyD21')">
          <div>通过 <ApiLink name="textarea" prop="auto-size" /> 设置指定行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
