<template>
  <div>
    <CodeLight path="input/readonly/Demo1">
      <template #tip>
        <!--查看模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputReadonly')">
          <div>通过 <ApiLink name="input" prop="readonly" /> 设置为只读查看模式，该模式下会渲染成文本</div>
        </vxe-tip>
        <!--兼容性提示-->
        <vxe-tip status="error" :title="$t('app.compTips.inputReadonlyD12')">
          <div>对于历史旧版本如果使用 <ApiLink name="input" prop="readonly" /> 来设置为不可编辑模式时，建议使用新参数 <ApiLink name="input" prop="editable" /> 替换，也可以通过全局参数 setConfig({ inputReadonly: 'obsolete' }) 来兼容已废弃的旧版本代码</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
