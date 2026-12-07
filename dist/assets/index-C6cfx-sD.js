var qu=Object.defineProperty;var $u=(i,t,e)=>t in i?qu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var J=(i,t,e)=>$u(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();var fe,Ph,li,oa,Qr,Ih,kr,Lh,oc,aa,po=Symbol.for("pv"),to={},eo=[],ju=/^m(i|n|o|s|text|space)$/,ac=Array.isArray,Dh=eo.slice,Fi=Object.assign;function Ii(i){i&&i.parentNode&&i.remove()}function Hr(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:po,__v:s||++Ph,__i:-1,__u:0};return!s&&fe.vnode&&fe.vnode(r),r}function Oi(i){return i.children}function Gr(i,t){this.props=i,this.context=t,this.__g=0}function pi(i,t){if(t==null)return i.__&&pi(i.__,i.__i+1);for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;return typeof i.type!="function"||i.props.__P?null:pi(i)}function Zu(i){var t,e=i.__v,n=e.__e,s=[],r=[],o=i.__P;o&&((t=Fi({constructor:po},e)).__v=e.__v+1,fe.vnode&&fe.vnode(t),cc(o,t,e,i.__n,o.namespaceURI,32&e.__u?[n]:null,s,n||pi(e),32&e.__u,r),t.__v=e.__v,t.__.__k[t.__i]=t,zh(s,t,r),e.__=e.__e=null,t.__e!=n&&Uh(t))}function Uh(i){if((i=i.__)&&i.__c&&!i.props.__P)return i.__e=null,i.__k.some(function(t){return t&&(i.__e=t.__e)}),Uh(i)}function Hc(i){(8&i.__g||(i.__g|=8,li.push(i),Qr++))&&oa==fe.debounceRendering||((oa=fe.debounceRendering)||queueMicrotask)(Nh)}function Nh(){try{for(var i,t=1;li.length;)li.length>t&&li.sort(Ih),i=li.shift(),t=li.length,8&i.__g&&Zu(i)}finally{(Qr=li.length)&&(oa||queueMicrotask)(Nh)}}function Fh(i,t,e,n,s,r,o,a,c,l,h){var d,u,f,g,v,m,p=n.__k||eo,x=t.length;for(c=Ku(e,t,p,c,x),d=0;d<x;d++)(f=e.__k[d])!=null&&(u=~f.__i&&p[f.__i]||to,f.__i=d,m=cc(i,f,u,s,r,o,a,c,l,h),g=f.__e,(u.ref!=f.ref||8&u.__u)&&(u.ref&&lc(u.ref,null,f,u),f.ref&&h.push(f.ref,f.__c||g,f)),v=v||g,4&f.__u?(c=Oh(f,c,i,!u.__v),u.__e&&(u.__e=null)):typeof f.type=="function"&&m!==void 0?c=m:g&&(c=g.nextSibling),f.__u&=-21);return e.__e=v,c}function Ku(i,t,e,n,s){var r,o,a,c,l,h,d,u,f,g=e.length,v=g,m=0,p=0,x=i.__k=Array(s);for(r=0;r<s;r++)(o=t[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=x[r]=Hr(null,o):ac(o)?o=x[r]=Hr(Oi,{children:o}):o.constructor===po&&o.__b?o=x[r]=Hr(o.type,o.props,o.key,o.ref,o.__v):x[r]=o,c=r+m,o.__=i,o.__b=i.__b+1,a=null,~(l=o.__i=Ju(o,e,c,v))&&(v--,(a=e[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?m--:l==c+1?m++:l!=c&&(l>c?m--:m++,p=1)):(~l||(s>g?m--:s<g&&m++),typeof o.type!="function"&&(o.__u|=4))):x[r]=null;if(p){for(h=[],d=[],r=0;r<s;r++)if((o=x[r])&&16&o.__u){for(m=0,u=h.length;m<u;)h[f=m+u>>1]<o.__i?m=f+1:u=f;h[m]=o.__i,d[r]=m+1}for(m=h.length;r--;)d[r]&&(d[r]==m?m--:x[r].__u|=4)}if(v)for(r=0;r<g;r++)!(a=e[r])||2&a.__u||(a.__e==n&&(n=pi(a)),hc(a,a));return n}function Oh(i,t,e,n){var s,r,o,a;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)s[r]&&(s[r].__=i,t=Oh(s[r],t,e,!1));return t}for(t&&!t.parentNode&&(t=pi(i))&&!t.parentNode&&(t=null),o=i.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(o!=a&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Ju(i,t,e,n){var s,r=i.key,o=i.type,a=t[e],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return e;if(n>(c?1:0)){for(s=e-1;s>=0;s--)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=e+1;s<t.length;s++)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function Gc(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function cr(i,t,e,n,s){var r,o;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||Gc(i.style,t);if(e)for(t in e)n&&e[t]==n[t]||Gc(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),typeof n!="function"&&(n=null),(i.__e||(i.__e={}))[t]=e,e&&n||(o=aa[t]||(aa[t]=Qu(t)),(i.__a||(i.__a={}))[t]=oc,r=t!=(t=t.replace(Lh,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,o,r):i.removeEventListener(t,o,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function Qu(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[kr]==null)t[kr]=oc++;else if(t[kr]<this.__a[i])return;return e(fe.event?fe.event(t):t)}}}function cc(i,t,e,n,s,r,o,a,c,l){var h,d,u,f,g,v,m,p,x,M,_,b,w,A,R,S,y,C,L=t.type;if(t.constructor!==po)return null;128&e.__u&&(c=32&e.__u,h=e.__c.__z)&&(t.__u|=c,d=r=[],h.nodeType==8?a=Vr(h,r):r.push(h),a=r[0]||a),(h=fe.__b)&&h(t);t:if(typeof L=="function"){u=o.length;try{if(p=t.props,x=(h=L.prototype)&&h.render,M=(h=L.contextType)&&n[h.__c],_=h?M?M.props.value:h.__:n,(f=e.__c)?(t.__c=f,2&f.__g&&(f.__g|=1)):(x?t.__c=f=new L(p,_):(t.__c=f=new Gr(p,_),f.constructor=L,f.render=ed),M&&M.sub(f),f.state||(f.state={}),f.__n=n,f.__g|=8,f.__h=[],f.__k=[]),x&&(f.__s||(f.__s=f.state),L.getDerivedStateFromProps&&(f.__s==f.state&&(f.__s=Fi({},f.__s)),Fi(f.__s,L.getDerivedStateFromProps(p,f.__s)))),g=f.props,v=f.state,f.__v=t,e.__c){if(p!==g&&x&&!L.getDerivedStateFromProps&&f.componentWillReceiveProps&&f.componentWillReceiveProps(p,_),t.__v==e.__v&&!(8&f.__g)||!(4&f.__g)&&f.shouldComponentUpdate&&f.shouldComponentUpdate(p,f.__s,_)===!1){t.__v!=e.__v&&(f.props=p,f.state=f.__s,f.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(U){U&&(U.__=t)}),eo.push.apply(f.__h,f.__k),f.__k=[],f.__h.length&&o.push(f),a=pi(e);break t}f.componentWillUpdate&&f.componentWillUpdate(p,f.__s,_),x&&f.componentDidUpdate&&f.__h.push(function(){f.componentDidUpdate(g,v,m)})}else x&&!L.getDerivedStateFromProps&&f.componentWillMount&&f.componentWillMount(),x&&f.componentDidMount&&f.__h.push(f.componentDidMount);f.context=_,f.props=p,f.__P=i,f.__g&=-5,b=fe.__r,w=x?25:0;do f.__g&=-9,b&&b(t),h=f.render(f.props,f.state=f.__s,f.context);while(8&f.__g&&++w<25);x&&(eo.push.apply(f.__h,f.__k),f.__k=[]),f.state=f.__s,f.getChildContext&&(n=Fi({},n,f.getChildContext())),x&&e.__c&&f.getSnapshotBeforeUpdate&&(m=f.getSnapshotBeforeUpdate(g,v)),A=h&&h.type===Oi&&h.key==null?h.props.children:h,p.__P&&(h=a,s=(i=p.__P).namespaceURI,c=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(U){U&&hc(U,U)}),e.__k=null),a=e.__k?pi(e,0):null),a=Fh(i,ac(A)?A:[A],t,e,n,s,r,o,a,c,l),p.__P&&(t.__e=null,a=h),t.__u&=-161,d&&d.some(Ii),f.__h.length&&o.push(f),1&f.__g&&(f.__g&=-4)}catch(U){if(o.length=u,t.__v=null,c||r)if(U&&U.then){if(t.__u|=128|c,r){for(~(y=r.indexOf(a||void 0))||(y=r.length);(C=r[y-1])&&C.nodeType==8;)y--;for(;y<r.length;y++)if(C=r[y])if(r[y]=null,R){if(C==S)break}else{if(C.nodeType!=8)break;C.data.startsWith("$s")&&(S=Vr(R=C))}}if(!R){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;R=a}(h=Vr(R=t.__c.__z||(t.__c.__z=R)))?(t.__e=R,a=h):t.__e=a,a=a&&a.nextSibling}else r&&r.some(Ii);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),U&&U.then||Bh(t),fe.__e(U,t,e)}}else a=t.__e=td(e.__e,t,e,n,s,r,o,c,l,i);return(h=fe.diffed)&&h(t),a}function Vr(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function Bh(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(Bh))}function zh(i,t,e){for(var n=0;n<e.length;)lc(e[n++],e[n++],e[n++]);fe.__c&&fe.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){fe.__e(r,s.__v)}})}function td(i,t,e,n,s,r,o,a,c,l){var h,d,u,f,g,v,m,p,x=e.props||to,M=t.props,_=t.type;if(_=="svg"?s="http://www.w3.org/2000/svg":_=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((g=r[h])&&(_?g.localName==_:g.nodeType==3)){i=g,r[h]=null;break}}if(!i){if(p=l.ownerDocument||document,!_)return p.createTextNode(M);i=p.createElementNS(s,_,M.is?M:l),a&&(fe.__m&&fe.__m(t,r),a=!1),r=null}if(_){if(l=_=="template"&&i.content||i,r=_=="textarea"&&M.defaultValue!=null?null:r&&Dh.call(l.childNodes),!a&&r)for(x={},h=0;h<i.attributes.length;h++)x[(g=i.attributes[h]).name]=g.value;for(h in x)g=x[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in M||h=="value"&&"defaultValue"in M||h=="checked"&&"defaultChecked"in M||cr(i,h,null,g,s);for(h in M)g=M[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?d=g:h=="value"?v=g:h=="checked"?m=g:a&&typeof g!="function"||x[h]===g||cr(i,h,g,x[h],s);d?(a||u&&(d.__html==u.__html||d.__html==i.innerHTML)||(i.innerHTML=d.__html),t.__k=[]):(u&&(i.textContent=""),(_=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&ju.test(_))&&(s="http://www.w3.org/1999/xhtml"),Fh(l,ac(f)?f:[f],t,e,n,s,r,o,r?r[0]:e.__k&&pi(e,0),a,c),r&&r.some(Ii)),a&&_!="textarea"||(h="value",_=="progress"&&v==null?i.removeAttribute(h):v==null||v===i[h]&&(_!="progress"||v)||cr(i,h,v,x[h],s),h="checked",m!=null&&m!=i[h]&&cr(i,h,m,x[h],s))}else x===M||a&&i.data==M||(i.data=M);return i}function lc(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){fe.__e(s,e)}}function hc(i,t,e){var n,s,r,o;if(fe.unmount&&fe.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||lc(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){fe.__e(a,t)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&hc(n[o],t,typeof i.type!="function"||e&&!i.props.__P);!e&&(n=i.__c)&&(n=n.__z)&&(s=Vr(n,r=[]))&&(n==i.__e&&r.some(Ii),Ii(s),Ii(n)),e||Ii(i.__e),i.__e=i.__c=i.__=null}function ed(i,t,e){return this.constructor(i,e)}function nd(i,t){var e,n,s,r;fe.__&&fe.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=Hr(Oi,{children:[i]}),s=[],r=[],cc(t,t.__k,n||to,to,t.namespaceURI,n?null:t.firstChild?Dh.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),zh(s,t.__k,r),t.__k.props.children=null}fe={__e:function(i,t,e,n){for(var s,r,o;t=t.__;)if((s=t.__c)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw Qr=0,i}},Ph=0,Gr.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=Fi({},this.state)),typeof i=="function"&&(i=i(Fi({},e),this.props)),i&&(Fi(e,i),this.__v&&(t&&this.__k.push(t),Hc(this)))},Gr.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),Hc(this))},Gr.prototype.render=Oi,li=[],Qr=0,Ih=function(i,t){return i.__v.__b-t.__v.__b},kr=Symbol(),Lh=/(PointerCapture)$|Capture$/i,oc=0,aa={};var id=Symbol.for("pv"),sd=0;function lt(i,t,e,n,s,r){t||(t={});var o,a,c=t;if("ref"in c&&typeof i!="function")for(a in c={},t)a=="ref"?o=t[a]:c[a]=t[a];var l={type:i,props:c,key:e,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:id,__v:--sd,__i:-1,__u:0};return fe.vnode&&fe.vnode(l),l}class rd{constructor(t,e){this.world=t,this.id=e}add(t,e){return this.world.addComponent(t,this.id,e),this}get(t){return this.world.getComponent(t,this.id)}has(t){return this.world.hasComponent(t,this.id)}delete(t){return t===void 0?this.world.removeEntity(this.id):this.world.deleteComponent(t,this.id),this}}class od{constructor(){J(this,"nextCompId",0);J(this,"nextEntityId",1);J(this,"entities",new Map);J(this,"componentMap",new Map);J(this,"systems",[])}defineComponent(t,e){const n=e??(()=>null),s={id:this.nextCompId++,factory:n,store:new Map};return Object.defineProperty(s,"name",{value:t,enumerable:!1}),this.componentMap.set(s.id,s),s}createEntity(){const t=this.nextEntityId++,e=new rd(this,t);return this.entities.set(t,e),e}getEntity(t){return this.entities.get(t)}removeEntity(t){if(this.entities.delete(t))for(const e of this.componentMap.values())e.store.delete(t)}query(...t){return this.match(t)}defineSystem(t,e={}){this.systems.push({fn:t,with:e.with?[...e.with]:[],without:e.without?[...e.without]:[]})}step(t){for(const e of this.systems){const n=this.match(e.with);if(n.length>0&&e.without.length>0){let s=0;for(let r=0;r<n.length;r++){const o=n[r];this.hasAny(o.id,e.without)||(n[s++]=o)}n.length=s}e.fn(n,{dt:t})}}clear(){this.entities.clear(),this.nextEntityId=1;for(const t of this.componentMap.values())t.store.clear()}addComponent(t,e,n){if(!this.entities.has(e))return;const s=this.componentMap.get(t.id);s.store.set(e,n===void 0?s.factory():n)}getComponent(t,e){return this.componentMap.get(t.id).store.get(e)}hasComponent(t,e){return this.componentMap.get(t.id).store.has(e)}deleteComponent(t,e){this.componentMap.get(t.id).store.delete(e)}hasAny(t,e){for(let n=0;n<e.length;n++)if(e[n].store.has(t))return!0;return!1}match(t){const e=t.length;if(e===0)return[];let n=t[0];for(let o=1;o<e;o++)t[o].store.size<n.store.size&&(n=t[o]);const s=n.store;if(s.size===0)return[];const r=[];for(const o of s.keys()){let a=!0;for(let c=0;c<e;c++){const l=t[c];if(l!==n&&!l.store.has(o)){a=!1;break}}if(a){const c=this.entities.get(o);c&&r.push(c)}}return r}}function ad(){return new od}const Ue={cannon:{id:"cannon",displayName:"Cannon",cost:50,range:2.5,cooldown:1.2,targeting:"first",payload:{type:"projectile",damage:12,speed:24,radius:.8},meshRecipe:"cannon",color:[.35,.55,.8],upgradeTiers:[{cost:75,rangeMultiplier:1.15,cooldownMultiplier:.9,damageMultiplier:1.4},{cost:150,rangeMultiplier:1.2,cooldownMultiplier:.85,damageMultiplier:1.6}]},sniper:{id:"sniper",displayName:"Sniper",cost:90,range:4.5,cooldown:2.2,targeting:"strongest",payload:{type:"projectile",damage:40,radius:0,speed:40},meshRecipe:"sniper",color:[.75,.3,.4],upgradeTiers:[{cost:120,rangeMultiplier:1.2,cooldownMultiplier:.92,damageMultiplier:1.5},{cost:260,rangeMultiplier:1.25,cooldownMultiplier:.9,damageMultiplier:1.8}]},splash:{id:"splash",displayName:"Bomber",cost:80,range:2.8,cooldown:1.8,targeting:"closest",payload:{type:"aoe",damage:8,radius:1.6,speed:18},meshRecipe:"bomber",color:[.8,.7,.3],upgradeTiers:[{cost:100,rangeMultiplier:1.1,cooldownMultiplier:.9,damageMultiplier:1.3},{cost:200,rangeMultiplier:1.15,cooldownMultiplier:.88,damageMultiplier:1.6}]},frost:{id:"frost",displayName:"Frost",cost:70,range:2.2,cooldown:1,targeting:"closest",payload:{type:"projectile",damage:3,speed:28,status:{type:"slow",factor:.5,duration:1.5}},meshRecipe:"frost",color:[.4,.75,.85],upgradeTiers:[{cost:90,rangeMultiplier:1.1,cooldownMultiplier:.85,damageMultiplier:1.2},{cost:180,rangeMultiplier:1.15,cooldownMultiplier:.8,damageMultiplier:1.4}]}},ca={grunt:{id:"grunt",displayName:"Grunt",reward:5,health:20,speed:2.2,damage:1,meshRecipe:"grunt",color:[.75,.35,.35]},runner:{id:"runner",displayName:"Runner",reward:7,health:12,speed:4.2,damage:1,meshRecipe:"runner",color:[.85,.6,.25]},tank:{id:"tank",displayName:"Tank",reward:18,health:90,speed:1.4,damage:3,statusResistance:.5,meshRecipe:"tank",color:[.45,.6,.4]},boss:{id:"boss",displayName:"Boss",reward:60,health:600,speed:1.2,damage:10,meshRecipe:"boss",color:[.6,.25,.7]}},kh={"plain-01":{id:"plain-01",displayName:"Open Fields",width:16,height:12,tiles:new Array(16*12).fill(0).map((i,t)=>{const e=t%16,n=Math.floor(t/16);return e===2&&n<=3||e===13&&n>=3&&n<=8||n===3&&e>=2&&e<=13||n===8&&e>=0&&e<=13?1:0}),waypoints:[2,50,61,141,128],startWave:{groups:[{defId:"grunt",count:8,spacing:.8},{defId:"runner",count:4,spacing:.5}]}}},Xt=ad();function Hh(i,t){var a;const e=Ue[i];if(!e)throw new Error(`Unknown tower def: ${i}`);let n=e.range,s=e.cooldown,r=e.payload.damage;for(let c=0;c<t;c++){const l=(a=e.upgradeTiers)==null?void 0:a[c];if(!l)break;n*=l.rangeMultiplier,s*=l.cooldownMultiplier,r*=l.damageMultiplier}const o=e.payload;return{range:n,cooldown:s,damage:r,kind:o.type,projectileSpeed:o.speed??0,splashRadius:o.radius??0,status:o.status?o.status.type==="burn"?{kind:"burn",factor:0,damagePerSecond:o.status.damagePerSecond,duration:o.status.duration}:{kind:"slow",factor:o.status.factor,damagePerSecond:0,duration:o.status.duration}:void 0}}const Qt=Xt.defineComponent("Position"),Qn=Xt.defineComponent("Velocity"),Ke=Xt.defineComponent("Health"),Re=Xt.defineComponent("Enemy"),Xe=Xt.defineComponent("Status"),ye=Xt.defineComponent("Tower"),js=Xt.defineComponent("Projectile"),Tn=Xt.defineComponent("Movable"),Fe=Xt.defineComponent("Dead");Xt.defineComponent("SpawnPoint");Xt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(Qt),s=e.get(Qn);n.x+=s.dx*t,n.y+=s.dy*t}},{with:[Qt,Qn]});Xt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(ye);n.cooldownTimer>0&&(n.cooldownTimer=Math.max(0,n.cooldownTimer-t)),n.recoil>0&&(n.recoil=Math.max(0,n.recoil-t*6))}},{with:[ye]});Xt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(Xe);n.remaining-=t,n.kind==="burn"&&n.damagePerSecond>0&&(e.get(Ke).current-=n.damagePerSecond*t),n.remaining<=0&&e.delete(Xe)}},{with:[Xe,Ke],without:[Fe]});function cd(){Xt.clear()}let la=null;function ha(i){la=i}function rn(){if(!la)throw new Error("Sim context not set. Call setContext before stepping.");return la}Xt.defineSystem((i,{dt:t})=>{const e=rn(),n=e.map.waypoints,s=n.length-1;for(const r of i){const o=r.get(Qt),a=r.get(Qn),c=r.get(Re);let l=c.speed;if(r.has(Xe)){const d=r.get(Xe);d.kind==="slow"&&d.remaining>0&&(l*=Math.max(.1,1-d.factor))}let h=l*t;for(;h>0&&c.waypointIndex<=s;){const d=n[c.waypointIndex],u=e.tileCenterX[d],f=e.tileCenterY[d],g=u-o.x,v=f-o.y,m=Math.hypot(g,v);if(m<=Math.max(.06,h)){if(o.x=u,o.y=f,h-=m,c.waypointIndex++,c.waypointIndex>s){a.dx=0,a.dy=0,e.lives=Math.max(0,e.lives-c.damage),e.onLivesChange(e.lives),e.onEnemyReachesEnd(),r.add(Fe,null);break}}else{a.dx=g/m*l,a.dy=v/m*l;break}}}},{with:[Qt,Qn,Re,Tn],without:[Fe]});class ld{constructor(t=4){J(this,"cellSize");J(this,"cellW");J(this,"cellH");J(this,"map",new Map);J(this,"_px",new Float32Array(0));J(this,"_py",new Float32Array(0));this.cellSize=t,this.cellW=0,this.cellH=0}resize(t,e){const n=Math.max(1,Math.ceil(t/this.cellSize)),s=Math.max(1,Math.ceil(e/this.cellSize));n!==this.cellW||s!==this.cellH?(this.cellW=n,this.cellH=s,this.map.clear()):this.clear()}key(t,e){return e*this.cellW+t}clampCell(t,e){return t=Math.max(0,Math.min(this.cellW-1,t)),e=Math.max(0,Math.min(this.cellH-1,e)),{cx:t,cy:e}}insert(t,e,n){const{cx:s,cy:r}=this.clampCell(Math.floor(e/this.cellSize),Math.floor(n/this.cellSize));let o=this.map.get(this.key(s,r));o||(o=new Set,this.map.set(this.key(s,r),o)),o.add(t)}clear(){for(const t of this.map.values())t.clear()}query(t,e,n,s){s.length=0;const r=Math.max(0,Math.floor((t-n)/this.cellSize)),o=Math.min(this.cellW-1,Math.floor((t+n)/this.cellSize)),a=Math.max(0,Math.floor((e-n)/this.cellSize)),c=Math.min(this.cellH-1,Math.floor((e+n)/this.cellSize)),l=n*n;for(let d=a;d<=c;d++)for(let u=r;u<=o;u++){const f=this.map.get(this.key(u,d));if(f)for(const g of f)s.push(g)}let h=s.length;for(let d=0;d<h;d++){const u=this._px[s[d]]-t,f=this._py[s[d]]-e;u*u+f*f>l&&(s[d]=s[--h],d--)}s.length=h}setPositions(t,e){this._px=t,this._py=e}}const Ys=new ld(4);let Li=new Float32Array(4096),Zs=new Float32Array(4096);const lr=[];function hd(i){if(i<Li.length)return;let t=Li.length*2;for(;t<=i;)t*=2;const e=new Float32Array(t),n=new Float32Array(t);e.set(Li),n.set(Zs),Li=e,Zs=n}Xt.defineSystem(()=>{const i=rn();Ys.resize(i.width,i.height);for(const t of Xt.query(Qt,Re)){if(t.has(Fe))continue;const e=t.get(Qt);hd(t.id),Li[t.id]=e.x,Zs[t.id]=e.y,Ys.insert(t.id,e.x,e.y)}Ys.setPositions(Li,Zs)},{});Xt.defineSystem(i=>{const t=rn(),e=t.map.waypoints;Ys.setPositions(Li,Zs);for(const n of i){const s=n.get(ye),r=n.get(Qt),o=s.range*s.range;if(s.targetId!=null){const l=Xt.getEntity(s.targetId);if(l&&l.has(Re)&&l.has(Qt)&&!l.has(Fe)){const h=l.get(Qt),d=h.x-r.x,u=h.y-r.y;if(d*d+u*u<=o)continue}}lr.length=0,Ys.query(r.x,r.y,s.range,lr);let a=null,c=1/0;for(let l=0;l<lr.length;l++){const h=Xt.getEntity(lr[l]);if(!h||!h.has(Re)||h.has(Fe))continue;const d=h.get(Re),u=h.get(Qt),f=u.x-r.x,g=u.y-r.y,v=f*f+g*g;if(v>o)continue;let m;switch(s.targeting){case"closest":m=v;break;case"strongest":m=-h.get(Ke).current;break;case"last":{const p=e[Math.min(d.waypointIndex,e.length-1)],x=Math.hypot(t.tileCenterX[p]-u.x,t.tileCenterY[p]-u.y);m=d.waypointIndex-x*.01;break}case"first":default:{const p=e[Math.min(d.waypointIndex,e.length-1)],x=Math.hypot(t.tileCenterX[p]-u.x,t.tileCenterY[p]-u.y);m=-d.waypointIndex+x*.01;break}}m<c&&(c=m,a=h.id)}s.targetId=a}},{with:[Qt,ye]});Xt.defineSystem(i=>{for(const t of i){const e=t.get(ye);if(e.cooldownTimer>0||e.targetId==null)continue;const n=Xt.getEntity(e.targetId);if(!n||!n.has(Re)||n.has(Fe)){e.targetId=null;continue}const s=t.get(Qt),r=n.get(Qt);let o=r.x-s.x,a=r.y-s.y;const c=Math.hypot(o,a)||1;if(o/=c,a/=c,e.recoil=1,e.kind==="beam"){ud(n,e.damage,e.status),e.cooldownTimer=e.cooldown;continue}const l=Xt.createEntity();l.add(Qt,{x:s.x,y:s.y}),l.add(Qn,{dx:o*e.projectileSpeed,dy:a*e.projectileSpeed}),l.add(js,{targetId:e.targetId,targetX:r.x,targetY:r.y,speed:e.projectileSpeed,damage:e.damage,radius:e.splashRadius,kind:e.kind,visual:e.defId==="cannon"?"shell":e.defId==="splash"?"bomb":e.defId==="sniper"?"bullet":e.defId==="frost"?"frost":e.kind==="aoe"?"bomb":"shell",tracer:e.defId==="sniper"||e.defId==="frost",status:e.status}),l.add(Tn,null),e.cooldownTimer=e.cooldown}},{with:[ye,Tn]});function ud(i,t,e){if(!i||!i.has(Ke)||i.has(Fe)||(i.get(Ke).current-=t,!e))return;const n=i.has(Re)?i.get(Re).statusResistance:0,s=Math.max(0,e.factor*(1-n)),r=e.kind==="burn"?e.damagePerSecond:0;if(i.has(Xe)){const o=i.get(Xe);if(o.remaining>0&&o.kind===e.kind){o.factor=Math.max(o.factor,s),o.damagePerSecond=Math.max(o.damagePerSecond,r),o.remaining=Math.max(o.remaining,e.duration);return}}i.add(Xe,{kind:e.kind,factor:s,damagePerSecond:r,remaining:e.duration})}Xt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(js),s=e.get(Qt),r=n.targetId!=null?Xt.getEntity(n.targetId):null;if(r&&r.has(Re)&&r.has(Qt)&&!r.has(Fe)){const d=r.get(Qt);n.targetX=d.x,n.targetY=d.y}if(n.targetX==null||n.targetY==null){e.delete();continue}const o=n.targetX-s.x,a=n.targetY-s.y,c=Math.hypot(o,a),l=Math.max(.4,n.speed*t);if(c<=l){dd(n,{x:n.targetX,y:n.targetY}),e.delete();continue}const h=e.get(Qn);h.dx=o/c*n.speed,h.dy=a/c*n.speed}},{with:[Qt,Qn,js,Tn]});function dd(i,t){if(i.kind==="aoe"&&i.radius>0){const e=i.radius*i.radius;for(const n of Xt.query(Re,Ke,Tn)){if(n.has(Fe))continue;const s=n.get(Qt),r=s.x-t.x,o=s.y-t.y;r*r+o*o<=e&&(n.get(Ke).current-=i.damage,Vc(n,i.status))}}else{const e=i.targetId!=null?Xt.getEntity(i.targetId):null;e&&e.has(Ke)&&!e.has(Fe)&&(e.get(Ke).current-=i.damage,Vc(e,i.status))}}function Vc(i,t){if(!t)return;const e=i.has(Re)?i.get(Re).statusResistance:0,n=Math.max(0,t.factor*(1-e)),s=t.kind==="burn"?t.damagePerSecond:0;if(i.has(Xe)){const r=i.get(Xe);if(r.remaining>0&&r.kind===t.kind){r.factor=Math.max(r.factor,n),r.damagePerSecond=Math.max(r.damagePerSecond,s),r.remaining=Math.max(r.remaining,t.duration);return}}i.add(Xe,{kind:t.kind,factor:n,damagePerSecond:s,remaining:t.duration})}Xt.defineSystem((i,{dt:t})=>{const e=rn();if(e.waveActive){let n=!0;for(const s of e.waveGroups)if(s.spawned<s.count){for(s.timer+=t;s.timer>=s.spacing&&s.spawned<s.count;)s.timer-=s.spacing,pd(e,s.defId),s.spawned++;s.spawned<s.count&&(n=!1)}n&&fd()===0&&md(e)}},{});function fd(){let i=0;for(const t of Xt.query(Re,Tn))t.has(Fe)||i++;return i}function pd(i,t){const e=ca[t];if(!e)return;const n=Math.max(1,i.waveIndex),s=1+(n-1)*.16+Math.pow(Math.max(0,n-6),1.6)*.12,r=1+Math.min(.45,(n-1)*.018),o=Math.max(1,Math.round(e.reward/(1+(n-1)*.05))),a=i.map.waypoints[0],c=Xt.createEntity();c.add(Qt,{x:i.tileCenterX[a],y:i.tileCenterY[a]}),c.add(Qn,{dx:0,dy:0}),c.add(Ke,{current:Math.round(e.health*s),max:Math.round(e.health*s)}),c.add(Re,{defId:e.id,waypointIndex:0,reward:o,damage:e.damage,statusResistance:Math.min(.85,(e.statusResistance??0)+Math.max(0,n-8)*.015),speed:e.speed*r}),c.add(Tn,null)}function md(i){i.waveActive=!1,i.betweenWaves=!0,i.waveGroups=[],i.onWaveCleared()}Xt.defineSystem(i=>{const t=rn();let e=!1;for(const n of i)n.get(Ke).current<=0&&(n.has(Re)&&(t.gold+=n.get(Re).reward,e=!0),n.add(Fe,null));e&&t.onGoldChange(t.gold)},{with:[Ke],without:[Fe]});Xt.defineSystem(i=>{for(const t of i)t.delete()},{with:[Fe]});function Wc(i,t){const e=kh[i];if(!e)throw new Error(`Unknown map: ${i}`);const n=new Float32Array(e.width*e.height),s=new Float32Array(e.width*e.height);for(let r=0;r<e.height;r++)for(let o=0;o<e.width;o++){const a=r*e.width+o;n[a]=o+.5,s[a]=r+.5}return{map:e,width:e.width+1,height:e.height+1,tileCenterX:n,tileCenterY:s,gold:t.gold??200,lives:t.lives??20,waveIndex:0,waveGroups:[],waveActive:!1,betweenWaves:!0,nextId:1,onEnemyReachesEnd:()=>{},onGoldChange:()=>{},onLivesChange:()=>{},onWaveCleared:()=>{}}}function Xc(i){if(i.waveActive)return;i.waveIndex++;const t=i.waveIndex,e=i.map.startWave,n=1+(t-1)*.18,s=1+(t-1)*.04,r=e.groups.map(o=>({defId:o.defId,count:Math.round(o.count*n),spacing:Math.max(.25,o.spacing/s),spawned:0,timer:0}));if(t>=4&&t%4===0&&r.push({defId:"runner",count:Math.round(5+t*.8),spacing:Math.max(.25,.5/s),spawned:0,timer:-.8}),t>=2){const o=t>=5&&t%5===0;r.push({defId:"tank",count:Math.floor(t*(o?.8:.5)),spacing:Math.max(.9,2.2/s),spawned:0,timer:-1.5})}if(t>=6){const o=1+Math.floor((t-6)/4);r.push({defId:"boss",count:o,spacing:Math.max(2,5/s),spawned:0,timer:-3.5})}i.waveGroups=r,i.waveActive=!0,i.betweenWaves=!1}function gd(i){return 25+i.waveIndex*8}const Mo=1/60,Yc=8;let ls=0,Wr=0,Gh=1,uc=!1,qs=0,ua=()=>{};function qc(i,t){Wh(),ha(i),ua=t,ls=0,uc=!0,Wr=performance.now(),qs=requestAnimationFrame(Vh)}function Vh(i){if(!uc)return;if(qs=requestAnimationFrame(Vh),rn().lives<=0){Wr=i,ls=0,ua();return}const t=Math.min(.25,Math.max(0,(i-Wr)/1e3));ls+=t*Gh,Wr=i;let e=0;for(;ls>=Mo&&e<Yc;)Xt.step(Mo),ls-=Mo,e++;e===Yc&&(ls=0),ua()}function _d(i){Gh=i}function Wh(){uc=!1,qs&&(cancelAnimationFrame(qs),qs=0)}const yo=["first","strongest","closest","last"];function vd(i){const t=i.get(ye),e=yo.indexOf(t.targeting??"first");return t.targeting=yo[(e+1)%yo.length],t.targetId=null,t.targeting}function dc(i,t,e){if(t<0||e<0||t>=i.map.width||e>=i.map.height)return!1;const n=e*i.map.width+t;return i.map.tiles[n]!==0?!1:fc(t,e)==null}function fc(i,t){for(const e of Xt.query(ye,Tn)){const n=e.get(Qt);if(Math.floor(n.x)===i&&Math.floor(n.y)===t)return e}return null}function xd(i,t,e,n){const s=Ue[n];if(!s)return{ok:!1,reason:"unknown-tower"};if(i.gold<s.cost)return{ok:!1,reason:"not-enough-gold"};if(!dc(i,t,e))return{ok:!1,reason:"invalid-tile"};if(fc(t,e))return{ok:!1,reason:"occupied"};const r=Hh(n,0),o=Xt.createEntity();return o.add(Qt,{x:t+.5,y:e+.5}),o.add(ye,{defId:s.id,tier:0,targeting:n==="sniper"?"strongest":"first",cooldownTimer:0,targetId:null,recoil:0,range:r.range,cooldown:r.cooldown,damage:r.damage,kind:r.kind,projectileSpeed:r.projectileSpeed,splashRadius:r.splashRadius,status:r.status}),o.add(Tn,null),i.gold-=s.cost,i.onGoldChange(i.gold),{ok:!0,entity:o}}function Md(i,t){var a;const e=t.get(ye),n=Ue[e.defId],s=e.tier,r=(a=n.upgradeTiers)==null?void 0:a[s];if(!r)return{ok:!1,reason:"max-tier"};if(i.gold<r.cost)return{ok:!1,reason:"not-enough-gold"};e.tier=s+1;const o=Hh(e.defId,e.tier);return e.range=o.range,e.cooldown=o.cooldown,e.damage=o.damage,e.kind=o.kind,e.projectileSpeed=o.projectileSpeed,e.splashRadius=o.splashRadius,e.status=o.status,i.gold-=r.cost,i.onGoldChange(i.gold),{ok:!0}}function yd(i,t){var o,a;if(!t||!t.has(ye))return{ok:!1,reason:"unknown-tower"};const e=t.get(ye),n=Ue[e.defId];let s=n.cost;for(let c=0;c<e.tier;c++)s+=((a=(o=n.upgradeTiers)==null?void 0:o[c])==null?void 0:a.cost)??0;const r=i.betweenWaves?1:.7;return s=Math.floor(s*r),i.gold+=s,i.onGoldChange(i.gold),t.delete(),{ok:!0}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pc="170",Sd=0,$c=1,wd=2,Xh=1,Yh=2,Wn=3,mi=0,He=1,pn=2,jn=0,us=1,on=2,no=3,jc=4,Ed=5,Ci=100,bd=101,Td=102,Ad=103,Cd=104,Rd=200,Pd=201,Id=202,Ld=203,da=204,fa=205,Dd=206,Ud=207,Nd=208,Fd=209,Od=210,Bd=211,zd=212,kd=213,Hd=214,pa=0,ma=1,ga=2,ms=3,_a=4,va=5,xa=6,Ma=7,qh=0,Gd=1,Vd=2,di=0,$h=1,jh=2,Zh=3,mc=4,Wd=5,Kh=6,Jh=7,Qh=300,gs=301,_s=302,ya=303,Sa=304,mo=306,Ks=1e3,Di=1001,wa=1002,cn=1003,Xd=1004,hr=1005,Ln=1006,So=1007,Ui=1008,ti=1009,tu=1010,eu=1011,Js=1012,gc=1013,zi=1014,Dn=1015,Zn=1016,_c=1017,vc=1018,vs=1020,nu=35902,iu=1021,su=1022,wn=1023,ru=1024,ou=1025,ds=1026,xs=1027,xc=1028,Mc=1029,au=1030,yc=1031,Sc=1033,Xr=33776,Yr=33777,qr=33778,$r=33779,Ea=35840,ba=35841,Ta=35842,Aa=35843,Ca=36196,Ra=37492,Pa=37496,Ia=37808,La=37809,Da=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,ka=37817,Ha=37818,Ga=37819,Va=37820,Wa=37821,jr=36492,Xa=36494,Ya=36495,cu=36283,qa=36284,$a=36285,ja=36286,Yd=3200,qd=3201,lu=0,$d=1,Xn="",Ze="srgb",Es="srgb-linear",go="linear",ae="srgb",Wi=7680,Zc=519,jd=512,Zd=513,Kd=514,hu=515,Jd=516,Qd=517,tf=518,ef=519,Kc=35044,hi=35048,Jc="300 es",Yn=2e3,io=2001;class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wo=Math.PI/180,Za=180/Math.PI;function ir(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function We(i,t,e){return Math.max(t,Math.min(e,i))}function nf(i,t){return(i%t+t)%t}function Eo(i,t,e){return(1-e)*i+e*t}function Ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,s,r,o,a,c,l){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],M=s[4],_=s[7],b=s[2],w=s[5],A=s[8];return r[0]=o*v+a*x+c*b,r[3]=o*m+a*M+c*w,r[6]=o*p+a*_+c*A,r[1]=l*v+h*x+d*b,r[4]=l*m+h*M+d*w,r[7]=l*p+h*_+d*A,r[2]=u*v+f*x+g*b,r[5]=u*m+f*M+g*w,r[8]=u*p+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bo.makeScale(t,e)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bo=new kt;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=so("canvas");return i.style.display="block",i}const Qc={};function Vs(i){i in Qc||(Qc[i]=!0,console.warn(i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function of(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function af(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?go:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const tl=[.64,.33,.3,.6,.15,.06],el=[.2126,.7152,.0722],nl=[.3127,.329],il=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Es]:{primaries:tl,whitePoint:nl,transfer:go,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:tl,whitePoint:nl,transfer:ae,toXYZ:il,fromXYZ:sl,luminanceCoefficients:el,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});let Xi;class cf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=so("canvas")),Xi.width=t.width,Xi.height=t.height;const n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=so("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lf=0;class du{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(To(s[o].image)):r.push(To(s[o]))}else r=To(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;class Ge extends bs{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Di,s=Di,r=Ln,o=Ui,a=wn,c=ti,l=Ge.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ir(),this.name="",this.source=new du(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Qh;Ge.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,s=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(f+1)/2,b=(p+1)/2,w=(h+u)/4,A=(d+v)/4,R=(g+m)/4;return M>_&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=A/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new du(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fu extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const b=Math.sqrt(M),w=Math.atan2(b,p*x);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}const _=a*x;if(c=c*m+u*_,l=l*m+f*_,h=h*m+g*_,d=d*m+v*_,m===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ao.copy(this).projectOnVector(t),this.sub(Ao)}reflect(t){return this.sub(Ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ao=new I,rl=new Un;class Gi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),dr.subVectors(this.max,Ds),Yi.subVectors(t.a,Ds),qi.subVectors(t.b,Ds),$i.subVectors(t.c,Ds),ii.subVectors(qi,Yi),si.subVectors($i,qi),vi.subVectors(Yi,$i);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-vi.z,vi.y,ii.z,0,-ii.x,si.z,0,-si.x,vi.z,0,-vi.x,-ii.y,ii.x,0,-si.y,si.x,0,-vi.y,vi.x,0];return!Co(e,Yi,qi,$i,dr)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,Yi,qi,$i,dr))?!1:(fr.crossVectors(ii,si),e=[fr.x,fr.y,fr.z],Co(e,Yi,qi,$i,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bn=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,ur=new Gi,Yi=new I,qi=new I,$i=new I,ii=new I,si=new I,vi=new I,Ds=new I,dr=new I,fr=new I,xi=new I;function Co(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);const a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=t.dot(xi),l=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ff=new Gi,Us=new I,Ro=new I;class Ts{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Ro)),this.expandByPoint(Us.copy(t.center).sub(Ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new I,Po=new I,pr=new I,ri=new I,Io=new I,mr=new I,Lo=new I;class pu{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Po.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(Po);const r=t.distanceTo(e)*.5,o=-this.direction.dot(pr),a=ri.dot(this.direction),c=-ri.dot(pr),l=ri.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Po).addScaledVector(pr,u),f}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Io.subVectors(e,t),mr.subVectors(n,t),Lo.crossVectors(Io,mr);let o=this.direction.dot(Lo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,t);const c=a*this.direction.dot(mr.crossVectors(ri,mr));if(c<0)return null;const l=a*this.direction.dot(Io.cross(ri));if(l<0||c+l>o)return null;const h=-a*ri.dot(Lo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,g,v,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),oi.crossVectors(n,en),oi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),oi.crossVectors(n,en)),oi.normalize(),gr.crossVectors(en,oi),s[0]=oi.x,s[4]=gr.x,s[8]=en.x,s[1]=oi.y,s[5]=gr.y,s[9]=en.y,s[2]=oi.z,s[6]=gr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],M=n[7],_=n[11],b=n[15],w=s[0],A=s[4],R=s[8],S=s[12],y=s[1],C=s[5],L=s[9],U=s[13],z=s[2],q=s[6],$=s[10],X=s[14],H=s[3],G=s[7],j=s[11],it=s[15];return r[0]=o*w+a*y+c*z+l*H,r[4]=o*A+a*C+c*q+l*G,r[8]=o*R+a*L+c*$+l*j,r[12]=o*S+a*U+c*X+l*it,r[1]=h*w+d*y+u*z+f*H,r[5]=h*A+d*C+u*q+f*G,r[9]=h*R+d*L+u*$+f*j,r[13]=h*S+d*U+u*X+f*it,r[2]=g*w+v*y+m*z+p*H,r[6]=g*A+v*C+m*q+p*G,r[10]=g*R+v*L+m*$+p*j,r[14]=g*S+v*U+m*X+p*it,r[3]=x*w+M*y+_*z+b*H,r[7]=x*A+M*C+_*q+b*G,r[11]=x*R+M*L+_*$+b*j,r[15]=x*S+M*U+_*X+b*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+v*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=d*m*l-v*u*l+v*c*f-a*m*f-d*c*p+a*u*p,M=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,_=h*v*l-g*d*l+g*a*f-o*v*f-h*a*p+o*d*p,b=g*d*c-h*v*c-g*a*u+o*v*u+h*a*m-o*d*m,w=e*x+n*M+s*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=x*A,t[1]=(v*u*r-d*m*r-v*s*f+n*m*f+d*s*p-n*u*p)*A,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*A,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*A,t[4]=M*A,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*A,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*A,t[8]=_*A,t[9]=(g*d*r-h*v*r-g*n*f+e*v*f+h*n*p-e*d*p)*A,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*A,t[12]=b*A,t[13]=(h*v*s-g*d*s+g*n*u-e*v*u-h*n*m+e*d*m)*A,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*A,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,v=o*h,m=o*d,p=a*d,x=c*l,M=c*h,_=c*d,b=n.x,w=n.y,A=n.z;return s[0]=(1-(v+p))*b,s[1]=(f+_)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(u+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+M)*A,s[9]=(m-x)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const l=1/r,h=1/o,d=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===Yn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===io)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*l,f=(n+s)*h;let g,v;if(a===Yn)g=(o+r)*d,v=-2*d;else if(a===io)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new I,Mn=new se,pf=new I(0,0,0),mf=new I(1,1,1),oi=new I,gr=new I,en=new I,ol=new se,al=new Un;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ol.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ol,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class mu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const cl=new I,Zi=new Un,kn=new se,_r=new I,Ns=new I,_f=new I,vf=new Un,ll=new I(1,0,0),hl=new I(0,1,0),ul=new I(0,0,1),dl={type:"added"},xf={type:"removed"},Ki={type:"childadded",child:null},Do={type:"childremoved",child:null};class Se extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new I,e=new An,n=new Un,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new kt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(ul,t)}translateOnAxis(t,e){return cl.copy(t).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ns,_r,this.up):kn.lookAt(_r,Ns,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(kn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Do.child=t,this.dispatchEvent(Do),Do.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new I(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new I,Hn=new I,Uo=new I,Gn=new I,Ji=new I,Qi=new I,fl=new I,No=new I,Fo=new I,Oo=new I,Bo=new ce,zo=new ce,ko=new ce;class Sn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Hn.subVectors(n,e),Uo.subVectors(t,e);const o=yn.dot(yn),a=yn.dot(Hn),c=yn.dot(Uo),l=Hn.dot(Hn),h=Hn.dot(Uo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bo.setScalar(0),zo.setScalar(0),ko.setScalar(0),Bo.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bo,r.x),o.addScaledVector(zo,r.y),o.addScaledVector(ko,r.z),o}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Hn.subVectors(t,e),yn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ji.subVectors(s,n),Qi.subVectors(r,n),No.subVectors(t,n);const c=Ji.dot(No),l=Qi.dot(No);if(c<=0&&l<=0)return e.copy(n);Fo.subVectors(t,s);const h=Ji.dot(Fo),d=Qi.dot(Fo);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ji,o);Oo.subVectors(t,r);const f=Ji.dot(Oo),g=Qi.dot(Oo);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Qi,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return fl.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(fl,a);const p=1/(m+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ho(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Y{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=nf(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ho(o,r,t+1/3),this.g=Ho(o,r,t),this.b=Ho(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Zt.fromWorkingColorSpace(ze.copy(this),t),Math.round(We(ze.r*255,0,255))*65536+Math.round(We(ze.g*255,0,255))*256+Math.round(We(ze.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ze){Zt.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(vr);const n=Eo(ai.h,vr.h,e),s=Eo(ai.s,vr.s,e),r=Eo(ai.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Y;Y.NAMES=gu;let Mf=0;class As extends bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ir(),this.name="",this.blending=us,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends As{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new I,xr=new Dt;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}}class _u extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vu extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yf=0;const un=new se,Go=new Se,ts=new I,nn=new Gi,Fs=new Gi,De=new I;class Le extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?vu:_u)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(nn.min,Fs.min),nn.expandByPoint(De),De.addVectors(nn.max,Fs.max),nn.expandByPoint(De)):(nn.expandByPoint(Fs.min),nn.expandByPoint(Fs.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(t,l),De.add(ts)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;const l=new I,h=new I,d=new I,u=new Dt,f=new Dt,g=new Dt,v=new I,m=new I;function p(R,S,y){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(v),a[S].add(v),a[y].add(v),c[R].add(m),c[S].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,S=x.length;R<S;++R){const y=x[R],C=y.start,L=y.count;for(let U=C,z=C+L;U<z;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const M=new I,_=new I,b=new I,w=new I;function A(R){b.fromBufferAttribute(s,R),w.copy(b);const S=a[R];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);const C=_.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,S=x.length;R<S;++R){const y=x[R],C=y.start,L=y.count;for(let U=C,z=C+L;U<z;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new we(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pl=new se,Mi=new pu,Mr=new Ts,ml=new I,yr=new I,Sr=new I,wr=new I,Vo=new I,Er=new I,gl=new I,br=new I;class Pt extends Se{constructor(t=new Le,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Vo.fromBufferAttribute(d,t),o?Er.addScaledVector(Vo,h):Er.addScaledVector(Vo.sub(e),h))}e.add(Er)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Mr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Mr,ml)===null||Mi.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,b=M;_<b;_+=3){const w=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=Tr(this,p,t,n,l,h,d,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Tr(this,o,t,n,l,h,d,x,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,b=M;_<b;_+=3){const w=_,A=_+1,R=_+2;s=Tr(this,p,t,n,l,h,d,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,M=m+1,_=m+2;s=Tr(this,o,t,n,l,h,d,x,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sf(i,t,e,n,s,r,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===mi,a),c===null)return null;br.copy(a),br.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(br);return l<e.near||l>e.far?null:{distance:l,point:br.clone(),object:i}}function Tr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,yr),i.getVertexPosition(c,Sr),i.getVertexPosition(l,wr);const h=Sf(i,t,e,n,yr,Sr,wr,gl);if(h){const d=new I;Sn.getBarycoord(gl,yr,Sr,wr,d),s&&(h.uv=Sn.getInterpolatedAttribute(s,a,c,l,d,new Dt)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,c,l,d,new Dt)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new I,materialIndex:0};Sn.getNormal(yr,Sr,wr,u.normal),h.face=u,h.barycoord=d}return h}class le extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(v,m,p,x,M,_,b,w,A,R,S){const y=_/A,C=b/R,L=_/2,U=b/2,z=w/2,q=A+1,$=R+1;let X=0,H=0;const G=new I;for(let j=0;j<$;j++){const it=j*C-U;for(let ht=0;ht<q;ht++){const Rt=ht*y-L;G[v]=Rt*x,G[m]=it*M,G[p]=z,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(ht/A),d.push(1-j/R),X+=1}}for(let j=0;j<R;j++)for(let it=0;it<A;it++){const ht=u+it+q*j,Rt=u+it+q*(j+1),Z=u+(it+1)+q*(j+1),B=u+(it+1)+q*j;c.push(ht,Rt,B),c.push(Rt,Z,B),H+=6}a.addGroup(f,H,S),f+=H,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const s in n)t[s]=n[s]}return t}function wf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Qs={clone:Ms,merge:Ve};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ye extends As{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mu extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new I,_l=new Dt,vl=new Dt;class sn extends Mu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,_l,vl),e.subVectors(vl,_l)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class Tf extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(es,ns,t,e);s.layers=this.layers,this.add(s);const r=new sn(es,ns,t,e);r.layers=this.layers,this.add(r);const o=new sn(es,ns,t,e);o.layers=this.layers,this.add(o);const a=new sn(es,ns,t,e);a.layers=this.layers,this.add(a);const c=new sn(es,ns,t,e);c.layers=this.layers,this.add(c);const l=new sn(es,ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class yu extends Ge{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Af extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new le(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:jn});r.uniforms.tEquirect.value=e;const o=new Pt(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Ln),new Tf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Wo=new I,Cf=new I,Rf=new kt;class Ti{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Wo.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Ts,Ar=new I;class wc{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,u-l,m-f,_-p).normalize(),n[1].setComponents(c+r,u+l,m+f,_+p).normalize(),n[2].setComponents(c+o,u+h,m+g,_+x).normalize(),n[3].setComponents(c-o,u-h,m-g,_-x).normalize(),n[4].setComponents(c-a,u-d,m-v,_-M).normalize(),e===Yn)n[5].setComponents(c+a,u+d,m+v,_+M).normalize();else if(e===io)n[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Su(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class mn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*u-o;for(let M=0;M<l;M++){const _=M*d-r;g.push(_,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,_=x+l*(p+1),b=x+1+l*(p+1),w=x+1+l*p;f.push(M,_,w),f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,np=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Km=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,c0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:If,alphahash_pars_fragment:Lf,alphamap_fragment:Df,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:Bf,batching_pars_vertex:zf,batching_vertex:kf,begin_vertex:Hf,beginnormal_vertex:Gf,bsdfs:Vf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:jf,color_fragment:Zf,color_pars_fragment:Kf,color_pars_vertex:Jf,color_vertex:Qf,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:cp,envmap_fragment:lp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:wp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:_p,gradientmap_pars_fragment:vp,lightmap_pars_fragment:xp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:yp,lights_pars_begin:Sp,lights_toon_fragment:Ep,lights_toon_pars_fragment:bp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:zp,map_particle_pars_fragment:kp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Vp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:Yp,morphtarget_vertex:qp,normal_fragment_begin:$p,normal_fragment_maps:jp,normal_pars_fragment:Zp,normal_pars_vertex:Kp,normal_vertex:Jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:cm,dithering_pars_fragment:lm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:_m,skinning_vertex:vm,skinnormal_vertex:xm,specularmap_fragment:Mm,specularmap_pars_fragment:ym,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:Em,transmission_pars_fragment:bm,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Pm,background_frag:Im,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:Bm,distanceRGBA_frag:zm,equirect_vert:km,equirect_frag:Hm,linedashed_vert:Gm,linedashed_frag:Vm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:Ym,meshlambert_frag:qm,meshmatcap_vert:$m,meshmatcap_frag:jm,meshnormal_vert:Zm,meshnormal_frag:Km,meshphong_vert:Jm,meshphong_frag:Qm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:o0,shadow_frag:a0,sprite_vert:c0,sprite_frag:l0},ut={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},In={basic:{uniforms:Ve([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ve([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Y(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ve([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ve([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ve([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Y(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ve([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ve([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ve([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ve([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ve([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ve([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ve([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ve([ut.lights,ut.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};In.physical={uniforms:Ve([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Cr={r:0,b:0,g:0},Si=new An,h0=new se;function u0(i,t,e,n,s,r,o){const a=new Y(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function v(x){let M=!1;const _=g(x);_===null?p(a,c):_&&_.isColor&&(p(_,1),M=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===mo)?(h===void 0&&(h=new Pt(new le(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Ms(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(M.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Si)),h.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ae,(d!==_||u!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pt(new mn(2,2),new Ye({name:"BackgroundMaterial",uniforms:Ms(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(Cr,xu(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m}}function d0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(y,C,L,U,z){let q=!1;const $=d(U,L,C);r!==$&&(r=$,l(r.object)),q=f(y,U,L,z),q&&g(y,U,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(y,C,L,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,C,L){const U=L.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let q=z[C.id];q===void 0&&(q={},z[C.id]=q);let $=q[U];return $===void 0&&($=u(c()),q[U]=$),$}function u(y){const C=[],L=[],U=[];for(let z=0;z<e;z++)C[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,C,L,U){const z=r.attributes,q=C.attributes;let $=0;const X=L.getAttributes();for(const H in X)if(X[H].location>=0){const j=z[H];let it=q[H];if(it===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(it=y.instanceColor)),j===void 0||j.attribute!==it||it&&j.data!==it.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function g(y,C,L,U){const z={},q=C.attributes;let $=0;const X=L.getAttributes();for(const H in X)if(X[H].location>=0){let j=q[H];j===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));const it={};it.attribute=j,j&&j.data&&(it.data=j.data),z[H]=it,$++}r.attributes=z,r.attributesNum=$,r.index=U}function v(){const y=r.newAttributes;for(let C=0,L=y.length;C<L;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){const L=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;L[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),z[y]!==C&&(i.vertexAttribDivisor(y,C),z[y]=C)}function x(){const y=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==y[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function M(y,C,L,U,z,q,$){$===!0?i.vertexAttribIPointer(y,C,L,z,q):i.vertexAttribPointer(y,C,L,U,z,q)}function _(y,C,L,U){v();const z=U.attributes,q=L.getAttributes(),$=C.defaultAttributeValues;for(const X in q){const H=q[X];if(H.location>=0){let G=z[X];if(G===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){const j=G.normalized,it=G.itemSize,ht=t.get(G);if(ht===void 0)continue;const Rt=ht.buffer,Z=ht.type,B=ht.bytesPerElement,tt=Z===i.INT||Z===i.UNSIGNED_INT||G.gpuType===gc;if(G.isInterleavedBufferAttribute){const st=G.data,_t=st.stride,At=G.offset;if(st.isInstancedInterleavedBuffer){for(let It=0;It<H.locationSize;It++)p(H.location+It,st.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let It=0;It<H.locationSize;It++)m(H.location+It);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let It=0;It<H.locationSize;It++)M(H.location+It,it/H.locationSize,Z,j,_t*B,(At+it/H.locationSize*It)*B,tt)}else{if(G.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)p(H.location+st,G.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let st=0;st<H.locationSize;st++)m(H.location+st);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let st=0;st<H.locationSize;st++)M(H.location+st,it/H.locationSize,Z,j,it*B,it/H.locationSize*st*B,tt)}}else if($!==void 0){const j=$[X];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}x()}function b(){R();for(const y in n){const C=n[y];for(const L in C){const U=C[L];for(const z in U)h(U[z].object),delete U[z];delete C[L]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const L in C){const U=C[L];for(const z in U)h(U[z].object),delete U[z];delete C[L]}delete n[y.id]}function A(y){for(const C in n){const L=n[C];if(L[y.id]===void 0)continue;const U=L[y.id];for(const z in U)h(U[z].object),delete U[z];delete L[y.id]}}function R(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function f0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function p0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ti&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Dn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function m0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ti,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,M=x*4;let _=p.clippingState||null;c.value=_,_=h(g,u,M,f);for(let b=0;b!==M;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function g0(i){let t=new WeakMap;function e(o,a){return a===ya?o.mapping=gs:a===Sa&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ya||a===Sa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Af(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ec extends Mu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hs=4,xl=[.125,.215,.35,.446,.526,.582],Ri=20,Xo=new Ec,Ml=new Y;let Yo=null,qo=0,$o=0,jo=!1;const Ai=(1+Math.sqrt(5))/2,is=1/Ai,yl=[new I(-Ai,is,0),new I(Ai,is,0),new I(-is,0,Ai),new I(is,0,Ai),new I(0,Ai,-is),new I(0,Ai,is),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Yo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yo,qo,$o),this._renderer.xr.enabled=jo,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yo=this._renderer.getRenderTarget(),qo=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Zn,format:wn,colorSpace:Es,depthBuffer:!1},s=Sl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_0(r)),this._blurMaterial=v0(r,t,e)}return s}_compileMaterial(t){const e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,Xo)}_sceneToCubeUV(t,e,n,s){const a=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ml),h.toneMapping=di,h.autoClear=!1;const f=new Ne({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Pt(new le,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Ml),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;Rr(s,x*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Rr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Xo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yl[(s-r-1)%yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Pt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let x=0;for(let A=0;A<Ri;++A){const R=A/v,S=Math.exp(-R*R/2);p.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const _=this._sizeLods[s],b=3*_*(s>M-hs?s-M+hs:0),w=4*(this._cubeSize-_);Rr(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(d,Xo)}}function _0(i){const t=[],e=[],n=[];let s=i;const r=i-hs+1+xl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-hs?c=xl[o-i+hs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,R=w>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(S,v*g*w),M.set(u,m*g*w);const y=[w,w,w,w,w,w];_.set(y,p*g*w)}const b=new Le;b.setAttribute("position",new we(x,v)),b.setAttribute("uv",new we(M,m)),b.setAttribute("faceIndex",new we(_,p)),t.push(b),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sl(i,t,e){const n=new En(i,t,e);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function v0(i,t,e){const n=new Float32Array(Ri),s=new I(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wl(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function El(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ya||c===Sa,h=c===gs||c===_s;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ka(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ka(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function M0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function y0(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let M=0,_=x.length;M<_;M+=3){const b=x[M+0],w=x[M+1],A=x[M+2];u.push(b,w,w,A,A,b)}}else if(g!==void 0){const x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const b=M+0,w=M+1,A=M+2;u.push(b,w,w,A,A,b)}}else return;const m=new(uu(u)?vu:_u)(u,1);m.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function S0(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function w0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E0(i,t,e){const n=new WeakMap,s=new ce;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const A=new Float32Array(b*w*4*d),R=new fu(A,b,w,d);R.type=Dn,R.needsUpdate=!0;const S=_*4;for(let C=0;C<d;C++){const L=p[C],U=x[C],z=M[C],q=b*w*4*C;for(let $=0;$<L.count;$++){const X=$*S;g===!0&&(s.fromBufferAttribute(L,$),A[q+X+0]=s.x,A[q+X+1]=s.y,A[q+X+2]=s.z,A[q+X+3]=0),v===!0&&(s.fromBufferAttribute(U,$),A[q+X+4]=s.x,A[q+X+5]=s.y,A[q+X+6]=s.z,A[q+X+7]=0),m===!0&&(s.fromBufferAttribute(z,$),A[q+X+8]=s.x,A[q+X+9]=s.y,A[q+X+10]=s.z,A[q+X+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new Dt(b,w)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class wu extends Ge{constructor(t,e,n,s,r,o,a,c,l,h=ds){if(h!==ds&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=zi),n===void 0&&h===xs&&(n=vs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Eu=new Ge,bl=new wu(1,1),bu=new fu,Tu=new df,Au=new yu,Tl=[],Al=[],Cl=new Float32Array(16),Rl=new Float32Array(9),Pl=new Float32Array(4);function Cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tl[s];if(r===void 0&&(r=new Float32Array(s),Tl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=Al[t];e===void 0&&(e=new Int32Array(t),Al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function P0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Pl.set(n),i.uniformMatrix2fv(this.addr,!1,Pl),Ie(e,n)}}function I0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Rl.set(n),i.uniformMatrix3fv(this.addr,!1,Rl),Ie(e,n)}}function L0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Cl.set(n),i.uniformMatrix4fv(this.addr,!1,Cl),Ie(e,n)}}function D0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function O0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function B0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function H0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bl.compareFunction=hu,r=bl):r=Eu,e.setTexture2D(t||r,s)}function G0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function V0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function W0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bu,s)}function X0(i){switch(i){case 5126:return T0;case 35664:return A0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return W0}}function Y0(i,t){i.uniform1fv(this.addr,t)}function q0(i,t){const e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function $0(i,t){const e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function j0(i,t){const e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Z0(i,t){const e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K0(i,t){const e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J0(i,t){const e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q0(i,t){i.uniform1iv(this.addr,t)}function tg(i,t){i.uniform2iv(this.addr,t)}function eg(i,t){i.uniform3iv(this.addr,t)}function ng(i,t){i.uniform4iv(this.addr,t)}function ig(i,t){i.uniform1uiv(this.addr,t)}function sg(i,t){i.uniform2uiv(this.addr,t)}function rg(i,t){i.uniform3uiv(this.addr,t)}function og(i,t){i.uniform4uiv(this.addr,t)}function ag(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Eu,r[o])}function cg(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tu,r[o])}function lg(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Au,r[o])}function hg(i,t,e){const n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bu,r[o])}function ug(i){switch(i){case 5126:return Y0;case 35664:return q0;case 35665:return $0;case 35666:return j0;case 35674:return Z0;case 35675:return K0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return hg}}class dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X0(e.type)}}class fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}}class pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Zo=/(\w+)(\])?(\[|\.)?/g;function Il(i,t){i.seq.push(t),i.map[t.id]=t}function mg(i,t,e){const n=i.name,s=n.length;for(Zo.lastIndex=0;;){const r=Zo.exec(n),o=Zo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Il(e,l===void 0?new dg(a,i,t):new fg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new pg(a),Il(e,d)),e=d}}}class Zr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ll(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const gg=37297;let _g=0;function vg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Dl=new kt;function xg(i){Zt._getMatrix(Dl,Zt.workingColorSpace,i);const t=`mat3( ${Dl.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ul(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vg(i.getShaderSource(t),o)}else return s}function Mg(i,t){const e=xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yg(i,t){let e;switch(t){case $h:e="Linear";break;case jh:e="Reinhard";break;case Zh:e="Cineon";break;case mc:e="ACESFilmic";break;case Kh:e="AgX";break;case Jh:e="Neutral";break;case Wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pr=new I;function Sg(){Zt.getLuminanceCoefficients(Pr);const i=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Eg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ws(i){return i!==""}function Nl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ja(i){return i.replace(Tg,Cg)}const Ag=new Map;function Cg(i,t){let e=Wt[t];if(e===void 0){const n=Ag.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ja(e)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ol(i){return i.replace(Rg,Pg)}function Pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ig(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _s:t="ENVMAP_MODE_REFRACTION";break}return t}function Ug(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Gd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Fg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ig(e),l=Lg(e),h=Dg(e),d=Ug(e),u=Ng(e),f=wg(e),g=Eg(r),v=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Wt.tonemapping_pars_fragment:"",e.toneMapping!==di?yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=Ja(o),o=Nl(o,e),o=Fl(o,e),a=Ja(a),a=Nl(a,e),a=Fl(a,e),o=Ol(o),a=Ol(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+o,_=x+p+a,b=Ll(s,s.VERTEX_SHADER,M),w=Ll(s,s.FRAGMENT_SHADER,_);s.attachShader(v,b),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(b).trim(),z=s.getShaderInfoLog(w).trim();let q=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{const X=Ul(s,b,"vertex"),H=Ul(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+X+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||z==="")&&($=!1);$&&(C.diagnostics={runnable:q,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(b),s.deleteShader(w),R=new Zr(s,v),S=bg(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,gg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}let Og=0;class Bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zg(t),e.set(t,n)),n}}class zg{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}}function kg(i,t,e,n,s,r,o){const a=new mu,c=new Bg,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,L,U){const z=L.fog,q=U.geometry,$=S.isMeshStandardMaterial?L.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),H=X&&X.mapping===mo?X.image.height:null,G=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const j=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,it=j!==void 0?j.length:0;let ht=0;q.morphAttributes.position!==void 0&&(ht=1),q.morphAttributes.normal!==void 0&&(ht=2),q.morphAttributes.color!==void 0&&(ht=3);let Rt,Z,B,tt;if(G){const re=In[G];Rt=re.vertexShader,Z=re.fragmentShader}else Rt=S.vertexShader,Z=S.fragmentShader,c.update(S),B=c.getVertexShaderID(S),tt=c.getFragmentShaderID(S);const st=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),At=U.isInstancedMesh===!0,It=U.isBatchedMesh===!0,Ht=!!S.map,Nt=!!S.matcap,$t=!!X,D=!!S.aoMap,xe=!!S.lightMap,Gt=!!S.bumpMap,Yt=!!S.normalMap,Et=!!S.displacementMap,ge=!!S.emissiveMap,Lt=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,k=S.clearcoat>0,et=S.dispersion>0,rt=S.iridescence>0,Q=S.sheen>0,bt=S.transmission>0,ft=E&&!!S.anisotropyMap,vt=k&&!!S.clearcoatMap,Kt=k&&!!S.clearcoatNormalMap,at=k&&!!S.clearcoatRoughnessMap,xt=rt&&!!S.iridescenceMap,Ut=rt&&!!S.iridescenceThicknessMap,Ft=Q&&!!S.sheenColorMap,Mt=Q&&!!S.sheenRoughnessMap,jt=!!S.specularMap,Vt=!!S.specularColorMap,pe=!!S.specularIntensityMap,N=bt&&!!S.transmissionMap,dt=bt&&!!S.thicknessMap,K=!!S.gradientMap,nt=!!S.alphaMap,gt=S.alphaTest>0,pt=!!S.alphaHash,Bt=!!S.extensions;let Me=di;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Me=i.toneMapping);const Oe={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Rt,fragmentShader:Z,defines:S.defines,customVertexShaderID:B,customFragmentShaderID:tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:It,batchingColor:It&&U._colorsTexture!==null,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Es,alphaToCoverage:!!S.alphaToCoverage,map:Ht,matcap:Nt,envMap:$t,envMapMode:$t&&X.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:xe,bumpMap:Gt,normalMap:Yt,displacementMap:u&&Et,emissiveMap:ge,normalMapObjectSpace:Yt&&S.normalMapType===$d,normalMapTangentSpace:Yt&&S.normalMapType===lu,metalnessMap:Lt,roughnessMap:P,anisotropy:E,anisotropyMap:ft,clearcoat:k,clearcoatMap:vt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:at,dispersion:et,iridescence:rt,iridescenceMap:xt,iridescenceThicknessMap:Ut,sheen:Q,sheenColorMap:Ft,sheenRoughnessMap:Mt,specularMap:jt,specularColorMap:Vt,specularIntensityMap:pe,transmission:bt,transmissionMap:N,thicknessMap:dt,gradientMap:K,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:gt,alphaHash:pt,combine:S.combine,mapUv:Ht&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:xe&&v(S.lightMap.channel),bumpMapUv:Gt&&v(S.bumpMap.channel),normalMapUv:Yt&&v(S.normalMap.channel),displacementMapUv:Et&&v(S.displacementMap.channel),emissiveMapUv:ge&&v(S.emissiveMap.channel),metalnessMapUv:Lt&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:ft&&v(S.anisotropyMap.channel),clearcoatMapUv:vt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&v(S.sheenRoughnessMap.channel),specularMapUv:jt&&v(S.specularMap.channel),specularColorMapUv:Vt&&v(S.specularColorMap.channel),specularIntensityMapUv:pe&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:dt&&v(S.thicknessMap.channel),alphaMapUv:nt&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Yt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Ht||nt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ht,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ht&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let C;if(y){const L=In[y];C=Qs.clone(L.uniforms)}else C=S.uniforms;return C}function b(S,y){let C;for(let L=0,U=h.length;L<U;L++){const z=h[L];if(z.cacheKey===y){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Fg(i,y,S,r),h.push(C)),C}function w(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function Hg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Gg),n.length>1&&n.sort(u||zl),s.length>1&&s.sort(u||zl)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Vg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new kl,i.set(n,[o])):s>=r.length?(o=new kl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Y};break;case"SpotLight":e={position:new I,direction:new I,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Y,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Y,groundColor:new Y};break;case"RectAreaLight":e={color:new Y,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Xg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Yg=0;function qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $g(i){const t=new Wg,e=Xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new se,o=new se;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,M=0,_=0,b=0,w=0,A=0;l.sort(qg);for(let S=0,y=l.length;S<y;S++){const C=l[S],L=C.color,U=C.intensity,z=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,d+=L.g*U,u+=L.b*U;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],U);A++}else if(C.isDirectionalLight){const $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,H=e.get(C);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=$,f++}else if(C.isSpotLight){const $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(L).multiplyScalar(U),$.distance=z,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[v]=$;const X=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,X.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[v]=X.matrix,C.castShadow){const H=e.get(C);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=q,_++}v++}else if(C.isRectAreaLight){const $=t.get(C);$.color.copy(L).multiplyScalar(U),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=$,m++}else if(C.isPointLight){const $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const X=C.shadow,H=e.get(C);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=$,g++}else if(C.isHemisphereLight){const $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(U),$.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=A,n.version=Yg++)}function c(l,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Hl(i){const t=new $g(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hl(i),t.set(s,[a])):r>=o.length?(a=new Hl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Zg extends As{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kg extends As{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function t_(i,t,e){let n=new wc;const s=new Dt,r=new Dt,o=new ce,a=new Zg({depthPacking:qd}),c=new Kg,l={},h=e.maxTextureSize,d={[mi]:He,[He]:mi,[pn]:pn},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Jg,fragmentShader:Qg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let p=this.type;this.render=function(w,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(jn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=p!==Wn&&this.type===Wn,z=p===Wn&&this.type!==Wn;for(let q=0,$=w.length;q<$;q++){const X=w[q],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const G=H.getFrameExtents();if(s.multiply(G),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,H.mapSize.y=r.y)),H.map===null||U===!0||z===!0){const it=this.type!==Wn?{minFilter:cn,magFilter:cn}:{};H.map!==null&&H.map.dispose(),H.map=new En(s.x,s.y,it),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const j=H.getViewportCount();for(let it=0;it<j;it++){const ht=H.getViewport(it);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),L.viewport(o),H.updateMatrices(X,it),n=H.getFrustum(),_(A,R,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===Wn&&x(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function x(w,A){const R=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,f,v,null)}function M(w,A,R,S){let y=null;const C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const L=y.uuid,U=A.uuid;let z=l[L];z===void 0&&(z={},l[L]=z);let q=z[U];q===void 0&&(q=y.clone(),z[U]=q,A.addEventListener("dispose",b)),y=q}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Wn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=i.properties.get(y);L.light=R}return y}function _(w,A,R,S,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const U=t.update(w),z=w.material;if(Array.isArray(z)){const q=U.groups;for(let $=0,X=q.length;$<X;$++){const H=q[$],G=z[H.materialIndex];if(G&&G.visible){const j=M(w,G,S,y);w.onBeforeShadow(i,w,A,R,U,j,H),i.renderBufferDirect(R,null,U,j,w,H),w.onAfterShadow(i,w,A,R,U,j,H)}}}else if(z.visible){const q=M(w,z,S,y);w.onBeforeShadow(i,w,A,R,U,q,null),i.renderBufferDirect(R,null,U,q,w,null),w.onAfterShadow(i,w,A,R,U,q,null)}}const L=w.children;for(let U=0,z=L.length;U<z;U++)_(L[U],A,R,S,y)}function b(w){w.target.removeEventListener("dispose",b);for(const R in l){const S=l[R],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const e_={[pa]:ma,[ga]:xa,[_a]:Ma,[ms]:va,[ma]:pa,[xa]:ga,[Ma]:_a,[va]:ms};function n_(i,t){function e(){let N=!1;const dt=new ce;let K=null;const nt=new ce(0,0,0,0);return{setMask:function(gt){K!==gt&&!N&&(i.colorMask(gt,gt,gt,gt),K=gt)},setLocked:function(gt){N=gt},setClear:function(gt,pt,Bt,Me,Oe){Oe===!0&&(gt*=Me,pt*=Me,Bt*=Me),dt.set(gt,pt,Bt,Me),nt.equals(dt)===!1&&(i.clearColor(gt,pt,Bt,Me),nt.copy(dt))},reset:function(){N=!1,K=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,K=null,nt=null,gt=null;return{setReversed:function(pt){if(dt!==pt){const Bt=t.get("EXT_clip_control");dt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const Me=gt;gt=null,this.setClear(Me)}dt=pt},getReversed:function(){return dt},setTest:function(pt){pt?st(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(pt){K!==pt&&!N&&(i.depthMask(pt),K=pt)},setFunc:function(pt){if(dt&&(pt=e_[pt]),nt!==pt){switch(pt){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=pt}},setLocked:function(pt){N=pt},setClear:function(pt){gt!==pt&&(dt&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){N=!1,K=null,nt=null,gt=null,dt=!1}}}function s(){let N=!1,dt=null,K=null,nt=null,gt=null,pt=null,Bt=null,Me=null,Oe=null;return{setTest:function(re){N||(re?st(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(re){dt!==re&&!N&&(i.stencilMask(re),dt=re)},setFunc:function(re,_n,Fn){(K!==re||nt!==_n||gt!==Fn)&&(i.stencilFunc(re,_n,Fn),K=re,nt=_n,gt=Fn)},setOp:function(re,_n,Fn){(pt!==re||Bt!==_n||Me!==Fn)&&(i.stencilOp(re,_n,Fn),pt=re,Bt=_n,Me=Fn)},setLocked:function(re){N=re},setClear:function(re){Oe!==re&&(i.clearStencil(re),Oe=re)},reset:function(){N=!1,dt=null,K=null,nt=null,gt=null,pt=null,Bt=null,Me=null,Oe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,M=null,_=null,b=null,w=null,A=new Y(0,0,0),R=0,S=!1,y=null,C=null,L=null,U=null,z=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,X=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),$=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),$=X>=2);let G=null,j={};const it=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),Rt=new ce().fromArray(it),Z=new ce().fromArray(ht);function B(N,dt,K,nt){const gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<K;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(dt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}const tt={};tt[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(ms),Gt(!1),Yt($c),st(i.CULL_FACE),D(jn);function st(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function _t(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function At(N,dt){return d[N]!==dt?(i.bindFramebuffer(N,dt),d[N]=dt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function It(N,dt){let K=f,nt=!1;if(N){K=u.get(dt),K===void 0&&(K=[],u.set(dt,K));const gt=N.textures;if(K.length!==gt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Bt=gt.length;pt<Bt;pt++)K[pt]=i.COLOR_ATTACHMENT0+pt;K.length=gt.length,nt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,nt=!0);nt&&i.drawBuffers(K)}function Ht(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Nt={[Ci]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};Nt[Ad]=i.MIN,Nt[Cd]=i.MAX;const $t={[Rd]:i.ZERO,[Pd]:i.ONE,[Id]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Ud]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Hd]:i.ONE_MINUS_CONSTANT_ALPHA};function D(N,dt,K,nt,gt,pt,Bt,Me,Oe,re){if(N===jn){v===!0&&(_t(i.BLEND),v=!1);return}if(v===!1&&(st(i.BLEND),v=!0),N!==Ed){if(N!==m||re!==S){if((p!==Ci||_!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,_=Ci),re)switch(N){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.ONE,i.ONE);break;case no:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case no:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,b=null,w=null,A.set(0,0,0),R=0,m=N,S=re}return}gt=gt||dt,pt=pt||K,Bt=Bt||nt,(dt!==p||gt!==_)&&(i.blendEquationSeparate(Nt[dt],Nt[gt]),p=dt,_=gt),(K!==x||nt!==M||pt!==b||Bt!==w)&&(i.blendFuncSeparate($t[K],$t[nt],$t[pt],$t[Bt]),x=K,M=nt,b=pt,w=Bt),(Me.equals(A)===!1||Oe!==R)&&(i.blendColor(Me.r,Me.g,Me.b,Oe),A.copy(Me),R=Oe),m=N,S=!1}function xe(N,dt){N.side===pn?_t(i.CULL_FACE):st(i.CULL_FACE);let K=N.side===He;dt&&(K=!K),Gt(K),N.blending===us&&N.transparent===!1?D(jn):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ge(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function Yt(N){N!==Sd?(st(i.CULL_FACE),N!==C&&(N===$c?i.cullFace(i.BACK):N===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),C=N}function Et(N){N!==L&&($&&i.lineWidth(N),L=N)}function ge(N,dt,K){N?(st(i.POLYGON_OFFSET_FILL),(U!==dt||z!==K)&&(i.polygonOffset(dt,K),U=dt,z=K)):_t(i.POLYGON_OFFSET_FILL)}function Lt(N){N?st(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+q-1),G!==N&&(i.activeTexture(N),G=N)}function E(N,dt,K){K===void 0&&(G===null?K=i.TEXTURE0+q-1:K=G);let nt=j[K];nt===void 0&&(nt={type:void 0,texture:void 0},j[K]=nt),(nt.type!==N||nt.texture!==dt)&&(G!==K&&(i.activeTexture(K),G=K),i.bindTexture(N,dt||tt[N]),nt.type=N,nt.texture=dt)}function k(){const N=j[G];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(N){Rt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Rt.copy(N))}function Mt(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function jt(N,dt){let K=l.get(dt);K===void 0&&(K=new WeakMap,l.set(dt,K));let nt=K.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(dt,N.name),K.set(N,nt))}function Vt(N,dt){const nt=l.get(dt).get(N);c.get(dt)!==nt&&(i.uniformBlockBinding(dt,nt,N.__bindingPointIndex),c.set(dt,nt))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,j={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,M=null,_=null,b=null,w=null,A=new Y(0,0,0),R=0,S=!1,y=null,C=null,L=null,U=null,z=null,Rt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:_t,bindFramebuffer:At,drawBuffers:It,useProgram:Ht,setBlending:D,setMaterial:xe,setFlipSided:Gt,setCullFace:Yt,setLineWidth:Et,setPolygonOffset:ge,setScissorTest:Lt,activeTexture:P,bindTexture:E,unbindTexture:k,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:xt,texImage3D:Ut,updateUBOMapping:jt,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:at,texSubImage2D:Q,texSubImage3D:bt,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Ft,viewport:Mt,reset:pe}}function Gl(i,t,e,n){const s=i_(n);switch(e){case iu:return i*t;case ru:return i*t;case ou:return i*t*2;case xc:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case yc:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Aa:return Math.max(i,16)*Math.max(t,8)/4;case Ea:case Ta:return Math.max(i,8)*Math.max(t,8)/2;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jr:case Xa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $a:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i_(i){switch(i){case ti:case tu:return{byteLength:1,components:1};case Js:case eu:case Zn:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case zi:case gc:case Dn:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):so("canvas")}function v(P,E,k){let et=1;const rt=Lt(P);if((rt.width>k||rt.height>k)&&(et=k/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(et*rt.width),bt=Math.floor(et*rt.height);d===void 0&&(d=g(Q,bt));const ft=E?g(Q,bt):d;return ft.width=Q,ft.height=bt,ft.getContext("2d").drawImage(P,0,0,Q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+bt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,k,et,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),E===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){const bt=rt?go:Zt.getTransfer(et);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=bt===ae?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(P,E){let k;return P?E===null||E===zi||E===vs?k=i.DEPTH24_STENCIL8:E===Dn?k=i.DEPTH32F_STENCIL8:E===Js&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zi||E===vs?k=i.DEPTH_COMPONENT24:E===Dn?k=i.DEPTH_COMPONENT32F:E===Js&&(k=i.DEPTH_COMPONENT16),k}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Ln?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function w(P){const E=P.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function A(P){const E=P.target;E.removeEventListener("dispose",A),y(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const k=P.source,et=u.get(k);if(et){const rt=et[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(P),Object.keys(et).length===0&&u.delete(k)}n.remove(P)}function S(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const k=P.source,et=u.get(k);delete et[E.__cacheKey],o.memory.textures--}function y(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let rt=0;rt<E.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const k=P.textures;for(let et=0,rt=k.length;et<rt;et++){const Q=n.get(k[et]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(k[et])}n.remove(P)}let C=0;function L(){C=0}function U(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function z(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function q(P,E){const k=n.get(P);if(P.isVideoTexture&&Et(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const et=P.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,P,E);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+E)}function $(P,E){const k=n.get(P);if(P.version>0&&k.__version!==P.version){Z(k,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+E)}function X(P,E){const k=n.get(P);if(P.version>0&&k.__version!==P.version){Z(k,P,E);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+E)}function H(P,E){const k=n.get(P);if(P.version>0&&k.__version!==P.version){B(k,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+E)}const G={[Ks]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},j={[cn]:i.NEAREST,[Xd]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},it={[jd]:i.NEVER,[ef]:i.ALWAYS,[Zd]:i.LESS,[hu]:i.LEQUAL,[Kd]:i.EQUAL,[tf]:i.GEQUAL,[Jd]:i.GREATER,[Qd]:i.NOTEQUAL};function ht(P,E){if(E.type===Dn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ln||E.magFilter===So||E.magFilter===hr||E.magFilter===Ui||E.minFilter===Ln||E.minFilter===So||E.minFilter===hr||E.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,G[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,G[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,G[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,j[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,it[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==hr&&E.minFilter!==Ui||E.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Rt(P,E){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));const et=E.source;let rt=u.get(et);rt===void 0&&(rt={},u.set(et,rt));const Q=z(E);if(Q!==P.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),rt[Q].usedTimes++;const bt=rt[P.__cacheKey];bt!==void 0&&(rt[P.__cacheKey].usedTimes--,bt.usedTimes===0&&S(E)),P.__cacheKey=Q,P.__webglTexture=rt[Q].texture}return k}function Z(P,E,k){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);const rt=Rt(P,E),Q=E.source;e.bindTexture(et,P.__webglTexture,i.TEXTURE0+k);const bt=n.get(Q);if(Q.version!==bt.__version||rt===!0){e.activeTexture(i.TEXTURE0+k);const ft=Zt.getPrimaries(Zt.workingColorSpace),vt=E.colorSpace===Xn?null:Zt.getPrimaries(E.colorSpace),Kt=E.colorSpace===Xn||ft===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let at=v(E.image,!1,s.maxTextureSize);at=ge(E,at);const xt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type);let Ft=M(E.internalFormat,xt,Ut,E.colorSpace,E.isVideoTexture);ht(et,E);let Mt;const jt=E.mipmaps,Vt=E.isVideoTexture!==!0,pe=bt.__version===void 0||rt===!0,N=Q.dataReady,dt=b(E,at);if(E.isDepthTexture)Ft=_(E.format===xs,E.type),pe&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ft,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,xt,Ut,null));else if(E.isDataTexture)if(jt.length>0){Vt&&pe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,jt[0].width,jt[0].height);for(let K=0,nt=jt.length;K<nt;K++)Mt=jt[K],Vt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,xt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,K,Ft,Mt.width,Mt.height,0,xt,Ut,Mt.data);E.generateMipmaps=!1}else Vt?(pe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,at.width,at.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,xt,Ut,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,at.width,at.height,0,xt,Ut,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Vt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ft,jt[0].width,jt[0].height,at.depth);for(let K=0,nt=jt.length;K<nt;K++)if(Mt=jt[K],E.format!==wn)if(xt!==null)if(Vt){if(N)if(E.layerUpdates.size>0){const gt=Gl(Mt.width,Mt.height,E.format,E.type);for(const pt of E.layerUpdates){const Bt=Mt.data.subarray(pt*gt/Mt.data.BYTES_PER_ELEMENT,(pt+1)*gt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,pt,Mt.width,Mt.height,1,xt,Bt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,at.depth,xt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ft,Mt.width,Mt.height,at.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,at.depth,xt,Ut,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Ft,Mt.width,Mt.height,at.depth,0,xt,Ut,Mt.data)}else{Vt&&pe&&e.texStorage2D(i.TEXTURE_2D,dt,Ft,jt[0].width,jt[0].height);for(let K=0,nt=jt.length;K<nt;K++)Mt=jt[K],E.format!==wn?xt!==null?Vt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,xt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Ft,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,xt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,K,Ft,Mt.width,Mt.height,0,xt,Ut,Mt.data)}else if(E.isDataArrayTexture)if(Vt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ft,at.width,at.height,at.depth),N)if(E.layerUpdates.size>0){const K=Gl(at.width,at.height,E.format,E.type);for(const nt of E.layerUpdates){const gt=at.data.subarray(nt*K/at.data.BYTES_PER_ELEMENT,(nt+1)*K/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,xt,Ut,gt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,Ut,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,at.width,at.height,at.depth,0,xt,Ut,at.data);else if(E.isData3DTexture)Vt?(pe&&e.texStorage3D(i.TEXTURE_3D,dt,Ft,at.width,at.height,at.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,Ut,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,at.width,at.height,at.depth,0,xt,Ut,at.data);else if(E.isFramebufferTexture){if(pe)if(Vt)e.texStorage2D(i.TEXTURE_2D,dt,Ft,at.width,at.height);else{let K=at.width,nt=at.height;for(let gt=0;gt<dt;gt++)e.texImage2D(i.TEXTURE_2D,gt,Ft,K,nt,0,xt,Ut,null),K>>=1,nt>>=1}}else if(jt.length>0){if(Vt&&pe){const K=Lt(jt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ft,K.width,K.height)}for(let K=0,nt=jt.length;K<nt;K++)Mt=jt[K],Vt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt,Ut,Mt):e.texImage2D(i.TEXTURE_2D,K,Ft,xt,Ut,Mt);E.generateMipmaps=!1}else if(Vt){if(pe){const K=Lt(at);e.texStorage2D(i.TEXTURE_2D,dt,Ft,K.width,K.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ut,at)}else e.texImage2D(i.TEXTURE_2D,0,Ft,xt,Ut,at);m(E)&&p(et),bt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function B(P,E,k){if(E.image.length!==6)return;const et=Rt(P,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);const Q=n.get(rt);if(rt.version!==Q.__version||et===!0){e.activeTexture(i.TEXTURE0+k);const bt=Zt.getPrimaries(Zt.workingColorSpace),ft=E.colorSpace===Xn?null:Zt.getPrimaries(E.colorSpace),vt=E.colorSpace===Xn||bt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,xt=[];for(let nt=0;nt<6;nt++)!Kt&&!at?xt[nt]=v(E.image[nt],!0,s.maxCubemapSize):xt[nt]=at?E.image[nt].image:E.image[nt],xt[nt]=ge(E,xt[nt]);const Ut=xt[0],Ft=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),jt=M(E.internalFormat,Ft,Mt,E.colorSpace),Vt=E.isVideoTexture!==!0,pe=Q.__version===void 0||et===!0,N=rt.dataReady;let dt=b(E,Ut);ht(i.TEXTURE_CUBE_MAP,E);let K;if(Kt){Vt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,jt,Ut.width,Ut.height);for(let nt=0;nt<6;nt++){K=xt[nt].mipmaps;for(let gt=0;gt<K.length;gt++){const pt=K[gt];E.format!==wn?Ft!==null?Vt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Ft,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,jt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,0,0,pt.width,pt.height,Ft,Mt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt,jt,pt.width,pt.height,0,Ft,Mt,pt.data)}}}else{if(K=E.mipmaps,Vt&&pe){K.length>0&&dt++;const nt=Lt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,xt[nt].width,xt[nt].height,Ft,Mt,xt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,xt[nt].width,xt[nt].height,0,Ft,Mt,xt[nt].data);for(let gt=0;gt<K.length;gt++){const Bt=K[gt].image[nt].image;Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Bt.width,Bt.height,Ft,Mt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,jt,Bt.width,Bt.height,0,Ft,Mt,Bt.data)}}else{Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ft,Mt,xt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,Ft,Mt,xt[nt]);for(let gt=0;gt<K.length;gt++){const pt=K[gt];Vt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,0,0,Ft,Mt,pt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,gt+1,jt,Ft,Mt,pt.image[nt])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Q.__version=rt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function tt(P,E,k,et,rt,Q){const bt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),vt=M(k.internalFormat,bt,ft,k.colorSpace),Kt=n.get(E),at=n.get(k);if(at.__renderTarget=E,!Kt.__hasExternalTextures){const xt=Math.max(1,E.width>>Q),Ut=Math.max(1,E.height>>Q);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,vt,xt,Ut,E.depth,0,bt,ft,null):e.texImage2D(rt,Q,vt,xt,Ut,0,bt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,at.__webglTexture,0,Gt(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,at.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,E,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const et=E.depthTexture,rt=et&&et.isDepthTexture?et.type:null,Q=_(E.stencilBuffer,rt),bt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Gt(E);Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Q,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,P)}else{const et=E.textures;for(let rt=0;rt<et.length;rt++){const Q=et[rt],bt=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),vt=M(Q.internalFormat,bt,ft,Q.colorSpace),Kt=Gt(E);k&&Yt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,vt,E.width,E.height):Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);const rt=et.__webglTexture,Q=Gt(E);if(E.depthTexture.format===ds)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===xs)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function At(P){const E=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const et=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=et}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");_t(E.__webglFramebuffer,P)}else if(k){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),st(E.__webglDepthbuffer[et],P,!1);else{const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,P,!1);else{const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(P,E,k){const et=n.get(P);E!==void 0&&tt(et.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&At(P)}function Ht(P){const E=P.texture,k=n.get(P),et=n.get(E);P.addEventListener("dispose",A);const rt=P.textures,Q=P.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,o.memory.textures++),Q){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let vt=0;vt<E.mipmaps.length;vt++)k.__webglFramebuffer[ft][vt]=i.createFramebuffer()}else k.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)k.__webglFramebuffer[ft]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(bt)for(let ft=0,vt=rt.length;ft<vt;ft++){const Kt=n.get(rt[ft]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Yt(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<rt.length;ft++){const vt=rt[ft];k.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);const Kt=r.convert(vt.format,vt.colorSpace),at=r.convert(vt.type),xt=M(vt.internalFormat,Kt,at,vt.colorSpace,P.isXRRenderTarget===!0),Ut=Gt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,xt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),st(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ht(i.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)tt(k.__webglFramebuffer[ft][vt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else tt(k.__webglFramebuffer[ft],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ft=0,vt=rt.length;ft<vt;ft++){const Kt=rt[ft],at=n.get(Kt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),ht(i.TEXTURE_2D,Kt),tt(k.__webglFramebuffer,P,Kt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,et.__webglTexture),ht(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)tt(k.__webglFramebuffer[vt],P,E,i.COLOR_ATTACHMENT0,ft,vt);else tt(k.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,ft,0);m(E)&&p(ft),e.unbindTexture()}P.depthBuffer&&At(P)}function Nt(P){const E=P.textures;for(let k=0,et=E.length;k<et;k++){const rt=E[k];if(m(rt)){const Q=x(P),bt=n.get(rt).__webglTexture;e.bindTexture(Q,bt),p(Q),e.unbindTexture()}}}const $t=[],D=[];function xe(P){if(P.samples>0){if(Yt(P)===!1){const E=P.textures,k=P.width,et=P.height;let rt=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(P),ft=E.length>1;if(ft)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const Kt=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,rt,i.NEAREST),c===!0&&($t.length=0,D.length=0,$t.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&($t.push(Q),D.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const Kt=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Gt(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Et(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ge(P,E){const k=P.colorSpace,et=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Es&&k!==Xn&&(Zt.getTransfer(k)===ae?(et!==wn||rt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function Lt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=$,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=It,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Yt}function r_(i,t){function e(n,s=Xn){let r;const o=Zt.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===wn)return i.RGBA;if(n===ru)return i.LUMINANCE;if(n===ou)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===au)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Xr||n===Yr||n===qr||n===$r)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===ba||n===Ta||n===Aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Ra||n===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ca||n===Ra)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ia||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Ga||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jr||n===Xa||n===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jr)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===qa||n===$a||n===ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class o_ extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Je extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a_={type:"move"};class Ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ye({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends bs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const v=new h_,m=e.getContextAttributes();let p=null,x=null;const M=[],_=[],b=new Dt;let w=null;const A=new sn;A.viewport=new ce;const R=new sn;R.viewport=new ce;const S=[A,R],y=new o_;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let B=M[Z];return B===void 0&&(B=new Ko,M[Z]=B),B.getTargetRaySpace()},this.getControllerGrip=function(Z){let B=M[Z];return B===void 0&&(B=new Ko,M[Z]=B),B.getGripSpace()},this.getHand=function(Z){let B=M[Z];return B===void 0&&(B=new Ko,M[Z]=B),B.getHandSpace()};function U(Z){const B=_.indexOf(Z.inputSource);if(B===-1)return;const tt=M[B];tt!==void 0&&(tt.update(Z.inputSource,Z.frame,l||o),tt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<M.length;Z++){const B=_[Z];B!==null&&(_[Z]=null,M[Z].disconnect(B))}C=null,L=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,x=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){const B={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new En(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let B=null,tt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=m.stencil?xs:ds,tt=m.stencil?vs:zi);const _t={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(_t),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new En(u.textureWidth,u.textureHeight,{format:wn,type:ti,depthTexture:new wu(u.textureWidth,u.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Z){for(let B=0;B<Z.removed.length;B++){const tt=Z.removed[B],st=_.indexOf(tt);st>=0&&(_[st]=null,M[st].disconnect(tt))}for(let B=0;B<Z.added.length;B++){const tt=Z.added[B];let st=_.indexOf(tt);if(st===-1){for(let At=0;At<M.length;At++)if(At>=_.length){_.push(tt),st=At;break}else if(_[At]===null){_[At]=tt,st=At;break}if(st===-1)break}const _t=M[st];_t&&_t.connect(tt)}}const $=new I,X=new I;function H(Z,B,tt){$.setFromMatrixPosition(B.matrixWorld),X.setFromMatrixPosition(tt.matrixWorld);const st=$.distanceTo(X),_t=B.projectionMatrix.elements,At=tt.projectionMatrix.elements,It=_t[14]/(_t[10]-1),Ht=_t[14]/(_t[10]+1),Nt=(_t[9]+1)/_t[5],$t=(_t[9]-1)/_t[5],D=(_t[8]-1)/_t[0],xe=(At[8]+1)/At[0],Gt=It*D,Yt=It*xe,Et=st/(-D+xe),ge=Et*-D;if(B.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ge),Z.translateZ(Et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),_t[10]===-1)Z.projectionMatrix.copy(B.projectionMatrix),Z.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const Lt=It+Et,P=Ht+Et,E=Gt-ge,k=Yt+(st-ge),et=Nt*Ht/P*Lt,rt=$t*Ht/P*Lt;Z.projectionMatrix.makePerspective(E,k,et,rt,Lt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function G(Z,B){B===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(B.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let B=Z.near,tt=Z.far;v.texture!==null&&(v.depthNear>0&&(B=v.depthNear),v.depthFar>0&&(tt=v.depthFar)),y.near=R.near=A.near=B,y.far=R.far=A.far=tt,(C!==y.near||L!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,L=y.far),A.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const st=Z.parent,_t=y.cameras;G(y,st);for(let At=0;At<_t.length;At++)G(_t[At],st);_t.length===2?H(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),j(Z,y,st)};function j(Z,B,tt){tt===null?Z.matrix.copy(B.matrixWorld):(Z.matrix.copy(tt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(B.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(B.projectionMatrix),Z.projectionMatrixInverse.copy(B.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Za*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let it=null;function ht(Z,B){if(h=B.getViewerPose(l||o),g=B,h!==null){const tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let st=!1;tt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let At=0;At<tt.length;At++){const It=tt[At];let Ht=null;if(f!==null)Ht=f.getViewport(It);else{const $t=d.getViewSubImage(u,It);Ht=$t.viewport,At===0&&(t.setRenderTargetTextures(x,$t.colorTexture,u.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(x))}let Nt=S[At];Nt===void 0&&(Nt=new sn,Nt.layers.enable(At),Nt.viewport=new ce,S[At]=Nt),Nt.matrix.fromArray(It.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(It.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),At===0&&(y.matrix.copy(Nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Nt)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){const At=d.getDepthInformation(tt[0]);At&&At.isValid&&At.texture&&v.init(t,At,s.renderState)}}for(let tt=0;tt<M.length;tt++){const st=_[tt],_t=M[tt];st!==null&&_t!==void 0&&_t.update(st,B,l||o)}it&&it(Z,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}const Rt=new Su;Rt.setAnimationLoop(ht),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}}const wi=new An,d_=new se;function f_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,wi.copy(_),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const _=M.program;n.uniformBlockBinding(x,_)}function l(x,M){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(x,b);const w=t.render.frame;r[x.id]!==w&&(u(x),r[x.id]=w)}function h(x){const M=d();x.__bindingPointIndex=M;const _=i.createBuffer(),b=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=s[x.id],_=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,A=_.length;w<A;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=R.length;S<y;S++){const C=R[S];if(f(C,w,S,b)===!0){const L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let q=0;q<U.length;q++){const $=U[q],X=v($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,L+z,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,_,b){const w=x.value,A=M+"_"+_;if(b[A]===void 0)return typeof w=="number"||typeof w=="boolean"?b[A]=w:b[A]=w.clone(),!0;{const R=b[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return b[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(x){const M=x.uniforms;let _=0;const b=16;for(let A=0,R=M.length;A<R;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,C=S.length;y<C;y++){const L=S[y],U=Array.isArray(L.value)?L.value:[L.value];for(let z=0,q=U.length;z<q;z++){const $=U[z],X=v($),H=_%b,G=H%X.boundary,j=H+G;_+=G,j!==0&&b-j<X.storage&&(_+=b-j),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=X.storage}}}const w=_%b;return w>0&&(_+=b-w),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class m_{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=di,this.toneMappingExposure=1;const _=this;let b=!1,w=0,A=0,R=null,S=-1,y=null;const C=new ce,L=new ce;let U=null;const z=new Y(0);let q=0,$=e.width,X=e.height,H=1,G=null,j=null;const it=new ce(0,0,$,X),ht=new ce(0,0,$,X);let Rt=!1;const Z=new wc;let B=!1,tt=!1;const st=new se,_t=new se,At=new I,It=new ce,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function $t(){return R===null?H:1}let D=n;function xe(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pc}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),D===null){const F="webgl2";if(D=xe(F,T),D===null)throw xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Gt,Yt,Et,ge,Lt,P,E,k,et,rt,Q,bt,ft,vt,Kt,at,xt,Ut,Ft,Mt,jt,Vt,pe,N;function dt(){Gt=new M0(D),Gt.init(),Vt=new r_(D,Gt),Yt=new p0(D,Gt,t,Vt),Et=new n_(D,Gt),Yt.reverseDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),ge=new w0(D),Lt=new Hg,P=new s_(D,Gt,Et,Lt,Yt,Vt,ge),E=new g0(_),k=new x0(_),et=new Pf(D),pe=new d0(D,et),rt=new y0(D,et,ge,pe),Q=new b0(D,rt,et,ge),Ft=new E0(D,Yt,P),at=new m0(Lt),bt=new kg(_,E,k,Gt,Yt,pe,at),ft=new f_(_,Lt),vt=new Vg,Kt=new jg(Gt),Ut=new u0(_,E,k,Et,Q,f,c),xt=new t_(_,Q,Yt),N=new p_(D,ge,Yt,Et),Mt=new f0(D,Gt,ge),jt=new S0(D,Gt,ge),ge.programs=bt.programs,_.capabilities=Yt,_.extensions=Gt,_.properties=Lt,_.renderLists=vt,_.shadowMap=xt,_.state=Et,_.info=ge}dt();const K=new u_(_,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize($,X,!1))},this.getSize=function(T){return T.set($,X)},this.setSize=function(T,F,V=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=T,X=F,e.width=Math.floor(T*H),e.height=Math.floor(F*H),V===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set($*H,X*H).floor()},this.setDrawingBufferSize=function(T,F,V){$=T,X=F,H=V,e.width=Math.floor(T*V),e.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(it)},this.setViewport=function(T,F,V,W){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,F,V,W),Et.viewport(C.copy(it).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(ht)},this.setScissor=function(T,F,V,W){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,F,V,W),Et.scissor(L.copy(ht).multiplyScalar(H).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){Et.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(T=!0,F=!0,V=!0){let W=0;if(T){let O=!1;if(R!==null){const ct=R.texture.format;O=ct===Sc||ct===yc||ct===Mc}if(O){const ct=R.texture.type,mt=ct===ti||ct===zi||ct===Js||ct===vs||ct===_c||ct===vc,yt=Ut.getClearColor(),St=Ut.getClearAlpha(),Ot=yt.r,zt=yt.g,wt=yt.b;mt?(g[0]=Ot,g[1]=zt,g[2]=wt,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Ot,v[1]=zt,v[2]=wt,v[3]=St,D.clearBufferiv(D.COLOR,0,v))}else W|=D.COLOR_BUFFER_BIT}F&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),vt.dispose(),Kt.dispose(),Lt.dispose(),E.dispose(),k.dispose(),Q.dispose(),pe.dispose(),N.dispose(),bt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Dc),K.removeEventListener("sessionend",Uc),_i.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=ge.autoReset,F=xt.enabled,V=xt.autoUpdate,W=xt.needsUpdate,O=xt.type;dt(),ge.autoReset=T,xt.enabled=F,xt.autoUpdate=V,xt.needsUpdate=W,xt.type=O}function pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){const F=T.target;F.removeEventListener("dispose",Bt),Me(F)}function Me(T){Oe(T),Lt.remove(T)}function Oe(T){const F=Lt.get(T).programs;F!==void 0&&(F.forEach(function(V){bt.releaseProgram(V)}),T.isShaderMaterial&&bt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,W,O,ct){F===null&&(F=Ht);const mt=O.isMesh&&O.matrixWorld.determinant()<0,yt=Wu(T,F,V,W,O);Et.setMaterial(W,mt);let St=V.index,Ot=1;if(W.wireframe===!0){if(St=rt.getWireframeAttribute(V),St===void 0)return;Ot=2}const zt=V.drawRange,wt=V.attributes.position;let Jt=zt.start*Ot,me=(zt.start+zt.count)*Ot;ct!==null&&(Jt=Math.max(Jt,ct.start*Ot),me=Math.min(me,(ct.start+ct.count)*Ot)),St!==null?(Jt=Math.max(Jt,0),me=Math.min(me,St.count)):wt!=null&&(Jt=Math.max(Jt,0),me=Math.min(me,wt.count));const _e=me-Jt;if(_e<0||_e===1/0)return;pe.setup(O,W,yt,V,St);let $e,ne=Mt;if(St!==null&&($e=et.get(St),ne=jt,ne.setIndex($e)),O.isMesh)W.wireframe===!0?(Et.setLineWidth(W.wireframeLinewidth*$t()),ne.setMode(D.LINES)):ne.setMode(D.TRIANGLES);else if(O.isLine){let Tt=W.linewidth;Tt===void 0&&(Tt=1),Et.setLineWidth(Tt*$t()),O.isLineSegments?ne.setMode(D.LINES):O.isLineLoop?ne.setMode(D.LINE_LOOP):ne.setMode(D.LINE_STRIP)}else O.isPoints?ne.setMode(D.POINTS):O.isSprite&&ne.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ne.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ne.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Tt=O._multiDrawStarts,On=O._multiDrawCounts,ie=O._multiDrawCount,vn=St?et.get(St).bytesPerElement:1,Vi=Lt.get(W).currentProgram.getUniforms();for(let tn=0;tn<ie;tn++)Vi.setValue(D,"_gl_DrawID",tn),ne.render(Tt[tn]/vn,On[tn])}else if(O.isInstancedMesh)ne.renderInstances(Jt,_e,O.count);else if(V.isInstancedBufferGeometry){const Tt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,On=Math.min(V.instanceCount,Tt);ne.renderInstances(Jt,_e,On)}else ne.render(Jt,_e)};function re(T,F,V){T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,ar(T,F,V),T.side=mi,T.needsUpdate=!0,ar(T,F,V),T.side=pn):ar(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),p=Kt.get(V),p.init(F),M.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==V&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ct=O.material;if(ct)if(Array.isArray(ct))for(let mt=0;mt<ct.length;mt++){const yt=ct[mt];re(yt,V,O),W.add(yt)}else re(ct,V,O),W.add(ct)}),M.pop(),p=null,W},this.compileAsync=function(T,F,V=null){const W=this.compile(T,F,V);return new Promise(O=>{function ct(){if(W.forEach(function(mt){Lt.get(mt).currentProgram.isReady()&&W.delete(mt)}),W.size===0){O(T);return}setTimeout(ct,10)}Gt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let _n=null;function Fn(T){_n&&_n(T)}function Dc(){_i.stop()}function Uc(){_i.start()}const _i=new Su;_i.setAnimationLoop(Fn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(T){_n=T,K.setAnimationLoop(T),T===null?_i.stop():_i.start()},K.addEventListener("sessionstart",Dc),K.addEventListener("sessionend",Uc),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,R),p=Kt.get(T,M.length),p.init(F),M.push(p),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(_t),tt=this.localClippingEnabled,B=at.init(this.clippingPlanes,tt),m=vt.get(T,x.length),m.init(),x.push(m),K.enabled===!0&&K.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&xo(ct,F,-1/0,_.sortObjects)}xo(T,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(G,j),Nt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Nt&&Ut.addToRenderList(m,T),this.info.render.frame++,B===!0&&at.beginShadows();const V=p.state.shadowsArray;xt.render(V,T,F),B===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ct=F.cameras;if(O.length>0)for(let mt=0,yt=ct.length;mt<yt;mt++){const St=ct[mt];Fc(W,O,T,St)}Nt&&Ut.render(T);for(let mt=0,yt=ct.length;mt<yt;mt++){const St=ct[mt];Nc(m,T,St,St.viewport)}}else O.length>0&&Fc(W,O,T,F),Nt&&Ut.render(T),Nc(m,T,F);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,F),pe.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],B===!0&&at.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function xo(T,F,V,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){W&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);const mt=Q.update(T),yt=T.material;yt.visible&&m.push(T,mt,yt,V,It.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const mt=Q.update(T),yt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),It.copy(mt.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(yt)){const St=mt.groups;for(let Ot=0,zt=St.length;Ot<zt;Ot++){const wt=St[Ot],Jt=yt[wt.materialIndex];Jt&&Jt.visible&&m.push(T,mt,Jt,V,It.z,wt)}}else yt.visible&&m.push(T,mt,yt,V,It.z,null)}}const ct=T.children;for(let mt=0,yt=ct.length;mt<yt;mt++)xo(ct[mt],F,V,W)}function Nc(T,F,V,W){const O=T.opaque,ct=T.transmissive,mt=T.transparent;p.setupLightsView(V),B===!0&&at.setGlobalState(_.clippingPlanes,V),W&&Et.viewport(C.copy(W)),O.length>0&&or(O,F,V),ct.length>0&&or(ct,F,V),mt.length>0&&or(mt,F,V),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Fc(T,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new En(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Zn:ti,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const ct=p.state.transmissionRenderTarget[W.id],mt=W.viewport||C;ct.setSize(mt.z,mt.w);const yt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(z),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),Nt&&Ut.render(V);const St=_.toneMapping;_.toneMapping=di;const Ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),B===!0&&at.setGlobalState(_.clippingPlanes,W),or(T,V,W),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let wt=0,Jt=F.length;wt<Jt;wt++){const me=F[wt],_e=me.object,$e=me.geometry,ne=me.material,Tt=me.group;if(ne.side===pn&&_e.layers.test(W.layers)){const On=ne.side;ne.side=He,ne.needsUpdate=!0,Oc(_e,V,W,$e,ne,Tt),ne.side=On,ne.needsUpdate=!0,zt=!0}}zt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}_.setRenderTarget(yt),_.setClearColor(z,q),Ot!==void 0&&(W.viewport=Ot),_.toneMapping=St}function or(T,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=T.length;O<ct;O++){const mt=T[O],yt=mt.object,St=mt.geometry,Ot=W===null?mt.material:W,zt=mt.group;yt.layers.test(V.layers)&&Oc(yt,F,V,St,Ot,zt)}}function Oc(T,F,V,W,O,ct){T.onBeforeRender(_,F,V,W,O,ct),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(_,F,V,W,T,ct),O.transparent===!0&&O.side===pn&&O.forceSinglePass===!1?(O.side=He,O.needsUpdate=!0,_.renderBufferDirect(V,F,W,O,T,ct),O.side=mi,O.needsUpdate=!0,_.renderBufferDirect(V,F,W,O,T,ct),O.side=pn):_.renderBufferDirect(V,F,W,O,T,ct),T.onAfterRender(_,F,V,W,O,ct)}function ar(T,F,V){F.isScene!==!0&&(F=Ht);const W=Lt.get(T),O=p.state.lights,ct=p.state.shadowsArray,mt=O.state.version,yt=bt.getParameters(T,O.state,ct,F,V),St=bt.getProgramCacheKey(yt);let Ot=W.programs;W.environment=T.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(T.isMeshStandardMaterial?k:E).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",Bt),Ot=new Map,W.programs=Ot);let zt=Ot.get(St);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===mt)return zc(T,yt),zt}else yt.uniforms=bt.getUniforms(T),T.onBeforeCompile(yt,_),zt=bt.acquireProgram(yt,St),Ot.set(St,zt),W.uniforms=yt.uniforms;const wt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(wt.clippingPlanes=at.uniform),zc(T,yt),W.needsLights=Yu(T),W.lightsStateVersion=mt,W.needsLights&&(wt.ambientLightColor.value=O.state.ambient,wt.lightProbe.value=O.state.probe,wt.directionalLights.value=O.state.directional,wt.directionalLightShadows.value=O.state.directionalShadow,wt.spotLights.value=O.state.spot,wt.spotLightShadows.value=O.state.spotShadow,wt.rectAreaLights.value=O.state.rectArea,wt.ltc_1.value=O.state.rectAreaLTC1,wt.ltc_2.value=O.state.rectAreaLTC2,wt.pointLights.value=O.state.point,wt.pointLightShadows.value=O.state.pointShadow,wt.hemisphereLights.value=O.state.hemi,wt.directionalShadowMap.value=O.state.directionalShadowMap,wt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,wt.spotShadowMap.value=O.state.spotShadowMap,wt.spotLightMatrix.value=O.state.spotLightMatrix,wt.spotLightMap.value=O.state.spotLightMap,wt.pointShadowMap.value=O.state.pointShadowMap,wt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function Bc(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Zr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function zc(T,F){const V=Lt.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Wu(T,F,V,W,O){F.isScene!==!0&&(F=Ht),P.resetTextureUnits();const ct=F.fog,mt=W.isMeshStandardMaterial?F.environment:null,yt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Es,St=(W.isMeshStandardMaterial?k:E).get(W.envMap||mt),Ot=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,me=!!V.morphAttributes.color;let _e=di;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=_.toneMapping);const $e=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=$e!==void 0?$e.length:0,Tt=Lt.get(W),On=p.state.lights;if(B===!0&&(tt===!0||T!==y)){const hn=T===y&&W.id===S;at.setState(W,T,hn)}let ie=!1;W.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==On.state.version||Tt.outputColorSpace!==yt||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==St||W.fog===!0&&Tt.fog!==ct||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==at.numPlanes||Tt.numIntersection!==at.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==zt||Tt.morphTargets!==wt||Tt.morphNormals!==Jt||Tt.morphColors!==me||Tt.toneMapping!==_e||Tt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Tt.__version=W.version);let vn=Tt.currentProgram;ie===!0&&(vn=ar(W,F,O));let Vi=!1,tn=!1,Ps=!1;const ve=vn.getUniforms(),Rn=Tt.uniforms;if(Et.useProgram(vn.program)&&(Vi=!0,tn=!0,Ps=!0),W.id!==S&&(S=W.id,tn=!0),Vi||y!==T){Et.buffers.depth.getReversed()?(st.copy(T.projectionMatrix),of(st),af(st),ve.setValue(D,"projectionMatrix",st)):ve.setValue(D,"projectionMatrix",T.projectionMatrix),ve.setValue(D,"viewMatrix",T.matrixWorldInverse);const ei=ve.map.cameraPosition;ei!==void 0&&ei.setValue(D,At.setFromMatrixPosition(T.matrixWorld)),Yt.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,tn=!0,Ps=!0)}if(O.isSkinnedMesh){ve.setOptional(D,O,"bindMatrix"),ve.setOptional(D,O,"bindMatrixInverse");const hn=O.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ve.setValue(D,"boneTexture",hn.boneTexture,P))}O.isBatchedMesh&&(ve.setOptional(D,O,"batchingTexture"),ve.setValue(D,"batchingTexture",O._matricesTexture,P),ve.setOptional(D,O,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",O._indirectTexture,P),ve.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",O._colorsTexture,P));const Is=V.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&Ft.update(O,V,vn),(tn||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,ve.setValue(D,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Rn.envMap.value=St,Rn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Rn.envMapIntensity.value=F.environmentIntensity),tn&&(ve.setValue(D,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&Xu(Rn,Ps),ct&&W.fog===!0&&ft.refreshFogUniforms(Rn,ct),ft.refreshMaterialUniforms(Rn,W,H,X,p.state.transmissionRenderTarget[T.id]),Zr.upload(D,Bc(Tt),Rn,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Zr.upload(D,Bc(Tt),Rn,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(D,"center",O.center),ve.setValue(D,"modelViewMatrix",O.modelViewMatrix),ve.setValue(D,"normalMatrix",O.normalMatrix),ve.setValue(D,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const hn=W.uniformsGroups;for(let ei=0,ni=hn.length;ei<ni;ei++){const kc=hn[ei];N.update(kc,vn),N.bind(kc,vn)}}return vn}function Xu(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Yu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,V){Lt.get(T.texture).__webglTexture=F,Lt.get(T.depthTexture).__webglTexture=V;const W=Lt.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const V=Lt.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){R=T,w=F,A=V;let W=!0,O=null,ct=!1,mt=!1;if(T){const St=Lt.get(T);if(St.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(St.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(St.__hasExternalTextures)P.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const wt=T.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&Lt.has(wt)&&(T.width!==wt.image.width||T.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);const zt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?O=zt[F][V]:O=zt[F],ct=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?O=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[V]:O=zt,C.copy(T.viewport),L.copy(T.scissor),U=T.scissorTest}else C.copy(it).multiplyScalar(H).floor(),L.copy(ht).multiplyScalar(H).floor(),U=Rt;if(Et.bindFramebuffer(D.FRAMEBUFFER,O)&&W&&Et.drawBuffers(T,O),Et.viewport(C),Et.scissor(L),Et.setScissorTest(U),ct){const St=Lt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,V)}else if(mt){const St=Lt.get(T.texture),Ot=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.__webglTexture,V||0,Ot)}S=-1},this.readRenderTargetPixels=function(T,F,V,W,O,ct,mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){Et.bindFramebuffer(D.FRAMEBUFFER,yt);try{const St=T.texture,Ot=St.format,zt=St.type;if(!Yt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&V>=0&&V<=T.height-O&&D.readPixels(F,V,W,O,Vt.convert(Ot),Vt.convert(zt),ct)}finally{const St=R!==null?Lt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,W,O,ct,mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){const St=T.texture,Ot=St.format,zt=St.type;if(!Yt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-W&&V>=0&&V<=T.height-O){Et.bindFramebuffer(D.FRAMEBUFFER,yt);const wt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),D.readPixels(F,V,W,O,Vt.convert(Ot),Vt.convert(zt),0);const Jt=R!==null?Lt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Jt);const me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rf(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(wt),D.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,V=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const W=Math.pow(2,-V),O=Math.floor(T.image.width*W),ct=Math.floor(T.image.height*W),mt=F!==null?F.x:0,yt=F!==null?F.y:0;P.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,mt,yt,O,ct),Et.unbindTexture()},this.copyTextureToTexture=function(T,F,V=null,W=null,O=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],F=arguments[2],O=arguments[3]||0,V=null);let ct,mt,yt,St,Ot,zt,wt,Jt,me;const _e=T.isCompressedTexture?T.mipmaps[O]:T.image;V!==null?(ct=V.max.x-V.min.x,mt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,St=V.min.x,Ot=V.min.y,zt=V.isBox3?V.min.z:0):(ct=_e.width,mt=_e.height,yt=_e.depth||1,St=0,Ot=0,zt=0),W!==null?(wt=W.x,Jt=W.y,me=W.z):(wt=0,Jt=0,me=0);const $e=Vt.convert(F.format),ne=Vt.convert(F.type);let Tt;F.isData3DTexture?(P.setTexture3D(F,0),Tt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Tt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Tt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const On=D.getParameter(D.UNPACK_ROW_LENGTH),ie=D.getParameter(D.UNPACK_IMAGE_HEIGHT),vn=D.getParameter(D.UNPACK_SKIP_PIXELS),Vi=D.getParameter(D.UNPACK_SKIP_ROWS),tn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,St),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);const Ps=T.isDataArrayTexture||T.isData3DTexture,ve=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Rn=Lt.get(T),Is=Lt.get(F),hn=Lt.get(Rn.__renderTarget),ei=Lt.get(Is.__renderTarget);Et.bindFramebuffer(D.READ_FRAMEBUFFER,hn.__webglFramebuffer),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ni=0;ni<yt;ni++)Ps&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,O,zt+ni),T.isDepthTexture?(ve&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(F).__webglTexture,O,me+ni),D.blitFramebuffer(St,Ot,ct,mt,wt,Jt,ct,mt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ve?D.copyTexSubImage3D(Tt,O,wt,Jt,me+ni,St,Ot,ct,mt):D.copyTexSubImage2D(Tt,O,wt,Jt,me+ni,St,Ot,ct,mt);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ve?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Tt,O,wt,Jt,me,ct,mt,yt,$e,ne,_e.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Tt,O,wt,Jt,me,ct,mt,yt,$e,_e.data):D.texSubImage3D(Tt,O,wt,Jt,me,ct,mt,yt,$e,ne,_e):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,wt,Jt,ct,mt,$e,ne,_e.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,wt,Jt,_e.width,_e.height,$e,_e.data):D.texSubImage2D(D.TEXTURE_2D,O,wt,Jt,ct,mt,$e,ne,_e);D.pixelStorei(D.UNPACK_ROW_LENGTH,On),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ie),D.pixelStorei(D.UNPACK_SKIP_PIXELS,vn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,tn),O===0&&F.generateMipmaps&&D.generateMipmap(Tt),Et.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V=null,W=null,O=0){return T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,V,W,O)},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,Et.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Tc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Y(t),this.density=e}clone(){return new Tc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cu extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class g_ extends Ge{constructor(t=null,e=1,n=1,s,r,o,a,c,l=cn,h=cn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new se,Vl=new se,Ir=[],Wl=new Gi,__=new se,Os=new Pt,Bs=new Ts;class ki extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,__)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Wl.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Bs.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Vl.multiplyMatrices(n,ss),Os.matrixWorld=Vl,Os.raycast(t,Ir);for(let o=0,a=Ir.length;o<a;o++){const c=Ir[o];c.instanceId=r,c.object=this,e.push(c)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new g_(new Float32Array(s*this.count),s,this.count,xc,Dn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ru extends As{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Y(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ro=new I,oo=new I,Xl=new se,zs=new pu,Lr=new Ts,Jo=new I,Yl=new I;class v_ extends Se{constructor(t=new Le,e=new Ru){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ro.fromBufferAttribute(e,s-1),oo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ro.distanceTo(oo);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;Xl.copy(s).invert(),zs.copy(t.ray).applyMatrix4(Xl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),x=h.getX(v+1),M=Dr(this,t,zs,c,p,x);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Dr(this,t,zs,c,v,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=Dr(this,t,zs,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Dr(this,t,zs,c,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Dr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(ro.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),e.distanceSqToSegment(ro,oo,Jo,Yl)>n)return;Jo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Jo);if(!(c<t.near||c>t.far))return{distance:c,point:Yl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const ql=new I,$l=new I;class x_ extends v_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ql.fromBufferAttribute(e,s),$l.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ql.distanceTo($l);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ac extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tr extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new Dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qe extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function x(){const _=new I,b=new I;let w=0;const A=(e-t)/n;for(let R=0;R<=r;R++){const S=[],y=R/r,C=y*(e-t)+t;for(let L=0;L<=s;L++){const U=L/s,z=U*c+a,q=Math.sin(z),$=Math.cos(z);b.x=C*q,b.y=-y*n+m,b.z=C*$,d.push(b.x,b.y,b.z),_.set(q,A,$).normalize(),u.push(_.x,_.y,_.z),f.push(U,1-y),S.push(g++)}v.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const y=v[S][R],C=v[S+1][R],L=v[S+1][R+1],U=v[S][R+1];(t>0||S!==0)&&(h.push(y,C,U),w+=3),(e>0||S!==r-1)&&(h.push(C,L,U),w+=3)}l.addGroup(p,w,0),p+=w}function M(_){const b=g,w=new Dt,A=new I;let R=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const z=L/s*c+a,q=Math.cos(z),$=Math.sin(z);A.x=S*$,A.y=m*y,A.z=S*q,d.push(A.x,A.y,A.z),u.push(0,y,0),w.x=q*.5+.5,w.y=$*.5*y+.5,f.push(w.x,w.y),g++}for(let L=0;L<s;L++){const U=b+L,z=C+L;_===!0?h.push(z,z+1,U):h.push(z+1,z,U),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ln extends Qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ln(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sr extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new I,_=new I,b=new I;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],_),f(e[w+2],b),c(M,_,b,x)}function c(x,M,_,b){const w=b+1,A=[];for(let R=0;R<=w;R++){A[R]=[];const S=x.clone().lerp(_,R/w),y=M.clone().lerp(_,R/w),C=w-R;for(let L=0;L<=C;L++)L===0&&R===w?A[R][L]=S:A[R][L]=S.clone().lerp(y,L/C)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){const y=Math.floor(S/2);S%2===0?(u(A[R][y+1]),u(A[R+1][y]),u(A[R][y])):(u(A[R][y+1]),u(A[R+1][y+1]),u(A[R+1][y]))}}function l(x){const M=new I;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(x),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const x=new I;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const _=m(x)/2/Math.PI+.5,b=p(x)/Math.PI+.5;o.push(_,1-b)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){const M=o[x+0],_=o[x+2],b=o[x+4],w=Math.max(M,_,b),A=Math.min(M,_,b);w>.9&&A<.1&&(M<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,M){const _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const x=new I,M=new I,_=new I,b=new I,w=new Dt,A=new Dt,R=new Dt;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),b.copy(x).add(M).add(_).divideScalar(3);const C=m(b);v(w,y+0,x,C),v(A,y+2,M,C),v(R,y+4,_,C)}}function v(x,M,_,b){b<0&&x.x===1&&(o[M]=x.x-1),_.x===0&&_.z===0&&(o[M]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.vertices,t.indices,t.radius,t.details)}}class Bi extends sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bi(t.radius,t.detail)}}class Cn extends sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cn(t.radius,t.detail)}}class an extends sr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new an(t.radius,t.detail)}}class Nn extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new I,u=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const w=b/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(w+_,1-M),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=h[p][x+1],_=h[p][x],b=h[p+1][x],w=h[p+1][x+1];(p!==0||o>0)&&f.push(M,_,w),(p!==n-1||c<Math.PI)&&f.push(_,b,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class M_ extends Ye{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ee extends As{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Y(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pu extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Cc extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Y(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class y_ extends Cc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qo=new se,jl=new I,Zl=new I;class Iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kl=new se,ks=new I,ta=new I;class S_ extends Iu{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(ks),ta.copy(n.position),ta.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ta),n.updateMatrixWorld(),s.makeTranslation(-ks.x,-ks.y,-ks.z),Kl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl)}}class Rc extends Cc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new S_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class w_ extends Iu{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class E_ extends Cc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new w_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class b_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Jl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Jl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);const Lu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Rs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const T_=new Ec(-1,1,1,-1,0,1);class A_ extends Le{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const C_=new A_;class Pc{constructor(t){this._mesh=new Pt(C_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,T_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class R_ extends Rs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qs.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Pc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ql extends Rs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class P_ extends Rs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class I_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Dt);this._width=n.width,this._height=n.height,e=new En(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new R_(Lu),this.copyPass.material.blending=jn,this.clock=new b_}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ql!==void 0&&(o instanceof Ql?n=!0:o instanceof P_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class L_ extends Rs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Y}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const D_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ys extends Rs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Dt(t.x,t.y):new Dt(256,256),this.clearColor=new Y(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new En(r,o,{type:Zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new En(r,o,{type:Zn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new En(r,o,{type:Zn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=D_;this.highPassUniforms=Qs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Lu;this.copyUniforms=Qs.clone(h.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Y,this.oldClearAlpha=1,this.basic=new Ne,this.fsQuad=new Pc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=ys.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ys.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Dt(.5,.5)},direction:{value:new Dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ys.BlurDirectionX=new Dt(1,0);ys.BlurDirectionY=new Dt(0,1);const U_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class N_ extends Rs{constructor(){super();const t=U_;this.uniforms=Qs.clone(t.uniforms),this.material=new M_({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Pc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$h?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function F_(i){const t=new m_({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Yh,t.outputColorSpace=Ze,t.toneMapping=mc,t.toneMappingExposure=1.08,t}function O_(i,t,e){const n=i.getSize(new Dt),s=Math.max(1,n.x),r=Math.max(1,n.y),o=new I_(i);o.setPixelRatio(i.getPixelRatio()),o.setSize(s,r);const a=new L_(t,e);o.addPass(a);const c=new ys(new Dt(Math.max(1,Math.floor(s*.5)),Math.max(1,Math.floor(r*.5))),.23,.28,.84);o.addPass(c);const l=new N_;return o.addPass(l),{render:()=>o.render(),setSize:(h,d)=>{o.setPixelRatio(i.getPixelRatio()),o.setSize(h,d),c.resolution.set(Math.max(1,Math.floor(h*.5)),Math.max(1,Math.floor(d*.5)))},dispose:()=>o.dispose()}}class B_ extends Cu{constructor(){super();const t=new le;t.deleteAttribute("uv");const e=new ee({side:He}),n=new ee,s=new Rc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Pt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Pt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Pt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Pt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Pt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Pt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new Pt(t,rs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new Pt(t,rs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Pt(t,rs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Pt(t,rs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Pt(t,rs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Pt(t,rs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function rs(i){const t=new Ne;return t.color.setScalar(i),t}function z_(i,t,e=.35){const n=new Ka(i),s=n.fromScene(new B_,.04).texture;return t.environment=s,t.environmentIntensity=e,n.dispose(),{texture:s}}function k_(){let i=1337;return()=>((i=i*16807%2147483647)-1)/2147483646}function ao(i=256,t=40,e=4){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d"),r=k_(),o=s.createImageData(i,i);for(let c=0;c<o.data.length;c+=4){const l=128+(r()-.5)*t;o.data[c]=l,o.data[c+1]=l,o.data[c+2]=l,o.data[c+3]=255}s.putImageData(o,0,0);const a=new Ac(n);return a.wrapS=Ks,a.wrapT=Ks,a.repeat.set(e,e),a.colorSpace=Ze,a}function H_(i){return new Pu({color:i,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.08,iridescence:.85,iridescenceIOR:1.3,envMapIntensity:1.2})}function Ee(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=th(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);const g=th(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function th(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new we(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const v=h.getComponent(u,g);a.setComponent(u+d,g,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const qn=Math.PI*2;function G_(i=701){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function Ss(i,t,e){let n=Math.imul(Math.round(i*128)|0,374761393)^Math.imul(Math.round(t*128)|0,668265263)^Math.imul(Math.round(e*128)|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}const ws=i=>Math.min(1,Math.max(0,i));function qt(i,t,e=0){const n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){const a=t(s.getX(o),s.getY(o),s.getZ(o));r[o*3+0]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b}if(e>0)for(let o=0;o+2<s.count;o+=3){const a=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3,l=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3,h=1+(Ss(a,c,l)-.5)*2*e;for(let d=0;d<3;d++)r[(o+d)*3+0]*=h,r[(o+d)*3+1]*=h,r[(o+d)*3+2]*=h}return n.setAttribute("color",new we(r,3)),n}function V_(i,t,e){const n=i.attributes.position.array;let s=-1/0;for(let r=0;r+8<n.length;r+=9){const o=n[r],a=n[r+1],c=n[r+2],l=n[r+3],h=n[r+4],d=n[r+5],u=n[r+6],f=n[r+7],g=n[r+8],v=(d-g)*(o-u)+(u-l)*(c-g);if(Math.abs(v)<1e-9)continue;const m=((d-g)*(t-u)+(u-l)*(e-g))/v,p=((g-c)*(t-u)+(o-u)*(e-g))/v,x=1-m-p;m<0||p<0||x<0||(s=Math.max(s,m*a+p*h+x*f))}return s}const W_=new Y(3818584),X_=new Y(6714508),Y_=new Y(8226972),q_=new Y(5075014),$_=new Y(13623541),j_=new Y(16317180);function Kr(i,t,e,n,s=2.05,r=6){const o=new ln(i,t,e,r),a=o.attributes.position,c=n()*qn,l=n()*qn,h=n()*qn,d=.14+n()*.1,u=.08+n()*.08,f=n()*qn,g=n()*50;for(let m=0;m<a.count;m++){const p=a.getX(m),x=a.getY(m),M=a.getZ(m),_=(x+t*.5)/t;if(_<.96){const b=Math.atan2(M,p),w=1+d*Math.sin(b*3+c)+u*Math.sin(b*5+l)+.05*Math.sin(b*8+h),A=_*5,R=1+(A-Math.floor(A)-.5)*.09,S=.93+Ss(p+g,x,M)*.14,y=w*R*S;a.setX(m,p*y),a.setZ(m,M*y),_>.04&&a.setY(m,x+(Ss(p,x+g,M)-.5)*t*.035)}}o.translate(0,t*.5,0);const v=new Y;return qt(o,(m,p,x)=>{const M=Math.atan2(x,m),_=s+Math.sin(M*3+f)*.18*(t/3.3),b=Math.min(_,t*.65),w=p/t;if(p<b)v.lerpColors(W_,X_,Math.max(0,p/Math.max(.1,b)));else if(p<_)v.copy(Y_);else{const A=Math.min(1,(p-_)/(.5*(t/3.3)));return v.lerpColors($_,j_,A),v}return w<.3&&v.lerp(q_,(1-w/.3)*.8),v.multiplyScalar(.95+.05*Math.sin(p*11+f)),v},.09)}function Z_(i,t,e,n){const s=new ln(i,t,e,1),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getY(o);if(a<0){const c=1+(Ss(r.getX(o),a,r.getZ(o))-.5)*2*n;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c),r.setY(o,a+(Ss(r.getZ(o),a,r.getX(o))-.5)*t*.08)}}return s}function vo(i,t,e,n=1){const s=new Cn(i,t),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=1+(Ss(a,c,l)-.5)*2*e;r.setXYZ(o,a*h,c*h*n,l*h)}return s}function co(i,t){const e=[],n=.88+t()*.25,s=new Y(6044968),r=new Y(4074012),o=new Y,a=new Qe(.04*i,.075*i,.36*i,5);a.translate(0,.18*i,0),e.push(qt(a,(u,f)=>o.copy(s).lerp(r,1-ws(f/(.36*i)))));const c=new ln(.11*i,.09*i,5);c.translate(0,.045*i,0),e.push(qt(c,()=>r));const l=new Y(1919537).multiplyScalar(n),h=new Y(3963978).multiplyScalar(n),d=[{r:.36,h:.44,y:.4},{r:.29,h:.4,y:.62},{r:.22,h:.36,y:.83},{r:.14,h:.32,y:1.03}];for(const u of d){const f=Z_(u.r*i,u.h*i,7,.16);f.rotateY(t()*Math.PI),f.translate((t()-.5)*.03*i,u.y*i,(t()-.5)*.03*i);const g=(u.y-u.h/2)*i;e.push(qt(f,(v,m)=>o.copy(l).lerp(h,ws((m-g)/(u.h*i))),.07))}return e}function Du(i,t,e=1){const n=[],s=new Y(5914410),r=new Y,o=new Qe(.055*i,.105*i,.5*i,6);o.translate(0,.25*i,0),n.push(qt(o,()=>s));for(const d of[-1,1]){const u=new Qe(.025*i,.04*i,.26*i,5);u.rotateZ(d*.7),u.translate(d*.08*i,.52*i,0),n.push(qt(u,()=>s))}const a=new Y().setHSL(.27+t()*.06,.45,.28+t()*.06),c=a.clone().multiplyScalar(.62),l=a.clone().multiplyScalar(1.3),h=4+Math.floor(t()*2);for(let d=0;d<h;d++){const u=d/h*qn+t(),f=(.27+t()*.08)*i,g=vo(f,e,.14,.85),v=Math.cos(u)*.17*i*(d===0?0:1),m=Math.sin(u)*.17*i*(d===0?0:1),p=(.7+t()*.25+(d===0?.12:0))*i;g.translate(v,p,m),n.push(qt(g,(x,M)=>r.copy(c).lerp(l,ws((M-.45*i)/(.7*i))),.06))}return n}function Ic(i,t,e=1){const n=[],s=new Y(15328728),r=new Y(2828840),o=new Y,a=.66*i,c=new Qe(.035*i,.055*i,a,6);c.translate(0,a/2,0),n.push(qt(c,(u,f,g)=>{const v=f*11+g*40;return v-Math.floor(v)<.14?r:s}));const l=new Y().setHSL(.19+t()*.06,.55,.42+t()*.06),h=l.clone().multiplyScalar(.7),d=l.clone().multiplyScalar(1.25);for(let u=0;u<3;u++){const f=t()*qn,g=vo((.2+t()*.06)*i,e,.16,1.1);g.translate(Math.cos(f)*.1*i*(u?1:0),(.72+u*.17)*i,Math.sin(f)*.1*i*(u?1:0)),n.push(qt(g,(v,m)=>o.copy(h).lerp(d,ws((m-.55*i)/(.6*i))),.06))}return n}function K_(i,t){const e=[],n=new Y().setHSL(.28+t()*.05,.5,.26+t()*.05),s=n.clone().multiplyScalar(.65),r=n.clone().multiplyScalar(1.3),o=new Y,a=3;for(let c=0;c<a;c++){const l=c/a*qn+t(),h=vo((.13+t()*.05)*i,1,.16,.8);h.translate(Math.cos(l)*.1*i,.1*i,Math.sin(l)*.1*i),e.push(qt(h,(d,u)=>o.copy(s).lerp(r,ws(u/(.25*i))),.06))}if(t()<.5){const c=new Y(t()<.5?12597547:8141549);for(let l=0;l<5;l++){const h=new Cn(.018*i,0),d=t()*qn;h.translate(Math.cos(d)*.17*i,(.1+t()*.12)*i,Math.sin(d)*.17*i),e.push(qt(h,()=>c))}}return e}function eh(i,t){const e=vo(.22*i,1,.22,.72);e.rotateY(t()*Math.PI*2);const n=.85+t()*.3,s=new Y(8027784).multiplyScalar(n),r=new Y(5666890),o=new Y;return qt(e,(a,c)=>o.copy(s).lerp(r,ws((c/(.22*i)-.1)*.9)*.6),.1)}function J_(i,t){const e=new Je,n=i.width,s=i.height,r=G_(4242),o=i.waypoints[0],a=i.waypoints[1]??o,c=o%n+.5,l=Math.floor(o/n)+.5,h=a%n+.5,d=Math.floor(a/n)+.5,u=h-c,f=d-l,g=i.waypoints[i.waypoints.length-1],v=g%n+.5,m=Math.floor(g/n)+.5;let p=c,x=l,M=0;Math.abs(u)>=Math.abs(f)?(M=u>=0?Math.PI/2:-Math.PI/2,p=c-Math.sign(u||1)*.25):(M=f>=0?0:Math.PI,x=l-Math.sign(f||1)*.25);const _=[],b=(B,tt)=>{const st=B<0?-B:B>n?B-n:0,_t=tt<0?-tt:tt>s?tt-s:0;return Math.hypot(st,_t)},w=.5,A=(B,tt,st)=>{const _t=st*1.3;return b(B,tt)>=_t-w},R=(B,tt,st,_t,At)=>{for(let It=0;It<At;It++){const Ht=r()*qn,Nt=_t*(.45+r()*.45),$t=tt+Math.cos(Ht)*Nt,D=st+Math.sin(Ht)*Nt;if(b($t,D)<.25||Math.hypot($t-c,D-l)<1.6||Math.hypot($t-v,D-m)<1.4)continue;const xe=V_(B,$t,D);if(!Number.isFinite(xe)||xe>2.4||xe<-.1)continue;const Gt=.5+r()*.4,Yt=r()<.75?co(Gt,r):Ic(Gt*1.1,r);for(const Et of Yt)Et.translate($t,xe-.04,D),_.push(Et)}},S=(B,tt,st,_t,At)=>{if(!A(B,tt,st))return;if(At){if(Math.hypot(B-c,tt-l)<1.65||Math.hypot(B-v,tt-m)<1.45)return;if(t){for(const Ht of t)if(Math.hypot(B-(Ht+.5),tt-0)<1.45)return}}const It=Kr(st,_t,8,r,_t*.62,6);It.rotateY(r()*Math.PI*2),It.translate(B,-.05,tt),_.push(It),R(It,B,tt,st,_t<2.6?4:2);for(let Ht=0;Ht<2;Ht++){const Nt=r()*Math.PI*2,$t=st*(.4+r()*.25),D=B+Math.cos(Nt)*$t,xe=tt+Math.sin(Nt)*$t,Gt=st*(.65+r()*.16);if(!A(D,xe,Gt)||At&&(Math.hypot(D-c,xe-l)<1.55||Math.hypot(D-v,xe-m)<1.35))continue;const Yt=_t*(.55+r()*.2),Et=Kr(Gt,Yt,7,r,Yt*.62,5);Et.rotateY(r()*Math.PI*2),Et.translate(D,-.05,xe),_.push(Et)}};for(let B=-.9;B<=n+.1;B+=1.45){const tt=1.1+r()*.25;S(B+(r()-.5)*.3,-(tt*1.22-.42)-r()*.1,tt,1.65+r()*.85,!0)}for(let B=.7;B<=s+.1;B+=1.45){const tt=1.1+r()*.25;S(-(tt*1.22-.42)-r()*.1,B+(r()-.5)*.3,tt,1.65+r()*.85,!0)}for(let B=-2;B<=n-.2;B+=1.75){const tt=1.85+r()*.35;S(B+(r()-.5)*.35,-(tt*1.22-.12)-r()*.18,tt,3.3+r()*1.35,!1)}for(let B=-.2;B<=s-.2;B+=1.75){const tt=1.85+r()*.35;S(-(tt*1.22-.12)-r()*.18,B+(r()-.5)*.35,tt,3.3+r()*1.35,!1)}S(-2.05,-2.05,2.55,4.6,!1);for(const B of[-1,1]){const tt=Kr(1.15,2.55,7,r,1.6,5),st=new I(B*1.35,-.05,-1.25).applyAxisAngle(new I(0,1,0),M);tt.translate(p+st.x,st.y,x+st.z),_.push(tt)}if(_.length>0){const B=new Pt(Ee(_,!1),new ee({vertexColors:!0,roughness:.88,metalness:.04}));B.castShadow=!0,B.receiveShadow=!0,e.add(B)}const y=new Je;y.position.set(p,0,x),y.rotation.y=M;const C=new Y(3621201),L=new Y(6583435),U=new Y(4862495),z=[],q=11,$=.58;for(let B=0;B<q;B++){const tt=B/(q-1)*Math.PI,st=new Bi(.22,0);st.scale(1.15,.95,1.5),st.rotateZ(tt-Math.PI/2),st.translate(Math.cos(tt)*$,Math.sin(tt)*$+.06,-.05),z.push(qt(st,(_t,At)=>At>.45?L:C,.08))}const X=new Bi(.88,1);X.scale(1.25,.65,.85),X.translate(0,.98,-.35),z.push(qt(X,()=>L,.08));const H=new le(1.6,1.2,.5);H.translate(0,.55,-1.05),z.push(qt(H,()=>C));for(const B of[-1,1]){const tt=new le(.11,.62,.14);tt.translate(B*.44,.31,-.08),z.push(qt(tt,()=>U))}const G=new le(1.02,.11,.16);G.translate(0,.63,-.08),z.push(qt(G,()=>U));const j=new Pt(Ee(z,!1),new ee({vertexColors:!0,roughness:.9}));j.castShadow=!0,j.receiveShadow=!0,y.add(j);const it=new Pt(new le(.84,.62,.82),new Ne({color:197896}));it.position.set(0,.31,-.44),y.add(it);const ht=new an(.09,0),Rt=new ee({color:16757575,emissive:16739072,emissiveIntensity:2,roughness:.25});for(const B of[-1,1]){const tt=new Pt(ht,Rt);tt.position.set(B*.56,.48,.12),y.add(tt)}const Z=new Rc(16746547,2.2,4,1.5);return Z.position.set(0,.55,.35),y.add(Z),e.add(y),e}const Qa=-.11,Q_=-.4,tv=70;function ev(i=808){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}const tc=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function nv(i){const t=i.width,e=i.height,n=i.waypoints[0],s=i.waypoints[i.waypoints.length-1],r=n%t,o=Math.floor(n/t),a=s%t,c=Math.floor(s/t),l=m=>{if(m<=1||m>=t-2)return!1;for(let p=0;p<e;p++){if(p===o&&m===r||p===c&&m===a)return!1;const x=p*t+m;if(i.tiles[x]===1){const M=p>0&&i.tiles[(p-1)*t+m]===1,_=p<e-1&&i.tiles[(p+1)*t+m]===1;if(M||_)return!1}}return!0};let h=Math.floor(t*.45);if(!l(h))for(let m=1;m<t;m++){if(l(h+m)){h+=m;break}if(l(h-m)){h-=m;break}}const d=[];let u=h;const f=Math.floor(e*.45),g=u+1,v=l(g)&&i.tiles[f*t+u]===0&&i.tiles[f*t+g]===0;for(let m=0;m<e;m++)d.push([u,m]),v&&m===f&&(u=g,d.push([u,m]));return d}function iv(i){const t=[],e=new Y(6583435),n=new Y(9132587),s=new Y(7620384),r=new Y(6043158);for(const a of[-.46,.46]){const c=new le(.14,.08,.88);c.translate(a,.03,0),t.push(qt(c,()=>e,.06))}const o=7;for(let a=0;a<o;a++){const c=a/(o-1)-.5,l=.052+(.25-c*c)*.05,h=new le(.115,.026,.84);h.translate(c*.86,l,0),t.push(qt(h,()=>a%2===0?n:s,.05))}for(const a of[-.39,.39]){for(const l of[-.36,0,.36]){const h=new le(.055,.16,.055);h.translate(l,.12,a),t.push(qt(h,()=>r))}const c=new le(.86,.035,.045);c.translate(0,.19,a),t.push(qt(c,()=>r))}if(!i)for(const a of t)a.rotateY(Math.PI/2);return t}function sv(i){const t=new Pu({vertexColors:!0,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime;
varying vec3 vWorldPos;`).replace("#include <dithering_fragment>",`
        float flow = vWorldPos.z - vWorldPos.y - uTime * 2.2;
        float ripple = sin(flow * 9.0 + sin(vWorldPos.x * 7.0 + uTime * 1.5) * 1.6);
        float foam = smoothstep(0.82, 0.98, ripple);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.88, 0.97, 1.0), foam * 0.35);
        float glint = pow(max(0.0, sin(vWorldPos.x * 23.0 + uTime * 1.7) * sin(vWorldPos.z * 19.0 - uTime * 1.3)), 18.0);
        gl_FragColor.rgb += vec3(1.0, 0.97, 0.85) * glint * 0.45;
        #include <dithering_fragment>
        `)},t}function rv(i,t,e,n,s){const o=Math.ceil(tv/.5),a=[],c=[],l=[],h=new Y;for(let u=0;u<=o;u++){const f=i+u*.5,g=t(f),v=.5+.8*tc(i,i+8,f),m=tc(i,i+2.2,f),p=.017+(Qa-.017)*m,x=Math.max(0,1-Math.abs(f-(i+1.5))/1.1);for(const M of[-1,0,1])a.push(g+M*v,p,f),h.copy(M===0?n:e).lerp(s,x*.8),c.push(h.r,h.g,h.b)}for(let u=0;u<o;u++)for(let f=0;f<2;f++){const g=u*3+f,v=g+1,m=(u+1)*3+f,p=m+1;l.push(g,m,v,v,m,p)}const d=new Le;return d.setAttribute("position",new te(a,3)),d.setAttribute("color",new te(c,3)),d.setIndex(l),d.computeVertexNormals(),d.toNonIndexed()}function ov(i){const t=new Je,e=i.width,n=i.height,s=ev(909),r=nv(i),o=new Set(r.map(([C,L])=>L*e+C)),a=new Set,c=new Set,l=[],h=[],d=[],u=new Y(957144),f=new Y(5030896),g=new Y(14742270),v=new Y(7042696),m=new Y(5078087),p=new Y(8034876),x=new Y(9676362),M=new Y(5978658),_=new Y(4099918),b=new Y(16033480),A=r[r.length-1][0]+.5,R=C=>{const L=tc(n+1,n+12,C);return A+Math.sin((C-n)*.17+.6)*1.6*L};for(const[C,L]of r){const U=L*e+C;L===0&&c.add(C);const z=i.tiles[U]===1;z?a.add(U):i.tiles[U]=2;const q=new mn(1.02,1.02,2,2);if(q.rotateX(-Math.PI/2),q.translate(C+.5,.017,L+.5),l.push(qt(q,X=>Math.abs(X-(C+.5))>.36?f:u)),L===0){for(const H of[-.45,.45]){const G=new Bi(.24,0);G.scale(.9,1.3,1.2),G.translate(C+.5+H,.2,.05),h.push(qt(G,()=>v,.08))}const X=new Bi(.32,0);X.scale(1.8,.65,1),X.translate(C+.5,.44,.02),h.push(qt(X,()=>v,.08))}if(!z&&s()<.3){const X=C+.5+(s()-.5)*.4,H=L+.5+(s()-.5)*.4,G=new tr(.06+s()*.04,8);if(G.rotateX(-Math.PI/2),G.translate(X,.024,H),l.push(qt(G,()=>_)),s()<.5){const j=new ln(.025,.04,5);j.translate(X,.045,H),l.push(qt(j,()=>b))}}const $=[[C-1,L,C+.03,L+.5],[C+1,L,C+.97,L+.5],[C,L-1,C+.5,L+.03],[C,L+1,C+.5,L+.97]];for(const[X,H,G,j]of $){if(X<0||H<0||X>=e||H>=n||o.has(H*e+X)||z&&i.tiles[H*e+X]===1)continue;const it=X===C;for(let ht=-1;ht<=1;ht++){const Rt=new Bi(.085+s()*.04,0);Rt.scale(1.2,.65,1.2);const Z=G+(it?ht*.3+(s()-.5)*.08:(s()-.5)*.04),B=j+(it?(s()-.5)*.04:ht*.3+(s()-.5)*.08);Rt.rotateY(s()*Math.PI),Rt.translate(Z,.028,B),h.push(qt(Rt,()=>s()>.35?v:m,.1))}if(!z&&s()<.45){const ht=G+(it?(s()-.5)*.5:(s()-.5)*.05),Rt=j+(it?(s()-.5)*.05:(s()-.5)*.5);for(let Z=0;Z<4;Z++){const B=.28+s()*.22,tt=new ln(.012,B,4);if(tt.rotateZ((s()-.5)*.3),tt.rotateX((s()-.5)*.3),tt.translate(ht+(s()-.5)*.08,B/2,Rt+(s()-.5)*.08),h.push(qt(tt,()=>s()<.5?p:x)),Z===0){const st=new Qe(.014,.014,.07,5);st.translate(ht,B*.85,Rt),h.push(qt(st,()=>M))}}}}if(z){const X=C>0&&i.tiles[L*e+(C-1)]===1||C<e-1&&i.tiles[L*e+(C+1)]===1,H=iv(X);for(const G of H)G.translate(C+.5,0,L+.5),d.push(G)}}l.push(rv(n,R,f,u,g));const S={uTime:{value:0}},y=sv(S.uTime);if(l.length>0){const C=new Pt(Ee(l,!1),y);C.receiveShadow=!0,t.add(C)}if(h.length>0){const C=new Pt(Ee(h,!1),new ee({vertexColors:!0,roughness:.9,side:pn}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}if(d.length>0){const C=new Pt(Ee(d,!1),new ee({vertexColors:!0,roughness:.82}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}return{group:t,bridgeTiles:a,riverColsAtNorth:c,riverCells:o,exitX:A,extX:R,update:C=>{S.uTime.value=C}}}const Uu=12178406,av=6002128,Jr=new I(8,18,8),Ni=Math.PI*2;function Ur(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function cv(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Ur(n,s,e),h=Ur(n+1,s,e),d=Ur(n,s+1,e),u=Ur(n+1,s+1,e);return l+(h-l)*a+(d-l)*c+(l-h-d+u)*a*c}function $n(i,t,e=0,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=cv(i*r,t*r,e+c*17)*s,a+=s,s*=.5,r*=2.03;return o/a}const Te=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},lv=new Y(4027456),hv=new Y(5937736),uv=new Y(8830812),dv=new Y(10729570),fv=new Y(4951893);function Lc(i,t,e){const n=$n(i*.35,t*.35,1,3),s=$n(i*1.3+9,t*1.3,2,2),r=$n(i*.12,t*.12,3,2),o=$n(i*.7-5,t*.7+3,4,2);return e.copy(hv),e.lerp(lv,Te(.38,.7,n)*.85),e.lerp(uv,Te(.52,.8,s)*.55),e.lerp(dv,Te(.6,.8,r)*.5),e.lerp(fv,Te(.62,.82,o)*.4),e}function nh(i,t){return $n(i*.04,t*.04,11,3)}function pv(i,t){const e=i.width,n=i.height,s=e/2,r=n/2;return(o,a)=>{const c=o<0?-o:o>e?o-e:0,l=a<0?-a:a>n?a-n:0,h=Math.hypot(c,l);let d=-.02+Math.min(h,.6)/.6*.02;const u=Te(3,42,h),f=($n(o*.045,a*.045,5,4)-.35)*2,g=Math.abs($n(o*.03+50,a*.03,6,3)*2-1),v=1-Te(68,92,Math.hypot(o-s,a-r));if(d+=u*u*(Math.max(0,f)*8+g*5)*v,d+=($n(o*.5,a*.5,7,2)-.5)*.08*Te(.5,3,h),a>n-.3){const m=Math.abs(o-t.extX(a)),p=Te(n-.3,n+1.2,a),x=1-Te(1.4,3+Math.max(d,0)*1.2,m);d+=(Q_-d)*x*p}return d}}function mv(i){const t=new Je;t.position.copy(i);const e=300,n=new Nn(e,32,20),s=n.attributes.position,r=new Float32Array(s.count*3),o=new Y(Uu),a=new Y(av),c=Jr.clone().normalize(),l=new Y,h=new I;for(let v=0;v<s.count;v++){h.set(s.getX(v),s.getY(v),s.getZ(v)).normalize();const m=Math.pow(Math.max(0,h.y),.55);l.copy(o).lerp(a,m);const p=Math.max(0,h.dot(c)),x=Math.pow(p,28)*.9+Math.pow(p,6)*.22;l.r+=x*1,l.g+=x*.88,l.b+=x*.62,r[v*3]=l.r,r[v*3+1]=l.g,r[v*3+2]=l.b}n.setAttribute("color",new we(r,3));const d=new Pt(n,new Ne({vertexColors:!0,side:He,fog:!1,depthWrite:!1}));d.renderOrder=-10,d.frustumCulled=!1,t.add(d);const u=c.clone().multiplyScalar(e*.88),f=new Pt(new tr(11,28),new Ne({color:16774870,fog:!1,depthWrite:!1}));f.position.copy(u),f.lookAt(0,0,0),f.renderOrder=-9,t.add(f);const g=new Pt(new tr(34,28),new Ne({color:16770728,transparent:!0,opacity:.16,blending:on,fog:!1,depthWrite:!1}));return g.position.copy(u).multiplyScalar(.999),g.lookAt(0,0,0),g.renderOrder=-9,t.add(g),t}function gv(i){const t=(()=>{let c=31337;return()=>((c=c*16807%2147483647)-1)/2147483646})(),e=[],n=new Y,s=new Y(16777215),r=new Y(11846876);for(let c=0;c<10;c++){const l=t()*Ni,h=58+t()*50,d=Math.cos(l)*h,u=Math.sin(l)*h,f=12+t()*11,g=5+Math.floor(t()*4),v=3+t()*3;for(let m=0;m<g;m++){const p=2.2+t()*2.6,x=new Cn(p,1);x.scale(1.5,.6,1),x.translate(d+(m-g/2)*v*.5+(t()-.5)*2,f+t()*1.2,u+(t()-.5)*v),e.push(qt(x,(M,_)=>n.copy(r).lerp(s,Math.min(1,Math.max(0,(_-(f-1))/3))),.04))}}const o=new Pt(Ee(e,!1),new ee({vertexColors:!0,roughness:1,flatShading:!0,emissive:8623277,emissiveIntensity:.45}));o.castShadow=!1,o.receiveShadow=!1;const a=new Je;return a.position.copy(i),a.add(o),a}const _v=new Y(3104310),ih=new Y(7041664),vv=new Y(15857145),xv=new Y(8022602),Mv=new Y(11049072);function yv(i,t){const e=new Je,n=i.width,s=i.height,r=new I(n/2,0,s/2),o=pv(i,t),a=(d,u)=>{const f=d<0?-d:d>n?d-n:0,g=u<0?-u:u>s?u-s:0;return Math.hypot(f,g)},c=(()=>{let d=20260;return()=>((d=d*16807%2147483647)-1)/2147483646})();{const g=new Float32Array(43923),v=w=>Math.sign(w)*Math.pow(Math.abs(w),1.8)*(190/2);for(let w=0;w<=120;w++)for(let A=0;A<=120;A++){const R=r.x+v(A/120*2-1),S=r.z+v(w/120*2-1),y=(w*121+A)*3;g[y]=R,g[y+1]=o(R,S),g[y+2]=S}const m=[];for(let w=0;w<120;w++)for(let A=0;A<120;A++){const R=w*121+A,S=R+1,y=R+121,C=y+1;m.push(R,y,S,S,y,C)}const p=new Le;p.setAttribute("position",new we(g,3)),p.setIndex(m),p.computeVertexNormals();const x=p.attributes.normal,M=new Float32Array(121*121*3),_=new Y;for(let w=0;w<121*121;w++){const A=g[w*3],R=g[w*3+1],S=g[w*3+2],y=a(A,S),C=Te(6,40,y);Lc(A,S,_),_.lerp(_v,Te(.45,.62,nh(A,S))*C*.8);const L=1-x.getY(w);_.lerp(ih,Te(.16,.36,L)*Math.max(C,.35)),_.lerp(ih,Te(7,12,R)),_.lerp(vv,Te(15,20,R)),R<-.04?_.lerp(xv,Te(-.04,-.2,R)):S>s-.5&&R<.05&&_.lerp(Mv,.35),M[w*3]=_.r,M[w*3+1]=_.g,M[w*3+2]=_.b}p.setAttribute("color",new we(M,3));const b=new Pt(p,new ee({vertexColors:!0,roughness:.95,metalness:0}));b.receiveShadow=!0,e.add(b)}{const d=[];for(let g=0;g<38;g++){const v=g/38*Ni+(c()-.5)*.12,m=56+c()*34,p=r.x+Math.cos(v)*m,x=r.z+Math.sin(v)*m,M=Math.min(1,Math.max(0,.5-(Math.cos(v)+Math.sin(v))*.35)),_=8+c()*8,b=(14+c()*18)*(.5+.5*M),w=Kr(_,b,9,c,b*.6,7);w.rotateY(c()*Ni),w.translate(p,o(p,x)-1.5,x),d.push(w)}const f=new Pt(Ee(d,!1),new ee({vertexColors:!0,roughness:.9}));e.add(f)}{const d=M=>Ee(M,!1),u=[{geo:d(co(1,c)),count:0,mats:[],tint:[]},{geo:d(co(1.25,c)),count:0,mats:[],tint:[]},{geo:d(Du(1,c,0)),count:0,mats:[],tint:[]},{geo:d(Ic(1,c,0)),count:0,mats:[],tint:[]}],f=new Set,g=1.5,v=new Se,m=500;let p=0;for(let M=0;M<6e3&&p<m;M++){const _=-70+c()*(n+140),b=-70+c()*(s+140),w=a(_,b),A=_<0||b<0;if(w<(A?8:2.4)||b>s-1&&Math.abs(_-t.extX(b))<4.2)continue;const R=nh(_,b),S=1-Te(2.4,30,w)*.55;if(c()>Te(.4,.62,R)*S)continue;const y=o(_,b);if(y<-.02||y>9||Math.abs(o(_+1,b)-y)>1.2||Math.abs(o(_,b+1)-y)>1.2)continue;const C=Math.floor(_/g)*100003+Math.floor(b/g);if(f.has(C))continue;f.add(C);const L=Te(2,8,y),U=c(),z=L>.5?U<.8?1:0:U<.38?0:U<.5?1:U<.82?2:3,q=.85+c()*.7+Te(10,60,w)*.4;v.position.set(_,y-.04,b),v.rotation.set((c()-.5)*.06,c()*Ni,(c()-.5)*.06),v.scale.setScalar(q),v.updateMatrix();const $=u[z];$.mats.push(v.matrix.clone());const X=.88+c()*.22;$.tint.push(new Y(X,X*(.97+c()*.06),X)),$.count++,p++}const x=new ee({vertexColors:!0,roughness:.88});for(const M of u){if(M.count===0)continue;const _=new ki(M.geo,x,M.count);for(let b=0;b<M.count;b++)_.setMatrixAt(b,M.mats[b]),_.setColorAt(b,M.tint[b]);_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),_.castShadow=!1,_.receiveShadow=!1,_.frustumCulled=!1,e.add(_)}}{const d=[],u=new Y(7371402),f=new Y(5666890),g=new Y(8034876);for(let v=s+1.2;v<s+26;v+=.9+c()*.6)for(const m of[-1,1]){const p=.5+.8*Te(s,s+8,v),x=t.extX(v)+m*(p+.15+c()*.7),M=o(x,v);if(c()<.6){const _=new Cn(.1+c()*.14,0);_.scale(1.2,.7,1.1),_.rotateY(c()*Ni),_.translate(x,Math.max(M,Qa-.03)+.03,v),d.push(qt(_,()=>c()>.4?u:f,.1))}else for(let _=0;_<4;_++){const b=.3+c()*.25,w=new ln(.014,b,4);w.translate(x+(c()-.5)*.1,Math.max(M,Qa)+b/2-.02,v+(c()-.5)*.1),d.push(qt(w,()=>g))}}if(d.length){const v=new Pt(Ee(d,!1),new ee({vertexColors:!0,roughness:.9,side:pn}));v.castShadow=!1,e.add(v)}}const l=mv(r),h=gv(r);return e.add(l,h),{group:e,heightAt:o,update:d=>{h.rotation.y=d*.006}}}function Sv(){const i=[],t=[],e=[],s=(o,a,c,l)=>{i.push(o,a,c),t.push(0,1,0),e.push(l,l,l)};for(let o=0;o<5;o++){const a=o/5*Ni+o*.7,c=Math.cos(a),l=Math.sin(a),h=.015+o%2*.012,d=Math.cos(a*2.1)*h,u=Math.sin(a*2.1)*h,f=.1+o%3*.04,g=.02,v=.035,m=(w,A,R)=>{const S=A*A*v*6;s(d+w*c+S*l,A,u-w*l+S*c,R)},p=[-g,0,.5],x=[g,0,.5],M=[-g*.6,f*.55,.8],_=[g*.6,f*.55,.8],b=[0,f,1];for(const w of[[p,x,M],[x,_,M],[M,_,b]])for(const A of w)m(A[0],A[1],A[2])}const r=new Le;return r.setAttribute("position",new te(i,3)),r.setAttribute("normal",new te(t,3)),r.setAttribute("color",new te(e,3)),r}function wv(i,t,e){const n=new Je,s=i.width,r=i.height,o=(()=>{let _=7777;return()=>((_=_*16807%2147483647)-1)/2147483646})(),a=(_,b)=>b>r-1.2&&Math.abs(_-e.extX(b))<2.2,c=[];for(let _=0;_<r;_++)for(let b=0;b<s;b++){const w=i.tiles[_*s+b];if(w===0){const A=6+Math.floor(o()*4);for(let R=0;R<A;R++)c.push([b+.08+o()*.84,_+.08+o()*.84])}else if(w===1){const A=[[-1,0,.02,.5],[1,0,.98,.5],[0,-1,.5,.02],[0,1,.5,.98]];for(const[R,S,y,C]of A){const L=b+R,U=_+S;if(!(L<0||U<0||L>=s||U>=r)&&i.tiles[U*s+L]===0)for(let z=0;z<2;z++)c.push([b+y+(R===0?(o()-.5)*.8:0),_+C+(S===0?(o()-.5)*.8:0)])}}}for(let _=0;_<2600;_++){const b=-9+o()*(s+18),w=-9+o()*(r+18);if(b>=0&&b<=s&&w>=0&&w<=r)continue;const A=b<0?-b:b>s?b-s:0,R=w<0?-w:w>r?w-r:0,S=Math.hypot(A,R);(b<0||w<0)&&S<6.5||a(b,w)||o()>1-S/12&&c.push([b,w])}const h=Math.min(4200,c.length),d=new ki(Sv(),new ee({vertexColors:!0,roughness:1,side:pn}),Math.max(1,h)),u=new Se,f=new Y;for(let _=0;_<h;_++){const[b,w]=c[_];u.position.set(b,t(b,w)-.005,w),u.rotation.set(0,o()*Ni,0),u.scale.setScalar(.8+o()*.7),u.updateMatrix(),d.setMatrixAt(_,u.matrix),Lc(b,w,f).multiplyScalar(1.1+o()*.35),d.setColorAt(_,f)}d.count=h,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.castShadow=!1,d.receiveShadow=!0,d.frustumCulled=!1,n.add(d);const g=[16315626,16767050,15757466,10976230,16751164].map(_=>new Y(_)),v=new Y(5212732),m=[],p=(_,b)=>{const w=g[Math.floor(o()*g.length)],A=3+Math.floor(o()*4);for(let R=0;R<A;R++){const S=_+(o()-.5)*.5,y=b+(o()-.5)*.5,C=t(S,y),L=.06+o()*.05,U=new le(.008,L,.008);U.translate(S,C+L/2,y),m.push(qt(U,()=>v));const z=new Cn(.026+o()*.01,0);z.scale(1,.55,1),z.translate(S,C+L+.008,y),m.push(qt(z,()=>w,.08))}};let x=0;for(let _=0;_<400&&x<42;_++){const b=Math.floor(o()*s),w=Math.floor(o()*r);i.tiles[w*s+b]===0&&(p(b+.15+o()*.7,w+.15+o()*.7),x++)}let M=0;for(let _=0;_<400&&M<30;_++){const b=o()<.5,w=b?s+.8+o()*8:o()*s,A=b?o()*(r+8):r+.8+o()*8;a(w,A)||(p(w,A),M++)}if(m.length){const _=new Pt(Ee(m,!1),new ee({vertexColors:!0,roughness:.8}));_.castShadow=!1,n.add(_)}return n}function sh(i,t,e=42){const n=Math.sin(i*12.9898+t*78.233+e)*43758.5453;return n-Math.floor(n)}const rh=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Ev=new Y(10126424),bv=new Y(4155963);function Tv(i,t,e){const n=i.width,s=i.height,r=4,o=new mn(n,s,n*r,s*r),a=o.attributes.position,c=new Float32Array(a.count*3),l=new Y,h=(v,m)=>{if(v<0||m<0||v>=n||m>=s)return!1;const p=m*n+v;return i.tiles[p]===1&&!e.has(p)},d=(v,m)=>v>=0&&m>=0&&v<n&&m<s&&t.riverCells.has(m*n+v),u=(v,m,p,x)=>{const M=Math.max(p-v,0,v-(p+1)),_=Math.max(x-m,0,m-(x+1));return Math.hypot(M,_)};for(let v=0;v<a.count;v++){const m=a.getX(v)+n/2,p=s/2-a.getY(v),x=Math.min(n-1,Math.max(0,Math.floor(m))),M=Math.min(s-1,Math.max(0,Math.floor(p)));Lc(m,p,l),l.multiplyScalar(x+M&1?.97:1.03);let _=9,b=9;for(let A=-1;A<=1;A++)for(let R=-1;R<=1;R++){const S=x+R,y=M+A;h(S,y)&&(_=Math.min(_,u(m,p,S,y))),d(S,y)&&(b=Math.min(b,u(m,p,S,y)))}const w=$n(m*3,p*3,21,2);l.lerp(Ev,(1-rh(0,.5,_-(w-.5)*.3))*.5),l.lerp(bv,(1-rh(0,.55,b))*.45),c[v*3]=l.r,c[v*3+1]=l.g,c[v*3+2]=l.b}o.setAttribute("color",new we(c,3));const f=new ee({color:16777215,vertexColors:!0,roughness:.88,metalness:.02,roughnessMap:ao(256,35,6),bumpMap:ao(256,35,6),bumpScale:.015}),g=new Pt(o,f);return g.rotation.x=-Math.PI/2,g.position.set(n/2,.005,s/2),g.receiveShadow=!0,g}function Av(i,t,e){const n=i.width,s=i.height,r=(()=>{let d=4711;return()=>((d=d*16807%2147483647)-1)/2147483646})(),o=[9078137,10196100,7828588,11050890,7303288].map(d=>new Y(d)),a=new Y(5929546),c=[],l=(d,u,f,g,v)=>{const m=new Cn(g,0);m.scale(1.25,.6,1.1),m.rotateY(r()*Math.PI*2),m.translate(d,u,f);const p=v?a:o[Math.floor(r()*o.length)];c.push(qt(m,()=>p,.1))};for(let d=0;d<s;d++)for(let u=0;u<n;u++){const f=d*n+u;if(i.tiles[f]!==1||t.has(f))continue;for(let v=0;v<5;v++)l(u+.1+r()*.8,.048,d+.1+r()*.8,.025+r()*.03,!1);const g=[[-1,0],[1,0],[0,-1],[0,1]];for(const[v,m]of g){const p=u+v,x=d+m;if(p<0||x<0||p>=n||x>=s)continue;const M=x*n+p;if(!(i.tiles[M]===1||e.has(M)))for(let _=0;_<3;_++){const b=-.38+r()*.76,w=.5+(r()-.5)*.05,A=u+.5+(v!==0?v*w:b),R=d+.5+(m!==0?m*w:b);l(A,.04,R,.05+r()*.05,r()<.2)}}}if(!c.length)return null;const h=new Pt(Ee(c,!1),new ee({vertexColors:!0,roughness:.92}));return h.castShadow=!0,h.receiveShadow=!0,h}function Cv(i,t){const e=i.width,n=i.height,s=[],r=new Y(8017462),o=new Y(6965806),a=new Set,c=(()=>{let g=91;return()=>((g=g*16807%2147483647)-1)/2147483646})(),l=(g,v)=>{const m=v*e+g;return i.tiles[m]===1||t.riverCells.has(m)},h=(g,v)=>{const m=`${g.toFixed(2)},${v.toFixed(2)}`;if(a.has(m))return;a.add(m);const p=new le(.06,.3+c()*.04,.06);p.rotateY(c()*.6),p.translate(g,.15,v),s.push(qt(p,()=>c()<.5?r:o,.08))},d=(g,v,m,p)=>{const x=Math.hypot(m-g,p-v),M=Math.abs(m-g)>Math.abs(p-v);for(const _ of[.12,.24]){const b=M?new le(x,.028,.03):new le(.03,.028,x);b.translate((g+m)/2,_,(v+p)/2),s.push(qt(b,()=>o,.08))}},u=.07;for(let g=0;g<e*2;g++){const v=g*.5,m=v+.5;l(Math.min(e-1,Math.floor(v+.25)),n-1)||(h(v,n+u),h(m,n+u),d(v,n+u,m,n+u))}for(let g=0;g<n*2;g++){const v=g*.5,m=v+.5;l(e-1,Math.min(n-1,Math.floor(v+.25)))||(h(e+u,v),h(e+u,m),d(e+u,v,e+u,m))}if(!s.length)return null;const f=new Pt(Ee(s,!1),new ee({vertexColors:!0,roughness:.9}));return f.castShadow=!0,f.receiveShadow=!0,f}function Rv(i,t=new Y(4947271),e=new Y(14073492)){const n=new Je,s=i.width,r=i.height,o=ov(i),a=yv(i,o);n.add(a.group);const c=Tv(i,o,o.bridgeTiles);n.add(c);const l=[];for(let G=0;G<=s;G++)l.push(G,.012,0,G,.012,r);for(let G=0;G<=r;G++)l.push(0,.012,G,s,.012,G);const h=new Le;h.setAttribute("position",new te(l,3)),n.add(new x_(h,new Ru({color:14482663,transparent:!0,opacity:.1}))),n.add(o.group);const d=[];for(let G=0;G<r;G++)for(let j=0;j<s;j++){const it=G*s+j;i.tiles[it]===1&&!o.bridgeTiles.has(it)&&d.push([j+.5,G+.5])}const u=new le(.97,.05,.97),f=new ee({color:16777215,roughness:.92,bumpMap:ao(128,28,3),bumpScale:.02}),g=new ki(u,f,Math.max(1,d.length));g.receiveShadow=!0;const v=new Se,m=new Y;d.forEach(([G,j],it)=>{v.position.set(G,.022,j),v.rotation.set(0,(sh(G,j,5)-.5)*.04,0),v.updateMatrix(),g.setMatrixAt(it,v.matrix);const ht=.88+sh(G,j,11)*.22;m.copy(e).multiplyScalar(ht),g.setColorAt(it,m)}),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),n.add(g);const p=Av(i,o.bridgeTiles,o.riverCells);p&&n.add(p);const x=i.waypoints[0],M=i.waypoints[1]??x;n.add(J_(i,o.riverColsAtNorth));const _=i.waypoints[i.waypoints.length-1],b=_%s+.5,w=Math.floor(_/s)+.5,A=new Je;A.position.set(b,0,w);const R=new Pt(new Qe(.42,.5,.16,8),new ee({color:6583435,roughness:.8}));R.position.y=.08,R.castShadow=!0,R.receiveShadow=!0,A.add(R);const S=new Pt(new an(.26,0),new ee({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.25,metalness:.1}));S.scale.set(.85,1.4,.85),S.position.y=.48,S.castShadow=!0,A.add(S);const y=new Rc(16498468,1.8,3.8,1.5);y.position.set(0,.7,0),A.add(y);const C=(G,j)=>new Ne({color:G,transparent:!0,opacity:j,blending:on,depthWrite:!1}),L=new Pt(new ln(.1,.32,6),C(16743199,.8));L.position.y=.98;const U=new Pt(new ln(.05,.2,5),C(16766814,.9));U.position.y=.92,A.add(L,U);const z=[],q=new Ne({color:658708});let $=5;const X=()=>(($=$*16807%2147483647)-1)/2147483646;for(let G=0;G<10;G++){const j=.12+X()*.2,it=new Pt(new le(.022,j,.022),q),ht=X()*(Math.PI*2),Rt=.28+X()*.2;it.position.set(Math.cos(ht)*Rt,.12+X()*.55,Math.sin(ht)*Rt),it.rotation.set(X()-.5,X()*(Math.PI*2),X()-.5),it.visible=!1,A.add(it),z.push(it)}n.add(A);{const G=[],j=[],it=(()=>{let B=99;return()=>((B=B*16807%2147483647)-1)/2147483646})();let ht=0,Rt=0,Z=0;for(let B=1;B<r-1;B++)for(let tt=1;tt<s-1;tt++){const st=B*s+tt;if(i.tiles[st]!==0||st===x||st===M||st===_)continue;const _t=it(),At=tt+.5+(it()-.5)*.2,It=B+.5+(it()-.5)*.2;if(_t<.09&&ht<10){i.tiles[st]=2;const Ht=.65+it()*.65,Nt=eh(Ht,it);Nt.translate(At,.1*Ht,It),j.push(Nt);for(let $t=0;$t<2;$t++){const D=eh(.25+it()*.2,it);D.translate(At+(it()-.5)*.5,.02,It+(it()-.5)*.5),j.push(D)}ht++}else if(_t>=.09&&_t<.22&&Rt<16){i.tiles[st]=2;const Ht=it(),Nt=.8+it()*.4,$t=Ht<.5?co(Nt,it):Ht<.8?Du(Nt,it):Ic(Nt,it);for(const D of $t)D.translate(At,0,It),G.push(D);Rt++}else if(_t>=.22&&_t<.31&&Z<10){i.tiles[st]=2;for(const Ht of K_(.9+it()*.5,it))Ht.translate(At,0,It),G.push(Ht);Z++}}if(j.length>0){const B=new Pt(Ee(j,!1),new ee({vertexColors:!0,roughness:.92}));B.castShadow=!0,B.receiveShadow=!0,n.add(B)}if(G.length>0){const B=new Pt(Ee(G,!1),new ee({vertexColors:!0,roughness:.85}));B.castShadow=!0,B.receiveShadow=!0,n.add(B)}}const H=Cv(i,o);return H&&n.add(H),n.add(wv(i,a.heightAt,o)),{root:n,floor:c,path:g,base:S,shrine:{group:A,crystal:S,light:y,flames:[L,U],cracks:z},update:G=>{o.update(G),a.update(G)}}}function Pv(i=8,t=6){const e=new Je;e.add(new y_(13625087,6126154,.85));const n=new E_(16773590,1.8);n.position.set(i+Jr.x,Jr.y,t+Jr.z),n.target.position.set(i,0,t),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=15;return n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n),e.add(n.target),e}function Iv(i){return new Tc(i,.016)}class Lv{constructor(t){J(this,"camera",new sn(42,1,.1,600));J(this,"target",new I(8,0,6));J(this,"distance",22);J(this,"pitch",.92);J(this,"yaw",Math.PI/4);J(this,"last",{x:0,y:0});J(this,"pointers",new Map);J(this,"lastPinch",0);J(this,"onTap");J(this,"onHover");J(this,"onPointerDown",t=>{this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.last={x:t.clientX,y:t.clientY}});J(this,"onPointerMove",t=>{var s;if((s=this.onHover)==null||s.call(this,t),!this.pointers.has(t.pointerId)||this.pointers.size!==1)return;const e=t.clientX-this.last.x,n=t.clientY-this.last.y;this.pan(e,n),this.last={x:t.clientX,y:t.clientY}});J(this,"onPointerUp",t=>{var n;const e=this.pointers.get(t.pointerId);if(this.pointers.delete(t.pointerId),e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<8&&this.pointers.size===0&&((n=this.onTap)==null||n.call(this,t)),this.pointers.size===1){const s=this.pointers.values().next().value;this.last={x:s.x,y:s.y}}});J(this,"onWheel",t=>{t.preventDefault(),this.distance=Math.max(8,Math.min(55,this.distance*(1+t.deltaY*.001))),this.update()});J(this,"onTouchStart",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]];this.lastPinch=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),this.last={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2}}});J(this,"onTouchMove",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),r={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2};this.lastPinch>0&&s>0&&(this.distance=Math.max(8,Math.min(55,this.distance*(this.lastPinch/s))),this.update()),this.lastPinch=s,this.pan(r.x-this.last.x,r.y-this.last.y),this.last=r}});J(this,"onTouchEnd",t=>{t.touches.length<2&&(this.lastPinch=0)});this.domElement=t,this.update(),this.bind()}focus(t,e){this.target.set(t,0,e),this.update()}bind(){this.domElement.addEventListener("pointerdown",this.onPointerDown),this.domElement.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.domElement.addEventListener("wheel",this.onWheel,{passive:!1}),this.domElement.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd)}pan(t,e){const n=this.distance*.0016,s=new I(Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),r=new I(-s.z,0,s.x);this.target.addScaledVector(r,-t*n),this.target.addScaledVector(s,e*n),this.update()}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}update(){const t=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.cos(this.yaw)*t*this.distance,Math.sin(this.pitch)*this.distance,this.target.z+Math.sin(this.yaw)*t*this.distance),this.camera.lookAt(this.target)}pickGrid(t,e){const n=this.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((e-n.top)/n.height)*2+1,o=new I(s,r,.5).unproject(this.camera).sub(this.camera.position).normalize();if(Math.abs(o.y)<1e-4)return null;const a=-this.camera.position.y/o.y;return a<0?null:{x:this.camera.position.x+o.x*a,y:this.camera.position.z+o.z*a}}}class Vn{constructor(t,e,n){J(this,"mesh");J(this,"indexById",new Map);J(this,"freeList",[]);this.geometry=t,this.maxInstances=n,this.mesh=new ki(t,e,n),this.mesh.instanceMatrix.setUsage(hi),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}get instanceCount(){return this.mesh.count}upsert(t,e,n,s=1){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16;return o[a+0]=s,o[a+1]=0,o[a+2]=0,o[a+3]=0,o[a+4]=0,o[a+5]=s,o[a+6]=0,o[a+7]=0,o[a+8]=0,o[a+9]=0,o[a+10]=s,o[a+11]=0,o[a+12]=e.x,o[a+13]=e.y,o[a+14]=e.z??0,o[a+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,n),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}place(t,e,n,s){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16,c=n.elements;for(let l=0;l<16;l++)o[a+l]=c[l];return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,s),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;n[s+0]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}syncActive(t){for(const e of this.indexById.keys())t.has(e)||this.remove(e)}clear(){this.indexById.clear(),this.freeList=[],this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function Dv(i=.35){return new Cn(i,0)}function Uv(i=.5){return new Qe(.012,.03,i,5)}function Nr(i,t){const e=i.toNonIndexed(),n=e.attributes.position.count,s=new Float32Array(n*3),r=new Y(t);for(let o=0;o<n;o++)s[o*3+0]=r.r,s[o*3+1]=r.g,s[o*3+2]=r.b;return e.setAttribute("color",new we(s,3)),e}function Nv(){const i=new Nn(.13,10,8),t=new bn(.128,.018,5,12);t.rotateX(Math.PI/2);const e=new Qe(.018,.026,.09,5);e.translate(0,.16,0);const n=new Nn(.032,6,4);return n.translate(0,.215,0),Ee([Nr(i,2829877),Nr(t,4867128),Nr(e,9080728),Nr(n,16754240)],!1)}function Fv(i=.6,t=5){let e=777;const n=()=>((e=e*16807%2147483647)-1)/2147483646,s=[];for(let u=0;u<=t;u++){const f=u/t,g=u===0||u===t?0:(n()-.5)*.14,v=u===0||u===t?0:(n()-.5)*.14;s.push(new I(g,-i/2+f*i,v))}const r=new I(0,1,0),o=[],a=new I,c=new I,l=new Un,h=new I(1,1,1),d=new se;for(let u=0;u<t;u++){c.subVectors(s[u+1],s[u]);const f=c.length();c.normalize();const g=u===t-1?.012:.02,v=new Qe(g,g*1.2,f,4);l.setFromUnitVectors(r,c),a.addVectors(s[u],s[u+1]).multiplyScalar(.5),d.compose(a,l,h),v.applyMatrix4(d),o.push(v)}return Ee(o,!1)}const ke=Math.PI;function Ov(i){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function Ct(i,t,e=0,n=1234){const s=i.toNonIndexed(),r=s.attributes.position.count,o=new Float32Array(r*3),a=new Y(t),c=Ov(n);for(let l=0;l<r;l+=3){const h=e>0?1+(c()-.5)*e:1;for(let d=0;d<3;d++)o[(l+d)*3+0]=a.r*h,o[(l+d)*3+1]=a.g*h,o[(l+d)*3+2]=a.b*h}return s.setAttribute("color",new we(o,3)),s}function Pn(i,t,e,n=8){return new Qe(i,t,e,n)}function fn(i,t,e,n=0,s=8){const r=Pn(t,i,e,s);return r.rotateX(ke/2-n),r}function oh(i=.03){return new Nn(i,6,4)}function ui(i){return Ee(i,!1)}function Fr(i,t,e,n,s){const r=Pn(i+.08,e,.09,n);r.translate(0,.045,0);const o=Pn(i,i+.06,.11,n);return o.translate(0,.145,0),[Ct(r,9278366,.16,s),Ct(o,12830928,.12,s+7)]}function Bv(i){switch(i){case"cannon":{const t=Fr(.4,.48,.54,8,11),e=Pn(.335,.335,.05,8);e.translate(0,.245,0),t.push(Ct(e,3949134,.1,21));const n=Pn(.26,.32,.26,8);n.translate(0,.39,0),t.push(Ct(n,16777215));const s=Pn(.19,.27,.09,8);s.translate(0,.555,0),t.push(Ct(s,15001838,.08,31));const r=fn(.135,.09,.62,.06);r.translate(0,.42,.42),t.push(Ct(r,15922424,.06,41));const o=fn(.115,.115,.09);o.translate(0,.439,.7),t.push(Ct(o,3949134,.08,51));const a=new Nn(.13,8,6);a.translate(0,.42,.1),t.push(Ct(a,14146788,.08,61));for(let c=0;c<6;c++){const l=c/6*ke*2+.26,h=oh(.028);h.translate(Math.cos(l)*.3,.36,Math.sin(l)*.3),t.push(Ct(h,15659510,0,71))}return ui(t)}case"sniper":{const t=Fr(.26,.32,.4,6,13),e=Pn(.12,.2,.4,6);e.translate(0,.4,0),t.push(Ct(e,16777215));const n=Pn(.165,.165,.045,6);n.translate(0,.615,0),t.push(Ct(n,3949134,.1,23));const s=new le(.2,.15,.32);s.translate(0,.71,.02),t.push(Ct(s,15659510,.06,33));const r=fn(.045,.032,.85);r.translate(0,.71,.55),t.push(Ct(r,14672873,.05,43));const o=fn(.062,.062,.09);o.translate(0,.71,.93),t.push(Ct(o,3949134,.08,53));const a=new le(.05,.055,.17);a.translate(0,.815,.06),t.push(Ct(a,3949134,.05,63));const c=fn(.022,.022,.02);c.translate(0,.815,.15),t.push(Ct(c,10475775,0,73));const l=new ln(.016,.24,4);l.rotateX(-.35),l.translate(0,.9,-.11),t.push(Ct(l,4870496,0,83));for(let h=0;h<3;h++){const d=h/3*ke*2+ke/6,u=new le(.035,.16,.1);u.rotateY(-d),u.rotateX(.35),u.translate(Math.cos(d)*.17,.27,Math.sin(d)*.17),t.push(Ct(u,12173257,.08,93))}return ui(t)}case"bomber":{const t=Fr(.44,.47,.52,12,17),e=Pn(.45,.47,.14,12);e.translate(0,.24,0),t.push(Ct(e,12036490,.14,27));const n=new Nn(.29,12,8,0,ke*2,0,ke/2);n.translate(0,.3,0),t.push(Ct(n,16777215));const s=new bn(.255,.026,6,14);s.rotateX(ke/2),s.translate(0,.38,0),t.push(Ct(s,4867128,.08,37));const r=new bn(.155,.022,6,12);r.rotateX(ke/2),r.translate(0,.52,0),t.push(Ct(r,4867128,.08,47));const o=fn(.185,.135,.44,.5,10);o.translate(0,.44,.3),t.push(Ct(o,15330287,.06,57));const a=fn(.155,.155,.08,.5,10);a.translate(0,.545,.51),t.push(Ct(a,4867128,.08,67));for(let c=0;c<8;c++){const l=c/8*ke*2,h=oh(.026);h.translate(Math.cos(l)*.3,.335,Math.sin(l)*.3),t.push(Ct(h,15789798,0,77))}return ui(t)}case"frost":{const t=Fr(.26,.32,.4,6,19);for(let o=0;o<6;o++){const a=o/6*ke*2,c=Pn(.028,.048,.17,4);c.translate(Math.cos(a)*.33,.28,Math.sin(a)*.33),t.push(Ct(c,14282232,.08,87+o));const l=new an(.045);l.scale(1,1.6,1),l.translate(Math.cos(a)*.33,.4,Math.sin(a)*.33),t.push(Ct(l,15398911,0,101+o))}const e=new an(.23);e.scale(.9,1.85,.9),e.translate(0,.62,0),t.push(Ct(e,16777215));const n=new an(.1);n.scale(1,1.7,1),n.rotateZ(.45),n.translate(-.185,.42,.06),t.push(Ct(n,14086143,0,121));const s=new an(.085);s.scale(1,1.6,1),s.rotateZ(-.5),s.translate(.17,.38,-.08),t.push(Ct(s,14086143,0,131));const r=new bn(.21,.016,6,20);return r.rotateX(ke/2-.35),r.translate(0,.66,0),t.push(Ct(r,12577279,0,141)),ui(t)}default:{const t=new le(.65,.65,.65);return t.translate(0,.325,0),Ct(t,16777215)}}}const Ei=16764766,Or=13210158,bi=15330805,zv=11186880;function Hs(i,t,e=18){const n=new bn(i,t,6,e);return n.rotateX(ke/2),n}function Xs(i,t,e=4){return new ln(i,t,e)}function ah(i,t,e,n,s,r,o){for(let a=0;a<t;a++){const c=a/t*ke*2+.3,l=Xs(s,r);l.translate(Math.cos(c)*e,n,Math.sin(c)*e),i.push(Ct(l,o,.06,300+a*13))}}function kv(i,t){if(t<=0)return null;switch(i){case"cannon":{const e=[];if(t===1){const n=Hs(.335,.036);n.translate(0,.44,0),e.push(Ct(n,Ei,.08,211));for(const r of[-1,1]){const o=new le(.09,.14,.18);o.rotateZ(-r*.28),o.translate(r*.31,.53,-.02),e.push(Ct(o,Or,.1,221+r))}const s=fn(.125,.125,.05);s.translate(0,.436,.6),e.push(Ct(s,Ei,0,231))}else{for(const s of[-1,1]){const r=fn(.055,.042,.44,.06,6);r.translate(s*.17,.47,.4),e.push(Ct(r,bi,.05,241+s))}ah(e,3,.15,.65,.032,.16,bi);const n=Xs(.04,.22);n.translate(0,.7,0),e.push(Ct(n,16771504,0,251))}return ui(e)}case"sniper":{const e=[];if(t===1){const n=Hs(.185,.03,12);n.translate(0,.475,0),e.push(Ct(n,Ei,.08,261));for(const r of[-1,1]){const o=Xs(.013,.32);o.rotateZ(-r*.16),o.translate(r*.08,.92,-.1),e.push(Ct(o,Or,0,271+r))}const s=fn(.058,.058,.05);s.translate(0,.71,.84),e.push(Ct(s,Ei,0,281))}else{for(const r of[-1,1]){const o=fn(.028,.022,.52);o.translate(r*.085,.755,.52),e.push(Ct(o,bi,.04,291+r))}const n=new bn(.15,.018,6,20);n.rotateX(ke/2-.35),n.translate(0,.96,0),e.push(Ct(n,bi,0,301));const s=Xs(.035,.18);s.translate(0,.9,0),e.push(Ct(s,16771504,0,311))}return ui(e)}case"bomber":{const e=[];if(t===1){const n=Hs(.465,.036,22);n.translate(0,.29,0),e.push(Ct(n,Ei,.08,321));for(const s of[-1,1]){const r=new le(.13,.11,.18);r.rotateY(s*.3),r.translate(s*.36,.295,-.06),e.push(Ct(r,Or,.1,331+s));const o=new le(.145,.03,.195);o.rotateY(s*.3),o.translate(s*.36,.365,-.06),e.push(Ct(o,Ei,0,341+s))}}else{for(const s of[-1,1]){const r=fn(.095,.075,.34,.55,8);r.translate(s*.16,.42,.16),e.push(Ct(r,bi,.05,351+s))}ah(e,4,.1,.63,.028,.15,bi);const n=Xs(.036,.2);n.translate(0,.68,0),e.push(Ct(n,16771504,0,361))}return ui(e)}case"frost":{const e=[];if(t===1){for(let s=0;s<3;s++){const r=s/3*ke*2+.5,o=new an(.055);o.scale(1,1.7,1),o.translate(Math.cos(r)*.3,.8,Math.sin(r)*.3),e.push(Ct(o,Ei,0,371+s))}const n=Hs(.29,.026,14);n.translate(0,.235,0),e.push(Ct(n,Or,.08,381))}else{const n=new an(.09);n.scale(1,1.9,1),n.translate(0,1.18,0),e.push(Ct(n,16771504,0,391));const s=new bn(.13,.016,6,18);s.rotateX(ke/2+.4),s.translate(0,1.1,0),e.push(Ct(s,bi,0,401));const r=Hs(.29,.028,14);r.translate(0,.235,0),e.push(Ct(r,zv,.08,411))}return ui(e)}default:return null}}const ch={cannon:[0,.44,.78],sniper:[0,.71,1.02],bomber:[0,.58,.58],frost:[0,1.1,0]},oe=Math.PI*2,ot=(i,t)=>i+Math.random()*(t-i),Br=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Hv=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],lh=[1,1,1],zr=[1,.95,.75],Gv=[1,.78,.32],Vv=[.75,.14,.02],hh=[1,.7,.2],uh=[.6,.08,0],ea=[1,.9,.55],dh=[.9,.3,.05],Gs=[.8,.97,1],os=[.15,.45,.95],Wv=[.35,.65,.85],fh=[.8,.68,.5],Xv=[.55,.55,.6],Yv=[.3,.3,.34],qv=[.75,.75,.78];function Nu(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const lo=i=>{const t=Math.round(Math.min(1,Math.max(0,i))*255);return`rgb(${t},${t},${t})`};function rr(i,t,e){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i,i),e(s,i);const r=new Ac(n);return r.colorSpace=Xn,r.anisotropy=t,r.needsUpdate=!0,r}function fi(i,t,e,n,s){const r=i.createRadialGradient(t,e,0,t,e,n);for(const[o,a]of s)r.addColorStop(o,lo(a));i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)}const qe={};function Fu(){return qe.glow??(qe.glow=rr(128,1,(i,t)=>fi(i,t/2,t/2,t/2,[[0,1],[.12,.8],[.3,.38],[.55,.12],[.8,.03],[1,0]])))}function $v(){return qe.ring??(qe.ring=rr(256,4,(i,t)=>fi(i,t/2,t/2,t/2,[[0,.12],[.45,.04],[.68,.3],[.84,.92],[.89,1],[.94,.4],[1,0]])))}function jv(){return qe.frost??(qe.frost=rr(256,4,(i,t)=>{fi(i,t/2,t/2,t/2,[[0,.5],[.4,.15],[1,0]]),i.save(),i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=t*.03;const e=t*.44;for(let n=0;n<6;n++){i.save(),i.rotate(n*Math.PI/3),i.strokeStyle=lo(.95),i.lineWidth=t*.014,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e),i.stroke();for(const[s,r]of[[.38,.26],[.62,.18],[.8,.1]]){const o=-e*s;i.lineWidth=t*.009,i.beginPath(),i.moveTo(0,o),i.lineTo(r*e*.75,o-r*e*.55),i.moveTo(0,o),i.lineTo(-r*e*.75,o-r*e*.55),i.stroke()}i.restore()}i.strokeStyle=lo(.4),i.lineWidth=t*.008,i.beginPath(),i.arc(0,0,e*.96,0,oe),i.stroke(),i.restore()}))}function Zv(){return qe.puff??(qe.puff=rr(128,1,(i,t)=>{const e=Nu(7);i.globalCompositeOperation="lighter";for(let n=0;n<16;n++){const s=e()*oe,r=e()*.2*t,o=(.14+e()*.12)*t;fi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.28],[.5,.14],[1,0]])}i.globalCompositeOperation="multiply",fi(i,t/2,t/2,t/2,[[0,1],[.7,.85],[1,0]])}))}function Kv(){return qe.decal??(qe.decal=rr(256,4,(i,t)=>{const e=Nu(11);i.globalCompositeOperation="lighter";for(let n=0;n<12;n++){const s=e()*oe,r=e()*.22*t,o=(.08+e()*.1)*t;fi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.5],[.6,.25],[1,0]])}fi(i,t/2,t/2,t*.3,[[0,.9],[.5,.4],[1,0]]),i.strokeStyle=lo(.7),i.lineCap="round";for(let n=0;n<10;n++){let s=n/10*oe+(e()-.5)*.4,r=t/2,o=t/2;i.lineWidth=1.2+e()*1.2,i.beginPath(),i.moveTo(r,o);const a=4,c=(.28+e()*.18)*t;for(let l=0;l<a;l++)s+=(e()-.5)*.7,r+=Math.cos(s)*c/a,o+=Math.sin(s)*c/a,i.lineTo(r,o);i.stroke()}i.globalCompositeOperation="multiply",fi(i,t/2,t/2,t/2,[[0,1],[.8,1],[1,0]])}))}function Ou(i,t,e,n,s){let r=1;return i>s&&n!==0&&(r=Math.pow(Math.max(0,(1-i)/(1-s)),n)),e>0&&t<e&&(r*=t/e),r}function Bu(i,t,e,n,s,r){const o=new Ne({map:t,transparent:!0,depthWrite:!1,blending:e,fog:!1});r&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2);const a=new ki(i,o,n);return a.instanceMatrix.setUsage(hi),a.instanceColor=new ps(new Float32Array(n*3),3),a.instanceColor.setUsage(hi),a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=s,a}const as=25;class ph{constructor(t,e,n,s){J(this,"mesh");J(this,"d");J(this,"n",0);this.cap=t,this.mesh=Bu(new mn(1,1),e,n,t,s,!1),this.d=new Float32Array(t*as)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*as,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y,e[n+2]=t.z,e[n+3]=t.vx??0,e[n+4]=t.vy??0,e[n+5]=t.vz??0,e[n+6]=0,e[n+7]=Math.max(.001,t.life),e[n+8]=t.size,e[n+9]=t.size1??t.size,e[n+10]=t.c0[0],e[n+11]=t.c0[1],e[n+12]=t.c0[2],e[n+13]=s[0],e[n+14]=s[1],e[n+15]=s[2],e[n+16]=t.drag??0,e[n+17]=t.gravity??0,e[n+18]=t.stretch??0,e[n+19]=t.rot??0,e[n+20]=t.spin??0,e[n+21]=t.gain??1,e[n+22]=t.fadeIn??0,e[n+23]=t.fadePow??2,e[n+24]=Math.min(.99,t.hold??0)}update(t,e){const n=e[0],s=e[1],r=e[2],o=e[4],a=e[5],c=e[6],l=e[8],h=e[9],d=e[10],u=this.d,f=this.mesh.instanceMatrix.array,g=this.mesh.instanceColor.array;let v=0;for(;v<this.n;){const m=v*as,p=u[m+6]+t,x=u[m+7];if(p>=x){const ht=--this.n;v!==ht&&u.copyWithin(m,ht*as,ht*as+as);continue}u[m+6]=p;let M=u[m+3],_=u[m+4],b=u[m+5];const w=u[m+16];if(w>0){const ht=Math.exp(-w*t);M*=ht,_*=ht,b*=ht}const A=u[m+17];_+=A*t;let R=u[m+0]+M*t,S=u[m+1]+_*t,y=u[m+2]+b*t;A<0&&S<.03&&(S=.03,_=-_*.3,M*=.6,b*=.6),u[m+0]=R,u[m+1]=S,u[m+2]=y,u[m+3]=M,u[m+4]=_,u[m+5]=b;const C=p/x,L=1-(1-C)*(1-C),U=u[m+8]+(u[m+9]-u[m+8])*L;let z,q,$=U,X=U;const H=u[m+18];let G=!1;if(H>0){const ht=M*n+_*s+b*r,Rt=M*o+_*a+b*c,Z=Math.hypot(ht,Rt);Z>.05&&(z=ht/Z,q=Rt/Z,$=U*(1+H*Z),X=U*.5,G=!0)}if(!G){const ht=u[m+19]+u[m+20]*p;z=Math.cos(ht),q=Math.sin(ht)}const j=v*16;f[j]=(n*z+o*q)*$,f[j+1]=(s*z+a*q)*$,f[j+2]=(r*z+c*q)*$,f[j+3]=0,f[j+4]=(-n*q+o*z)*X,f[j+5]=(-s*q+a*z)*X,f[j+6]=(-r*q+c*z)*X,f[j+7]=0,f[j+8]=l,f[j+9]=h,f[j+10]=d,f[j+11]=0,f[j+12]=R,f[j+13]=S,f[j+14]=y,f[j+15]=1;const it=Ou(C,p,u[m+22],u[m+23],u[m+24])*u[m+21];g[v*3]=(u[m+10]+(u[m+13]-u[m+10])*C)*it,g[v*3+1]=(u[m+11]+(u[m+14]-u[m+11])*C)*it,g[v*3+2]=(u[m+12]+(u[m+15]-u[m+12])*C)*it,v++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const cs=20;class na{constructor(t,e,n,s){J(this,"mesh");J(this,"d");J(this,"n",0);this.cap=t;const r=new mn(2,2);r.rotateX(-Math.PI/2),this.mesh=Bu(r,e,n,t,s,!0),this.d=new Float32Array(t*cs)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*cs,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y??.08,e[n+2]=t.z,e[n+3]=0,e[n+4]=Math.max(.001,t.life),e[n+5]=t.size,e[n+6]=t.size1??t.size,e[n+7]=t.c0[0],e[n+8]=t.c0[1],e[n+9]=t.c0[2],e[n+10]=s[0],e[n+11]=s[1],e[n+12]=s[2],e[n+13]=t.rot??0,e[n+14]=t.spin??0,e[n+15]=t.gain??1,e[n+16]=t.fadeIn??0,e[n+17]=t.fadePow??1.5,e[n+18]=Math.min(.99,t.hold??0)}update(t){const e=this.d,n=this.mesh.instanceMatrix.array,s=this.mesh.instanceColor.array;let r=0;for(;r<this.n;){const o=r*cs,a=e[o+3]+t,c=e[o+4];if(a>=c){const p=--this.n;r!==p&&e.copyWithin(o,p*cs,p*cs+cs);continue}e[o+3]=a;const l=a/c,h=1-(1-l)*(1-l),d=e[o+5]+(e[o+6]-e[o+5])*h,u=e[o+13]+e[o+14]*a,f=Math.cos(u)*d,g=Math.sin(u)*d,v=r*16;n[v]=f,n[v+1]=0,n[v+2]=-g,n[v+3]=0,n[v+4]=0,n[v+5]=1,n[v+6]=0,n[v+7]=0,n[v+8]=g,n[v+9]=0,n[v+10]=f,n[v+11]=0,n[v+12]=e[o+0],n[v+13]=e[o+1],n[v+14]=e[o+2],n[v+15]=1;const m=Ou(l,a,e[o+16],e[o+17],e[o+18])*e[o+15];s[r*3]=(e[o+7]+(e[o+10]-e[o+7])*l)*m,s[r*3+1]=(e[o+8]+(e[o+11]-e[o+8])*l)*m,s[r*3+2]=(e[o+9]+(e[o+12]-e[o+9])*l)*m,r++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const Jv={bomb:.5,bullet:.45,frost:.55},Qv={bomb:.1,bullet:.08,frost:.1};class tx{constructor(){J(this,"meshes");J(this,"glow");J(this,"smoke");J(this,"rings");J(this,"frost");J(this,"decals");J(this,"trails",new Map);J(this,"lastDt",1/60);this.decals=new na(48,Kv(),no,1),this.smoke=new ph(512,Zv(),no,2),this.rings=new na(64,$v(),on,3),this.frost=new na(32,jv(),on,3),this.glow=new ph(2048,Fu(),on,4),this.meshes=[this.decals.mesh,this.smoke.mesh,this.rings.mesh,this.frost.mesh,this.glow.mesh]}update(t,e){this.lastDt=Math.max(.001,t),e.updateMatrixWorld();const n=e.matrixWorld.elements;this.glow.update(t,n),this.smoke.update(t,n),this.rings.update(t),this.frost.update(t),this.decals.update(t)}burst(t,e,n,s,r,o,a,c,l=10,h=1){for(let d=0;d<l;d++){const u=ot(0,oe),f=ot(.4,1),g=s*ot(.5,1);this.glow.emit({x:t,y:e,z:n,vx:Math.cos(u)*g,vy:f*g,vz:Math.sin(u)*g,life:r*ot(.6,1),size:.16*h*ot(.75,1.25),size1:.03*h,c0:[o,a,c],c1:[o*.3,a*.3,c*.3],drag:1.2,gravity:-6,stretch:.5,fadePow:1.5})}}spawn(t,e,n,s,r,o,a,c,l,h,d=1){this.glow.emit({x:t,y:e,z:n,vx:s,vy:r,vz:o,life:a,size:.16*d,size1:.03*d,c0:[c,l,h],c1:[c*.6,l*.5,h*.4],fadePow:1})}ring(t,e,n,s,r,o,a,c){this.rings.emit({x:t,y:e,z:n,life:r,size:s*.15,size1:s,c0:[o,a,c],fadePow:1.5,fadeIn:.02})}projectile(t,e,n,s){const r=Jv[t]??.45,o=this.glow,a=this.lastDt*1.6;switch(t){case"bomb":o.emit({x:n,y:r+.1,z:s,life:a,size:.34,c0:[1,.55,.15],gain:.8,fadePow:0});break;case"frost":o.emit({x:n,y:r,z:s,life:a,size:.5,c0:[.5,.85,1],gain:.7,fadePow:0});break;case"bullet":o.emit({x:n,y:r,z:s,life:a,size:.42,c0:[1,.35,.12],gain:1,fadePow:0}),o.emit({x:n,y:r,z:s,life:a,size:.22,c0:zr,gain:1.1,fadePow:0});break}let c=this.trails.get(e);if(!c){c={x:n,y:r,z:s,acc:0},this.trails.set(e,c);return}const l=n-c.x,h=s-c.z,d=Math.hypot(l,h),u=Qv[t]??.16;if(d>1e-4){let f=u-c.acc,g=0;for(;f<=d&&g<8;){const v=f/d;this.trailPuff(t,c.x+l*v,r,c.z+h*v),f+=u,g++}c.acc=(c.acc+d)%u}c.x=n,c.z=s}trailPuff(t,e,n,s){switch(t){case"bomb":this.glow.emit({x:e,y:n+ot(-.02,.06),z:s,vx:ot(-.3,.3),vy:ot(.2,.7),vz:ot(-.3,.3),life:ot(.25,.45),size:.12,size1:.02,c0:hh,c1:uh,gravity:-2,drag:1}),Math.random()<.5&&this.smoke.emit({x:e,y:n,z:s,vy:.4,life:.5,size:.12,size1:.36,c0:[.3,.3,.33],gain:.6,fadePow:1,rot:ot(0,oe),spin:ot(-1,1)});break;case"frost":this.glow.emit({x:e,y:n,z:s,vx:ot(-.25,.25),vy:ot(0,.3),vz:ot(-.25,.25),life:ot(.35,.55),size:.08,size1:.01,c0:[.9,1,1],c1:os,drag:1});break;case"bullet":this.glow.emit({x:e,y:n,z:s,life:.16,size:.24,size1:.04,c0:[1,.28,.08],c1:[.85,.08,.02],gain:.95,fadePow:1.2}),this.glow.emit({x:e,y:n,z:s,life:.12,size:.11,size1:.02,c0:zr,c1:ea,gain:1,fadePow:1.3});break;default:this.smoke.emit({x:e,y:n,z:s,life:.35,size:.1,size1:.28,c0:[.3,.3,.32],gain:.5,fadePow:1,rot:ot(0,oe)})}}syncProjectiles(t){for(const e of this.trails.keys())t.has(e)||this.trails.delete(e)}impact(t,e,n,s=0){switch(t){case"bomb":return this.explosion(e,n,Math.max(1,s));case"frost":return this.frostNova(e,n);case"bullet":return this.bulletHit(e,n);default:return this.cannonHit(e,n,s>0?s:.8)}}explosion(t,e,n){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.4,size1:n*2.3,c0:zr,c1:[1,.55,.15],fadePow:1.6}),s.emit({x:t,y:.4,z:e,life:.1,size:n*.8,size1:n*1.2,c0:lh,fadePow:1});for(let r=0;r<9;r++){const o=ot(0,oe),a=ot(0,n*.3),c=ot(.4,1.6);s.emit({x:t+Math.cos(o)*a,y:ot(.2,.45),z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:ot(.8,2.2),vz:Math.sin(o)*c,life:ot(.45,.8),size:ot(.35,.5),size1:ot(.8,1.2)*n*.6,c0:Gv,c1:Vv,drag:2.6,gravity:1.4,rot:ot(0,oe),spin:ot(-2,2),gain:.85,fadePow:1.5})}for(let r=0;r<16;r++){const o=ot(0,oe),a=ot(3,6.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:ot(1.5,4.5),vz:Math.sin(o)*a,life:ot(.5,.95),size:.12,size1:.04,c0:hh,c1:uh,drag:1,gravity:-7,stretch:.7,fadePow:1.3})}for(let r=0;r<6;r++){const o=ot(0,oe),a=ot(0,n*.4),c=ot(.2,.7);this.smoke.emit({x:t+Math.cos(o)*a,y:.3,z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:ot(.5,1.1),vz:Math.sin(o)*c,life:ot(1,1.6),size:.5,size1:ot(1.1,1.7)*n*.8,c0:Xv,c1:Yv,drag:1.4,gain:.75,fadeIn:.15,fadePow:1.2,rot:ot(0,oe),spin:ot(-.8,.8)})}this.ring(t,.09,e,n*.95,.42,1,.62,.25),this.ring(t,.1,e,n*.55,.26,1,.9,.6),this.decals.emit({x:t,y:.04,z:e,life:4.5,size:n*.85,size1:n*.95,c0:qv,rot:ot(0,oe),fadeIn:.04,fadePow:1,hold:.45})}frostNova(t,e,n=1.2){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.1,size1:n*1.5,c0:Gs,c1:[.3,.7,1],fadePow:1.6});for(let r=0;r<14;r++){const o=ot(0,oe),a=ot(2.5,4.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:ot(.6,2.5),vz:Math.sin(o)*a,life:ot(.45,.8),size:.12,size1:.04,c0:Gs,c1:os,drag:1.3,gravity:-4,stretch:.7,fadePow:1.3})}for(let r=0;r<10;r++){const o=ot(0,oe),a=ot(0,n*.9);s.emit({x:t+Math.cos(o)*a,y:ot(.1,.4),z:e+Math.sin(o)*a,vx:ot(-.1,.1),vy:ot(.2,.6),vz:ot(-.1,.1),life:ot(.7,1.2),size:.1,size1:.02,c0:[.9,1,1],c1:os,drag:.5,fadeIn:.05,fadePow:1})}for(let r=0;r<5;r++){const o=ot(0,oe),a=ot(0,n*.5);s.emit({x:t+Math.cos(o)*a,y:.25,z:e+Math.sin(o)*a,vy:.3,life:.8,size:.5,size1:1.1,c0:Wv,gain:.35,drag:1.5,rot:ot(0,oe),spin:ot(-.5,.5),fadeIn:.05})}this.frost.emit({x:t,y:.07,z:e,life:1.3,size:.35,size1:n*1.7,c0:Gs,c1:os,rot:ot(0,oe),spin:.5,fadeIn:.03,fadePow:1.4,hold:.15}),this.ring(t,.09,e,n,.38,.5,.9,1),this.ring(t,.1,e,n*.45,.2,.8,.97,1)}frostAura(t,e,n){if(Math.random()<n*7){const s=ot(0,oe),r=ot(.08,.36);this.glow.emit({x:t+Math.cos(s)*r,y:ot(.12,.55),z:e+Math.sin(s)*r,vx:ot(-.08,.08),vy:ot(.25,.55),vz:ot(-.08,.08),life:ot(.45,.75),size:.11,size1:.02,c0:Gs,c1:os,gain:.85,fadeIn:.06,fadePow:1.2})}Math.random()<n*2.2&&this.frost.emit({x:t,y:.06,z:e,life:.55,size:.42,size1:.56,c0:Gs,c1:os,rot:ot(0,oe),spin:.4,gain:.55,fadeIn:.05,fadePow:1.3})}bulletHit(t,e){const n=this.glow;n.emit({x:t,y:.45,z:e,life:.09,size:.5,size1:.85,c0:[1,.97,.8],c1:[1,.7,.3],fadePow:1.5});for(let s=0;s<7;s++){const r=ot(0,oe),o=ot(3,6.5);n.emit({x:t,y:.45,z:e,vx:Math.cos(r)*o,vy:ot(.5,3),vz:Math.sin(r)*o,life:ot(.14,.28),size:.1,size1:.03,c0:ea,c1:dh,drag:1,gravity:-7,stretch:.8,fadePow:1})}this.ring(t,.09,e,.38,.16,1,.85,.5),this.smoke.emit({x:t,y:.4,z:e,vy:.5,life:.45,size:.15,size1:.38,c0:[.35,.35,.38],gain:.6,fadePow:1,rot:ot(0,oe)})}cannonHit(t,e,n){const s=this.glow;s.emit({x:t,y:.35,z:e,life:.12,size:n*1.1,size1:n*1.5,c0:[1,.85,.55],c1:[1,.55,.2],fadePow:1.5});for(let r=0;r<6;r++){const o=ot(0,oe),a=ot(.8,1.8);s.emit({x:t,y:.2,z:e,vx:Math.cos(o)*a,vy:ot(.2,.6),vz:Math.sin(o)*a,life:ot(.45,.7),size:.3,size1:.7,c0:fh,c1:Br(fh,.5),drag:2.5,gain:.35,fadePow:1.2,rot:ot(0,oe),spin:ot(-1,1)})}for(let r=0;r<8;r++){const o=ot(0,oe),a=ot(2.5,5);s.emit({x:t,y:.3,z:e,vx:Math.cos(o)*a,vy:ot(1,3.5),vz:Math.sin(o)*a,life:ot(.22,.4),size:.1,size1:.03,c0:ea,c1:dh,drag:1,gravity:-9,stretch:.7,fadePow:1})}this.ring(t,.08,e,n*1.05,.28,.95,.8,.55),this.decals.emit({x:t,y:.04,z:e,life:3,size:n*.7,size1:n*.75,c0:[.6,.6,.62],rot:ot(0,oe),fadeIn:.03,fadePow:1,hold:.4})}enemyDeath(t,e,n,s,r,o=1){const a=[Math.min(1,n*1.4+.15),Math.min(1,s*1.4+.15),Math.min(1,r*1.4+.15)],c=this.glow;c.emit({x:t,y:.35*o,z:e,life:.12,size:.8*o,size1:1.3*o,c0:Hv(lh,a,.4),c1:a,fadePow:1.5});const l=Math.round(10+6*(o-1));for(let h=0;h<l;h++){const d=ot(0,oe),u=ot(1.6,3.4)*Math.sqrt(o);c.emit({x:t,y:.3*o,z:e,vx:Math.cos(d)*u,vy:ot(.8,3)*Math.sqrt(o),vz:Math.sin(d)*u,life:ot(.35,.6),size:ot(.14,.2)*o,size1:.02,c0:a,c1:Br(a,.25),drag:1.4,gravity:-7,stretch:.5,fadePow:1.3})}for(let h=0;h<6;h++){const d=ot(0,oe),u=ot(3,5.5);c.emit({x:t,y:.35*o,z:e,vx:Math.cos(d)*u,vy:ot(1,3),vz:Math.sin(d)*u,life:ot(.2,.35),size:.1,size1:.03,c0:zr,c1:a,drag:1,gravity:-7,stretch:.8})}c.emit({x:t,y:.4*o,z:e,vy:1,life:.5,size:.4*o,size1:.9*o,c0:Br(a,.8),c1:Br(a,.2),gain:.5,drag:2,fadePow:1.5}),this.ring(t,.08,e,.55*o,.3,a[0]*.9,a[1]*.9,a[2]*.9);for(let h=0;h<2;h++)this.smoke.emit({x:t,y:.3,z:e,vy:ot(.4,.8),life:.7,size:.3*o,size1:.7*o,c0:[.35,.35,.4],gain:.5,drag:1,fadeIn:.05,fadePow:1,rot:ot(0,oe)})}clear(){this.glow.clear(),this.smoke.clear(),this.rings.clear(),this.frost.clear(),this.decals.clear(),this.trails.clear()}dispose(){this.glow.dispose(),this.smoke.dispose(),this.rings.dispose(),this.frost.dispose(),this.decals.dispose()}}const ex=new se,mh=new Un,gh=new An,_h=new I,ia=new I;function ue(i,t=[0,0,0],e=1,n=[0,0,0]){return gh.set(n[0],n[1],n[2]),mh.setFromEuler(gh),typeof e=="number"?ia.set(e,e,e):ia.set(e[0],e[1],e[2]),_h.set(t[0],t[1],t[2]),i.applyMatrix4(ex.compose(_h,mh,ia)),i}function de(i,t){const e=i.index?i.toNonIndexed():i;e.getAttribute("uv")&&e.deleteAttribute("uv");const n=e.getAttribute("position"),s=n.count,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let a=0;a<s;a++){r[a*3]=t.color.r,r[a*3+1]=t.color.g,r[a*3+2]=t.color.b;let c=0;if(typeof t.sway=="number")c=t.sway;else if(t.sway){const l=(n.getY(a)-t.sway[0])/(t.sway[1]-t.sway[0]);c=Math.min(1,Math.max(0,l))}o[a*4]=t.swing??0,o[a*4+1]=c,o[a*4+2]=t.glow??0,o[a*4+3]=t.orbit??0}return e.setAttribute("color",new we(r,3)),e.setAttribute("aRig",new we(o,4)),e}const gn=(i,t=10,e=8)=>new Nn(i,t,e),Hi=(i,t,e=5)=>new ln(i,t,e),nx=(i,t,e,n=6)=>new Qe(i,t,e,n),gi=i=>new Y(i),Jn=(i,t)=>i.clone().multiplyScalar(t),er=(i,t,e)=>i.clone().lerp(t,e),ho=gi(15260864),nr=gi(16777215),ix=gi(1315354),sx=gi(7041144);function rx(i,t,e,n,s,r,o,a=0,c=0){for(const l of[-1,1])i.push(de(ue(gn(s,8,6),[l*t,e,n],[1,1,.8]),{color:r,sway:c,glow:a*.3})),i.push(de(ue(gn(s*.55,6,5),[l*t*1.05,e,n+s*.62]),{color:o,sway:c,glow:a}))}function ox(i){const t=[],e=[.1,.65];t.push(de(ue(gn(.3,10,8),[0,.32,0],[1,.95,1]),{color:i,sway:e})),t.push(de(ue(gn(.2,8,6),[0,.25,.15],[1,1,.55]),{color:er(i,nr,.4),sway:e}));for(const n of[-1,1])t.push(de(ue(gn(.09,6,5),[n*.14,.06,.05],[1,.6,1.4]),{color:Jn(i,.55),swing:n})),t.push(de(ue(Hi(.05,.17),[n*.16,.64,-.02],1,[0,0,-n*.4]),{color:ho,sway:e}));return rx(t,.1,.43,.23,.075,nr,ix,.2,e),t.push(de(ue(new le(.3,.035,.05),[0,.52,.25],1,[.35,0,0]),{color:Jn(i,.5),sway:e})),Ee(t,!1)}function ax(i){const t=[],e=[.1,.5];t.push(de(ue(gn(.2,10,8),[0,.27,0],[.85,.8,1.5]),{color:i,sway:e})),t.push(de(ue(new bn(.19,.022,5,12),[0,.27,.04],[.88,.84,1]),{color:Jn(i,.5),sway:e})),t.push(de(ue(Hi(.07,.34),[0,.27,-.4],1,[-Math.PI/2,0,0]),{color:Jn(i,.75),sway:3}));for(const s of[-.08,.08])t.push(de(ue(Hi(.045,.16,4),[0,.45,s],1,[-.5,0,0]),{color:er(i,nr,.35),sway:e}));for(const s of[-1,1])t.push(de(ue(gn(.06,6,5),[s*.08,.34,.33],[1,.55,.8]),{color:gi(16726830),glow:1,sway:e}));const n=[[-1,.15,1],[1,.15,-1],[-1,-.14,-1],[1,-.14,1]];for(const[s,r,o]of n)t.push(de(ue(gn(.055,6,5),[s*.12,.07,r],[1,1.5,1]),{color:Jn(i,.55),swing:o}));return Ee(t,!1)}function cx(i){const t=[],e=[.2,.8];t.push(de(ue(gn(.36,10,7),[0,.3,0],[1.1,.65,1.15]),{color:Jn(i,.9),sway:e}));const n=new Nn(.4,10,6,0,Math.PI*2,0,Math.PI/2);t.push(de(ue(n,[0,.33,-.02],[1.05,.9,1.1]),{color:Jn(i,.55),sway:e})),t.push(de(ue(new bn(.4,.04,5,16),[0,.33,-.02],[1.05,1.1,1],[Math.PI/2,0,0]),{color:sx,sway:e}));const s=[[0,.7,.02],[-.19,.6,-.1],[.19,.6,-.1],[-.2,.56,.16],[.2,.56,.16]];for(const o of s)t.push(de(ue(Hi(.06,.2,5),o),{color:ho,sway:e}));t.push(de(ue(gn(.17,8,6),[0,.28,.4],[1,.9,1]),{color:er(i,nr,.2),sway:e}));for(const o of[-1,1])t.push(de(ue(gn(.04,5,4),[o*.08,.34,.54]),{color:gi(16762938),glow:1,sway:e})),t.push(de(ue(Hi(.03,.14,4),[o*.07,.2,.55],1,[Math.PI/2,0,o*.3]),{color:ho,sway:e}));return[-.22,0,.22].forEach((o,a)=>{for(const c of[-1,1]){const l=(a%2===0?1:-1)*c;t.push(de(ue(nx(.055,.07,.16),[c*.31,.09,o]),{color:Jn(i,.4),swing:l}))}}),Ee(t,!1)}const zu=[{n:3,radius:.8,y:.75,orbit:1,off:0},{n:3,radius:.65,y:1.3,orbit:-1.4,off:.6}];function lx(i){const t=[],e=er(i,gi(16743423),.6),n=[.3,1.6];t.push(de(ue(new an(.46,0),[0,.95,0],[1,1.45,1]),{color:i,sway:n,glow:.12})),t.push(de(ue(new Cn(.2,0),[0,1.62,.02]),{color:er(i,nr,.15),sway:n})),t.push(de(ue(new an(.1,0),[0,1.02,.28],[1,1.3,.8]),{color:e,glow:1.2,sway:n}));for(const s of[-1,1])t.push(de(ue(gn(.045,6,5),[s*.08,1.64,.2]),{color:gi(16769354),glow:1.3,sway:n}));for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.3,o=Math.cos(r)*.16,a=Math.sin(r)*.16;t.push(de(ue(Hi(.045,.22,4),[o,1.8,a],1,[a*2.2,0,-o*2.2]),{color:ho,glow:.25,sway:n}))}for(const s of[-1,1])t.push(de(ue(Hi(.1,.46,5),[s*.55,1.2,0],1,[0,0,-s*(Math.PI/2-.55)]),{color:Jn(i,.7),sway:n}));for(const s of zu)for(let r=0;r<s.n;r++){const o=r/s.n*Math.PI*2+s.off;t.push(de(ue(new an(.1,0),[Math.cos(o)*s.radius,s.y,Math.sin(o)*s.radius],[.6,1.5,.6]),{color:e,glow:.8,orbit:s.orbit}))}return Ee(t,!1)}const uo={grunt:{build:ox,height:.72,anim:[.04,.08,.05,0],stride:6,idle:1.5,glow:1,y:0},runner:{build:ax,height:.52,anim:[.03,.1,.04,0],stride:4.5,idle:1.5,glow:1,y:0},tank:{build:cx,height:.8,anim:[.025,.06,.02,0],stride:6,idle:1,glow:1,y:0},boss:{build:lx,height:2.05,anim:[.12,0,.03,1],stride:0,idle:2,glow:1.2,y:.12,cap:24,shards:zu}};uo.blob=uo.grunt;const hx=`
attribute vec4 aRig;
attribute float aPhase;
uniform vec4 uAnim;
varying float vGlow;
varying float vPh;
mat2 orbitRot(float w, float ph) {
  float a = w * ph * 0.45;
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}
`,ux=`
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`,dx=`
vec3 transformed = vec3( position );
float ph = aPhase;
float sw = abs(aRig.x);
float bobWave = mix(abs(sin(ph)), 0.5 + 0.5 * sin(ph), uAnim.w);
transformed.y += bobWave * uAnim.x * (1.0 - sw);
// limb stepping: swing fore/aft, lift on the forward stroke
float lp = ph + (aRig.x < 0.0 ? 3.14159265 : 0.0);
transformed.z += sin(lp) * sw * uAnim.y;
transformed.y += max(0.0, cos(lp)) * sw * uAnim.y * 0.7;
// jelly squash + waddle on the upper body
float sq = sin(ph * 2.0) * uAnim.z;
float sy = clamp(aRig.y, 0.0, 1.0);
transformed.y *= 1.0 + sq * sy;
transformed.xz *= 1.0 - sq * 0.5 * sy;
transformed.x += sin(ph) * uAnim.z * aRig.y * 0.6;
if (aRig.w != 0.0) transformed.xz = orbitRot(aRig.w, ph) * transformed.xz;
vGlow = aRig.z;
vPh = ph;
`,fx=`
varying float vGlow;
varying float vPh;
uniform float uGlow;
`,px=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;function mx(i){const t=new ee({vertexColors:!0,roughness:.55,metalness:.05}),e={value:new ce(...i.anim)},n={value:i.glow};return t.onBeforeCompile=s=>{s.uniforms.uAnim=e,s.uniforms.uGlow=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+hx).replace("#include <beginnormal_vertex>",ux).replace("#include <begin_vertex>",dx),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+fx).replace("#include <emissivemap_fragment>",px)},t.customProgramCacheKey=()=>"enemyfleet-v1",t}class gx{constructor(t,e,n,s){J(this,"mesh");J(this,"recipe");J(this,"indexById",new Map);J(this,"freeList",[]);J(this,"phaseAttr");J(this,"lastX");J(this,"lastZ");J(this,"yaw");J(this,"speed");J(this,"hasYaw");J(this,"capacity");J(this,"glowMesh");J(this,"glowPer",0);J(this,"glowColor",new Y);this.defId=t;const r=n.cap??s;this.capacity=r,this.recipe=n;const o=n.build(new Y(e.color[0],e.color[1],e.color[2]));this.phaseAttr=new ps(new Float32Array(r),1),this.phaseAttr.setUsage(hi),o.setAttribute("aPhase",this.phaseAttr);const a=mx(n);this.mesh=new ki(o,a,r),this.mesh.instanceMatrix.setUsage(hi);const c=new Float32Array(r*3).fill(1);if(this.mesh.instanceColor=new ps(c,3),this.mesh.instanceColor.setUsage(hi),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.lastX=new Float32Array(r),this.lastZ=new Float32Array(r),this.yaw=new Float32Array(r),this.speed=new Float32Array(r),this.hasYaw=new Uint8Array(r),n.shards){let l=0;for(const g of n.shards)l+=g.n;this.glowPer=l+1,this.glowColor.setRGB(e.color[0],e.color[1],e.color[2]).lerp(new Y(16743423),.6);const h=new mn(2,2);h.rotateX(-Math.PI/2);const d=new Ne({map:Fu(),transparent:!0,depthWrite:!1,blending:on,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=r*this.glowPer,f=new ki(h,d,u);f.instanceMatrix.setUsage(hi),f.instanceColor=new ps(new Float32Array(u*3),3),f.instanceColor.setUsage(hi),f.count=0,f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1,f.renderOrder=3,this.glowMesh=f}}writeGlow(t,e,n,s,r){const o=this.glowMesh,a=this.recipe.shards;if(!o||!a)return;const c=this.glowPer,l=o.instanceMatrix.array,h=o.instanceColor.array,d=Math.cos(s),u=Math.sin(s),f=this.glowColor;let g=0;const v=(p,x,M,_)=>{const b=t*c+g++,w=b*16;l[w]=M,l[w+1]=0,l[w+2]=0,l[w+3]=0,l[w+4]=0,l[w+5]=1,l[w+6]=0,l[w+7]=0,l[w+8]=0,l[w+9]=0,l[w+10]=M,l[w+11]=0,l[w+12]=p,l[w+13]=.05,l[w+14]=x,l[w+15]=1,h[b*3]=f.r*_,h[b*3+1]=f.g*_,h[b*3+2]=f.b*_},m=.85+.15*Math.sin(r*1.3);v(e,n,1.15*m,.55);for(const p of a){const x=p.orbit*r*.45,M=Math.cos(x),_=Math.sin(x),b=1-Math.min(1,Math.max(0,(p.y-.75)/.8))*.45;for(let w=0;w<p.n;w++){const A=w/p.n*Math.PI*2+p.off,R=Math.cos(A)*p.radius,S=Math.sin(A)*p.radius,y=M*R+_*S,C=-_*R+M*S,L=e+d*y+u*C,U=n-u*y+d*C,z=.85+.15*Math.sin(r*2.1+g*1.7);v(L,U,.42*b*z,.95*b)}}o.count=Math.max(o.count,(t+1)*c),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}get ids(){return this.indexById.keys()}has(t){return this.indexById.has(t)}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return!1;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.lastX[c]=e,this.lastZ[c]=n,this.yaw[c]=0,this.hasYaw[c]=0,this.speed[c]=1,this.phaseAttr.array[c]=t*.6180339887%1*Math.PI*2}const l=e-this.lastX[c],h=n-this.lastZ[c];this.lastX[c]=e,this.lastZ[c]=n;const d=Math.sqrt(l*l+h*h);if(d>1e-5&&s>1e-4){const w=Math.atan2(l,h);if(!this.hasYaw[c])this.yaw[c]=w,this.hasYaw[c]=1;else{let A=w-this.yaw[c];A=Math.atan2(Math.sin(A),Math.cos(A)),this.yaw[c]+=A*Math.min(1,s*12)}}if(s>1e-4){const w=Math.min(1.5,d/s/Math.max(.01,r));this.speed[c]+=(w-this.speed[c])*Math.min(1,s*8)}const u=this.recipe,f=this.speed[c];this.phaseAttr.array[c]+=d*u.stride+s*u.idle*(.4+.6*Math.min(1,f)),this.phaseAttr.needsUpdate=!0;const g=this.yaw[c],v=Math.cos(g),m=Math.sin(g),p=1+.12*a,x=1-.18*a,M=this.mesh.instanceMatrix.array,_=c*16;M[_]=v*p,M[_+1]=0,M[_+2]=-m*p,M[_+3]=0,M[_+4]=0,M[_+5]=x,M[_+6]=0,M[_+7]=0,M[_+8]=m*p,M[_+9]=0,M[_+10]=v*p,M[_+11]=0,M[_+12]=e,M[_+13]=u.y,M[_+14]=n,M[_+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&this.writeGlow(c,e,n,g,this.phaseAttr.array[c]);const b=this.mesh.instanceColor.array;return b[c*3]=o.r,b[c*3+1]=o.g,b[c*3+2]=o.b,this.mesh.instanceColor.needsUpdate=!0,!0}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;if(n[s]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh){const r=this.glowMesh,o=r.instanceMatrix.array;for(let a=0;a<this.glowPer;a++){const c=(e*this.glowPer+a)*16;o[c]=0,o[c+5]=0,o[c+10]=0}r.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&(this.glowMesh.count=0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.glowMesh&&(this.glowMesh.geometry.dispose(),this.glowMesh.material.dispose(),this.glowMesh.dispose())}}class _x{constructor(t,e=1024){J(this,"meshes",[]);J(this,"batches",new Map);J(this,"idToBatch",new Map);J(this,"dt",0);for(const n of Object.values(t)){const s=uo[n.meshRecipe]??uo.grunt,r=new gx(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh),r.glowMesh&&this.meshes.push(r.glowMesh)}}update(t){this.dt=t}setShadows(t){for(const e of this.batches.values())e.mesh.castShadow=t}hpBarY(t){const e=this.batches.get(t);return(e?e.recipe.height+e.recipe.y:.7)+.12}upsert(t,e,n,s,r,o=0){const a=this.batches.get(e.id);a&&a.upsert(t,n,s,this.dt,e.speed,r,o)&&this.idToBatch.set(t,a)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||(n.remove(e),this.idToBatch.delete(e))}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear(),this.idToBatch.clear(),this.meshes.length=0}}const Pi=class Pi{constructor(t){J(this,"scene");J(this,"renderer");J(this,"pipeline");J(this,"tierBadges",new Map);J(this,"threeScene");J(this,"camera");J(this,"fleet");J(this,"hpBg");J(this,"hpFg");J(this,"projectiles");J(this,"bombs");J(this,"tracers");J(this,"frostBolts");J(this,"particles");J(this,"towers",new Map);J(this,"sharedTowerMaterial");J(this,"frostMaterial");J(this,"tierGoldMaterial");J(this,"tierRadiantMaterial");J(this,"glowMaterial");J(this,"bg",new Y(Uu));J(this,"tmpColor",new Y);J(this,"tmpMat4",new se);J(this,"tmpQuat",new Un);J(this,"tmpScale",new I);J(this,"tmpVec",new I);J(this,"tmpVec2",new I);J(this,"tmpVec3",new I);J(this,"UP_Y",new I(0,1,0));J(this,"hpStops",[[1,new Y(3858015)],[.6,new Y(16436245)],[.3,new Y(16486972)],[0,new Y(15680580)]]);J(this,"WHITE",new Y(1,1,1));J(this,"EMPTY_IDS",new Set);J(this,"towerYaw",new Map);J(this,"towerHoldYaw",new Map);J(this,"towerIdleT",new Map);J(this,"activeTowerEnts",new Set);J(this,"activeEnemyIds",new Set);J(this,"activeProjIds",new Set);J(this,"activeTowerIds",new Map);J(this,"prevEnemyMeta",new Map);J(this,"prevEnemyHealth",new Map);J(this,"prevProjMeta",new Map);J(this,"enemyFlash",new Map);J(this,"simTime",0);J(this,"lastFrame",0);J(this,"maxLives",20);J(this,"prevLives",20);J(this,"flameOut",!1);J(this,"tileMesh");J(this,"rangeRing");J(this,"hoverCol",-1);J(this,"hoverRow",-1);J(this,"hoverValid",!0);J(this,"previewDefId",null);J(this,"selectedCol",-1);J(this,"selectedRow",-1);J(this,"selectedRange",0);this.canvas=t,this.camera=new Lv(this.canvas)}hpColor(t){const e=this.hpStops;for(let n=0;n<e.length-1;n++){const s=e[n][0],r=e[n+1][0];if(t<=s&&t>=r){const o=s===r?0:(s-t)/(s-r);return this.tmpColor.copy(e[n][1]).lerp(e[n+1][1],o)}}return this.tmpColor.set(15680580)}async start(t="plain-01"){this.renderer=F_(this.canvas),this.threeScene=new Cu,this.threeScene.background=this.bg,this.threeScene.fog=Iv(this.bg);const e=kh[t]??rn().map;this.threeScene.add(Pv(e.width/2,e.height/2)),z_(this.renderer,this.threeScene,.35),this.pipeline=O_(this.renderer,this.threeScene,this.camera.camera),this.scene=Rv(e),this.threeScene.add(this.scene.root),this.camera.focus(e.width/2,e.height/2),this.maxLives=Math.max(1,rn().lives),this.prevLives=this.maxLives,this.flameOut=!1,this.fleet=new _x(ca,1024);const n=new mn(1,1);n.translate(.5,0,0),this.hpFg=new Vn(n,new Ne({color:16777215}),2048),this.hpBg=new Vn(new mn(1,1),new Ne({color:725024,transparent:!0,opacity:.85}),2048);for(const r of[this.hpFg,this.hpBg])r.mesh.castShadow=!1,r.mesh.receiveShadow=!1;this.projectiles=new Vn(Dv(.09),new ee({color:4869719,metalness:.85,roughness:.35}),1024),this.bombs=new Vn(Nv(),new ee({vertexColors:!0,roughness:.5,metalness:.4}),1024),this.tracers=new Vn(Uv(.65),new ee({emissive:16731418,emissiveIntensity:2.2,color:16769202,blending:on,transparent:!0,depthWrite:!1}),512),this.tracers.mesh.frustumCulled=!1,this.tracers.mesh.castShadow=!1,this.frostBolts=new Vn(Fv(.6),new Ne({color:16777215,transparent:!0,opacity:.95,blending:on,depthWrite:!1}),512),this.frostBolts.mesh.frustumCulled=!1,this.frostBolts.mesh.castShadow=!1,this.particles=new tx,this.sharedTowerMaterial=new ee({vertexColors:!0,roughness:.6,metalness:.18,flatShading:!0,envMapIntensity:1.1,bumpMap:ao(128,22,2),bumpScale:.008}),this.frostMaterial=H_(10147071),this.frostMaterial.vertexColors=!0,this.frostMaterial.flatShading=!0,this.tierGoldMaterial=new ee({vertexColors:!0,metalness:.85,roughness:.32,flatShading:!0,envMapIntensity:1.4}),this.tierRadiantMaterial=new ee({vertexColors:!0,metalness:.65,roughness:.28,flatShading:!0,envMapIntensity:1.2,emissive:16734751,emissiveIntensity:.45});for(const r of["cannon","sniper","bomber","frost"]){this.towers.set(r,new Vn(Bv(r),r==="frost"?this.frostMaterial:this.sharedTowerMaterial,256));for(let o=1;o<=2;o++){const a=kv(r,o);a&&this.towers.set(`${r}|${o}`,new Vn(a,o===1?this.tierGoldMaterial:this.tierRadiantMaterial,256))}}this.glowMaterial=new Ne({color:16777215,transparent:!0,opacity:.85,blending:on,depthWrite:!1}),this.towers.set("glow",new Vn(new Cn(.085,1),this.glowMaterial,256));const s=this.towers.get("glow");s.mesh.castShadow=!1,s.mesh.receiveShadow=!1,this.threeScene.add(...this.fleet.meshes,this.hpBg.mesh,this.hpFg.mesh,this.projectiles.mesh,this.bombs.mesh,this.tracers.mesh,this.frostBolts.mesh,...this.particles.meshes,...[...this.towers.values()].map(r=>r.mesh)),this.tileMesh=new Pt(new le(.95,.06,.95),new ee({color:16777215,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.35})),this.tileMesh.position.y=.03,this.threeScene.add(this.tileMesh),this.rangeRing=new Pt(new mn(2,2),new Ne({map:this.makeRangeRingTexture(),color:8246268,transparent:!0,opacity:.85,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.rangeRing.rotation.x=-Math.PI/2,this.threeScene.add(this.rangeRing),this.bindResize()}makeRangeRingTexture(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,255,255,0.03)"),s.addColorStop(.78,"rgba(255,255,255,0.08)"),s.addColorStop(.92,"rgba(255,255,255,0.35)"),s.addColorStop(.965,"rgba(255,255,255,0.95)"),s.addColorStop(.99,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new Ac(e);return r.needsUpdate=!0,r}setHover(t,e){const n=this.camera.pickGrid(t,e);if(!n){this.hoverCol=this.hoverRow=-1,this.hoverValid=!0;return}const s=Math.floor(n.x),r=Math.floor(n.y);this.hoverCol=s,this.hoverRow=r,this.hoverValid=this.previewDefId?dc(rn(),s,r):!0}clearHover(){this.hoverCol=this.hoverRow=-1}setPlacement(t){this.previewDefId=t}clearPlacement(){this.previewDefId=null}setSelectedTile(t,e,n){this.selectedCol=t,this.selectedRow=e,this.selectedRange=n}clearSelected(){this.selectedCol=-1,this.selectedRow=-1,this.selectedRange=0}turnToward(t,e,n){let s=e-t;return s=Math.atan2(Math.sin(s),Math.cos(s)),t+Math.max(-n,Math.min(n,s))}spawnLevelPop(t,e){this.particles.burst(t+.5,.7,e+.5,2.8,.7,1,.85,.35);const n=document.getElementById("hud");if(!n)return;const s=document.createElement("div");s.className="tierpop",s.textContent="+1",this.tmpVec.set(t+.5,1.1,e+.5).project(this.camera.camera);const r=this.canvas.clientWidth||window.innerWidth,o=this.canvas.clientHeight||window.innerHeight;s.style.setProperty("--tx",`${((this.tmpVec.x*.5+.5)*r).toFixed(1)}px`),s.style.setProperty("--ty",`${((-this.tmpVec.y*.5+.5)*o).toFixed(1)}px`),n.appendChild(s),setTimeout(()=>s.remove(),1050)}updatePlacementIndicators(){if(this.hoverCol>=0){this.tileMesh.visible=!0,this.tileMesh.position.set(this.hoverCol+.5,.03,this.hoverRow+.5);const o=this.hoverValid?new Y(4513126):new Y(14500915),a=this.tileMesh.material;a.color.copy(o),a.emissive.copy(o)}else this.tileMesh.visible=!1;let t=!1,e=0,n=0,s=0;if(this.selectedCol>=0?(t=!0,e=this.selectedCol+.5,n=this.selectedRow+.5,s=this.selectedRange):this.previewDefId&&this.hoverCol>=0&&(t=!0,e=this.hoverCol+.5,n=this.hoverRow+.5,s=Ue[this.previewDefId].range),this.rangeRing.visible=t,t){this.rangeRing.position.set(e,.05,n);const o=Math.max(.5,s);this.rangeRing.scale.set(o,o,o)}const r=document.getElementById("floatpanel");if(r&&this.selectedCol>=0){this.tmpVec.set(this.selectedCol+.5,1.15,this.selectedRow+.5).project(this.camera.camera);const o=this.canvas.clientWidth||window.innerWidth,a=this.canvas.clientHeight||window.innerHeight,c=(this.tmpVec.x*.5+.5)*o,l=(-this.tmpVec.y*.5+.5)*a,h=(r.offsetWidth||230)*.5+10,d=Math.max(h,Math.min(o-h,c)),u=l<(r.offsetHeight||190)+56;r.classList.toggle("flipped",u);const f=u?"18px":"-100%";r.style.transform=`translate(${d.toFixed(1)}px, ${l.toFixed(1)}px) translate(-50%, ${f})`}}bindResize(){const t=()=>{var s;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;e<=0||n<=0||(this.camera.resize(e,n),this.renderer.setSize(e,n,!1),(s=this.pipeline)==null||s.setSize(e,n))};t(),new ResizeObserver(t).observe(this.canvas),window.addEventListener("resize",t)}enemyColor(t,e){const n=new Y(1,1,1);if(t.has(Xe)){const r=t.get(Xe);if(r.kind==="slow")n.lerp(new Y(.45,.85,1),Math.min(1,r.factor*.8));else if(r.kind==="burn"){const o=.5+.5*Math.sin(this.simTime*12+t.id);n.lerp(new Y(1,.45,.15),.55*o)}}const s=this.enemyFlash.get(t.id)??0;return s>0&&n.lerp(new Y(2,2,2),Math.min(1,s/.07)),n}renderBolt(t,e,n,s,r,o,a,c,l=!1){const h=this.tmpVec.set(s.dx,0,s.dy),d=h.length(),u=new I(n.x,r,n.z);let f=this.tmpQuat.identity(),g=.35;if(d>1e-4){h.normalize();const p=new I().crossVectors(this.UP_Y,h);p.lengthSq()>1e-6&&(p.normalize(),f=new Un().setFromAxisAngle(p,Math.acos(Math.max(-1,Math.min(1,this.UP_Y.dot(h)))))),g=Math.min(1,Math.max(.3,d*.06))}let v=1,m=1;if(l){const p=Math.sin(this.simTime*41+e*3.7)*.5+.5;v=.75+p*.5,m=.7+p*.6}this.tmpScale.set(v,g,v),this.tmpMat4.compose(u,f,this.tmpScale),t.place(e,u,this.tmpMat4,this.tmpColor.setRGB(o*m,a*m,c*m))}renderFrame(){var g,v,m,p;const t=performance.now();this.lastFrame===0&&(this.lastFrame=t);const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.simTime+=e;for(const[x,M]of this.enemyFlash){const _=M-e;_<=0?this.enemyFlash.delete(x):this.enemyFlash.set(x,_)}const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);this.fleet.update(e),this.activeEnemyIds.clear();for(const x of Xt.query(Re,Tn,Qt)){if(x.has(Fe))continue;this.activeEnemyIds.add(x.id);const M=x.get(Qt),_=M.z??M.y,b=ca[x.get(Re).defId],w=x.get(Ke).current,A=this.prevEnemyHealth.get(x.id);A!==void 0&&w<A&&this.enemyFlash.set(x.id,.07),this.prevEnemyMeta.set(x.id,{x:M.x,z:_,r:b.color[0],g:b.color[1],b:b.color[2]}),this.prevEnemyHealth.set(x.id,w),this.fleet.upsert(x.id,b,M.x,_,this.enemyColor(x,b),(this.enemyFlash.get(x.id)??0)/.07);const R=x.get(Ke),S=Math.max(0,Math.min(1,R.current/Math.max(1,R.max)));this.tmpVec.set(M.x,this.fleet.hpBarY(b.id),_).addScaledVector(r,.015),this.tmpScale.set(.64,.15,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(x.id,this.tmpVec,this.tmpMat4,this.WHITE),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.25),this.tmpScale.set(Math.max(1e-4,.5*S),.07,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(x.id,this.tmpVec,this.tmpMat4,this.hpColor(S)),x.has(Xe)&&x.get(Xe).kind==="slow"&&this.particles.frostAura(M.x,_,e)}this.fleet.syncActive(this.activeEnemyIds);for(const[x,M]of this.prevEnemyMeta)this.activeEnemyIds.has(x)||(this.particles.enemyDeath(M.x,M.z,M.r,M.g,M.b),this.prevEnemyMeta.delete(x),this.prevEnemyHealth.delete(x),this.enemyFlash.delete(x));this.activeProjIds.clear();for(const x of Xt.query(js,Tn,Qt)){this.activeProjIds.add(x.id);const M=x.get(Qt),_=M.z??M.y,b=x.get(Qn),w=x.get(js);switch(this.prevProjMeta.set(x.id,{x:M.x,z:_,visual:w.visual,radius:w.radius}),w.visual){case"bomb":{const A=this.simTime*6+x.id;this.tmpQuat.setFromAxisAngle(this.UP_Y,A);const R=new Un().setFromAxisAngle(new I(0,0,1),Math.sin(A*.7)*.9);this.tmpQuat.premultiply(R),this.tmpScale.set(1,1,1),this.tmpVec.set(M.x,.5,_),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.bombs.place(x.id,this.tmpVec,this.tmpMat4,this.WHITE);break}case"bullet":this.renderBolt(this.tracers,x.id,{x:M.x,z:_},b,.55,1.8,.38,.14);break;case"frost":this.renderBolt(this.frostBolts,x.id,{x:M.x,z:_},b,.55,.55,.85,1,!0);break;default:this.projectiles.upsert(x.id,{x:M.x,y:.45,z:_},this.WHITE);break}this.particles.projectile(w.visual,x.id,M.x,_)}this.projectiles.syncActive(this.activeProjIds),this.bombs.syncActive(this.activeProjIds),this.tracers.syncActive(this.activeProjIds),this.frostBolts.syncActive(this.activeProjIds),this.particles.syncProjectiles(this.activeProjIds);for(const[x,M]of this.prevProjMeta)this.activeProjIds.has(x)||(this.particles.impact(M.visual,M.x,M.z,M.radius),this.prevProjMeta.delete(x));this.particles.update(e,this.camera.camera);for(const x of this.activeTowerIds.values())x.clear();this.activeTowerEnts.clear();for(const x of Xt.query(ye,Qt)){const M=x.get(ye),_=x.get(Qt),b=Ue[M.defId],w=b.meshRecipe,A=this.towers.get(w);if(!A)continue;const R=G=>{let j=this.activeTowerIds.get(G);j||(j=new Set,this.activeTowerIds.set(G,j)),j.add(x.id)};R(w);const S=_.x,y=_.z??_.y,L=1+M.tier*.06+M.recoil*.15;if(w==="frost"){this.tmpQuat.identity(),this.tmpVec.set(S,.02,y),this.tmpScale.set(L,L,L),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.activeTowerEnts.add(x.id);const G=1+M.tier*.14;if(this.tmpColor.setRGB(Math.min(1.5,b.color[0]*G),Math.min(1.5,b.color[1]*G),Math.min(1.5,b.color[2]*G)),A.place(x.id,{x:S,y:.02,z:y},this.tmpMat4,this.tmpColor),M.tier>0){const ht=`${w}|${M.tier}`,Rt=this.towers.get(ht);Rt&&(Rt.place(x.id,{x:S,y:.02,z:y},this.tmpMat4,this.WHITE),R(ht))}const j=ch[w],it=this.towers.get("glow");if(j&&it){const ht=.75+.25*Math.sin(this.simTime*3.1+x.id%7);this.tmpVec.set(j[0],j[1]*L+.02,j[2]);const Rt=ht*(1+M.recoil*1.2);this.tmpScale.set(Rt,Rt,Rt),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,b.color[0]*1.6),Math.min(2,b.color[1]*1.6),Math.min(2,b.color[2]*1.6)),it.place(x.id,{x:S,y:.02,z:y},this.tmpMat4,this.tmpColor),R("glow")}continue}const U=M.targetId!=null?Xt.getEntity(M.targetId):null,z=!!(U&&U.has(Qt)&&!U.has(Fe));let q=this.towerYaw.get(x.id);if(z){const G=U.get(Qt),j=Math.atan2(G.x-S,(G.z??G.y)-y);q===void 0&&(q=j),q=this.turnToward(q,j,Pi.TURN_RATE*e),this.towerHoldYaw.set(x.id,q),this.towerIdleT.set(x.id,0)}else{const G=(this.towerIdleT.get(x.id)??0)+e;this.towerIdleT.set(x.id,G);const j=this.towerHoldYaw.get(x.id)??0,it=Math.min(1,Math.max(0,(G-Pi.IDLE_HOLD)/.8)),ht=j+Math.sin(this.simTime*1.25+x.id%10*.73)*.13*it;q=q===void 0?ht:this.turnToward(q,ht,Pi.TURN_RATE*e),this.towerHoldYaw.set(x.id,j)}this.towerYaw.set(x.id,q),this.tmpQuat.setFromAxisAngle(this.UP_Y,q),this.tmpVec.set(S,.02,y),this.tmpScale.set(L,L,L),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.activeTowerEnts.add(x.id);const $=1+M.tier*.14;if(this.tmpColor.setRGB(Math.min(1.5,b.color[0]*$),Math.min(1.5,b.color[1]*$),Math.min(1.5,b.color[2]*$)),A.place(x.id,{x:S,y:.02,z:y},this.tmpMat4,this.tmpColor),M.tier>0){const G=`${w}|${M.tier}`,j=this.towers.get(G);j&&(j.place(x.id,{x:S,y:.02,z:y},this.tmpMat4,this.WHITE),R(G))}const X=ch[w],H=this.towers.get("glow");if(X&&H){const G=.75+.25*Math.sin(this.simTime*3.1+x.id%7),j=1+M.recoil*1.6;this.tmpVec.set(X[0],X[1],X[2]).applyQuaternion(this.tmpQuat).multiplyScalar(L),this.tmpVec.x+=S,this.tmpVec.y+=.02,this.tmpVec.z+=y;const it=G*(1+M.recoil*1.2);this.tmpScale.set(it,it,it),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,b.color[0]*1.6*j),Math.min(2,b.color[1]*1.6*j),Math.min(2,b.color[2]*1.6*j)),H.place(x.id,{x:S,y:.02,z:y},this.tmpMat4,this.tmpColor),R("glow")}}for(const[x,M]of this.towers)M.syncActive(this.activeTowerIds.get(x)??this.EMPTY_IDS);for(const x of[...this.towerYaw.keys()])this.activeTowerEnts.has(x)||(this.towerYaw.delete(x),this.towerHoldYaw.delete(x),this.towerIdleT.delete(x));this.hpBg.syncActive(this.activeEnemyIds),this.hpFg.syncActive(this.activeEnemyIds),this.updatePlacementIndicators();const o=rn(),a=Math.max(0,Math.min(1,o.lives/this.maxLives)),c=this.scene.shrine,l=(g=this.scene.base.parent)==null?void 0:g.position;o.lives<this.prevLives&&l&&this.particles.burst(l.x,.5,l.z,2.5,.4,.35,.33,.38,8),this.prevLives=o.lives;const h=a>0,d=.85+.15*Math.sin(this.simTime*13)+.06*Math.sin(this.simTime*29);for(const x of c.flames)x.visible=h;if(h){const x=.35+.65*a;c.flames[0].scale.set(x,x*d,x),c.flames[1].scale.set(x,x*(2-d),x)}c.light.intensity=h?(1.6+.5*d)*(.25+.75*a):0;const u=c.crystal.material;u.emissiveIntensity=h?.25+1.15*a:0;const f=Math.ceil((1-a)*c.cracks.length);for(let x=0;x<c.cracks.length;x++)c.cracks[x].visible=x<f;if(h?(this.flameOut=!1,c.crystal.rotation.z=0,c.crystal.position.y=.48):this.flameOut||(this.flameOut=!0,c.crystal.rotation.z=.5,c.crystal.position.y=.34,l&&this.particles.burst(l.x,.6,l.z,4,.8,.6,.62,.7,24)),this.scene.base.rotation.y=this.simTime*1.4,h&&(this.scene.base.position.y=.48+Math.sin(this.simTime*3)*.05),h&&Math.random()<e*4){const x=(v=this.scene.base.parent)==null?void 0:v.position;if(x){const M=Math.random()*Math.PI*2,_=.15+Math.random()*.25;this.particles.spawn(x.x+Math.cos(M)*_,.35,x.z+Math.sin(M)*_,0,.65,0,.7,1,.85,.3)}}(p=(m=this.scene).update)==null||p.call(m,this.simTime),this.updateTierBadges(),this.pipeline.render()}updateTierBadges(){const t=document.getElementById("hud");if(!t)return;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,s=new Set;for(const r of Xt.query(ye,Qt)){const o=r.get(ye);if(o.tier<=0)continue;s.add(r.id);let a=this.tierBadges.get(r.id);a||(a=document.createElement("div"),a.className="tower-lvl-badge",t.appendChild(a),this.tierBadges.set(r.id,a));const c=`Lv ${o.tier+1}`;a.textContent!==c&&(a.textContent=c);const l=r.get(Qt);this.tmpVec.set(l.x,1.48,l.z??l.y).project(this.camera.camera);const h=(this.tmpVec.x*.5+.5)*e,d=(-this.tmpVec.y*.5+.5)*n;a.style.transform=`translate3d(${h.toFixed(1)}px, ${d.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[r,o]of this.tierBadges)s.has(r)||(o.remove(),this.tierBadges.delete(r))}};J(Pi,"IDLE_HOLD",2.5),J(Pi,"TURN_RATE",9);let ec=Pi;const vh=i=>{let t;const e=new Set,n=(l,h)=>{const d=typeof l=="function"?l(t):l;if(!Object.is(d,t)){const u=t;t=h??(typeof d!="object"||d===null)?d:Object.assign({},t,d),e.forEach(f=>f(t,u))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>c,subscribe:l=>(e.add(l),()=>e.delete(l))},c=t=i(n,s,a);return a},vx=i=>i?vh(i):vh,xx={onStartWave:()=>{},onSelectBuildTower:()=>{},onConfirmBuild:()=>{},onCloseFloat:()=>{},onSpeed:()=>{},onUpgrade:()=>{},onSell:()=>{},onCycleTarget:()=>{},onUpgradeHover:()=>{},onRestart:()=>{}},he=vx((i,t)=>({gold:200,lives:20,waveIndex:0,betweenWaves:!0,gameOver:!1,speed:1,buildMenu:null,selected:null,message:"",handlers:xx,bindHandlers:e=>i({handlers:e}),setStats:(e,n,s,r,o)=>i({gold:e,lives:n,waveIndex:s,betweenWaves:r,gameOver:o}),setSpeed:e=>{i({speed:e}),t().handlers.onSpeed(e)},setBuildMenu:e=>i({buildMenu:e}),setSelected:e=>i({selected:e}),setMessage:e=>i({message:e}),startWave:()=>t().handlers.onStartWave(),selectBuildTower:e=>t().handlers.onSelectBuildTower(e),confirmBuild:()=>t().handlers.onConfirmBuild(),closeFloat:()=>t().handlers.onCloseFloat(),upgrade:()=>t().handlers.onUpgrade(),sell:()=>t().handlers.onSell(),cycleTarget:()=>t().handlers.onCycleTarget(),restart:()=>t().handlers.onRestart()}));var fo,Ce,sa,xh,nc=Object.is,ic=0,ku=[],sc=[],Ae=fe,Mh=Ae.__b,yh=Ae.__r,Sh=Ae.diffed,wh=Ae.__c,Eh=Ae.unmount,bh=Ae.__;function Hu(i,t){Ae.__h&&Ae.__h(Ce,i,ic||t),ic=0;var e=Ce.__H||(Ce.__H={__:[],__h:[]});return i>=e.__.length&&e.__.push({}),e.__[i]}function Mx(i){return ic=1,yx(Vu,i)}function yx(i,t,e){var n=Hu(fo++,2);if(n.t=i,!n.__c&&(n.__=[Vu(void 0,t),function(r){var o=(n.__N||n.__)[0],a=n.t(o,r);nc(o,a)||(n.__N=[a,n.__[1]],n.__c.setState({}))}],n.__c=Ce,!Ce.__f)){Ce.__f=!0;var s=Ce.shouldComponentUpdate;Ce.shouldComponentUpdate=function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,h=this.props!=r;if(c.__.some(function(u){u.__N&&(l=!0,nc(u.__[0],u.__N[0])||(h=!0))}),s){var d=s.call(this,r,o,a);return l?d||h:d}return!l||h}}return n.__}function Gu(i,t){var e=Hu(fo++,3);!Ae.__s&&Ex(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,Ce.__H.__h.push(e))}function Sx(){var i;do{for(;i=sc.shift();)try{$s(i)}catch(e){Ae.__e(e,{__:(i=i.__P)&&i.__v})}for(;i=ku.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some($s),t.__h.some(rc),t.__h=[]}catch(e){t.__h=[],Ae.__e(e,i.__v)}}}while(sc.length)}Ae.__b=function(i){Ce=null,Mh&&Mh(i)},Ae.__=function(i,t){i&&t.__k&&t.__k.__m&&(i.__m=t.__k.__m),bh&&bh(i,t)},Ae.__r=function(i){yh&&yh(i),fo=0;var t=(Ce=i.__c).__H;t&&(sa==Ce?Ce.__h=[]:(t.__h.some($s),t.__h.some(rc),fo=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),sa=Ce},Ae.diffed=function(i){Sh&&Sh(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&Ah(ku.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),sa=Ce=null},Ae.__c=function(i,t){t.some(function(e){try{e.__h.some($s),e.__h=e.__h.filter(function(n){return!n.__||rc(n)})}catch(n){e.__h=[function(){throw n}]}}),wh&&wh(i,t)},Ae.unmount=function(i){Eh&&Eh(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,Ah(sc.push(s))}else $s(s)}catch(r){t=r}}),n.__H=void 0,t&&Ae.__e(t,n.__v))};var Th=typeof requestAnimationFrame=="function";function wx(i){var t,e=function(){clearTimeout(n),Th&&cancelAnimationFrame(t),setTimeout(i)},n=setTimeout(e,35);Th&&(t=requestAnimationFrame(e))}function Ah(i){i!=1&&xh==Ae.requestAnimationFrame||((xh=Ae.requestAnimationFrame)||wx)(Sx)}function $s(i){var t=Ce,e=i.__c;typeof e=="function"&&(i.__c=void 0,e()),Ce=t}function rc(i){var t=Ce;i.__c=i.__(),Ce=t}function Ex(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!nc(e,i[n])})}function Vu(i,t){return typeof t=="function"?t(i):t}function bx(i,t){if(Object.is(i,t))return!0;if(typeof i!="object"||i===null||typeof t!="object"||t===null)return!1;const e=Object.keys(i),n=Object.keys(t);if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++){const r=e[s];if(!Object.is(i[r],t[r]))return!1}return!0}function dn(i){const[t,e]=Mx(()=>i(he.getState()));return Gu(()=>he.subscribe(()=>{const s=i(he.getState());e(r=>bx(r,s)?r:s)}),[]),t}function Ch(i){return`rgb(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)})`}function Tx(){var M;const i=dn(_=>({gold:_.gold,lives:_.lives,waveIndex:_.waveIndex,betweenWaves:_.betweenWaves,gameOver:_.gameOver})),t=dn(_=>({speed:_.speed,buildMenu:_.buildMenu,selected:_.selected,message:_.message})),e=dn(_=>_.startWave),n=dn(_=>_.selectBuildTower),s=dn(_=>_.confirmBuild),r=dn(_=>_.closeFloat),o=dn(_=>_.setSpeed),a=dn(_=>_.upgrade),c=dn(_=>_.sell),l=dn(_=>_.cycleTarget),h=dn(_=>_.handlers.onUpgradeHover),d=dn(_=>_.restart),u=t.selected,f=t.buildMenu,g=!!(u||f),v=i.betweenWaves&&!i.gameOver,m=Object.values(Ue),p=f?Ue[f.previewDefId]:null,x=p?i.gold>=p.cost:!1;return Gu(()=>{const _=b=>{if(b.target instanceof HTMLInputElement||b.target instanceof HTMLTextAreaElement)return;const w=he.getState();if(b.key>="1"&&b.key<="9"&&w.buildMenu){const A=Number(b.key)-1;A<m.length&&(b.preventDefault(),n(m[A].id))}else b.key==="Enter"&&w.buildMenu?(b.preventDefault(),s()):b.key===" "||b.code==="Space"?w.betweenWaves&&!w.gameOver&&(b.preventDefault(),e()):(b.key==="t"||b.key==="T")&&w.selected?(b.preventDefault(),l()):b.key==="Escape"&&(w.buildMenu||w.selected)&&(b.preventDefault(),r())};return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)},[]),lt(Oi,{children:[lt("div",{className:"hud-shell",children:[lt("div",{className:"hud-top",children:[lt("div",{id:"stats",className:"glass-pill",children:[lt("div",{className:"stat-item stat-gold",title:"Gold",children:[lt("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:[lt("circle",{cx:"12",cy:"12",r:"9",opacity:"0.25"}),lt("circle",{cx:"12",cy:"12",r:"7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),lt("path",{d:"M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),lt("span",{children:i.gold})]}),lt("div",{className:"stat-divider"}),lt("div",{className:`stat-item stat-lives ${i.lives<=5?"low":""}`,title:"Lives",children:[lt("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:lt("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})}),lt("span",{children:i.lives})]}),lt("div",{className:"stat-divider"}),lt("div",{className:"stat-item stat-wave",title:"Wave",children:[lt("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:lt("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),lt("span",{children:["Wave ",i.waveIndex]})]})]}),lt("div",{id:"speedcontrols",className:"glass-pill","aria-label":"Simulation speed",children:[1,2,3].map(_=>lt("button",{type:"button",className:`speed-btn ${_===t.speed?"selected":""}`,onClick:()=>o(_),children:[_,"x"]},_))})]}),lt("div",{id:"status",children:t.message}),lt("div",{className:"hud-bottom",children:lt("button",{id:"nextwave",type:"button",className:v?"":"hidden",onClick:()=>e(),children:[lt("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:lt("path",{d:"M8 5v14l11-7z"})}),lt("span",{children:i.waveIndex===0?"Start Wave 1":`Next Wave (${i.waveIndex+1})`})]})})]}),lt("div",{id:"floatpanel",className:g?"":"hidden",children:[u&&lt(Oi,{children:[lt("div",{className:"fp-card",children:[lt("div",{className:"fp-header",children:[lt("span",{className:"fp-title",children:((M=Ue[u.defId])==null?void 0:M.displayName)??u.defId}),lt("div",{className:"fp-header-right",children:[lt("span",{className:"fp-tier",children:u.nextCost!=null?`LV ${u.tier+1}`:"MAX"}),lt("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>r(),children:"✕"})]})]}),u.nextCost!=null?lt("div",{className:"fp-stats-grid",children:[lt("span",{className:"fp-stat-label",children:"Range"}),lt("span",{className:"fp-stat-cur",children:u.range.toFixed(1)}),lt("span",{className:"fp-stat-arrow",children:"→"}),lt("span",{className:"fp-stat-next",children:u.nextRange.toFixed(1)}),lt("span",{className:"fp-stat-label",children:"Damage"}),lt("span",{className:"fp-stat-cur",children:Math.round(u.damage)}),lt("span",{className:"fp-stat-arrow",children:"→"}),lt("span",{className:"fp-stat-next",children:Math.round(u.nextDamage)})]}):lt("div",{className:"fp-stats-grid is-max",children:[lt("span",{className:"fp-stat-label",children:"Range"}),lt("span",{className:"fp-stat-cur",children:u.range.toFixed(1)}),lt("span",{className:"fp-stat-label",children:"Damage"}),lt("span",{className:"fp-stat-cur",children:Math.round(u.damage)})]}),lt("button",{type:"button",className:"fp-target",onClick:()=>l(),children:["Target: ",lt("strong",{children:u.targeting})]}),lt("div",{className:"fp-buttons",children:[u.nextCost!=null?lt("button",{type:"button",className:`upgrade ${i.gold>=u.nextCost?"can":"cant"}`,onMouseEnter:()=>h(!0),onMouseLeave:()=>h(!1),onClick:()=>a(),children:["Upgrade (",u.nextCost,"g)"]}):lt("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),lt("button",{type:"button",className:"sell",onClick:()=>c(),children:["Sell (+",u.refund,"g)"]})]})]}),lt("div",{className:"fp-arrow"})]}),!u&&f&&p&&lt(Oi,{children:[lt("div",{className:"fp-card",children:[lt("div",{className:"fp-header",children:[lt("span",{className:"fp-title",children:"Build Tower"}),lt("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>r(),children:"✕"})]}),lt("div",{className:"fp-build-grid",children:m.map((_,b)=>{const w=i.gold>=_.cost,A=_.id===f.previewDefId;return lt("button",{type:"button",className:`fp-tower-opt ${A?"selected":""} ${w?"":"unaffordable"}`,onClick:()=>n(_.id),children:[lt("span",{className:"hotkey-badge",children:b+1}),lt("span",{className:"fp-opt-top",children:[lt("span",{className:"tower-swatch",style:{color:Ch(_.color),backgroundColor:Ch(_.color)}}),lt("span",{children:_.displayName})]}),lt("span",{className:"fp-opt-cost",children:[_.cost,"g"]})]},_.id)})}),lt("div",{className:"fp-buttons",children:lt("button",{type:"button",className:`confirm-build ${x?"can":"cant"}`,disabled:!x,onClick:()=>s(),children:x?`Build ${p.displayName} (${p.cost}g)`:`Need ${p.cost}g`})})]}),lt("div",{className:"fp-arrow"})]})]}),i.gameOver&&lt("div",{id:"gameover",children:lt("div",{className:"gameover-card",children:[lt("div",{className:"gameover-title",children:"Defeat"}),lt("div",{className:"gameover-sub",children:["Your shrine fell on Wave ",i.waveIndex]}),lt("button",{id:"restart",type:"button",onClick:()=>d(),children:"Play Again"})]})})]})}const ra="plain-01";async function Ax(){const i=document.createElement("canvas");document.getElementById("app").appendChild(i);let t=Wc(ra,{gold:200,lives:20});ha(t);const e=new ec(i);await e.start(ra);let n=null,s=null,r=null,o="cannon";function a(){const g=Ue[o];if(g&&t.gold>=g.cost)return g.id;const v=Object.values(Ue).find(m=>t.gold>=m.cost);return v?v.id:"cannon"}function c(){n=null,s=null,r=null,e.clearPlacement(),e.clearSelected(),e.clearHover(),he.getState().setSelected(null),he.getState().setBuildMenu(null)}const l={onStartWave:()=>{t.betweenWaves&&(Xc(t),h())},onSelectBuildTower:g=>{!r||!Ue[g]||(o=g,r={...r,previewDefId:g},he.getState().setBuildMenu(r),e.setSelectedTile(r.col,r.row,Ue[g].range))},onConfirmBuild:()=>{if(!r)return;const{col:g,row:v,previewDefId:m}=r,p=xd(rn(),g,v,m);if(!p.ok){he.getState().setMessage(Rh(p.reason));return}o=m,c(),he.getState().setMessage(`${Ue[m].displayName} built.`)},onCloseFloat:()=>{c(),he.getState().setMessage("")},onSpeed:g=>_d(g),onRestart:u,onUpgrade:()=>{if(n){const g=Md(t,n);if(!g.ok)he.getState().setMessage(Rh(g.reason));else{h();const v=n.get(ye);s&&e.spawnLevelPop(s.col,s.row),he.getState().setMessage(`Upgraded to Lv ${v.tier+1}!`)}}},onSell:()=>{n&&(yd(t,n),c(),he.getState().setMessage("Tower sold."))},onCycleTarget:()=>{n&&(vd(n),h())},onUpgradeHover:g=>{var v;if(s&&n){const m=n.get(ye),p=(v=he.getState().selected)==null?void 0:v.nextRange;e.setSelectedTile(s.col,s.row,g&&p!=null?p:m.range)}}};function h(){var w,A,R;if(!n||!n.has(ye))return;const g=n.get(ye),v=Ue[g.defId],m=(w=v.upgradeTiers)==null?void 0:w[g.tier],p=m?m.cost:null,x=m?g.range*m.rangeMultiplier:null,M=m?g.damage*m.damageMultiplier:null;let _=v.cost;for(let S=0;S<g.tier;S++)_+=((R=(A=v.upgradeTiers)==null?void 0:A[S])==null?void 0:R.cost)??0;const b=Math.floor(_*(t.betweenWaves?1:.7));he.getState().setSelected({defId:g.defId,tier:g.tier,targeting:g.targeting??"first",range:g.range,damage:g.damage,nextCost:p,nextRange:x,nextDamage:M,refund:b}),s&&e.setSelectedTile(s.col,s.row,g.range)}he.getState().bindHandlers(l),nd(lt(Tx,{}),document.getElementById("hud")),e.camera.onHover=g=>{r||e.setHover(g.clientX,g.clientY)};function d(g){g.onWaveCleared=()=>{const v=gd(g);g.gold+=v,g.onGoldChange(g.gold),h(),he.getState().setMessage(`Wave ${g.waveIndex} cleared! +${v}g bonus.`)}}d(t),e.camera.onTap=g=>{var _;const v=e.camera.pickGrid(g.clientX,g.clientY);if(!v){c();return}const m=Math.floor(v.x),p=Math.floor(v.y),x=fc(m,p);if(x){r=null,he.getState().setBuildMenu(null),e.clearPlacement(),e.clearHover(),n=x,s={col:m,row:p};const b=x.get(ye);h(),he.getState().setMessage(`${((_=Ue[b.defId])==null?void 0:_.displayName)??b.defId} (Lv ${b.tier+1}) selected.`);return}if(dc(rn(),m,p)){if(r&&r.col===m&&r.row===p){c(),he.getState().setMessage("");return}n=null,s=null,he.getState().setSelected(null);const b=a();r={col:m,row:p,previewDefId:b},he.getState().setBuildMenu(r),e.setHover(g.clientX,g.clientY),e.setSelectedTile(m,p,Ue[b].range),he.getState().setMessage("");return}const M=!!(n||r);c(),he.getState().setMessage(M?"":"Cannot build there.")};function u(){Wh(),cd(),t=Wc(ra,{gold:200,lives:20}),ha(t),d(t),o="cannon",c(),he.getState().setMessage(""),he.getState().setStats(t.gold,t.lives,t.waveIndex,t.betweenWaves,!1),qc(t,()=>e.renderFrame())}qc(t,()=>e.renderFrame());const f=()=>{const g=he.getState(),v=t.lives<=0;(g.gold!==t.gold||g.lives!==t.lives||g.waveIndex!==t.waveIndex||g.betweenWaves!==t.betweenWaves||g.gameOver!==v)&&g.setStats(t.gold,t.lives,t.waveIndex,t.betweenWaves,v),requestAnimationFrame(f)};f(),window.tdg={ctx:t,game:e,startWave:Xc,getContext:rn,useUI:he}}Ax();function Rh(i){switch(i){case"not-enough-gold":return"Not enough gold.";case"invalid-tile":return"Cannot build there.";case"occupied":return"Tile occupied.";case"max-tier":return"Already at max tier.";default:return""}}
