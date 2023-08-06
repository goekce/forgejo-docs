import { giteaApi, Release } from 'gitea-js';
const api = giteaApi('https://codeberg.org', {});

let _releases: Release[];

/** Fetch a list of the latest Forgejo releases from Codeberg using the Forgejo API. */
export const fetchReleases = async () => {
	if (!_releases) {
		const response = await api.repos.repoListReleases('forgejo', 'forgejo');
		_releases = response.data;
	}
	return _releases;
};

/** Get the latest Forgejo release from Codeberg using the Forgejo API. */
export const getLatestRelease = async () => {
	const releases = await fetchReleases();
	return releases[0];
};
