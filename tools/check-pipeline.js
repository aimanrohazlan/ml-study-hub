/* Self-check for the ML pipeline decision tree data (assets/pages/pipeline.js).
   Run: node tools/check-pipeline.js   (exits 1 on the first failed assertion) */
const assert = require('assert');
const path = require('path');

global.ML = { vis: {}, pages: {}, page(id, data) { this.pages[id] = data; } };
require(path.join(__dirname, '..', 'assets', 'pages', 'pipeline.js'));

const tree = ML.pages.pipeline && ML.pages.pipeline.tree;
assert.ok(tree, 'pipeline page did not register a tree');
assert.strictEqual(typeof ML.vis.pipeline, 'function', 'widget ML.vis.pipeline missing');

const TAGS = ['S', 'U', 'B', 'RL'], TYPES = ['step', 'question', 'leaf'];
const ids = new Set();
let count = 0, questions = 0;
(function walk(n, parent) {
    count++;
    const where = `node "${n.label}" (${n.id})`;
    assert.ok(n.id && !ids.has(n.id), `${where}: missing or duplicate id`);
    ids.add(n.id);
    assert.ok(typeof n.label === 'string' && n.label, `${where}: empty label`);
    assert.ok(TAGS.includes(n.tag), `${where}: invalid tag "${n.tag}"`);
    assert.ok(TYPES.includes(n.type), `${where}: invalid type "${n.type}"`);
    assert.ok(Array.isArray(n.lecture) && n.lecture.length && n.lecture.every(l => Number.isInteger(l) && l >= 1 && l <= 11), `${where}: lecture must be 1–11`);
    assert.ok(Array.isArray(n.children), `${where}: children must be an array`);
    if (n.type === 'leaf') assert.strictEqual(n.children.length, 0, `${where}: a leaf cannot have children`);
    if (n.type === 'question') {
        questions++;
        assert.ok(n.children.length >= 2, `${where}: question needs at least 2 children, has ${n.children.length}`);
        n.children.forEach(c => assert.ok(c.answer, `child "${c.label}" of question ${n.id} has no answer label`));
    }
    if (parent && parent.type !== 'question') assert.ok(!n.answer, `${where}: only children of a question carry an answer`);
    n.children.forEach(c => walk(c, n));
})(tree, null);

console.log(`ok: ${count} nodes, ${questions} questions, all tags valid, every question has 2+ answers`);
