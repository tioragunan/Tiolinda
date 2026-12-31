import {json} from './common.js';
export async function onRequestPost({request,env}){try{
if(new URL(request.url).origin!==request.headers.get('Origin'))return json({error:'Origin tidak valid'},403);
if(Number(request.headers.get('Content-Length')||0)>10000)return json({error:'Terlalu besar'},413);
const d=await request.json();const nama=String(d.nama||'').trim(),ucapan=String(d.ucapan||'').trim(),k=String(d.kehadiran||''),j=String(d.jumlah_tamu||'');
if(d['bot-field'])return json({ok:true});
if(!nama||nama.length>100||ucapan.length>1000||!['Hadir','Belum bisa hadir'].includes(k)||!['1 orang','2 orang','3 orang','4 orang','5 orang atau lebih'].includes(j))return json({error:'Mohon periksa isian RSVP (nama maks. 100, ucapan maks. 1000 karakter).'},400);
await env.DB.prepare('INSERT INTO rsvp (nama,kehadiran,jumlah_tamu,ucapan) VALUES (?,?,?,?)').bind(nama,k,j,ucapan).run();return json({ok:true},201);
}catch{return json({error:'Gagal menyimpan RSVP'},500)}}