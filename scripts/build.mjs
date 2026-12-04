import {species} from '../src/model.js';
import {rm,mkdir,cp} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});await cp('public','dist',{recursive:true});await cp('src','dist/src',{recursive:true});console.log('Static frontend built in dist/');

for (const route of ['pulse','drops','collection','about',...species.map(s=>'pokemon/'+s.slug)]) { await mkdir('dist/'+route,{recursive:true}); await cp('public/index.html','dist/'+route+'/index.html'); }
