# Data Structures in C

My implementations of core data structures in C, written while studying DSA at NMAMIT.
Each folder has a working implementation, a test driver, and short notes.

## Index

| Topic | Status | Folder |
|---|---|---|
| Singly linked list | Done | [`linked-list/`](./linked-list) |
| Doubly linked list | [status] | [`doubly-linked-list/`](./doubly-linked-list) |
| Stack | [status] | [`stack/`](./stack) |
| Queue | [status] | [`queue/`](./queue) |
| Binary search tree | [status] | [`bst/`](./bst) |

<!-- Only mark "Done" for code that compiles and runs. Leave the rest as planned. -->

## Build and run

Requires GCC.

```bash
cd linked-list
gcc -Wall -Wextra -o list main.c list.c
./list
```

## Conventions

- Manual memory management with `malloc`/`free`; every allocation has a matching free.
- Checked with `valgrind --leak-check=full ./list` for memory errors.
- Functions return an error code on failure instead of exiting.

## Linked list operations

- Insert at head / tail / position
- Delete by value / position
- Search
- Reverse
- Print

<!-- Keep this list to what the code actually implements. -->

## What I learned

- Pointer-to-pointer when changing the head of a list
- Why `free` order matters when nodes point at each other
- How to test edge cases: empty list, one node, delete the head, delete the tail

## Author

**Yawar Nazir Sheikh** · B.Tech CSE, NMAMIT Nitte
[GitHub](https://github.com/yawar2756) · [LinkedIn](https://www.linkedin.com/in/yawar99/)
