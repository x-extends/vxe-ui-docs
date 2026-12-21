<template>
  <div>
    <CodeLight path="card/shadow/Demo1">
      <template #tip>
        <!--边框阴影-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardShadow')">
          <div>通过 <ApiLink name="card" prop="shadow" /> 设置边框阴影</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
