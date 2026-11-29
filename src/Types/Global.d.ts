/**
 * VORTEX runtime hooks shared between the Baileys fork and the host bot.
 * The host application sets this flag on Node's global object.
 * `__redxGhostActiveFlag` is kept as a legacy alias so existing bots that
 * set the old Redx flag keep working unchanged.
 */
declare global {
  // eslint-disable-next-line no-var
  var __vortexGhostActiveFlag: boolean | undefined
  // eslint-disable-next-line no-var
  var __redxGhostActiveFlag: boolean | undefined
}

export {}
