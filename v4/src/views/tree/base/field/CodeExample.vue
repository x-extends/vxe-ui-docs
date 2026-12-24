<template>
  <div>
    <CodeLight path="tree/base/field/Demo1">
      <template #tip>
        <!--自定义字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseField')">
          <div>可以通过 <ApiLink name="tree" prop="key-field" />、<ApiLink name="tree" prop="title-field" />、<ApiLink name="tree" prop="parent-field" /> 来自定义字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
