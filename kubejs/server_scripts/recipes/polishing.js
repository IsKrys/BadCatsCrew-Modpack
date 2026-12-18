// priority: 10
/**
 * @file Recipe additions for Polishing with the Grindstone (Sully's Mod).
 */
ServerEvents.recipes(event => {
  const ID_PREFIX = 'valhelsia:polishing/';

  const polish = (output, input) => {
    event.custom({
      type: 'sullysmod:grindstone_polishing',
      experience: 1,
      ingredients: [InputItem.of(input).ingredient.toJson()],
      result: OutputItem.of(output).item.toJson(),
    }).id(`${ID_PREFIX}grindstone/${OutputItem.of(output).item.id.replace(':','/')}_from_${InputItem.of(input).ingredient.first.id.replace(':', '_')}`);
  };

  [
    'sullysmod:grindstone_polishing/polished_jade_from_jade_ore',
    'sullysmod:grindstone_polishing/polished_jade_from_rough_jade',
    'sullysmod:grindstone_polishing/polished_jade_from_deepslate_jade_ore',
  ].forEach((recipeID) => event.remove({id: recipeID}));

  polish('sullysmod:polished_jade', 'sullysmod:rough_jade');
});
