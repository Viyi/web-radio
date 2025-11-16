import { query } from '$app/server';

export const getPosts = query(async () => {
	return 'hey boss';
});
