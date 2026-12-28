<template>
  <div>
    <CodeLight path="select/base/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseClearable')">
          <div>通过 <ApiLink name="select" prop="clearable" /> 开启可清除状态，鼠标悬停在输入框上时才会显示清除按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
