<template>
  <div>
    <CodeLight path="badge/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeIcon')">
          <div>通过默认插槽自定义徽章内容，示例中嵌入图标，徽标数量通过 <ApiLink name="badge" prop="count" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="badge/icon/Demo2">
      <template #tip>
        <!--徽标图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.badgeIconD21')">
          <div>通过 <ApiLink name="badge" prop="icon" /> 设置徽标显示的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
