<template>
  <div>
    <CodeLight path="badge/showZero/Demo1">
      <template #tip>
        <!--显示零值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeShowZero')">
          <div>通过 <ApiLink name="badge" prop="show-zero" /> 设置数量为 0 时是否显示徽标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
