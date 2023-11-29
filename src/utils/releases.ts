import { getCollection, type CollectionEntry } from 'astro:content';

import { giteaApi, type Release } from 'gitea-js';
const api = giteaApi('https://codeberg.org', {});

let _releases: Release[];
let _releaseBlogPosts: CollectionEntry<'blog'>[];

const semverRegex = /^v(\d+)\.(\d+)\./;

class ReleaseVersion {
	readonly release?: Release;
	readonly major: number;
	readonly minor: number;

	constructor(release?: Release) {
		this.release = release;
		const [_, major, minor] = semverRegex.exec(release?.tag_name || 'v0.0.') || [];

		this.major = parseInt(major);
		this.minor = parseInt(minor);
	}

	lowerThan(other: ReleaseVersion) {
		return this.major < other.major || (this.major == other.major && this.minor < other.minor);
	}
}

const _latestReleases = {
	stable: new ReleaseVersion(),
	oldstable: new ReleaseVersion(),
	experimental: new ReleaseVersion(),
};

/** Fetch a list of the latest Forgejo releases from Codeberg using the Forgejo API. */
export const fetchReleases = async () => {
	await ensureReleasesCached();
	return _releases;
};
async function ensureReleasesCached() {
	if (_releases) {
		return;
	}
	const response = await api.repos.repoListReleases('forgejo', 'forgejo');
	_releases = response.data;

	_releases.forEach((release) => {
		const rv = new ReleaseVersion(release);

		if (release.draft || release.prerelease) {
			if (_latestReleases.experimental.lowerThan(rv)) {
				_latestReleases.experimental = rv;
			}
			return;
		}
		// console.log(release.tag_name);

		if (_latestReleases.stable.lowerThan(rv)) {
			_latestReleases.oldstable = _latestReleases.stable;

			_latestReleases.stable = rv;
		} else if (_latestReleases.oldstable.lowerThan(rv)) {
			_latestReleases.oldstable = rv;
		}
	});
	if (_latestReleases.experimental.lowerThan(_latestReleases.stable)) {
		// discared experimental if older than stable
		// _latestReleases.experimental = new ReleaseVersion();
	}
}

/** Get the latest Forgejo release from Codeberg using the Forgejo API. */
export const getLatestRelease = async () => {
	await ensureReleasesCached();
	const release = _latestReleases.stable.release;
	if (!release) {
		throw new Error('no stable release!');
	}
	return release;
};

export const releaseStatus = async (release: Release) => {
	await ensureReleasesCached();
	if (release.name == _latestReleases.stable.release?.name) {
		return 'stable';
	}
	if (release.name == _latestReleases.oldstable.release?.name) {
		return 'oldstable';
	}
	if (release.name == _latestReleases.experimental.release?.name) {
		return 'experimental';
	}
	return '';
};

/** Get the blog post for a release, if there is one. */
export const getReleaseBlogPost = async (version: string) => {
	if (!_releaseBlogPosts) {
		_releaseBlogPosts = await getCollection('blog', ({ data }) => data.release);
	}
	return _releaseBlogPosts.find(({ data }) => data.release == version);
};
