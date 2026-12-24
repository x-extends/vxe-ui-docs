<template>
  <div>
    <CodeLight path="switch/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchBase')">
          <div>通过 <ApiLink name="switch" prop="model-value" /> 绑定开关值，点击开关即可切换状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="switch/base/Demo2">
      <template #tip>
        <!--只读状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.switchBaseD21')">
          <div>通过 <ApiLink name="switch" prop="readonly" /> 设置只读，只显示文字内容且不能切换</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="switch/base/Demo3">
      <template #tip>
        <!--开关事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.switchBaseD31')">
          <div>点击开关会触发 <ApiLink name="switch" prop="change" /> 事件，示例中切换后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
