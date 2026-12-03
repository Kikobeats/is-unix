'use strict'

const test = require('ava').default

const isUNIX = require('..')

;['aix', 'android', 'darwin', 'freebsd', 'linux', 'openbsd', 'sunos'].forEach(
  input => {
    test(input, t => t.true(isUNIX(input)))
  }
)
