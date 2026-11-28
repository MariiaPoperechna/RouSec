
(function(){
 const d=window.seriesData||{}, years=[2021,2022,2023,2024,2025];
 const rows=Object.entries(d);
 const fmt=(v)=>v===undefined?'—':Number(v).toLocaleString('uk-UA',{maximumFractionDigits:3});
 const table=document.getElementById('main-table');
 if(table){let h='<table><thead><tr><th>Показник</th>'+years.map(y=>'<th class="num">'+y+'</th>').join('')+'</tr></thead><tbody>';
 rows.forEach(([name,vals])=>{h+='<tr><td>'+name+'</td>'+years.map(y=>'<td class="num">'+fmt(vals[y])+'</td>').join('')+'</tr>';});
 h+='</tbody></table>';table.innerHTML=h;}
 function draw(id,key){
  const el=document.getElementById(id); if(!el)return;
  const vals=d[key]||{}; const entries=years.filter(y=>vals[y]!==undefined).map(y=>[y,vals[y]]);
  if(!entries.length){el.textContent='Дані відсутні';return;}
  const W=520,H=210,L=46,R=18,T=14,B=35,plotH=H-T-B,plotW=W-L-R;
  const min=Math.min(0,...entries.map(x=>x[1])); const max=Math.max(...entries.map(x=>x[1]));
  const span=(max-min)||1, y=(v)=>T+plotH-(v-min)/span*plotH;
  let svg=`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${key} за роками">`;
  for(let i=0;i<4;i++){let yy=T+i*plotH/3, val=max-i*span/3;svg+=`<line x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}" stroke="#dce4e8"/><text x="${L-8}" y="${yy+4}" text-anchor="end" font-size="11" fill="#60717d">${val.toLocaleString('uk-UA',{maximumFractionDigits:2})}</text>`;}
  const bw=Math.min(48,plotW/entries.length*.52);
  entries.forEach(([yr,v],i)=>{let x=L+(i+.5)*plotW/entries.length, yy=y(v), hh=T+plotH-yy;svg+=`<rect x="${x-bw/2}" y="${yy}" width="${bw}" height="${hh}" rx="3" fill="#2b6f91"/><text x="${x}" y="${Math.max(T+11,yy-6)}" text-anchor="middle" font-size="11" fill="#173f5f">${v.toFixed(2)}</text><text x="${x}" y="${H-10}" text-anchor="middle" font-size="12" fill="#60717d">${yr}</text>`;});
  svg+='</svg>';el.innerHTML=svg;
 }
 draw('chart-inflation','Інфляція, %');
 draw('chart-unemployment','Безробіття, %');
 draw('chart-trade','Покриття імпорту експортом, коеф.');
 draw('chart-energy','Власне забезпечення енергією, %');
})();
