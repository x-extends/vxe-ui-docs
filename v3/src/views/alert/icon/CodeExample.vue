<template>
  <div>
    <CodeLight path="alert/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.alertIcon')">
          <div>通过 <ApiLink name="alert" prop="show-icon" /> 配合 status 显示对应状态的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="alert/icon/Demo2">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.alertIconD21')">
          <div>通过 <ApiLink name="alert" prop="icon" /> 自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
