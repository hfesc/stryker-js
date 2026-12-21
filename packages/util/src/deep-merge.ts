export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends Record<string, any> ? DeepPartial<T[P]> : T[P];
};

/**
 *
 * @param defaults
 * @param overrides
 */
export function deepMerge<T>(defaults: T, overrides: DeepPartial<T>): void {
  const target = defaults as Record<string, unknown>;
  const source = overrides as Record<string, unknown>;
  Object.keys(source)
    .filter((key) => key !== '__proto__')
    .forEach((key) => {
      const defaultValue = target[key];
      const overrideValue = source[key];
      if (overrideValue !== undefined) {
        if (
          defaultValue === undefined ||
          typeof defaultValue !== 'object' ||
          typeof overrideValue !== 'object' ||
          Array.isArray(defaultValue)
        ) {
          target[key] = overrideValue;
        } else {
          deepMerge(
            defaultValue as Record<string, unknown>,
            overrideValue as DeepPartial<Record<string, unknown>>,
          );
        }
      }
    });
}
