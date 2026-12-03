import { sanityFetch } from '@sanity/sveltekit/live';
import { buildingsQuery } from '#lib/sanity/queries.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
  return sanityFetch(event, { query: buildingsQuery });
};
