# JSON Cleanup Sprint

![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zamrdzhu/json-cleanup-1217/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zamrdzhu/json-cleanup-1217/reward.svg)

An entry for the [make.fun](https://make.fun) JSON Cleanup Sprint:
one Node.js 22 program, standard library only, that reads a JSON
array of records from stdin, keeps the first record for each `id`,
sorts the survivors by ascending numeric `id`, and writes the
resulting JSON array to stdout with every field preserved.

`main.ts` writes that program's source to `/output/entry.txt`,
which is the text the competition judge compares.

## Approach

- One pass with a `Map` keyed by `id`: the first record for an id
  is kept, later duplicates are dropped whatever fields they carry,
  and records are never modified, so all fields survive exactly.
- Survivors are sorted with an explicit numeric branch comparison,
  so negative ids and large safe integers order numerically, never
  as strings and with no subtraction-overflow risk.
- Empty input produces `[]`; stdout carries exactly the resulting
  JSON array and nothing else. Complexity is O(n) to deduplicate
  plus O(m log m) to sort the m survivors.
