<template>
  <div>
    <CodeLight path="select/config/badge/Demo1">
      <template #tip>
        <!--显示徽标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigBadge')">
          <div>通过 <ApiLink name="select" prop="show-badge" /> 和 <ApiLink name="select" prop="badge-config" />.<ApiLink name="select" prop="count" /> 显示徽标数值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/badge/Demo2">
      <template #tip>
        <!--显示文本-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectConfigBadgeD21')">
          <div>通过 <ApiLink name="select" prop="badge-config" />.<ApiLink name="select" prop="text" /> 显示文本</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/badge/Demo3">
      <template #tip>
        <!--显示小圆点-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectConfigBadgeD31')">
          <div>通过 <ApiLink name="select" prop="badge-config" />.<ApiLink name="select" prop="dot" /> 显示小圆点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
