const C=window.CONTEUDO,$=s=>document.querySelector(s);
const romano=n=>["","I","II","III","IV","V","VI","VII","VIII","IX","X"][n];
const zap=t=>C.whatsapp?`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`:"#";
document.title=C.nome+" | "+C.subtitulo;
document.querySelectorAll(".js-nome").forEach(e=>e.textContent=C.nome);
document.querySelectorAll(".js-sub").forEach(e=>e.textContent=C.subtitulo);
const rod=$("#rodape");if(rod){rod.innerHTML=[["WhatsApp",C.whatsapp&&zap("Olá! Vim pelo site.")],["Instagram",C.instagram],["TikTok",C.tiktok]].filter(x=>x[1]).map(x=>`<a href="${x[1]}">${x[0]}</a>`).join("")+`<p>© ${C.nome}. Leituras de caráter simbólico e de orientação.</p>`}
const ind=$("#indice");
if(ind){
ind.innerHTML=C.capitulos.map((c,i)=>`<li><a href="#${c.id}"><span class="rom">${romano(i+1)}</span>${c.titulo}</a></li>`).join("");
$("#capitulos").innerHTML=C.capitulos.map((c,i)=>`<section class="cap ${c.id==="taxas"?"verde":i%2?"alt":""}" id="${c.id}"><div class="wrap"><h2>${c.titulo}</h2>`+
c.itens.map(([n,p])=>`<a class="lin" href="${zap("Olá! Gostaria de pedir: "+n+".")}"><span class="n">${n}</span><span class="p">R$ ${p}</span></a>`).join("")+`</div></section>`).join("")}
const pol=$("#politicas");
if(pol){
if(C.minuta)$("#aviso").hidden=false;
pol.innerHTML=C.politicas.map(([t,x],i)=>`<details${i?"":" open"}><summary>${t}</summary>${[].concat(x).map(p=>`<p>${p.replace(/\[([^\]]+)\]/g,"<mark>[$1]</mark>")}</p>`).join("")}</details>`).join("")+`<p><a class="btn" style="color:var(--vinho);border-color:var(--vinho)" href="${zap("Olá! Gostaria de agendar uma tiragem.")}">Agende pelo WhatsApp</a></p>`}
