const {readFileSync,writeFileSync}=require('node:fs');
const path=require('node:path');
const areas=require('../skills/skydive/assets/checks.json');
const arrow='<svg class="ic" aria-hidden="true"><use href="#ne"/></svg>';
// Each row is a bit mask for the eleven dots in a line of the illustration.
const cards=[
  ['Navigation',3,'ui-navigation',['11000000000','11110000000','11111100000','11111111000','01111111110','01111110000','00111111000','00111011100','00010001110','00010000111','00000000010']],
  ['Controls',4,'form-controls',['00010000000','00111000000','11111111111','00111000000','00000001110','11111111111','00000001110','00111000000','11111111111','00111000000','00010000000']],
  ['Design',0,'visual-design',['00000000000','00001110000','00111111100','01100000110','11001110011','10001010001','11001110011','01100000110','00111111100','00001110000','00000000000']],
  ['Keyboard',5,'keyboard-navigation',['00000000000','01111111110','11000000011','10101010101','10000000001','10101010101','10000000001','10011111001','11000000011','01111111110','00000000000']],
  ['Feedback',6,'user-feedback',['01111111110','11000000011','10000000101','10000001101','10100011001','10110110001','10011100001','11000000011','01111111110','00111000000','00110000000']]
];
const esc = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
function dots(rows){
  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 132" fill="white">\n';
  rows.forEach((row,y)=>[...row].forEach((v,x)=>{
    if(v==='1')svg+='<circle cx="'+(6+12*x)+'" cy="'+(6+12*y)+'" r="5.1" opacity="'+(.34+.65*(1-Math.abs(x-y+1)/12)).toFixed(2)+'"/>';
  }));
  return svg+'\n</svg>\n';
}
module.exports=guides=>{
  const docs=path.join(__dirname,'../docs');
  const home=path.join(docs,'index.html');
  const fan=cards.map(([title,index,file,rows],i)=>{
    writeFileSync(path.join(docs,'media',file+'.svg'),dots(rows));
    return `<a class="card" style="--i:${i-2};--a:${Math.abs(i-2)}" href="./guides/${guides[index].slug}/">
        <strong>${title}<small aria-hidden="true">0${i+1}</small></strong>
        <img src="./media/${file}.svg" width="132" height="132" alt="">
        <span>Explore ${arrow}</span>
      </a>`;
  }).join('\n      ');
  const groups=areas.map(({name,checks},i)=>{
    const href='./guides/'+guides[i].slug+'/';
    const links=checks.map(c=>`<li data-check="${c.id}" data-terms="${esc(c.guide+' '+c.test)}"><a href="${href}#${c.id}"><small>${c.id}</small>${esc(c.title)}</a></li>`);
    return `<article><h3><a href="${href}">${esc(name)} ${arrow}</a></h3><ul>${links.join('')}</ul></article>`;
  });
  const html=readFileSync(home,'utf8')
    .replace(/<!--FAN-->[\s\S]*?<!--END-FAN-->/,'<!--FAN-->\n      '+fan+'\n    <!--END-FAN-->')
    .replace(/<!--CHECKS-->[\s\S]*?<!--END-CHECKS-->/,'<!--CHECKS-->\n      '+groups.join('\n      ')+'\n      <!--END-CHECKS-->');
  writeFileSync(home,html);
};
