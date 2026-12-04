// Kit 3 still serves these Kit 2 modules, but no longer ships their types.
declare module '$app/environment' {
  export const browser: boolean;
  export const building: boolean;
  export const dev: boolean;
  export const version: string;
}

declare module '@sveltejs/kit' {
  export type Handle = import('@sveltejs/kit/hooks').Handle;
}
