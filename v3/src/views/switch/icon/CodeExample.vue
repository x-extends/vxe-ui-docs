<template>
  <div>
    <CodeLight path="switch/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchIcon')">
          <div>通过 <ApiLink name="switch" prop="open-icon" /> 和 <ApiLink name="switch" prop="close-icon" /> 自定义打开和关闭状态的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="switch/icon/Demo2">
      <template #tip>
        <!--滑块图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.switchIconD21')">
          <div>通过 <ApiLink name="switch" prop="open-active-icon" /> 和 <ApiLink name="switch" prop="close-active-icon" /> 自定义打开和关闭状态下滑块上显示的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
