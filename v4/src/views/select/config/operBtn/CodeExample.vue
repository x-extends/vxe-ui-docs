<template>
  <div>
    <CodeLight path="select/config/operBtn/Demo1">
      <template #tip>
        <!--操作按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigOperBtn')">
          <div>通过 <ApiLink name="select" prop="show-checked-button" /> 启用全选按钮、<ApiLink name="select" prop="show-clear-button" /> 清除按钮、<ApiLink name="select" prop="show-close-button" /> 关闭按钮等</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/operBtn/Demo2">
      <template #tip>
        <!--自动关闭-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectConfigOperBtnD21')">
          <div>通过 <ApiLink name="select" prop="checked-closable" />, <ApiLink name="select" prop="clear-closable" /> 设置点击操作按钮后自动关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
