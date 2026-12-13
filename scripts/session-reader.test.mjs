import test from 'node:test';
import assert from 'node:assert/strict';
import {readSession} from '../src/lib/sessionReader.mjs';

const parse = (...rows) => readSession(rows.map(row=>JSON.stringify(row)).join('\n'));
const reply = (id,n) => ({type:'assistant',message:{id,usage:{input_tokens:n,cache_creation_input_tokens:0,cache_read_input_tokens:0,output_tokens:3}}});
const snapshot = n => ({type:'event_msg',payload:{type:'token_count',info:{total_token_usage:{input_tokens:n,cached_input_tokens:4,output_tokens:5,reasoning_output_tokens:2}}}});

test('Claude uses last usage per ID and preserves zeroes',()=>{
  const data=parse(reply('a',1),reply('a',9),reply('b',3),reply(null,999));
  assert.deepEqual(data.parts,[12,0,0,6]);
  assert.equal(data.anonymous,1);
});
test('Codex uses the latest snapshot and splits cached input',()=>{
  assert.deepEqual(parse(snapshot(8),snapshot(20)).parts,[16,4,5]);
});
test('Only chat text is searchable, with original line numbers',()=>{
  const data=readSession('bad\n'+JSON.stringify({type:'response_item',payload:{type:'message',role:'user',content:[{type:'input_text',text:'Hello'},{type:'tool_result',text:'private'}]}}));
  assert.equal(data.invalid,1);
  assert.deepEqual(data.messages,[{role:'user',text:'Hello',line:2}]);
  assert.deepEqual(data.parts,[null,null,null]);
});
test('Reject mixed providers, sessions or unrelated logs',()=>{
  assert.equal(parse(snapshot(9),reply('a',1)).error,'mixed');
  assert.equal(parse(...['a','b'].map(sessionId=>({...reply('a',5),sessionId}))).error,'mixed');
  assert.equal(parse({}).error,'format');
});
