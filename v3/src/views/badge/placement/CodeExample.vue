<template>
  <div>
    <CodeLight path="badge/placement/Demo1">
      <template #tip>
        <!--徽标位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgePlacement')">
          <div>通过 <ApiLink name="badge" prop="placement" /> 设置徽标的位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
