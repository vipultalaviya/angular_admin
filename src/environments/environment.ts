// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev env which uses `env.ts`, but if you do
// `ng build --env=prod` then `env.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `angular-cli.json`.

export const environment = {
    env: 'local',
    production: false,
    api: 'http://api.riha.dev/admin/',
    sentry_dsn: 'https://7bb825783d3645bea086b0556db72135@sentry.io/154489'
};
