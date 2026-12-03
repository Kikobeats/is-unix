# is-unix

[![Last version](https://img.shields.io/github/v/tag/Kikobeats/is-unix?style=flat-square)](https://github.com/Kikobeats/is-unix/releases)
[![Coverage Status](https://img.shields.io/coverallsCoverage/github/Kikobeats/is-unix?style=flat-square)](https://coveralls.io/github/Kikobeats/is-unix)
[![NPM Status](https://img.shields.io/npm/dm/is-unix?style=flat-square)](https://www.npmjs.com/package/is-unix)

> Determines if a platform is UNIX-like.

## Install

```bash
$ npm install is-unix --save
```

## Usage

```js
const isUnix = require('is-unix')

isUnix('win32') // => false
isUnix('darwin') // => true
isUnix('linux') // => true
isUnix('freebsd') // => true
isUnix('sunos') // => true
```

## API

### isUnix(platform)

#### platform

Type: `string`

## License

MIT © [Kiko Beats](http://kikobeats.com)
