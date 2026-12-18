// priority: 10
/**
 * @file Entity loot table injection / replacement (Valhelsia 6 Lite).
 */
ServerEvents.entityLootTables(event => {
  // Minecraft - Husk
  event.modifyEntity('minecraft:husk', table => {
    table.addPool(pool => {
      pool.rolls = 1;
      pool.addItem('mekanism:ingot_tin');
      pool.killedByPlayer();
      pool.randomChanceWithLooting(0.11, 0.02);
    });
  });

  // Minecraft - Ravager
  event.modifyEntity('minecraft:ravager', table => {
    table.addPool(pool => {
      pool.rolls = 1;
      pool.addItem('quark:ravager_hide');
    });
  });

  // Quark - Wraith
  event.modifyEntity('quark:wraith', table => {
    table.addPool(pool => {
      pool.rolls = 1;
      pool.addItem('mekanism:ingot_lead');
      pool.killedByPlayer();
      pool.randomChanceWithLooting(0.11, 0.02);
    });
  });
});
