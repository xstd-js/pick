/**
 * From `GInput`, pick a set of properties whose keys are in the union `GKey`
 */
export function pick<GInput, GKey extends keyof GInput>(
  input: GInput,
  keys: Iterable<GKey>,
): Pick<GInput, GKey> {
  const output: object = {};
  for (const key of keys) {
    Reflect.set(output, key, Reflect.get(input as any, key));
  }
  return output as Pick<GInput, GKey>;

  // alternative implementation
  // return Object.fromEntries(
  //   Array.from(keys, (key: GKey): [GKey, unknown] => {
  //     return [key, Reflect.get(input as any, key)];
  //   }),
  // ) as Pick<GInput, GKey>;
}
