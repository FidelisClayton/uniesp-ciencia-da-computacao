// .astro components re-exported from TypeScript barrels (mdx.ts); the props are checked in the .astro file itself.
declare module '*.astro' {
  const Component: (props: Record<string, unknown>) => unknown;
  export default Component;
}
