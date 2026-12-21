<template>
  <div>
    <CodeLight path="button/group/Demo1">
      <template #tip>
        <!--按钮组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonGroup')">
          <div>通过 <ApiLink name="button-group" prop="mode" /> 设置显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/group/Demo2">
      <template #tip>
        <!--圆角按钮组-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonGroupD21')">
          <div>通过 <ApiLink name="button-group" prop="round" /> 开启圆角样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/group/Demo3">
      <template #tip>
        <!--配置式按钮组-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonGroupD31')">
          <div>通过 <ApiLink name="button-group" prop="options" /> 配置按钮组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
