// priority: 10
/**
 * @file Custom Pressing recipes for Ad Astra Compressor (Valhelsia 6 Lite).
 * Ad Astra's native plate compressing & hammering recipes are preserved since Create and Immersive Engineering were removed.
 */
ServerEvents.recipes(event => {
  const ID_PREFIX = 'valhelsia:pressing/';

  const compressor = (output, input) => {
    event.custom({
      type: 'ad_astra:compressing',
      ingredient: Item.of(input).toJson(),
      result: {
        id: OutputItem.of(output).item.id,
        count: OutputItem.of(output).item.count
      },
      energy: 20,
      cookingtime: 200
    }).id(`${ID_PREFIX}ad_astra_compressing/${OutputItem.of(output).item.id.replace(':', '/')}_from_${InputItem.of(input).ingredient.first.id.replace(':', '_')}`);
  };

  // Dark Utilities
  compressor('darkutils:blank_plate', '#darkutils:dark_stones');

});
