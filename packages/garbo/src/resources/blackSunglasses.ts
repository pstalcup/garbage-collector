import { Outfit } from "grimoire-kolmafia";
import { Item, toItem } from "kolmafia";
import { have } from "libram";

/**
 * @returns Owned equipment that shortens Everything Looks effects
 */
export function everythingLooksEquipment(): Item[] {
  // toItem, not $item, so mafia builds that predate the item don't throw
  const sunglasses = toItem("black sunglasses");
  return sunglasses !== Item.none && have(sunglasses) ? [sunglasses] : [];
}

/**
 * Wear gear that shortens Everything Looks effects, if an accessory slot is still free
 * @param outfit Outfit for a fight that grants an Everything Looks effect
 */
export function equipEverythingLooksEquipment(outfit: Outfit): void {
  for (const item of everythingLooksEquipment()) outfit.equip(item);
}
