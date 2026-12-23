<template>
  <div>
    <CodeLight path="form/basics/format/Demo1">
      <template #tip>
        <!--格式化内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsFormat')">
          <div>局部自定义 <ApiLink name="form-item" prop="formatter" /> 格式化内容</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.formBasicsFormatD12')">
          <div><ApiLink name="form-item" prop="formatter" /> 只会在指定的 <ApiLink name="form-item" prop="field" /> 值发生改变时触发格式化，如果想要多字段关联变化请使用 自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/format/Demo2" :extra-imports="['./demo2.format.ts']">
      <template #tip>
        <!--全局格式化-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsFormatD21')">
          <div>全局格式化内容，使用 <ApiLink name="form-item" prop="formatter" /> 添加格式函数，会在渲染的时候自动调用</div>
        </vxe-tip>
        <!--统一格式化处理-->
        <vxe-tip status="success" :title="$t('app.compTips.formBasicsFormatD22')">
          <div>用于实现业务中统一的格式化处理，这对于很多场景非常有用，减少很多不必要的重复代码</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
