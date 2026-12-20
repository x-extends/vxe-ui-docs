<template>
  <div>
    <CodeLight path="checkbox/group/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="复选组">
          <div>演示 <ApiLink name="checkbox" /> 的复选组</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="checkbox/group/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="只读状态">
          <div>通过 <ApiLink name="checkbox" prop="readonly" /> 开启只读状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="checkbox/group/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="禁用状态">
          <div>通过 <ApiLink name="checkbox" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
