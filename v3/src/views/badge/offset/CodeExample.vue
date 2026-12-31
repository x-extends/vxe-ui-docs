<template>
  <div>
    <CodeLight path="badge/offset/Demo1">
      <template #tip>
        <!--徽标偏移-->
        <vxe-tip status="primary" :title="$t('app.compMenu.badgeOffset')">
          <div>通过 <ApiLink name="badge" prop="offset" /> 设置徽标偏移量，支持 [x, y] 或 { x, y } 格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
