<template>
  <div>
    <CodeLight path="calendar/menu/loading/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="加载中">
          <div>通过 <ApiLink name="calendar" prop="menu-config" />.<ApiLink name="calendar" prop="options" />.<ApiLink name="calendar" prop="loading" /> 来配置是否加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
