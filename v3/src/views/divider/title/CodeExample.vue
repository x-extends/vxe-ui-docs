<template>
  <div>
    <CodeLight path="divider/title/Demo1">
      <template #tip>
        <!--显示标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dividerTitle')">
          <div>通过 <ApiLink name="divider" prop="title-content" /> 来显示标题，标题文本显示在分割线中间</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="divider/title/Demo2">
      <template #tip>
        <!--标题对齐-->
        <vxe-tip status="primary" :title="$t('app.compTips.dividerTitleD21')">
          <div>通过 <ApiLink name="divider" prop="title-content" /> 显示标题，再通过 <ApiLink name="divider" prop="title-align" /> 设置标题对齐方式，示例中演示了 left、center、right 三种对齐效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
