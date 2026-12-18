<template>
  <div>
    <div>
      <vxe-button content="自定义前缀">
        <template #prefix>
          <i class="vxe-icon-add"></i>
        </template>
      </vxe-button>
      <vxe-button content="自定义后缀">
        <template #suffix>
          <i class="vxe-icon-delete"></i>
        </template>
      </vxe-button>
    </div>
    <div style="margin-top: 16px;">
      <vxe-button mode="text" status="primary" content="文本按钮前缀">
        <template #prefix>
          <i class="vxe-icon-print"></i>
        </template>
      </vxe-button>
      <vxe-button mode="text" status="success" content="文本按钮后缀">
        <template #suffix>
          <i class="vxe-icon-search"></i>
        </template>
      </vxe-button>
    </div>
  </div>
</template>
