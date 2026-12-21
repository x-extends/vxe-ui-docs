<template>
  <div>
    <CodeLight path="button/dropdown/options/Demo1">
      <template #tip>
        <!--下拉按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonDropdownOptions')">
          <div>通过 <ApiLink name="button" prop="options" /> 设置选项配置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo2">
      <template #tip>
        <!--文本模式下拉按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownOptionsD21')">
          <div>通过 <ApiLink name="button" prop="options" /> 设置选项配置，通过 <ApiLink name="button" prop="mode" /> 设置显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo3">
      <template #tip>
        <!--不显示下拉图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownOptionsD31')">
          <div>通过 <ApiLink name="button" prop="show-dropdown-icon" /> 设置是否显示下拉按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo4">
      <template #tip>
        <!--自定义下拉图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonDropdownOptionsD41')">
          <div>通过 <ApiLink name="button" prop="dropdown-open-icon" />、<ApiLink name="button" prop="dropdown-close-icon" /> 自定义下拉图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
