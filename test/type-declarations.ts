import objectPath, {
  get,
  set,
  has,
  del,
  push,
  insert,
  empty,
  coalesce,
  ensureExists,
  create,
  withInheritedProps,
  type Path,
  type Options,
} from '../index';

const obj = { a: { b: { c: 1 } }, list: [1, 2, 3] };

// default export: static methods + overloads
const v: number = objectPath.get(obj, 'a.b.c', 0);
const anyVal: any = objectPath.get(obj, ['a', 'b', 'c']);
const prev = objectPath.set(obj, 'a.b.c', 2);
const exists: boolean = objectPath.has(obj, 'a.b.c');
objectPath.del(obj, 'a.b.c');
objectPath.push(obj, 'list', 4, 5);
objectPath.insert(obj, 'list', 0, 0);
objectPath.empty(obj, 'a');
const first: string = objectPath.coalesce(obj, ['x', 'a.b.c'], 'default');
const ensured: number = objectPath.ensureExists(obj, 'a.b.c', 7);

// named exports mirror the static methods
const v2: number = get(obj, 'a.b.c', 0);
set(obj, 'a.b.c', 3);
const exists2: boolean = has(obj, 'a.b.c');
del(obj, 'a.b.c');
push(obj, 'list', 6);
insert(obj, 'list', 9, 1);
empty(obj, 'list');
const c2: string = coalesce(obj, ['x'], 'y');
const e2: number = ensureExists(obj, 'a.b.c', 1);

// bound mode
const bound = objectPath(obj);
const bv: number = bound.get('a.b.c', 0);
bound.set('a.b.c', 4);
const bh: boolean = bound.has('a.b.c');

// create / withInheritedProps
const opts: Options = { includeInheritedProps: true };
const instance = create(opts);
instance.get(obj, 'a.b.c');
withInheritedProps.get(obj, 'a.b.c');

// Path type
const p: Path = ['a', 0, 'b'];
objectPath.get(obj, p);

void v;
void anyVal;
void prev;
void exists;
void first;
void ensured;
void v2;
void exists2;
void c2;
void e2;
void bv;
void bh;
void instance;
