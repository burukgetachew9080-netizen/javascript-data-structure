# JavaScript Data Structures

## Description
A small library with Stack (LIFO), Queue (FIFO) and singly Linked List classes for Node.js.

## Features
No dependencies, ES modules, private internal data.

## Installation
Requires Node.js 16 or later. Run `npm pack` in this folder, then in your project:

    npm install /path/to/javascript-data-structures-1.0.0.tgz

## Import
Your project's package.json needs `"type": "module"`.

    import { Stack, Queue, LinkedList } from 'javascript-data-structures';

## Basic usage
Create an object with `new`, then call its methods. Run `npm start` to see the examples.

### Stack
    const s = new Stack();
    s.push(1); s.push(2);
    s.pop(); // 2

### Queue
    const q = new Queue();
    q.enqueue('A'); q.enqueue('B');
    q.dequeue(); // 'A'

### Linked List
    const list = new LinkedList();
    list.append(2); list.prepend(1); list.insertAt(2, 3);
    list.toArray(); // [1, 2, 3]

## Methods
| Stack | Does |
|---|---|
| push(value) | add to top |
| pop() / peek() | remove / read top (undefined if empty) |
| isEmpty(), size(), clear() | check, count, empty |

| Queue | Does |
|---|---|
| enqueue(value) | add to end |
| dequeue() | remove first |
| front() / rear() | read first / last |
| isEmpty(), size(), clear() | check, count, empty |

| LinkedList | Does |
|---|---|
| append(value), prepend(value) | add at end / start |
| insertAt(index, value) | insert; throws RangeError for a bad index |
| remove(value) | remove first match, returns true or false |
| removeAt(index) | remove and return (undefined if bad index) |
| find(value) | index of first match, or -1 |
| get(index) | value at index |
| size(), isEmpty(), clear(), toArray() | count, check, empty, convert |

## License
MIT. See LICENSE.
