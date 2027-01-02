import type { Arguments, Argv } from "yargs";

import { commonArgs, type Extract } from "../../commonArgs.ts";
import { addFoursquareClientOptions } from "../../services/4sq.ts";

export const command = "merge <mergerId> <mergeeId> [Options]";
export const description = "merge venues";

export function builder<T>(yargs: Argv<T>) {
  return addFoursquareClientOptions(yargs)
    .positional("mergerId", {
      type: "string",
      demandOption: true,
    })
    .positional("mergeeId", {
      type: "string",
      demandOption: true,
    })
    .options({ exec: commonArgs.exec });
}

export async function handler({
  foursquareClient,
  mergerId,
  mergeeId,
  exec,
}: Arguments<Extract<ReturnType<typeof builder>>>) {
  if (!exec) {
    const merger = (await foursquareClient.getVenue({ venueId: mergerId })).venue;
    const mergee = (await foursquareClient.getVenue({ venueId: mergeeId })).venue;
    console.log(`If you like to merge ${merger.name} with ${mergee.name}. try --exec`);
    return;
  }

  const result = await foursquareClient.mergeVenue({ mergerId, mergeeId });
  console.log(`venue ${result.name} is flagged(${result.flags.count})`);
}
