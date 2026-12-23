// Modern GT Lite: the single pack currency coin.
// Texture: kubejs/assets/kubejs/textures/item/mgt_coin.png (16x16)
StartupEvents.registry('item', event => {
  event.create('mgt_coin')
    .displayName('MGT Coin')
    .maxStackSize(64)
    .tooltip('§7The currency of Modern GT Lite')
})
 
