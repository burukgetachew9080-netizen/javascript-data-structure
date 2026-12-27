# Architecture

## Overview
Each data structure is an independent class in its own module.

## Files
- src/stack/Stack.js: Stack class
- src/queue/Queue.js: Queue class
- src/linked-list/Node.js: one value and a link to the next node
- src/linked-list/LinkedList.js: LinkedList class
- src/index.js: the public interface; re-exports the three classes
- examples/usage.js: demonstration
- docs/architecture.md: this document
- src/: all library code, one folder per data structure (stack/, queue/, linked-list/)
- examples/: code that shows how to use the library
- docs/: technical documentation
- package.json: name, version, entry point and npm scripts
- README.md: how to install and use the package
- LICENSE: MIT license terms
- .gitignore: files Git must not upload

## Implementation
- Stack uses a private array, so push and pop happen at the end.
- Queue uses linked nodes with head and tail.
- LinkedList keeps head, tail and length.

## Public interface
The "exports" field in package.json points to src/index.js. Node.js is not exported.

## Design decisions
- Private fields stop outside code from breaking internal data.
- Queue reuses Node, avoiding duplicate code and slow Array.shift().
- append and prepend reuse insertAt.
- remove and find compare with indexOf (strict equality).
