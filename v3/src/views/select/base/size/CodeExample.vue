<template>
  <div>
    <CodeLight path="select/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseSize')">
          <div>通过 <ApiLink name="select" prop="size" /> 设置尺寸</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.selectBaseSizeD12')">
          <div>需要注意，value 值不能包含逗号，逗号属于分割值</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Tab | 切换到上一个 |
            | Shift Tab | 切换到下一个 |
            | Arrow Up ↑ | 展开下拉面板、如果已展开则移动到上一个选项 |
            | Arrow Down ↓ | 展开下拉面板、如果已展开则移动到下一个选项 |
            | Enter | 如果未选择值，则展开下拉面板；如果已展开下拉面板，则选中选项 |
            | Esc | 关闭下拉面板 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
