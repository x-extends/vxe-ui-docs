<template>
  <div>
    <CodeLight path="pulldown/placement/Demo1">
      <template #tip>
        <!--固定方向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownPlacement')">
          <div>通过 <ApiLink name="pulldown" prop="placement" /> 固定下拉面板的展示方向，支持 top、bottom，未设置时根据容器位置自动计算，示例中分别演示了上方与下方固定展开</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
