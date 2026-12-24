<template>
  <div>
    <CodeLight path="input/editable/Demo1">
      <template #tip>
        <!--不可编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputEditable')">
          <div>通过 <ApiLink name="input" prop="editable" />=false 设置为不可编辑，该模式下会保持输入框当不可输入</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
