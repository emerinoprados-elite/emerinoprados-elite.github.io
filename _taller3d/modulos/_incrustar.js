/* Mete el modelo 3D de otro taller (window.MODS[nombre]) dentro de las piezas del coche completo.
   mapa: pieza del taller → pieza del coche (null = no se dibuja; '*' = el resto). padre(d): grupo donde colgarlo.
   El taller incrustado se anima con su propio animar(), con el sonido y los avisos apagados. */
window.INC=(function(){
'use strict';
const MUDO={motor(){},tono(){},ruido(){},golpe(){},rascar(){}};
function crear(a,nombre,mapa,padre){
  const T=window.MODS[nombre], THREE=a.THREE;
  const dest=id=>(id in mapa)?mapa[id]:(mapa['*']===undefined?null:mapa['*']);
  const conts=[], porPieza={}, fuera=new THREE.Group(), vacios={};
  const cont=d=>{ if(!porPieza[d]){ const g=new THREE.Group(); (padre?padre(d):a.pieces[d].g).add(g); porPieza[d]=g; conts.push(g);} return porPieza[d]; };
  const sub={THREE,M:a.M,glassMat:a.glassMat,ring:a.ring,AX:a.AX,edges:a.edges,root:fuera,scene:fuera,
    estado:{running:true,omega:1,assembled:true,mode:'explore',selected:null,xray:true},
    toast(){},fallo(){},grid:null,setMarcha(){},setPedal(){},
    pieces:new Proxy({},{get:(o,id)=>{const d=dest(id); return d?a.pieces[d]:(vacios[id]||(vacios[id]={mats:new Set(),glassMeshes:[]}));}}),
    piece(id){const d=dest(id), g=new THREE.Group(); (d?cont(d):fuera).add(g); return g;},
    add(id,parent,geo,mat,pos,rot){const d=dest(id); if(d) return a.add(d,parent,geo,mat,pos,rot);
      const m=new THREE.Mesh(geo,mat); if(pos) m.position.set(...pos); if(rot) m.rotation.set(...rot); parent.add(m); return m;},
    glass(id,parent,geo,pos,rot,col){const d=dest(id); if(d) return a.glass(d,parent,geo,pos,rot,col); return sub.add(id,parent,geo,a.glassMat(),pos,rot);},
    lado(id,parent){const g=new THREE.Group(); parent.add(g); return g;}
  };
  T.construir(sub);
  return {T,sub,conts,porPieza};
}
/* Posición de un objeto en las coordenadas del taller incrustado */
function punto(inc,obj){
  const THREE=inc.sub.THREE; let c=obj; while(c && !inc.conts.includes(c)) c=c.parent;
  c.updateMatrixWorld(true); const v=obj.getWorldPosition(new THREE.Vector3()); return c.worldToLocal(v);
}
/* Caja que encierra lo dibujado (solo las piezas del coche indicadas, o todas), en coordenadas del taller */
function caja(inc,piezas){
  const THREE=inc.sub.THREE, b=new THREE.Box3();
  Object.entries(inc.porPieza).forEach(([d,c])=>{ if(piezas && !piezas.includes(d)) return;
    c.updateMatrixWorld(true); const inv=new THREE.Matrix4().copy(c.matrixWorld).invert();
    c.traverse(o=>{ if(o.isMesh){ o.geometry.computeBoundingBox(); b.union(o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld))); } }); });
  return b;
}
/* Coloca el taller: escala s, giro ry (alrededor de Y) y luego rx (alrededor de X), y el punto p del taller en el destino */
function colocar(inc,s,rx,ry,p,dest){
  const THREE=inc.sub.THREE, e=new THREE.Euler(rx,ry,0,'XYZ');
  const q=p.clone().multiplyScalar(s).applyEuler(e);
  inc.conts.forEach(c=>{ c.scale.setScalar(s); c.rotation.copy(e); c.position.set(dest[0]-q.x,dest[1]-q.y,dest[2]-q.z); });
}
/* Pasa un punto del taller a las coordenadas del coche (las de su grupo padre) */
function aCoche(inc,p){ const c=inc.conts[0]; c.updateMatrix(); return p.clone().applyMatrix4(c.matrix); }
function cajaCoche(inc,piezas){ const c=inc.conts[0]; c.updateMatrix(); return caja(inc,piezas).applyMatrix4(c.matrix); }
/* Anima el taller incrustado sin sonido */
function animar(inc,dt,now){ const s=window.SND; window.SND=MUDO; try{ inc.T.animar(inc.sub,dt,now); } finally { window.SND=s; } }
return {crear,punto,caja,colocar,aCoche,cajaCoche,animar};
})();
