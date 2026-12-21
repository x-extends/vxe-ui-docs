<template>
  <div>
    <CodeLight path="backtop/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopSize')">
          <div>通过 <ApiLink name="backtop" prop="size" /> 设置尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
