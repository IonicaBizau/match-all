/**
 * matchAll
 * Get all the matches for a regular expression in a string.
 *
 * @name matchAll
 * @function
 * @param {String} s The input string.
 * @param {RegExp} r The regular expression.
 * @return {Object} An object containing the following fields:
 *
 *  - `input` (String): The input string.
 *  - `regex` (RegExp): The regular expression.
 *  - `next` (Function): Get the next match.
 *  - `nextRaw` (Function): Get the next match in raw regex output.
 *  - `nextGroups` (Function): Get the named groups of the next match.
 *  - `toArray` (Function): Get all the matches.
 *  - `toGroupsArray` (Function): Get the named groups of all the matches.
 *  - `reset` (Function): Reset the index.
 */
module.exports = function matchAll (s, r) {
    return {
        input: s
      , regex: r
      , _done: false

        /**
         * next
         * Get the next match in single group match.
         *
         * @name next
         * @function
         * @return {String|null} The matched snippet.
         */
      , next () {
            let c = this.nextRaw()
            if (c) {
                for (let i = 1; i < c.length; i++) {
                    if (c[i]) {
                        return c[i]
                    }
                }
            }
            return null
        }

        /**
         * nextRaw
         * Get the next match in raw regex output. Usefull to get another group match.
         *
         * @name nextRaw
         * @function
         * @returns {Array|null} The matched snippet
         */
      , nextRaw () {
            // A non-global (and non-sticky) regex always matches at the same
            // position, so it can produce at most one match
            if (this._done) {
                return null
            }

            let re = this.regex
              , c = re.exec(this.input)

            if (!c || (!re.global && !re.sticky)) {
                this._done = true
                return c
            }

            // Avoid infinite loops on zero-length matches
            if (c[0] === "") {
                let code = this.input.charCodeAt(re.lastIndex)
                re.lastIndex += re.unicode && code >= 0xD800 && code <= 0xDBFF ? 2 : 1
            }

            return c
        }

        /**
         * nextGroups
         * Get the named groups of the next match (for regular expressions
         * using named capture groups, e.g. `/(?<name>.*)/g`).
         *
         * @name nextGroups
         * @function
         * @return {Object|null} An object containing the named groups or `null` if there is no next match.
         */
      , nextGroups () {
            let c = this.nextRaw()
            return c ? Object.assign({}, c.groups) : null
        }

        /**
         * toArray
         * Get all the matches.
         *
         * @name toArray
         * @function
         * @return {Array} The matched snippets.
         */
      , toArray () {
            let res = []
              , c = null


            while (c = this.next()) {
                res.push(c)
            }

            return res
        }

        /**
         * toGroupsArray
         * Get the named groups of all the matches.
         *
         * @name toGroupsArray
         * @function
         * @return {Array} An array of objects containing the named groups.
         */
      , toGroupsArray () {
            let res = []
              , c = null

            while (c = this.nextGroups()) {
                res.push(c)
            }

            return res
        }

        /**
         * reset
         * Reset the index.
         *
         * @name reset
         * @function
         * @param {Number} i The new index (default: `0`).
         * @return {Number} The new index.
         */
      , reset (i) {
            this._done = false
            return this.regex.lastIndex = i || 0
        }
    }
};
