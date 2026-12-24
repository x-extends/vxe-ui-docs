<template>
  <div>
    <CodeLight path="select/base/max/Demo1">
      <template #tip>
        <!--限制最大数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectBaseMax')">
          <div>通过 <ApiLink name="select" prop="max" /> 设置最大值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
