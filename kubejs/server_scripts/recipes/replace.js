// priority: 90
//   __   ___   _    _  _ ___ _    ___ ___   _        __
//   \ \ / /_\ | |  | || | __| |  / __|_ _| /_\      / /
//    \ V / _ \| |__| __ | _|| |__\__ \| | / _ \    / _ \
//     \_/_/ \_\____|_||_|___|____|___/___/_/ \_\   \___/
//

/**
 * @file Recipe input / output replacements for Valhelsia 6.
 * 
 * Contains several convenience functions for frequently used replacement approaches.
 * The majority of the recipe changes in this script are to convert recipe inputs to
 * use tags instead of specific items, or adjusting the output where we have a prefered mod to use.
 * 
 * @copyright Valhelsia Inc 2024
 */

/**
 * Recipe Replacement Event Handler
 */
ServerEvents.recipes(event => {

  // ----- Convenience Functions -----
  // Replace inputs and outputs across all recipes that use the given ingredient / item.
  const replaceInput = (from, to) => {event.replaceInput({}, from, to)};
  const replaceOutput = (from, to) => {event.replaceOutput({}, from, to)};

  // Replace inputs / outputs by recipe ID.
  const replaceInputID = (recipeID, from, to) => {event.replaceInput({id: recipeID}, from, to)};
  const replaceOutputID = (recipeID, from, to) => {event.replaceOutput({id: recipeID}, from, to)};

  // Replace inputs / outputs by recipe type.
  const replaceInputType = (recipeType, from, to) => {event.replaceInput({type: recipeType}, from, to)};
  const replaceOutputType = (recipeType, from, to) => {event.replaceOutput({type: recipeType}, from, to)};

  // ----- Fixes -----
  replaceOutputID('enlightened_end:regleam_iridescent_bismuth_sheets', 'enlightened_end:dazzling_bismuth_sheets', 'enlightened_end:iridescent_bismuth_sheets');
  replaceInputID('minecraft:beacon', 'enlightened_end:xenon_gas', '#forge:obsidian');
  replaceInputID('minecraft:ender_chest', 'enlightened_end:malachite', '#forge:obsidian');

  // ----- Compatibility -----
  // Use tags instead of items for all dye colours.
  COLORS.forEach((color) => replaceInput(`minecraft:${color}_dye`, `#forge:dyes/${color}`));

  // Ingot Compatibility
  replaceInput('ad_astra:calorite_ingot', '#forge:ingots/calorite');
  replaceInput('ad_astra:desh_ingot', '#forge:ingots/desh');
  replaceInput('ad_astra:steel_ingot', '#forge:ingots/steel');
  replaceInput('forbidden_arcanus:deorum_ingot', '#forge:ingots/deorum');
  replaceInput('forbidden_arcanus:obsidian_ingot', '#forge:ingots/obsidian');

  // Plate Compatibility
  replaceInput('ad_astra:calorite_plate', '#forge:plates/calorite');
  replaceInput('ad_astra:desh_plate', '#forge:plates/desh');
  replaceInput('ad_astra:steel_plate', '#forge:plates/steel');

  // Nugget Compatibility

  // Raw Material Compatibility

  // Dust Compatibility
  replaceInput('mekanism:dust_obsidian', '#forge:dusts/obsidian');

  // Storage Block Compatibility

  // Fish Bones Compatibility
  replaceInput('alexsmobs:fish_bones', '#forge:bones/fish');
  replaceInput('aquaculture:fish_bones', '#forge:bones/fish');
  
  // Cheese Compatibility
  replaceInput('ad_astra:cheese', '#valhelsia:cheese');
  //replaceInput('brewinandchewin:flaxen_cheese_wedge', '#valhelsia:cheese');

  // Electron Tube Compatibility

  // Flour Compatibility

  // Rope Unification
  replaceInput('farmersdelight:rope', '#valhelsia:ropes');
  replaceInput('supplementaries:rope', '#valhelsia:ropes');

  // Rose Quartz Compatibility
  replaceInput('biomesoplenty:rose_quartz_shard', '#valhelsia:rose_quartz');
  //replaceInput('cave_enhancements:rose_quartz', '#valhelsia:rose_quartz');

  // Ender Pearl Compatibility (for Enderman Overhaul pearls)
  replaceInput('minecraft:ender_pearl', '#forge:ender_pearls');

  // Stick / Rod Compatibility
  event.replaceInput({output:'#minecraft:arrows'}, 'minecraft:stick', '#forge:rods/wooden');
  //replaceInputID([
    // TODO: Check which other recipes need sticks changed to use tags.
  //], 'minecraft:stick', '#forge:rods/wooden');


  replaceInputID('minecraft:blast_furnace', 'minecraft:furnace', '#valhelsia:furnaces');
  
  // ----- Output Unification -----

  // Note: Priority for metals is Create > Mekanism > Immersive Engineering > Darker Depths

  // Nuggets

  // Ingots

  // Raw Ore
  replaceOutput('mekanism:raw_uranium', 'alexscaves:uranium');

  // Storage Blocks
  replaceOutput('mekanism:block_raw_uranium', 'alexscaves:block_of_uranium');
  replaceOutput('mekanism:block_charcoal', 'quark:charcoal_block');

  // Misc
  replaceOutput('farmersdelight:rope', 'supplementaries:rope');

  // ----- Gameplay Changes / Fixes -----
  // No idea why this is replacing a bunch of things that *aren't* in the '#forge:chests' tag.
  //replaceInput('#forge:chests', '#forge:chests/wooden'); // Prevent using Personal Chests and similar in chest recipes.
  replaceInputID('waystones:warp_dust', 'minecraft:ender_pearl', '#forge:dusts/ender_pearl');
  replaceInputID('mekanism:ingot_uranium', 'alexscaves:uranium_shard', 'mekanism:nugget_uranium');
  replaceInputID('mekanism:processing/uranium/ingot/from_nuggets', 'alexscaves:uranium_shard', 'mekanism:nugget_uranium');
  replaceInputID('ars_nouveau:warp_scroll', 'minecraft:lapis_lazuli', '#forge:dusts/warp'); // Now even warpier!
});
