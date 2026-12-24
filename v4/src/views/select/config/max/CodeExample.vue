<template>
  <div>
    <CodeLight path="select/config/max/Demo1">
      <template #tip>
        <!--限制最大数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigMax')">
          <div>演示 <ApiLink name="select" /> 的限制多选的最大选择数量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
