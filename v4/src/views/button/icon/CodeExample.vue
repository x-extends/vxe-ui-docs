<template>
  <div>
    <CodeLight path="button/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonIcon')">
          <div>图标参数 <ApiLink name="button" prop="icon" /> 是 prefix-icon 的简写</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo2">
      <template #tip>
        <!--文本按钮的前后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonIconD21')">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="prefix-icon" /> 设置前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo3">
      <template #tip>
        <!--普通按钮的前后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonIconD31')">
          <div>通过 <ApiLink name="button" prop="prefix-icon" /> 设置前缀图标，通过 <ApiLink name="button" prop="suffix-icon" /> 设置后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo4">
      <template #tip>
        <!--前后缀插槽-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonIconD41')">
          <div>通过 prefix、suffix 插槽自定义前后缀内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
