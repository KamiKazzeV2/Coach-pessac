'use strict';
// Run after updating VERSION and CHANGELOG.md; --check verifies the committed UI data.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const version = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
const log = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
const archiveNote = log.split(/\r?\n\r?\n/)[1]?.trim();
const chunks = [...log.matchAll(/^##\s+([^\n]+)$/gm)];
const entries = [];
for (let i=0; i<chunks.length; i++) {
  const match=chunks[i], m=match[1].match(/^[vV]?(\d+\.\d+\.\d+)\b/);
  if (!m) continue;
  const body=log.slice(match.index+match[0].length,chunks[i+1]?.index ?? log.length);
  const summary=[];
  let status;
  for (const line of body.split(/\r?\n/)) {
    if (!line.startsWith('- ')) continue;
    const value=line.slice(2).trim();
    const recorded=value.match(/^(Prototype documenté|Entrée reconstituée) d’après GitHub\s*:/);
    if (recorded) status=recorded[1];
    else if (value) summary.push(value);
  }
  assert(summary.length,'Missing release notes for '+m[1]);
  entries.push({version:m[1],summary,...(status ? {status} : {})});
}
assert.equal(entries[0]?.version,version,'First release heading must match VERSION');
assert.equal(new Set(entries.map(e=>e.version)).size,entries.length,'Duplicate release number');
assert(archiveNote,'Missing archive note');
const early = log.split(/^## Premières démos \(ancienne numérotation\)\s*$/m)[1] ?? '';
const draftHeadings = [...early.matchAll(/^### Démo (V[1-9])\s*$/gm)];
const prototypes = draftHeadings.map((m,i)=>{
  const body=early.slice(m.index+m[0].length,draftHeadings[i+1]?.index ?? early.length);
  const summary=body.split(/\r?\n/).filter(line=>line.startsWith('- ')).map(line=>line.slice(2).trim()).filter(Boolean);
  assert(summary.length,'Missing prototype notes for '+m[1]);
  return {label:m[1],summary};
});
assert.equal(prototypes.map(p=>p.label).join(','),'V9,V8,V7,V6,V5,V4,V3,V2,V1','Keep all confirmed first demos');
const output=JSON.stringify({currentVersion:version,entries,archiveNote,prototypes},null,2)+'\n';
const destination=path.join(root,'release-history.json');
if (process.argv.includes('--check')) assert.equal(fs.readFileSync(destination,'utf8'),output,'Regenerate release-history.json from CHANGELOG.md');
else fs.writeFileSync(destination,output);
console.log(version+': '+entries.length+' release entries');
