const tester = require("tester")
    , match = require("../lib")
    ;

tester.describe("run the tests", test => {
    var s = "Hello _World_ and _Mars_";
    test.it("match all", () => {
        test.expect(match(s, /_([a-z]+)_/gi).toArray()).toEqual(["World", "Mars"]);
    });
    test.it("get matches one by one", () => {
        var m = match(s, /_([a-z]+)_/gi);
        test.expect(m.next()).toBe("World");
        test.expect(m.next()).toBe("Mars");
        test.expect(m.next()).toBe(null);
    });
    test.it("reset the index", () => {
        var m = match("Hello _World_, _Mars_, _Pluto_ and _Moon_!", /_([a-z]+)_/gi);
        test.expect(m.next()).toBe("World");
        m.reset();
        test.expect(m.next()).toBe("World");
        test.expect(m.next()).toBe("Mars");
        m.reset(20);
        test.expect(m.next()).toBe("Pluto");
    });
    test.it("alternate regex", () => {
        var m = match("Hello World and Mars", /(World)|(Mars)/gi);
        test.expect(m.next()).toBe("World");
        test.expect(m.next()).toBe("Mars");
        m.reset();
        test.expect(m.toArray()).toEqual(["World", "Mars"])
    });
    test.it("non-global regex returns at most one match", () => {
        test.expect(match("kt-user@example.com", /^(kt.+)@.+$/).toArray()).toEqual(["kt-user"]);
        var m = match(s, /_([a-z]+)_/i);
        test.expect(m.next()).toBe("World");
        test.expect(m.next()).toBe(null);
        m.reset();
        test.expect(m.next()).toBe("World");
    });
    test.it("zero-length matches do not loop forever", () => {
        test.expect(match("ab", /(a*)/g).toArray()).toEqual(["a"]);
        test.expect(match("a,b,c", /(?:^|,)([a-z]*)/g).toArray()).toEqual(["a", "b", "c"]);
    });
    test.it("named groups", () => {
        var m = match("field: key, foo: bar", /(?<field>\w+):\s*(?<key>\w+)/g);
        test.expect(m.nextGroups()).toEqual({ field: "field", key: "key" });
        test.expect(m.nextGroups()).toEqual({ field: "foo", key: "bar" });
        test.expect(m.nextGroups()).toBe(null);
        m.reset();
        test.expect(m.toGroupsArray()).toEqual([
            { field: "field", key: "key" }
          , { field: "foo", key: "bar" }
        ]);
    });
});
