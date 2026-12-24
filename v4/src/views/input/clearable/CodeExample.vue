<template>
  <div>
    <CodeLight path="input/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputClearable')">
          <div>通过 <ApiLink name="input" prop="clearable" /> 设置为当有值时，是否在右侧显示清除按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
