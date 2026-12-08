## Documentation

You can see below the API reference of this module.

### `matchAll(s, r)` <sup><small><kbd>function</kbd></small></sup>

Get all the matches for a regular expression in a string.

#### Params
- **String** `s`: The input string.
- **RegExp** `r`: The regular expression.

#### Return
- **Object** An object containing the following fields:

 - `input` (String): The input string.
 - `regex` (RegExp): The regular expression.
 - `next` (Function): Get the next match.
 - `nextRaw` (Function): Get the next match in raw regex output.
 - `nextGroups` (Function): Get the named groups of the next match.
 - `toArray` (Function): Get all the matches.
 - `toGroupsArray` (Function): Get the named groups of all the matches.
 - `reset` (Function): Reset the index.

### `next()` <sup><small><kbd>function</kbd></small></sup>

Get the next match in single group match.

#### Return
- **String|null** The matched snippet.

### `nextRaw()` <sup><small><kbd>function</kbd></small></sup>

Get the next match in raw regex output. Usefull to get another group match.

#### Return
- **Array|null** The matched snippet

### `nextGroups()` <sup><small><kbd>function</kbd></small></sup>

Get the named groups of the next match (for regular expressions using named capture groups, e.g. `/(?<name>.*)/g`).

#### Return
- **Object|null** An object containing the named groups or `null` if there is no next match.

### `toArray()` <sup><small><kbd>function</kbd></small></sup>

Get all the matches.

#### Return
- **Array** The matched snippets.

### `toGroupsArray()` <sup><small><kbd>function</kbd></small></sup>

Get the named groups of all the matches.

#### Return
- **Array** An array of objects containing the named groups.

### `reset(i)` <sup><small><kbd>function</kbd></small></sup>

Reset the index.

#### Params
- **Number** `i`: The new index (default: `0`).

#### Return
- **Number** The new index.

