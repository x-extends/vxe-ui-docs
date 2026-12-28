<template>
  <div>
    <CodeLight path="select/config/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigClearable')">
          <div>演示 <ApiLink name="select" /> 的可清除，通过 <ApiLink name="select" prop="clearable" /> 开启后，鼠标悬停在输入框上时才会显示清除按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
