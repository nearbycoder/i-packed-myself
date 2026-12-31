#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/../src/sim"
export PATH="${HOME}/.blood/toolchains/v0.0.28:${HOME}/.blood/bin:${PATH}"
if ! blood --version | grep -q 'blood 0\.0\.28 '; then
  echo 'Install Blood 0.0.28 from https://blood-lang.org/ first' >&2
  exit 1
fi
if [[ "$1" == build ]]; then
  BLOOD_CPU=-mno-simd128 blood build packed --target wasm32-unknown-unknown --emit cdylib --release -o ../../docs/play/packed.wasm
  chmod 644 ../../docs/play/packed.wasm
else
  blood "$@"
fi
