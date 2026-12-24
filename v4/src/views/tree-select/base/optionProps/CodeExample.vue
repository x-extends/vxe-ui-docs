<template>
  <div>
    <CodeLight path="tree-select/base/optionProps/Demo1">
      <template #tip>
        <!--自定义字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectBaseOptionProps')">
          <div>通过指定 <ApiLink name="tree-select" prop="option-props" /> 自定义字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
