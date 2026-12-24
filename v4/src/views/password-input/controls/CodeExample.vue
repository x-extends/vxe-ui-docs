<template>
  <div>
    <CodeLight path="password-input/controls/Demo1">
      <template #tip>
        <!--控制按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.passwordInputControls')">
          <div>默认显示控制按钮，可以通过 <ApiLink name="password-input" prop="controls" /> 来隐藏控制按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
