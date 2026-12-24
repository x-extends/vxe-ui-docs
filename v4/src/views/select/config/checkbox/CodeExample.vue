<template>
  <div>
    <CodeLight path="select/config/checkbox/Demo1">
      <template #tip>
        <!--复选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigCheckbox')">
          <div>通过 <ApiLink name="select" prop="show-checkbox" />显示复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
