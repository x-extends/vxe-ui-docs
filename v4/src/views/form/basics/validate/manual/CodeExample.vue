<template>
  <div>
    <CodeLight path="form/basics/validate/manual/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="手动调用校验">
          <div>通过调用 <ApiLink name="form" prop="validate" /> 方法手动校验，校验失败会返回错误字段信息，校验成功则不返回值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/validate/manual/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="带边框样式">
          <div>通过 <ApiLink name="form" prop="border" /> 开启边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
