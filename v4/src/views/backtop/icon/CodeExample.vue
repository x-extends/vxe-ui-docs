<template>
  <div>
    <CodeLight path="backtop/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopIcon')">
          <div>通过 <ApiLink name="backtop" prop="icon" /> 自定义按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
