<template>
  <div>
    <CodeLight path="gantt/validate/field/Demo1">
      <template #tip>
        <!--多关联字段校验规则-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttValidateField')">
          <div>当一个控件有多个绑定值或者一个控件与多个控件值存在关联时，可以通过 <ApiLink name="gantt" prop="editRules" />.<ApiLink name="gantt" prop="field" /> 给每个规则指定对应的字段来校验复杂多字段场景</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
