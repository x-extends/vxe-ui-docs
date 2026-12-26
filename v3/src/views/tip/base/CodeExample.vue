<template>
  <div>
    <CodeLight path="tip/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tipBase')">
          <div>用于在页面中显示各种提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tip/base/Demo2">
      <template #tip>
        <!--设置内容-->
        <vxe-tip status="primary" :title="$t('app.compTips.tipBaseD21')">
          <div>通过 <ApiLink name="tip" prop="content" /> 设置提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
