<template>
  <div>
    <CodeLight path="table-select/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectBaseSize')">
          <div>通过 <ApiLink name="table-select" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
