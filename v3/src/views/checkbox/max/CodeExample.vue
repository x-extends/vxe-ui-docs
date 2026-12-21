<template>
  <div>
    <CodeLight path="checkbox/max/Demo1">
      <template #tip>
        <!--限制最大数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxMax')">
          <div>通过 <ApiLink name="checkbox-group" prop="max" /> 限制最大选择数量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
