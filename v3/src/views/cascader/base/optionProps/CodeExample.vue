<template>
  <div>
    <CodeLight path="cascader/base/optionProps/Demo1">
      <template #tip>
        <!--自定义字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderBaseOptionProps')">
          <div>通过指定 <ApiLink name="cascader" prop="option-props" /> 自定义字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
