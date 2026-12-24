<template>
  <div>
    <CodeLight path="tree/base/leveling/Demo1">
      <template #tip>
        <!--平级结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseLeveling')">
          <div>支持自动转换带有父子层级字段的平级列表数据，例如 <ApiLink name="tree" prop="title-field" />、<ApiLink name="tree" prop="key-field" />、<ApiLink name="tree" prop="parent-field" />。只需要设置 transform 就可以开启自动转换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
