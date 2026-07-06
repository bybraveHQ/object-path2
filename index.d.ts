export interface Options {
  includeInheritedProps?: boolean | undefined;
}

export type Path = Array<number | string> | number | string;

export interface ObjectPathStatic {
  /**
   * Binds an object so path methods can be called without passing it again.
   */
  <T extends object>(object: T): ObjectPathBound<T>;

  /**
   * Deletes a member from an object or array.
   */
  del(object: object, path: Path): { [key: string]: any };

  /**
   * Tests path existence.
   */
  has(object: object, path: Path): boolean;

  /**
   * Gets a path from an object.
   */
  get(object: object, path: Path): any;
  get<TResult>(object: object, path: Path, defaultValue: TResult): TResult;

  /**
   * Sets a path to a value.
   * @return Any existing value on the path, if any.
   */
  set<TResult = any>(
    object: object,
    path: Path,
    value: TResult,
    doNotReplace?: boolean,
  ): TResult | undefined;

  /**
   * Creates (if the path isn't an array) and pushes the values to it.
   */
  push(object: object, path: Path, ...items: any[]): void;

  /**
   * Gets the first non-undefined property.
   */
  coalesce<TResult>(object: object, paths: Path | Path[], defaultValue: TResult): TResult;
  coalesce<TResult = any>(
    object: object,
    paths: Path | Path[],
    defaultValue?: TResult,
  ): TResult | undefined;

  /**
   * Empties a path. Arrays are set to length 0, objects have all elements deleted,
   * strings are set to empty, numbers to 0, everything else is set to null.
   */
  empty(object: object, path: Path): any;

  /**
   * Sets a value if it doesn't exist, does nothing if it does.
   */
  ensureExists<TResult>(object: object, path: Path, defaultValue: TResult): TResult;
  ensureExists<TResult = any>(
    object: object,
    path: Path,
    defaultValue?: TResult,
  ): TResult | undefined;

  /**
   * Inserts an item in an array path.
   */
  insert(object: object, path: Path, value: any, at?: number): void;
}

export interface ObjectPathBound<T extends object> {
  del(path: Path): { [key: string]: any };
  has(path: Path): boolean;
  get(path: Path): any;
  get<TResult>(path: Path, defaultValue: TResult): TResult;
  set<TResult = any>(path: Path, value: TResult, doNotReplace?: boolean): TResult | undefined;
  push(path: Path, ...items: any[]): void;
  coalesce<TResult>(paths: Path | Path[], defaultValue: TResult): TResult;
  coalesce<TResult = any>(paths: Path | Path[], defaultValue?: TResult): TResult | undefined;
  empty(path: Path): any;
  ensureExists<TResult>(path: Path, defaultValue: TResult): TResult;
  ensureExists<TResult = any>(path: Path, defaultValue?: TResult): TResult | undefined;
  insert(path: Path, value: any, at?: number): void;
}

declare const objectPath: ObjectPathStatic & {
  withInheritedProps: ObjectPathStatic;
  create(options?: Options): ObjectPathStatic;
};

export default objectPath;

export const del: ObjectPathStatic['del'];
export const has: ObjectPathStatic['has'];
export const get: ObjectPathStatic['get'];
export const set: ObjectPathStatic['set'];
export const push: ObjectPathStatic['push'];
export const insert: ObjectPathStatic['insert'];
export const empty: ObjectPathStatic['empty'];
export const coalesce: ObjectPathStatic['coalesce'];
export const ensureExists: ObjectPathStatic['ensureExists'];
export const create: (options?: Options) => ObjectPathStatic;
export const withInheritedProps: ObjectPathStatic;
