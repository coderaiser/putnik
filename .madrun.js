import {run, cutEnv} from 'madrun';

const env = {
    SUPERTAPE_PROGRESS_BAR_MIN: 10,
    TIMEOUT: 60_000,
    NODE_OPTIONS: '--disable-warning=ExperimentalWarning',
};

export default {
    'lint': () => 'redlint fix && putout .',
    'lint:ai': () => 'ningen client common server bin test',
    'fresh:lint': () => run('lint', '--fresh'),
    'lint:fresh': () => run('lint', '--fresh'),
    'fix:lint': () => run('lint', '--fix'),
    'fix:lint:ai': () => run('lint:ai', '--fix'),
    'test': () => [env, `tape 'lib/**/*.spec.js' 'lib/**/test/*.js' 'plugins/**/*/test/*.js' 'plugins/**/*.spec.js'`],
    'test:e2e': () => [env, `tape 'test/*.js'`],
    'watch:test': async () => [env, await run('watcher', `"${await cutEnv('test')}"`)],
    'watch:tape': () => 'nodemon -w lib --exec tape',
    'watch:coverage:base': async () => [env, await run('watcher', `nyc "${await cutEnv('test')}"`)],
    'watch:coverage:tape': () => run('watcher', 'nyc tape'),
    'watch:coverage': async () => [env, await cutEnv('watch:coverage:base')],
    'watcher': () => 'nodemon -w test -w lib --exec',
    'coverage': async () => [env, `c8 ${await cutEnv('test')}`],
    'report': () => 'c8 report --reporter=lcov',
    'bench': () => 'bun bench/bench.js',
    'postpublish': () => 'npm i -g',
};
