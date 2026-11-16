import assert from "node:assert/strict";

/**
 * A kangaroo word contains a shorter synonym (its "joey") whose letters appear
 * in order, but not necessarily consecutively. Given a lowercase word and a
 * list of its synonyms (non-empty), return all the joeys in the list's original
 * order.
 */
function findJoeys(word: string, synonyms: string[]): string[] {
    return synonyms.filter((synonym) => isJoey(word, synonym));
}

function isJoey(word: string, synonym: string): boolean {
    let position = 0;

    for (let i = 0; i < synonym.length; i++) {
        position = word.indexOf(synonym.at(i) ?? "", position);
        if (position === -1) {
            return false;
        }
    }

    return true;
}

assert.deepEqual(findJoeys("blossom", ["flower", "bloom"]), ["bloom"]);

assert.deepEqual(findJoeys("chocolate", ["cocoa", "candy"]), ["cocoa"]);

assert.deepEqual(findJoeys("cat", ["feline"]), []);
