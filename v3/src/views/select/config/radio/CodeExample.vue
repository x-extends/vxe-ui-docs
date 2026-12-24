<template>
  <div>
    <CodeLight path="select/config/radio/Demo1">
      <template #tip>
        <!--单选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigRadio')">
          <div>通过 <ApiLink name="select" prop="show-checkbox" />显示单选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
