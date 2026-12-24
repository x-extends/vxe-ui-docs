<template>
  <div>
    <CodeLight path="table-select/base/optionProps/Demo1">
      <template #tip>
        <!--自定义字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectBaseOptionProps')">
          <div>通过指定 <ApiLink name="table-select" prop="option-props" /> 自定义字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
