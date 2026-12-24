<template>
  <div>
    <CodeLight path="space/gap/Demo1">
      <template #tip>
        <!--自定义间距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.spaceGap')">
          <div>通过 <ApiLink name="space" prop="gap" /> 自定义间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
