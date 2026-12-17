const $ = s => document.querySelector(s);
const slider = $('.compare input');
function split() {
  $('.compare').style.setProperty('--pos', slider.value+'%');
  slider.setAttribute('aria-valuetext', slider.value+'% original, '+(100-slider.value)+'% edited');
}
slider.oninput = split;
const buttons = cases.map((item,i) => {
  const button = document.createElement('button');
  button.innerHTML = '<img alt="" src="examples/'+item.id+'-target.jpg">'+item.name;
  button.onclick = () => selectCase(i);
  $('#choices').append(button);
  return button;
});
function selectCase(i) {
  const d = cases[i];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  slider.value = d.position;
  split();
  $('#original').src = 'examples/'+d.id+'-control.jpg';
  $('#edit').src = 'examples/'+d.id+'-target.jpg';
  $('#original').alt = 'Original '+d.name.toLowerCase()+' photograph';
  $('#edit').alt = d.excerpt || 'Treefrog with a red facial marking';
  const changed = d.labels[0] !== d.labels[1];
  const rows = d.labels.map((label,j) =>
    '<div class="kv"><span>'+(j?'Edited':'Original')+'</span><b>'+label+'</b><em>'+(d.p[j]*100).toFixed(1)+'%</em></div>').join('');
  $('.readout').innerHTML =
    '<div class="kicker">iNaturalist · '+d.specialist+'</div><h2>'+d.title+'</h2>'+rows+
    '<div class="quote"><strong>Rosetta matched both labels · '+(changed?'Changed':'Unchanged')+'</strong>'+
    (d.excerpt?'“'+d.excerpt+'…”':'“Eastern Dwarf Treefrog” before the edit and “Red-eyed Treefrog” after it.')+'</div>';
}
selectCase(0);
document.querySelectorAll('.jump').forEach(link => {
  link.onclick = () => {
    selectCase(Number(link.dataset.case));
    slider.focus({preventScroll:true});
    $('#examples').scrollIntoView({block:'start'});
  };
});

function linkedImage(file,alt) {
  return '<a href="examples/'+file+'"><img loading="lazy" src="examples/'+file+'" alt="'+alt+'"></a>';
}
for(const [id,part] of [['0006','beak'],['0010','wing'],['0013','foot']]){
  const path = 'fb_vit_'+id;
  $('#birds').insertAdjacentHTML('beforeend','<figure><div>'+linkedImage(path+'-control.png','Original bird with '+part)+linkedImage(path+'-target.png','Bird with '+part+' removed')+'</div><figcaption>“It has no '+part+'…”</figcaption></figure>');
}
for(const [id,finding] of [['0001','atelectasis'],['0003','pleural effusion'],['0005','a mass']]){
  $('#xrays').insertAdjacentHTML('beforeend','<figure>'+linkedImage('nih_vit_'+id+'-target_boxed.jpg','NIH radiograph with a box marking '+finding)+'<figcaption>“It has '+finding+'.”</figcaption></figure>');
}
function renderTable(){
  const dataset = $('#dataset').selectedIndex;
  $('#specialist').options[0].textContent = dataset===1?'ViT-B/16':'ViT-S/16';
  const group = results[dataset*2+$('#specialist').selectedIndex];
  const start = $('#reader').selectedIndex*3;
  const [,texter,devil,rosetta] = group.map(row=>row.slice(start,start+3));
  const gain = rosetta[0]-devil[0];
  const headline = '<strong>Rosetta’s decision readout accuracy is '+gain+' percentage '+(gain===1?'point':'points')+' higher than DeViL’s.</strong> ';
  let detail;
  if (texter[2]===0) {
    detail = 'TEXTER shows why stability alone can mislead. It reports no false switches, yet matches the specialist only '+texter[0]+'% of the time.';
  } else if (devil[1]>rosetta[1]) {
    detail = 'DeViL has the edge on feature diagnosis, scoring '+devil[1]+'% against Rosetta’s '+rosetta[1]+'%.';
  } else if (texter[0]>rosetta[0]) {
    detail = 'TEXTER scores higher on decision readout with access to the predicted class, but identifies the target cue in only '+texter[1]+'% of cases, compared with '+rosetta[1]+'% for Rosetta.';
  } else {
    detail = 'On pairs where the prediction stays the same, Rosetta reports a false switch '+rosetta[2]+'% of the time, compared with '+devil[2]+'% for DeViL.';
  }
  $('#interpretation').innerHTML = headline+detail;
  $('tbody').innerHTML = group.map((row,i)=>
    '<tr><td>'+['Direct VLM','TEXTER','DeViL','Rosetta'][i]+'</td>'+
    row.slice(start,start+3).map(v=>'<td>'+v.toFixed(1)+'%</td>').join('')+'</tr>').join('');
}
document.querySelectorAll('select').forEach(el=>el.onchange=renderTable);
renderTable();
$('#copy').onclick=async()=>{
  const button = $('#copy');
  try{
    await navigator.clipboard.writeText($('pre').textContent);
    button.textContent='Copied';
  }catch{
    const range=document.createRange();
    range.selectNodeContents($('pre'));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    button.textContent='Selected · copy manually';
  }
  setTimeout(()=>button.textContent='Copy BibTeX',2400);
};
