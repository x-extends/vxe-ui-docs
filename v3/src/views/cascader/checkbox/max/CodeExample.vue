<template>
  <div>
    <CodeLight path="cascader/checkbox/max/Demo1">
      <template #tip>
        <!--最大可选数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderCheckboxMax')">
          <div>通过 <ApiLink name="cascader" prop="max" /> 限制最大可选数量，超出时提示并保留前 max 项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
