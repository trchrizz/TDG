var _f=Object.defineProperty;var vf=(i,t,e)=>t in i?_f(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var B=(i,t,e)=>vf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();var ye,Gu,yi,Qa,Ao,Vu,uo,Wu,nl,tc,Wo=Symbol.for("pv"),Co={},Ro=[],Mf=/^m(i|n|o|s|text|space)$/,il=Array.isArray,Xu=Ro.slice,$i=Object.assign;function Gi(i){i&&i.parentNode&&i.remove()}function fo(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Wo,__v:s||++Gu,__i:-1,__u:0};return!s&&ye.vnode&&ye.vnode(r),r}function wi(i){return i.children}function po(i,t){this.props=i,this.context=t,this.__g=0}function Ei(i,t){if(t==null)return i.__&&Ei(i.__,i.__i+1);for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;return typeof i.type!="function"||i.props.__P?null:Ei(i)}function xf(i){var t,e=i.__v,n=e.__e,s=[],r=[],o=i.__P;o&&((t=$i({constructor:Wo},e)).__v=e.__v+1,ye.vnode&&ye.vnode(t),sl(o,t,e,i.__n,o.namespaceURI,32&e.__u?[n]:null,s,n||Ei(e),32&e.__u,r),t.__v=e.__v,t.__.__k[t.__i]=t,Ku(s,t,r),e.__=e.__e=null,t.__e!=n&&Yu(t))}function Yu(i){if((i=i.__)&&i.__c&&!i.props.__P)return i.__e=null,i.__k.some(function(t){return t&&(i.__e=t.__e)}),Yu(i)}function Hl(i){(8&i.__g||(i.__g|=8,yi.push(i),Ao++))&&Qa==ye.debounceRendering||((Qa=ye.debounceRendering)||queueMicrotask)(qu)}function qu(){try{for(var i,t=1;yi.length;)yi.length>t&&yi.sort(Vu),i=yi.shift(),t=yi.length,8&i.__g&&xf(i)}finally{(Ao=yi.length)&&(Qa||queueMicrotask)(qu)}}function $u(i,t,e,n,s,r,o,a,c,l,h){var d,u,f,g,_,p,m=n.__k||Ro,M=t.length;for(c=yf(e,t,m,c,M),d=0;d<M;d++)(f=e.__k[d])!=null&&(u=~f.__i&&m[f.__i]||Co,f.__i=d,p=sl(i,f,u,s,r,o,a,c,l,h),g=f.__e,(u.ref!=f.ref||8&u.__u)&&(u.ref&&rl(u.ref,null,f,u),f.ref&&h.push(f.ref,f.__c||g,f)),_=_||g,4&f.__u?(c=Zu(f,c,i,!u.__v),u.__e&&(u.__e=null)):typeof f.type=="function"&&p!==void 0?c=p:g&&(c=g.nextSibling),f.__u&=-21);return e.__e=_,c}function yf(i,t,e,n,s){var r,o,a,c,l,h,d,u,f,g=e.length,_=g,p=0,m=0,M=i.__k=Array(s);for(r=0;r<s;r++)(o=t[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=M[r]=fo(null,o):il(o)?o=M[r]=fo(wi,{children:o}):o.constructor===Wo&&o.__b?o=M[r]=fo(o.type,o.props,o.key,o.ref,o.__v):M[r]=o,c=r+p,o.__=i,o.__b=i.__b+1,a=null,~(l=o.__i=wf(o,e,c,_))&&(_--,(a=e[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?p--:l==c+1?p++:l!=c&&(l>c?p--:p++,m=1)):(~l||(s>g?p--:s<g&&p++),typeof o.type!="function"&&(o.__u|=4))):M[r]=null;if(m){for(h=[],d=[],r=0;r<s;r++)if((o=M[r])&&16&o.__u){for(p=0,u=h.length;p<u;)h[f=p+u>>1]<o.__i?p=f+1:u=f;h[p]=o.__i,d[r]=p+1}for(p=h.length;r--;)d[r]&&(d[r]==p?p--:M[r].__u|=4)}if(_)for(r=0;r<g;r++)!(a=e[r])||2&a.__u||(a.__e==n&&(n=Ei(a)),ol(a,a));return n}function Zu(i,t,e,n){var s,r,o,a;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)s[r]&&(s[r].__=i,t=Zu(s[r],t,e,!1));return t}for(t&&!t.parentNode&&(t=Ei(i))&&!t.parentNode&&(t=null),o=i.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(o!=a&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function wf(i,t,e,n){var s,r=i.key,o=i.type,a=t[e],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return e;if(n>(c?1:0)){for(s=e-1;s>=0;s--)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=e+1;s<t.length;s++)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function Gl(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function Pr(i,t,e,n,s){var r,o;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||Gl(i.style,t);if(e)for(t in e)n&&e[t]==n[t]||Gl(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),typeof n!="function"&&(n=null),(i.__e||(i.__e={}))[t]=e,e&&n||(o=tc[t]||(tc[t]=Sf(t)),(i.__a||(i.__a={}))[t]=nl,r=t!=(t=t.replace(Wu,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,o,r):i.removeEventListener(t,o,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function Sf(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[uo]==null)t[uo]=nl++;else if(t[uo]<this.__a[i])return;return e(ye.event?ye.event(t):t)}}}function sl(i,t,e,n,s,r,o,a,c,l){var h,d,u,f,g,_,p,m,M,x,v,b,S,E,T,y,w,C,P=t.type;if(t.constructor!==Wo)return null;128&e.__u&&(c=32&e.__u,h=e.__c.__z)&&(t.__u|=c,d=r=[],h.nodeType==8?a=mo(h,r):r.push(h),a=r[0]||a),(h=ye.__b)&&h(t);t:if(typeof P=="function"){u=o.length;try{if(m=t.props,M=(h=P.prototype)&&h.render,x=(h=P.contextType)&&n[h.__c],v=h?x?x.props.value:h.__:n,(f=e.__c)?(t.__c=f,2&f.__g&&(f.__g|=1)):(M?t.__c=f=new P(m,v):(t.__c=f=new po(m,v),f.constructor=P,f.render=Ef),x&&x.sub(f),f.state||(f.state={}),f.__n=n,f.__g|=8,f.__h=[],f.__k=[]),M&&(f.__s||(f.__s=f.state),P.getDerivedStateFromProps&&(f.__s==f.state&&(f.__s=$i({},f.__s)),$i(f.__s,P.getDerivedStateFromProps(m,f.__s)))),g=f.props,_=f.state,f.__v=t,e.__c){if(m!==g&&M&&!P.getDerivedStateFromProps&&f.componentWillReceiveProps&&f.componentWillReceiveProps(m,v),t.__v==e.__v&&!(8&f.__g)||!(4&f.__g)&&f.shouldComponentUpdate&&f.shouldComponentUpdate(m,f.__s,v)===!1){t.__v!=e.__v&&(f.props=m,f.state=f.__s,f.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(L){L&&(L.__=t)}),Ro.push.apply(f.__h,f.__k),f.__k=[],f.__h.length&&o.push(f),a=Ei(e);break t}f.componentWillUpdate&&f.componentWillUpdate(m,f.__s,v),M&&f.componentDidUpdate&&f.__h.push(function(){f.componentDidUpdate(g,_,p)})}else M&&!P.getDerivedStateFromProps&&f.componentWillMount&&f.componentWillMount(),M&&f.componentDidMount&&f.__h.push(f.componentDidMount);f.context=v,f.props=m,f.__P=i,f.__g&=-5,b=ye.__r,S=M?25:0;do f.__g&=-9,b&&b(t),h=f.render(f.props,f.state=f.__s,f.context);while(8&f.__g&&++S<25);M&&(Ro.push.apply(f.__h,f.__k),f.__k=[]),f.state=f.__s,f.getChildContext&&(n=$i({},n,f.getChildContext())),M&&e.__c&&f.getSnapshotBeforeUpdate&&(p=f.getSnapshotBeforeUpdate(g,_)),E=h&&h.type===wi&&h.key==null?h.props.children:h,m.__P&&(h=a,s=(i=m.__P).namespaceURI,c=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(L){L&&ol(L,L)}),e.__k=null),a=e.__k?Ei(e,0):null),a=$u(i,il(E)?E:[E],t,e,n,s,r,o,a,c,l),m.__P&&(t.__e=null,a=h),t.__u&=-161,d&&d.some(Gi),f.__h.length&&o.push(f),1&f.__g&&(f.__g&=-4)}catch(L){if(o.length=u,t.__v=null,c||r)if(L&&L.then){if(t.__u|=128|c,r){for(~(w=r.indexOf(a||void 0))||(w=r.length);(C=r[w-1])&&C.nodeType==8;)w--;for(;w<r.length;w++)if(C=r[w])if(r[w]=null,T){if(C==y)break}else{if(C.nodeType!=8)break;C.data.startsWith("$s")&&(y=mo(T=C))}}if(!T){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;T=a}(h=mo(T=t.__c.__z||(t.__c.__z=T)))?(t.__e=T,a=h):t.__e=a,a=a&&a.nextSibling}else r&&r.some(Gi);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),L&&L.then||ju(t),ye.__e(L,t,e)}}else a=t.__e=bf(e.__e,t,e,n,s,r,o,c,l,i);return(h=ye.diffed)&&h(t),a}function mo(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function ju(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(ju))}function Ku(i,t,e){for(var n=0;n<e.length;)rl(e[n++],e[n++],e[n++]);ye.__c&&ye.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){ye.__e(r,s.__v)}})}function bf(i,t,e,n,s,r,o,a,c,l){var h,d,u,f,g,_,p,m,M=e.props||Co,x=t.props,v=t.type;if(v=="svg"?s="http://www.w3.org/2000/svg":v=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((g=r[h])&&(v?g.localName==v:g.nodeType==3)){i=g,r[h]=null;break}}if(!i){if(m=l.ownerDocument||document,!v)return m.createTextNode(x);i=m.createElementNS(s,v,x.is?x:l),a&&(ye.__m&&ye.__m(t,r),a=!1),r=null}if(v){if(l=v=="template"&&i.content||i,r=v=="textarea"&&x.defaultValue!=null?null:r&&Xu.call(l.childNodes),!a&&r)for(M={},h=0;h<i.attributes.length;h++)M[(g=i.attributes[h]).name]=g.value;for(h in M)g=M[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in x||h=="value"&&"defaultValue"in x||h=="checked"&&"defaultChecked"in x||Pr(i,h,null,g,s);for(h in x)g=x[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?d=g:h=="value"?_=g:h=="checked"?p=g:a&&typeof g!="function"||M[h]===g||Pr(i,h,g,M[h],s);d?(a||u&&(d.__html==u.__html||d.__html==i.innerHTML)||(i.innerHTML=d.__html),t.__k=[]):(u&&(i.textContent=""),(v=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Mf.test(v))&&(s="http://www.w3.org/1999/xhtml"),$u(l,il(f)?f:[f],t,e,n,s,r,o,r?r[0]:e.__k&&Ei(e,0),a,c),r&&r.some(Gi)),a&&v!="textarea"||(h="value",v=="progress"&&_==null?i.removeAttribute(h):_==null||_===i[h]&&(v!="progress"||_)||Pr(i,h,_,M[h],s),h="checked",p!=null&&p!=i[h]&&Pr(i,h,p,M[h],s))}else M===x||a&&i.data==x||(i.data=x);return i}function rl(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){ye.__e(s,e)}}function ol(i,t,e){var n,s,r,o;if(ye.unmount&&ye.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||rl(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){ye.__e(a,t)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&ol(n[o],t,typeof i.type!="function"||e&&!i.props.__P);!e&&(n=i.__c)&&(n=n.__z)&&(s=mo(n,r=[]))&&(n==i.__e&&r.some(Gi),Gi(s),Gi(n)),e||Gi(i.__e),i.__e=i.__c=i.__=null}function Ef(i,t,e){return this.constructor(i,e)}function Tf(i,t){var e,n,s,r;ye.__&&ye.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=fo(wi,{children:[i]}),s=[],r=[],sl(t,t.__k,n||Co,Co,t.namespaceURI,n?null:t.firstChild?Xu.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),Ku(s,t.__k,r),t.__k.props.children=null}ye={__e:function(i,t,e,n){for(var s,r,o;t=t.__;)if((s=t.__c)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw Ao=0,i}},Gu=0,po.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=$i({},this.state)),typeof i=="function"&&(i=i($i({},e),this.props)),i&&($i(e,i),this.__v&&(t&&this.__k.push(t),Hl(this)))},po.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),Hl(this))},po.prototype.render=wi,yi=[],Ao=0,Vu=function(i,t){return i.__v.__b-t.__v.__b},uo=Symbol(),Wu=/(PointerCapture)$|Capture$/i,nl=0,tc={};var Af=Symbol.for("pv"),Cf=0;function nt(i,t,e,n,s,r){t||(t={});var o,a,c=t;if("ref"in c&&typeof i!="function")for(a in c={},t)a=="ref"?o=t[a]:c[a]=t[a];var l={type:i,props:c,key:e,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Af,__v:--Cf,__i:-1,__u:0};return ye.vnode&&ye.vnode(l),l}function br(i){return i.routes??{short:i.waypoints,mid:i.waypoints,long:i.waypoints}}const Ze={cannon:{id:"cannon",displayName:"Cannon",cost:50,range:2.5,cooldown:1.2,targeting:"first",payload:{type:"projectile",damage:12,speed:24,radius:.8},meshRecipe:"cannon",color:[.35,.55,.8],upgradeTiers:[{cost:75,rangeMultiplier:1.15,cooldownMultiplier:.9,damageMultiplier:1.4},{cost:150,rangeMultiplier:1.2,cooldownMultiplier:.85,damageMultiplier:1.6}]},sniper:{id:"sniper",displayName:"Sniper",cost:90,range:4.5,cooldown:2.2,targeting:"strongest",payload:{type:"projectile",damage:40,radius:0,speed:40},meshRecipe:"sniper",color:[.75,.3,.4],upgradeTiers:[{cost:120,rangeMultiplier:1.2,cooldownMultiplier:.92,damageMultiplier:1.5},{cost:260,rangeMultiplier:1.25,cooldownMultiplier:.9,damageMultiplier:1.8}]},splash:{id:"splash",displayName:"Bomber",cost:80,range:2.8,cooldown:1.8,targeting:"closest",payload:{type:"aoe",damage:8,radius:1.6,speed:18},meshRecipe:"bomber",color:[.8,.7,.3],upgradeTiers:[{cost:100,rangeMultiplier:1.1,cooldownMultiplier:.9,damageMultiplier:1.3},{cost:200,rangeMultiplier:1.15,cooldownMultiplier:.88,damageMultiplier:1.6}]},frost:{id:"frost",displayName:"Frost",cost:70,range:2.2,cooldown:1,targeting:"closest",payload:{type:"projectile",damage:3,speed:28,status:{type:"slow",factor:.5,duration:1.5}},meshRecipe:"frost",color:[.4,.75,.85],upgradeTiers:[{cost:90,rangeMultiplier:1.1,cooldownMultiplier:.85,damageMultiplier:1.2},{cost:180,rangeMultiplier:1.15,cooldownMultiplier:.8,damageMultiplier:1.4}]}},Po={grunt:{id:"grunt",displayName:"Grunt",reward:5,health:20,speed:2.2,damage:1,critChance:.05,critBoost:2,chanceShort:.25,chanceMid:.5,chanceLong:.25,chanceGoldMulti:.05,chanceElite:.03,immuneChance:0,probItemShield:0,probItemDmgBoost:.02,probItemAtkSpeed:.02,probItemGoldMulti:.03,meleeDamage:6,meleeCooldown:1,meshRecipe:"grunt",color:[.75,.35,.35]},runner:{id:"runner",displayName:"Runner",reward:7,health:12,speed:4.2,damage:1,critChance:.1,critBoost:2,chanceShort:.05,chanceMid:.1,chanceLong:.85,chanceGoldMulti:.1,chanceElite:.05,immuneChance:.25,probItemShield:.02,probItemDmgBoost:.05,probItemAtkSpeed:.05,probItemGoldMulti:.08,meleeDamage:4,meleeCooldown:1,meshRecipe:"runner",color:[.85,.6,.25]},tank:{id:"tank",displayName:"Tank",reward:18,health:90,speed:1.4,damage:3,statusResistance:.5,critChance:0,critBoost:2,chanceShort:.05,chanceMid:.7,chanceLong:.25,chanceGoldMulti:.15,chanceElite:.1,immuneChance:.5,probItemShield:.1,probItemDmgBoost:.1,probItemAtkSpeed:.05,probItemGoldMulti:.15,meleeDamage:12,meleeCooldown:1,meshRecipe:"tank",color:[.45,.6,.4]},boss:{id:"boss",displayName:"Boss",reward:60,health:600,speed:1.2,damage:10,critChance:.25,critBoost:2.5,chanceShort:.03,chanceMid:.91,chanceLong:.06,chanceGoldMulti:1,chanceElite:.5,immuneChance:.75,probItemShield:.5,probItemDmgBoost:.5,probItemAtkSpeed:.25,probItemGoldMulti:1,meleeDamage:25,meleeCooldown:1,meshRecipe:"boss",color:[.6,.25,.7]}},qe={guard:{id:"guard",displayName:"Guard Post",cost:60,meshRecipe:"guardPost",color:[.23,.51,.96],npcDefId:"guardNpc",garrisonSizes:[1,1,2],needsAdjacentPath:!0,maxEngaged:[1,1,2],upgradeTiers:[{cost:55,healthMultiplier:1.4,damageMultiplier:1.35},{cost:110,healthMultiplier:1.8,damageMultiplier:1.7}]},outpost:{id:"outpost",displayName:"Outpost",cost:110,meshRecipe:"outpost",color:[.85,.25,.22],npcDefId:"raiderNpc",garrisonSizes:[2,2,3],needsAdjacentPath:!1,upgradeTiers:[{cost:90,healthMultiplier:1.45,damageMultiplier:1.4},{cost:180,healthMultiplier:1.9,damageMultiplier:1.75}]}},Io={guardNpc:{id:"guardNpc",displayName:"Guard",health:80,damage:4,attackCooldown:1,attackRange:.6,mode:"blocker",meshRecipe:"guardNpc",color:[.23,.51,.96]},raiderNpc:{id:"raiderNpc",displayName:"Raider",health:45,damage:7,attackCooldown:.8,attackRange:.9,mode:"attacker",leashRange:2.2,moveSpeed:2.8,meshRecipe:"raiderNpc",color:[.94,.27,.27]}},Rf=[qe.guard,qe.outpost],Jo={short:[2,50,54,86,84,164,161,129,128],mid:[2,50,58,106,105,137,132,164,161,129,128],long:[2,50,58,26,30,110,109,157,154,138,132,164,161,129,128]};function Pf(i,t,e){const n=new Array(i*t).fill(0);for(const s of[e.short,e.mid,e.long]){for(let r=0;r<s.length-1;r++){let o=s[r]%i,a=Math.floor(s[r]/i);const c=s[r+1]%i,l=Math.floor(s[r+1]/i),h=Math.sign(c-o),d=Math.sign(l-a);for(;o!==c||a!==l;)n[a*i+o]=1,o+=h,a+=d}n[s[s.length-1]]=1}return n}const Ju={"plain-01":{id:"plain-01",displayName:"Open Fields",width:16,height:12,tiles:Pf(16,12,Jo),waypoints:Jo.mid,routes:Jo,startWave:{groups:[{defId:"grunt",count:8,spacing:.8},{defId:"runner",count:4,spacing:.5}]}}},ec=2654435769;function If(i=ec,t){let e=(t??i)>>>0;const n=()=>{e=e+1831565813>>>0;let s=e;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return{get state(){return e},next:n,int:s=>Math.floor(n()*s),range:(s,r)=>s+n()*(r-s)}}function Vl(i,t={}){const e=Ju[i];if(!e)throw new Error(`Unknown map: ${i}`);const n=new Float32Array(e.width*e.height),s=new Float32Array(e.width*e.height);for(let r=0;r<e.height;r++)for(let o=0;o<e.width;o++){const a=r*e.width+o;n[a]=o+.5,s[a]=r+.5}return{map:e,width:e.width+1,height:e.height+1,tileCenterX:n,tileCenterY:s,gold:t.gold??200,lives:t.lives??20,waveIndex:0,waveGroups:[],waveActive:!1,betweenWaves:!0,seed:t.seed??ec,rng:If(t.seed??ec,t.rngState),nextId:1,onEnemyReachesEnd:()=>{},onGoldChange:()=>{},onLivesChange:()=>{},onWaveCleared:()=>{}}}function Wl(i){if(i.waveActive)return;i.waveIndex++;const t=i.waveIndex,e=i.map.startWave,n=1+(t-1)*.18,s=1+(t-1)*.04,r=e.groups.map(o=>({defId:o.defId,count:Math.round(o.count*n),spacing:Math.max(.25,o.spacing/s),spawned:0,timer:0,route:o.route}));if(t>=4&&t%4===0&&r.push({defId:"runner",count:Math.round(5+t*.8),spacing:Math.max(.25,.5/s),spawned:0,timer:-.8,route:void 0}),t>=2){const o=t>=5&&t%5===0;r.push({defId:"tank",count:Math.floor(t*(o?.8:.5)),spacing:Math.max(.9,2.2/s),spawned:0,timer:-1.5,route:void 0})}if(t>=6){const o=1+Math.floor((t-6)/4);r.push({defId:"boss",count:o,spacing:Math.max(2,5/s),spawned:0,timer:-3.5,route:void 0})}i.waveGroups=r,i.waveActive=!0,i.betweenWaves=!1}function Lf(i){const t=i.waveIndex,e=t>5?3*Math.pow(t-5,1.3):0;return Math.round(30+t*12+e)}class Df{constructor(t,e){B(this,"world");B(this,"id");this.world=t,this.id=e}add(t,e){return this.world.addComponent(t,this.id,e),this}get(t){return this.world.getComponent(t,this.id)}has(t){return this.world.hasComponent(t,this.id)}delete(t){return t===void 0?this.world.removeEntity(this.id):this.world.deleteComponent(t,this.id),this}}class Uf{constructor(){B(this,"nextCompId",0);B(this,"nextEntityId",1);B(this,"generation",0);B(this,"entities",new Map);B(this,"componentMap",new Map);B(this,"systems",[])}defineComponent(t,e){const n=e??(()=>null),s={id:this.nextCompId++,factory:n,store:new Map};return Object.defineProperty(s,"name",{value:t,enumerable:!1}),this.componentMap.set(s.id,s),s}createEntity(){const t=this.nextEntityId++,e=new Df(this,t);return this.entities.set(t,e),e}getEntity(t){return this.entities.get(t)}removeEntity(t){if(this.entities.delete(t))for(const e of this.componentMap.values())e.store.delete(t)}query(...t){return this.match(t)}defineSystem(t,e={}){this.systems.push({fn:t,with:e.with?[...e.with]:[],without:e.without?[...e.without]:[]})}step(t,e){const n={dt:t,world:this,ctx:e};for(const s of this.systems){const r=this.match(s.with);if(r.length>0&&s.without.length>0){let o=0;for(const a of r)this.hasAny(a.id,s.without)||(r[o++]=a);r.length=o}s.fn(r,n)}}clear(){this.entities.clear(),this.nextEntityId=1,this.generation++;for(const t of this.componentMap.values())t.store.clear()}addComponent(t,e,n){if(!this.entities.has(e))return;const s=this.componentMap.get(t.id);s.store.set(e,n===void 0?s.factory():n)}getComponent(t,e){return this.componentMap.get(t.id).store.get(e)}hasComponent(t,e){return this.componentMap.get(t.id).store.has(e)}deleteComponent(t,e){this.componentMap.get(t.id).store.delete(e)}hasAny(t,e){for(let n=0;n<e.length;n++)if(e[n].store.has(t))return!0;return!1}match(t){const e=t.length;if(e===0)return[];let n=t[0];for(let o=1;o<e;o++)t[o].store.size<n.store.size&&(n=t[o]);const s=n.store;if(s.size===0)return[];const r=[];for(const o of s.keys()){let a=!0;for(let c=0;c<e;c++){const l=t[c];if(l!==n&&!l.store.has(o)){a=!1;break}}if(a){const c=this.entities.get(o);c&&r.push(c)}}return r}}function Nf(){return new Uf}function Ci(i,t){var s;const e=qe[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=t>0?e.upgradeTiers[t-1]:null;return{healthMultiplier:(n==null?void 0:n.healthMultiplier)??1,damageMultiplier:(n==null?void 0:n.damageMultiplier)??1,garrisonSize:e.garrisonSizes[t],maxEngaged:((s=e.maxEngaged)==null?void 0:s[t])??1}}function Fs(i,t){const e=qe[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=Io[e.npcDefId];if(!n)throw new Error(`Unknown npc def: ${e.npcDefId}`);const s=Ci(i,t);return{health:n.health*s.healthMultiplier,damage:n.damage*s.damageMultiplier,attackCooldown:n.attackCooldown,attackRange:n.attackRange,leashRange:n.leashRange??0,moveSpeed:n.moveSpeed??0}}function Qu(i,t){var a;const e=Ze[i];if(!e)throw new Error(`Unknown tower def: ${i}`);let n=e.range,s=e.cooldown,r=e.payload.damage;for(let c=0;c<t;c++){const l=(a=e.upgradeTiers)==null?void 0:a[c];if(!l)break;n*=l.rangeMultiplier,s*=l.cooldownMultiplier,r*=l.damageMultiplier}const o=e.payload;return{range:n,cooldown:s,damage:r,kind:o.type,projectileSpeed:o.speed??0,splashRadius:o.radius??0,status:o.status?o.status.type==="burn"?{kind:"burn",factor:0,damagePerSecond:o.status.damagePerSecond,duration:o.status.duration}:{kind:"slow",factor:o.status.factor,damagePerSecond:0,duration:o.status.duration}:void 0}}function Ff(i){return{Position:i.defineComponent("Position"),Velocity:i.defineComponent("Velocity"),Health:i.defineComponent("Health"),Enemy:i.defineComponent("Enemy"),Status:i.defineComponent("Status"),Tower:i.defineComponent("Tower"),Projectile:i.defineComponent("Projectile"),Movable:i.defineComponent("Movable"),Dead:i.defineComponent("Dead"),SpawnPoint:i.defineComponent("SpawnPoint"),Building:i.defineComponent("Building"),Npc:i.defineComponent("Npc")}}function Bf(i,t){const{Position:e,Velocity:n,Tower:s,Health:r,Status:o,Dead:a}=t;i.defineSystem((c,{dt:l})=>{for(const h of c){const d=h.get(e),u=h.get(n);d.x+=u.dx*l,d.y+=u.dy*l}},{with:[e,n]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const d=h.get(s);d.cooldownTimer>0&&(d.cooldownTimer=Math.max(0,d.cooldownTimer-l)),d.recoil>0&&(d.recoil=Math.max(0,d.recoil-l*6))}},{with:[s]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const d=h.get(o);d.remaining-=l,d.kind==="burn"&&d.damagePerSecond>0&&(h.get(r).current-=d.damagePerSecond*l),d.remaining<=0&&h.delete(o)}},{with:[o,r],without:[a]})}function Of(){return new Map}function al(i,t,e,n){const s=[[e,n-1],[e+1,n],[e,n+1],[e-1,n]];for(const[r,o]of s){if(r<0||o<0||r>=i.width||o>=i.height)continue;const a=o*i.width+r;if(i.tiles[a]===1&&!t.has(a))return a}return null}function td(i,t,e,n,s){const r=n[e]-t.x,o=s[e]-t.y,a=Math.hypot(r,o)||1,c=r/a,l=o/a,h=Math.floor(t.x+c*.55),d=Math.floor(t.y+l*.55),f=h>=0&&h<i.width&&d>=0&&d<i.height?d*i.width+h:-1,g=Math.floor(t.x),_=Math.floor(t.y),p=g>=0&&g<i.width&&_>=0&&_<i.height?_*i.width+g:-1;return f>=0?f:p}function ed(i,t,e){const{Npc:n,Dead:s}=e,r=i.get(e.Building),o=Ci(r.defId,r.tier).maxEngaged;let a=null,c=1/0;for(const l of r.npcIds){const h=t.getEntity(l);if(!h||h.has(s))continue;const d=h.get(n).engaged;d<o&&d<c&&(a=h,c=d)}return a}function nd(i,t,e){for(const[n,s]of e){const r=i.getEntity(s);(!r||!r.has(t.Building)||r.has(t.Dead)||r.get(t.Building).blockerTileIdx!==n)&&e.delete(n)}}function Lo(i,t,e,n){const{Health:s,Enemy:r,Status:o,Dead:a}=i;if(!t||!t.has(s)||t.has(a)||(t.get(s).current-=e,!n))return;const c=t.has(r)?t.get(r).statusResistance:0,l=Math.max(0,n.factor*(1-c)),h=n.kind==="burn"?n.damagePerSecond:0;if(t.has(o)){const d=t.get(o);if(d.remaining>0&&d.kind===n.kind){d.factor=Math.max(d.factor,l),d.damagePerSecond=Math.max(d.damagePerSecond,h),d.remaining=Math.max(d.remaining,n.duration);return}}t.add(o,{kind:n.kind,factor:l,damagePerSecond:h,remaining:n.duration})}function zf(i,t){const{Position:e,Velocity:n,Tower:s,Projectile:r,Enemy:o,Movable:a,Dead:c}=t;i.defineSystem(l=>{for(const h of l){const d=h.get(s);if(d.cooldownTimer>0||d.targetId==null)continue;const u=i.getEntity(d.targetId);if(!u||!u.has(o)||u.has(c)){d.targetId=null;continue}const f=h.get(e),g=u.get(e);let _=g.x-f.x,p=g.y-f.y;const m=Math.hypot(_,p)||1;if(_/=m,p/=m,d.recoil=1,d.kind==="beam"){Lo(t,u,d.damage,d.status),d.cooldownTimer=d.cooldown;continue}const M=i.createEntity();M.add(e,{x:f.x,y:f.y}),M.add(n,{dx:_*d.projectileSpeed,dy:p*d.projectileSpeed}),M.add(r,{targetId:d.targetId,targetX:g.x,targetY:g.y,speed:d.projectileSpeed,damage:d.damage,radius:d.splashRadius,kind:d.kind,visual:d.defId==="cannon"?"shell":d.defId==="splash"?"bomb":d.defId==="sniper"?"bullet":d.defId==="frost"?"frost":d.kind==="aoe"?"bomb":"shell",tracer:d.defId==="sniper"||d.defId==="frost",status:d.status}),M.add(a,null),d.cooldownTimer=d.cooldown}},{with:[s,a]})}const Qo=["first","strongest","closest","last"];function kf(i,t){const{Tower:e}=i.comps,n=t.get(e),s=Qo.indexOf(n.targeting??"first");return n.targeting=Qo[(s+1)%Qo.length],n.targetId=null,n.targeting}function cl(i,t,e,n){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;const s=n*t.map.width+e;return t.map.tiles[s]!==0?!1:Xo(i,e,n)==null}function Xo(i,t,e){const{Tower:n,Movable:s,Position:r}=i.comps;for(const o of i.world.query(n,s)){const a=o.get(r);if(Math.floor(a.x)===t&&Math.floor(a.y)===e)return o}return null}function Hf(i,t,e,n,s){const{Tower:r,Movable:o,Position:a}=i.comps,c=Ze[s];if(!c)return{ok:!1,reason:"unknown-tower"};if(t.gold<c.cost)return{ok:!1,reason:"not-enough-gold"};if(!cl(i,t,e,n))return{ok:!1,reason:"invalid-tile"};if(Xo(i,e,n))return{ok:!1,reason:"occupied"};const l=Qu(s,0),h=i.world.createEntity();return h.add(a,{x:e+.5,y:n+.5}),h.add(r,{defId:c.id,tier:0,targeting:s==="sniper"?"strongest":"first",cooldownTimer:0,targetId:null,recoil:0,range:l.range,cooldown:l.cooldown,damage:l.damage,kind:l.kind,projectileSpeed:l.projectileSpeed,splashRadius:l.splashRadius,status:l.status}),h.add(o,null),t.gold-=c.cost,t.onGoldChange(t.gold),{ok:!0,entity:h}}function Gf(i,t,e){var l;const{Tower:n}=i.comps,s=e.get(n),r=Ze[s.defId],o=s.tier,a=(l=r.upgradeTiers)==null?void 0:l[o];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};s.tier=o+1;const c=Qu(s.defId,s.tier);return s.range=c.range,s.cooldown=c.cooldown,s.damage=c.damage,s.kind=c.kind,s.projectileSpeed=c.projectileSpeed,s.splashRadius=c.splashRadius,s.status=c.status,t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0}}function Vf(i,t,e){var c,l;const{Tower:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-tower"};const s=e.get(n),r=Ze[s.defId];let o=r.cost;for(let h=0;h<s.tier;h++)o+=((l=(c=r.upgradeTiers)==null?void 0:c[h])==null?void 0:l.cost)??0;const a=t.betweenWaves?1:.7;return o=Math.floor(o*a),t.gold+=o,t.onGoldChange(t.gold),e.delete(),{ok:!0}}function nc(i,t,e,n,s){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;nd(i.world,i.comps,i.blockers);const r=n*t.map.width+e;if(t.map.tiles[r]!==0||Xo(i,e,n)||id(i,e,n))return!1;const o=qe[s];return!(!o||o.needsAdjacentPath&&al(t.map,i.blockers,e,n)==null)}function id(i,t,e){const{Building:n,Position:s}=i.comps;for(const r of i.world.query(n,s)){const o=r.get(s);if(Math.floor(o.x)===t&&Math.floor(o.y)===e)return r}return null}const Xl=[[-.22,.22],[.22,.22],[0,-.24]];function sd(i,t,e,n,s,r,o){const a=qe[n.defId];if(!a||!a.needsAdjacentPath){const v=Xl[r%Xl.length];return{x:s.x+v[0],y:s.y+v[1]}}if(n.blockerTileIdx==null)return null;let c=t.tileCenterX[n.blockerTileIdx],l=t.tileCenterY[n.blockerTileIdx];if(Ci(n.defId,n.tier).garrisonSize<2)return{x:c,y:l};const d=c-s.x,u=l-s.y,f=Math.hypot(d,u)||1,g=d/f,_=u/f,p=r%2===0?-1:1;let m=(g-_)*.16*p,M=(_+g)*.16*p;return((v,b)=>{for(const S of n.npcIds){if(S===o)continue;const E=i.getEntity(S);if(!E||E.has(e.Dead))continue;const T=E.get(e.Position);if(Math.abs(T.x-(c+v))<.15&&Math.abs(T.y-(l+b))<.15)return!0}return!1})(m,M)&&(m=-m,M=-M),c+=m,l+=M,{x:c,y:l}}function ll(i,t,e,n){const{Position:s,Health:r,Npc:o,Building:a,Dead:c}=e,l=n.get(a),h=qe[l.defId],d=Io[h.npcDefId];if(!h||!d)return!1;const u=n.get(s),f=Fs(l.defId,l.tier),g=l.npcIds.length,_=sd(i,t,e,l,u,g),p=_?_.x:u.x,m=_?_.y:u.y,M=i.createEntity();return M.add(s,{x:p,y:m}),M.add(r,{current:f.health,max:f.health}),M.add(o,{defId:d.id,buildingId:n.id,mode:d.mode,attackTimer:0,targetId:null,homeX:p,homeY:m,facingX:h.needsAdjacentPath?1:p-u.x,facingY:h.needsAdjacentPath?0:m-u.y,engaged:0}),M.has(c)?!1:(l.npcIds.push(M.id),!0)}function Wf(i,t,e,n,s){const{Building:r,Position:o}=i.comps,a=qe[s];if(!a)return{ok:!1,reason:"unknown-building"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};if(!nc(i,t,e,n,s))return{ok:!1,reason:"invalid-tile"};const c=i.world.createEntity();c.add(o,{x:e+.5,y:n+.5});let l=null;if(a.needsAdjacentPath){if(l=al(t.map,i.blockers,e,n),l==null)return{ok:!1,reason:"no-adjacent-path"};i.blockers.set(l,c.id)}c.add(r,{defId:a.id,tier:0,npcIds:[],blockerTileIdx:l,totalInvested:a.cost});const h=Ci(a.id,0).garrisonSize;for(let d=0;d<h&&ll(i.world,t,i.comps,c);d++);return t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0,entity:c}}function Xf(i,t,e){const{Building:n,Health:s}=i.comps,r=e.get(n),o=qe[r.defId];if(!o)return{ok:!1,reason:"unknown-building"};const a=o.upgradeTiers[r.tier];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};t.gold-=a.cost,r.tier++,r.totalInvested+=a.cost,t.onGoldChange(t.gold);const c=Fs(r.defId,r.tier),l=e.get(i.comps.Position);r.npcIds.forEach((d,u)=>{const f=i.world.getEntity(d);if(!f||f.has(i.comps.Dead))return;const g=f.get(s);g.max=c.health,g.current=c.health;const _=sd(i.world,t,i.comps,r,l,u,d);if(_){const p=f.get(i.comps.Position);p.x=_.x,p.y=_.y;const m=f.get(i.comps.Npc);m.homeX=_.x,m.homeY=_.y}});const h=Ci(r.defId,r.tier).garrisonSize;for(;r.npcIds.length<h&&ll(i.world,t,i.comps,e););return{ok:!0}}function Yf(i,t,e){const{Building:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-building"};const s=e.get(n);for(const o of s.npcIds){const a=i.world.getEntity(o);a&&a.delete()}s.blockerTileIdx!=null&&i.blockers.delete(s.blockerTileIdx);const r=t.betweenWaves?1:.7;return t.gold+=Math.floor(s.totalInvested*r),t.onGoldChange(t.gold),e.delete(),{ok:!0}}function qf(i,t,e){const{Building:n,Dead:s}=t;let r=!1,o=i.generation;i.defineSystem((a,{ctx:c})=>{i.generation!==o&&(o=i.generation,nd(i,t,e),r=!1);const l=c.waveActive&&!r;r=c.waveActive;for(const h of a){const d=h.get(n);if(d.npcIds=d.npcIds.filter(f=>{const g=i.getEntity(f);return g!=null&&!g.has(s)}),!l)continue;const u=Ci(d.defId,d.tier).garrisonSize;for(;d.npcIds.length<u&&ll(i,c,t,h););}},{with:[n]})}function $f(i,t){const{Npc:e,Health:n,Position:s,Enemy:r,Dead:o,Building:a}=t;i.defineSystem((c,{dt:l,ctx:h})=>{for(const d of c){const u=d.get(e);if(d.has(o))continue;u.attackTimer>0&&(u.attackTimer=Math.max(0,u.attackTimer-l));const f=i.getEntity(u.buildingId);if(!f||f.has(o))continue;const g=f.get(a),_=Fs(g.defId,g.tier),p=d.get(s);if(u.mode==="blocker"){const m=g.blockerTileIdx,M=m!=null?h.tileCenterX[m]:p.x,x=m!=null?h.tileCenterY[m]:p.y;let v=null,b=0,S=!1;for(const E of i.query(r,s)){if(E.has(o))continue;const T=E.get(r),y=E.get(s),w=Math.hypot(y.x-M,y.y-x);if(T.engagedNpcId===d.id){v=E,b=w,S=!0;break}v==null&&w<=1.2&&(v=E,b=w)}if(v!=null){const E=v.get(s),T=E.x-p.x,y=E.y-p.y,w=Math.hypot(T,y)||1;u.facingX=T/w,u.facingY=y/w,u.targetId=v.id,(S?b<=1.35:b<=_.attackRange)&&u.attackTimer<=0&&(Lo(t,v,_.damage,null),u.attackTimer=_.attackCooldown)}else u.targetId=null}else{const m=Math.hypot(p.x-u.homeX,p.y-u.homeY);let M=null,x=0;for(const v of i.query(r,s)){if(v.has(o))continue;const b=v.get(s);if(Math.hypot(b.x-u.homeX,b.y-u.homeY)>_.leashRange)continue;const E=Math.hypot(b.x-p.x,b.y-p.y);(M==null||E<x)&&(M=v,x=E)}if(M!=null){const v=M.get(s),b=v.x-p.x,S=v.y-p.y,E=Math.hypot(b,S)||1;u.facingX=b/E,u.facingY=S/E,u.targetId=M.id,x<=_.attackRange?u.attackTimer<=0&&(Lo(t,M,_.damage,null),u.attackTimer=_.attackCooldown):(p.x+=b/E*_.moveSpeed*l,p.y+=S/E*_.moveSpeed*l)}else if(u.targetId=null,m>.02){const v=(u.homeX-p.x)/m,b=(u.homeY-p.y)/m;u.facingX=v,u.facingY=b,p.x+=v*_.moveSpeed*l,p.y+=b*_.moveSpeed*l}}}},{with:[e,n],without:[o]})}function Zf(i,t,e){const{Npc:n,Position:s,Enemy:r,Dead:o}=t;i.defineSystem((a,{dt:c,ctx:l})=>{const h=br(l.map);for(const d of i.query(n))d.has(o)||(d.get(n).engaged=0);for(const d of a){if(d.has(o))continue;const u=d.get(r);if(u.engagedNpcId==null)continue;const f=i.getEntity(u.engagedNpcId);f&&!f.has(o)&&f.get(n).engaged++}for(const d of a){if(d.has(o))continue;const u=d.get(r);if(u.engagedNpcId!=null)continue;const f=d.get(s),g=h[u.route]??h.mid,_=g.length-1,p=g[Math.min(u.waypointIndex,_)],m=td(l.map,f,p,l.tileCenterX,l.tileCenterY);if(m<0)continue;const M=e.get(m);if(M==null)continue;const x=i.getEntity(M);if(!x||x.has(o))continue;const v=ed(x,i,t);v!=null&&(u.engagedNpcId=v.id,u.meleeTimer=0,v.get(n).engaged++)}for(const d of a){if(d.has(o))continue;const u=d.get(r);if(u.engagedNpcId==null)continue;const f=i.getEntity(u.engagedNpcId),g=d.get(s);if(!f||f.has(o)){u.engagedNpcId=null;continue}const _=f.get(s);if(Math.hypot(g.x-_.x,g.y-_.y)>1.35){u.engagedNpcId=null;continue}const p=Po[u.defId];u.meleeTimer-=c,u.meleeTimer<=0&&(u.meleeTimer=p.meleeCooldown,Lo(t,f,p.meleeDamage,null))}},{with:[r,s],without:[o]})}function jf(i,t,e){const{Position:n,Velocity:s,Enemy:r,Movable:o,Status:a,Dead:c}=t;i.defineSystem((l,{dt:h,ctx:d})=>{const u=br(d.map);for(const f of l){const g=f.get(n),_=f.get(s),p=f.get(r),m=u[p.route]??u.mid,M=m.length-1;if(p.engagedNpcId!=null){const b=i.getEntity(p.engagedNpcId);if(b!=null&&!b.has(c)){_.dx=0,_.dy=0;continue}p.engagedNpcId=null}else{const b=m[Math.min(p.waypointIndex,M)],S=td(d.map,g,b,d.tileCenterX,d.tileCenterY);if(S>=0){const E=e.get(S);if(E!=null){const T=i.getEntity(E);if((T!=null&&!T.has(c)?ed(T,i,t):null)!=null){_.dx=0,_.dy=0;continue}}}}let x=p.speed;if(f.has(a)){const b=f.get(a);b.kind==="slow"&&b.remaining>0&&(x*=Math.max(.1,1-b.factor))}let v=x*h;for(;v>0&&p.waypointIndex<=M;){const b=m[p.waypointIndex],S=d.tileCenterX[b],E=d.tileCenterY[b],T=S-g.x,y=E-g.y,w=Math.hypot(T,y);if(w<=Math.max(.06,v)){if(g.x=S,g.y=E,v-=w,p.waypointIndex++,p.waypointIndex>M){_.dx=0,_.dy=0,d.lives=Math.max(0,d.lives-p.damage),d.onLivesChange(d.lives),d.onEnemyReachesEnd(),f.add(c,null);break}}else{_.dx=T/w*x,_.dy=y/w*x;break}}}},{with:[n,s,r,o],without:[c]})}class Kf{constructor(t=4){B(this,"cellSize");B(this,"cellW");B(this,"cellH");B(this,"map",new Map);B(this,"_px",new Float32Array(0));B(this,"_py",new Float32Array(0));this.cellSize=t,this.cellW=0,this.cellH=0}resize(t,e){const n=Math.max(1,Math.ceil(t/this.cellSize)),s=Math.max(1,Math.ceil(e/this.cellSize));n!==this.cellW||s!==this.cellH?(this.cellW=n,this.cellH=s,this.map.clear()):this.clear()}key(t,e){return e*this.cellW+t}clampCell(t,e){return t=Math.max(0,Math.min(this.cellW-1,t)),e=Math.max(0,Math.min(this.cellH-1,e)),{cx:t,cy:e}}insert(t,e,n){const{cx:s,cy:r}=this.clampCell(Math.floor(e/this.cellSize),Math.floor(n/this.cellSize));let o=this.map.get(this.key(s,r));o||(o=new Set,this.map.set(this.key(s,r),o)),o.add(t)}clear(){for(const t of this.map.values())t.clear()}query(t,e,n,s){s.length=0;const r=Math.max(0,Math.floor((t-n)/this.cellSize)),o=Math.min(this.cellW-1,Math.floor((t+n)/this.cellSize)),a=Math.max(0,Math.floor((e-n)/this.cellSize)),c=Math.min(this.cellH-1,Math.floor((e+n)/this.cellSize)),l=n*n;for(let d=a;d<=c;d++)for(let u=r;u<=o;u++){const f=this.map.get(this.key(u,d));if(f)for(const g of f)s.push(g)}let h=s.length;for(let d=0;d<h;d++){const u=this._px[s[d]]-t,f=this._py[s[d]]-e;u*u+f*f>l&&(s[d]=s[--h],d--)}s.length=h}setPositions(t,e){this._px=t,this._py=e}}function Jf(i,t){const{Position:e,Tower:n,Health:s,Enemy:r,Dead:o}=t,a=new Kf(4);let c=new Float32Array(4096),l=new Float32Array(4096);const h=[];function d(u){if(u<c.length)return;let f=c.length*2;for(;f<=u;)f*=2;const g=new Float32Array(f),_=new Float32Array(f);g.set(c),_.set(l),c=g,l=_}i.defineSystem((u,{ctx:f})=>{a.resize(f.width,f.height);for(const g of i.query(e,r)){if(g.has(o))continue;const _=g.get(e);d(g.id),c[g.id]=_.x,l[g.id]=_.y,a.insert(g.id,_.x,_.y)}a.setPositions(c,l)},{}),i.defineSystem((u,{ctx:f})=>{const g=br(f.map);a.setPositions(c,l);for(const _ of u){const p=_.get(n),m=_.get(e),M=p.range*p.range;if(p.targetId!=null){const b=i.getEntity(p.targetId);if(b&&b.has(r)&&b.has(e)&&!b.has(o)){const S=b.get(e),E=S.x-m.x,T=S.y-m.y;if(E*E+T*T<=M)continue}}h.length=0,a.query(m.x,m.y,p.range,h);let x=null,v=1/0;for(let b=0;b<h.length;b++){const S=i.getEntity(h[b]);if(!S||!S.has(r)||S.has(o))continue;const E=S.get(r),T=S.get(e),y=T.x-m.x,w=T.y-m.y,C=y*y+w*w;if(C>M)continue;let P;switch(p.targeting){case"closest":P=C;break;case"strongest":P=-S.get(s).current;break;case"last":{const L=g[E.route]??g.mid,F=L[Math.min(E.waypointIndex,L.length-1)],X=Math.hypot(f.tileCenterX[F]-T.x,f.tileCenterY[F]-T.y);P=E.waypointIndex-X*.01;break}case"first":default:{const L=g[E.route]??g.mid,F=L[Math.min(E.waypointIndex,L.length-1)],X=Math.hypot(f.tileCenterX[F]-T.x,f.tileCenterY[F]-T.y);P=-E.waypointIndex+X*.01;break}}P<v&&(v=P,x=S.id)}p.targetId=x}},{with:[e,n]})}function Qf(i,t){const{Position:e,Velocity:n,Projectile:s,Enemy:r,Health:o,Status:a,Movable:c,Dead:l}=t;i.defineSystem((u,{dt:f})=>{for(const g of u){const _=g.get(s),p=g.get(e),m=_.targetId!=null?i.getEntity(_.targetId):null;if(m&&m.has(r)&&m.has(e)&&!m.has(l)){const E=m.get(e);_.targetX=E.x,_.targetY=E.y}if(_.targetX==null||_.targetY==null){g.delete();continue}const M=_.targetX-p.x,x=_.targetY-p.y,v=Math.hypot(M,x),b=Math.max(.4,_.speed*f);if(v<=b){h(_,{x:_.targetX,y:_.targetY}),g.delete();continue}const S=g.get(n);S.dx=M/v*_.speed,S.dy=x/v*_.speed}},{with:[e,n,s,c]});function h(u,f){if(u.kind==="aoe"&&u.radius>0){const g=u.radius*u.radius;for(const _ of i.query(r,o,c)){if(_.has(l))continue;const p=_.get(e),m=p.x-f.x,M=p.y-f.y;m*m+M*M<=g&&(_.get(o).current-=u.damage,d(_,u.status))}}else{const g=u.targetId!=null?i.getEntity(u.targetId):null;g&&g.has(o)&&!g.has(l)&&(g.get(o).current-=u.damage,d(g,u.status))}}function d(u,f){if(!f)return;const g=u.has(r)?u.get(r).statusResistance:0,_=Math.max(0,f.factor*(1-g)),p=f.kind==="burn"?f.damagePerSecond:0;if(u.has(a)){const m=u.get(a);if(m.remaining>0&&m.kind===f.kind){m.factor=Math.max(m.factor,_),m.damagePerSecond=Math.max(m.damagePerSecond,p),m.remaining=Math.max(m.remaining,f.duration);return}}u.add(a,{kind:f.kind,factor:_,damagePerSecond:p,remaining:f.duration})}}function tp(i,t){const{Position:e,Velocity:n,Enemy:s,Health:r,Movable:o,Dead:a}=t;i.defineSystem((u,{dt:f,ctx:g})=>{if(g.waveActive){let _=!0;for(const p of g.waveGroups)if(p.spawned<p.count){for(p.timer+=f;p.timer>=p.spacing&&p.spawned<p.count;)p.timer-=p.spacing,h(g,p.defId,p.route),p.spawned++;p.spawned<p.count&&(_=!1)}_&&c()===0&&d(g)}},{});function c(){let u=0;for(const f of i.query(s,o))f.has(a)||u++;return u}function l(u,f){const g=f.chanceShort+f.chanceMid+f.chanceLong;if(g<=0)return"mid";let _=u.rng.next()*g;return(_-=f.chanceShort)<0?"short":(_-=f.chanceMid)<0?"mid":"long"}function h(u,f,g){const _=Po[f];if(!_)return;const p=Math.max(1,u.waveIndex),m=1+(p-1)*.16+Math.pow(Math.max(0,p-6),1.6)*.12,M=1+Math.min(.45,(p-1)*.018),x=Math.max(1,Math.round(_.reward*(1+(p-1)*.04)/(1+(p-1)*.02))),v=g??l(u,_),S=br(u.map)[v][0],E=i.createEntity();E.add(e,{x:u.tileCenterX[S],y:u.tileCenterY[S]}),E.add(n,{dx:0,dy:0}),E.add(r,{current:Math.round(_.health*m),max:Math.round(_.health*m)}),E.add(s,{defId:_.id,route:v,waypointIndex:0,reward:x,damage:_.damage,statusResistance:Math.min(.85,(_.statusResistance??0)+Math.max(0,p-8)*.015),speed:_.speed*M*.5,engagedNpcId:null,meleeTimer:0}),E.add(o,null)}function d(u){u.waveActive=!1,u.betweenWaves=!0,u.waveGroups=[],u.onWaveCleared()}}function ep(i,t){const{Health:e,Enemy:n,Dead:s}=t;i.defineSystem((r,{ctx:o})=>{let a=!1;for(const c of r)c.get(e).current<=0&&(c.has(n)&&(o.gold+=c.get(n).reward,a=!0),c.add(s,null));a&&o.onGoldChange(o.gold)},{with:[e],without:[s]}),i.defineSystem(r=>{for(const o of r)o.delete()},{with:[s]})}function np(i,t,e){qf(i,t,e),$f(i,t),Zf(i,t,e),jf(i,t,e),Jf(i,t),zf(i,t),Qf(i,t),tp(i,t),ep(i,t)}function ip(){const i=Nf(),t=Ff(i);Bf(i,t);const e=Of();return np(i,t,e),{world:i,comps:t,blockers:e}}const ta=1/60,Yl=8;let ic=null,go=null,As=0,_o=0,rd=1,hl=!1,gr=0,sc=()=>{};function ql(i,t,e){ad(),ic=i,go=t,sc=e,As=0,hl=!0,_o=performance.now(),gr=requestAnimationFrame(od)}function od(i){if(!hl||!ic||!go)return;if(gr=requestAnimationFrame(od),go.lives<=0){_o=i,As=0,sc();return}const t=Math.min(.25,Math.max(0,(i-_o)/1e3));As+=t*rd,_o=i;let e=0;for(;As>=ta&&e<Yl;)ic.world.step(ta,go),As-=ta,e++;e===Yl&&(As=0),sc()}function sp(i){rd=i}function ad(){hl=!1,gr&&(cancelAnimationFrame(gr),gr=0)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ul="170",rp=0,$l=1,op=2,cd=1,ld=2,ti=3,Ti=0,an=1,Je=2,ri=0,Ls=1,$e=2,Do=3,Zl=4,ap=5,zi=100,cp=101,lp=102,hp=103,up=104,dp=200,fp=201,pp=202,mp=203,rc=204,oc=205,gp=206,_p=207,vp=208,Mp=209,xp=210,yp=211,wp=212,Sp=213,bp=214,ac=0,cc=1,lc=2,Bs=3,hc=4,uc=5,dc=6,fc=7,hd=0,Ep=1,Tp=2,Si=0,ud=1,dd=2,fd=3,dl=4,Ap=5,pd=6,md=7,gd=300,Os=301,zs=302,pc=303,mc=304,Yo=306,Mr=1e3,Vi=1001,gc=1002,Sn=1003,Cp=1004,Ir=1005,Vn=1006,ea=1007,Wi=1008,hi=1009,_d=1010,vd=1011,xr=1012,fl=1013,Ki=1014,Wn=1015,oi=1016,pl=1017,ml=1018,ks=1020,Md=35902,xd=1021,yd=1022,Bn=1023,wd=1024,Sd=1025,Ds=1026,Hs=1027,gl=1028,_l=1029,bd=1030,vl=1031,Ml=1033,vo=33776,Mo=33777,xo=33778,yo=33779,_c=35840,vc=35841,Mc=35842,xc=35843,yc=36196,wc=37492,Sc=37496,bc=37808,Ec=37809,Tc=37810,Ac=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Uc=37818,Nc=37819,Fc=37820,Bc=37821,wo=36492,Oc=36494,zc=36495,Ed=36283,kc=36284,Hc=36285,Gc=36286,Rp=3200,Pp=3201,Td=0,Ip=1,ei="",pn="srgb",Ys="srgb-linear",qo="linear",_e="srgb",os=7680,jl=519,Lp=512,Dp=513,Up=514,Ad=515,Np=516,Fp=517,Bp=518,Op=519,Kl=35044,yn=35048,Jl="300 es",ii=2e3,Uo=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],na=Math.PI/180,Vc=180/Math.PI;function Er(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function zp(i,t){return(i%t+t)%t}function ia(i,t,e){return(1-e)*i+e*t}function er(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,s,r,o,a,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],x=s[4],v=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*_+a*M+c*b,r[3]=o*p+a*x+c*S,r[6]=o*m+a*v+c*E,r[1]=l*_+h*M+d*b,r[4]=l*p+h*x+d*S,r[7]=l*m+h*v+d*E,r[2]=u*_+f*M+g*b,r[5]=u*p+f*x+g*S,r[8]=u*m+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new te;function Cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){const i=No("canvas");return i.style.display="block",i}const Ql={};function dr(i){i in Ql||(Ql[i]=!0,console.warn(i))}function Hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const th=[.64,.33,.3,.6,.15,.06],eh=[.2126,.7152,.0722],nh=[.3127,.329],ih=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Ys]:{primaries:th,whitePoint:nh,transfer:qo,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:eh,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:th,whitePoint:nh,transfer:_e,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:eh,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}});let as;class Wp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=No("canvas")),as.width=t.width,as.height=t.height;const n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=No("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xp=0;class Rd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ra(s[o].image)):r.push(ra(s[o]))}else r=ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yp=0;class cn extends qs{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Vi,s=Vi,r=Vn,o=Wi,a=Bn,c=hi,l=cn.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Er(),this.name="",this.source=new Rd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=gd;cn.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(f+1)/2,b=(m+1)/2,S=(h+u)/4,E=(d+_)/4,T=(g+p)/4;return x>v&&x>b?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=E/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qp extends qs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Rd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends qp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pd extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $p extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let p=1-a;const m=c*u+l*f+h*g+d*_,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const b=Math.sqrt(x),S=Math.atan2(b,m*M);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}const v=a*M;if(c=c*p+u*v,l=l*p+f*v,h=h*p+g*v,d=d*p+_*v,p===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oa=new U,rh=new wn;class is{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Dr.subVectors(this.max,nr),cs.subVectors(t.a,nr),ls.subVectors(t.b,nr),hs.subVectors(t.c,nr),mi.subVectors(ls,cs),gi.subVectors(hs,ls),Pi.subVectors(cs,hs);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Pi.z,Pi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Pi.z,0,-Pi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Pi.y,Pi.x,0];return!aa(e,cs,ls,hs,Dr)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,cs,ls,hs,Dr))?!1:(Ur.crossVectors(mi,gi),e=[Ur.x,Ur.y,Ur.z],aa(e,cs,ls,hs,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new U,new U,new U,new U,new U,new U,new U,new U],Dn=new U,Lr=new is,cs=new U,ls=new U,hs=new U,mi=new U,gi=new U,Pi=new U,nr=new U,Dr=new U,Ur=new U,Ii=new U;function aa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ii.fromArray(i,r);const a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=t.dot(Ii),l=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Zp=new is,ir=new U,ca=new U;class $s{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(ca)),this.expandByPoint(ir.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new U,la=new U,Nr=new U,_i=new U,ha=new U,Fr=new U,ua=new U;class Id{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(la);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=_i.dot(this.direction),c=-_i.dot(Nr),l=_i.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(la).addScaledVector(Nr,u),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){ha.subVectors(e,t),Fr.subVectors(n,t),ua.crossVectors(ha,Fr);let o=this.direction.dot(ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);const c=a*this.direction.dot(Fr.crossVectors(_i,Fr));if(c<0)return null;const l=a*this.direction.dot(ha.cross(_i));if(l<0||c+l>o)return null;const h=-a*_i.dot(ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,p){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,Kp)}lookAt(t,e,n){const s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),vi.crossVectors(n,_n),vi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),vi.crossVectors(n,_n)),vi.normalize(),Br.crossVectors(_n,vi),s[0]=vi.x,s[4]=Br.x,s[8]=_n.x,s[1]=vi.y,s[5]=Br.y,s[9]=_n.y,s[2]=vi.z,s[6]=Br.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],x=n[7],v=n[11],b=n[15],S=s[0],E=s[4],T=s[8],y=s[12],w=s[1],C=s[5],P=s[9],L=s[13],F=s[2],X=s[6],O=s[10],q=s[14],N=s[3],j=s[7],et=s[11],ht=s[15];return r[0]=o*S+a*w+c*F+l*N,r[4]=o*E+a*C+c*X+l*j,r[8]=o*T+a*P+c*O+l*et,r[12]=o*y+a*L+c*q+l*ht,r[1]=h*S+d*w+u*F+f*N,r[5]=h*E+d*C+u*X+f*j,r[9]=h*T+d*P+u*O+f*et,r[13]=h*y+d*L+u*q+f*ht,r[2]=g*S+_*w+p*F+m*N,r[6]=g*E+_*C+p*X+m*j,r[10]=g*T+_*P+p*O+m*et,r[14]=g*y+_*L+p*q+m*ht,r[3]=M*S+x*w+v*F+b*N,r[7]=M*E+x*C+v*X+b*j,r[11]=M*T+x*P+v*O+b*et,r[15]=M*y+x*L+v*q+b*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+_*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+p*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=d*p*l-_*u*l+_*c*f-a*p*f-d*c*m+a*u*m,x=g*u*l-h*p*l-g*c*f+o*p*f+h*c*m-o*u*m,v=h*_*l-g*d*l+g*a*f-o*_*f-h*a*m+o*d*m,b=g*d*c-h*_*c-g*a*u+o*_*u+h*a*p-o*d*p,S=e*M+n*x+s*v+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=M*E,t[1]=(_*u*r-d*p*r-_*s*f+n*p*f+d*s*m-n*u*m)*E,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*E,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*E,t[4]=x*E,t[5]=(h*p*r-g*u*r+g*s*f-e*p*f-h*s*m+e*u*m)*E,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*E,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*E,t[8]=v*E,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*m-e*d*m)*E,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*E,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*E,t[12]=b*E,t[13]=(h*_*s-g*d*s+g*n*u-e*_*u-h*n*p+e*d*p)*E,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*E,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,p=o*d,m=a*d,M=c*l,x=c*h,v=c*d,b=n.x,S=n.y,E=n.z;return s[0]=(1-(_+m))*b,s[1]=(f+v)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(u+m))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(p-M)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=us.set(s[0],s[1],s[2]).length();const o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);const l=1/r,h=1/o,d=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ii){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===ii)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Uo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*l,f=(n+s)*h;let g,_;if(a===ii)g=(o+r)*d,_=-2*d;else if(a===Uo)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new U,Un=new re,jp=new U(0,0,0),Kp=new U(1,1,1),vi=new U,Br=new U,_n=new U,oh=new re,ah=new wn;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Ld{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jp=0;const ch=new U,ds=new wn,Kn=new re,Or=new U,sr=new U,Qp=new U,t0=new wn,lh=new U(1,0,0),hh=new U(0,1,0),uh=new U(0,0,1),dh={type:"added"},e0={type:"removed"},fs={type:"childadded",child:null},da={type:"childremoved",child:null};class He extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new U,e=new En,n=new wn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new te}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ld,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(sr,Or,this.up):Kn.lookAt(Or,sr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Kn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e0),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}He.DEFAULT_UP=new U(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new U,Jn=new U,fa=new U,Qn=new U,ps=new U,ms=new U,fh=new U,pa=new U,ma=new U,ga=new U,_a=new ve,va=new ve,Ma=new ve;class Fn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),Jn.subVectors(n,e),fa.subVectors(t,e);const o=Nn.dot(Nn),a=Nn.dot(Jn),c=Nn.dot(fa),l=Jn.dot(Jn),h=Jn.dot(fa),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return _a.setScalar(0),va.setScalar(0),Ma.setScalar(0),_a.fromBufferAttribute(t,e),va.fromBufferAttribute(t,n),Ma.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(va,r.y),o.addScaledVector(Ma,r.z),o}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),Jn.subVectors(t,e),Nn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Nn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ps.subVectors(s,n),ms.subVectors(r,n),pa.subVectors(t,n);const c=ps.dot(pa),l=ms.dot(pa);if(c<=0&&l<=0)return e.copy(n);ma.subVectors(t,s);const h=ps.dot(ma),d=ms.dot(ma);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ps,o);ga.subVectors(t,r);const f=ps.dot(ga),g=ms.dot(ga);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ms,a);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return fh.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(fh,a);const m=1/(p+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class k{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=zp(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xa(o,r,t+1/3),this.g=xa(o,r,t),this.b=xa(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const n=Dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ae.fromWorkingColorSpace(rn.copy(this),t),Math.round(Ke(rn.r*255,0,255))*65536+Math.round(Ke(rn.g*255,0,255))*256+Math.round(Ke(rn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(rn.copy(this),e);const n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=pn){ae.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,s=rn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(zr);const n=ia(Mi.h,zr.h,e),s=ia(Mi.s,zr.s,e),r=ia(Mi.l,zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new k;k.NAMES=Dd;let n0=0;class Zs extends qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Er(),this.name="",this.blending=Ls,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new k(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rc&&(n.blendSrc=this.blendSrc),this.blendDst!==oc&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ce extends Zs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new k(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new U,kr=new Xt;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=er(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=er(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=er(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=er(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}}class Ud extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nd extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let i0=0;const An=new re,ya=new He,gs=new U,vn=new is,rr=new is,Xe=new U;class Le extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?Nd:Ud)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(vn.min,rr.min),vn.expandByPoint(Xe),Xe.addVectors(vn.max,rr.max),vn.expandByPoint(Xe)):(vn.expandByPoint(rr.min),vn.expandByPoint(rr.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),Xe.add(gs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new U,c[T]=new U;const l=new U,h=new U,d=new U,u=new Xt,f=new Xt,g=new Xt,_=new U,p=new U;function m(T,y,w){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,w),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,w),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(_),a[y].add(_),a[w].add(_),c[T].add(p),c[y].add(p),c[w].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,y=M.length;T<y;++T){const w=M[T],C=w.start,P=w.count;for(let L=C,F=C+P;L<F;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const x=new U,v=new U,b=new U,S=new U;function E(T){b.fromBufferAttribute(s,T),S.copy(b);const y=a[T];x.copy(y),x.sub(b.multiplyScalar(b.dot(y))).normalize(),v.crossVectors(S,y);const C=v.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,C)}for(let T=0,y=M.length;T<y;++T){const w=M[T],C=w.start,P=w.count;for(let L=C,F=C+P;L<F;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new Pe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ph=new re,Li=new Id,Hr=new $s,mh=new U,Gr=new U,Vr=new U,Wr=new U,wa=new U,Xr=new U,gh=new U,Yr=new U;class Dt extends He{constructor(t=new Le,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(wa.fromBufferAttribute(d,t),o?Xr.addScaledVector(wa,h):Xr.addScaledVector(wa.sub(e),h))}e.add(Xr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Hr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Hr,mh)===null||Li.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(r).invert(),Li.copy(t.ray).applyMatrix4(ph),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,b=x;v<b;v+=3){const S=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=qr(this,m,t,n,l,h,d,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=a.getX(p),x=a.getX(p+1),v=a.getX(p+2);s=qr(this,o,t,n,l,h,d,M,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,b=x;v<b;v+=3){const S=v,E=v+1,T=v+2;s=qr(this,m,t,n,l,h,d,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=p,x=p+1,v=p+2;s=qr(this,o,t,n,l,h,d,M,x,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function s0(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ti,a),c===null)return null;Yr.copy(a),Yr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Yr);return l<e.near||l>e.far?null:{distance:l,point:Yr.clone(),object:i}}function qr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Gr),i.getVertexPosition(c,Vr),i.getVertexPosition(l,Wr);const h=s0(i,t,e,n,Gr,Vr,Wr,gh);if(h){const d=new U;Fn.getBarycoord(gh,Gr,Vr,Wr,d),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,d,new Xt)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,d,new Xt)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new U,materialIndex:0};Fn.getNormal(Gr,Vr,Wr,u.normal),h.face=u,h.barycoord=d}return h}class Zt extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function g(_,p,m,M,x,v,b,S,E,T,y){const w=v/E,C=b/T,P=v/2,L=b/2,F=S/2,X=E+1,O=T+1;let q=0,N=0;const j=new U;for(let et=0;et<O;et++){const ht=et*C-L;for(let pt=0;pt<X;pt++){const ut=pt*w-P;j[_]=ut*M,j[p]=ht*x,j[m]=F,l.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[m]=S>0?1:-1,h.push(j.x,j.y,j.z),d.push(pt/E),d.push(1-et/T),q+=1}}for(let et=0;et<T;et++)for(let ht=0;ht<E;ht++){const pt=u+ht+X*et,ut=u+ht+X*(et+1),z=u+(ht+1)+X*(et+1),tt=u+(ht+1)+X*et;c.push(pt,ut,tt),c.push(ut,z,tt),N+=6}a.addGroup(f,N,y),f+=N,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Gs(i[e]);for(const s in n)t[s]=n[s]}return t}function r0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const yr={clone:Gs,merge:hn};var o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends Zs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=r0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Bd extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new U,_h=new Xt,vh=new Xt;class xn extends Bd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vc*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,_h,vh),e.subVectors(vh,_h)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,vs=1;class c0 extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(_s,vs,t,e);s.layers=this.layers,this.add(s);const r=new xn(_s,vs,t,e);r.layers=this.layers,this.add(r);const o=new xn(_s,vs,t,e);o.layers=this.layers,this.add(o);const a=new xn(_s,vs,t,e);a.layers=this.layers,this.add(a);const c=new xn(_s,vs,t,e);c.layers=this.layers,this.add(c);const l=new xn(_s,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Od extends cn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Os,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class l0 extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Od(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ri});r.uniforms.tEquirect.value=e;const o=new Dt(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Vn),new c0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Sa=new U,h0=new U,u0=new te;class Bi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sa.subVectors(n,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||u0.getNormalMatrix(t),s=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new $s,$r=new U;class xl{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],M=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,p-f,v-m).normalize(),n[1].setComponents(c+r,u+l,p+f,v+m).normalize(),n[2].setComponents(c+o,u+h,p+g,v+M).normalize(),n[3].setComponents(c-o,u-h,p-g,v-M).normalize(),n[4].setComponents(c-a,u-d,p-_,v-x).normalize(),e===ii)n[5].setComponents(c+a,u+d,p+_,v+x).normalize();else if(e===Uo)n[5].setComponents(a,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class mn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const M=m*u-o;for(let x=0;x<l;x++){const v=x*d-r;g.push(v,-M,0),_.push(0,0,1),p.push(x/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const x=M+l*m,v=M+l*(m+1),b=M+1+l*(m+1),S=M+1+l*m;f.push(x,v,S),f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,Og=`#define TOON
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
}`,zg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:f0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:_0,alphatest_pars_fragment:v0,aomap_fragment:M0,aomap_pars_fragment:x0,batching_pars_vertex:y0,batching_vertex:w0,begin_vertex:S0,beginnormal_vertex:b0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:O0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:q0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:rm,envmap_vertex:Z0,fog_vertex:j0,fog_pars_vertex:K0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:cm,lights_phong_pars_fragment:lm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:dm,lights_fragment_maps:fm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:vm,map_fragment:Mm,map_pars_fragment:xm,map_particle_fragment:ym,map_particle_pars_fragment:wm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Em,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:Cm,morphtarget_vertex:Rm,normal_fragment_begin:Pm,normal_fragment_maps:Im,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:Om,iridescence_pars_fragment:zm,opaque_fragment:km,packing:Hm,premultiplied_alpha_fragment:Gm,project_vertex:Vm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Zm,shadowmap_vertex:jm,shadowmask_pars_fragment:Km,skinbase_vertex:Jm,skinning_pars_vertex:Qm,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:hg,worldpos_vertex:ug,background_vert:dg,background_frag:fg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:_g,depth_vert:vg,depth_frag:Mg,distanceRGBA_vert:xg,distanceRGBA_frag:yg,equirect_vert:wg,equirect_frag:Sg,linedashed_vert:bg,linedashed_frag:Eg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Cg,meshlambert_frag:Rg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Bg,meshtoon_vert:Og,meshtoon_frag:zg,points_vert:kg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Xg},Et={common:{diffuse:{value:new k(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new k(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new k(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new k(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gn={basic:{uniforms:hn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:hn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new k(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:hn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new k(0)},specular:{value:new k(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:hn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new k(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:hn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new k(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:hn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:hn([Et.points,Et.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:hn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:hn([Et.common,Et.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:hn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:hn([Et.sprite,Et.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:hn([Et.common,Et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:hn([Et.lights,Et.fog,{color:{value:new k(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Gn.physical={uniforms:hn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new k(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new k(0)},specularColor:{value:new k(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Zr={r:0,b:0,g:0},Ui=new En,Yg=new re;function qg(i,t,e,n,s,r,o){const a=new k(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const v=g(M);v===null?m(a,c):v&&v.isColor&&(m(v,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===Yo)?(h===void 0&&(h=new Dt(new Zt(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Gs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(x.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(Ui)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==_e,(d!==v||u!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new mn(2,2),new Qe({name:"BackgroundMaterial",uniforms:Gs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ae.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,x){M.getRGB(Zr,Fd(i)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:p}}function $g(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(w,C,P,L,F){let X=!1;const O=d(L,P,C);r!==O&&(r=O,l(r.object)),X=f(w,L,P,F),X&&g(w,L,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(w,C,P,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,C,P){const L=P.wireframe===!0;let F=n[w.id];F===void 0&&(F={},n[w.id]=F);let X=F[C.id];X===void 0&&(X={},F[C.id]=X);let O=X[L];return O===void 0&&(O=u(c()),X[L]=O),O}function u(w){const C=[],P=[],L=[];for(let F=0;F<e;F++)C[F]=0,P[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:L,object:w,attributes:{},index:null}}function f(w,C,P,L){const F=r.attributes,X=C.attributes;let O=0;const q=P.getAttributes();for(const N in q)if(q[N].location>=0){const et=F[N];let ht=X[N];if(ht===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),et===void 0||et.attribute!==ht||ht&&et.data!==ht.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function g(w,C,P,L){const F={},X=C.attributes;let O=0;const q=P.getAttributes();for(const N in q)if(q[N].location>=0){let et=X[N];et===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(et=w.instanceColor));const ht={};ht.attribute=et,et&&et.data&&(ht.data=et.data),F[N]=ht,O++}r.attributes=F,r.attributesNum=O,r.index=L}function _(){const w=r.newAttributes;for(let C=0,P=w.length;C<P;C++)w[C]=0}function p(w){m(w,0)}function m(w,C){const P=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;P[w]=1,L[w]===0&&(i.enableVertexAttribArray(w),L[w]=1),F[w]!==C&&(i.vertexAttribDivisor(w,C),F[w]=C)}function M(){const w=r.newAttributes,C=r.enabledAttributes;for(let P=0,L=C.length;P<L;P++)C[P]!==w[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function x(w,C,P,L,F,X,O){O===!0?i.vertexAttribIPointer(w,C,P,F,X):i.vertexAttribPointer(w,C,P,L,F,X)}function v(w,C,P,L){_();const F=L.attributes,X=P.getAttributes(),O=C.defaultAttributeValues;for(const q in X){const N=X[q];if(N.location>=0){let j=F[q];if(j===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){const et=j.normalized,ht=j.itemSize,pt=t.get(j);if(pt===void 0)continue;const ut=pt.buffer,z=pt.type,tt=pt.bytesPerElement,ft=z===i.INT||z===i.UNSIGNED_INT||j.gpuType===fl;if(j.isInterleavedBufferAttribute){const ct=j.data,yt=ct.stride,St=j.offset;if(ct.isInstancedInterleavedBuffer){for(let Y=0;Y<N.locationSize;Y++)m(N.location+Y,ct.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Y=0;Y<N.locationSize;Y++)p(N.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Y=0;Y<N.locationSize;Y++)x(N.location+Y,ht/N.locationSize,z,et,yt*tt,(St+ht/N.locationSize*Y)*tt,ft)}else{if(j.isInstancedBufferAttribute){for(let ct=0;ct<N.locationSize;ct++)m(N.location+ct,j.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ct=0;ct<N.locationSize;ct++)p(N.location+ct);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let ct=0;ct<N.locationSize;ct++)x(N.location+ct,ht/N.locationSize,z,et,ht*tt,ht/N.locationSize*ct*tt,ft)}}else if(O!==void 0){const et=O[q];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(N.location,et);break;case 3:i.vertexAttrib3fv(N.location,et);break;case 4:i.vertexAttrib4fv(N.location,et);break;default:i.vertexAttrib1fv(N.location,et)}}}}M()}function b(){T();for(const w in n){const C=n[w];for(const P in C){const L=C[P];for(const F in L)h(L[F].object),delete L[F];delete C[P]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const C=n[w.id];for(const P in C){const L=C[P];for(const F in L)h(L[F].object),delete L[F];delete C[P]}delete n[w.id]}function E(w){for(const C in n){const P=n[C];if(P[w.id]===void 0)continue;const L=P[w.id];for(const F in L)h(L[F].object),delete L[F];delete P[w.id]}}function T(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Zg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const T=E===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==hi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Wn&&!T)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function Kg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Bi,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,x=M*4;let v=m.clippingState||null;c.value=v,v=h(g,u,x,f);for(let b=0;b!==x;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(d[x]).applyMatrix4(M,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Jg(i){let t=new WeakMap;function e(o,a){return a===pc?o.mapping=Os:a===mc&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pc||a===mc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new l0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class yl extends Bd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Cs=4,Mh=[.125,.215,.35,.446,.526,.582],ki=20,ba=new yl,xh=new k;let Ea=null,Ta=0,Aa=0,Ca=!1;const Oi=(1+Math.sqrt(5))/2,Ms=1/Oi,yh=[new U(-Oi,Ms,0),new U(Oi,Ms,0),new U(-Ms,0,Oi),new U(Ms,0,Oi),new U(0,Oi,-Ms),new U(0,Oi,Ms),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Wc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,Ta,Aa),this._renderer.xr.enabled=Ca,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:oi,format:Bn,colorSpace:Ys,depthBuffer:!1},s=wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(r)),this._blurMaterial=t_(r,t,e)}return s}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,n,s){const a=new xn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(xh),h.toneMapping=Si,h.autoClear=!1;const f=new Ce({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Dt(new Zt,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(xh),_=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const x=this._cubeSize;jr(s,M*x,m>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Os||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yh[(s-r-1)%yh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Dt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ki;p>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ki}`);const m=[];let M=0;for(let E=0;E<ki;++E){const T=E/_,y=Math.exp(-T*T/2);m.push(y),E===0?M+=y:E<p&&(M+=2*y)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const v=this._sizeLods[s],b=3*v*(s>x-Cs?s-x+Cs:0),S=4*(this._cubeSize-v);jr(e,b,S,3*v,2*v),c.setRenderTarget(e),c.render(d,ba)}}function Qg(i){const t=[],e=[],n=[];let s=i;const r=i-Cs+1+Mh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Cs?c=Mh[o-i+Cs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*f),x=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,T=S>2?0:-1,y=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];M.set(y,_*g*S),x.set(u,p*g*S);const w=[S,S,S,S,S,S];v.set(w,m*g*S)}const b=new Le;b.setAttribute("position",new Pe(M,_)),b.setAttribute("uv",new Pe(x,p)),b.setAttribute("faceIndex",new Pe(v,m)),t.push(b),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wh(i,t,e){const n=new On(i,t,e);return n.texture.mapping=Yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t_(i,t,e){const n=new Float32Array(ki),s=new U(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Sh(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function bh(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function e_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pc||c===mc,h=c===Os||c===zs;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Wc(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Wc(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i_(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const b=M[x+0],S=M[x+1],E=M[x+2];u.push(b,S,S,E,E,b)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const b=x+0,S=x+1,E=x+2;u.push(b,S,S,E,E,b)}}else return;const p=new(Cd(u)?Nd:Ud)(u,1);p.version=_;const m=r.get(d);m&&t.remove(m),r.set(d,p)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function s_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function d(u,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*_[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function r_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o_(i,t,e){const n=new WeakMap,s=new ve;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let b=a.attributes.position.count*v,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const E=new Float32Array(b*S*4*d),T=new Pd(E,b,S,d);T.type=Wn,T.needsUpdate=!0;const y=v*4;for(let C=0;C<d;C++){const P=m[C],L=M[C],F=x[C],X=b*S*4*C;for(let O=0;O<P.count;O++){const q=O*y;g===!0&&(s.fromBufferAttribute(P,O),E[X+q+0]=s.x,E[X+q+1]=s.y,E[X+q+2]=s.z,E[X+q+3]=0),_===!0&&(s.fromBufferAttribute(L,O),E[X+q+4]=s.x,E[X+q+5]=s.y,E[X+q+6]=s.z,E[X+q+7]=0),p===!0&&(s.fromBufferAttribute(F,O),E[X+q+8]=s.x,E[X+q+9]=s.y,E[X+q+10]=s.z,E[X+q+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new Xt(b,S)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function a_(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class kd extends cn{constructor(t,e,n,s,r,o,a,c,l,h=Ds){if(h!==Ds&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ds&&(n=Ki),n===void 0&&h===Hs&&(n=ks),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hd=new cn,Eh=new kd(1,1),Gd=new Pd,Vd=new $p,Wd=new Od,Th=[],Ah=[],Ch=new Float32Array(16),Rh=new Float32Array(9),Ph=new Float32Array(4);function js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function h_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function d_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),We(e,n)}}function f_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),We(e,n)}}function p_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),We(e,n)}}function m_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function __(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function v_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function M_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function w_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function S_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=Ad,r=Eh):r=Hd,e.setTexture2D(t||r,s)}function b_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vd,s)}function E_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wd,s)}function T_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gd,s)}function A_(i){switch(i){case 5126:return c_;case 35664:return l_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return M_;case 36294:return x_;case 36295:return y_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}function C_(i,t){i.uniform1fv(this.addr,t)}function R_(i,t){const e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){const e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){const e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function L_(i,t){const e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D_(i,t){const e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U_(i,t){const e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function F_(i,t){i.uniform2iv(this.addr,t)}function B_(i,t){i.uniform3iv(this.addr,t)}function O_(i,t){i.uniform4iv(this.addr,t)}function z_(i,t){i.uniform1uiv(this.addr,t)}function k_(i,t){i.uniform2uiv(this.addr,t)}function H_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function V_(i,t,e){const n=this.cache,s=t.length,r=$o(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hd,r[o])}function W_(i,t,e){const n=this.cache,s=t.length,r=$o(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vd,r[o])}function X_(i,t,e){const n=this.cache,s=t.length,r=$o(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wd,r[o])}function Y_(i,t,e){const n=this.cache,s=t.length,r=$o(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gd,r[o])}function q_(i){switch(i){case 5126:return C_;case 35664:return R_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return B_;case 35669:case 35673:return O_;case 5125:return z_;case 36294:return k_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return Y_}}class $_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}}class Z_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}}class j_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ra=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function K_(i,t,e){const n=i.name,s=n.length;for(Ra.lastIndex=0;;){const r=Ra.exec(n),o=Ra.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ih(e,l===void 0?new $_(a,i,t):new Z_(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new j_(a),Ih(e,d)),e=d}}}class So{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);K_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Lh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const J_=37297;let Q_=0;function t1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Dh=new te;function e1(i){ae._getMatrix(Dh,ae.workingColorSpace,i);const t=`mat3( ${Dh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case qo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+t1(i.getShaderSource(t),o)}else return s}function n1(i,t){const e=e1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i1(i,t){let e;switch(t){case ud:e="Linear";break;case dd:e="Reinhard";break;case fd:e="Cineon";break;case dl:e="ACESFilmic";break;case pd:e="AgX";break;case md:e="Neutral";break;case Ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Kr=new U;function s1(){ae.getLuminanceCoefficients(Kr);const i=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function o1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fr(i){return i!==""}function Nh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(c1,h1)}const l1=new Map;function h1(i,t){let e=se[t];if(e===void 0){const n=l1.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xc(e)}const u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(u1,d1)}function d1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function f1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function p1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case zs:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function g1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hd:t="ENVMAP_BLENDING_MULTIPLY";break;case Ep:t="ENVMAP_BLENDING_MIX";break;case Tp:t="ENVMAP_BLENDING_ADD";break}return t}function _1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function v1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=f1(e),l=p1(e),h=m1(e),d=g1(e),u=_1(e),f=r1(e),g=o1(r),_=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(p=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?se.tonemapping_pars_fragment:"",e.toneMapping!==Si?i1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),s1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=Xc(o),o=Nh(o,e),o=Fh(o,e),a=Xc(a),a=Nh(a,e),a=Fh(a,e),o=Bh(o),a=Bh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+p+o,v=M+m+a,b=Lh(s,s.VERTEX_SHADER,x),S=Lh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,b),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_).trim(),L=s.getShaderInfoLog(b).trim(),F=s.getShaderInfoLog(S).trim();let X=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,S);else{const q=Uh(s,b,"vertex"),N=Uh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+q+`
`+N)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||F==="")&&(O=!1);O&&(C.diagnostics={runnable:X,programLog:P,vertexShader:{log:L,prefix:p},fragmentShader:{log:F,prefix:m}})}s.deleteShader(b),s.deleteShader(S),T=new So(s,_),y=a1(s,_)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,J_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=S,this}let M1=0;class x1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y1(t),e.set(t,n)),n}}class y1{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}}function w1(i,t,e,n,s,r,o){const a=new Ld,c=new x1,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,w,C,P,L){const F=P.fog,X=L.geometry,O=y.isMeshStandardMaterial?P.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),N=q&&q.mapping===Yo?q.image.height:null,j=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=et!==void 0?et.length:0;let pt=0;X.morphAttributes.position!==void 0&&(pt=1),X.morphAttributes.normal!==void 0&&(pt=2),X.morphAttributes.color!==void 0&&(pt=3);let ut,z,tt,ft;if(j){const me=Gn[j];ut=me.vertexShader,z=me.fragmentShader}else ut=y.vertexShader,z=y.fragmentShader,c.update(y),tt=c.getVertexShaderID(y),ft=c.getFragmentShaderID(y);const ct=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),St=L.isInstancedMesh===!0,Y=L.isBatchedMesh===!0,st=!!y.map,rt=!!y.matcap,Mt=!!q,D=!!y.aoMap,Lt=!!y.lightMap,bt=!!y.bumpMap,Tt=!!y.normalMap,wt=!!y.displacementMap,Ot=!!y.emissiveMap,xt=!!y.metalnessMap,I=!!y.roughnessMap,A=y.anisotropy>0,$=y.clearcoat>0,at=y.dispersion>0,lt=y.iridescence>0,ot=y.sheen>0,Bt=y.transmission>0,Ct=A&&!!y.anisotropyMap,Ut=$&&!!y.clearcoatMap,le=$&&!!y.clearcoatNormalMap,gt=$&&!!y.clearcoatRoughnessMap,Nt=lt&&!!y.iridescenceMap,Yt=lt&&!!y.iridescenceThicknessMap,$t=ot&&!!y.sheenColorMap,Ft=ot&&!!y.sheenRoughnessMap,oe=!!y.specularMap,ne=!!y.specularColorMap,we=!!y.specularIntensityMap,H=Bt&&!!y.transmissionMap,At=Bt&&!!y.thicknessMap,it=!!y.gradientMap,dt=!!y.alphaMap,It=y.alphaTest>0,Rt=!!y.alphaHash,Jt=!!y.extensions;let Re=Si;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Re=i.toneMapping);const nn={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:ut,fragmentShader:z,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:ft,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Y,batchingColor:Y&&L._colorsTexture!==null,instancing:St,instancingColor:St&&L.instanceColor!==null,instancingMorph:St&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ys,alphaToCoverage:!!y.alphaToCoverage,map:st,matcap:rt,envMap:Mt,envMapMode:Mt&&q.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:Lt,bumpMap:bt,normalMap:Tt,displacementMap:u&&wt,emissiveMap:Ot,normalMapObjectSpace:Tt&&y.normalMapType===Ip,normalMapTangentSpace:Tt&&y.normalMapType===Td,metalnessMap:xt,roughnessMap:I,anisotropy:A,anisotropyMap:Ct,clearcoat:$,clearcoatMap:Ut,clearcoatNormalMap:le,clearcoatRoughnessMap:gt,dispersion:at,iridescence:lt,iridescenceMap:Nt,iridescenceThicknessMap:Yt,sheen:ot,sheenColorMap:$t,sheenRoughnessMap:Ft,specularMap:oe,specularColorMap:ne,specularIntensityMap:we,transmission:Bt,transmissionMap:H,thicknessMap:At,gradientMap:it,opaque:y.transparent===!1&&y.blending===Ls&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:It,alphaHash:Rt,combine:y.combine,mapUv:st&&_(y.map.channel),aoMapUv:D&&_(y.aoMap.channel),lightMapUv:Lt&&_(y.lightMap.channel),bumpMapUv:bt&&_(y.bumpMap.channel),normalMapUv:Tt&&_(y.normalMap.channel),displacementMapUv:wt&&_(y.displacementMap.channel),emissiveMapUv:Ot&&_(y.emissiveMap.channel),metalnessMapUv:xt&&_(y.metalnessMap.channel),roughnessMapUv:I&&_(y.roughnessMap.channel),anisotropyMapUv:Ct&&_(y.anisotropyMap.channel),clearcoatMapUv:Ut&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(y.sheenRoughnessMap.channel),specularMapUv:oe&&_(y.specularMap.channel),specularColorMapUv:ne&&_(y.specularColorMap.channel),specularIntensityMapUv:we&&_(y.specularIntensityMap.channel),transmissionMapUv:H&&_(y.transmissionMap.channel),thicknessMapUv:At&&_(y.thicknessMap.channel),alphaMapUv:dt&&_(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Tt||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(st||dt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:pt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:st&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:Ot&&y.emissiveMap.isVideoTexture===!0&&ae.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Je,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Jt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&y.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return nn.vertexUv1s=l.has(1),nn.vertexUv2s=l.has(2),nn.vertexUv3s=l.has(3),l.clear(),nn}function m(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)w.push(C),w.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(w,y),x(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function M(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function x(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const w=g[y.type];let C;if(w){const P=Gn[w];C=yr.clone(P.uniforms)}else C=y.uniforms;return C}function b(y,w){let C;for(let P=0,L=h.length;P<L;P++){const F=h[P];if(F.cacheKey===w){C=F,++C.usedTimes;break}}return C===void 0&&(C=new v1(i,w,y,r),h.push(C)),C}function S(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function E(y){c.remove(y)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function S1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,_,p){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),t++,m}function a(d,u,f,g,_,p){const m=o(d,u,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(d,u,f,g,_,p){const m=o(d,u,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||b1),n.length>1&&n.sort(u||zh),s.length>1&&s.sort(u||zh)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function E1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new kh,i.set(n,[o])):s>=r.length?(o=new kh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function T1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new k};break;case"SpotLight":e={position:new U,direction:new U,color:new k,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new k,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new k,groundColor:new k};break;case"RectAreaLight":e={color:new k,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function A1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let C1=0;function R1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P1(i){const t=new T1,e=A1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new re,o=new re;function a(l){let h=0,d=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,M=0,x=0,v=0,b=0,S=0,E=0;l.sort(R1);for(let y=0,w=l.length;y<w;y++){const C=l[y],P=C.color,L=C.intensity,F=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*L,d+=P.g*L,u+=P.b*L;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],L);E++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,N=e.get(C);N.shadowIntensity=q.intensity,N.shadowBias=q.bias,N.shadowNormalBias=q.normalBias,N.shadowRadius=q.radius,N.shadowMapSize=q.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=O,f++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(P).multiplyScalar(L),O.distance=F,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[_]=O;const q=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,q.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=q.matrix,C.castShadow){const N=e.get(C);N.shadowIntensity=q.intensity,N.shadowBias=q.bias,N.shadowNormalBias=q.normalBias,N.shadowRadius=q.radius,N.shadowMapSize=q.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=X,v++}_++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(P).multiplyScalar(L),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=O,p++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const q=C.shadow,N=e.get(C);N.shadowIntensity=q.intensity,N.shadowBias=q.bias,N.shadowNormalBias=q.normalBias,N.shadowRadius=q.radius,N.shadowMapSize=q.mapSize,N.shadowCameraNear=q.camera.near,N.shadowCameraFar=q.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=O,g++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(L),O.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[m]=O,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==M||T.numPointShadows!==x||T.numSpotShadows!==v||T.numSpotMaps!==b||T.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=M,T.numPointShadows=x,T.numSpotShadows=v,T.numSpotMaps=b,T.numLightProbes=E,n.version=C1++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const x=l[m];if(x.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Hh(i){const t=new P1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function I1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hh(i),t.set(s,[a])):r>=o.length?(a=new Hh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class L1 extends Zs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class D1 extends Zs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`;function F1(i,t,e){let n=new xl;const s=new Xt,r=new Xt,o=new ve,a=new L1({depthPacking:Pp}),c=new D1,l={},h=e.maxTextureSize,d={[Ti]:an,[an]:Ti,[Je]:Je},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:U1,fragmentShader:N1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let m=this.type;this.render=function(S,E,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const y=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ri),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=m!==ti&&this.type===ti,F=m===ti&&this.type!==ti;for(let X=0,O=S.length;X<O;X++){const q=S[X],N=q.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const j=N.getFrameExtents();if(s.multiply(j),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,N.mapSize.y=r.y)),N.map===null||L===!0||F===!0){const ht=this.type!==ti?{minFilter:Sn,magFilter:Sn}:{};N.map!==null&&N.map.dispose(),N.map=new On(s.x,s.y,ht),N.map.texture.name=q.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const et=N.getViewportCount();for(let ht=0;ht<et;ht++){const pt=N.getViewport(ht);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),P.viewport(o),N.updateMatrices(q,ht),n=N.getFrustum(),v(E,T,N.camera,q,this.type)}N.isPointLightShadow!==!0&&this.type===ti&&M(N,T),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,w,C)};function M(S,E){const T=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new On(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,T,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,T,f,_,null)}function x(S,E,T,y){let w=null;const C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=T.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=w.uuid,L=E.uuid;let F=l[P];F===void 0&&(F={},l[P]=F);let X=F[L];X===void 0&&(X=w.clone(),F[L]=X,E.addEventListener("dispose",b)),w=X}if(w.visible=E.visible,w.wireframe=E.wireframe,y===ti?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:d[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const P=i.properties.get(w);P.light=T}return w}function v(S,E,T,y,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===ti)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const L=t.update(S),F=S.material;if(Array.isArray(F)){const X=L.groups;for(let O=0,q=X.length;O<q;O++){const N=X[O],j=F[N.materialIndex];if(j&&j.visible){const et=x(S,j,y,w);S.onBeforeShadow(i,S,E,T,L,et,N),i.renderBufferDirect(T,null,L,et,S,N),S.onAfterShadow(i,S,E,T,L,et,N)}}}else if(F.visible){const X=x(S,F,y,w);S.onBeforeShadow(i,S,E,T,L,X,null),i.renderBufferDirect(T,null,L,X,S,null),S.onAfterShadow(i,S,E,T,L,X,null)}}const P=S.children;for(let L=0,F=P.length;L<F;L++)v(P[L],E,T,y,w)}function b(S){S.target.removeEventListener("dispose",b);for(const T in l){const y=l[T],w=S.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const B1={[ac]:cc,[lc]:dc,[hc]:fc,[Bs]:uc,[cc]:ac,[dc]:lc,[fc]:hc,[uc]:Bs};function O1(i,t){function e(){let H=!1;const At=new ve;let it=null;const dt=new ve(0,0,0,0);return{setMask:function(It){it!==It&&!H&&(i.colorMask(It,It,It,It),it=It)},setLocked:function(It){H=It},setClear:function(It,Rt,Jt,Re,nn){nn===!0&&(It*=Re,Rt*=Re,Jt*=Re),At.set(It,Rt,Jt,Re),dt.equals(At)===!1&&(i.clearColor(It,Rt,Jt,Re),dt.copy(At))},reset:function(){H=!1,it=null,dt.set(-1,0,0,0)}}}function n(){let H=!1,At=!1,it=null,dt=null,It=null;return{setReversed:function(Rt){if(At!==Rt){const Jt=t.get("EXT_clip_control");At?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const Re=It;It=null,this.setClear(Re)}At=Rt},getReversed:function(){return At},setTest:function(Rt){Rt?ct(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Rt){it!==Rt&&!H&&(i.depthMask(Rt),it=Rt)},setFunc:function(Rt){if(At&&(Rt=B1[Rt]),dt!==Rt){switch(Rt){case ac:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Rt}},setLocked:function(Rt){H=Rt},setClear:function(Rt){It!==Rt&&(At&&(Rt=1-Rt),i.clearDepth(Rt),It=Rt)},reset:function(){H=!1,it=null,dt=null,It=null,At=!1}}}function s(){let H=!1,At=null,it=null,dt=null,It=null,Rt=null,Jt=null,Re=null,nn=null;return{setTest:function(me){H||(me?ct(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(me){At!==me&&!H&&(i.stencilMask(me),At=me)},setFunc:function(me,In,qn){(it!==me||dt!==In||It!==qn)&&(i.stencilFunc(me,In,qn),it=me,dt=In,It=qn)},setOp:function(me,In,qn){(Rt!==me||Jt!==In||Re!==qn)&&(i.stencilOp(me,In,qn),Rt=me,Jt=In,Re=qn)},setLocked:function(me){H=me},setClear:function(me){nn!==me&&(i.clearStencil(me),nn=me)},reset:function(){H=!1,At=null,it=null,dt=null,It=null,Rt=null,Jt=null,Re=null,nn=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,x=null,v=null,b=null,S=null,E=new k(0,0,0),T=0,y=!1,w=null,C=null,P=null,L=null,F=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=q>=1):N.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=q>=2);let j=null,et={};const ht=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),ut=new ve().fromArray(ht),z=new ve().fromArray(pt);function tt(H,At,it,dt){const It=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(H,Rt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<it;Jt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(At+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Rt}const ft={};ft[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(i.DEPTH_TEST),o.setFunc(Bs),bt(!1),Tt($l),ct(i.CULL_FACE),D(ri);function ct(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function yt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function St(H,At){return d[H]!==At?(i.bindFramebuffer(H,At),d[H]=At,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Y(H,At){let it=f,dt=!1;if(H){it=u.get(At),it===void 0&&(it=[],u.set(At,it));const It=H.textures;if(it.length!==It.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Jt=It.length;Rt<Jt;Rt++)it[Rt]=i.COLOR_ATTACHMENT0+Rt;it.length=It.length,dt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,dt=!0);dt&&i.drawBuffers(it)}function st(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const rt={[zi]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[lp]:i.FUNC_REVERSE_SUBTRACT};rt[hp]=i.MIN,rt[up]=i.MAX;const Mt={[dp]:i.ZERO,[fp]:i.ONE,[pp]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[xp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[Mp]:i.ONE_MINUS_DST_COLOR,[_p]:i.ONE_MINUS_DST_ALPHA,[yp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[Sp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function D(H,At,it,dt,It,Rt,Jt,Re,nn,me){if(H===ri){_===!0&&(yt(i.BLEND),_=!1);return}if(_===!1&&(ct(i.BLEND),_=!0),H!==ap){if(H!==p||me!==y){if((m!==zi||v!==zi)&&(i.blendEquation(i.FUNC_ADD),m=zi,v=zi),me)switch(H){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $e:i.blendFunc(i.ONE,i.ONE);break;case Do:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $e:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Do:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,x=null,b=null,S=null,E.set(0,0,0),T=0,p=H,y=me}return}It=It||At,Rt=Rt||it,Jt=Jt||dt,(At!==m||It!==v)&&(i.blendEquationSeparate(rt[At],rt[It]),m=At,v=It),(it!==M||dt!==x||Rt!==b||Jt!==S)&&(i.blendFuncSeparate(Mt[it],Mt[dt],Mt[Rt],Mt[Jt]),M=it,x=dt,b=Rt,S=Jt),(Re.equals(E)===!1||nn!==T)&&(i.blendColor(Re.r,Re.g,Re.b,nn),E.copy(Re),T=nn),p=H,y=!1}function Lt(H,At){H.side===Je?yt(i.CULL_FACE):ct(i.CULL_FACE);let it=H.side===an;At&&(it=!it),bt(it),H.blending===Ls&&H.transparent===!1?D(ri):D(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const dt=H.stencilWrite;a.setTest(dt),dt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ot(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(H){w!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),w=H)}function Tt(H){H!==rp?(ct(i.CULL_FACE),H!==C&&(H===$l?i.cullFace(i.BACK):H===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),C=H}function wt(H){H!==P&&(O&&i.lineWidth(H),P=H)}function Ot(H,At,it){H?(ct(i.POLYGON_OFFSET_FILL),(L!==At||F!==it)&&(i.polygonOffset(At,it),L=At,F=it)):yt(i.POLYGON_OFFSET_FILL)}function xt(H){H?ct(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function I(H){H===void 0&&(H=i.TEXTURE0+X-1),j!==H&&(i.activeTexture(H),j=H)}function A(H,At,it){it===void 0&&(j===null?it=i.TEXTURE0+X-1:it=j);let dt=et[it];dt===void 0&&(dt={type:void 0,texture:void 0},et[it]=dt),(dt.type!==H||dt.texture!==At)&&(j!==it&&(i.activeTexture(it),j=it),i.bindTexture(H,At||ft[H]),dt.type=H,dt.texture=At)}function $(){const H=et[j];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $t(H){ut.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ut.copy(H))}function Ft(H){z.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),z.copy(H))}function oe(H,At){let it=l.get(At);it===void 0&&(it=new WeakMap,l.set(At,it));let dt=it.get(H);dt===void 0&&(dt=i.getUniformBlockIndex(At,H.name),it.set(H,dt))}function ne(H,At){const dt=l.get(At).get(H);c.get(At)!==dt&&(i.uniformBlockBinding(At,dt,H.__bindingPointIndex),c.set(At,dt))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,et={},d={},u=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,x=null,v=null,b=null,S=null,E=new k(0,0,0),T=0,y=!1,w=null,C=null,P=null,L=null,F=null,ut.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:yt,bindFramebuffer:St,drawBuffers:Y,useProgram:st,setBlending:D,setMaterial:Lt,setFlipSided:bt,setCullFace:Tt,setLineWidth:wt,setPolygonOffset:Ot,setScissorTest:xt,activeTexture:I,bindTexture:A,unbindTexture:$,compressedTexImage2D:at,compressedTexImage3D:lt,texImage2D:Nt,texImage3D:Yt,updateUBOMapping:oe,uniformBlockBinding:ne,texStorage2D:le,texStorage3D:gt,texSubImage2D:ot,texSubImage3D:Bt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:$t,viewport:Ft,reset:we}}function Gh(i,t,e,n){const s=z1(n);switch(e){case xd:return i*t;case wd:return i*t;case Sd:return i*t*2;case gl:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case bd:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case yd:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case Mc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case Oc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ed:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z1(i){switch(i){case hi:case _d:return{byteLength:1,components:1};case xr:case vd:case oi:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Ki:case fl:case Wn:return{byteLength:4,components:1};case Md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function k1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):No("canvas")}function _(I,A,$){let at=1;const lt=xt(I);if((lt.width>$||lt.height>$)&&(at=$/Math.max(lt.width,lt.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ot=Math.floor(at*lt.width),Bt=Math.floor(at*lt.height);d===void 0&&(d=g(ot,Bt));const Ct=A?g(ot,Bt):d;return Ct.width=ot,Ct.height=Bt,Ct.getContext("2d").drawImage(I,0,0,ot,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+ot+"x"+Bt+")."),Ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,A,$,at,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot=A;if(A===i.RED&&($===i.FLOAT&&(ot=i.R32F),$===i.HALF_FLOAT&&(ot=i.R16F),$===i.UNSIGNED_BYTE&&(ot=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.R8UI),$===i.UNSIGNED_SHORT&&(ot=i.R16UI),$===i.UNSIGNED_INT&&(ot=i.R32UI),$===i.BYTE&&(ot=i.R8I),$===i.SHORT&&(ot=i.R16I),$===i.INT&&(ot=i.R32I)),A===i.RG&&($===i.FLOAT&&(ot=i.RG32F),$===i.HALF_FLOAT&&(ot=i.RG16F),$===i.UNSIGNED_BYTE&&(ot=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.RG8UI),$===i.UNSIGNED_SHORT&&(ot=i.RG16UI),$===i.UNSIGNED_INT&&(ot=i.RG32UI),$===i.BYTE&&(ot=i.RG8I),$===i.SHORT&&(ot=i.RG16I),$===i.INT&&(ot=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),$===i.UNSIGNED_INT&&(ot=i.RGB32UI),$===i.BYTE&&(ot=i.RGB8I),$===i.SHORT&&(ot=i.RGB16I),$===i.INT&&(ot=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),$===i.UNSIGNED_INT&&(ot=i.RGBA32UI),$===i.BYTE&&(ot=i.RGBA8I),$===i.SHORT&&(ot=i.RGBA16I),$===i.INT&&(ot=i.RGBA32I)),A===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),A===i.RGBA){const Bt=lt?qo:ae.getTransfer(at);$===i.FLOAT&&(ot=i.RGBA32F),$===i.HALF_FLOAT&&(ot=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ot=Bt===_e?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(I,A){let $;return I?A===null||A===Ki||A===ks?$=i.DEPTH24_STENCIL8:A===Wn?$=i.DEPTH32F_STENCIL8:A===xr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ki||A===ks?$=i.DEPTH_COMPONENT24:A===Wn?$=i.DEPTH_COMPONENT32F:A===xr&&($=i.DEPTH_COMPONENT16),$}function b(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){const A=I.target;A.removeEventListener("dispose",S),T(A),A.isVideoTexture&&h.delete(A)}function E(I){const A=I.target;A.removeEventListener("dispose",E),w(A)}function T(I){const A=n.get(I);if(A.__webglInit===void 0)return;const $=I.source,at=u.get($);if(at){const lt=at[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&y(I),Object.keys(at).length===0&&u.delete($)}n.remove(I)}function y(I){const A=n.get(I);i.deleteTexture(A.__webglTexture);const $=I.source,at=u.get($);delete at[A.__cacheKey],o.memory.textures--}function w(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(A.__webglFramebuffer[at]))for(let lt=0;lt<A.__webglFramebuffer[at].length;lt++)i.deleteFramebuffer(A.__webglFramebuffer[at][lt]);else i.deleteFramebuffer(A.__webglFramebuffer[at]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[at])}else{if(Array.isArray(A.__webglFramebuffer))for(let at=0;at<A.__webglFramebuffer.length;at++)i.deleteFramebuffer(A.__webglFramebuffer[at]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let at=0;at<A.__webglColorRenderbuffer.length;at++)A.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[at]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=I.textures;for(let at=0,lt=$.length;at<lt;at++){const ot=n.get($[at]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove($[at])}n.remove(I)}let C=0;function P(){C=0}function L(){const I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function F(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function X(I,A){const $=n.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){const at=I.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z($,I,A);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function O(I,A){const $=n.get(I);if(I.version>0&&$.__version!==I.version){z($,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function q(I,A){const $=n.get(I);if(I.version>0&&$.__version!==I.version){z($,I,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function N(I,A){const $=n.get(I);if(I.version>0&&$.__version!==I.version){tt($,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}const j={[Mr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},et={[Sn]:i.NEAREST,[Cp]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},ht={[Lp]:i.NEVER,[Op]:i.ALWAYS,[Dp]:i.LESS,[Ad]:i.LEQUAL,[Up]:i.EQUAL,[Bp]:i.GEQUAL,[Np]:i.GREATER,[Fp]:i.NOTEQUAL};function pt(I,A){if(A.type===Wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Vn||A.magFilter===ea||A.magFilter===Ir||A.magFilter===Wi||A.minFilter===Vn||A.minFilter===ea||A.minFilter===Ir||A.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==Ir&&A.minFilter!==Wi||A.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ut(I,A){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));const at=A.source;let lt=u.get(at);lt===void 0&&(lt={},u.set(at,lt));const ot=F(A);if(ot!==I.__cacheKey){lt[ot]===void 0&&(lt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),lt[ot].usedTimes++;const Bt=lt[I.__cacheKey];Bt!==void 0&&(lt[I.__cacheKey].usedTimes--,Bt.usedTimes===0&&y(A)),I.__cacheKey=ot,I.__webglTexture=lt[ot].texture}return $}function z(I,A,$){let at=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=i.TEXTURE_3D);const lt=ut(I,A),ot=A.source;e.bindTexture(at,I.__webglTexture,i.TEXTURE0+$);const Bt=n.get(ot);if(ot.version!==Bt.__version||lt===!0){e.activeTexture(i.TEXTURE0+$);const Ct=ae.getPrimaries(ae.workingColorSpace),Ut=A.colorSpace===ei?null:ae.getPrimaries(A.colorSpace),le=A.colorSpace===ei||Ct===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let gt=_(A.image,!1,s.maxTextureSize);gt=Ot(A,gt);const Nt=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type);let $t=x(A.internalFormat,Nt,Yt,A.colorSpace,A.isVideoTexture);pt(at,A);let Ft;const oe=A.mipmaps,ne=A.isVideoTexture!==!0,we=Bt.__version===void 0||lt===!0,H=ot.dataReady,At=b(A,gt);if(A.isDepthTexture)$t=v(A.format===Hs,A.type),we&&(ne?e.texStorage2D(i.TEXTURE_2D,1,$t,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,$t,gt.width,gt.height,0,Nt,Yt,null));else if(A.isDataTexture)if(oe.length>0){ne&&we&&e.texStorage2D(i.TEXTURE_2D,At,$t,oe[0].width,oe[0].height);for(let it=0,dt=oe.length;it<dt;it++)Ft=oe[it],ne?H&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ft.width,Ft.height,Nt,Yt,Ft.data):e.texImage2D(i.TEXTURE_2D,it,$t,Ft.width,Ft.height,0,Nt,Yt,Ft.data);A.generateMipmaps=!1}else ne?(we&&e.texStorage2D(i.TEXTURE_2D,At,$t,gt.width,gt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Nt,Yt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,$t,gt.width,gt.height,0,Nt,Yt,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ne&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,$t,oe[0].width,oe[0].height,gt.depth);for(let it=0,dt=oe.length;it<dt;it++)if(Ft=oe[it],A.format!==Bn)if(Nt!==null)if(ne){if(H)if(A.layerUpdates.size>0){const It=Gh(Ft.width,Ft.height,A.format,A.type);for(const Rt of A.layerUpdates){const Jt=Ft.data.subarray(Rt*It/Ft.data.BYTES_PER_ELEMENT,(Rt+1)*It/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Rt,Ft.width,Ft.height,1,Nt,Jt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Ft.width,Ft.height,gt.depth,Nt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,$t,Ft.width,Ft.height,gt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Ft.width,Ft.height,gt.depth,Nt,Yt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,$t,Ft.width,Ft.height,gt.depth,0,Nt,Yt,Ft.data)}else{ne&&we&&e.texStorage2D(i.TEXTURE_2D,At,$t,oe[0].width,oe[0].height);for(let it=0,dt=oe.length;it<dt;it++)Ft=oe[it],A.format!==Bn?Nt!==null?ne?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Ft.width,Ft.height,Nt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,it,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?H&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ft.width,Ft.height,Nt,Yt,Ft.data):e.texImage2D(i.TEXTURE_2D,it,$t,Ft.width,Ft.height,0,Nt,Yt,Ft.data)}else if(A.isDataArrayTexture)if(ne){if(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,$t,gt.width,gt.height,gt.depth),H)if(A.layerUpdates.size>0){const it=Gh(gt.width,gt.height,A.format,A.type);for(const dt of A.layerUpdates){const It=gt.data.subarray(dt*it/gt.data.BYTES_PER_ELEMENT,(dt+1)*it/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,gt.width,gt.height,1,Nt,Yt,It)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Yt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,gt.width,gt.height,gt.depth,0,Nt,Yt,gt.data);else if(A.isData3DTexture)ne?(we&&e.texStorage3D(i.TEXTURE_3D,At,$t,gt.width,gt.height,gt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Yt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,$t,gt.width,gt.height,gt.depth,0,Nt,Yt,gt.data);else if(A.isFramebufferTexture){if(we)if(ne)e.texStorage2D(i.TEXTURE_2D,At,$t,gt.width,gt.height);else{let it=gt.width,dt=gt.height;for(let It=0;It<At;It++)e.texImage2D(i.TEXTURE_2D,It,$t,it,dt,0,Nt,Yt,null),it>>=1,dt>>=1}}else if(oe.length>0){if(ne&&we){const it=xt(oe[0]);e.texStorage2D(i.TEXTURE_2D,At,$t,it.width,it.height)}for(let it=0,dt=oe.length;it<dt;it++)Ft=oe[it],ne?H&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Nt,Yt,Ft):e.texImage2D(i.TEXTURE_2D,it,$t,Nt,Yt,Ft);A.generateMipmaps=!1}else if(ne){if(we){const it=xt(gt);e.texStorage2D(i.TEXTURE_2D,At,$t,it.width,it.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Yt,gt)}else e.texImage2D(i.TEXTURE_2D,0,$t,Nt,Yt,gt);p(A)&&m(at),Bt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function tt(I,A,$){if(A.image.length!==6)return;const at=ut(I,A),lt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);const ot=n.get(lt);if(lt.version!==ot.__version||at===!0){e.activeTexture(i.TEXTURE0+$);const Bt=ae.getPrimaries(ae.workingColorSpace),Ct=A.colorSpace===ei?null:ae.getPrimaries(A.colorSpace),Ut=A.colorSpace===ei||Bt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const le=A.isCompressedTexture||A.image[0].isCompressedTexture,gt=A.image[0]&&A.image[0].isDataTexture,Nt=[];for(let dt=0;dt<6;dt++)!le&&!gt?Nt[dt]=_(A.image[dt],!0,s.maxCubemapSize):Nt[dt]=gt?A.image[dt].image:A.image[dt],Nt[dt]=Ot(A,Nt[dt]);const Yt=Nt[0],$t=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),oe=x(A.internalFormat,$t,Ft,A.colorSpace),ne=A.isVideoTexture!==!0,we=ot.__version===void 0||at===!0,H=lt.dataReady;let At=b(A,Yt);pt(i.TEXTURE_CUBE_MAP,A);let it;if(le){ne&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,oe,Yt.width,Yt.height);for(let dt=0;dt<6;dt++){it=Nt[dt].mipmaps;for(let It=0;It<it.length;It++){const Rt=it[It];A.format!==Bn?$t!==null?ne?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,0,0,Rt.width,Rt.height,$t,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,oe,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,0,0,Rt.width,Rt.height,$t,Ft,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,oe,Rt.width,Rt.height,0,$t,Ft,Rt.data)}}}else{if(it=A.mipmaps,ne&&we){it.length>0&&At++;const dt=xt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,oe,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(gt){ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Nt[dt].width,Nt[dt].height,$t,Ft,Nt[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,oe,Nt[dt].width,Nt[dt].height,0,$t,Ft,Nt[dt].data);for(let It=0;It<it.length;It++){const Jt=it[It].image[dt].image;ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,0,0,Jt.width,Jt.height,$t,Ft,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,oe,Jt.width,Jt.height,0,$t,Ft,Jt.data)}}else{ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$t,Ft,Nt[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,oe,$t,Ft,Nt[dt]);for(let It=0;It<it.length;It++){const Rt=it[It];ne?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,0,0,$t,Ft,Rt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,oe,$t,Ft,Rt.image[dt])}}}p(A)&&m(i.TEXTURE_CUBE_MAP),ot.__version=lt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ft(I,A,$,at,lt,ot){const Bt=r.convert($.format,$.colorSpace),Ct=r.convert($.type),Ut=x($.internalFormat,Bt,Ct,$.colorSpace),le=n.get(A),gt=n.get($);if(gt.__renderTarget=A,!le.__hasExternalTextures){const Nt=Math.max(1,A.width>>ot),Yt=Math.max(1,A.height>>ot);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,ot,Ut,Nt,Yt,A.depth,0,Bt,Ct,null):e.texImage2D(lt,ot,Ut,Nt,Yt,0,Bt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,lt,gt.__webglTexture,0,bt(A)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,lt,gt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(I,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){const at=A.depthTexture,lt=at&&at.isDepthTexture?at.type:null,ot=v(A.stencilBuffer,lt),Bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=bt(A);Tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,ot,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,I)}else{const at=A.textures;for(let lt=0;lt<at.length;lt++){const ot=at[lt],Bt=r.convert(ot.format,ot.colorSpace),Ct=r.convert(ot.type),Ut=x(ot.internalFormat,Bt,Ct,ot.colorSpace),le=bt(A);$&&Tt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Ut,A.width,A.height):Tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Ut,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(A.depthTexture);at.__renderTarget=A,(!at.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);const lt=at.__webglTexture,ot=bt(A);if(A.depthTexture.format===Ds)Tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(A.depthTexture.format===Hs)Tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function St(I){const A=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const at=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),at){const lt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,at.removeEventListener("dispose",lt)};at.addEventListener("dispose",lt),A.__depthDisposeCallback=lt}A.__boundDepthTexture=at}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");yt(A.__webglFramebuffer,I)}else if($){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]===void 0)A.__webglDepthbuffer[at]=i.createRenderbuffer(),ct(A.__webglDepthbuffer[at],I,!1);else{const lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ct(A.__webglDepthbuffer,I,!1);else{const at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(I,A,$){const at=n.get(I);A!==void 0&&ft(at.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&St(I)}function st(I){const A=I.texture,$=n.get(I),at=n.get(A);I.addEventListener("dispose",E);const lt=I.textures,ot=I.isWebGLCubeRenderTarget===!0,Bt=lt.length>1;if(Bt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=A.version,o.memory.textures++),ot){$.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Ct]=[];for(let Ut=0;Ut<A.mipmaps.length;Ut++)$.__webglFramebuffer[Ct][Ut]=i.createFramebuffer()}else $.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)$.__webglFramebuffer[Ct]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let Ct=0,Ut=lt.length;Ct<Ut;Ct++){const le=n.get(lt[Ct]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Tt(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Ct=0;Ct<lt.length;Ct++){const Ut=lt[Ct];$.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Ct]);const le=r.convert(Ut.format,Ut.colorSpace),gt=r.convert(Ut.type),Nt=x(Ut.internalFormat,le,gt,Ut.colorSpace,I.isXRRenderTarget===!0),Yt=bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Nt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,$.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ct($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),pt(i.TEXTURE_CUBE_MAP,A);for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ut=0;Ut<A.mipmaps.length;Ut++)ft($.__webglFramebuffer[Ct][Ut],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut);else ft($.__webglFramebuffer[Ct],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);p(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Ct=0,Ut=lt.length;Ct<Ut;Ct++){const le=lt[Ct],gt=n.get(le);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),pt(i.TEXTURE_2D,le),ft($.__webglFramebuffer,I,le,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,0),p(le)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,at.__webglTexture),pt(Ct,A),A.mipmaps&&A.mipmaps.length>0)for(let Ut=0;Ut<A.mipmaps.length;Ut++)ft($.__webglFramebuffer[Ut],I,A,i.COLOR_ATTACHMENT0,Ct,Ut);else ft($.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,Ct,0);p(A)&&m(Ct),e.unbindTexture()}I.depthBuffer&&St(I)}function rt(I){const A=I.textures;for(let $=0,at=A.length;$<at;$++){const lt=A[$];if(p(lt)){const ot=M(I),Bt=n.get(lt).__webglTexture;e.bindTexture(ot,Bt),m(ot),e.unbindTexture()}}}const Mt=[],D=[];function Lt(I){if(I.samples>0){if(Tt(I)===!1){const A=I.textures,$=I.width,at=I.height;let lt=i.COLOR_BUFFER_BIT;const ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(I),Ct=A.length>1;if(Ct)for(let Ut=0;Ut<A.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ut=0;Ut<A.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ut]);const le=n.get(A[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,$,at,0,0,$,at,lt,i.NEAREST),c===!0&&(Mt.length=0,D.length=0,Mt.push(i.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Mt.push(ot),D.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let Ut=0;Ut<A.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ut]);const le=n.get(A[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function bt(I){return Math.min(s.maxSamples,I.samples)}function Tt(I){const A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(I){const A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ot(I,A){const $=I.colorSpace,at=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Ys&&$!==ei&&(ae.getTransfer($)===_e?(at!==Bn||lt!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=X,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=N,this.rebindTextures=Y,this.setupRenderTarget=st,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Tt}function H1(i,t){function e(n,s=ei){let r;const o=ae.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Md)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return i.BYTE;if(n===vd)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===xd)return i.ALPHA;if(n===yd)return i.RGB;if(n===Bn)return i.RGBA;if(n===wd)return i.LUMINANCE;if(n===Sd)return i.LUMINANCE_ALPHA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===bd)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===vo||n===Mo||n===xo||n===yo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===Mc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===wc||n===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===wc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===Ec||n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Oc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ed||n===kc||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class G1 extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ke extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V1={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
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

}`;class Y1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qe({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q1 extends qs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=new Y1,p=e.getContextAttributes();let m=null,M=null;const x=[],v=[],b=new Xt;let S=null;const E=new xn;E.viewport=new ve;const T=new xn;T.viewport=new ve;const y=[E,T],w=new G1;let C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let tt=x[z];return tt===void 0&&(tt=new Pa,x[z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(z){let tt=x[z];return tt===void 0&&(tt=new Pa,x[z]=tt),tt.getGripSpace()},this.getHand=function(z){let tt=x[z];return tt===void 0&&(tt=new Pa,x[z]=tt),tt.getHandSpace()};function L(z){const tt=v.indexOf(z.inputSource);if(tt===-1)return;const ft=x[tt];ft!==void 0&&(ft.update(z.inputSource,z.frame,l||o),ft.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let z=0;z<x.length;z++){const tt=v[z];tt!==null&&(v[z]=null,x[z].disconnect(tt))}C=null,P=null,_.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,M=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){const tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new On(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let tt=null,ft=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?Hs:Ds,ft=p.stencil?ks:Ki);const yt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new On(u.textureWidth,u.textureHeight,{format:Bn,type:hi,depthTexture:new kd(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(z){for(let tt=0;tt<z.removed.length;tt++){const ft=z.removed[tt],ct=v.indexOf(ft);ct>=0&&(v[ct]=null,x[ct].disconnect(ft))}for(let tt=0;tt<z.added.length;tt++){const ft=z.added[tt];let ct=v.indexOf(ft);if(ct===-1){for(let St=0;St<x.length;St++)if(St>=v.length){v.push(ft),ct=St;break}else if(v[St]===null){v[St]=ft,ct=St;break}if(ct===-1)break}const yt=x[ct];yt&&yt.connect(ft)}}const O=new U,q=new U;function N(z,tt,ft){O.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(ft.matrixWorld);const ct=O.distanceTo(q),yt=tt.projectionMatrix.elements,St=ft.projectionMatrix.elements,Y=yt[14]/(yt[10]-1),st=yt[14]/(yt[10]+1),rt=(yt[9]+1)/yt[5],Mt=(yt[9]-1)/yt[5],D=(yt[8]-1)/yt[0],Lt=(St[8]+1)/St[0],bt=Y*D,Tt=Y*Lt,wt=ct/(-D+Lt),Ot=wt*-D;if(tt.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ot),z.translateZ(wt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),yt[10]===-1)z.projectionMatrix.copy(tt.projectionMatrix),z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const xt=Y+wt,I=st+wt,A=bt-Ot,$=Tt+(ct-Ot),at=rt*st/I*xt,lt=Mt*st/I*xt;z.projectionMatrix.makePerspective(A,$,at,lt,xt,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function j(z,tt){tt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(tt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let tt=z.near,ft=z.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),w.near=T.near=E.near=tt,w.far=T.far=E.far=ft,(C!==w.near||P!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,P=w.far),E.layers.mask=z.layers.mask|2,T.layers.mask=z.layers.mask|4,w.layers.mask=E.layers.mask|T.layers.mask;const ct=z.parent,yt=w.cameras;j(w,ct);for(let St=0;St<yt.length;St++)j(yt[St],ct);yt.length===2?N(w,E,T):w.projectionMatrix.copy(E.projectionMatrix),et(z,w,ct)};function et(z,tt,ft){ft===null?z.matrix.copy(tt.matrixWorld):(z.matrix.copy(ft.matrixWorld),z.matrix.invert(),z.matrix.multiply(tt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(tt.projectionMatrix),z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let ht=null;function pt(z,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ct=!1;ft.length!==w.cameras.length&&(w.cameras.length=0,ct=!0);for(let St=0;St<ft.length;St++){const Y=ft[St];let st=null;if(f!==null)st=f.getViewport(Y);else{const Mt=d.getViewSubImage(u,Y);st=Mt.viewport,St===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,u.ignoreDepthValues?void 0:Mt.depthStencilTexture),t.setRenderTarget(M))}let rt=y[St];rt===void 0&&(rt=new xn,rt.layers.enable(St),rt.viewport=new ve,y[St]=rt),rt.matrix.fromArray(Y.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Y.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),St===0&&(w.matrix.copy(rt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ct===!0&&w.cameras.push(rt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const St=d.getDepthInformation(ft[0]);St&&St.isValid&&St.texture&&_.init(t,St,s.renderState)}}for(let ft=0;ft<x.length;ft++){const ct=v[ft],yt=x[ft];ct!==null&&yt!==void 0&&yt.update(ct,tt,l||o)}ht&&ht(z,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const ut=new zd;ut.setAnimationLoop(pt),this.setAnimationLoop=function(z){ht=z},this.dispose=function(){}}}const Ni=new En,$1=new re;function Z1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===an&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===an&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),x=M.envMap,v=M.envMapRotation;x&&(p.envMap.value=x,Ni.copy(v),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(Ni)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function l(M,x){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",p));const b=x.program;n.updateUBOMapping(M,b);const S=t.render.frame;r[M.id]!==S&&(u(M),r[M.id]=S)}function h(M){const x=d();M.__bindingPointIndex=x;const v=i.createBuffer(),b=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=s[M.id],v=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,E=v.length;S<E;S++){const T=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,w=T.length;y<w;y++){const C=T[y];if(f(C,S,y,b)===!0){const P=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let X=0;X<L.length;X++){const O=L[X],q=_(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,P+F,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,v,b){const S=M.value,E=x+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{const T=b[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return b[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(M){const x=M.uniforms;let v=0;const b=16;for(let E=0,T=x.length;E<T;E++){const y=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,C=y.length;w<C;w++){const P=y[w],L=Array.isArray(P.value)?P.value:[P.value];for(let F=0,X=L.length;F<X;F++){const O=L[F],q=_(O),N=v%b,j=N%q.boundary,et=N+j;v+=j,et!==0&&b-et<q.storage&&(v+=b-et),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=q.storage}}}const S=v%b;return S>0&&(v+=b-S),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function p(M){const x=M.target;x.removeEventListener("dispose",p);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class K1{constructor(t={}){const{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=Si,this.toneMappingExposure=1;const v=this;let b=!1,S=0,E=0,T=null,y=-1,w=null;const C=new ve,P=new ve;let L=null;const F=new k(0);let X=0,O=e.width,q=e.height,N=1,j=null,et=null;const ht=new ve(0,0,O,q),pt=new ve(0,0,O,q);let ut=!1;const z=new xl;let tt=!1,ft=!1;const ct=new re,yt=new re,St=new U,Y=new ve,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Mt(){return T===null?N:1}let D=n;function Lt(R,V){return e.getContext(R,V)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ul}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),D===null){const V="webgl2";if(D=Lt(V,R),D===null)throw Lt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let bt,Tt,wt,Ot,xt,I,A,$,at,lt,ot,Bt,Ct,Ut,le,gt,Nt,Yt,$t,Ft,oe,ne,we,H;function At(){bt=new n_(D),bt.init(),ne=new H1(D,bt),Tt=new jg(D,bt,t,ne),wt=new O1(D,bt),Tt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Ot=new r_(D),xt=new S1,I=new k1(D,bt,wt,xt,Tt,ne,Ot),A=new Jg(v),$=new e_(v),at=new d0(D),we=new $g(D,at),lt=new i_(D,at,Ot,we),ot=new a_(D,lt,at,Ot),$t=new o_(D,Tt,I),gt=new Kg(xt),Bt=new w1(v,A,$,bt,Tt,we,gt),Ct=new Z1(v,xt),Ut=new E1,le=new I1(bt),Yt=new qg(v,A,$,wt,ot,f,c),Nt=new F1(v,ot,Tt),H=new j1(D,Ot,Tt,wt),Ft=new Zg(D,bt,Ot),oe=new s_(D,bt,Ot),Ot.programs=Bt.programs,v.capabilities=Tt,v.extensions=bt,v.properties=xt,v.renderLists=Ut,v.shadowMap=Nt,v.state=wt,v.info=Ot}At();const it=new q1(v,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(O,q,!1))},this.getSize=function(R){return R.set(O,q)},this.setSize=function(R,V,K=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,q=V,e.width=Math.floor(R*N),e.height=Math.floor(V*N),K===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(O*N,q*N).floor()},this.setDrawingBufferSize=function(R,V,K){O=R,q=V,N=K,e.width=Math.floor(R*K),e.height=Math.floor(V*K),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,V,K,J){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,V,K,J),wt.viewport(C.copy(ht).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,V,K,J){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,V,K,J),wt.scissor(P.copy(pt).multiplyScalar(N).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(R){wt.setScissorTest(ut=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,V=!0,K=!0){let J=0;if(R){let W=!1;if(T!==null){const vt=T.texture.format;W=vt===Ml||vt===vl||vt===_l}if(W){const vt=T.texture.type,Pt=vt===hi||vt===Ki||vt===xr||vt===ks||vt===pl||vt===ml,zt=Yt.getClearColor(),kt=Yt.getClearAlpha(),jt=zt.r,Qt=zt.g,Ht=zt.b;Pt?(g[0]=jt,g[1]=Qt,g[2]=Ht,g[3]=kt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=jt,_[1]=Qt,_[2]=Ht,_[3]=kt,D.clearBufferiv(D.COLOR,0,_))}else J|=D.COLOR_BUFFER_BIT}V&&(J|=D.DEPTH_BUFFER_BIT),K&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Ut.dispose(),le.dispose(),xt.dispose(),A.dispose(),$.dispose(),ot.dispose(),we.dispose(),H.dispose(),Bt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Dl),it.removeEventListener("sessionend",Ul),Ri.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=Ot.autoReset,V=Nt.enabled,K=Nt.autoUpdate,J=Nt.needsUpdate,W=Nt.type;At(),Ot.autoReset=R,Nt.enabled=V,Nt.autoUpdate=K,Nt.needsUpdate=J,Nt.type=W}function Rt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Jt(R){const V=R.target;V.removeEventListener("dispose",Jt),Re(V)}function Re(R){nn(R),xt.remove(R)}function nn(R){const V=xt.get(R).programs;V!==void 0&&(V.forEach(function(K){Bt.releaseProgram(K)}),R.isShaderMaterial&&Bt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,K,J,W,vt){V===null&&(V=st);const Pt=W.isMesh&&W.matrixWorld.determinant()<0,zt=pf(R,V,K,J,W);wt.setMaterial(J,Pt);let kt=K.index,jt=1;if(J.wireframe===!0){if(kt=lt.getWireframeAttribute(K),kt===void 0)return;jt=2}const Qt=K.drawRange,Ht=K.attributes.position;let he=Qt.start*jt,Se=(Qt.start+Qt.count)*jt;vt!==null&&(he=Math.max(he,vt.start*jt),Se=Math.min(Se,(vt.start+vt.count)*jt)),kt!==null?(he=Math.max(he,0),Se=Math.min(Se,kt.count)):Ht!=null&&(he=Math.max(he,0),Se=Math.min(Se,Ht.count));const be=Se-he;if(be<0||be===1/0)return;we.setup(W,J,zt,K,kt);let dn,de=Ft;if(kt!==null&&(dn=at.get(kt),de=oe,de.setIndex(dn)),W.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*Mt()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(W.isLine){let Gt=J.linewidth;Gt===void 0&&(Gt=1),wt.setLineWidth(Gt*Mt()),W.isLineSegments?de.setMode(D.LINES):W.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else W.isPoints?de.setMode(D.POINTS):W.isSprite&&de.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)de.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Gt=W._multiDrawStarts,$n=W._multiDrawCounts,fe=W._multiDrawCount,Ln=kt?at.get(kt).bytesPerElement:1,rs=xt.get(J).currentProgram.getUniforms();for(let gn=0;gn<fe;gn++)rs.setValue(D,"_gl_DrawID",gn),de.render(Gt[gn]/Ln,$n[gn])}else if(W.isInstancedMesh)de.renderInstances(he,be,W.count);else if(K.isInstancedBufferGeometry){const Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,$n=Math.min(K.instanceCount,Gt);de.renderInstances(he,be,$n)}else de.render(he,be)};function me(R,V,K){R.transparent===!0&&R.side===Je&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,Rr(R,V,K),R.side=Ti,R.needsUpdate=!0,Rr(R,V,K),R.side=Je):Rr(R,V,K)}this.compile=function(R,V,K=null){K===null&&(K=R),m=le.get(K),m.init(V),x.push(m),K.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),R!==K&&R.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const J=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const vt=W.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){const zt=vt[Pt];me(zt,K,W),J.add(zt)}else me(vt,K,W),J.add(vt)}),x.pop(),m=null,J},this.compileAsync=function(R,V,K=null){const J=this.compile(R,V,K);return new Promise(W=>{function vt(){if(J.forEach(function(Pt){xt.get(Pt).currentProgram.isReady()&&J.delete(Pt)}),J.size===0){W(R);return}setTimeout(vt,10)}bt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let In=null;function qn(R){In&&In(R)}function Dl(){Ri.stop()}function Ul(){Ri.start()}const Ri=new zd;Ri.setAnimationLoop(qn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(R){In=R,it.setAnimationLoop(R),R===null?Ri.stop():Ri.start()},it.addEventListener("sessionstart",Dl),it.addEventListener("sessionend",Ul),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(V),V=it.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,V,T),m=le.get(R,x.length),m.init(V),x.push(m),yt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z.setFromProjectionMatrix(yt),ft=this.localClippingEnabled,tt=gt.init(this.clippingPlanes,ft),p=Ut.get(R,M.length),p.init(),M.push(p),it.enabled===!0&&it.isPresenting===!0){const vt=v.xr.getDepthSensingMesh();vt!==null&&Ko(vt,V,-1/0,v.sortObjects)}Ko(R,V,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(j,et),rt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,rt&&Yt.addToRenderList(p,R),this.info.render.frame++,tt===!0&&gt.beginShadows();const K=m.state.shadowsArray;Nt.render(K,R,V),tt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=p.opaque,W=p.transmissive;if(m.setupLights(),V.isArrayCamera){const vt=V.cameras;if(W.length>0)for(let Pt=0,zt=vt.length;Pt<zt;Pt++){const kt=vt[Pt];Fl(J,W,R,kt)}rt&&Yt.render(R);for(let Pt=0,zt=vt.length;Pt<zt;Pt++){const kt=vt[Pt];Nl(p,R,kt,kt.viewport)}}else W.length>0&&Fl(J,W,R,V),rt&&Yt.render(R),Nl(p,R,V);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,V),we.resetDefaultState(),y=-1,w=null,x.pop(),x.length>0?(m=x[x.length-1],tt===!0&&gt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Ko(R,V,K,J){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||z.intersectsSprite(R)){J&&Y.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);const Pt=ot.update(R),zt=R.material;zt.visible&&p.push(R,Pt,zt,K,Y.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||z.intersectsObject(R))){const Pt=ot.update(R),zt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Y.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Y.copy(Pt.boundingSphere.center)),Y.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(zt)){const kt=Pt.groups;for(let jt=0,Qt=kt.length;jt<Qt;jt++){const Ht=kt[jt],he=zt[Ht.materialIndex];he&&he.visible&&p.push(R,Pt,he,K,Y.z,Ht)}}else zt.visible&&p.push(R,Pt,zt,K,Y.z,null)}}const vt=R.children;for(let Pt=0,zt=vt.length;Pt<zt;Pt++)Ko(vt[Pt],V,K,J)}function Nl(R,V,K,J){const W=R.opaque,vt=R.transmissive,Pt=R.transparent;m.setupLightsView(K),tt===!0&&gt.setGlobalState(v.clippingPlanes,K),J&&wt.viewport(C.copy(J)),W.length>0&&Cr(W,V,K),vt.length>0&&Cr(vt,V,K),Pt.length>0&&Cr(Pt,V,K),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Fl(R,V,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new On(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?oi:hi,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const vt=m.state.transmissionRenderTarget[J.id],Pt=J.viewport||C;vt.setSize(Pt.z,Pt.w);const zt=v.getRenderTarget();v.setRenderTarget(vt),v.getClearColor(F),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Yt.render(K);const kt=v.toneMapping;v.toneMapping=Si;const jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),tt===!0&&gt.setGlobalState(v.clippingPlanes,J),Cr(R,K,J),I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ht=0,he=V.length;Ht<he;Ht++){const Se=V[Ht],be=Se.object,dn=Se.geometry,de=Se.material,Gt=Se.group;if(de.side===Je&&be.layers.test(J.layers)){const $n=de.side;de.side=an,de.needsUpdate=!0,Bl(be,K,J,dn,de,Gt),de.side=$n,de.needsUpdate=!0,Qt=!0}}Qt===!0&&(I.updateMultisampleRenderTarget(vt),I.updateRenderTargetMipmap(vt))}v.setRenderTarget(zt),v.setClearColor(F,X),jt!==void 0&&(J.viewport=jt),v.toneMapping=kt}function Cr(R,V,K){const J=V.isScene===!0?V.overrideMaterial:null;for(let W=0,vt=R.length;W<vt;W++){const Pt=R[W],zt=Pt.object,kt=Pt.geometry,jt=J===null?Pt.material:J,Qt=Pt.group;zt.layers.test(K.layers)&&Bl(zt,V,K,kt,jt,Qt)}}function Bl(R,V,K,J,W,vt){R.onBeforeRender(v,V,K,J,W,vt),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,V,K,J,R,vt),W.transparent===!0&&W.side===Je&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,v.renderBufferDirect(K,V,J,W,R,vt),W.side=Ti,W.needsUpdate=!0,v.renderBufferDirect(K,V,J,W,R,vt),W.side=Je):v.renderBufferDirect(K,V,J,W,R,vt),R.onAfterRender(v,V,K,J,W,vt)}function Rr(R,V,K){V.isScene!==!0&&(V=st);const J=xt.get(R),W=m.state.lights,vt=m.state.shadowsArray,Pt=W.state.version,zt=Bt.getParameters(R,W.state,vt,V,K),kt=Bt.getProgramCacheKey(zt);let jt=J.programs;J.environment=R.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(R.isMeshStandardMaterial?$:A).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",Jt),jt=new Map,J.programs=jt);let Qt=jt.get(kt);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===Pt)return zl(R,zt),Qt}else zt.uniforms=Bt.getUniforms(R),R.onBeforeCompile(zt,v),Qt=Bt.acquireProgram(zt,kt),jt.set(kt,Qt),J.uniforms=zt.uniforms;const Ht=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),zl(R,zt),J.needsLights=gf(R),J.lightsStateVersion=Pt,J.needsLights&&(Ht.ambientLightColor.value=W.state.ambient,Ht.lightProbe.value=W.state.probe,Ht.directionalLights.value=W.state.directional,Ht.directionalLightShadows.value=W.state.directionalShadow,Ht.spotLights.value=W.state.spot,Ht.spotLightShadows.value=W.state.spotShadow,Ht.rectAreaLights.value=W.state.rectArea,Ht.ltc_1.value=W.state.rectAreaLTC1,Ht.ltc_2.value=W.state.rectAreaLTC2,Ht.pointLights.value=W.state.point,Ht.pointLightShadows.value=W.state.pointShadow,Ht.hemisphereLights.value=W.state.hemi,Ht.directionalShadowMap.value=W.state.directionalShadowMap,Ht.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ht.spotShadowMap.value=W.state.spotShadowMap,Ht.spotLightMatrix.value=W.state.spotLightMatrix,Ht.spotLightMap.value=W.state.spotLightMap,Ht.pointShadowMap.value=W.state.pointShadowMap,Ht.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Qt,J.uniformsList=null,Qt}function Ol(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=So.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function zl(R,V){const K=xt.get(R);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function pf(R,V,K,J,W){V.isScene!==!0&&(V=st),I.resetTextureUnits();const vt=V.fog,Pt=J.isMeshStandardMaterial?V.environment:null,zt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ys,kt=(J.isMeshStandardMaterial?$:A).get(J.envMap||Pt),jt=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qt=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!K.morphAttributes.position,he=!!K.morphAttributes.normal,Se=!!K.morphAttributes.color;let be=Si;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(be=v.toneMapping);const dn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,de=dn!==void 0?dn.length:0,Gt=xt.get(J),$n=m.state.lights;if(tt===!0&&(ft===!0||R!==w)){const Tn=R===w&&J.id===y;gt.setState(J,R,Tn)}let fe=!1;J.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==$n.state.version||Gt.outputColorSpace!==zt||W.isBatchedMesh&&Gt.batching===!1||!W.isBatchedMesh&&Gt.batching===!0||W.isBatchedMesh&&Gt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Gt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Gt.instancing===!1||!W.isInstancedMesh&&Gt.instancing===!0||W.isSkinnedMesh&&Gt.skinning===!1||!W.isSkinnedMesh&&Gt.skinning===!0||W.isInstancedMesh&&Gt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Gt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Gt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Gt.instancingMorph===!1&&W.morphTexture!==null||Gt.envMap!==kt||J.fog===!0&&Gt.fog!==vt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==gt.numPlanes||Gt.numIntersection!==gt.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==Qt||Gt.morphTargets!==Ht||Gt.morphNormals!==he||Gt.morphColors!==Se||Gt.toneMapping!==be||Gt.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Gt.__version=J.version);let Ln=Gt.currentProgram;fe===!0&&(Ln=Rr(J,V,W));let rs=!1,gn=!1,Qs=!1;const Ee=Ln.getUniforms(),Hn=Gt.uniforms;if(wt.useProgram(Ln.program)&&(rs=!0,gn=!0,Qs=!0),J.id!==y&&(y=J.id,gn=!0),rs||w!==R){wt.buffers.depth.getReversed()?(ct.copy(R.projectionMatrix),Gp(ct),Vp(ct),Ee.setValue(D,"projectionMatrix",ct)):Ee.setValue(D,"projectionMatrix",R.projectionMatrix),Ee.setValue(D,"viewMatrix",R.matrixWorldInverse);const fi=Ee.map.cameraPosition;fi!==void 0&&fi.setValue(D,St.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&Ee.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ee.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,gn=!0,Qs=!0)}if(W.isSkinnedMesh){Ee.setOptional(D,W,"bindMatrix"),Ee.setOptional(D,W,"bindMatrixInverse");const Tn=W.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ee.setValue(D,"boneTexture",Tn.boneTexture,I))}W.isBatchedMesh&&(Ee.setOptional(D,W,"batchingTexture"),Ee.setValue(D,"batchingTexture",W._matricesTexture,I),Ee.setOptional(D,W,"batchingIdTexture"),Ee.setValue(D,"batchingIdTexture",W._indirectTexture,I),Ee.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&Ee.setValue(D,"batchingColorTexture",W._colorsTexture,I));const tr=K.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0)&&$t.update(W,K,Ln),(gn||Gt.receiveShadow!==W.receiveShadow)&&(Gt.receiveShadow=W.receiveShadow,Ee.setValue(D,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Hn.envMap.value=kt,Hn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Hn.envMapIntensity.value=V.environmentIntensity),gn&&(Ee.setValue(D,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&mf(Hn,Qs),vt&&J.fog===!0&&Ct.refreshFogUniforms(Hn,vt),Ct.refreshMaterialUniforms(Hn,J,N,q,m.state.transmissionRenderTarget[R.id]),So.upload(D,Ol(Gt),Hn,I)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(So.upload(D,Ol(Gt),Hn,I),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ee.setValue(D,"center",W.center),Ee.setValue(D,"modelViewMatrix",W.modelViewMatrix),Ee.setValue(D,"normalMatrix",W.normalMatrix),Ee.setValue(D,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Tn=J.uniformsGroups;for(let fi=0,pi=Tn.length;fi<pi;fi++){const kl=Tn[fi];H.update(kl,Ln),H.bind(kl,Ln)}}return Ln}function mf(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function gf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,V,K){xt.get(R.texture).__webglTexture=V,xt.get(R.depthTexture).__webglTexture=K;const J=xt.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const K=xt.get(R);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,K=0){T=R,S=V,E=K;let J=!0,W=null,vt=!1,Pt=!1;if(R){const kt=xt.get(R);if(kt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(kt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(kt.__hasExternalTextures)I.rebindTextures(R,xt.get(R.texture).__webglTexture,xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ht=R.depthTexture;if(kt.__boundDepthTexture!==Ht){if(Ht!==null&&xt.has(Ht)&&(R.width!==Ht.image.width||R.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Pt=!0);const Qt=xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[V])?W=Qt[V][K]:W=Qt[V],vt=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?W=xt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?W=Qt[K]:W=Qt,C.copy(R.viewport),P.copy(R.scissor),L=R.scissorTest}else C.copy(ht).multiplyScalar(N).floor(),P.copy(pt).multiplyScalar(N).floor(),L=ut;if(wt.bindFramebuffer(D.FRAMEBUFFER,W)&&J&&wt.drawBuffers(R,W),wt.viewport(C),wt.scissor(P),wt.setScissorTest(L),vt){const kt=xt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,kt.__webglTexture,K)}else if(Pt){const kt=xt.get(R.texture),jt=V||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,K||0,jt)}y=-1},this.readRenderTargetPixels=function(R,V,K,J,W,vt,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){wt.bindFramebuffer(D.FRAMEBUFFER,zt);try{const kt=R.texture,jt=kt.format,Qt=kt.type;if(!Tt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-J&&K>=0&&K<=R.height-W&&D.readPixels(V,K,J,W,ne.convert(jt),ne.convert(Qt),vt)}finally{const kt=T!==null?xt.get(T).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,V,K,J,W,vt,Pt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){const kt=R.texture,jt=kt.format,Qt=kt.type;if(!Tt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-J&&K>=0&&K<=R.height-W){wt.bindFramebuffer(D.FRAMEBUFFER,zt);const Ht=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ht),D.bufferData(D.PIXEL_PACK_BUFFER,vt.byteLength,D.STREAM_READ),D.readPixels(V,K,J,W,ne.convert(jt),ne.convert(Qt),0);const he=T!==null?xt.get(T).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,he);const Se=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hp(D,Se,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ht),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,vt),D.deleteBuffer(Ht),D.deleteSync(Se),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,K=0){R.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const J=Math.pow(2,-K),W=Math.floor(R.image.width*J),vt=Math.floor(R.image.height*J),Pt=V!==null?V.x:0,zt=V!==null?V.y:0;I.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Pt,zt,W,vt),wt.unbindTexture()},this.copyTextureToTexture=function(R,V,K=null,J=null,W=0){R.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],V=arguments[2],W=arguments[3]||0,K=null);let vt,Pt,zt,kt,jt,Qt,Ht,he,Se;const be=R.isCompressedTexture?R.mipmaps[W]:R.image;K!==null?(vt=K.max.x-K.min.x,Pt=K.max.y-K.min.y,zt=K.isBox3?K.max.z-K.min.z:1,kt=K.min.x,jt=K.min.y,Qt=K.isBox3?K.min.z:0):(vt=be.width,Pt=be.height,zt=be.depth||1,kt=0,jt=0,Qt=0),J!==null?(Ht=J.x,he=J.y,Se=J.z):(Ht=0,he=0,Se=0);const dn=ne.convert(V.format),de=ne.convert(V.type);let Gt;V.isData3DTexture?(I.setTexture3D(V,0),Gt=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),Gt=D.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),Gt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const $n=D.getParameter(D.UNPACK_ROW_LENGTH),fe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ln=D.getParameter(D.UNPACK_SKIP_PIXELS),rs=D.getParameter(D.UNPACK_SKIP_ROWS),gn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qt);const Qs=R.isDataArrayTexture||R.isData3DTexture,Ee=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Hn=xt.get(R),tr=xt.get(V),Tn=xt.get(Hn.__renderTarget),fi=xt.get(tr.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,Tn.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<zt;pi++)Qs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xt.get(R).__webglTexture,W,Qt+pi),R.isDepthTexture?(Ee&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xt.get(V).__webglTexture,W,Se+pi),D.blitFramebuffer(kt,jt,vt,Pt,Ht,he,vt,Pt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ee?D.copyTexSubImage3D(Gt,W,Ht,he,Se+pi,kt,jt,vt,Pt):D.copyTexSubImage2D(Gt,W,Ht,he,Se+pi,kt,jt,vt,Pt);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ee?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Gt,W,Ht,he,Se,vt,Pt,zt,dn,de,be.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Gt,W,Ht,he,Se,vt,Pt,zt,dn,be.data):D.texSubImage3D(Gt,W,Ht,he,Se,vt,Pt,zt,dn,de,be):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,W,Ht,he,vt,Pt,dn,de,be.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,W,Ht,he,be.width,be.height,dn,be.data):D.texSubImage2D(D.TEXTURE_2D,W,Ht,he,vt,Pt,dn,de,be);D.pixelStorei(D.UNPACK_ROW_LENGTH,$n),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ln),D.pixelStorei(D.UNPACK_SKIP_ROWS,rs),D.pixelStorei(D.UNPACK_SKIP_IMAGES,gn),W===0&&V.generateMipmaps&&D.generateMipmap(Gt),wt.unbindTexture()},this.copyTextureToTexture3D=function(R,V,K=null,J=null,W=0){return R.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,R=arguments[2],V=arguments[3],W=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,K,J,W)},this.initRenderTarget=function(R){xt.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,wt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Sl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new k(t),this.density=e}clone(){return new Sl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xd extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class J1 extends cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Sn,h=Sn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zn extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new re,Vh=new re,Jr=[],Wh=new is,Q1=new re,or=new Dt,ar=new $s;class Yn extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Wh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Wh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),ar.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Vh.multiplyMatrices(n,xs),or.matrixWorld=Vh,or.raycast(t,Jr);for(let o=0,a=Jr.length;o<a;o++){const c=Jr[o];c.instanceId=r,c.object=this,e.push(c)}Jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new J1(new Float32Array(s*this.count),s,this.count,gl,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Yd extends Zs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new k(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fo=new U,Bo=new U,Xh=new re,cr=new Id,Qr=new $s,Ia=new U,Yh=new U;class tv extends He{constructor(t=new Le,e=new Yd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fo.fromBufferAttribute(e,s-1),Bo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fo.distanceTo(Bo);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Xh.copy(s).invert(),cr.copy(t.ray).applyMatrix4(Xh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){const m=h.getX(_),M=h.getX(_+1),x=to(this,t,cr,c,m,M);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=to(this,t,cr,c,_,p);m&&e.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){const m=to(this,t,cr,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=to(this,t,cr,c,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function to(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,s),Bo.fromBufferAttribute(o,r),e.distanceSqToSegment(Fo,Bo,Ia,Yh)>n)return;Ia.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ia);if(!(c<t.near||c>t.far))return{distance:c,point:Yh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const qh=new U,$h=new U;class ev extends tv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qh.fromBufferAttribute(e,s),$h.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qh.distanceTo($h);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bl extends cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nv{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],o=[],a=new U,c=new re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function El(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const eo=new U,La=new El,Da=new El,Ua=new El;class iv extends nv{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),l=eo);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=eo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),La.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),Da.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),Ua.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(La.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Da.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ua.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(La.calc(c),Da.calc(c),Ua.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class ui extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,h=new Xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],p=n/2;let m=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function M(){const v=new U,b=new U;let S=0;const E=(e-t)/n;for(let T=0;T<=r;T++){const y=[],w=T/r,C=w*(e-t)+t;for(let P=0;P<=s;P++){const L=P/s,F=L*c+a,X=Math.sin(F),O=Math.cos(F);b.x=C*X,b.y=-w*n+p,b.z=C*O,d.push(b.x,b.y,b.z),v.set(X,E,O).normalize(),u.push(v.x,v.y,v.z),f.push(L,1-w),y.push(g++)}_.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){const w=_[y][T],C=_[y+1][T],P=_[y+1][T+1],L=_[y][T+1];(t>0||y!==0)&&(h.push(w,C,L),S+=3),(e>0||y!==r-1)&&(h.push(C,P,L),S+=3)}l.addGroup(m,S,0),m+=S}function x(v){const b=g,S=new Xt,E=new U;let T=0;const y=v===!0?t:e,w=v===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,p*w,0),u.push(0,w,0),f.push(.5,.5),g++;const C=g;for(let P=0;P<=s;P++){const F=P/s*c+a,X=Math.cos(F),O=Math.sin(F);E.x=y*O,E.y=p*w,E.z=y*X,d.push(E.x,E.y,E.z),u.push(0,w,0),S.x=X*.5+.5,S.y=O*.5*w+.5,f.push(S.x,S.y),g++}for(let P=0;P<s;P++){const L=b+P,F=C+P;v===!0?h.push(F,F+1,L):h.push(F+1,F,L),T+=3}l.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ie extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ie(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tr extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new U,v=new U,b=new U;for(let S=0;S<e.length;S+=3)f(e[S+0],x),f(e[S+1],v),f(e[S+2],b),c(x,v,b,M)}function c(M,x,v,b){const S=b+1,E=[];for(let T=0;T<=S;T++){E[T]=[];const y=M.clone().lerp(v,T/S),w=x.clone().lerp(v,T/S),C=S-T;for(let P=0;P<=C;P++)P===0&&T===S?E[T][P]=y:E[T][P]=y.clone().lerp(w,P/C)}for(let T=0;T<S;T++)for(let y=0;y<2*(S-T)-1;y++){const w=Math.floor(y/2);y%2===0?(u(E[T][w+1]),u(E[T+1][w]),u(E[T][w])):(u(E[T][w+1]),u(E[T+1][w+1]),u(E[T+1][w]))}}function l(M){const x=new U;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const M=new U;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=p(M)/2/Math.PI+.5,b=m(M)/Math.PI+.5;o.push(v,1-b)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],b=o[M+4],S=Math.max(x,v,b),E=Math.min(x,v,b);S>.9&&E<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new U,x=new U,v=new U,b=new U,S=new Xt,E=new Xt,T=new Xt;for(let y=0,w=0;y<r.length;y+=9,w+=6){M.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),b.copy(M).add(x).add(v).divideScalar(3);const C=p(b);_(S,w+0,M,C),_(E,w+2,x,C),_(T,w+4,v,C)}}function _(M,x,v,b){b<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=b/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.vertices,t.indices,t.radius,t.details)}}class Zi extends Tr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zi(t.radius,t.detail)}}class tn extends Tr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tn(t.radius,t.detail)}}class bn extends Tr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bn(t.radius,t.detail)}}class Tl extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new U,g=new Xt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const M=m+p,x=M,v=M+n+1,b=M+n+2,S=M+1;a.push(x,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class di extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new U,u=new U,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const M=[],x=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const S=b/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(S+v,1-x),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const x=h[m][M+1],v=h[m][M],b=h[m+1][M],S=h[m+1][M+1];(m!==0||o>0)&&f.push(x,v,S),(m!==n-1||c<Math.PI)&&f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class en extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new U,d=new U,u=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sv extends Qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Kt extends Zs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new k(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Td,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qd extends Kt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new k(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new k(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new k(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Al extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new k(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rv extends Al{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new k(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new re,Zh=new U,jh=new U;class $d{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kh=new re,lr=new U,Fa=new U;class ov extends $d{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(lr),Fa.copy(n.position),Fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fa),n.updateMatrixWorld(),s.makeTranslation(-lr.x,-lr.y,-lr.z),Kh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh)}}class Ji extends Al{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ov}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class av extends $d{constructor(){super(new yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cv extends Al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new av}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Jh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Jh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);const Zd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hv=new yl(-1,1,1,-1,0,1);class uv extends Le{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const dv=new uv;class Cl{constructor(t){this._mesh=new Dt(dv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,hv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fv extends Ks{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yr.clone(t.uniforms),this.material=new Qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Cl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Qh extends Ks{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class pv extends Ks{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class mv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Xt);this._width=n.width,this._height=n.height,e=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fv(Zd),this.copyPass.material.blending=ri,this.clock=new lv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qh!==void 0&&(o instanceof Qh?n=!0:o instanceof pv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gv extends Ks{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new k}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const _v={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new k(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Vs extends Ks{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Xt(t.x,t.y):new Xt(256,256),this.clearColor=new k(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new On(r,o,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new On(r,o,{type:oi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new On(r,o,{type:oi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=_v;this.highPassUniforms=yr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Zd;this.copyUniforms=yr.clone(h.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$e,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new k,this.oldClearAlpha=1,this.basic=new Ce,this.fsQuad=new Cl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Vs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Vs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Xt(.5,.5)},direction:{value:new Xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Vs.BlurDirectionX=new Xt(1,0);Vs.BlurDirectionY=new Xt(0,1);const vv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Mv extends Ks{constructor(){super();const t=vv;this.uniforms=yr.clone(t.uniforms),this.material=new sv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ud?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===md&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function xv(i){const t=new K1({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=ld,t.outputColorSpace=pn,t.toneMapping=dl,t.toneMappingExposure=1.08,t}function yv(i,t,e){const n=i.getSize(new Xt),s=Math.max(1,n.x),r=Math.max(1,n.y),o=new mv(i);o.setPixelRatio(i.getPixelRatio()),o.setSize(s,r);const a=new gv(t,e);o.addPass(a);const c=new Vs(new Xt(Math.max(1,Math.floor(s*.5)),Math.max(1,Math.floor(r*.5))),.23,.28,.84);o.addPass(c);const l=new Mv;return o.addPass(l),{render:()=>o.render(),setSize:(h,d)=>{o.setPixelRatio(i.getPixelRatio()),o.setSize(h,d),c.resolution.set(Math.max(1,Math.floor(h*.5)),Math.max(1,Math.floor(d*.5)))},dispose:()=>o.dispose()}}class wv extends Xd{constructor(){super();const t=new Zt;t.deleteAttribute("uv");const e=new Kt({side:an}),n=new Kt,s=new Ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Dt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Dt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Dt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Dt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Dt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Dt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Dt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new Dt(t,ys(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new Dt(t,ys(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Dt(t,ys(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Dt(t,ys(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new Dt(t,ys(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Dt(t,ys(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ys(i){const t=new Ce;return t.color.setScalar(i),t}function Sv(i,t,e=.35){const n=new Wc(i),s=n.fromScene(new wv,.04).texture;return t.environment=s,t.environmentIntensity=e,n.dispose(),{texture:s}}function bv(){let i=1337;return()=>((i=i*16807%2147483647)-1)/2147483646}function Oo(i=256,t=40,e=4){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d"),r=bv(),o=s.createImageData(i,i);for(let c=0;c<o.data.length;c+=4){const l=128+(r()-.5)*t;o.data[c]=l,o.data[c+1]=l,o.data[c+2]=l,o.data[c+3]=255}s.putImageData(o,0,0);const a=new bl(n);return a.wrapS=Mr,a.wrapT=Mr,a.repeat.set(e,e),a.colorSpace=pn,a}function Ev(i){return new qd({color:i,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.08,iridescence:.85,iridescenceIOR:1.3,envMapIntensity:1.2})}function ue(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=tu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const g=tu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function tu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Pe(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+d,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Qi=Math.PI*2,Ba=i=>Math.min(1,Math.max(0,i));function Js(i){const t=i.width,e=i.height;return[{x:t+3.8,z:e*.3,r:2.6,kind:"gate"},{x:3.4,z:e+3.9,r:2.6,kind:"camp"},{x:t+4.8,z:-2.8,r:2.4,kind:"stones"}]}function Tv(i,t,e,n=0){for(const s of i)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}const Av=new k(8093834),Cv=new k(11186103),Rv=new k(5800012),Pv=new k(4160060),Iv=new k(3107381),Oa=new k(5913378),eu=new k(7753774),Lv=new k(11569754),Dv=new k(9071170),no=new k;function ci(i,t,e,n,s=1){no.lerpColors(Av,Cv,Ba(t/n)),no.multiplyScalar(.9+Ge(i*4,t*4,e*4)*.2);const r=(Ba(1-t/.55)*.6+(Ge(i*3,t*4,e*3)>.8?.4:0))*s;return no.lerp(Rv,Ba(r)*.8),no}function _r(i,t,e,n,s,r){const o=new pe(s*.86,s,n,8,3),a=o.attributes.position;if(r)for(let l=0;l<a.count;l++){const h=a.getY(l);if(h>n*.1){const d=Ge(a.getX(l),h,a.getZ(l));a.setY(l,h-d*.3*n),a.setX(l,a.getX(l)*(.9+d*.2)),a.setZ(l,a.getZ(l)*(.9+d*.2))}}o.translate(t,n/2,e),i.parts.push(_t(o,(l,h,d)=>ci(l,h,d,n),.09));const c=new Zt(s*2.5,.1,s*2.5);if(c.translate(t,.05,e),i.parts.push(_t(c,(l,h,d)=>ci(l,h,d,n),.08)),!r){const l=new Zt(s*2.4,.1,s*2.4);l.translate(t,n+.05,e),i.parts.push(_t(l,(h,d,u)=>ci(h,d,u,n+.2,.4),.08))}}function Xn(i,t,e,n,s,r,o,a,c=2.2,l=1){const h=new Zt(s,r,o);h.rotateY(a),h.translate(t,e,n),i.parts.push(_t(h,(d,u,f)=>ci(d,u,f,c,l),.09))}function Yc(i,t,e,n,s,r,o){for(let a=0;a<s;a++){const c=new tn(.06+o()*.07,0);c.scale(1.2,1,1),c.translate(t+(o()-.5)*r,e+(o()-.5)*r*1.6,n+(o()-.5)*r),i.parts.push(_t(c,()=>o()<.5?Pv:Iv,.1))}}function Rl(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Qi,o=Math.sqrt(t())*n,a=.18+t()*.14,c=new pe(a,a,.04,6);c.rotateY(t()*Qi),c.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(_t(c,(l,h,d)=>ci(l,h+.1,d,.6,1.4),.1))}}function Pl(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Qi,o=Math.sqrt(t())*n,a=Ws(.3+t()*.45,t);a.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(a)}}function Uv(i,t,e,n,s){const r=(s()-.5)*.25,o=new Zt(.4,.5,.1);o.translate(0,.25,0);const a=new pe(.2,.2,.1,10,1,!1,0,Math.PI);a.rotateX(Math.PI/2),a.translate(0,.5,0);for(const h of[o,a])h.rotateZ(r),h.rotateY(n),h.translate(t,0,e),i.parts.push(_t(h,(d,u,f)=>ci(d,u,f,.7),.1));const c=new k(2895928);for(let h=0;h<3;h++){const d=new Zt(.2-h*.04,.02,.012);d.translate(0,.42-h*.07,.055),d.rotateZ(r),d.rotateY(n),d.translate(t,0,e),i.parts.push(_t(d,()=>c))}const l=new Zt(.02,.2,.012);l.translate(0,.32,.055),l.rotateZ(r),l.rotateY(n),l.translate(t,0,e),i.parts.push(_t(l,()=>c))}function Nv(i,t,e,n,s){let r=0;for(let o=0;o<3;o++){const a=.45+s()*.4,c=new pe(.2,.2,a,8);c.rotateZ(Math.PI/2),c.translate(r+a/2,.2,(s()-.5)*.12),c.rotateY(n),c.translate(t,0,e),i.parts.push(_t(c,(l,h,d)=>ci(l,h,d,.5,1.3),.09)),r+=a+.05+s()*.15}}function Fv(i){const t={parts:[],extra:[]},e=5,n=3;for(const s of[-1,1]){const r=s<0?e:n;for(let o=0;o<r;o++)Xn(t,s*.95+(i()-.5)*.04,.19+o*.38,(i()-.5)*.04,.52,.38,.52,(i()-.5)*.1,2.4)}for(let s=0;s<6;s++){const r=Math.PI-s*.17*Math.PI,o=new Zt(.34,.3,.52);o.rotateZ(r-Math.PI/2),o.translate(Math.cos(r)*.95,1.9+Math.sin(r)*.95,0),t.parts.push(_t(o,(a,c,l)=>ci(a,c,l,3,.5),.09))}Xn(t,.3,.15,.9,.34,.3,.5,.7,1),Xn(t,-.4,.15,1.1,.34,.3,.5,-.4,1),Xn(t,1.3,.2,.6,.52,.38,.52,.9,1),Yc(t,-.95,1.1,.2,9,.3,i),Yc(t,-.7,2.4,.1,5,.5,i),_r(t,-2.2,-.2,1.7,.22,!1),_r(t,2.1,.1,1.1,.22,!0),_r(t,-1.9,1.7,.6,.22,!0),Nv(t,.8,-1.1,.4,i);for(let s=0;s<4;s++)Uv(t,-1.6+s*.75+(i()-.5)*.2,2.2+(i()-.5)*.3,(i()-.5)*.4,i);return Rl(t,i,16,2.1),Pl(t,i,7,2.3),t}function Bv(i){const t={parts:[],extra:[]};for(let h=0;h<9;h++){const d=h/9*Qi,u=Ws(.3,i);u.translate(Math.cos(d)*.34,.02,Math.sin(d)*.34),t.parts.push(u)}for(let h=0;h<3;h++){const d=new pe(.045,.05,.5,6);d.rotateZ(Math.PI/2-.25),d.rotateY(h/3*Qi+.4),d.translate(0,.07,0),t.parts.push(_t(d,()=>h%2?Oa:eu,.1))}const e=new ui(.3,10);e.rotateX(-Math.PI/2),e.translate(0,.012,0),t.parts.push(_t(e,()=>new k(1907482)));const n=new Ie(.62,.8,4);n.rotateY(Math.PI/4),n.scale(1,1,1.35),n.translate(-1.5,.4,-.5),t.parts.push(_t(n,(h,d)=>d>.7?Dv:Lv,.1));const s=new Zt(.28,.5,.02);s.translate(-1.5,.27,.12),t.parts.push(_t(s,()=>new k(1907224)));for(const h of[-1,1]){const d=new pe(.012,.012,.22,4);d.translate(-1.5+h*.65,.11,.55),t.parts.push(_t(d,()=>Oa))}for(const[h,d,u]of[[.8,.5,.5],[-.3,.9,-.3]]){const f=new pe(.1,.1,.55,7);f.rotateZ(Math.PI/2),f.rotateY(u),f.translate(h,.1,d),t.parts.push(_t(f,()=>eu,.1))}Xn(t,1.5,.15,-.6,.34,.3,.34,.3,1,0),Xn(t,1.85,.12,-.35,.26,.24,.26,-.2,1,0);const r=new pe(.13,.13,.34,9);r.translate(1.45,.17,-1),t.parts.push(_t(r,(h,d)=>Math.abs(d-.17)>.12?new k(3816e3):Oa,.08));for(let h=0;h<3;h++)Xn(t,.2+h*.5,.18+(h===1?.36:0),-2,.5,.36,.5,(i()-.5)*.15,1.2);_r(t,-2.5,1.4,1.2,.2,!0),_r(t,2.4,1,.6,.2,!0),Rl(t,i,12,2),Pl(t,i,6,2.3);const o=(h,d)=>new Ce({color:h,transparent:!0,opacity:d,blending:$e,depthWrite:!1}),a=new Dt(new Ie(.1,.34,6),o(16743199,.85));a.position.y=.22;const c=new Dt(new Ie(.055,.22,5),o(16766814,.95));c.position.y=.17;const l=new Ji(16747066,1.4,3.4,1.6);return l.position.set(0,.45,0),t.extra.push(a,c,l),t.camp={x:0,z:0,flames:[a,c],light:l},t}function Ov(i){const t={parts:[],extra:[]};for(let s=0;s<6;s++){const r=s/6*Qi+.3,o=1.05+i()*.65,a=new pe(.13,.22,o,4);a.rotateY(i()*Qi),a.rotateZ((i()-.5)*.12),a.translate(Math.cos(r)*1.35,o/2,Math.sin(r)*1.35),t.parts.push(_t(a,(c,l,h)=>ci(c,l,h,1.7),.1)),Yc(t,Math.cos(r)*1.35,.35,Math.sin(r)*1.35,2,.2,i)}Xn(t,0,.13,0,.8,.26,.8,.2,1,.6),Xn(t,0,.32,0,.55,.12,.55,-.1,1,.3),Xn(t,2,.25,.9,.9,.2,.34,.7,1),Rl(t,i,10,1.9),Pl(t,i,5,2.2);const e=new Dt(new bn(.1,0),new Kt({color:10217471,emissive:3718648,emissiveIntensity:2.2,roughness:.2}));e.scale.set(.8,1.4,.8),e.position.set(0,.62,0);const n=new Ji(6015231,.9,3.2,1.6);return n.position.set(0,.7,0),t.extra.push(e,n),t}function zv(i,t){const e=new ke,n=[],s=[],r=i.width,o=i.height,a=(()=>{let c=1357;return()=>((c=c*16807%2147483647)-1)/2147483646})();for(const c of Js(i)){const l=c.kind==="gate"?Fv(a):c.kind==="camp"?Bv(a):Ov(a),h=t(c.x,c.z),d=Math.atan2(r/2-c.x,o/2-c.z),u=new re().makeRotationY(d).setPosition(c.x,h,c.z);for(const g of l.parts)g.applyMatrix4(u);const f=new Dt(ue(l.parts,!1),new Kt({vertexColors:!0,roughness:.92}));f.castShadow=!0,f.receiveShadow=!0,e.add(f);for(const g of l.extra)g.position.applyMatrix4(u),g.isMesh&&(g.rotation.y+=d,g.material instanceof Kt&&s.push(g)),e.add(g);l.camp&&n.push({x:c.x,y:h,z:c.z,flames:l.camp.flames,light:l.camp.light})}return{group:e,campfires:n,runes:s}}const Oe=Math.PI*2;function kv(i=701){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function Ge(i,t,e){let n=Math.imul(Math.round(i*128)|0,374761393)^Math.imul(Math.round(t*128)|0,668265263)^Math.imul(Math.round(e*128)|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}const Rn=i=>Math.min(1,Math.max(0,i));function _t(i,t,e=0){const n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){const a=t(s.getX(o),s.getY(o),s.getZ(o));r[o*3+0]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b}if(e>0)for(let o=0;o+2<s.count;o+=3){const a=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3,l=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3,h=1+(Ge(a,c,l)-.5)*2*e;for(let d=0;d<3;d++)r[(o+d)*3+0]*=h,r[(o+d)*3+1]*=h,r[(o+d)*3+2]*=h}return n.setAttribute("color",new Pe(r,3)),n}function nu(i,t,e){const n=i.attributes.position.array;let s=-1/0;for(let r=0;r+8<n.length;r+=9){const o=n[r],a=n[r+1],c=n[r+2],l=n[r+3],h=n[r+4],d=n[r+5],u=n[r+6],f=n[r+7],g=n[r+8],_=(d-g)*(o-u)+(u-l)*(c-g);if(Math.abs(_)<1e-9)continue;const p=((d-g)*(t-u)+(u-l)*(e-g))/_,m=((g-c)*(t-u)+(o-u)*(e-g))/_,M=1-p-m;p<0||m<0||M<0||(s=Math.max(s,p*a+m*h+M*f))}return s}const Hv=new k(3818584),qc=new k(6714508),Gv=new k(8226972),jd=new k(5075014),Vv=new k(5999687),Wv=new k(13623541),Xv=new k(16317180);function za(i,t,e,n,s=5){const r=new Ie(i,t,e,s),o=r.attributes.position,a=n()*Oe,c=n()*Oe,l=.1+n()*.08,h=.06+n()*.05,d=n()*50;for(let f=0;f<o.count;f++){const g=o.getX(f),_=o.getY(f),p=o.getZ(f),m=Rn((_+t*.5)/t),M=Math.atan2(p,g),x=Math.sin(m*(Math.PI*.5))*t,v=1+Math.sin(m*Math.PI)*.22,b=1+l*Math.sin(M*2+a)+h*Math.sin(M*4+c),S=.95+Ge(g+d,_,p)*.1,E=v*b*S;o.setX(f,g*E),o.setZ(f,p*E),o.setY(f,x+(m>.05?(Ge(g,_+d,p)-.5)*t*.05:0))}const u=new k;return _t(r,(f,g,_)=>{const p=Rn(g/Math.max(.1,t)),m=Ge(f*.6,g*.8,_*.6);return u.lerpColors(Vv,jd,Rn(p*1.15)),p>.42&&m>.62&&u.lerp(qc,Rn((m-.62)*2.2)*.55),u},.07)}function bo(i,t,e,n,s=2.05,r=6){const o=new Ie(i,t,e,r),a=o.attributes.position,c=n()*Oe,l=n()*Oe,h=n()*Oe,d=.14+n()*.1,u=.08+n()*.08,f=n()*Oe,g=n()*50;for(let p=0;p<a.count;p++){const m=a.getX(p),M=a.getY(p),x=a.getZ(p),v=(M+t*.5)/t;if(v<.96){const b=Math.atan2(x,m),S=1+d*Math.sin(b*3+c)+u*Math.sin(b*5+l)+.05*Math.sin(b*8+h),E=v*5,T=1+(E-Math.floor(E)-.5)*.09,y=.93+Ge(m+g,M,x)*.14,w=S*T*y;a.setX(p,m*w),a.setZ(p,x*w),v>.04&&a.setY(p,M+(Ge(m,M+g,x)-.5)*t*.035)}}o.translate(0,t*.5,0);const _=new k;return _t(o,(p,m,M)=>{const x=Math.atan2(M,p),v=s+Math.sin(x*3+f)*.25*(t/4.5),b=Math.min(v,t*.68),S=m/t;if(m<b)_.lerpColors(Hv,qc,Math.max(0,m/Math.max(.1,b)));else if(m<v)_.lerpColors(qc,Gv,Rn((m-b)/Math.max(.2,t-b)));else{const E=Math.min(1,(m-v)/(.65*(t/4.5)));return _.lerpColors(Wv,Xv,E),_}return S<.3&&_.lerp(jd,(1-S/.3)*.85),_.multiplyScalar(.95+.05*Math.sin(m*11+f)),_},.09)}function Yv(i,t,e,n){const s=new Ie(i,t,e,1),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getY(o);if(a<0){const c=1+(Ge(r.getX(o),a,r.getZ(o))-.5)*2*n;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c),r.setY(o,a+(Ge(r.getZ(o),a,r.getX(o))-.5)*t*.08)}}return s}function Zo(i,t,e,n=1){const s=new tn(i,t),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=1+(Ge(a,c,l)-.5)*2*e;r.setXYZ(o,a*h,c*h*n,l*h)}return s}function zo(i,t){const e=[],n=.88+t()*.25,s=new k(6044968),r=new k(4074012),o=new k,a=new pe(.04*i,.075*i,.36*i,5);a.translate(0,.18*i,0),e.push(_t(a,(u,f)=>o.copy(s).lerp(r,1-Rn(f/(.36*i)))));const c=new Ie(.11*i,.09*i,5);c.translate(0,.045*i,0),e.push(_t(c,()=>r));const l=new k(1919537).multiplyScalar(n),h=new k(3963978).multiplyScalar(n),d=[{r:.36,h:.44,y:.4},{r:.29,h:.4,y:.62},{r:.22,h:.36,y:.83},{r:.14,h:.32,y:1.03}];for(const u of d){const f=Yv(u.r*i,u.h*i,7,.16);f.rotateY(t()*Math.PI),f.translate((t()-.5)*.03*i,u.y*i,(t()-.5)*.03*i);const g=(u.y-u.h/2)*i;e.push(_t(f,(_,p)=>o.copy(l).lerp(h,Rn((p-g)/(u.h*i))),.07))}return e}function Il(i,t,e=1){const n=[],s=new k(5914410),r=new k(4402718),o=new k,a=.68*i,c=new pe(.05*i,.105*i,a,6);c.translate(0,a*.5,0),n.push(_t(c,(g,_)=>o.copy(r).lerp(s,Rn(_/(.25*i)))));const l=new Ie(.135*i,.1*i,6);l.translate(0,.05*i,0),n.push(_t(l,()=>r));const h=new k().setHSL(.27+t()*.06,.45,.28+t()*.06),d=h.clone().multiplyScalar(.62),u=h.clone().multiplyScalar(1.3),f=5+Math.floor(t()*2);for(let g=0;g<f;g++){const _=g===0,p=(g-1)/Math.max(1,f-1)*Oe+t()*.45,m=(_?.31:.25+t()*.06)*i,M=Zo(m,e,.14,.84),x=_?.03*i:(.16+t()*.04)*i,v=Math.cos(p)*x,b=Math.sin(p)*x,S=(_?.84:.63+t()*.12)*i;M.translate(v,S,b),n.push(_t(M,(E,T)=>o.copy(d).lerp(u,Rn((T-.42*i)/(.65*i))),.06))}return n}function jo(i,t,e=1){const n=[],s=new k(15328728),r=new k(2828840),o=new k,a=.86*i,c=new pe(.03*i,.058*i,a,6);c.translate(0,a/2,0),n.push(_t(c,(u,f,g)=>{const _=f*11+g*40;return _-Math.floor(_)<.14?r:s}));const l=new k().setHSL(.19+t()*.06,.55,.42+t()*.06),h=l.clone().multiplyScalar(.7),d=l.clone().multiplyScalar(1.25);for(let u=0;u<4;u++){const f=u/4*Oe+t()*.6,g=(u===3?.18:.21+t()*.05)*i,_=Zo(g,e,.16,1.08),p=u===0||u===3?.03*i:.1*i;_.translate(Math.cos(f)*p,(.65+u*.15)*i,Math.sin(f)*p),n.push(_t(_,(m,M)=>o.copy(h).lerp(d,Rn((M-.5*i)/(.65*i))),.06))}return n}function Kd(i,t){const e=[],n=new k().setHSL(.28+t()*.05,.5,.26+t()*.05),s=n.clone().multiplyScalar(.65),r=n.clone().multiplyScalar(1.3),o=new k,a=3;for(let c=0;c<a;c++){const l=c/a*Oe+t(),h=Zo((.13+t()*.05)*i,1,.16,.8);h.translate(Math.cos(l)*.1*i,.1*i,Math.sin(l)*.1*i),e.push(_t(h,(d,u)=>o.copy(s).lerp(r,Rn(u/(.25*i))),.06))}if(t()<.5){const c=new k(t()<.5?12597547:8141549);for(let l=0;l<5;l++){const h=new tn(.018*i,0),d=t()*Oe;h.translate(Math.cos(d)*.17*i,(.1+t()*.12)*i,Math.sin(d)*.17*i),e.push(_t(h,()=>c))}}return e}function Ws(i,t){const e=Zo(.22*i,1,.22,.72);e.rotateY(t()*Math.PI*2);const n=.85+t()*.3,s=new k(8027784).multiplyScalar(n),r=new k(5666890),o=new k;return _t(e,(a,c)=>o.copy(s).lerp(r,Rn((c/(.22*i)-.1)*.9)*.6),.1)}function qv(i,t){const e=new ke,n=i.width,s=i.height,r=kv(4242),o=Js(i),a=i.waypoints[0],c=i.waypoints[1]??a,l=a%n+.5,h=Math.floor(a/n)+.5,d=c%n+.5,u=Math.floor(c/n)+.5,f=d-l,g=u-h,_=i.waypoints[i.waypoints.length-1],p=_%n+.5,m=Math.floor(_/n)+.5;let M=l,x=h,v=0;Math.abs(f)>=Math.abs(g)?(v=f>=0?Math.PI/2:-Math.PI/2,M=l-Math.sign(f||1)*.25):(v=g>=0?0:Math.PI,x=h-Math.sign(g||1)*.25);const b=[],S=[],E=[],T=(Y,st)=>{const rt=Y<0?-Y:Y>n?Y-n:0,Mt=st<0?-st:st>s?st-s:0;return Math.hypot(rt,Mt)},y=.35,w=(Y,st,rt,Mt=1.32)=>T(Y,st)>=rt*Mt-y,C=(Y,st,rt,Mt=.85)=>{for(const D of o)if(Math.hypot(Y-D.x,st-D.z)<D.r+rt+Mt)return!0;return!1},P=(Y,st,rt=0)=>{if(Math.hypot(Y-l,st-h)<1.7+rt||Math.hypot(Y-p,st-m)<1.5+rt)return!0;if(t){for(const Mt of t)if(Math.hypot(Y-(Mt+.5),st-0)<1.5+rt)return!0}return!1},L=(Y,st,rt,Mt)=>{if(!w(Y,st,rt,1.24)||P(Y,st)||C(Y,st,rt*1.15,.95))return;const D=za(rt,Mt,9,r,5);D.rotateY(r()*Oe),D.translate(Y,-.06,st),b.push(D),S.push({x:Y,z:st,r:rt});const Lt=r()*Oe,bt=Y+Math.cos(Lt)*rt*.45,Tt=st+Math.sin(Lt)*rt*.45,wt=rt*.72;if(w(bt,Tt,wt,1.24)&&!P(bt,Tt)&&!C(bt,Tt,wt*1.15,.95)){const Ot=za(wt,Mt*.68,7,r,4);Ot.rotateY(r()*Oe),Ot.translate(bt,-.06,Tt),b.push(Ot)}},F=(Y,st,rt,Mt,D,Lt=!0)=>{if(!w(Y,st,rt,1.32)||C(Y,st,rt*1.1,.7))return;const bt=-.18,Tt=D!==null?Mt*D:Mt+10,wt=bo(rt,Mt,9,r,Tt,7);wt.rotateY(r()*Oe),wt.translate(Y,bt,st),b.push(wt),E.push({x:Y,z:st,r:rt*1.35,height:Mt,snowLineY:bt+Tt}),Lt&&S.push({x:Y,z:st,r:rt});for(let Ot=0;Ot<2;Ot++){const xt=r()*Oe,I=rt*(.42+r()*.24),A=Y+Math.cos(xt)*I,$=st+Math.sin(xt)*I,at=rt*(.62+r()*.16);if(!w(A,$,at,1.32)||C(A,$,at*1.1,.7))continue;const lt=Mt*(.56+r()*.22),ot=D!==null?lt*(D+.06):lt+10,Bt=bo(at,lt,8,r,ot,6);Bt.rotateY(r()*Oe),Bt.translate(A,bt,$),b.push(Bt),E.push({x:A,z:$,r:at*1.35,height:lt,snowLineY:bt+ot})}};for(let Y=-3.8;Y<=n-.6;Y+=1.5){const st=1.35+r()*.32,rt=1.35+r()*.7,Mt=-(st*1.18-.25)-r()*.35;L(Y+(r()-.5)*.32,Mt,st,rt)}for(let Y=-2.2;Y<=s+1.2;Y+=1.5){const st=1.35+r()*.32,rt=1.35+r()*.7,Mt=-(st*1.18-.25)-r()*.35;L(Mt,Y+(r()-.5)*.32,st,rt)}{const Y=n+1.15,st=-1.55,rt=1.05,Mt=1;if(w(Y,st,rt,1.2)&&!C(Y,st,.35,.15)){const D=za(rt,Mt,8,r,4);D.rotateY(r()*Oe),D.translate(Y,-.06,st),b.push(D),S.push({x:Y,z:st,r:rt})}}for(let Y=-7.5;Y<=n+1.5;Y+=2.2){const st=2.1+r()*.45,rt=3.7+r()*1.5,Mt=-3.5-r()*1,D=r()<.28&&rt>4.4;F(Y+(r()-.5)*.45,Mt,st,rt,D?.78+r()*.08:null)}for(let Y=-4.8;Y<=s+1.5;Y+=2.2){const st=2.1+r()*.45,rt=3.7+r()*1.5,Mt=-3.5-r()*1,D=r()<.28&&rt>4.4;F(Mt,Y+(r()-.5)*.45,st,rt,D?.78+r()*.08:null)}for(let Y=-12.5;Y<=n+3.5;Y+=3.1){const st=3.2+r()*.8,rt=6.8+r()*2.5,Mt=-7.4-r()*2.3;F(Y+(r()-.5)*.65,Mt,st,rt,.52,!1)}for(let Y=-9;Y<=s+3;Y+=3.1){const st=3.2+r()*.8,rt=6.8+r()*2.5,Mt=-7.4-r()*2.3;F(Mt,Y+(r()-.5)*.65,st,rt,.52,!1)}F(-7.8,-7.8,4.4,9.8,.48,!1),F(-11.2,-5.2,3.8,8.6,.5,!1),F(-5.2,-11.2,3.8,8.6,.5,!1);for(let st=0;st<7;st++){const rt=st/6,Mt=-3.4-rt*10.5-Math.sin(rt*Math.PI)*2.2,D=s-.8+rt*10.2+Math.sin(rt*Math.PI*.8)*1.5,Lt=1-rt*.62,bt=2.6*Lt+r()*.35,Tt=5.6*Lt+r()*.8,wt=rt<.45&&r()<.55?.68+rt*.2:null;F(Mt+(r()-.5)*.4,D+(r()-.5)*.4,bt,Tt,wt),st%2===0&&L(Mt+bt*.72,D-bt*.35,1.25*Lt+.4,1.3*Lt+.4)}for(let st=0;st<8;st++){const rt=st/7,Mt=n-.5+rt*14.5,D=-4.8+Math.sin(rt*Math.PI*.85)*1.4+rt*1.5,Lt=1-rt*.58,bt=2.75*Lt+r()*.4,Tt=6*Lt+r()*.9,wt=rt<.5&&r()<.6?.64+rt*.22:null;if(F(Mt+(r()-.5)*.4,D+(r()-.5)*.4,bt,Tt,wt),st<7){const Ot=3.1*Lt+r()*.45,xt=7.2*Lt+r()*1.1;F(Mt+.8,D-3.2-r()*1.1,Ot,xt,.56,!1)}st%2===1&&D+bt*.68<=-2.2&&L(Mt,D+bt*.68,1.2*Lt+.45,1.25*Lt+.4)}for(const Y of[-1,1]){const st=bo(1.3,2.7,7,r,10,5),rt=new U(Y*1.4,-.08,-1.35).applyAxisAngle(new U(0,1,0),v),Mt=M+rt.x,D=x+rt.z;w(Mt,D,1.3,1.25)&&!C(Mt,D,1.3,.7)&&(st.translate(Mt,rt.y,D),b.push(st),S.push({x:Mt,z:D,r:1.3}))}if(b.length>0){const Y=ue(b,!1),st=[],rt=(D,Lt,bt)=>{for(const Tt of E)if(Math.hypot(D-Tt.x,Lt-Tt.z)<Tt.r*1.15){const Ot=Tt.snowLineY-.28*(Tt.height/4.5)-.2;if(bt>=Ot)return!1}return!0};for(const D of S){let Lt=0;for(let bt=0;bt<26&&Lt<4;bt++){const Tt=r()*Oe,wt=D.r*(.35+r()*.72),Ot=D.x+Math.cos(Tt)*wt,xt=D.z+Math.sin(Tt)*wt;if(T(Ot,xt)<.3||P(Ot,xt,.1)||C(Ot,xt,.45,.5)||st.some(([at,lt])=>Math.hypot(Ot-at,xt-lt)<.56))continue;const I=nu(Y,Ot,xt);if(!Number.isFinite(I)||I<-.04||I>.72)continue;const A=.52+r()*.36;if(!rt(Ot,xt,I+1.05*A))continue;const $=r()<.62?Il(A,r,1):jo(A*1.05,r,1);for(const at of $)at.translate(Ot,I-.03,xt),b.push(at);st.push([Ot,xt]),Lt++}}for(const D of E){let Lt=0;const bt=D.height>5?4:3;for(let Tt=0;Tt<30&&Lt<bt;Tt++){const wt=r()*Oe,Ot=D.r*(.32+r()*.55),xt=D.x+Math.cos(wt)*Ot,I=D.z+Math.sin(wt)*Ot;if(T(xt,I)<.45||P(xt,I,.25)||C(xt,I,.5,.6)||st.some(([ot,Bt])=>Math.hypot(xt-ot,I-Bt)<.62))continue;const A=nu(Y,xt,I);if(!Number.isFinite(A)||A<.32||A>3.6||A<1.15&&r()<.35)continue;const $=.5+r()*.42,at=A+1.18*$;if(!rt(xt,I,at))continue;const lt=zo($,r);for(const ot of lt)ot.translate(xt,A-.04,I),b.push(ot);st.push([xt,I]),Lt++}}const Mt=new Dt(ue(b,!1),new Kt({vertexColors:!0,roughness:.88,metalness:.04}));Mt.castShadow=!0,Mt.receiveShadow=!0,e.add(Mt)}const X=new ke;X.position.set(M,0,x),X.rotation.y=v;const O=new k(3621201),q=new k(6583435),N=new k(4862495),j=[],et=11,ht=.58;for(let Y=0;Y<et;Y++){const st=Y/(et-1)*Math.PI,rt=new Zi(.22,0);rt.scale(1.15,.95,1.5),rt.rotateZ(st-Math.PI/2),rt.translate(Math.cos(st)*ht,Math.sin(st)*ht+.06,-.05),j.push(_t(rt,(Mt,D)=>D>.45?q:O,.08))}const pt=new Zi(.88,1);pt.scale(1.25,.65,.85),pt.translate(0,.98,-.35),j.push(_t(pt,()=>q,.08));const ut=new Zt(1.6,1.2,.5);ut.translate(0,.55,-1.05),j.push(_t(ut,()=>O));for(const Y of[-1,1]){const st=new Zt(.11,.62,.14);st.translate(Y*.44,.31,-.08),j.push(_t(st,()=>N))}const z=new Zt(1.02,.11,.16);z.translate(0,.63,-.08),j.push(_t(z,()=>N));const tt=new Dt(ue(j,!1),new Kt({vertexColors:!0,roughness:.9}));tt.castShadow=!0,tt.receiveShadow=!0,X.add(tt);const ft=new Dt(new Zt(.84,.62,.82),new Ce({color:197896}));ft.position.set(0,.31,-.44),X.add(ft);const ct=new bn(.09,0),yt=new Kt({color:16757575,emissive:16739072,emissiveIntensity:2,roughness:.25});for(const Y of[-1,1]){const st=new Dt(ct,yt);st.position.set(Y*.56,.48,.12),X.add(st)}const St=new Ji(16746547,2.2,4,1.5);return St.position.set(0,.55,.35),X.add(St),e.add(X),e}const $c=-.11,$v=-.4,Zv=70;function jv(i=808){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}const Zc=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Kv(i){const t=i.width,e=i.height,n=i.waypoints[0],s=i.waypoints[i.waypoints.length-1],r=n%t,o=Math.floor(n/t),a=s%t,c=Math.floor(s/t),l=p=>{if(p<=1||p>=t-2)return!1;for(let m=0;m<e;m++){if(m===o&&p===r||m===c&&p===a)return!1;const M=m*t+p;if(i.tiles[M]===1){const x=m>0&&i.tiles[(m-1)*t+p]===1,v=m<e-1&&i.tiles[(m+1)*t+p]===1;if(x||v)return!1}}return!0};let h=Math.floor(t*.45);if(!l(h))for(let p=1;p<t;p++){if(l(h+p)){h+=p;break}if(l(h-p)){h-=p;break}}const d=[];let u=h;const f=Math.floor(e*.45),g=u+1,_=l(g)&&i.tiles[f*t+u]===0&&i.tiles[f*t+g]===0;for(let p=0;p<e;p++)d.push([u,p]),_&&p===f&&(u=g,d.push([u,p]));return d}function Jv(i){const t=[],e=new k(6583435),n=new k(9132587),s=new k(7620384),r=new k(6043158);for(const a of[-.46,.46]){const c=new Zt(.14,.08,.88);c.translate(a,.03,0),t.push(_t(c,()=>e,.06))}const o=7;for(let a=0;a<o;a++){const c=a/(o-1)-.5,l=.052+(.25-c*c)*.05,h=new Zt(.115,.026,.84);h.translate(c*.86,l,0),t.push(_t(h,()=>a%2===0?n:s,.05))}for(const a of[-.39,.39]){for(const l of[-.36,0,.36]){const h=new Zt(.055,.16,.055);h.translate(l,.12,a),t.push(_t(h,()=>r))}const c=new Zt(.86,.035,.045);c.translate(0,.19,a),t.push(_t(c,()=>r))}if(!i)for(const a of t)a.rotateY(Math.PI/2);return t}function Qv(i){const t=new qd({vertexColors:!0,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        `)},t}function tM(i,t,e,n,s){const o=Math.ceil(Zv/.5),a=[],c=[],l=[],h=new k;for(let u=0;u<=o;u++){const f=i+u*.5,g=t(f),_=.5+.8*Zc(i,i+8,f),p=Zc(i,i+2.2,f),m=.017+($c-.017)*p,M=Math.max(0,1-Math.abs(f-(i+1.5))/1.1);for(const x of[-1,0,1])a.push(g+x*_,m,f),h.copy(x===0?n:e).lerp(s,M*.8),c.push(h.r,h.g,h.b)}for(let u=0;u<o;u++)for(let f=0;f<2;f++){const g=u*3+f,_=g+1,p=(u+1)*3+f,m=p+1;l.push(g,p,_,_,p,m)}const d=new Le;return d.setAttribute("position",new ee(a,3)),d.setAttribute("color",new ee(c,3)),d.setIndex(l),d.computeVertexNormals(),d.toNonIndexed()}function eM(i){const t=new ke,e=i.width,n=i.height,s=jv(909),r=Kv(i),o=new Set(r.map(([C,P])=>P*e+C)),a=new Set,c=new Set,l=[],h=[],d=[],u=new k(957144),f=new k(5030896),g=new k(14742270),_=new k(7042696),p=new k(5078087),m=new k(8034876),M=new k(9676362),x=new k(5978658),v=new k(4099918),b=new k(16033480),E=r[r.length-1][0]+.5,T=C=>{const P=Zc(n+1,n+12,C);return E+Math.sin((C-n)*.17+.6)*1.6*P};for(const[C,P]of r){const L=P*e+C;P===0&&c.add(C);const F=i.tiles[L]===1;F?a.add(L):i.tiles[L]=2;const X=new mn(1.02,1.02,2,2);if(X.rotateX(-Math.PI/2),X.translate(C+.5,.017,P+.5),l.push(_t(X,q=>Math.abs(q-(C+.5))>.36?f:u)),P===0){for(const N of[-.45,.45]){const j=new Zi(.24,0);j.scale(.9,1.3,1.2),j.translate(C+.5+N,.2,.05),h.push(_t(j,()=>_,.08))}const q=new Zi(.32,0);q.scale(1.8,.65,1),q.translate(C+.5,.44,.02),h.push(_t(q,()=>_,.08))}if(!F&&s()<.3){const q=C+.5+(s()-.5)*.4,N=P+.5+(s()-.5)*.4,j=new ui(.06+s()*.04,8);if(j.rotateX(-Math.PI/2),j.translate(q,.024,N),l.push(_t(j,()=>v)),s()<.5){const et=new Ie(.025,.04,5);et.translate(q,.045,N),l.push(_t(et,()=>b))}}const O=[[C-1,P,C+.03,P+.5],[C+1,P,C+.97,P+.5],[C,P-1,C+.5,P+.03],[C,P+1,C+.5,P+.97]];for(const[q,N,j,et]of O){if(q<0||N<0||q>=e||N>=n||o.has(N*e+q)||F&&i.tiles[N*e+q]===1)continue;const ht=q===C;for(let pt=-1;pt<=1;pt++){const ut=new Zi(.085+s()*.04,0);ut.scale(1.2,.65,1.2);const z=j+(ht?pt*.3+(s()-.5)*.08:(s()-.5)*.04),tt=et+(ht?(s()-.5)*.04:pt*.3+(s()-.5)*.08);ut.rotateY(s()*Math.PI),ut.translate(z,.028,tt),h.push(_t(ut,()=>s()>.35?_:p,.1))}if(!F&&s()<.45){const pt=j+(ht?(s()-.5)*.5:(s()-.5)*.05),ut=et+(ht?(s()-.5)*.05:(s()-.5)*.5);for(let z=0;z<4;z++){const tt=.28+s()*.22,ft=new Ie(.012,tt,4);if(ft.rotateZ((s()-.5)*.3),ft.rotateX((s()-.5)*.3),ft.translate(pt+(s()-.5)*.08,tt/2,ut+(s()-.5)*.08),h.push(_t(ft,()=>s()<.5?m:M)),z===0){const ct=new pe(.014,.014,.07,5);ct.translate(pt,tt*.85,ut),h.push(_t(ct,()=>x))}}}}if(F){const q=C>0&&i.tiles[P*e+(C-1)]===1||C<e-1&&i.tiles[P*e+(C+1)]===1,N=Jv(q);for(const j of N)j.translate(C+.5,0,P+.5),d.push(j)}}l.push(tM(n,T,f,u,g));const y={uTime:{value:0}},w=Qv(y.uTime);if(l.length>0){const C=new Dt(ue(l,!1),w);C.receiveShadow=!0,t.add(C)}if(h.length>0){const C=new Dt(ue(h,!1),new Kt({vertexColors:!0,roughness:.9,side:Je}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}if(d.length>0){const C=new Dt(ue(d,!1),new Kt({vertexColors:!0,roughness:.82}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}return{group:t,bridgeTiles:a,riverColsAtNorth:c,riverCells:o,exitX:E,extX:T,update:C=>{y.uTime.value=C}}}function nM(i,t,e,n){const s=br(i),r=new Map;for(const u of[s.short,s.mid,s.long]){let f=0;for(let g=0;g<u.length-1;g++){const _=u[g],p=u[g+1];let m=_%t,M=Math.floor(_/t);const x=p%t,v=Math.floor(p/t),b=Math.sign(x-m),S=Math.sign(v-M),E=Math.hypot(b,S)||1,T=b/E,y=S/E;for(;m!==x||M!==v;)r.has(M*t+m)||r.set(M*t+m,{step:f,dx:T,dz:y}),m+=b,M+=S,f++;g===u.length-2&&!r.has(v*t+x)&&r.set(v*t+x,{step:f,dx:T,dz:y})}}const o=Array.from(r.keys());for(let u=0;u<o.length;u++){const f=o[u],g=r.get(f),_=f%t,p=Math.floor(f/t);for(const[m,M]of[[-1,0],[1,0],[0,-1],[0,1]]){const x=_+m,v=p+M;if(x<0||v<0||x>=t||v>=e)continue;const b=v*t+x;i.tiles[b]===1&&!r.has(b)&&(r.set(b,{...g}),o.push(b))}}const a=Math.max(1,n.length),c=new Float32Array(a),l=new Float32Array(a*2);for(let u=0;u<n.length;u++){const[f,g]=n[u],_=Math.floor(f),p=Math.floor(g),m=r.get(p*t+_);c[u]=m?m.step:0,l[u*2+0]=m?m.dx:0,l[u*2+1]=m?m.dz:1}const h={uTime:{value:0},uTelegraph:{value:1}};let d=1;return{attach(u){u.setAttribute("aPathStep",new zn(c,1)),u.setAttribute("aPathDir",new zn(l,2))},patchMaterial(u){u.onBeforeCompile=f=>{f.uniforms.uTime=h.uTime,f.uniforms.uTelegraph=h.uTelegraph,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
            attribute float aPathStep;
            attribute vec2 aPathDir;
            varying float vPathStep;
            varying vec2 vPathDir;
            varying vec2 vTileUV;
            varying float vTopMask;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vPathStep = aPathStep;
            vPathDir = aPathDir;
            vTileUV = position.xz / 0.97;
            vTopMask = step(0.5, normal.y);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
            uniform float uTime;
            uniform float uTelegraph;
            varying float vPathStep;
            varying vec2 vPathDir;
            varying vec2 vTileUV;
            varying float vTopMask;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            if (uTelegraph > 0.001) {
              vec2 dir = normalize(vPathDir + vec2(1e-5, 0.0));
              float along = dot(vTileUV, dir);
              float across = abs(dot(vTileUV, vec2(-dir.y, dir.x)));
              float phase = (vPathStep + along) + across * 1.15 - uTime * 2.2;
              float chevron = smoothstep(0.65, 1.0, sin(phase * 6.28318));
              float edgeMask = smoothstep(0.46, 0.26, across);
              totalEmissiveRadiance += vec3(0.45, 0.85, 1.0) * (chevron * edgeMask * vTopMask * uTelegraph * 0.95);
            }`)},u.customProgramCacheKey=()=>"path-telegraph-v2"},setActive(u){d=u?1:0},update(u,f=1/60){h.uTime.value=u;const g=1-Math.exp(-5*Math.max(0,f));h.uTelegraph.value+=(d-h.uTelegraph.value)*g}}}const iM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,sM=`
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;

void main() {
  // CircleGeometry UVs are centered at (0.5, 0.5); work in polar space.
  vec2 c = vUv - 0.5;
  float r = length(c) * 2.0;          // 0 center .. 1 rim
  float ang = atan(c.y, c.x);

  // Outer boundary ring with a bright rim.
  float rim = smoothstep(0.86, 0.94, r) * (1.0 - smoothstep(0.96, 1.0, r));

  // Inner rune ring: dashes rotating one way.
  float inner = smoothstep(0.58, 0.64, r) * (1.0 - smoothstep(0.72, 0.78, r));
  float dashes = step(0.35, fract(ang * 3.8197 + uTime * 0.35)); // 12 spokes
  inner *= dashes;

  // Faint counter-rotating inner sigil ring.
  float sigil = smoothstep(0.3, 0.34, r) * (1.0 - smoothstep(0.4, 0.44, r));
  sigil *= step(0.5, fract(-ang * 2.5465 - uTime * 0.22)); // 8 spokes

  // Slow radial pulse sweeping outward.
  float pulse = 0.6 + 0.4 * sin(r * 12.0 - uTime * 2.2);

  float glow = (rim * 1.0 + inner * 0.8 + sigil * 0.5) * pulse;
  glow *= 1.0 - smoothstep(0.95, 1.0, r); // fade at the very edge

  vec3 col = mix(vec3(0.3, 0.8, 1.0), vec3(0.9, 0.98, 1.0), rim * 0.6);
  float a = clamp(glow, 0.0, 1.0) * uIntensity;
  gl_FragColor = vec4(col * (0.7 + glow * 1.3), a);
}
`,rM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,oM=`
uniform float uTime;
uniform float uIntensity;
uniform float uPhase;
varying vec2 vUv;

void main() {
  // vUv.y: 0 bottom .. 1 top. Rays are strongest at the ground and fade out
  // upward; u (around/along the plane) drives the shimmer.
  float up = vUv.y;
  float vertical = pow(1.0 - up, 1.6);            // bright at the base
  float horizontal = smoothstep(0.0, 0.25, vUv.x) * (1.0 - smoothstep(0.75, 1.0, vUv.x));

  // Upward drift: bright bands climb the ray over time.
  float climb = sin(up * 14.0 - uTime * 3.2 + uPhase) * 0.5 + 0.5;
  float bands = 0.55 + 0.45 * pow(climb, 2.0);

  // Per-ray flicker so neighbouring rays pulse out of sync.
  float flicker = 0.75 + 0.25 * sin(uTime * 2.6 + uPhase * 3.1);

  float a = vertical * horizontal * bands * flicker * uIntensity;
  vec3 col = mix(vec3(0.35, 0.85, 1.0), vec3(0.9, 0.99, 1.0), vertical * 0.6);
  gl_FragColor = vec4(col * (0.8 + bands * 0.8), a);
}
`,ka=10,iu=1.5,aM=.16,Ha=.95;function cM(){const i=new ke,t={uTime:{value:0},uIntensity:{value:1}},e=new Qe({uniforms:t,vertexShader:iM,fragmentShader:sM,transparent:!0,blending:$e,depthWrite:!1,side:Je}),n=new Dt(new ui(Ha,48),e);n.rotation.x=-Math.PI/2,n.position.y=.06,n.renderOrder=10,i.add(n);const s=[],r=new mn(aM,iu);r.translate(0,iu/2,0);for(let a=0;a<ka;a++){const c={uTime:{value:0},uIntensity:{value:1},uPhase:{value:a/ka*Math.PI*2}};s.push(c);const l=new Qe({uniforms:c,vertexShader:rM,fragmentShader:oM,transparent:!0,blending:$e,depthWrite:!1,side:Je}),h=new Dt(r,l),d=a/ka*Math.PI*2;h.position.set(Math.cos(d)*(Ha-.12),.05,Math.sin(d)*(Ha-.12)),h.rotation.y=-d+Math.PI/2,h.renderOrder=11,i.add(h)}let o=1;return{mesh:i,update(a){t.uTime.value=a,t.uIntensity.value=o;for(const l of s)l.uTime.value=a,l.uIntensity.value=o;const c=1+.06*Math.sin(a*1.7);i.scale.set(c,1+.12*Math.sin(a*1.7+1.2),c),i.rotation.y=a*.15,i.visible=o>.01},setIntensity(a){o=Math.max(0,Math.min(1,a))}}}const Ns=Math.PI*2,qt=(i,t)=>i+Math.random()*(t-i);class lM{constructor(){B(this,"dirX",.8);B(this,"dirZ",.6);B(this,"time",0)}update(t){this.time=t;const e=.55+.4*Math.sin(t*.05)+.15*Math.sin(t*.13);this.dirX=Math.cos(e),this.dirZ=Math.sin(e)}strengthAt(t,e){const n=this.time,s=t*this.dirX+e*this.dirZ,r=Math.max(0,Math.sin(s*.22-n*1.25));return .5+.25*Math.sin(n*.37+s*.05)+.65*r*r}}const Ye=new lM;class Rs{constructor(t,e,n,s,r=1){B(this,"mesh");B(this,"d");B(this,"n",0);B(this,"frame",0);this.cap=n,this.amp=s,this.slices=r,this.mesh=new Yn(t,e,Math.max(1,n)),this.mesh.instanceMatrix.setUsage(yn),this.mesh.instanceColor=new zn(new Float32Array(Math.max(1,n)*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.d=new Float32Array(Math.max(1,n)*6)}get count(){return this.n}add(t,e,n,s,r,o){if(this.n>=this.cap)return;const a=this.n*6;this.d[a]=t,this.d[a+1]=e,this.d[a+2]=n,this.d[a+3]=s,this.d[a+4]=r,this.d[a+5]=Math.random()*Ns;const c=this.mesh.instanceColor.array;c[this.n*3]=o.r,c[this.n*3+1]=o.g,c[this.n*3+2]=o.b,this.n++}finalize(){this.mesh.count=this.n;for(let t=0;t<this.n;t++)this.write(t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}update(){if(this.n===0)return;const t=this.slices,e=this.frame++%t;for(let n=e;n<this.n;n+=t)this.write(n);this.mesh.instanceMatrix.needsUpdate=!0}write(t){const e=t*6,n=this.d,s=n[e],r=n[e+1],o=n[e+2],a=n[e+3],c=n[e+4],l=n[e+5],h=Ye.strengthAt(s,o)*this.amp*(.85+.3*Math.sin(Ye.time*2.3+l)),d=Ye.dirX*h*c,u=Ye.dirZ*h*c,f=Math.cos(a)*c,g=Math.sin(a)*c,_=this.mesh.instanceMatrix.array,p=t*16;_[p]=f,_[p+1]=0,_[p+2]=-g,_[p+3]=0,_[p+4]=d,_[p+5]=c,_[p+6]=u,_[p+7]=0,_[p+8]=g,_[p+9]=0,_[p+10]=f,_[p+11]=0,_[p+12]=s,_[p+13]=r,_[p+14]=o,_[p+15]=1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function hM(){const i=new Ie(.04,.24,5);i.rotateX(Math.PI/2);const t=new k(16053751),e=new k(10133933),n=_t(i,(r,o)=>o>.01?e:t),s=new Le;return s.setAttribute("position",new ee([0,0,-.1,-.05,0,-.23,.05,0,-.23],3)),s.setAttribute("normal",new ee([0,1,0,0,1,0,0,1,0],3)),s.setAttribute("color",new ee([.9,.9,.92,.35,.37,.42,.35,.37,.42],3)),ue([n,s],!1)}function su(i){const t=[0,0,.07],e=[i*.17,0,.05],n=[i*.31,0,-.13],s=[0,0,-.09],r=[...t,...e,...n,...t,...n,...s],o=[.95,.96,.97,.7,.72,.76,.2,.22,.27,.95,.96,.97,.2,.22,.27,.92,.93,.95],a=new Le;return a.setAttribute("position",new ee(r,3)),a.setAttribute("normal",new ee(new Array(18).fill(0).map((c,l)=>l%3===1?1:0),3)),a.setAttribute("color",new ee(o,3)),a}class uM{constructor(t){B(this,"meshes");B(this,"bodies");B(this,"wings");B(this,"wingsL");B(this,"flocks",[]);B(this,"center");B(this,"body",new re);B(this,"tmp",new re);B(this,"wingM",new re);B(this,"q",new wn);B(this,"e",new En);B(this,"p",new U);B(this,"sc",new U);B(this,"zero",new re().makeScale(0,0,0));this.center=t.clone();const e=[{far:!1,n:5},{far:!1,n:6},{far:!0,n:9}];let n=0;for(const o of e)this.flocks.push({active:!1,delay:qt(1,6),far:o.far,slot:n,n:o.n,size:1,alt:6,speed:5,dirX:1,dirZ:0,x:0,z:0,travelled:0,total:1,seed:Math.random()*100,offs:new Float32Array(o.n*3),phase:new Float32Array(o.n),hz:new Float32Array(o.n)}),n+=o.n;const s=n,r=new Kt({vertexColors:!0,side:Je,roughness:.85});this.bodies=new Yn(hM(),r,s),this.wings=new Yn(su(1),r,s),this.wingsL=new Yn(su(-1),r,s);for(const o of[this.bodies,this.wings,this.wingsL]){o.instanceMatrix.setUsage(yn),o.count=s,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1;for(let a=0;a<s;a++){o.setMatrixAt(a,this.zero);const c=.78+Math.random()*.22;o.setColorAt(a,new k(c,c,c))}}this.meshes=[this.bodies,this.wings,this.wingsL]}spawn(t){const e=t.far?120:62,n=qt(0,Ns);t.dirX=Math.cos(n),t.dirZ=Math.sin(n);const s=qt(-(t.far?25:9),t.far?25:9);t.x=this.center.x-t.dirX*e-t.dirZ*s,t.z=this.center.z-t.dirZ*e+t.dirX*s,t.travelled=0,t.total=e*2,t.speed=t.far?qt(7,10):qt(4.5,6.5),t.alt=t.far?qt(14,22):qt(5,8.5),t.size=t.far?2.3:1,t.active=!0;for(let r=0;r<t.n;r++){const o=Math.ceil(r/2),a=r===0?0:r%2?1:-1;t.offs[r*3]=o*.9*t.size+qt(-.2,.2),t.offs[r*3+1]=a*o*.7*t.size+qt(-.15,.15),t.offs[r*3+2]=qt(-.25,.25)*t.size,t.phase[r]=qt(0,Ns),t.hz[r]=t.far?qt(5,7):qt(7,10)}}update(t,e){for(const n of this.flocks){if(!n.active)if(n.delay-=e,n.delay<=0)this.spawn(n);else continue;if(n.x+=n.dirX*n.speed*e,n.z+=n.dirZ*n.speed*e,n.travelled+=n.speed*e,n.travelled>n.total){n.active=!1,n.delay=n.far?qt(8,22):qt(5,16);for(let c=0;c<n.n;c++)this.hide(n.slot+c);continue}const s=-n.dirZ,r=n.dirX,o=Math.atan2(n.dirX,n.dirZ),a=Math.sin(t*.35+n.seed)>.72?.12:1;for(let c=0;c<n.n;c++){const l=n.offs[c*3],h=n.offs[c*3+1],d=n.offs[c*3+2];n.phase[c]+=e*Ns*n.hz[c]*(.4+.6*a);const u=Math.sin(t*1.1+n.seed+c)*.18*n.size;this.p.set(n.x-n.dirX*l+s*h,n.alt+d+u+Math.sin(n.phase[c])*.03*n.size,n.z-n.dirZ*l+r*h);const f=Math.sin(t*.7+n.seed+c*1.3)*.14,g=Math.cos(t*.9+n.seed+c)*.05-Math.sin(n.phase[c])*.03;this.e.set(g,o+Math.sin(t*.4+c)*.04,f,"YXZ"),this.q.setFromEuler(this.e),this.sc.setScalar(n.size),this.body.compose(this.p,this.q,this.sc);const _=n.slot+c;this.bodies.setMatrixAt(_,this.body);const p=Math.sin(n.phase[c])*.75*(.35+.65*a);this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(p)),this.wings.setMatrixAt(_,this.wingM),this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(-p)),this.wingsL.setMatrixAt(_,this.wingM)}}for(const n of this.meshes)n.instanceMatrix.needsUpdate=!0}hide(t){for(const e of this.meshes)e.setMatrixAt(t,this.zero)}dispose(){for(const t of this.meshes)t.geometry.dispose(),t.dispose();this.bodies.material.dispose()}}const ru=[1,.7,.2],ou=[.6,.08,0];class dM{constructor(t){B(this,"group",new ke);B(this,"birds");B(this,"fx",null);B(this,"camps",[]);B(this,"tower",null);B(this,"ratio",1);B(this,"lastTime",-1);this.birds=new uM(t);for(const e of this.birds.meshes)this.group.add(e)}attachFx(t){this.fx=t}addCampfire(t){this.camps.push({...t,acc:0,eacc:0})}setTower(t,e,n){this.tower={x:t,y:e,z:n,acc:0,eacc:0}}setShrineRatio(t){this.ratio=t}update(t){var s;const e=this.lastTime<0?0:Math.min(.1,Math.max(0,t-this.lastTime));this.lastTime=t,Ye.update(t),this.birds.update(t,e);for(const r of this.camps){const o=.85+.15*Math.sin(t*11+r.x)+.08*Math.sin(t*23+r.z);if((s=r.flames[0])==null||s.scale.set(1,o,1),r.flames[1]&&r.flames[1].scale.set(1,2-o,1),r.light.intensity=1.3+.5*o,!this.fx||e<=0)continue;const a=Ye.strengthAt(r.x,r.z);for(r.acc+=e*6;r.acc>=1;)r.acc-=1,this.fx.emitSmoke({x:r.x+qt(-.04,.04),y:r.y+.35,z:r.z+qt(-.04,.04),vx:Ye.dirX*a*qt(.5,.9),vy:qt(.55,.85),vz:Ye.dirZ*a*qt(.5,.9),life:qt(2.2,3.4),size:.22,size1:qt(.8,1.2),c0:[.5,.5,.52],c1:[.3,.3,.33],drag:.35,gain:.55,fadeIn:.25,fadePow:1.1,rot:qt(0,Ns),spin:qt(-.4,.4)});for(r.eacc+=e*3;r.eacc>=1;)r.eacc-=1,this.fx.emitGlow({x:r.x+qt(-.06,.06),y:r.y+.3,z:r.z+qt(-.06,.06),vx:Ye.dirX*a*.8+qt(-.2,.2),vy:qt(.9,1.5),vz:Ye.dirZ*a*.8+qt(-.2,.2),life:qt(.8,1.5),size:.05,size1:.01,c0:ru,c1:ou,drag:.3,gravity:.2,fadePow:1})}const n=this.tower;if(n&&this.fx&&e>0){const r=this.ratio,o=Ye.strengthAt(n.x,n.z),a=r>0;if(a)for(n.eacc+=e*(3+5*r);n.eacc>=1;)n.eacc-=1,this.fx.emitGlow({x:n.x+qt(-.08,.08),y:n.y,z:n.z+qt(-.08,.08),vx:Ye.dirX*o*qt(.6,1.1),vy:qt(.7,1.4),vz:Ye.dirZ*o*qt(.6,1.1),life:qt(1.5,2.6),size:.055,size1:.01,c0:ru,c1:ou,drag:.25,gravity:.15,fadePow:1});const c=a?2+(1-r)*9:9;for(n.acc+=e*c;n.acc>=1;){n.acc-=1;const l=a?.25+(1-r)*.6:.9,h=.55-l*.25;this.fx.emitSmoke({x:n.x+qt(-.07,.07),y:n.y+.05,z:n.z+qt(-.07,.07),vx:Ye.dirX*o*qt(.7,1.2),vy:qt(.6,1),vz:Ye.dirZ*o*qt(.7,1.2),life:a?qt(2.2,3.2):qt(3,4.5),size:a?.14:.2,size1:a?qt(.5,.8):qt(1.1,1.7),c0:[h,h,h+.02],c1:[h*.55,h*.55,h*.6],drag:.3,gain:.3+l*.55,fadeIn:.3,fadePow:1.1,rot:qt(0,Ns),spin:qt(-.4,.4)})}}}dispose(){this.birds.dispose()}}const Ga=Math.PI*2,fM=Math.cos(Math.PI/8),ws=i=>Math.min(1,Math.max(0,i)),au=(i,t,e)=>i+(t-i)*e,Ss=2.03,cu=2.5,pM=2.27,mM=2.64;function gM(i){return i<=1?au(.52,.44,(i-.2)/.8):au(.44,.34,(i-1)/.85)}const io=i=>gM(i)*fM,_M=new k(8224906),lu=new k(11975362),vM=new k(5666890),Fi=new k(12896205),hu=new k(8007463),MM=new k(10897722),xM=new k(5913378),so=new k(2829619),yM=new k(460811);function wM(){const i=new ke,t=new k,e=(()=>{let ut=4242;return()=>((ut=ut*16807%2147483647)-1)/2147483646})(),n=(ut,z,tt,ft)=>{t.lerpColors(_M,lu,ws(z/ft)),t.multiplyScalar(.92+Ge(ut*4,z*4,tt*4)*.16);const ct=ws(1-z/.6)*.75+(Ge(ut*2,z*3,tt*2)>.88?.3:0);return t.lerp(vM,ws(ct)*.75),t},s=[],r=(ut,z,tt,ft,ct=1,yt)=>{const St=new pe(ut,z,tt,8,ct);St.rotateY(Math.PI/8),St.translate(0,ft,0),s.push(_t(St,yt?()=>yt:(Y,st,rt)=>n(Y,st,rt,2.1),.07))};r(.7,.72,.1,.05),r(.62,.64,.1,.15),r(.44,.52,.8,.6,8),r(.5,.5,.06,1,1,Fi),r(.34,.44,.85,1.425,8),r(.52,.36,.13,1.915,2,Fi),r(.55,.55,.05,2.005,1,Fi);for(let ut=0;ut<16;ut++){const z=ut/16*Ga,tt=new Zt(.15,.17,.09);tt.rotateY(z),tt.translate(Math.sin(z)*.5,Ss+.085,Math.cos(z)*.5),s.push(_t(tt,(ft,ct,yt)=>n(ft,ct,yt,2.6),.08))}r(.24,.26,.1,Ss+.05);const o=new pe(.21,.12,.1,10);o.translate(0,Ss+.15,0),s.push(_t(o,()=>so));const a=new en(.21,.02,5,10);a.rotateX(Math.PI/2),a.translate(0,Ss+.2,0),s.push(_t(a,()=>so));for(let ut=0;ut<8;ut++){const z=ut/8*Ga+Math.PI/8,tt=Math.sin(z)*.37,ft=Math.cos(z)*.37,ct=new pe(.03,.036,.8,6);ct.translate(tt,2.43,ft),s.push(_t(ct,(St,Y,st)=>n(St,Y,st,3),.06));const yt=new Zt(.09,.05,.09);yt.rotateY(z),yt.translate(tt,Ss+.025,ft),s.push(_t(yt,()=>Fi))}r(.42,.42,.06,2.84,1,Fi);const c=new Ie(.6,.5,8,2);c.rotateY(Math.PI/8),c.translate(0,3.12,0),s.push(_t(c,(ut,z)=>t.lerpColors(hu,MM,ws((z-2.87)/.5)),.13)),r(.6,.62,.05,2.89,1,hu);const l=new tn(.05,0);l.translate(0,3.4,0),s.push(_t(l,()=>so));const h=new pe(.012,.014,.4,5);h.translate(0,3.58,0),s.push(_t(h,()=>so));{const ut=io(.4),z=new Zt(.22,.36,.05);z.translate(0,.38,ut),s.push(_t(z,()=>yM));const tt=new Zt(.19,.33,.02);tt.translate(0,.37,ut-.012),s.push(_t(tt,()=>xM,.1));for(const St of[-1,1]){const Y=new Zt(.05,.4,.075);Y.translate(St*.15,.4,ut+.01),s.push(_t(Y,()=>Fi,.06))}const ft=new Zt(.36,.07,.08);ft.translate(0,.6,ut+.01),s.push(_t(ft,()=>Fi,.06));const ct=new Zt(.07,.09,.09);ct.translate(0,.65,ut+.012),s.push(_t(ct,()=>lu));const yt=new Zt(.42,.05,.17);yt.translate(0,.225,.6),s.push(_t(yt,(St,Y,st)=>n(St,Y,st,2),.08))}const d=new k(4160060),u=new k(3107381);for(let ut=0;ut<7;ut++){const z=.28+e()*.75,tt=-Math.PI/2+(e()-.5)*1.1,ft=io(z)+.02,ct=new tn(.05+e()*.05,0);ct.scale(1.2,1,.7),ct.translate(Math.sin(tt)*ft,z,Math.cos(tt)*ft),s.push(_t(ct,()=>e()<.5?d:u,.1))}for(let ut=0;ut<4;ut++){const z=e()*Ga,tt=Ws(.35+e()*.3,e);tt.translate(Math.sin(z)*(.82+e()*.12),.02,Math.cos(z)*(.82+e()*.12)),s.push(tt)}const f=new Dt(ue(s,!1),new Kt({vertexColors:!0,roughness:.9,metalness:.02}));f.castShadow=!0,f.receiveShadow=!0,i.add(f);const g=new k(1,.6,.2),_=new Ce({color:g.clone()});{const ut=[],z=[[90,.85],[-90,.85],[45,1.3],[-45,1.3],[135,1.3],[-135,1.3],[180,.95]];for(const[tt,ft]of z){const ct=tt*Math.PI/180,yt=new Zt(.06,.15,.03);yt.rotateY(ct);const St=io(ft)+.012;yt.translate(Math.sin(ct)*St,ft,Math.cos(ct)*St),ut.push(yt);const Y=new Zt(.075,.025,.035);Y.rotateY(ct),Y.translate(Math.sin(ct)*(St+.001),ft+.085,Math.cos(ct)*(St+.001)),ut.push(Y)}i.add(new Dt(ue(ut,!1),_))}const p=(ut,z)=>new Ce({color:ut,transparent:!0,opacity:z,blending:$e,depthWrite:!1}),m=Ss+.2,M=new Dt(new Ie(.1,.38,7),p(16743199,.85));M.position.y=m+.19;const x=new Dt(new Ie(.055,.25,6),p(16766814,.95));x.position.y=m+.125;const v=new Dt(new ui(.16,12),p(16742943,.9));v.rotation.x=-Math.PI/2,v.position.y=m+.012,i.add(M,x,v);const b=new Dt(new bn(.13,0),new Kt({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.25,metalness:.1}));b.scale.set(.85,1.4,.85),b.position.y=cu,b.castShadow=!1,i.add(b);const S=new Ji(16754240,1.8,5.5,1.5);S.position.set(0,2.45,0),i.add(S);const E=new ke;E.position.set(0,3.7,0);const T=.4,y=new mn(T,.16,8,1);y.translate(T/2,0,0);const w=new Dt(y,new Kt({color:12131356,side:Je,roughness:.8}));E.add(w),i.add(E);const C=y.attributes.position,P=Float32Array.from({length:C.count},(ut,z)=>C.getX(z)),L=14,F=[[45,.35,0,.22,.012],[-45,.45,-.05,.26,.012],[0,.75,.12,.3,.013],[90,.55,0,.3,.013],[-90,.9,.06,.34,.013],[135,.5,-.05,.34,.013],[-135,.7,.05,.38,.014],[45,.95,.08,.4,.014],[0,1.15,-.1,.42,.014],[-45,1.2,0,.5,.017],[90,1.1,-.08,.55,.017],[45,1.4,.05,.6,.018],[-90,.3,0,.9,.021],[0,1,.1,.8,.022]],X=new Ce({vertexColors:!0}),O=new Ce({vertexColors:!0}),q=9,N=(ut,z,tt)=>{const ft=new k(.035,.04,.055),ct=tt?new k(1.7,.55,.12):new k(.09,.1,.13),yt=[],St=(Lt,bt,Tt,wt,Ot,xt)=>{const I=Math.hypot(Tt-Lt,wt-bt),A=Math.atan2(wt-bt,Tt-Lt),$=new Zt(Ot,I*1.06,xt?.016:.012);$.rotateZ(A-Math.PI/2),$.translate((Lt+Tt)/2,(bt+wt)/2,xt?.003:0),yt.push(_t($,()=>xt?ct:ft))},Y=[[0,0]];let st=0,rt=0,Mt=Math.PI/2+(e()-.5)*.5;const D=6;for(let Lt=0;Lt<D;Lt++)Mt=Math.min(Math.PI/2+.9,Math.max(Math.PI/2-.9,Mt+(e()-.5)*1.1)),st+=Math.cos(Mt)*(ut/D),rt+=Math.sin(Mt)*(ut/D),Y.push([st,rt]);for(let Lt=0;Lt<D;Lt++)St(Y[Lt][0],Y[Lt][1],Y[Lt+1][0],Y[Lt+1][1],z,!1),St(Y[Lt][0],Y[Lt][1],Y[Lt+1][0],Y[Lt+1][1],z*.42,!0);for(const Lt of[2,4]){const[bt,Tt]=Y[Lt],wt=e()<.5?-1:1,Ot=Math.PI/2+wt*(.7+e()*.5),xt=ut*.28;St(bt,Tt,bt+Math.cos(Ot)*xt,Tt+Math.sin(Ot)*xt,z*.7,!1),St(bt,Tt,bt+Math.cos(Ot)*xt,Tt+Math.sin(Ot)*xt,z*.3,!0)}for(let Lt=0;Lt<2;Lt++){const[bt,Tt]=Y[1+Math.floor(e()*D)],wt=new Zt(z*1.6,z*1.3,.014);wt.rotateZ(e()*3),wt.translate(bt+(e()-.5)*z*3,Tt,.001),yt.push(_t(wt,()=>ft))}return ue(yt,!1)},j=[],et=new re,ht=.11;return F.forEach(([ut,z,tt,ft,ct],yt)=>{const St=ut*Math.PI/180,Y=yt>=q,st=new Dt(N(ft,ct,Y),Y?O:X),rt=new U(Math.sin(St),0,Math.cos(St)),Mt=new U(Math.cos(St),0,-Math.sin(St)),D=new U(0,1,0),Lt=rt.clone().multiplyScalar(Math.cos(ht)).addScaledVector(D,Math.sin(ht)),bt=D.clone().multiplyScalar(Math.cos(ht)).addScaledVector(rt,-Math.sin(ht));et.makeBasis(Mt,bt,Lt),st.quaternion.setFromRotationMatrix(et),st.position.copy(rt).multiplyScalar(io(z)+.008).addScaledVector(D,z).addScaledVector(Mt,tt),st.visible=!1,i.add(st),j.push(st)}),{group:i,crystal:b,light:S,flames:[M,x,v],cracks:j,crystalHomeY:cu,crystalBrokenY:pM,topY:mM,setState:(ut,z)=>{const tt=1-ws(ut);for(let Y=0;Y<L;Y++){const st=ws((tt*L-Y)/1.4);j[Y].visible=tt*L>Y,j[Y].scale.setScalar(Math.max(.06,st))}const ft=ut>0,ct=.9+.1*Math.sin(z*9)+.05*Math.sin(z*21);_.color.copy(g).multiplyScalar(ft?(.35+.9*ut)*ct:.02),O.color.setScalar(ft?(.35+.9*tt)*ct:.05),E.rotation.y=Math.atan2(-Ye.dirZ,Ye.dirX);const yt=Ye.strengthAt(i.position.x,i.position.z),St=.02+.04*yt;for(let Y=0;Y<C.count;Y++){const st=P[Y];C.setZ(Y,Math.sin(st*12-z*(7+3*yt))*St*(st/T))}C.needsUpdate=!0}}}const Jd=12178406,SM=6002128,Eo=new U(8,18,8),Xi=Math.PI*2;function ro(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function bM(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=ro(n,s,e),h=ro(n+1,s,e),d=ro(n,s+1,e),u=ro(n+1,s+1,e);return l+(h-l)*a+(d-l)*c+(l-h-d+u)*a*c}function si(i,t,e=0,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=bM(i*r,t*r,e+c*17)*s,a+=s,s*=.5,r*=2.03;return o/a}const De=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},EM=new k(4027456),TM=new k(5937736),AM=new k(8830812),CM=new k(10729570),RM=new k(4951893);function Ll(i,t,e){const n=si(i*.35,t*.35,1,3),s=si(i*1.3+9,t*1.3,2,2),r=si(i*.12,t*.12,3,2),o=si(i*.7-5,t*.7+3,4,2);return e.copy(TM),e.lerp(EM,De(.38,.7,n)*.85),e.lerp(AM,De(.52,.8,s)*.55),e.lerp(CM,De(.6,.8,r)*.5),e.lerp(RM,De(.62,.82,o)*.4),e}function uu(i,t){return si(i*.04,t*.04,11,3)}function PM(i,t){const e=i.width,n=i.height,s=e/2,r=n/2;return(o,a)=>{const c=o<0?-o:o>e?o-e:0,l=a<0?-a:a>n?a-n:0,h=Math.hypot(c,l);let d=-.02+Math.min(h,.6)/.6*.02;const u=De(3,42,h),f=(si(o*.045,a*.045,5,4)-.35)*2,g=Math.abs(si(o*.03+50,a*.03,6,3)*2-1),_=1-De(68,92,Math.hypot(o-s,a-r));if(d+=u*u*(Math.max(0,f)*8+g*5)*_,d+=(si(o*.5,a*.5,7,2)-.5)*.08*De(.5,3,h),a>n-.3){const p=Math.abs(o-t.extX(a)),m=De(n-.3,n+1.2,a),M=1-De(1.4,3+Math.max(d,0)*1.2,p);d+=($v-d)*M*m}return d}}function IM(i){const t=new ke;t.position.copy(i);const e=300,n=new di(e,32,20),s=n.attributes.position,r=new Float32Array(s.count*3),o=new k(Jd),a=new k(SM),c=Eo.clone().normalize(),l=new k,h=new U;for(let _=0;_<s.count;_++){h.set(s.getX(_),s.getY(_),s.getZ(_)).normalize();const p=Math.pow(Math.max(0,h.y),.55);l.copy(o).lerp(a,p);const m=Math.max(0,h.dot(c)),M=Math.pow(m,28)*.9+Math.pow(m,6)*.22;l.r+=M*1,l.g+=M*.88,l.b+=M*.62,r[_*3]=l.r,r[_*3+1]=l.g,r[_*3+2]=l.b}n.setAttribute("color",new Pe(r,3));const d=new Dt(n,new Ce({vertexColors:!0,side:an,fog:!1,depthWrite:!1}));d.renderOrder=-10,d.frustumCulled=!1,t.add(d);const u=c.clone().multiplyScalar(e*.88),f=new Dt(new ui(11,28),new Ce({color:16774870,fog:!1,depthWrite:!1}));f.position.copy(u),f.lookAt(0,0,0),f.renderOrder=-9,t.add(f);const g=new Dt(new ui(34,28),new Ce({color:16770728,transparent:!0,opacity:.16,blending:$e,fog:!1,depthWrite:!1}));return g.position.copy(u).multiplyScalar(.999),g.lookAt(0,0,0),g.renderOrder=-9,t.add(g),t}function LM(i){const t=(()=>{let c=31337;return()=>((c=c*16807%2147483647)-1)/2147483646})(),e=[],n=new k,s=new k(16777215),r=new k(11846876);for(let c=0;c<10;c++){const l=t()*Xi,h=(58+t()*50)*.67*.67,d=Math.cos(l)*h,u=Math.sin(l)*h,f=12+t()*11,g=5+Math.floor(t()*4),_=3+t()*3;for(let p=0;p<g;p++){const m=2.2+t()*2.6,M=new tn(m,1);M.scale(1.5,.6,1),M.translate(d+(p-g/2)*_*.5+(t()-.5)*2,f+t()*1.2,u+(t()-.5)*_),e.push(_t(M,(x,v)=>n.copy(r).lerp(s,Math.min(1,Math.max(0,(v-(f-1))/3))),.04))}}const o=new Dt(ue(e,!1),new Kt({vertexColors:!0,roughness:1,flatShading:!0,emissive:8623277,emissiveIntensity:.45}));o.castShadow=!1,o.receiveShadow=!1;const a=new ke;return a.position.copy(i),a.add(o),a}const DM=new k(3104310),du=new k(7041664),UM=new k(15857145),NM=new k(8022602),FM=new k(11049072),BM=new k(9144954);function OM(i,t){const e=new ke,n=i.width,s=i.height,r=new U(n/2,0,s/2),o=PM(i,t),a=Js(i),c=(g,_)=>{const p=g<0?-g:g>n?g-n:0,m=_<0?-_:_>s?_-s:0;return Math.hypot(p,m)},l=(()=>{let g=20260;return()=>((g=g*16807%2147483647)-1)/2147483646})();{const m=new Float32Array(43923),M=y=>Math.sign(y)*Math.pow(Math.abs(y),1.8)*(190/2);for(let y=0;y<=120;y++)for(let w=0;w<=120;w++){const C=r.x+M(w/120*2-1),P=r.z+M(y/120*2-1),L=(y*121+w)*3;m[L]=C,m[L+1]=o(C,P),m[L+2]=P}const x=[];for(let y=0;y<120;y++)for(let w=0;w<120;w++){const C=y*121+w,P=C+1,L=C+121,F=L+1;x.push(C,L,P,P,L,F)}const v=new Le;v.setAttribute("position",new Pe(m,3)),v.setIndex(x),v.computeVertexNormals();const b=v.attributes.normal,S=new Float32Array(121*121*3),E=new k;for(let y=0;y<121*121;y++){const w=m[y*3],C=m[y*3+1],P=m[y*3+2],L=c(w,P),F=De(6,40,L);Ll(w,P,E),E.lerp(DM,De(.45,.62,uu(w,P))*F*.8);const X=1-b.getY(y);E.lerp(du,De(.16,.36,X)*Math.max(F,.35)),E.lerp(du,De(7,12,C)),E.lerp(UM,De(15,20,C));for(const O of a){const q=Math.hypot(w-O.x,P-O.z);q<O.r&&E.lerp(BM,(1-De(O.r*.45,O.r,q))*.55)}C<-.04?E.lerp(NM,De(-.04,-.2,C)):P>s-.5&&C<.05&&E.lerp(FM,.35),S[y*3]=E.r,S[y*3+1]=E.g,S[y*3+2]=E.b}v.setAttribute("color",new Pe(S,3));const T=new Dt(v,new Kt({vertexColors:!0,roughness:.95,metalness:0}));T.receiveShadow=!0,e.add(T)}const h=[];{const g=[];for(let m=0;m<38;m++){const M=m/38*Xi+(l()-.5)*.12,x=56+l()*34,v=r.x+Math.cos(M)*x,b=r.z+Math.sin(M)*x,S=Math.min(1,Math.max(0,.5-(Math.cos(M)+Math.sin(M))*.35)),E=8+l()*8,T=(14+l()*18)*(.5+.5*S),y=bo(E,T,9,l,T*.6,7);y.rotateY(l()*Xi),y.translate(v,o(v,b)-1.5,b),g.push(y),h.push({x:v,z:b,r:E})}const p=new Dt(ue(g,!1),new Kt({vertexColors:!0,roughness:.9}));e.add(p)}const d=[];{const g=E=>ue(E,!1),_=[g(zo(1,l)),g(zo(1.25,l)),g(Il(1,l,0)),g(jo(1,l,0))],p=new Kt({vertexColors:!0,roughness:.88}),m=_.map(E=>new Rs(E,p,400,.03,1)),M=new Set,x=1.5,v=500,b=new k;let S=0;for(let E=0;E<6e3&&S<v;E++){const T=-70+l()*(n+140),y=-70+l()*(s+140),w=c(T,y),C=T<0||y<0;if(w<(C?15:3.4)||Tv(a,T,y,1)||y>s-1&&Math.abs(T-t.extX(y))<4.2||h.some(pt=>Math.hypot(T-pt.x,y-pt.z)<pt.r*1.15))continue;const P=uu(T,y),L=1-De(2.4,30,w)*.55;if(l()>De(.4,.62,P)*L)continue;const F=o(T,y);if(F<-.02||F>4.2||Math.max(Math.abs(o(T+1,y)-F),Math.abs(o(T-1,y)-F),Math.abs(o(T,y+1)-F),Math.abs(o(T,y-1)-F))>.45)continue;const O=Math.floor(T/x)*100003+Math.floor(y/x);if(M.has(O))continue;M.add(O);const q=De(1.5,4.2,F),N=l(),j=q>.55?N<.8?1:0:N<.38?0:N<.5?1:N<.82?2:3,et=.85+l()*.7+De(10,60,w)*.4,ht=.88+l()*.22;b.setRGB(ht,ht*(.97+l()*.06),ht),m[j].add(T,F-.04,y,l()*Xi,et,b),S++}for(const E of m)E.finalize(),E.mesh.castShadow=!1,E.mesh.receiveShadow=!1,e.add(E.mesh),d.push(E)}{const g=[],_=new k(7371402),p=new k(5666890),m=new k(8034876);for(let M=s+1.2;M<s+26;M+=.9+l()*.6)for(const x of[-1,1]){const v=.5+.8*De(s,s+8,M),b=t.extX(M)+x*(v+.15+l()*.7),S=o(b,M);if(l()<.6){const E=new tn(.1+l()*.14,0);E.scale(1.2,.7,1.1),E.rotateY(l()*Xi),E.translate(b,Math.max(S,$c-.03)+.03,M),g.push(_t(E,()=>l()>.4?_:p,.1))}else for(let E=0;E<4;E++){const T=.3+l()*.25,y=new Ie(.014,T,4);y.translate(b+(l()-.5)*.1,Math.max(S,$c)+T/2-.02,M+(l()-.5)*.1),g.push(_t(y,()=>m))}}if(g.length){const M=new Dt(ue(g,!1),new Kt({vertexColors:!0,roughness:.9,side:Je}));M.castShadow=!1,e.add(M)}}const u=IM(r),f=LM(r);return e.add(u,f),{group:e,heightAt:o,update:(g,_)=>{f.rotation.y=g*.006;for(const p of d)p.update()}}}function zM(){const i=[],t=[],e=[],s=(o,a,c,l)=>{i.push(o,a,c),t.push(0,1,0),e.push(l,l,l)};for(let o=0;o<5;o++){const a=o/5*Xi+o*.7,c=Math.cos(a),l=Math.sin(a),h=.015+o%2*.012,d=Math.cos(a*2.1)*h,u=Math.sin(a*2.1)*h,f=.1+o%3*.04,g=.02,_=.035,p=(S,E,T)=>{const y=E*E*_*6;s(d+S*c+y*l,E,u-S*l+y*c,T)},m=[-g,0,.5],M=[g,0,.5],x=[-g*.6,f*.55,.8],v=[g*.6,f*.55,.8],b=[0,f,1];for(const S of[[m,M,x],[M,v,x],[x,v,b]])for(const E of S)p(E[0],E[1],E[2])}const r=new Le;return r.setAttribute("position",new ee(i,3)),r.setAttribute("normal",new ee(t,3)),r.setAttribute("color",new ee(e,3)),r}function kM(i,t,e){const n=new ke,s=Js(i),r=i.width,o=i.height,a=(()=>{let v=7777;return()=>((v=v*16807%2147483647)-1)/2147483646})(),c=(v,b)=>b>o-1.2&&Math.abs(v-e.extX(b))<2.2,l=[];for(let v=0;v<o;v++)for(let b=0;b<r;b++){const S=i.tiles[v*r+b];if(S===0){const E=6+Math.floor(a()*4);for(let T=0;T<E;T++)l.push([b+.08+a()*.84,v+.08+a()*.84])}else if(S===1){const E=[[-1,0,.02,.5],[1,0,.98,.5],[0,-1,.5,.02],[0,1,.5,.98]];for(const[T,y,w,C]of E){const P=b+T,L=v+y;if(!(P<0||L<0||P>=r||L>=o)&&i.tiles[L*r+P]===0)for(let F=0;F<2;F++)l.push([b+w+(T===0?(a()-.5)*.8:0),v+C+(y===0?(a()-.5)*.8:0)])}}}for(let v=0;v<2600;v++){const b=-9+a()*(r+18),S=-9+a()*(o+18);if(b>=0&&b<=r&&S>=0&&S<=o)continue;const E=b<0?-b:b>r?b-r:0,T=S<0?-S:S>o?S-o:0,y=Math.hypot(E,T);(b<0||S<0)&&y<6.5||c(b,S)||s.some(w=>Math.hypot(b-w.x,S-w.z)<w.r*.6)||a()>1-y/12&&l.push([b,S])}const d=Math.min(4200,l.length),u=new Rs(zM(),new Kt({vertexColors:!0,roughness:1,side:Je}),Math.max(1,d),.3,3),f=new k;for(let v=0;v<d;v++){const[b,S]=l[v];Ll(b,S,f).multiplyScalar(1.1+a()*.35),u.add(b,t(b,S)-.005,S,a()*Xi,.8+a()*.7,f)}u.finalize(),u.mesh.castShadow=!1,u.mesh.receiveShadow=!0,n.add(u.mesh);const g=[16315626,16767050,15757466,10976230,16751164].map(v=>new k(v)),_=new k(5212732),p=[],m=(v,b)=>{const S=g[Math.floor(a()*g.length)],E=3+Math.floor(a()*4);for(let T=0;T<E;T++){const y=v+(a()-.5)*.5,w=b+(a()-.5)*.5,C=t(y,w),P=.06+a()*.05,L=new Zt(.008,P,.008);L.translate(y,C+P/2,w),p.push(_t(L,()=>_));const F=new tn(.026+a()*.01,0);F.scale(1,.55,1),F.translate(y,C+P+.008,w),p.push(_t(F,()=>S,.08))}};let M=0;for(let v=0;v<400&&M<42;v++){const b=Math.floor(a()*r),S=Math.floor(a()*o);i.tiles[S*r+b]===0&&(m(b+.15+a()*.7,S+.15+a()*.7),M++)}let x=0;for(let v=0;v<400&&x<30;v++){const b=a()<.5,S=b?r+.8+a()*8:a()*r,E=b?a()*(o+8):o+.8+a()*8;c(S,E)||(m(S,E),x++)}if(p.length){const v=new Dt(ue(p,!1),new Kt({vertexColors:!0,roughness:.8}));v.castShadow=!1,n.add(v)}return{group:n,update:()=>u.update()}}function fu(i,t,e=42){const n=Math.sin(i*12.9898+t*78.233+e)*43758.5453;return n-Math.floor(n)}const pu=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},HM=new k(10126424),GM=new k(4155963);function VM(i,t,e){const n=i.width,s=i.height,r=4,o=new mn(n,s,n*r,s*r),a=o.attributes.position,c=new Float32Array(a.count*3),l=new k,h=(_,p)=>{if(_<0||p<0||_>=n||p>=s)return!1;const m=p*n+_;return i.tiles[m]===1&&!e.has(m)},d=(_,p)=>_>=0&&p>=0&&_<n&&p<s&&t.riverCells.has(p*n+_),u=(_,p,m,M)=>{const x=Math.max(m-_,0,_-(m+1)),v=Math.max(M-p,0,p-(M+1));return Math.hypot(x,v)};for(let _=0;_<a.count;_++){const p=a.getX(_)+n/2,m=s/2-a.getY(_),M=Math.min(n-1,Math.max(0,Math.floor(p))),x=Math.min(s-1,Math.max(0,Math.floor(m)));Ll(p,m,l),l.multiplyScalar(M+x&1?.97:1.03);let v=9,b=9;for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){const y=M+T,w=x+E;h(y,w)&&(v=Math.min(v,u(p,m,y,w))),d(y,w)&&(b=Math.min(b,u(p,m,y,w)))}const S=si(p*3,m*3,21,2);l.lerp(HM,(1-pu(0,.5,v-(S-.5)*.3))*.5),l.lerp(GM,(1-pu(0,.55,b))*.45),c[_*3]=l.r,c[_*3+1]=l.g,c[_*3+2]=l.b}o.setAttribute("color",new Pe(c,3));const f=new Kt({color:16777215,vertexColors:!0,roughness:.88,metalness:.02,roughnessMap:Oo(256,35,6),bumpMap:Oo(256,35,6),bumpScale:.015}),g=new Dt(o,f);return g.rotation.x=-Math.PI/2,g.position.set(n/2,.005,s/2),g.receiveShadow=!0,g}function WM(i,t,e){const n=i.width,s=i.height,r=(()=>{let d=4711;return()=>((d=d*16807%2147483647)-1)/2147483646})(),o=[9078137,10196100,7828588,11050890,7303288].map(d=>new k(d)),a=new k(5929546),c=[],l=(d,u,f,g,_)=>{const p=new tn(g,0);p.scale(1.25,.6,1.1),p.rotateY(r()*Math.PI*2),p.translate(d,u,f);const m=_?a:o[Math.floor(r()*o.length)];c.push(_t(p,()=>m,.1))};for(let d=0;d<s;d++)for(let u=0;u<n;u++){const f=d*n+u;if(i.tiles[f]!==1||t.has(f))continue;for(let _=0;_<5;_++)l(u+.1+r()*.8,.048,d+.1+r()*.8,.025+r()*.03,!1);const g=[[-1,0],[1,0],[0,-1],[0,1]];for(const[_,p]of g){const m=u+_,M=d+p;if(m<0||M<0||m>=n||M>=s)continue;const x=M*n+m;if(!(i.tiles[x]===1||e.has(x)))for(let v=0;v<3;v++){const b=-.38+r()*.76,S=.5+(r()-.5)*.05,E=u+.5+(_!==0?_*S:b),T=d+.5+(p!==0?p*S:b);l(E,.04,T,.05+r()*.05,r()<.2)}}}if(!c.length)return null;const h=new Dt(ue(c,!1),new Kt({vertexColors:!0,roughness:.92}));return h.castShadow=!0,h.receiveShadow=!0,h}function XM(i,t){const e=i.width,n=i.height,s=[],r=new k(8017462),o=new k(6965806),a=new Set,c=(()=>{let g=91;return()=>((g=g*16807%2147483647)-1)/2147483646})(),l=(g,_)=>{const p=_*e+g;return i.tiles[p]===1||t.riverCells.has(p)},h=(g,_)=>{const p=`${g.toFixed(2)},${_.toFixed(2)}`;if(a.has(p))return;a.add(p);const m=new Zt(.06,.3+c()*.04,.06);m.rotateY(c()*.6),m.translate(g,.15,_),s.push(_t(m,()=>c()<.5?r:o,.08))},d=(g,_,p,m)=>{const M=Math.hypot(p-g,m-_),x=Math.abs(p-g)>Math.abs(m-_);for(const v of[.12,.24]){const b=x?new Zt(M,.028,.03):new Zt(.03,.028,M);b.translate((g+p)/2,v,(_+m)/2),s.push(_t(b,()=>o,.08))}},u=.07;for(let g=0;g<e*2;g++){const _=g*.5,p=_+.5;l(Math.min(e-1,Math.floor(_+.25)),n-1)||(h(_,n+u),h(p,n+u),d(_,n+u,p,n+u))}for(let g=0;g<n*2;g++){const _=g*.5,p=_+.5;l(e-1,Math.min(n-1,Math.floor(_+.25)))||(h(e+u,_),h(e+u,p),d(e+u,_,e+u,p))}if(!s.length)return null;const f=new Dt(ue(s,!1),new Kt({vertexColors:!0,roughness:.9}));return f.castShadow=!0,f.receiveShadow=!0,f}function YM(i,t,e=Math.PI*.72){const s=Js(t).filter(u=>u.x>t.width);if(s.length===0)return;const r=s.reduce((u,f)=>f.z>u.z?f:u),o=Math.cos(e),a=Math.sin(e),c=r.r+2.2,l=(u,f)=>{const g=u-r.x,_=f-r.z;return[r.x+g*o+_*a,r.z-g*a+_*o]},h=new Set(i.runes);for(const u of i.campfires){for(const f of u.flames)h.add(f);h.add(u.light)}i.group.updateMatrixWorld(!0);const d=new U;i.group.traverse(u=>{if(h.has(u)||!(u instanceof Dt)||!u.geometry)return;if(u.getWorldPosition(d),d.lengthSq()>.5){if(Math.hypot(d.x-r.x,d.z-r.z)<=c){const[m,M]=l(u.position.x,u.position.z);u.position.set(m,u.position.y,M),u.rotation.y+=e}return}const f=u.geometry.clone(),g=f.attributes.position,_=f.attributes.normal;if(!g)return;let p=!1;for(let m=0;m+2<g.count;m+=3){const M=(g.getX(m)+g.getX(m+1)+g.getX(m+2))/3,x=(g.getZ(m)+g.getZ(m+1)+g.getZ(m+2))/3;if(!(Math.hypot(M-r.x,x-r.z)>c)){p=!0;for(let v=0;v<3;v++){const b=m+v,[S,E]=l(g.getX(b),g.getZ(b));if(g.setX(b,S),g.setZ(b,E),_){const T=_.getX(b),y=_.getZ(b);_.setX(b,T*o+y*a),_.setZ(b,-T*a+y*o)}}}}p&&(g.needsUpdate=!0,_&&(_.needsUpdate=!0),f.computeBoundingSphere(),u.geometry=f)})}function qM(i,t,e){const n=new ke,s=i.width,r=i.height,o=(()=>{let O=5150;return()=>((O=O*16807%2147483647)-1)/2147483646})(),c=Js(i).filter(O=>O.x>s).reduce((O,q)=>!O||q.z>O.z?q:O,null),l=e.extX(r+2.2),h=new U(l+1.5,0,r+2.1),d=new U((l+s)*.52,0,r+3.35),u=new U(s+1.55,0,r+1.55),f=c?new U(c.x-1.35,0,c.z+1.35):new U(s+2.2,0,r*.62),g=new iv([h,d,u,f]),_=[],p=[9143931,10196359,7763310,10722443].map(O=>new k(O)),m=new k(5667400),M=new k(6045222),x=new k(5791339),v=26;for(let O=0;O<=v;O++){const q=O/v,N=g.getPoint(q),j=g.getTangent(q),et=-j.z,ht=j.x,pt=(o()-.5)*.42,ut=N.x+et*pt,z=N.z+ht*pt,tt=t(ut,z),ft=new tn(.24+o()*.09,0);ft.scale(1.35,.24,1.05),ft.rotateY(Math.atan2(j.x,j.z)+(o()-.5)*.45),ft.translate(ut,tt+.025,z);const ct=p[Math.floor(o()*p.length)];if(_.push(_t(ft,(yt,St)=>St<tt+.028&&o()<.35?m:ct,.09)),o()<.65){const yt=o()<.5?-1:1,St=N.x+et*yt*(.42+o()*.25),Y=N.z+ht*yt*(.42+o()*.25),st=t(St,Y),rt=new tn(.06+o()*.05,0);rt.scale(1.2,.6,1.1),rt.translate(St,st+.03,Y),_.push(_t(rt,()=>o()<.3?m:p[2],.1))}}{const O=h.x-.35,q=h.z-.45,N=t(O,q),j=new Zt(.08,.72,.08);j.translate(O,N+.36,q),_.push(_t(j,()=>M,.08));const et=new Zt(.28,.06,.06);et.translate(O+.11,N+.68,q),_.push(_t(et,()=>M,.08));const ht=new Ie(.11,.1,4);ht.translate(O+.21,N+.61,q),_.push(_t(ht,()=>x,.08));const pt=new Dt(new bn(.065,0),new Kt({color:16765565,emissive:16747556,emissiveIntensity:1.9,roughness:.2}));pt.position.set(O+.21,N+.51,q),n.add(pt);const ut=new Ji(16750899,1.3,4.5,1.6);ut.position.set(O+.21,N+.55,q),n.add(ut)}const b=d.x+.35,S=d.z-.45,E=t(b,S),T=new pe(.72,.84,.11,8);T.translate(b,E+.055,S),_.push(_t(T,(O,q)=>q<E+.07?m:p[0],.12));const y=new pe(.42,.52,.14,8);y.translate(b,E+.17,S),_.push(_t(y,()=>p[1],.1));const w=new Kt({color:8246268,emissive:959977,emissiveIntensity:2.1,roughness:.2});for(let O=0;O<4;O++){const q=O/4*Math.PI*2+.45,N=1.05+O%2*.12,j=b+Math.cos(q)*N,et=S+Math.sin(q)*N,ht=t(j,et),pt=.52+O%2*.18,ut=new pe(.08,.13,pt,5);ut.rotateZ((o()-.5)*.18),ut.rotateX((o()-.5)*.18),ut.rotateY(q),ut.translate(j,ht+pt*.48,et),_.push(_t(ut,(tt,ft)=>ft<ht+.14?m:x,.12));const z=new Dt(new bn(.055,0),w);z.scale.set(.8,1.6,.8),z.position.set(j-Math.cos(q)*.09,ht+pt*.58,et-Math.sin(q)*.09),n.add(z)}const C=new Dt(new bn(.17,0),new Kt({color:12248829,emissive:3718648,emissiveIntensity:2.2,roughness:.15,metalness:.1}));C.scale.set(.85,1.55,.85),C.position.set(b,E+.62,S),n.add(C);const P=new Ji(3718648,1.6,5.2,1.5);P.position.set(b,E+.68,S),n.add(P);const L=new Kt({vertexColors:!0,roughness:.88}),F=[[-1.45,.55,"rock"],[1.35,-.65,"bush"],[-.95,-1.25,"bush"],[1.65,.85,"birch"]];for(const[O,q,N]of F){const j=b+O,et=S+q,ht=t(j,et);if(N==="rock"){const pt=Ws(.75,o);pt.translate(j,ht+.06,et),_.push(pt)}else if(N==="bush")for(const pt of Kd(1.05,o))pt.translate(j,ht,et),_.push(pt);else for(const pt of jo(.95,o,1))pt.translate(j,ht,et),_.push(pt)}const X=new Dt(ue(_,!1),L);return X.castShadow=!0,X.receiveShadow=!0,n.add(X),{group:n,crystal:C}}function $M(i,t=new k(4947271),e=new k(14073492)){const n=new ke,s=i.width,r=i.height,o=eM(i),a=OM(i,o);n.add(a.group);const c=VM(i,o,o.bridgeTiles);n.add(c);const l=[];for(let N=0;N<=s;N++)l.push(N,.012,0,N,.012,r);for(let N=0;N<=r;N++)l.push(0,.012,N,s,.012,N);const h=new Le;h.setAttribute("position",new ee(l,3)),n.add(new ev(h,new Yd({color:14482663,transparent:!0,opacity:.1}))),n.add(o.group);const d=[];for(let N=0;N<r;N++)for(let j=0;j<s;j++){const et=N*s+j;i.tiles[et]===1&&!o.bridgeTiles.has(et)&&d.push([j+.5,N+.5])}const u=new Zt(.97,.05,.97),f=new Kt({color:16777215,roughness:.92,bumpMap:Oo(128,28,3),bumpScale:.02}),g=nM(i,s,r,d);g.attach(u),g.patchMaterial(f);const _=new Yn(u,f,Math.max(1,d.length));_.receiveShadow=!0;const p=new He,m=new k;d.forEach(([N,j],et)=>{p.position.set(N,.022,j),p.rotation.set(0,(fu(N,j,5)-.5)*.04,0),p.updateMatrix(),_.setMatrixAt(et,p.matrix);const ht=.88+fu(N,j,11)*.22;m.copy(e).multiplyScalar(ht),_.setColorAt(et,m)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),n.add(_);const M=WM(i,o.bridgeTiles,o.riverCells);M&&n.add(M);const x=i.waypoints[0],v=i.waypoints[1]??x;n.add(qv(i,o.riverColsAtNorth));const b=i.waypoints[i.waypoints.length-1],S=b%s+.5,E=Math.floor(b/s)+.5,T=wM();T.group.position.set(S,0,E);const y=cM();y.mesh.position.set(S,.02,E),n.add(y.mesh);{const N=b%s,j=Math.floor(b/s);let et=Math.PI/2;for(const[ht,pt]of[[1,0],[0,1],[0,-1],[-1,0]]){const ut=N+ht,z=j+pt;if(!(ut<0||z<0||ut>=s||z>=r)&&i.tiles[z*s+ut]===1){et=Math.atan2(ht,pt);break}}T.group.rotation.y=et}n.add(T.group);const w=[];{const N=[],j=(()=>{let Y=99;return()=>((Y=Y*16807%2147483647)-1)/2147483646})(),et=Y=>ue(Y,!1),ht=new Kt({vertexColors:!0,roughness:.85}),pt=new Rs(et(zo(1,j)),ht,24,.03,1),ut=new Rs(et(Il(1,j,1)),ht,24,.03,1),z=new Rs(et(jo(1,j,1)),ht,24,.035,1),tt=new Rs(et(Kd(1,j)),ht,24,.06,1),ft=new k(1,1,1);let ct=0,yt=0,St=0;for(let Y=1;Y<r-1;Y++)for(let st=1;st<s-1;st++){const rt=Y*s+st;if(i.tiles[rt]!==0||rt===x||rt===v||rt===b)continue;const Mt=j(),D=st+.5+(j()-.5)*.2,Lt=Y+.5+(j()-.5)*.2;if(Mt<.09&&ct<10){i.tiles[rt]=2;const bt=.65+j()*.65,Tt=Ws(bt,j);Tt.translate(D,.1*bt,Lt),N.push(Tt);for(let wt=0;wt<2;wt++){const Ot=Ws(.25+j()*.2,j);Ot.translate(D+(j()-.5)*.5,.02,Lt+(j()-.5)*.5),N.push(Ot)}ct++}else if(Mt>=.09&&Mt<.22&&yt<16){i.tiles[rt]=2;const bt=j(),Tt=.8+j()*.4;(bt<.5?pt:bt<.8?ut:z).add(D,0,Lt,j()*Math.PI*2,Tt,ft),yt++}else Mt>=.22&&Mt<.31&&St<10&&(i.tiles[rt]=2,tt.add(D,0,Lt,j()*Math.PI*2,.9+j()*.5,ft),St++)}if(N.length>0){const Y=new Dt(ue(N,!1),new Kt({vertexColors:!0,roughness:.92}));Y.castShadow=!0,Y.receiveShadow=!0,n.add(Y)}for(const Y of[pt,ut,z,tt])Y.finalize(),Y.mesh.castShadow=!0,Y.mesh.receiveShadow=!0,n.add(Y.mesh),w.push(Y)}const C=zv(i,a.heightAt);YM(C,i,Math.PI*.72),n.add(C.group);const P=qM(i,a.heightAt,o);n.add(P.group);const L=P.crystal.position.y,F=XM(i,o);F&&n.add(F);const X=kM(i,a.heightAt,o);n.add(X.group);const O=new dM(new U(s/2,0,r/2));n.add(O.group);for(const N of C.campfires)O.addCampfire(N);O.setTower(S,T.topY,E);let q=1;return{root:n,floor:c,path:_,base:T.crystal,shrine:{group:T.group,crystal:T.crystal,light:T.light,flames:T.flames,cracks:T.cracks,crystalHomeY:T.crystalHomeY,crystalBrokenY:T.crystalBrokenY,topY:T.topY},setShrineState:N=>{q=N,O.setShrineRatio(N),y.setIntensity(N)},setTelegraphActive:N=>g.setActive(N),attachFx:N=>O.attachFx(N),update:(N,j=24,et)=>{O.update(N),g.update(N,et),o.update(N),a.update(N),X.update();for(const ht of w)ht.update();for(const ht of C.runes)ht.rotation.y=N*1.2;P.crystal.rotation.y=N*1.35,P.crystal.position.y=L+Math.sin(N*2.4)*.05,T.setState(q,N),y.update(N)}}}function ZM(i=8,t=6){const e=new ke;e.add(new rv(13625087,6126154,.85));const n=new cv(16773590,1.8);n.position.set(i+Eo.x,Eo.y,t+Eo.z),n.target.position.set(i,0,t),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=15;return n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n),e.add(n.target),e}function jM(i){return new Sl(i,.016)}class KM{constructor(t){B(this,"camera",new xn(40,1,.1,600));B(this,"target",new U(8,0,6));B(this,"distance",24);B(this,"pitch",.7);B(this,"yaw",Math.PI/4);B(this,"last",{x:0,y:0});B(this,"pointers",new Map);B(this,"lastPinch",0);B(this,"onTap");B(this,"onHover");B(this,"onPointerDown",t=>{this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.last={x:t.clientX,y:t.clientY}});B(this,"onPointerMove",t=>{var s;if((s=this.onHover)==null||s.call(this,t),!this.pointers.has(t.pointerId)||this.pointers.size!==1)return;const e=t.clientX-this.last.x,n=t.clientY-this.last.y;this.pan(e,n),this.last={x:t.clientX,y:t.clientY}});B(this,"onPointerUp",t=>{var n;const e=this.pointers.get(t.pointerId);if(this.pointers.delete(t.pointerId),e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<8&&this.pointers.size===0&&((n=this.onTap)==null||n.call(this,t)),this.pointers.size===1){const s=this.pointers.values().next().value;this.last={x:s.x,y:s.y}}});B(this,"onWheel",t=>{t.preventDefault(),this.distance=Math.max(8,Math.min(55,this.distance*(1+t.deltaY*.001))),this.update()});B(this,"onTouchStart",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]];this.lastPinch=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),this.last={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2}}});B(this,"onTouchMove",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),r={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2};this.lastPinch>0&&s>0&&(this.distance=Math.max(8,Math.min(55,this.distance*(this.lastPinch/s))),this.update()),this.lastPinch=s,this.pan(r.x-this.last.x,r.y-this.last.y),this.last=r}});B(this,"onTouchEnd",t=>{t.touches.length<2&&(this.lastPinch=0)});this.domElement=t,this.update(),this.bind()}focus(t,e){this.target.set(t,0,e),this.update()}bind(){this.domElement.addEventListener("pointerdown",this.onPointerDown),this.domElement.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.domElement.addEventListener("wheel",this.onWheel,{passive:!1}),this.domElement.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd)}pan(t,e){const n=this.distance*.0016,s=new U(Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),r=new U(-s.z,0,s.x);this.target.addScaledVector(r,-t*n),this.target.addScaledVector(s,e*n),this.update()}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}update(){const t=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.cos(this.yaw)*t*this.distance,Math.sin(this.pitch)*this.distance,this.target.z+Math.sin(this.yaw)*t*this.distance),this.camera.lookAt(this.target)}pickGrid(t,e){const n=this.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((e-n.top)/n.height)*2+1,o=new U(s,r,.5).unproject(this.camera).sub(this.camera.position).normalize();if(Math.abs(o.y)<1e-4)return null;const a=-this.camera.position.y/o.y;return a<0?null:{x:this.camera.position.x+o.x*a,y:this.camera.position.z+o.z*a}}}const ge=Math.PI*2,mt=(i,t)=>i+Math.random()*(t-i),oo=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],JM=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],mu=[1,1,1],ao=[1,.95,.75],QM=[1,.78,.32],tx=[.75,.14,.02],gu=[1,.7,.2],_u=[.6,.08,0],Va=[1,.9,.55],vu=[.9,.3,.05],hr=[.8,.97,1],bs=[.15,.45,.95],ex=[.35,.65,.85],Mu=[.8,.68,.5],nx=[.55,.55,.6],ix=[.3,.3,.34],sx=[.75,.75,.78];function Qd(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ko=i=>{const t=Math.round(Math.min(1,Math.max(0,i))*255);return`rgb(${t},${t},${t})`};function Ar(i,t,e){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i,i),e(s,i);const r=new bl(n);return r.colorSpace=ei,r.anisotropy=t,r.needsUpdate=!0,r}function bi(i,t,e,n,s){const r=i.createRadialGradient(t,e,0,t,e,n);for(const[o,a]of s)r.addColorStop(o,ko(a));i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)}const un={};function tf(){return un.glow??(un.glow=Ar(128,1,(i,t)=>bi(i,t/2,t/2,t/2,[[0,1],[.12,.8],[.3,.38],[.55,.12],[.8,.03],[1,0]])))}function rx(){return un.ring??(un.ring=Ar(256,4,(i,t)=>bi(i,t/2,t/2,t/2,[[0,.12],[.45,.04],[.68,.3],[.84,.92],[.89,1],[.94,.4],[1,0]])))}function ox(){return un.frost??(un.frost=Ar(256,4,(i,t)=>{bi(i,t/2,t/2,t/2,[[0,.5],[.4,.15],[1,0]]),i.save(),i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=t*.03;const e=t*.44;for(let n=0;n<6;n++){i.save(),i.rotate(n*Math.PI/3),i.strokeStyle=ko(.95),i.lineWidth=t*.014,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e),i.stroke();for(const[s,r]of[[.38,.26],[.62,.18],[.8,.1]]){const o=-e*s;i.lineWidth=t*.009,i.beginPath(),i.moveTo(0,o),i.lineTo(r*e*.75,o-r*e*.55),i.moveTo(0,o),i.lineTo(-r*e*.75,o-r*e*.55),i.stroke()}i.restore()}i.strokeStyle=ko(.4),i.lineWidth=t*.008,i.beginPath(),i.arc(0,0,e*.96,0,ge),i.stroke(),i.restore()}))}function ax(){return un.puff??(un.puff=Ar(128,1,(i,t)=>{const e=Qd(7);i.globalCompositeOperation="lighter";for(let n=0;n<16;n++){const s=e()*ge,r=e()*.2*t,o=(.14+e()*.12)*t;bi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.28],[.5,.14],[1,0]])}i.globalCompositeOperation="multiply",bi(i,t/2,t/2,t/2,[[0,1],[.7,.85],[1,0]])}))}function cx(){return un.decal??(un.decal=Ar(256,4,(i,t)=>{const e=Qd(11);i.globalCompositeOperation="lighter";for(let n=0;n<12;n++){const s=e()*ge,r=e()*.22*t,o=(.08+e()*.1)*t;bi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.5],[.6,.25],[1,0]])}bi(i,t/2,t/2,t*.3,[[0,.9],[.5,.4],[1,0]]),i.strokeStyle=ko(.7),i.lineCap="round";for(let n=0;n<10;n++){let s=n/10*ge+(e()-.5)*.4,r=t/2,o=t/2;i.lineWidth=1.2+e()*1.2,i.beginPath(),i.moveTo(r,o);const a=4,c=(.28+e()*.18)*t;for(let l=0;l<a;l++)s+=(e()-.5)*.7,r+=Math.cos(s)*c/a,o+=Math.sin(s)*c/a,i.lineTo(r,o);i.stroke()}i.globalCompositeOperation="multiply",bi(i,t/2,t/2,t/2,[[0,1],[.8,1],[1,0]])}))}function ef(i,t,e,n,s){let r=1;return i>s&&n!==0&&(r=Math.pow(Math.max(0,(1-i)/(1-s)),n)),e>0&&t<e&&(r*=t/e),r}function nf(i,t,e,n,s,r){const o=new Ce({map:t,transparent:!0,depthWrite:!1,blending:e,fog:!1});r&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2);const a=new Yn(i,o,n);return a.instanceMatrix.setUsage(yn),a.instanceColor=new zn(new Float32Array(n*3),3),a.instanceColor.setUsage(yn),a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=s,a}const Es=25;class xu{constructor(t,e,n,s){B(this,"mesh");B(this,"d");B(this,"n",0);this.cap=t,this.mesh=nf(new mn(1,1),e,n,t,s,!1),this.d=new Float32Array(t*Es)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Es,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y,e[n+2]=t.z,e[n+3]=t.vx??0,e[n+4]=t.vy??0,e[n+5]=t.vz??0,e[n+6]=0,e[n+7]=Math.max(.001,t.life),e[n+8]=t.size,e[n+9]=t.size1??t.size,e[n+10]=t.c0[0],e[n+11]=t.c0[1],e[n+12]=t.c0[2],e[n+13]=s[0],e[n+14]=s[1],e[n+15]=s[2],e[n+16]=t.drag??0,e[n+17]=t.gravity??0,e[n+18]=t.stretch??0,e[n+19]=t.rot??0,e[n+20]=t.spin??0,e[n+21]=t.gain??1,e[n+22]=t.fadeIn??0,e[n+23]=t.fadePow??2,e[n+24]=Math.min(.99,t.hold??0)}update(t,e){const n=e[0],s=e[1],r=e[2],o=e[4],a=e[5],c=e[6],l=e[8],h=e[9],d=e[10],u=this.d,f=this.mesh.instanceMatrix.array,g=this.mesh.instanceColor.array;let _=0;for(;_<this.n;){const p=_*Es,m=u[p+6]+t,M=u[p+7];if(m>=M){const pt=--this.n;_!==pt&&u.copyWithin(p,pt*Es,pt*Es+Es);continue}u[p+6]=m;let x=u[p+3],v=u[p+4],b=u[p+5];const S=u[p+16];if(S>0){const pt=Math.exp(-S*t);x*=pt,v*=pt,b*=pt}const E=u[p+17];v+=E*t;let T=u[p+0]+x*t,y=u[p+1]+v*t,w=u[p+2]+b*t;E<0&&y<.03&&(y=.03,v=-v*.3,x*=.6,b*=.6),u[p+0]=T,u[p+1]=y,u[p+2]=w,u[p+3]=x,u[p+4]=v,u[p+5]=b;const C=m/M,P=1-(1-C)*(1-C),L=u[p+8]+(u[p+9]-u[p+8])*P;let F,X,O=L,q=L;const N=u[p+18];let j=!1;if(N>0){const pt=x*n+v*s+b*r,ut=x*o+v*a+b*c,z=Math.hypot(pt,ut);z>.05&&(F=pt/z,X=ut/z,O=L*(1+N*z),q=L*.5,j=!0)}if(!j){const pt=u[p+19]+u[p+20]*m;F=Math.cos(pt),X=Math.sin(pt)}const et=_*16;f[et]=(n*F+o*X)*O,f[et+1]=(s*F+a*X)*O,f[et+2]=(r*F+c*X)*O,f[et+3]=0,f[et+4]=(-n*X+o*F)*q,f[et+5]=(-s*X+a*F)*q,f[et+6]=(-r*X+c*F)*q,f[et+7]=0,f[et+8]=l,f[et+9]=h,f[et+10]=d,f[et+11]=0,f[et+12]=T,f[et+13]=y,f[et+14]=w,f[et+15]=1;const ht=ef(C,m,u[p+22],u[p+23],u[p+24])*u[p+21];g[_*3]=(u[p+10]+(u[p+13]-u[p+10])*C)*ht,g[_*3+1]=(u[p+11]+(u[p+14]-u[p+11])*C)*ht,g[_*3+2]=(u[p+12]+(u[p+15]-u[p+12])*C)*ht,_++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const Ts=20;class Wa{constructor(t,e,n,s){B(this,"mesh");B(this,"d");B(this,"n",0);this.cap=t;const r=new mn(2,2);r.rotateX(-Math.PI/2),this.mesh=nf(r,e,n,t,s,!0),this.d=new Float32Array(t*Ts)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Ts,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y??.08,e[n+2]=t.z,e[n+3]=0,e[n+4]=Math.max(.001,t.life),e[n+5]=t.size,e[n+6]=t.size1??t.size,e[n+7]=t.c0[0],e[n+8]=t.c0[1],e[n+9]=t.c0[2],e[n+10]=s[0],e[n+11]=s[1],e[n+12]=s[2],e[n+13]=t.rot??0,e[n+14]=t.spin??0,e[n+15]=t.gain??1,e[n+16]=t.fadeIn??0,e[n+17]=t.fadePow??1.5,e[n+18]=Math.min(.99,t.hold??0)}update(t){const e=this.d,n=this.mesh.instanceMatrix.array,s=this.mesh.instanceColor.array;let r=0;for(;r<this.n;){const o=r*Ts,a=e[o+3]+t,c=e[o+4];if(a>=c){const m=--this.n;r!==m&&e.copyWithin(o,m*Ts,m*Ts+Ts);continue}e[o+3]=a;const l=a/c,h=1-(1-l)*(1-l),d=e[o+5]+(e[o+6]-e[o+5])*h,u=e[o+13]+e[o+14]*a,f=Math.cos(u)*d,g=Math.sin(u)*d,_=r*16;n[_]=f,n[_+1]=0,n[_+2]=-g,n[_+3]=0,n[_+4]=0,n[_+5]=1,n[_+6]=0,n[_+7]=0,n[_+8]=g,n[_+9]=0,n[_+10]=f,n[_+11]=0,n[_+12]=e[o+0],n[_+13]=e[o+1],n[_+14]=e[o+2],n[_+15]=1;const p=ef(l,a,e[o+16],e[o+17],e[o+18])*e[o+15];s[r*3]=(e[o+7]+(e[o+10]-e[o+7])*l)*p,s[r*3+1]=(e[o+8]+(e[o+11]-e[o+8])*l)*p,s[r*3+2]=(e[o+9]+(e[o+12]-e[o+9])*l)*p,r++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const lx={bomb:.5,bullet:.45,frost:.55},hx={bomb:.1,bullet:.08,frost:.1};class ux{constructor(){B(this,"meshes");B(this,"glow");B(this,"smoke");B(this,"rings");B(this,"frost");B(this,"decals");B(this,"trails",new Map);B(this,"lastDt",1/60);this.decals=new Wa(48,cx(),Do,1),this.smoke=new xu(512,ax(),Do,2),this.rings=new Wa(64,rx(),$e,3),this.frost=new Wa(32,ox(),$e,3),this.glow=new xu(2048,tf(),$e,4),this.meshes=[this.decals.mesh,this.smoke.mesh,this.rings.mesh,this.frost.mesh,this.glow.mesh]}emitGlow(t){this.glow.emit(t)}emitSmoke(t){this.smoke.emit(t)}update(t,e){this.lastDt=Math.max(.001,t),e.updateMatrixWorld();const n=e.matrixWorld.elements;this.glow.update(t,n),this.smoke.update(t,n),this.rings.update(t),this.frost.update(t),this.decals.update(t)}burst(t,e,n,s,r,o,a,c,l=10,h=1){for(let d=0;d<l;d++){const u=mt(0,ge),f=mt(.4,1),g=s*mt(.5,1);this.glow.emit({x:t,y:e,z:n,vx:Math.cos(u)*g,vy:f*g,vz:Math.sin(u)*g,life:r*mt(.6,1),size:.16*h*mt(.75,1.25),size1:.03*h,c0:[o,a,c],c1:[o*.3,a*.3,c*.3],drag:1.2,gravity:-6,stretch:.5,fadePow:1.5})}}spawn(t,e,n,s,r,o,a,c,l,h,d=1){this.glow.emit({x:t,y:e,z:n,vx:s,vy:r,vz:o,life:a,size:.16*d,size1:.03*d,c0:[c,l,h],c1:[c*.6,l*.5,h*.4],fadePow:1})}ring(t,e,n,s,r,o,a,c){this.rings.emit({x:t,y:e,z:n,life:r,size:s*.15,size1:s,c0:[o,a,c],fadePow:1.5,fadeIn:.02})}projectile(t,e,n,s){const r=lx[t]??.45,o=this.glow,a=this.lastDt*1.6;switch(t){case"bomb":o.emit({x:n,y:r+.1,z:s,life:a,size:.34,c0:[1,.55,.15],gain:.8,fadePow:0});break;case"frost":o.emit({x:n,y:r,z:s,life:a,size:.5,c0:[.5,.85,1],gain:.7,fadePow:0});break;case"bullet":o.emit({x:n,y:r,z:s,life:a,size:.42,c0:[1,.35,.12],gain:1,fadePow:0}),o.emit({x:n,y:r,z:s,life:a,size:.22,c0:ao,gain:1.1,fadePow:0});break}let c=this.trails.get(e);if(!c){c={x:n,y:r,z:s,acc:0},this.trails.set(e,c);return}const l=n-c.x,h=s-c.z,d=Math.hypot(l,h),u=hx[t]??.16;if(d>1e-4){let f=u-c.acc,g=0;for(;f<=d&&g<8;){const _=f/d;this.trailPuff(t,c.x+l*_,r,c.z+h*_),f+=u,g++}c.acc=(c.acc+d)%u}c.x=n,c.z=s}trailPuff(t,e,n,s){switch(t){case"bomb":this.glow.emit({x:e,y:n+mt(-.02,.06),z:s,vx:mt(-.3,.3),vy:mt(.2,.7),vz:mt(-.3,.3),life:mt(.25,.45),size:.12,size1:.02,c0:gu,c1:_u,gravity:-2,drag:1}),Math.random()<.5&&this.smoke.emit({x:e,y:n,z:s,vy:.4,life:.5,size:.12,size1:.36,c0:[.3,.3,.33],gain:.6,fadePow:1,rot:mt(0,ge),spin:mt(-1,1)});break;case"frost":this.glow.emit({x:e,y:n,z:s,vx:mt(-.25,.25),vy:mt(0,.3),vz:mt(-.25,.25),life:mt(.35,.55),size:.08,size1:.01,c0:[.9,1,1],c1:bs,drag:1});break;case"bullet":this.glow.emit({x:e,y:n,z:s,life:.16,size:.24,size1:.04,c0:[1,.28,.08],c1:[.85,.08,.02],gain:.95,fadePow:1.2}),this.glow.emit({x:e,y:n,z:s,life:.12,size:.11,size1:.02,c0:ao,c1:Va,gain:1,fadePow:1.3});break;default:this.smoke.emit({x:e,y:n,z:s,life:.35,size:.1,size1:.28,c0:[.3,.3,.32],gain:.5,fadePow:1,rot:mt(0,ge)})}}syncProjectiles(t){for(const e of this.trails.keys())t.has(e)||this.trails.delete(e)}impact(t,e,n,s=0){switch(t){case"bomb":return this.explosion(e,n,Math.max(1,s));case"frost":return this.frostNova(e,n);case"bullet":return this.bulletHit(e,n);default:return this.cannonHit(e,n,s>0?s:.8)}}explosion(t,e,n){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.4,size1:n*2.3,c0:ao,c1:[1,.55,.15],fadePow:1.6}),s.emit({x:t,y:.4,z:e,life:.1,size:n*.8,size1:n*1.2,c0:mu,fadePow:1});for(let r=0;r<9;r++){const o=mt(0,ge),a=mt(0,n*.3),c=mt(.4,1.6);s.emit({x:t+Math.cos(o)*a,y:mt(.2,.45),z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:mt(.8,2.2),vz:Math.sin(o)*c,life:mt(.45,.8),size:mt(.35,.5),size1:mt(.8,1.2)*n*.6,c0:QM,c1:tx,drag:2.6,gravity:1.4,rot:mt(0,ge),spin:mt(-2,2),gain:.85,fadePow:1.5})}for(let r=0;r<16;r++){const o=mt(0,ge),a=mt(3,6.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:mt(1.5,4.5),vz:Math.sin(o)*a,life:mt(.5,.95),size:.12,size1:.04,c0:gu,c1:_u,drag:1,gravity:-7,stretch:.7,fadePow:1.3})}for(let r=0;r<6;r++){const o=mt(0,ge),a=mt(0,n*.4),c=mt(.2,.7);this.smoke.emit({x:t+Math.cos(o)*a,y:.3,z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:mt(.5,1.1),vz:Math.sin(o)*c,life:mt(1,1.6),size:.5,size1:mt(1.1,1.7)*n*.8,c0:nx,c1:ix,drag:1.4,gain:.75,fadeIn:.15,fadePow:1.2,rot:mt(0,ge),spin:mt(-.8,.8)})}this.ring(t,.09,e,n*.95,.42,1,.62,.25),this.ring(t,.1,e,n*.55,.26,1,.9,.6),this.decals.emit({x:t,y:.04,z:e,life:4.5,size:n*.85,size1:n*.95,c0:sx,rot:mt(0,ge),fadeIn:.04,fadePow:1,hold:.45})}frostNova(t,e,n=1.2){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.1,size1:n*1.5,c0:hr,c1:[.3,.7,1],fadePow:1.6});for(let r=0;r<14;r++){const o=mt(0,ge),a=mt(2.5,4.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:mt(.6,2.5),vz:Math.sin(o)*a,life:mt(.45,.8),size:.12,size1:.04,c0:hr,c1:bs,drag:1.3,gravity:-4,stretch:.7,fadePow:1.3})}for(let r=0;r<10;r++){const o=mt(0,ge),a=mt(0,n*.9);s.emit({x:t+Math.cos(o)*a,y:mt(.1,.4),z:e+Math.sin(o)*a,vx:mt(-.1,.1),vy:mt(.2,.6),vz:mt(-.1,.1),life:mt(.7,1.2),size:.1,size1:.02,c0:[.9,1,1],c1:bs,drag:.5,fadeIn:.05,fadePow:1})}for(let r=0;r<5;r++){const o=mt(0,ge),a=mt(0,n*.5);s.emit({x:t+Math.cos(o)*a,y:.25,z:e+Math.sin(o)*a,vy:.3,life:.8,size:.5,size1:1.1,c0:ex,gain:.35,drag:1.5,rot:mt(0,ge),spin:mt(-.5,.5),fadeIn:.05})}this.frost.emit({x:t,y:.07,z:e,life:1.3,size:.35,size1:n*1.7,c0:hr,c1:bs,rot:mt(0,ge),spin:.5,fadeIn:.03,fadePow:1.4,hold:.15}),this.ring(t,.09,e,n,.38,.5,.9,1),this.ring(t,.1,e,n*.45,.2,.8,.97,1)}frostAura(t,e,n){if(Math.random()<n*7){const s=mt(0,ge),r=mt(.08,.36);this.glow.emit({x:t+Math.cos(s)*r,y:mt(.12,.55),z:e+Math.sin(s)*r,vx:mt(-.08,.08),vy:mt(.25,.55),vz:mt(-.08,.08),life:mt(.45,.75),size:.11,size1:.02,c0:hr,c1:bs,gain:.85,fadeIn:.06,fadePow:1.2})}Math.random()<n*2.2&&this.frost.emit({x:t,y:.06,z:e,life:.55,size:.42,size1:.56,c0:hr,c1:bs,rot:mt(0,ge),spin:.4,gain:.55,fadeIn:.05,fadePow:1.3})}bulletHit(t,e){const n=this.glow;n.emit({x:t,y:.45,z:e,life:.09,size:.5,size1:.85,c0:[1,.97,.8],c1:[1,.7,.3],fadePow:1.5});for(let s=0;s<7;s++){const r=mt(0,ge),o=mt(3,6.5);n.emit({x:t,y:.45,z:e,vx:Math.cos(r)*o,vy:mt(.5,3),vz:Math.sin(r)*o,life:mt(.14,.28),size:.1,size1:.03,c0:Va,c1:vu,drag:1,gravity:-7,stretch:.8,fadePow:1})}this.ring(t,.09,e,.38,.16,1,.85,.5),this.smoke.emit({x:t,y:.4,z:e,vy:.5,life:.45,size:.15,size1:.38,c0:[.35,.35,.38],gain:.6,fadePow:1,rot:mt(0,ge)})}cannonHit(t,e,n){const s=this.glow;s.emit({x:t,y:.35,z:e,life:.12,size:n*1.1,size1:n*1.5,c0:[1,.85,.55],c1:[1,.55,.2],fadePow:1.5});for(let r=0;r<6;r++){const o=mt(0,ge),a=mt(.8,1.8);s.emit({x:t,y:.2,z:e,vx:Math.cos(o)*a,vy:mt(.2,.6),vz:Math.sin(o)*a,life:mt(.45,.7),size:.3,size1:.7,c0:Mu,c1:oo(Mu,.5),drag:2.5,gain:.35,fadePow:1.2,rot:mt(0,ge),spin:mt(-1,1)})}for(let r=0;r<8;r++){const o=mt(0,ge),a=mt(2.5,5);s.emit({x:t,y:.3,z:e,vx:Math.cos(o)*a,vy:mt(1,3.5),vz:Math.sin(o)*a,life:mt(.22,.4),size:.1,size1:.03,c0:Va,c1:vu,drag:1,gravity:-9,stretch:.7,fadePow:1})}this.ring(t,.08,e,n*1.05,.28,.95,.8,.55),this.decals.emit({x:t,y:.04,z:e,life:3,size:n*.7,size1:n*.75,c0:[.6,.6,.62],rot:mt(0,ge),fadeIn:.03,fadePow:1,hold:.4})}enemyDeath(t,e,n,s,r,o=1){const a=[Math.min(1,n*1.4+.15),Math.min(1,s*1.4+.15),Math.min(1,r*1.4+.15)],c=this.glow;c.emit({x:t,y:.35*o,z:e,life:.12,size:.8*o,size1:1.3*o,c0:JM(mu,a,.4),c1:a,fadePow:1.5});const l=Math.round(10+6*(o-1));for(let h=0;h<l;h++){const d=mt(0,ge),u=mt(1.6,3.4)*Math.sqrt(o);c.emit({x:t,y:.3*o,z:e,vx:Math.cos(d)*u,vy:mt(.8,3)*Math.sqrt(o),vz:Math.sin(d)*u,life:mt(.35,.6),size:mt(.14,.2)*o,size1:.02,c0:a,c1:oo(a,.25),drag:1.4,gravity:-7,stretch:.5,fadePow:1.3})}for(let h=0;h<6;h++){const d=mt(0,ge),u=mt(3,5.5);c.emit({x:t,y:.35*o,z:e,vx:Math.cos(d)*u,vy:mt(1,3),vz:Math.sin(d)*u,life:mt(.2,.35),size:.1,size1:.03,c0:ao,c1:a,drag:1,gravity:-7,stretch:.8})}c.emit({x:t,y:.4*o,z:e,vy:1,life:.5,size:.4*o,size1:.9*o,c0:oo(a,.8),c1:oo(a,.2),gain:.5,drag:2,fadePow:1.5}),this.ring(t,.08,e,.55*o,.3,a[0]*.9,a[1]*.9,a[2]*.9);for(let h=0;h<2;h++)this.smoke.emit({x:t,y:.3,z:e,vy:mt(.4,.8),life:.7,size:.3*o,size1:.7*o,c0:[.35,.35,.4],gain:.5,drag:1,fadeIn:.05,fadePow:1,rot:mt(0,ge)})}clear(){this.glow.clear(),this.smoke.clear(),this.rings.clear(),this.frost.clear(),this.decals.clear(),this.trails.clear()}dispose(){this.glow.dispose(),this.smoke.dispose(),this.rings.dispose(),this.frost.dispose(),this.decals.dispose()}}class dx{constructor(t,e,n,s){B(this,"tileMesh");B(this,"rangeRing");B(this,"hoverCol",-1);B(this,"hoverRow",-1);B(this,"hoverValid",!0);B(this,"buildTarget",null);B(this,"blockerPreview");this.scene=t,this.camera=e,this.sim=n,this.ctxProvider=s,this.tileMesh=new Dt(new Zt(.95,.06,.95),new Kt({color:16777215,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.35})),this.tileMesh.position.y=.03,this.scene.add(this.tileMesh),this.rangeRing=new Dt(new mn(2,2),new Ce({map:this.makeRangeRingTexture(),color:8246268,transparent:!0,opacity:.85,blending:$e,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.rangeRing.rotation.x=-Math.PI/2,this.scene.add(this.rangeRing),this.blockerPreview=new Dt(new Tl(.16,.3,20),new Ce({color:3900150,transparent:!0,opacity:.9,blending:$e,depthWrite:!1,side:Je,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.blockerPreview.rotation.x=-Math.PI/2,this.blockerPreview.position.y=.06,this.blockerPreview.visible=!1,this.scene.add(this.blockerPreview)}makeRangeRingTexture(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,255,255,0.03)"),s.addColorStop(.78,"rgba(255,255,255,0.08)"),s.addColorStop(.92,"rgba(255,255,255,0.35)"),s.addColorStop(.965,"rgba(255,255,255,0.95)"),s.addColorStop(.99,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new bl(e);return r.needsUpdate=!0,r}updateHover(t,e){const n=this.camera.pickGrid(t,e);if(!n){this.hoverCol=this.hoverRow=-1,this.hoverValid=!0;return}const s=Math.floor(n.x),r=Math.floor(n.y);this.hoverCol=s,this.hoverRow=r,this.buildTarget&&this.buildTarget.kind==="building"?this.hoverValid=nc(this.sim,this.ctxProvider(),s,r,this.buildTarget.defId):this.hoverValid=cl(this.sim,this.ctxProvider(),s,r)}clearHover(){this.hoverCol=this.hoverRow=-1}setBuildTarget(t){this.buildTarget=t,t||(this.blockerPreview.visible=!1)}clearBuildMode(){this.buildTarget=null,this.blockerPreview.visible=!1}update(t){var a;if(this.hoverCol>=0){this.tileMesh.visible=!0,this.tileMesh.position.set(this.hoverCol+.5,.03,this.hoverRow+.5);const c=this.hoverValid?new k(4513126):new k(14500915),l=this.tileMesh.material;l.color.copy(c),l.emissive.copy(c)}else this.tileMesh.visible=!1;let e=!1,n=0,s=0,r=0;if(t?(e=!t.noRing,n=t.col+.5,s=t.row+.5,r=t.range):this.buildTarget&&this.buildTarget.kind==="tower"&&this.hoverCol>=0&&(e=!0,n=this.hoverCol+.5,s=this.hoverRow+.5,r=Ze[this.buildTarget.defId].range),this.rangeRing.visible=e,e){this.rangeRing.position.set(n,.05,s);const c=Math.max(.5,r);this.rangeRing.scale.set(c,c,c)}let o=!1;if(this.buildTarget&&this.buildTarget.kind==="building"&&((a=qe[this.buildTarget.defId])!=null&&a.needsAdjacentPath)){const c=t?t.col:this.hoverCol,l=t?t.row:this.hoverRow;if(c>=0){const h=this.ctxProvider(),u=nc(this.sim,h,c,l,this.buildTarget.defId)?al(h.map,this.sim.blockers,c,l):null;if(u!=null){const f=h.map.width;this.blockerPreview.position.set(u%f+.5,.06,Math.floor(u/f)+.5),o=!0}}}this.blockerPreview.visible=o}}class fx{constructor(t,e,n,s){B(this,"selected",null);B(this,"tierBadges",new Map);B(this,"tmpVec",new U);this.camera=t,this.canvas=e,this.fx=n,this.sim=s}setSelected(t,e,n,s=!1){this.selected={col:t,row:e,range:n,noRing:s}}clearSelected(){this.selected=null}getSelected(){return this.selected}updateFloatPanel(){const t=document.getElementById("floatpanel");if(!t||!this.selected)return;const{col:e,row:n}=this.selected;this.tmpVec.set(e+.5,1.15,n+.5).project(this.camera.camera);const s=this.canvas.clientWidth||window.innerWidth,r=this.canvas.clientHeight||window.innerHeight,o=(this.tmpVec.x*.5+.5)*s,a=(-this.tmpVec.y*.5+.5)*r,c=(t.offsetWidth||230)*.5+10,l=Math.max(c,Math.min(s-c,o)),h=a<(t.offsetHeight||190)+56;t.classList.toggle("flipped",h);const d=h?"18px":"-100%";t.style.transform=`translate(${l.toFixed(1)}px, ${a.toFixed(1)}px) translate(-50%, ${d})`}updateTierBadges(){const t=document.getElementById("hud");if(!t)return;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,s=new Set,{Tower:r,Position:o}=this.sim.comps;for(const a of this.sim.world.query(r,o)){const c=a.get(r);if(c.tier<=0)continue;s.add(a.id);let l=this.tierBadges.get(a.id);l||(l=document.createElement("div"),l.className="tower-lvl-badge",t.appendChild(l),this.tierBadges.set(a.id,l));const h=`Lv ${c.tier+1}`;l.textContent!==h&&(l.textContent=h);const d=a.get(o);this.tmpVec.set(d.x,1.48,d.z??d.y).project(this.camera.camera);const u=(this.tmpVec.x*.5+.5)*e,f=(-this.tmpVec.y*.5+.5)*n;l.style.transform=`translate3d(${u.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[a,c]of this.tierBadges)s.has(a)||(c.remove(),this.tierBadges.delete(a))}spawnLevelPop(t,e){this.fx.burst(t+.5,.7,e+.5,2.8,.7,1,.85,.35);const n=document.getElementById("hud");if(!n)return;const s=document.createElement("div");s.className="tierpop",s.textContent="+1",this.tmpVec.set(t+.5,1.1,e+.5).project(this.camera.camera);const r=this.canvas.clientWidth||window.innerWidth,o=this.canvas.clientHeight||window.innerHeight;s.style.setProperty("--tx",`${((this.tmpVec.x*.5+.5)*r).toFixed(1)}px`),s.style.setProperty("--ty",`${((-this.tmpVec.y*.5+.5)*o).toFixed(1)}px`),n.appendChild(s),setTimeout(()=>s.remove(),1050)}}class Mn{constructor(t,e,n){B(this,"mesh");B(this,"indexById",new Map);B(this,"freeList",[]);this.geometry=t,this.maxInstances=n,this.mesh=new Yn(t,e,n),this.mesh.instanceMatrix.setUsage(yn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}get instanceCount(){return this.mesh.count}upsert(t,e,n,s=1){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16;return o[a+0]=s,o[a+1]=0,o[a+2]=0,o[a+3]=0,o[a+4]=0,o[a+5]=s,o[a+6]=0,o[a+7]=0,o[a+8]=0,o[a+9]=0,o[a+10]=s,o[a+11]=0,o[a+12]=e.x,o[a+13]=e.y,o[a+14]=e.z??0,o[a+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,n),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}place(t,e,n,s){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16,c=n.elements;for(let l=0;l<16;l++)o[a+l]=c[l];return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,s),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;n[s+0]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}syncActive(t){for(const e of this.indexById.keys())t.has(e)||this.remove(e)}clear(){this.indexById.clear(),this.freeList=[],this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function px(i=.35){return new tn(i,0)}function mx(i=.5){return new pe(.012,.03,i,5)}function co(i,t){const e=i.toNonIndexed(),n=e.attributes.position.count,s=new Float32Array(n*3),r=new k(t);for(let o=0;o<n;o++)s[o*3+0]=r.r,s[o*3+1]=r.g,s[o*3+2]=r.b;return e.setAttribute("color",new Pe(s,3)),e}function gx(){const i=new di(.13,10,8),t=new en(.128,.018,5,12);t.rotateX(Math.PI/2);const e=new pe(.018,.026,.09,5);e.translate(0,.16,0);const n=new di(.032,6,4);return n.translate(0,.215,0),ue([co(i,2829877),co(t,4867128),co(e,9080728),co(n,16754240)],!1)}function _x(i=.6,t=5){let e=777;const n=()=>((e=e*16807%2147483647)-1)/2147483646,s=[];for(let u=0;u<=t;u++){const f=u/t,g=u===0||u===t?0:(n()-.5)*.14,_=u===0||u===t?0:(n()-.5)*.14;s.push(new U(g,-i/2+f*i,_))}const r=new U(0,1,0),o=[],a=new U,c=new U,l=new wn,h=new U(1,1,1),d=new re;for(let u=0;u<t;u++){c.subVectors(s[u+1],s[u]);const f=c.length();c.normalize();const g=u===t-1?.012:.02,_=new pe(g,g*1.2,f,4);l.setFromUnitVectors(r,c),a.addVectors(s[u],s[u+1]).multiplyScalar(.5),d.compose(a,l,h),_.applyMatrix4(d),o.push(_)}return ue(o,!1)}const ce=Math.PI,on=ce*2,To=i=>Math.min(1,Math.max(0,i)),yu=new Map,ts=i=>{let t=yu.get(i);return t||(t=new k(i),yu.set(i,t)),t};function G(i,t,e=.08){const n=typeof t=="number"?(s=>()=>s)(ts(t)):t;return _t(i,n,e)}function kn(i,t,e=1.8){const n=ts(t).clone().multiplyScalar(e);return _t(i,()=>n,0)}const vx=ts(5800012);function Ue(i,t=.7,e=8357263,n=12107206){const s=ts(e),r=ts(n),o=new k;return(a,c,l)=>{o.lerpColors(s,r,To(c/i)),o.multiplyScalar(.92+Ge(a*5,c*5,l*5)*.16);const h=(To(1-c/.2)*.55+(Ge(a*3,c*4,l*3)>.9?.25:0))*t;return o.lerp(vx,To(h)*.7),o}}function Xa(i,t,e,n){const s=ts(e),r=ts(n),o=new k;return(a,c)=>o.lerpColors(s,r,To((c-i)/(t-i)))}const Z=(i,t=0,e=0,n=0)=>(i.translate(t,e,n),i),Vt=(i,t,e,n=8,s=1)=>new pe(i,t,e,n,s),Wt=(i,t,e)=>new Zt(i,t,e),Fe=(i,t=8,e=6)=>new di(i,t,e),je=(i,t,e=5)=>new Ie(i,t,e),Yi=(i,t=1,e=1,n=1)=>{const s=new bn(i);return s.scale(t,e,n),s};function ur(i,t,e,n=0,s=0,r=0,o=0,a=0,c=6){const l=new pe(i*.8,i,t,c);l.translate(0,t/2,0);const h=new Ie(i*.8,e,c);h.translate(0,t+e/2,0);const d=ue([l,h],!1);return d.rotateZ(n),d.rotateY(s),d.translate(r,o,a),d}const Cn=(i,t,e=14)=>{const n=new en(i,t,5,e);return n.rotateX(ce/2),n};function pr(i,t,e,n=0,s=8){const r=Vt(t,i,e,s);return r.rotateX(ce/2-n),r}const Mx=i=>[0,Math.sin(i),Math.cos(i)];function Xs(i,t,e,n){const s=Mx(e);return Z(i,t[0]+s[0]*n,t[1]+s[1]*n,t[2]+s[2]*n)}const ji=(i,t,e,n,s,r,o)=>Xs(pr(i,t,e,n,s),r,n,o),sf=(i,t,e,n,s,r=12)=>{const o=new en(i,t,5,r);return o.rotateX(-e),Xs(o,n,e,s)},rf=(i,t,e,n)=>{const s=new ui(i,10);return s.rotateX(-t),Xs(s,e,t,n)},Q={iron:3817290,ironLt:5988976,ironDk:2303533,wood:7031342,wood2:9069112,bronze:11564090,bronzeLt:13142346,brass:14263882,blue:3895254,red:12071482,redDk:8134439,sandLo:11770472,sandHi:14271374,sandBag:13482378,hoop:4867128,ice:13627135,iceMid:8308978,iceDeep:3901142,snow:15989247,gold:16764766,goldLo:13210158,plat:15330805,platDim:11186880,core:16771504},ss=()=>({base:[],turret:[],barrel:[],lit:[]}),of=i=>i.length?ue(i,!1):null;function xx(){const i=ss(),t=.06,e=[0,.76,0];i.base.push(G(Z(Vt(.52,.54,.08,8),0,.04),Ue(.7,1),.1)),i.base.push(G(Z(Vt(.47,.5,.08,8),0,.12),Ue(.7,1),.1)),i.base.push(G(Z(Vt(.4,.46,.34,8,5),0,.33),Ue(.6,.8),.11)),i.base.push(G(Z(Vt(.47,.41,.07,8),0,.535),12107206,.08)),i.base.push(G(Z(Vt(.44,.44,.04,8),0,.585),7041145,.06));for(let r=0;r<8;r++){const o=r/8*on+ce/8,a=Wt(.15,.12,.09);a.rotateY(o),a.translate(Math.sin(o)*.435,.665,Math.cos(o)*.435),i.base.push(G(a,Ue(.9,.2),.1))}i.base.push(G(Z(Wt(.15,.17,.05),0,.27,.408),460811,0));for(const r of[-1,1])i.base.push(G(Z(Wt(.04,.19,.06),r*.095,.27,.41),12107206,.06));i.base.push(G(Z(Wt(.22,.04,.06),0,.375,.41),12107206,.06));for(const[r,o]of[[-.36,-.28],[-.25,-.28],[-.305,-.37]])i.base.push(G(Z(Fe(.055),r,.055,o),Q.iron,.08));i.base.push(G(Z(Fe(.055),-.305,.13,-.31),Q.iron,.08)),i.base.push(G(Z(Vt(.06,.06,.14,8),.3,.07,-.36),Q.wood,.1));for(const r of[.04,.1])i.base.push(G(Z(Vt(.064,.064,.02,8),.3,r,-.36),Q.iron,.05));i.turret.push(G(Z(Vt(.3,.32,.04,10),0,.625),Q.iron,.06));for(const r of[-1,1]){i.turret.push(G(Z(Wt(.06,.16,.52),r*.13,.725,-.02),Q.wood,.1));const o=Vt(.1,.1,.045,8);o.rotateZ(ce/2),i.turret.push(G(Z(o,r*.25,.69,-.08),Q.wood2,.1)),i.turret.push(G(Z(Fe(.03),r*.275,.69,-.08),Q.iron,.05)),i.turret.push(G(Z(Fe(.03),r*.17,.76,.05),Q.brass,.05));for(const[a,c]of[[.74,-.18],[.7,.1]])i.turret.push(G(Z(Fe(.015,6,4),r*.165,a,c),Q.brass,0))}i.turret.push(G(Z(Wt(.32,.05,.06),0,.7,-.2),Q.wood2,.1));const n=Vt(.022,.022,.52,6);n.rotateZ(ce/2),i.turret.push(G(Z(n,0,.69,-.08),Q.iron,.05));const s=Wt(.04,.04,.3);s.rotateX(.5),i.turret.push(G(Z(s,0,.68,-.34),Q.wood,.1)),i.turret.push(G(Z(Vt(.01,.01,.4,4),-.2,.9,-.2),Q.wood,0)),i.turret.push(G(Z(Wt(.18,.11,.01),-.11,1,-.2),Q.blue,.1)),i.turret.push(G(Z(Wt(.18,.025,.012),-.11,.958,-.2),15791359,0)),i.barrel.push(G(ji(.125,.082,.66,t,10,e,.2),Q.bronze,.07)),i.barrel.push(G(Xs(Fe(.135,10,8),e,t,-.1),9263660,.07)),i.barrel.push(G(ji(.04,.04,.1,t,6,e,-.2),Q.bronze,.07)),i.barrel.push(G(Xs(Fe(.055,8,6),e,t,-.29),Q.bronze,.07));for(const[r,o]of[[-.02,.143],[.17,.123],[.33,.108]])i.barrel.push(G(sf(o,.02,t,e,r),Q.brass,.05));i.barrel.push(G(ji(.092,.115,.1,t,10,e,.54),Q.bronzeLt,.06)),i.barrel.push(G(rf(.07,t,e,.592),1382172,0));for(const r of[-1,1])i.lit.push(kn(Z(Fe(.03,6,4),r*.13,.82,-.2),4891647,1.8));return i}function yx(){const i=ss(),t=[0,.98,0];i.base.push(G(Z(Vt(.36,.4,.08,6),0,.04),Ue(.7,1),.1)),i.base.push(G(Z(Vt(.3,.34,.08,6),0,.12),Ue(.7,1),.1));for(let a=0;a<3;a++){const c=a/3*on+ce/6,l=Wt(.05,.3,.14);l.rotateX(.3),l.rotateY(ce/2-c),l.translate(Math.cos(c)*.2,.31,Math.sin(c)*.2),i.base.push(G(l,Ue(.6,.5),.1))}i.base.push(G(Z(Vt(.15,.21,.58,6,4),0,.45),Ue(.8,.6),.11)),i.base.push(G(Z(Vt(.225,.225,.035,6),0,.22),4936028,.06)),i.base.push(G(Z(Vt(.165,.165,.035,6),0,.68),4936028,.06));for(let a=0;a<3;a++){const c=ce/6+a*(ce*2/3),l=Wt(.05,.12,.02);l.rotateY(c),l.translate(Math.sin(c)*.158,.45,Math.cos(c)*.158),i.base.push(G(l,Q.redDk,.05))}i.base.push(G(Z(Vt(.27,.2,.06,6),0,.75),Ue(.9,.2),.08));for(let a=0;a<6;a++){const c=a/6*on;i.base.push(G(Z(je(.03,.17,4),Math.sin(c)*.23,.865,Math.cos(c)*.23),Ue(1,.1,10133674,13620186),.08))}i.turret.push(G(Z(Vt(.06,.08,.14,6),0,.85),Q.iron,.06));for(const a of[-1,1])i.turret.push(G(Z(Wt(.03,.2,.07),a*.14,.93,0),Q.ironLt,.06));const e=new en(.18,.02,5,16);e.rotateY(ce/2),i.turret.push(G(Z(e,0,.98,0),Q.brass,.06));for(let a=0;a<6;a++){const c=a/6*on,l=je(.018,.1,4);l.rotateX(c),l.translate(0,.98+Math.cos(c)*.22,Math.sin(c)*.22),i.turret.push(G(l,Q.brass,.06))}const n=Vt(.095,.105,.1,8);n.rotateX(ce/2),i.turret.push(G(Z(n,0,.98,-.1),Q.ironDk,.06));const s=Vt(.085,.095,.1,8);s.rotateX(ce/2),i.turret.push(G(Z(s,0,.98,.1),Q.bronze,.06)),i.turret.push(G(Z(Wt(.05,.055,.2),0,1.12,.03),Q.iron,.06));for(const a of[-1,1]){const c=Wt(.02,.12,.22);c.rotateZ(-a*.3),i.turret.push(G(Z(c,a*.13,.98,-.1),Q.red,.08))}i.turret.push(G(Z(Fe(.07),0,.98,-.2),Q.iron,.06));const r=je(.012,.26,4);r.rotateX(-.35),i.turret.push(G(Z(r,0,1.12,-.17),4870496,0)),i.barrel.push(G(ji(.042,.03,.9,0,8,t,.58),5264991,.05)),i.barrel.push(G(ji(.058,.058,.1,0,8,t,.99),Q.ironDk,.06));for(const a of[.3,.5,.7])i.barrel.push(G(Z(new en(.046,.009,4,10),0,.98,a),Q.brass,.05));i.barrel.push(G(Z(Wt(.15,.012,.07),0,.98,.99),Q.ironDk,0)),i.barrel.push(G(Z(Wt(.012,.15,.07),0,.98,.99),Q.ironDk,0)),i.lit.push(kn(Z(new tn(.08,1),0,.98,0),16726597,2));const o=Vt(.02,.02,.02,8);return o.rotateX(ce/2),i.lit.push(kn(Z(o,0,1.12,.14),7327999,1.8)),i}function wx(){const i=ss(),t=.8,e=[0,.88,-.02],n=Ue(.7,.4,Q.sandLo,Q.sandHi);i.base.push(G(Z(Vt(.55,.57,.08,12),0,.04),n,.06)),i.base.push(G(Z(Vt(.5,.54,.08,12),0,.12),n,.06)),i.base.push(G(Z(Vt(.44,.5,.3,12,6),0,.31),Ue(.6,.3,Q.sandLo,Q.sandHi),.07));for(const r of[.24,.38])i.base.push(G(Z(Vt(.488,.488,.018,12),0,r),Q.hoop,.04));i.base.push(G(Z(Vt(.5,.45,.07,12),0,.5),14931110,.05)),i.base.push(G(Z(Vt(.45,.45,.04,12),0,.555),8022600,.05));for(let r=0;r<12;r++){const o=r/12*on+ce/12,a=Wt(.14,.13,.08);a.rotateY(o),a.translate(Math.sin(o)*.465,.64,Math.cos(o)*.465),i.base.push(G(a,Ue(.8,.1,Q.sandLo,14931110),.07))}i.base.push(G(Z(Wt(.17,.2,.05),0,.25,.47),460811,0));for(const r of[-1,1])i.base.push(G(Z(Wt(.045,.22,.07),r*.105,.25,.475),14931110,.05));i.base.push(G(Z(Wt(.26,.045,.07),0,.365,.475),14931110,.05)),i.base.push(G(Z(Wt(.36,.06,.14),0,.03,.62),n,.06)),i.base.push(G(Z(Wt(.3,.06,.12),0,.09,.56),n,.06)),i.base.push(G(Z(Vt(.008,.008,.3,4),-.34,.8,.3),Q.wood,0)),i.base.push(G(Z(Wt(.012,.1,.16),-.34,.9,.23),Q.red,.08)),i.turret.push(G(Z(Vt(.26,.3,.05,12),0,.625),Q.iron,.06));for(const r of[-1,1]){const o=Wt(.05,.28,.05);o.rotateZ(r*.25),i.turret.push(G(Z(o,r*.16,.78,0),Q.wood,.1)),i.turret.push(G(Z(Wt(.05,.05,.14),r*.2,.9,-.02),Q.wood2,.1))}i.turret.push(G(Z(Wt(.4,.05,.07),0,.88,-.02),Q.iron,.06));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.turret.push(G(Z(Fe(.08,8,6),r,o,a),Q.ironDk,.08)),i.turret.push(G(Z(Cn(.082,.01,10),r,o,a),Q.brass,.05)),i.turret.push(G(Z(je(.012,.06,4),r,o+.095,a),Q.wood2,0));const s=Vt(.012,.012,.55,4);s.rotateX(ce/2-.4),i.turret.push(G(Z(s,.22,.74,-.1),Q.wood,.06)),i.barrel.push(G(ji(.19,.13,.46,t,10,e,.18),Q.hoop,.07)),i.barrel.push(G(Xs(Fe(.17,10,8),e,t,-.05),3617066,.07));for(const[r,o]of[[0,.2],[.2,.17],[.36,.15]])i.barrel.push(G(sf(o+.006,.02,t,e,r,12),Q.brass,.05));i.barrel.push(G(ji(.135,.17,.1,t,10,e,.46),6969914,.06)),i.barrel.push(G(rf(.12,t,e,.515),1382172,0));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.lit.push(kn(Z(Fe(.022,6,4),r,o+.13,a),16747050,2.2));for(const r of[-1,1])i.lit.push(kn(Z(Fe(.03,6,4),r*.2,.96,-.02),16757575,1.8));return i}function Sx(){const i=ss();i.base.push(G(Z(Vt(.44,.48,.08,6),0,.04),Ue(.6,.2,8226966,11450822),.1)),i.base.push(G(Z(Vt(.38,.44,.1,6),0,.13),Ue(.6,.1,9213861,12766424),.1)),i.base.push(G(Z(Vt(.36,.37,.04,6),0,.2),Q.snow,.05));for(let n=0;n<6;n++){const s=n/6*on+.25,r=Fe(.09,6,4);r.scale(1.3,.6,1),r.translate(Math.sin(s)*.3,.225,Math.cos(s)*.3),i.base.push(G(r,Q.snow,.05))}for(let n=0;n<12;n++){const s=n/12*on,r=je(.026,.1+Ge(n,1,2)*.08,4);r.rotateX(ce),r.translate(Math.sin(s)*.405,.1,Math.cos(s)*.405),i.base.push(G(r,Xa(0,.2,Q.iceMid,Q.snow),.08))}for(let n=0;n<6;n++){const s=n/6*on;i.base.push(G(ur(.035,.07+Ge(n,5,1)*.06,.09,.25,s+ce,Math.sin(s)*.33,.22,Math.cos(s)*.33),Xa(.2,.45,Q.iceDeep,Q.ice),.12))}i.base.push(G(Z(Vt(.12,.17,.16,6),0,.28),Ue(.5,0,6121592,8885156),.1)),i.base.push(G(Z(Vt(.175,.175,.025,6),0,.25),Q.iceDeep,.05));const t=Xa(.3,1.2,Q.iceDeep,Q.ice);i.turret.push(G(ur(.13,.5,.3,0,.3,0,.4,0),t,.12));for(const n of[-1,1])i.turret.push(G(ur(.085,.3,.2,-n*.38,.5*n,n*.14,.36,.03*n),t,.12));for(let n=0;n<4;n++){const s=n/4*on+.5;i.turret.push(G(ur(.06,.16+n%2*.08,.14,.55,s,Math.sin(s)*.12,.34,Math.cos(s)*.12),t,.12))}i.turret.push(G(ur(.07,.22,.16,.2,2.2,.03,.42,-.1),t,.12)),i.lit.push(kn(Z(Yi(.045,1,1.9,1),0,1.19),10479871,2));const e=new en(.27,.014,5,24);e.rotateX(ce/2-.3),i.lit.push(kn(Z(e,0,.78),8378623,1.6));for(let n=0;n<3;n++){const s=n/3*on;i.lit.push(kn(Z(Yi(.05,1,1.7,1),Math.sin(s)*.36,.78+(n-1)*.07,Math.cos(s)*.36),12579583,1.8))}return i}function bx(){const i=ss();i.base.push(G(Z(Vt(.5,.54,.07,8),0,.035),Ue(.6,.9),.1)),i.base.push(G(Z(Vt(.44,.5,.09,8),0,.115),Ue(.6,.7),.1)),i.base.push(G(Z(Vt(.4,.42,.05,8),0,.185),13616294,.06));for(let e=0;e<9;e++){const n=ce*.25+e/8*ce*1.5,s=Math.sin(n)*.36,r=Math.cos(n)*.36,o=.5+Ge(e,2,7)*.1;i.base.push(G(Z(Vt(.045,.055,o,5),s,.21+o/2,r),Q.wood,.12)),i.base.push(G(Z(je(.045,.09,5),s,.21+o+.045,r),Q.wood2,.08))}for(const e of[.34,.52]){const n=new en(.36,.02,4,14,ce*1.5);n.rotateX(ce/2),n.rotateY(ce*.75),i.base.push(G(Z(n,0,e,0),Q.wood2,.1))}for(const e of[-1,1])for(const[n,s,r]of[[0,0,0],[e*.11,0,.05],[e*.05,.09,-.02]]){const o=Fe(.07,6,5);o.scale(1.3,.75,1),i.base.push(G(Z(o,e*.3+n,.25+s,.3+r),Q.sandBag,.09))}i.base.push(G(Z(Wt(.05,.3,.05),-.2,.36,.12),Q.wood,.08));const t=Vt(.14,.14,.035,10);t.rotateX(ce/2),i.base.push(G(Z(t,-.2,.42,.16),Q.blue,.1)),i.base.push(G(Z(Fe(.045,6,5),-.2,.42,.185),Q.ironLt,.05));for(const e of[-.03,.03]){const n=Vt(.012,.012,.62,4);n.rotateX(.12),i.base.push(G(Z(n,.22,.5,.1+e),Q.wood2,.06)),i.base.push(G(Z(je(.025,.08,4),.22,.82,.075+e),Q.ironLt,.05))}return i.base.push(G(Z(Vt(.012,.012,.62,4),.05,.72,-.3),Q.wood,0)),i.base.push(G(Z(Wt(.2,.14,.012),.16,.86,-.3),Q.blue,.1)),i.base.push(G(Z(Wt(.2,.028,.014),.16,.8,-.3),15791359,0)),i.base.push(G(Z(je(.03,.07,4),.05,1.06,-.3),Q.ironLt,0)),i.base.push(G(Z(Vt(.014,.018,.44,4),-.3,.42,.28),Q.wood,0)),i.base.push(G(Z(Wt(.07,.09,.07),-.3,.68,.28),Q.ironDk,.05)),i.lit.push(kn(Z(Fe(.045,6,5),-.3,.66,.28),16757575,2)),i}function Ex(){const i=ss(),t=Ue(.7,.4,Q.sandLo,Q.sandHi);i.base.push(G(Z(Vt(.52,.56,.08,10),0,.04),t,.06)),i.base.push(G(Z(Vt(.46,.52,.26,10,4),0,.21),Ue(.6,.3,Q.sandLo,Q.sandHi),.07));for(const s of[.16,.3])i.base.push(G(Z(Vt(.505,.505,.016,10),0,s),Q.hoop,.04));i.base.push(G(Z(Vt(.5,.46,.06,10),0,.37),14931110,.05)),i.base.push(G(Z(Vt(.46,.46,.035,10),0,.415),8022600,.05));for(let s=0;s<10;s++){const r=s/10*on+ce/10,o=Wt(.13,.12,.075);o.rotateY(r),o.translate(Math.sin(r)*.42,.49,Math.cos(r)*.42),i.base.push(G(o,Ue(.8,.1,Q.sandLo,14931110),.07))}i.base.push(G(Z(Wt(.16,.19,.05),0,.2,.45),460811,0));for(const s of[-1,1])i.base.push(G(Z(Wt(.04,.21,.06),s*.1,.2,.455),14931110,.05));i.base.push(G(Z(Wt(.24,.04,.06),0,.31,.455),14931110,.05));for(const[s,r]of[[-.62,-.1],[-.34,-.1],[-.62,.22],[-.34,.22]])i.base.push(G(Z(Vt(.02,.025,.42,4),s,.21,r),Q.wood,.08));const e=Wt(.42,.035,.48);e.rotateX(-.18),i.base.push(G(Z(e,-.48,.46,.06),Q.wood2,.1));for(let s=0;s<5;s++){const r=s/5*on,o=Vt(.025,.025,.16,4);o.rotateZ(ce/2),o.rotateY(r),i.base.push(G(Z(o,-.48+Math.cos(r)*.07,.035,.06+Math.sin(r)*.07),Q.wood,.1))}i.lit.push(kn(Z(Fe(.07,6,5),-.48,.07,.06),16734751,2.4)),i.lit.push(kn(Z(Yi(.045,1,1.6,1),-.48,.14,.06),16757575,1.8)),i.base.push(G(Z(Vt(.01,.01,.42,4),.3,.62,.24),Q.wood,0)),i.base.push(G(Z(Wt(.18,.12,.012),.4,.72,.24),Q.red,.1)),i.base.push(G(Z(Wt(.18,.024,.014),.4,.67,.24),1709072,0)),i.base.push(G(Z(Wt(.05,.26,.05),.52,.13,-.18),Q.wood,.08));for(const s of[-.05,.02]){const r=Vt(.011,.011,.56,4);r.rotateX(-.2),i.base.push(G(Z(r,.55,.3,-.18+s),Q.wood2,.06)),i.base.push(G(Z(je(.022,.07,4),.55,.58,-.235+s),Q.ironLt,.05))}const n=Wt(.2,.13,.14);return i.base.push(G(Z(n,.42,.065,.3),Q.wood,.1)),i.base.push(G(Z(Wt(.21,.03,.15),.42,.14,.3),Q.wood2,.08)),i.base.push(G(Z(Wt(.03,.05,.02),.42,.1,.375),Q.brass,0)),i}const wu=new Map;function Tx(i){let t=wu.get(i);return t||(t=i==="cannon"?xx():i==="sniper"?yx():i==="bomber"?wx():i==="frost"?Sx():i==="guardPost"?bx():i==="outpost"?Ex():ss(),!t.base.length&&!t.turret.length&&t.base.push(G(Z(Wt(.65,.65,.65),0,.325),16777215,0)),wu.set(i,t)),t}function Ya(i,t){return of(Tx(i)[t])}const Ax={cannon:{lift:.06,recoilBack:.14,spin:!1},sniper:{lift:0,recoilBack:.1,spin:!1},bomber:{lift:.8,recoilBack:.12,spin:!1},frost:{lift:0,recoilBack:0,spin:!0}};function Su(i,t,e,n,s,r,o){for(let a=0;a<t;a++){const c=a/t*on+.3;i.push(G(Z(je(s,r,4),Math.cos(c)*e,n,Math.sin(c)*e),o,.06))}}function bu(i,t){if(t<=0)return null;const e=[];switch(i){case"cannon":if(t===1){e.push(G(Z(Cn(.32,.03,20),0,.65),Q.gold,.08));for(const n of[-1,1]){const s=Wt(.08,.13,.22);s.rotateZ(-n*.3),e.push(G(Z(s,n*.19,.78,-.02),Q.goldLo,.1)),e.push(G(Z(Fe(.042),n*.2,.76,.05),Q.gold,.05))}e.push(G(Z(Wt(.2,.012,.012),-.11,1.04,-.2),Q.gold,0))}else{for(const n of[-1,1]){const s=pr(.055,.04,.46,.05,6);s.translate(n*.22,.83,.28),e.push(G(s,Q.plat,.05)),e.push(G(Z(Fe(.06,6,5),n*.22,.83,.05),Q.platDim,.05))}Su(e,3,.1,.96,.03,.16,Q.plat),e.push(G(Z(je(.04,.22,4),0,1.04,0),Q.core,0)),e.push(G(Z(Cn(.33,.03,20),0,.65),Q.plat,.06))}break;case"sniper":if(t===1){e.push(G(Z(Vt(.27,.27,.03,6),0,.735),Q.gold,.06));for(const s of[-1,1]){const r=je(.013,.32,4);r.rotateZ(-s*.16),e.push(G(Z(r,s*.08,1.24,-.12),Q.goldLo,0))}const n=pr(.062,.062,.04,0,8);e.push(G(Z(n,0,.98,.9),Q.gold,0))}else{for(const s of[-1,1]){const r=pr(.028,.022,.55,0,6);r.translate(s*.1,1.03,.5),e.push(G(r,Q.plat,.04))}const n=new en(.26,.016,5,24);n.rotateX(ce/2-.35),e.push(G(Z(n,0,1.12,0),Q.plat,0)),e.push(G(Z(je(.035,.2,4),0,1.3,0),Q.core,0)),e.push(G(Z(Vt(.28,.28,.03,6),0,.735),Q.plat,.06))}break;case"bomber":if(t===1){e.push(G(Z(Cn(.47,.035,22),0,.605),Q.gold,.08));for(const n of[-1,1]){const s=Wt(.14,.12,.2);s.rotateY(n*.3),e.push(G(Z(s,n*.34,.71,-.05),Q.goldLo,.1));const r=Wt(.155,.03,.215);r.rotateY(n*.3),e.push(G(Z(r,n*.34,.785,-.05),Q.gold,0))}}else{for(const n of[-1,1]){const s=pr(.095,.075,.34,.8,8);s.translate(n*.22,.88,.1),e.push(G(s,Q.plat,.05))}Su(e,4,.12,1,.028,.16,Q.plat),e.push(G(Z(je(.036,.22,4),0,1.04,-.1),Q.core,0)),e.push(G(Z(Cn(.48,.035,22),0,.605),Q.plat,.06))}break;case"frost":if(t===1){for(let n=0;n<3;n++){const s=n/3*on+.5;e.push(G(Z(Yi(.055,1,1.7,1),Math.cos(s)*.34,.98,Math.sin(s)*.34),Q.gold,0))}e.push(G(Z(Cn(.31,.026,14),0,.2),Q.goldLo,.08))}else{e.push(G(Z(Yi(.09,1,1.9,1),0,1.42),Q.core,0));const n=new en(.15,.016,5,18);n.rotateX(ce/2+.4),e.push(G(Z(n,0,1.3),Q.plat,0)),e.push(G(Z(Cn(.31,.028,14),0,.2),Q.platDim,.08));for(let s=0;s<4;s++){const r=s/4*on;e.push(G(Z(Yi(.045,1,1.8,1),Math.cos(r)*.26,1.02,Math.sin(r)*.26),Q.plat,0))}}break;case"guardPost":if(t===1){e.push(G(Z(Cn(.42,.03,18),0,.21),Q.gold,.08));for(let n=0;n<9;n++){const s=ce*.25+n/8*ce*1.5;e.push(G(Z(je(.032,.07,4),Math.sin(s)*.36,.75,Math.cos(s)*.36),Q.goldLo,0))}e.push(G(Z(Wt(.2,.02,.014),.16,.93,-.3),Q.gold,0))}else{e.push(G(Z(Cn(.42,.032,18),0,.21),Q.plat,.06));for(let n=0;n<5;n++){const s=ce*.3+n/4*ce*1.4;e.push(G(Z(je(.03,.14,4),Math.sin(s)*.36,.78,Math.cos(s)*.36),Q.plat,0))}for(const n of[-1,1])e.push(G(Z(Vt(.008,.008,.3,4),n*.14,.86,.05),Q.plat,0)),e.push(G(Z(Wt(.12,.08,.01),n*.2,.94,.05),n>0?Q.plat:Q.blue,.08));e.push(G(Z(Cn(.2,.014,12),0,.235),Q.core,0))}break;case"outpost":if(t===1){e.push(G(Z(Cn(.46,.032,20),0,.44),Q.gold,.08));for(const n of[-1,1])e.push(G(Z(Wt(.13,.09,.012),n*.36,.62,.3),Q.goldLo,.08));e.push(G(Z(Wt(.21,.026,.15),.42,.155,.3),Q.gold,0))}else{for(let n=0;n<4;n++){const s=n/4*on+ce/4;e.push(G(Z(je(.03,.15,4),Math.sin(s)*.42,.6,Math.cos(s)*.42),Q.plat,0))}e.push(G(Z(Wt(.18,.12,.012),.4,.72,.24),Q.plat,.08)),e.push(G(Z(Cn(.46,.034,20),0,.44),Q.plat,.06)),e.push(G(Z(Yi(.05,1,1.6,1),-.48,.2,.06),Q.core,0))}break;default:return null}return of(e)}const Cx={cannon:[0,.8,.62],sniper:[0,.98,1.07],bomber:[0,1.24,.33],frost:[0,.78,0]},Rx=new re,Eu=new wn,Tu=new En,Au=new U,qa=new U;function Me(i,t=[0,0,0],e=1,n=[0,0,0]){return Tu.set(n[0],n[1],n[2]),Eu.setFromEuler(Tu),typeof e=="number"?qa.set(e,e,e):qa.set(e[0],e[1],e[2]),Au.set(t[0],t[1],t[2]),i.applyMatrix4(Rx.compose(Au,Eu,qa)),i}function xe(i,t){const e=i.index?i.toNonIndexed():i;e.getAttribute("uv")&&e.deleteAttribute("uv");const n=e.getAttribute("position"),s=n.count,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let a=0;a<s;a++){r[a*3]=t.color.r,r[a*3+1]=t.color.g,r[a*3+2]=t.color.b;let c=0;if(typeof t.sway=="number")c=t.sway;else if(t.sway){const l=(n.getY(a)-t.sway[0])/(t.sway[1]-t.sway[0]);c=Math.min(1,Math.max(0,l))}o[a*4]=t.swing??0,o[a*4+1]=c,o[a*4+2]=t.glow??0,o[a*4+3]=t.orbit??0}return e.setAttribute("color",new Pe(r,3)),e.setAttribute("aRig",new Pe(o,4)),e}const Pn=(i,t=10,e=8)=>new di(i,t,e),es=(i,t,e=5)=>new Ie(i,t,e),Px=(i,t,e,n=6)=>new pe(i,t,e,n),Ai=i=>new k(i),li=(i,t)=>i.clone().multiplyScalar(t),wr=(i,t,e)=>i.clone().lerp(t,e),Ho=Ai(15260864),Sr=Ai(16777215),Ix=Ai(1315354),Lx=Ai(7041144);function Dx(i,t,e,n,s,r,o,a=0,c=0){for(const l of[-1,1])i.push(xe(Me(Pn(s,8,6),[l*t,e,n],[1,1,.8]),{color:r,sway:c,glow:a*.3})),i.push(xe(Me(Pn(s*.55,6,5),[l*t*1.05,e,n+s*.62]),{color:o,sway:c,glow:a}))}function Ux(i){const t=[],e=[.1,.65];t.push(xe(Me(Pn(.3,10,8),[0,.32,0],[1,.95,1]),{color:i,sway:e})),t.push(xe(Me(Pn(.2,8,6),[0,.25,.15],[1,1,.55]),{color:wr(i,Sr,.4),sway:e}));for(const n of[-1,1])t.push(xe(Me(Pn(.09,6,5),[n*.14,.06,.05],[1,.6,1.4]),{color:li(i,.55),swing:n})),t.push(xe(Me(es(.05,.17),[n*.16,.64,-.02],1,[0,0,-n*.4]),{color:Ho,sway:e}));return Dx(t,.1,.43,.23,.075,Sr,Ix,.2,e),t.push(xe(Me(new Zt(.3,.035,.05),[0,.52,.25],1,[.35,0,0]),{color:li(i,.5),sway:e})),ue(t,!1)}function Nx(i){const t=[],e=[.1,.5];t.push(xe(Me(Pn(.2,10,8),[0,.27,0],[.85,.8,1.5]),{color:i,sway:e})),t.push(xe(Me(new en(.19,.022,5,12),[0,.27,.04],[.88,.84,1]),{color:li(i,.5),sway:e})),t.push(xe(Me(es(.07,.34),[0,.27,-.4],1,[-Math.PI/2,0,0]),{color:li(i,.75),sway:3}));for(const s of[-.08,.08])t.push(xe(Me(es(.045,.16,4),[0,.45,s],1,[-.5,0,0]),{color:wr(i,Sr,.35),sway:e}));for(const s of[-1,1])t.push(xe(Me(Pn(.06,6,5),[s*.08,.34,.33],[1,.55,.8]),{color:Ai(16726830),glow:1,sway:e}));const n=[[-1,.15,1],[1,.15,-1],[-1,-.14,-1],[1,-.14,1]];for(const[s,r,o]of n)t.push(xe(Me(Pn(.055,6,5),[s*.12,.07,r],[1,1.5,1]),{color:li(i,.55),swing:o}));return ue(t,!1)}function Fx(i){const t=[],e=[.2,.8];t.push(xe(Me(Pn(.36,10,7),[0,.3,0],[1.1,.65,1.15]),{color:li(i,.9),sway:e}));const n=new di(.4,10,6,0,Math.PI*2,0,Math.PI/2);t.push(xe(Me(n,[0,.33,-.02],[1.05,.9,1.1]),{color:li(i,.55),sway:e})),t.push(xe(Me(new en(.4,.04,5,16),[0,.33,-.02],[1.05,1.1,1],[Math.PI/2,0,0]),{color:Lx,sway:e}));const s=[[0,.7,.02],[-.19,.6,-.1],[.19,.6,-.1],[-.2,.56,.16],[.2,.56,.16]];for(const o of s)t.push(xe(Me(es(.06,.2,5),o),{color:Ho,sway:e}));t.push(xe(Me(Pn(.17,8,6),[0,.28,.4],[1,.9,1]),{color:wr(i,Sr,.2),sway:e}));for(const o of[-1,1])t.push(xe(Me(Pn(.04,5,4),[o*.08,.34,.54]),{color:Ai(16762938),glow:1,sway:e})),t.push(xe(Me(es(.03,.14,4),[o*.07,.2,.55],1,[Math.PI/2,0,o*.3]),{color:Ho,sway:e}));return[-.22,0,.22].forEach((o,a)=>{for(const c of[-1,1]){const l=(a%2===0?1:-1)*c;t.push(xe(Me(Px(.055,.07,.16),[c*.31,.09,o]),{color:li(i,.4),swing:l}))}}),ue(t,!1)}const af=[{n:3,radius:.8,y:.75,orbit:1,off:0},{n:3,radius:.65,y:1.3,orbit:-1.4,off:.6}];function Bx(i){const t=[],e=wr(i,Ai(16743423),.6),n=[.3,1.6];t.push(xe(Me(new bn(.46,0),[0,.95,0],[1,1.45,1]),{color:i,sway:n,glow:.12})),t.push(xe(Me(new tn(.2,0),[0,1.62,.02]),{color:wr(i,Sr,.15),sway:n})),t.push(xe(Me(new bn(.1,0),[0,1.02,.28],[1,1.3,.8]),{color:e,glow:1.2,sway:n}));for(const s of[-1,1])t.push(xe(Me(Pn(.045,6,5),[s*.08,1.64,.2]),{color:Ai(16769354),glow:1.3,sway:n}));for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.3,o=Math.cos(r)*.16,a=Math.sin(r)*.16;t.push(xe(Me(es(.045,.22,4),[o,1.8,a],1,[a*2.2,0,-o*2.2]),{color:Ho,glow:.25,sway:n}))}for(const s of[-1,1])t.push(xe(Me(es(.1,.46,5),[s*.55,1.2,0],1,[0,0,-s*(Math.PI/2-.55)]),{color:li(i,.7),sway:n}));for(const s of af)for(let r=0;r<s.n;r++){const o=r/s.n*Math.PI*2+s.off;t.push(xe(Me(new bn(.1,0),[Math.cos(o)*s.radius,s.y,Math.sin(o)*s.radius],[.6,1.5,.6]),{color:e,glow:.8,orbit:s.orbit}))}return ue(t,!1)}const Go={grunt:{build:Ux,height:.72,anim:[.04,.08,.05,0],stride:6,idle:1.5,glow:1,y:0},runner:{build:Nx,height:.52,anim:[.03,.1,.04,0],stride:4.5,idle:1.5,glow:1,y:0},tank:{build:Fx,height:.8,anim:[.025,.06,.02,0],stride:6,idle:1,glow:1,y:0},boss:{build:Bx,height:2.05,anim:[.12,0,.03,1],stride:0,idle:2,glow:1.2,y:.12,cap:24,shards:af}};Go.blob=Go.grunt;const Ox=`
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
`,zx=`
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`,kx=`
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
`,Hx=`
varying float vGlow;
varying float vPh;
uniform float uGlow;
`,Gx=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;function Vx(i){const t=new Kt({vertexColors:!0,roughness:.55,metalness:.05}),e={value:new ve(...i.anim)},n={value:i.glow};return t.onBeforeCompile=s=>{s.uniforms.uAnim=e,s.uniforms.uGlow=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Ox).replace("#include <beginnormal_vertex>",zx).replace("#include <begin_vertex>",kx),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Hx).replace("#include <emissivemap_fragment>",Gx)},t.customProgramCacheKey=()=>"enemyfleet-v1",t}class Wx{constructor(t,e,n,s){B(this,"mesh");B(this,"recipe");B(this,"indexById",new Map);B(this,"freeList",[]);B(this,"phaseAttr");B(this,"lastX");B(this,"lastZ");B(this,"yaw");B(this,"speed");B(this,"hasYaw");B(this,"capacity");B(this,"glowMesh");B(this,"glowPer",0);B(this,"glowColor",new k);this.defId=t;const r=n.cap??s;this.capacity=r,this.recipe=n;const o=n.build(new k(e.color[0],e.color[1],e.color[2]));this.phaseAttr=new zn(new Float32Array(r),1),this.phaseAttr.setUsage(yn),o.setAttribute("aPhase",this.phaseAttr);const a=Vx(n);this.mesh=new Yn(o,a,r),this.mesh.instanceMatrix.setUsage(yn);const c=new Float32Array(r*3).fill(1);if(this.mesh.instanceColor=new zn(c,3),this.mesh.instanceColor.setUsage(yn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.lastX=new Float32Array(r),this.lastZ=new Float32Array(r),this.yaw=new Float32Array(r),this.speed=new Float32Array(r),this.hasYaw=new Uint8Array(r),n.shards){let l=0;for(const g of n.shards)l+=g.n;this.glowPer=l+1,this.glowColor.setRGB(e.color[0],e.color[1],e.color[2]).lerp(new k(16743423),.6);const h=new mn(2,2);h.rotateX(-Math.PI/2);const d=new Ce({map:tf(),transparent:!0,depthWrite:!1,blending:$e,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=r*this.glowPer,f=new Yn(h,d,u);f.instanceMatrix.setUsage(yn),f.instanceColor=new zn(new Float32Array(u*3),3),f.instanceColor.setUsage(yn),f.count=0,f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1,f.renderOrder=3,this.glowMesh=f}}writeGlow(t,e,n,s,r){const o=this.glowMesh,a=this.recipe.shards;if(!o||!a)return;const c=this.glowPer,l=o.instanceMatrix.array,h=o.instanceColor.array,d=Math.cos(s),u=Math.sin(s),f=this.glowColor;let g=0;const _=(m,M,x,v)=>{const b=t*c+g++,S=b*16;l[S]=x,l[S+1]=0,l[S+2]=0,l[S+3]=0,l[S+4]=0,l[S+5]=1,l[S+6]=0,l[S+7]=0,l[S+8]=0,l[S+9]=0,l[S+10]=x,l[S+11]=0,l[S+12]=m,l[S+13]=.05,l[S+14]=M,l[S+15]=1,h[b*3]=f.r*v,h[b*3+1]=f.g*v,h[b*3+2]=f.b*v},p=.85+.15*Math.sin(r*1.3);_(e,n,1.15*p,.55);for(const m of a){const M=m.orbit*r*.45,x=Math.cos(M),v=Math.sin(M),b=1-Math.min(1,Math.max(0,(m.y-.75)/.8))*.45;for(let S=0;S<m.n;S++){const E=S/m.n*Math.PI*2+m.off,T=Math.cos(E)*m.radius,y=Math.sin(E)*m.radius,w=x*T+v*y,C=-v*T+x*y,P=e+d*w+u*C,L=n-u*w+d*C,F=.85+.15*Math.sin(r*2.1+g*1.7);_(P,L,.42*b*F,.95*b)}}o.count=Math.max(o.count,(t+1)*c),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}get ids(){return this.indexById.keys()}has(t){return this.indexById.has(t)}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return!1;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.lastX[c]=e,this.lastZ[c]=n,this.yaw[c]=0,this.hasYaw[c]=0,this.speed[c]=1,this.phaseAttr.array[c]=t*.6180339887%1*Math.PI*2}const l=e-this.lastX[c],h=n-this.lastZ[c];this.lastX[c]=e,this.lastZ[c]=n;const d=Math.sqrt(l*l+h*h);if(d>1e-5&&s>1e-4){const S=Math.atan2(l,h);if(!this.hasYaw[c])this.yaw[c]=S,this.hasYaw[c]=1;else{let E=S-this.yaw[c];E=Math.atan2(Math.sin(E),Math.cos(E)),this.yaw[c]+=E*Math.min(1,s*12)}}if(s>1e-4){const S=Math.min(1.5,d/s/Math.max(.01,r));this.speed[c]+=(S-this.speed[c])*Math.min(1,s*8)}const u=this.recipe,f=this.speed[c];this.phaseAttr.array[c]+=d*u.stride+s*u.idle*(.4+.6*Math.min(1,f)),this.phaseAttr.needsUpdate=!0;const g=this.yaw[c],_=Math.cos(g),p=Math.sin(g),m=1+.12*a,M=1-.18*a,x=this.mesh.instanceMatrix.array,v=c*16;x[v]=_*m,x[v+1]=0,x[v+2]=-p*m,x[v+3]=0,x[v+4]=0,x[v+5]=M,x[v+6]=0,x[v+7]=0,x[v+8]=p*m,x[v+9]=0,x[v+10]=_*m,x[v+11]=0,x[v+12]=e,x[v+13]=u.y,x[v+14]=n,x[v+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&this.writeGlow(c,e,n,g,this.phaseAttr.array[c]);const b=this.mesh.instanceColor.array;return b[c*3]=o.r,b[c*3+1]=o.g,b[c*3+2]=o.b,this.mesh.instanceColor.needsUpdate=!0,!0}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;if(n[s]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh){const r=this.glowMesh,o=r.instanceMatrix.array;for(let a=0;a<this.glowPer;a++){const c=(e*this.glowPer+a)*16;o[c]=0,o[c+5]=0,o[c+10]=0}r.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&(this.glowMesh.count=0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.glowMesh&&(this.glowMesh.geometry.dispose(),this.glowMesh.material.dispose(),this.glowMesh.dispose())}}class Xx{constructor(t,e=1024){B(this,"meshes",[]);B(this,"batches",new Map);B(this,"idToBatch",new Map);B(this,"dt",0);for(const n of Object.values(t)){const s=Go[n.meshRecipe]??Go.grunt,r=new Wx(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh),r.glowMesh&&this.meshes.push(r.glowMesh)}}update(t){this.dt=t}setShadows(t){for(const e of this.batches.values())e.mesh.castShadow=t}hpBarY(t){const e=this.batches.get(t);return(e?e.recipe.height+e.recipe.y:.7)+.12}upsert(t,e,n,s,r,o=0){const a=this.batches.get(e.id);a&&a.upsert(t,n,s,this.dt,e.speed,r,o)&&this.idToBatch.set(t,a)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||(n.remove(e),this.idToBatch.delete(e))}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear(),this.idToBatch.clear(),this.meshes.length=0}}const Yx=new re,Cu=new wn,Ru=new En,Pu=new U,$a=new U;function Te(i,t=[0,0,0],e=1,n=[0,0,0]){return Ru.set(n[0],n[1],n[2]),Cu.setFromEuler(Ru),typeof e=="number"?$a.set(e,e,e):$a.set(e[0],e[1],e[2]),Pu.set(t[0],t[1],t[2]),i.applyMatrix4(Yx.compose(Pu,Cu,$a)),i}function Ae(i,t,e=0){const n=i.index?i.toNonIndexed():i;n.getAttribute("uv")&&n.deleteAttribute("uv");const r=n.getAttribute("position").count,o=new Float32Array(r*3),a=new Float32Array(r);for(let c=0;c<r;c++)o[c*3]=t.r,o[c*3+1]=t.g,o[c*3+2]=t.b,a[c]=e;return n.setAttribute("color",new Pe(o,3)),n.setAttribute("aGlow",new Pe(a,1)),n}const mr=(i,t=8,e=6)=>new di(i,t,e),ni=(i,t,e,n=6)=>new pe(i,t,e,n),qi=(i,t,e)=>new Zt(i,t,e),cf=(i,t,e=5)=>new Ie(i,t,e),ns=i=>new k(i),Ps=(i,t)=>i.clone().multiplyScalar(t),qx=ns(14262374),Is=ns(7041144),lf=ns(3817290),Za=ns(6046503);function $x(i){const t=[],e=Ps(i,.95);for(const s of[-1,1])t.push(Ae(Te(qi(.09,.07,.14),[s*.07,.035,.02]),Za)),t.push(Ae(Te(ni(.045,.05,.16),[s*.07,.14,0]),Ps(i,.5)));t.push(Ae(Te(ni(.13,.16,.3,7),[0,.36,0]),e)),t.push(Ae(Te(ni(.165,.165,.045,7),[0,.24,0]),Za)),t.push(Ae(Te(qi(.07,.24,.02),[0,.36,.15]),Ps(i,.6)));for(const s of[-1,1])t.push(Ae(Te(mr(.07,6,5),[s*.16,.5,0],[1.2,.8,1]),Is));t.push(Ae(Te(mr(.095,8,6),[0,.6,0]),qx)),t.push(Ae(Te(mr(.105,8,6),[0,.63,0],[1,.75,1]),Is)),t.push(Ae(Te(qi(.11,.025,.03),[0,.6,.085]),ns(8308991),1.4));const n=ni(.16,.16,.03,10);return n.rotateX(Math.PI/2),t.push(Ae(Te(n,[-.19,.38,.1]),Ps(i,.75))),t.push(Ae(Te(mr(.045,6,5),[-.19,.38,.125]),Is)),t.push(Ae(Te(new en(.16,.016,4,12),[-.19,.38,.1]),lf)),t.push(Ae(Te(ni(.013,.013,.72,4),[.19,.42,.04],1,[.12,0,0]),Za)),t.push(Ae(Te(cf(.03,.1,4),[.19,.8,.085]),Is)),ue(t,!1)}function Zx(i){const t=[],e=Ps(i,.4);for(const n of[-1,1])t.push(Ae(Te(qi(.08,.06,.13),[n*.06,.03,.02]),lf)),t.push(Ae(Te(ni(.04,.045,.18),[n*.06,.14,0]),e));t.push(Ae(Te(ni(.1,.13,.32,7),[0,.38,0],[.9,1,.75]),e)),t.push(Ae(Te(ni(.125,.13,.035,7),[0,.3,0]),Ps(i,.65))),t.push(Ae(Te(new en(.095,.032,5,10),[0,.55,0],[1,.7,1],[Math.PI/2,0,0]),i)),t.push(Ae(Te(qi(.05,.14,.02),[.05,.47,-.09],1,[.25,0,.1]),i)),t.push(Ae(Te(mr(.085,8,6),[0,.64,0]),ns(2762032))),t.push(Ae(Te(qi(.1,.02,.025),[0,.645,.075]),ns(16726830),1.5));for(const n of[-1,1]){t.push(Ae(Te(ni(.03,.035,.16),[n*.15,.42,.03],1,[.3,0,-n*.5]),e));const s=qi(.02,.24,.008);t.push(Ae(Te(s,[n*.21,.42,.14],1,[-.9,0,-n*.35]),Is)),t.push(Ae(Te(cf(.018,.05,4),[n*.235,.5,.185],1,[-.9,0,-n*.35]),Is))}return ue(t,!1)}const Iu={guardNpc:{build:$x,height:.82,bob:.02,swing:.16,idle:2.2,glow:1.1},raiderNpc:{build:Zx,height:.76,bob:.025,swing:.2,idle:2.6,glow:1.1}},jx=`
attribute vec4 aState;
attribute float aGlow;
uniform float uBob;
uniform float uSwing;
varying float vGlow;
`,Kx=`
vec3 transformed = vec3( position );
float ph = aState.x;
float swing = aState.y;
float die = aState.z;
float spawn = aState.w;
// idle breathing bob (upper body only)
float ramp = clamp(position.y * 1.6, 0.0, 1.0);
transformed.y += sin(ph) * uBob * ramp;
// attack lunge: one-shot forward thrust
float s = sin(swing * 3.14159265);
transformed.z += s * uSwing;
transformed.y -= s * 0.03;
// death: fall backward around the feet + sink into the ground
float ang = die * 1.45;
float ca = cos(ang), sa = sin(ang);
float py = transformed.y, pz = transformed.z;
transformed.y = py * ca + pz * sa;
transformed.z = -py * sa + pz * ca;
transformed.y -= die * 0.18;
// spawn / revive: scale in from the feet
transformed *= spawn;
vGlow = aGlow;
`,Jx=`
varying float vGlow;
uniform float uGlow;
`,Qx=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
`;function ty(i){const t=new Kt({vertexColors:!0,roughness:.55,metalness:.08}),e={value:i.bob},n={value:i.swing},s={value:i.glow};return t.onBeforeCompile=r=>{r.uniforms.uBob=e,r.uniforms.uSwing=n,r.uniforms.uGlow=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+jx).replace("#include <begin_vertex>",Kx),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Jx).replace("#include <emissivemap_fragment>",Qx)},t.customProgramCacheKey=()=>"allyfleet-v1",t}const ey=.45,ny=.2,iy=.3;class sy{constructor(t,e,n,s){B(this,"mesh");B(this,"recipe");B(this,"indexById",new Map);B(this,"freeList",[]);B(this,"stateAttr");B(this,"phase");B(this,"swing");B(this,"die");B(this,"spawn");B(this,"dyingById",new Map);B(this,"dyingSlots",[]);B(this,"yaw");B(this,"lastX");B(this,"lastZ");B(this,"capacity");this.recipe=n,this.capacity=s;const r=n.build(new k(e.color[0],e.color[1],e.color[2]));this.stateAttr=new zn(new Float32Array(s*4),4),this.stateAttr.setUsage(yn),r.setAttribute("aState",this.stateAttr);const o=ty(n);this.mesh=new Yn(r,o,s),this.mesh.instanceMatrix.setUsage(yn),this.mesh.instanceColor=new zn(new Float32Array(s*3).fill(1),3),this.mesh.instanceColor.setUsage(yn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.phase=new Float32Array(s),this.swing=new Float32Array(s),this.die=new Float32Array(s),this.spawn=new Float32Array(s),this.yaw=new Float32Array(s),this.lastX=new Float32Array(s),this.lastZ=new Float32Array(s)}hpBarY(){return this.recipe.height+.1}writeMatrix(t,e,n){const s=this.yaw[t],r=Math.cos(s),o=Math.sin(s),a=this.mesh.instanceMatrix.array,c=t*16;a[c]=r,a[c+1]=0,a[c+2]=-o,a[c+3]=0,a[c+4]=0,a[c+5]=1,a[c+6]=0,a[c+7]=0,a[c+8]=o,a[c+9]=0,a[c+10]=r,a[c+11]=0,a[c+12]=e,a[c+13]=0,a[c+14]=n,a[c+15]=1,this.mesh.instanceMatrix.needsUpdate=!0}writeState(t){const e=this.stateAttr.array;e[t*4]=this.phase[t],e[t*4+1]=this.swing[t],e[t*4+2]=this.die[t],e[t*4+3]=this.spawn[t],this.stateAttr.needsUpdate=!0}writeColor(t,e,n,s){const r=this.mesh.instanceColor.array;r[t*3]=e,r[t*3+1]=n,r[t*3+2]=s,this.mesh.instanceColor.needsUpdate=!0}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){const f=this.dyingById.get(t);if(f!==void 0)c=f,this.dyingById.delete(t),this.dyingSlots=this.dyingSlots.filter(g=>g!==c),this.die[c]=0;else{if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.phase[c]=t*.6180339887%1*Math.PI*2}this.spawn[c]=.001,this.yaw[c]=Math.atan2(s,r),this.lastX[c]=e,this.lastZ[c]=n}const l=this.lastX[c]+(e-this.lastX[c])*Math.min(1,o*14),h=this.lastZ[c]+(n-this.lastZ[c])*Math.min(1,o*14);this.lastX[c]=e,this.lastZ[c]=n;let u=Math.atan2(s,r)-this.yaw[c];u=Math.atan2(Math.sin(u),Math.cos(u)),this.yaw[c]+=u*Math.min(1,o*10),this.phase[c]+=o*this.recipe.idle,this.swing[c]=Math.max(0,this.swing[c]-o/iy),this.spawn[c]=Math.min(1,this.spawn[c]+o/ny),this.writeMatrix(c,l,h),this.writeState(c),this.writeColor(c,a.r,a.g,a.b)}attack(t){const e=this.indexById.get(t);e!==void 0&&(this.swing[e]=1,this.writeState(e))}markDead(t){const e=this.indexById.get(t);e!==void 0&&(this.indexById.delete(t),this.dyingById.set(t,e),this.dyingSlots.push(e),this.die[e]=.001,this.writeState(e))}update(t){for(let e=this.dyingSlots.length-1;e>=0;e--){const n=this.dyingSlots[e];this.die[n]=Math.min(1,this.die[n]+t/ey),this.writeState(n);const s=.5-this.die[n]*.25;if(this.writeColor(n,s,s,s*1.05),this.die[n]>=1){this.dyingSlots.splice(e,1);for(const[a,c]of this.dyingById)c===n&&this.dyingById.delete(a);const r=this.mesh.instanceMatrix.array,o=n*16;r[o]=0,r[o+1]=0,r[o+2]=0,r[o+4]=0,r[o+5]=0,r[o+6]=0,r[o+8]=0,r[o+9]=0,r[o+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.freeList.push(n)}}}syncActive(t){for(const[e,n]of this.indexById)if(!t.has(e)){this.indexById.delete(e),this.freeList.push(n);const s=this.mesh.instanceMatrix.array,r=n*16;s[r]=0,s[r+1]=0,s[r+2]=0,s[r+4]=0,s[r+5]=0,s[r+6]=0,s[r+8]=0,s[r+9]=0,s[r+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.dyingById.clear(),this.dyingSlots.length=0,this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}}class ry{constructor(t,e=64){B(this,"meshes",[]);B(this,"batches",new Map);B(this,"idToBatch",new Map);for(const n of Object.values(t)){const s=Iu[n.meshRecipe]??Iu.guardNpc,r=new sy(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh)}}hpBarY(t){const e=this.batches.get(t);return e?e.hpBarY():.8}upsert(t,e,n,s,r,o,a,c){const l=this.batches.get(e);l&&(l.upsert(t,n,s,r,o,a,c),this.idToBatch.set(t,l))}attack(t){const e=this.idToBatch.get(t);e==null||e.attack(t)}markDead(t){const e=this.idToBatch.get(t);e&&(e.markDead(t),this.idToBatch.delete(t))}update(t){for(const e of this.batches.values())e.update(t)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||n.syncActive(t);for(const[e]of this.idToBatch)t.has(e)||this.idToBatch.delete(e)}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}}function oy(i,t){const{world:e}=i,{Position:n,Enemy:s,Projectile:r,Tower:o,Movable:a,Dead:c,Status:l,Health:h,Velocity:d,Building:u,Npc:f}=i.comps,g=[];for(const x of e.query(s,a,n)){if(x.has(c))continue;const v=x.get(n),b=x.get(h),S=x.has(l)?x.get(l):null;g.push({id:x.id,defId:x.get(s).defId,x:v.x,z:v.z??v.y,hp:b.current,hpMax:b.max,status:S?{kind:S.kind,factor:S.factor}:null})}const _=[];for(const x of e.query(r,a,n)){const v=x.get(n),b=x.get(d),S=x.get(r);_.push({id:x.id,x:v.x,z:v.z??v.y,dx:b.dx,dy:b.dy,visual:S.visual,radius:S.radius})}const p=[];for(const x of e.query(o,n)){const v=x.get(o),b=x.get(n);let S=null,E=null;if(v.targetId!=null){const T=e.getEntity(v.targetId);if(T&&T.has(n)&&!T.has(c)){const y=T.get(n);S=y.x,E=y.z??y.y}}p.push({id:x.id,defId:v.defId,x:b.x,z:b.z??b.y,tier:v.tier,recoil:v.recoil,targetX:S,targetZ:E})}const m=[],M=[];for(const x of e.query(u,n)){if(x.has(c))continue;const v=x.get(u),b=x.get(n);let S=null,E=null,T=0,y=1;if(v.blockerTileIdx!=null){S=t.tileCenterX[v.blockerTileIdx],E=t.tileCenterY[v.blockerTileIdx];const F=S-b.x,X=E-b.y,O=Math.hypot(F,X);O>1e-4&&(T=F/O,y=X/O)}else{const F=Math.floor(b.x),X=Math.floor(b.y),O=[[F,X-1],[F+1,X],[F,X+1],[F-1,X]];for(const[q,N]of O){if(q<0||N<0||q>=t.map.width||N>=t.map.height||t.map.tiles[N*t.map.width+q]!==1)continue;const j=t.tileCenterX[N*t.map.width+q]-b.x,et=t.tileCenterY[N*t.map.width+q]-b.y,ht=Math.hypot(j,et);ht>1e-4&&(T=j/ht,y=et/ht);break}}const w=Fs(v.defId,v.tier);let C=0,P=!1;const L=v.npcIds.length;for(let F=0;F<L;F++){const X=e.getEntity(v.npcIds[F]);if(!X||X.has(c)||!X.has(f))continue;const O=X.get(f),q=X.get(n),N=X.get(h);C++,O.engaged>0&&(P=!0),M.push({id:X.id,defId:O.defId,x:q.x,z:q.z??q.y,hp:N.current,hpMax:N.max,facingX:O.facingX,facingZ:O.facingY,attacking:O.attackTimer>w.attackCooldown-.15,slotIndex:F,slotCount:L,blockerX:S,blockerZ:E})}m.push({id:x.id,defId:v.defId,x:b.x,z:b.y??b.z,tier:v.tier,blockerX:S,blockerZ:E,facingX:T,facingZ:y,npcAlive:C,npcMax:Ci(v.defId,v.tier).garrisonSize,engagedAny:P})}return{generation:e.generation,enemies:g,projectiles:_,towers:p,buildings:m,npcs:M}}const Hi=class Hi{constructor(t,e,n,s,r){B(this,"fleet");B(this,"allyFleet");B(this,"buildings",new Map);B(this,"blockerDecals");B(this,"activeDecalIds",new Set);B(this,"activeBuildingIds",new Map);B(this,"activeNpcIds",new Set);B(this,"barIds",new Set);B(this,"hpBg");B(this,"hpFg");B(this,"projectiles");B(this,"bombs");B(this,"tracers");B(this,"frostBolts");B(this,"towers",new Map);B(this,"sharedTowerMaterial");B(this,"buildingBaseMats",new Map);B(this,"waveTime",{value:0});B(this,"frostMaterial");B(this,"tierGoldMaterial");B(this,"tierRadiantMaterial");B(this,"glowMaterial");B(this,"towerMetalMaterial");B(this,"towerLitMaterial");B(this,"tmpQuatId",new wn);B(this,"tmpColor",new k);B(this,"tmpMat4",new re);B(this,"tmpQuat",new wn);B(this,"tmpScale",new U);B(this,"tmpVec",new U);B(this,"tmpVec2",new U);B(this,"tmpVec3",new U);B(this,"UP_Y",new U(0,1,0));B(this,"hpStops",[[1,new k(3858015)],[.6,new k(16436245)],[.3,new k(16486972)],[0,new k(15680580)]]);B(this,"WHITE",new k(1,1,1));B(this,"EMPTY_IDS",new Set);B(this,"towerYaw",new Map);B(this,"towerHoldYaw",new Map);B(this,"towerIdleT",new Map);B(this,"activeTowerEnts",new Set);B(this,"activeEnemyIds",new Set);B(this,"activeProjIds",new Set);B(this,"activeTowerIds",new Map);B(this,"prevEnemyMeta",new Map);B(this,"prevEnemyHealth",new Map);B(this,"prevProjMeta",new Map);B(this,"enemyFlash",new Map);B(this,"prevNpcAttacking",new Map);B(this,"prevNpcHealth",new Map);B(this,"prevNpcMeta",new Map);B(this,"npcFlash",new Map);B(this,"npcSeen",new Set);B(this,"simTime",0);B(this,"lastGeneration",-1);this.camera=e,this.particles=n,this.sim=s,this.getCtx=r,this.fleet=new Xx(Po,1024),this.allyFleet=new ry(Io,64);const o=new mn(1,1);o.translate(.5,0,0),this.hpFg=new Mn(o,new Ce({color:16777215}),2048),this.hpBg=new Mn(new mn(1,1),new Ce({color:725024,transparent:!0,opacity:.85}),2048);for(const h of[this.hpFg,this.hpBg])h.mesh.castShadow=!1,h.mesh.receiveShadow=!1;this.projectiles=new Mn(px(.09),new Kt({color:4869719,metalness:.85,roughness:.35}),1024),this.bombs=new Mn(gx(),new Kt({vertexColors:!0,roughness:.5,metalness:.4}),1024),this.tracers=new Mn(mx(.65),new Kt({emissive:16731418,emissiveIntensity:2.2,color:16769202,blending:$e,transparent:!0,depthWrite:!1}),512),this.tracers.mesh.frustumCulled=!1,this.tracers.mesh.castShadow=!1,this.frostBolts=new Mn(_x(.6),new Ce({color:16777215,transparent:!0,opacity:.95,blending:$e,depthWrite:!1}),512),this.frostBolts.mesh.frustumCulled=!1,this.frostBolts.mesh.castShadow=!1,this.sharedTowerMaterial=new Kt({vertexColors:!0,roughness:.6,metalness:.18,flatShading:!0,envMapIntensity:1.1,bumpMap:Oo(128,22,2),bumpScale:.008}),this.frostMaterial=Ev(10147071),this.frostMaterial.vertexColors=!0,this.frostMaterial.flatShading=!0,this.tierGoldMaterial=new Kt({vertexColors:!0,metalness:.85,roughness:.32,flatShading:!0,envMapIntensity:1.4}),this.tierRadiantMaterial=new Kt({vertexColors:!0,metalness:.65,roughness:.28,flatShading:!0,envMapIntensity:1.2,emissive:16734751,emissiveIntensity:.45}),this.towerMetalMaterial=new Kt({vertexColors:!0,roughness:.38,metalness:.55,flatShading:!0,envMapIntensity:1.3}),this.towerLitMaterial=new Ce({vertexColors:!0});for(const h of["cannon","sniper","bomber","frost"]){for(const d of["base","turret","barrel","lit"]){const u=Ya(h,d);if(!u)continue;const f=d==="turret"?h:`${h}|${d}`,g=d==="lit"?this.towerLitMaterial:d==="barrel"?this.towerMetalMaterial:d==="turret"&&h==="frost"?this.frostMaterial:this.sharedTowerMaterial,_=new Mn(u,g,256);d==="lit"&&(_.mesh.castShadow=!1,_.mesh.receiveShadow=!1),this.towers.set(f,_)}for(let d=1;d<=2;d++){const u=bu(h,d);u&&this.towers.set(`${h}|${d}`,new Mn(u,d===1?this.tierGoldMaterial:this.tierRadiantMaterial,256))}}this.glowMaterial=new Ce({color:16777215,transparent:!0,opacity:.85,blending:$e,depthWrite:!1}),this.towers.set("glow",new Mn(new tn(.085,1),this.glowMaterial,256));const a=this.towers.get("glow");a.mesh.castShadow=!1,a.mesh.receiveShadow=!1;for(const h of Object.values(qe)){const d=h.meshRecipe,u=h.id==="guard"?new U(.16,.86,-.3):new U(.4,.72,.24),f=this.sharedTowerMaterial.clone();f.onBeforeCompile=p=>{p.uniforms.uTime=this.waveTime,p.uniforms.uBanner={value:u},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec3 uBanner;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            float bw = 1.0 - smoothstep(0.05, 0.3, distance(transformed, uBanner));
            float bph = uTime * 2.6 + transformed.y * 7.0 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][2] * 2.3;
            transformed.x += sin(bph) * 0.028 * bw;
            transformed.z += cos(bph * 0.83) * 0.02 * bw;`)},f.customProgramCacheKey=()=>`tdg-building-wave-${d}`,this.buildingBaseMats.set(d,f);const g=Ya(d,"base");g&&this.buildings.set(`${d}|base`,new Mn(g,f,64));const _=Ya(d,"lit");if(_){const p=new Mn(_,this.towerLitMaterial,64);p.mesh.castShadow=!1,p.mesh.receiveShadow=!1,this.buildings.set(`${d}|lit`,p)}for(let p=1;p<=2;p++){const m=bu(d,p);m&&this.buildings.set(`${d}|${p}`,new Mn(m,p===1?this.tierGoldMaterial:this.tierRadiantMaterial,64))}}const c=new en(.26,.028,4,18).toNonIndexed();c.rotateX(Math.PI/2);const l=new bn(.09);l.scale(1,.25,1),this.blockerDecals=new Mn(ue([c,l],!1),new Ce({color:16777215,transparent:!0,opacity:.9,blending:$e,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),64),this.blockerDecals.mesh.castShadow=!1,this.blockerDecals.mesh.receiveShadow=!1,this.blockerDecals.mesh.renderOrder=2,t.add(...this.fleet.meshes,...this.allyFleet.meshes,this.hpBg.mesh,this.hpFg.mesh,this.projectiles.mesh,this.bombs.mesh,this.tracers.mesh,this.frostBolts.mesh,this.blockerDecals.mesh,...[...this.towers.values()].map(h=>h.mesh),...[...this.buildings.values()].map(h=>h.mesh))}hpColor(t){const e=this.hpStops;for(let n=0;n<e.length-1;n++){const s=e[n][0],r=e[n+1][0];if(t<=s&&t>=r){const o=s===r?0:(s-t)/(s-r);return this.tmpColor.copy(e[n][1]).lerp(e[n+1][1],o)}}return this.tmpColor.set(15680580)}turnToward(t,e,n){let s=e-t;return s=Math.atan2(Math.sin(s),Math.cos(s)),t+Math.max(-n,Math.min(n,s))}enemyColor(t,e){const n=new k(1,1,1);if(t.status){const r=t.status;if(r.kind==="slow")n.lerp(new k(.45,.85,1),Math.min(1,r.factor*.8));else if(r.kind==="burn"){const o=.5+.5*Math.sin(this.simTime*12+t.id);n.lerp(new k(1,.45,.15),.55*o)}}const s=this.enemyFlash.get(t.id)??0;return s>0&&n.lerp(new k(2,2,2),Math.min(1,s/.07)),n}renderBolt(t,e,n,s,r,o,a,c,l=!1){const h=this.tmpVec.set(s.dx,0,s.dy),d=h.length(),u=new U(n.x,r,n.z);let f=this.tmpQuat.identity(),g=.35;if(d>1e-4){h.normalize();const m=new U().crossVectors(this.UP_Y,h);m.lengthSq()>1e-6&&(m.normalize(),f=new wn().setFromAxisAngle(m,Math.acos(Math.max(-1,Math.min(1,this.UP_Y.dot(h)))))),g=Math.min(1,Math.max(.3,d*.06))}let _=1,p=1;if(l){const m=Math.sin(this.simTime*41+e*3.7)*.5+.5;_=.75+m*.5,p=.7+m*.6}this.tmpScale.set(_,g,_),this.tmpMat4.compose(u,f,this.tmpScale),t.place(e,u,this.tmpMat4,this.tmpColor.setRGB(o*p,a*p,c*p))}resetBookkeeping(){this.prevEnemyMeta.clear(),this.prevEnemyHealth.clear(),this.prevProjMeta.clear(),this.enemyFlash.clear(),this.towerYaw.clear(),this.towerHoldYaw.clear(),this.towerIdleT.clear(),this.activeTowerEnts.clear(),this.prevNpcAttacking.clear(),this.prevNpcHealth.clear(),this.prevNpcMeta.clear(),this.npcFlash.clear(),this.npcSeen.clear(),this.activeNpcIds.clear(),this.activeDecalIds.clear();for(const t of this.activeBuildingIds.values())t.clear();this.allyFleet.clear()}update(t,e){this.simTime=e;const n=oy(this.sim,this.getCtx());n.generation!==this.lastGeneration&&(this.lastGeneration=n.generation,this.resetBookkeeping());for(const[s,r]of this.enemyFlash){const o=r-t;o<=0?this.enemyFlash.delete(s):this.enemyFlash.set(s,o)}this.syncEnemies(n,t),this.syncProjectiles(n),this.syncTowers(n,t),this.waveTime.value=this.simTime,this.syncBuildings(n),this.syncNpcs(n,t),this.barIds.clear();for(const s of this.activeEnemyIds)this.barIds.add(s);for(const s of this.activeNpcIds)this.barIds.add(s);this.hpBg.syncActive(this.barIds),this.hpFg.syncActive(this.barIds)}syncEnemies(t,e){var o;const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);this.fleet.update(e),this.activeEnemyIds.clear();for(const a of t.enemies){this.activeEnemyIds.add(a.id);const c=Po[a.defId],l=a.hp,h=this.prevEnemyHealth.get(a.id);h!==void 0&&l<h&&this.enemyFlash.set(a.id,.07),this.prevEnemyMeta.set(a.id,{x:a.x,z:a.z,r:c.color[0],g:c.color[1],b:c.color[2]}),this.prevEnemyHealth.set(a.id,l),this.fleet.upsert(a.id,c,a.x,a.z,this.enemyColor(a,c),(this.enemyFlash.get(a.id)??0)/.07);const d=Math.max(0,Math.min(1,l/Math.max(1,a.hpMax)));this.tmpVec.set(a.x,this.fleet.hpBarY(c.id),a.z).addScaledVector(r,.015),this.tmpScale.set(.64,.15,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(a.id,this.tmpVec,this.tmpMat4,this.WHITE),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.25),this.tmpScale.set(Math.max(1e-4,.5*d),.07,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(a.id,this.tmpVec,this.tmpMat4,this.hpColor(d)),((o=a.status)==null?void 0:o.kind)==="slow"&&this.particles.frostAura(a.x,a.z,e)}this.fleet.syncActive(this.activeEnemyIds);for(const[a,c]of this.prevEnemyMeta)this.activeEnemyIds.has(a)||(this.particles.enemyDeath(c.x,c.z,c.r,c.g,c.b),this.prevEnemyMeta.delete(a),this.prevEnemyHealth.delete(a),this.enemyFlash.delete(a))}syncProjectiles(t){this.activeProjIds.clear();for(const e of t.projectiles){this.activeProjIds.add(e.id);const n=e.z;switch(this.prevProjMeta.set(e.id,{x:e.x,z:n,visual:e.visual,radius:e.radius}),e.visual){case"bomb":{const s=this.simTime*6+e.id;this.tmpQuat.setFromAxisAngle(this.UP_Y,s);const r=new wn().setFromAxisAngle(new U(0,0,1),Math.sin(s*.7)*.9);this.tmpQuat.premultiply(r),this.tmpScale.set(1,1,1),this.tmpVec.set(e.x,.5,n),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.bombs.place(e.id,this.tmpVec,this.tmpMat4,this.WHITE);break}case"bullet":this.renderBolt(this.tracers,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,1.8,.38,.14);break;case"frost":this.renderBolt(this.frostBolts,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,.55,.85,1,!0);break;default:this.projectiles.upsert(e.id,{x:e.x,y:.45,z:n},this.WHITE);break}this.particles.projectile(e.visual,e.id,e.x,n)}this.projectiles.syncActive(this.activeProjIds),this.bombs.syncActive(this.activeProjIds),this.tracers.syncActive(this.activeProjIds),this.frostBolts.syncActive(this.activeProjIds),this.particles.syncProjectiles(this.activeProjIds);for(const[e,n]of this.prevProjMeta)this.activeProjIds.has(e)||(this.particles.impact(n.visual,n.x,n.z,n.radius),this.prevProjMeta.delete(e))}syncTowers(t,e){for(const n of this.activeTowerIds.values())n.clear();this.activeTowerEnts.clear();for(const n of t.towers){const s=Ze[n.defId],r=s.meshRecipe,o=this.towers.get(r);if(!o)continue;const a=Ax[r],c=T=>{let y=this.activeTowerIds.get(T);y||(y=new Set,this.activeTowerIds.set(T,y)),y.add(n.id)};c(r);const l=n.x,h=n.z,d=1+n.tier*.06,u=1+n.tier*.1;this.activeTowerEnts.add(n.id);let f,g=0;if(a!=null&&a.spin)f=this.simTime*.55+n.id%9*.7,g=.03+Math.sin(this.simTime*1.7+n.id%7)*.035+n.recoil*.04;else{let T=this.towerYaw.get(n.id);if(n.targetX!=null){const y=Math.atan2(n.targetX-l,n.targetZ-h);T===void 0&&(T=y),T=this.turnToward(T,y,Hi.TURN_RATE*e),this.towerHoldYaw.set(n.id,T),this.towerIdleT.set(n.id,0)}else{const y=(this.towerIdleT.get(n.id)??0)+e;this.towerIdleT.set(n.id,y);const w=this.towerHoldYaw.get(n.id)??0,C=Math.min(1,Math.max(0,(y-Hi.IDLE_HOLD)/.8)),P=w+Math.sin(this.simTime*1.25+n.id%10*.73)*.13*C;T=T===void 0?P:this.turnToward(T,P,Hi.TURN_RATE*e),this.towerHoldYaw.set(n.id,w)}f=T}this.towerYaw.set(n.id,f),this.tmpQuat.setFromAxisAngle(this.UP_Y,f),this.tmpQuatId.identity(),this.tmpVec.set(l,.02,h),this.tmpScale.set(d,d,d),this.tmpMat4.compose(this.tmpVec,this.tmpQuatId,this.tmpScale),this.tmpColor.setRGB(u,u,u);const _=this.towers.get(`${r}|base`);_&&(_.place(n.id,{x:l,y:.02,z:h},this.tmpMat4,this.tmpColor),c(`${r}|base`));const p=n.recoil*.03*d,m=l-Math.sin(f)*p,M=h-Math.cos(f)*p,x=.02+g;if(this.tmpVec.set(m,x,M),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),o.place(n.id,{x:m,y:x,z:M},this.tmpMat4,this.tmpColor),n.tier>0){const T=`${r}|${n.tier}`,y=this.towers.get(T);y&&(y.place(n.id,{x:m,y:x,z:M},this.tmpMat4,this.WHITE),c(T))}const v=this.towers.get(`${r}|lit`);if(v){const T=(.8+.2*Math.sin(this.simTime*3.1+n.id%7))*(1+n.recoil*.9);this.tmpColor.setRGB(T,T,T),v.place(n.id,{x:m,y:x,z:M},this.tmpMat4,this.tmpColor),c(`${r}|lit`)}const b=this.towers.get(`${r}|barrel`);if(b&&a){const T=n.recoil*a.recoilBack*d;this.tmpVec2.set(0,-Math.sin(a.lift)*T,-Math.cos(a.lift)*T).applyQuaternion(this.tmpQuat),this.tmpVec.set(m+this.tmpVec2.x,x+this.tmpVec2.y,M+this.tmpVec2.z),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(u,u,u),b.place(n.id,{x:m,y:x,z:M},this.tmpMat4,this.tmpColor),c(`${r}|barrel`)}const S=Cx[r],E=this.towers.get("glow");if(S&&E){const T=.75+.25*Math.sin(this.simTime*3.1+n.id%7),y=1+n.recoil*1.6;this.tmpVec.set(S[0],S[1],S[2]).applyQuaternion(this.tmpQuat).multiplyScalar(d),this.tmpVec.x+=m,this.tmpVec.y+=x,this.tmpVec.z+=M;const w=T*(1+n.recoil*1.2);this.tmpScale.set(w,w,w),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,s.color[0]*1.6*y),Math.min(2,s.color[1]*1.6*y),Math.min(2,s.color[2]*1.6*y)),E.place(n.id,{x:l,y:.02,z:h},this.tmpMat4,this.tmpColor),c("glow")}}for(const[n,s]of this.towers)s.syncActive(this.activeTowerIds.get(n)??this.EMPTY_IDS);for(const n of[...this.towerYaw.keys()])this.activeTowerEnts.has(n)||(this.towerYaw.delete(n),this.towerHoldYaw.delete(n),this.towerIdleT.delete(n))}syncBuildings(t){for(const e of this.activeBuildingIds.values())e.clear();this.activeDecalIds.clear();for(const e of t.buildings){const n=qe[e.defId],s=n.meshRecipe,r=1+e.tier*.06,o=1+e.tier*.1,a=d=>{let u=this.activeBuildingIds.get(d);u||(u=new Set,this.activeBuildingIds.set(d,u)),u.add(e.id)},c=Math.round(Math.atan2(e.facingX,e.facingZ)/(Math.PI/2))*(Math.PI/2);this.tmpQuat.setFromAxisAngle(this.UP_Y,c),this.tmpVec.set(e.x,.02,e.z),this.tmpScale.set(r,r,r),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(o,o,o);const l=this.buildings.get(`${s}|base`);if(l&&(l.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|base`)),e.tier>0){const d=this.buildings.get(`${s}|${e.tier}`);d&&(d.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.WHITE),a(`${s}|${e.tier}`))}const h=this.buildings.get(`${s}|lit`);if(h){const d=this.simTime,u=.06*Math.sin(d*12.7+e.id*3.1)*Math.sin(d*7.9+e.id),f=Math.max(.55,.82+.12*Math.sin(d*3.1+e.id%7)+u);this.tmpColor.setRGB(f,f,f),h.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|lit`)}if(e.blockerX!=null&&e.blockerZ!=null){const u=e.engagedAny?1.4+.5*Math.sin(this.simTime*9+e.id):.55+.1*Math.sin(this.simTime*2+e.id);this.tmpQuat.identity(),this.tmpVec.set(e.blockerX,.05,e.blockerZ),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,n.color[0]*u),Math.min(2,n.color[1]*u),Math.min(2,n.color[2]*u)),this.blockerDecals.place(e.id,{x:e.blockerX,y:.05,z:e.blockerZ},this.tmpMat4,this.tmpColor),this.activeDecalIds.add(e.id)}}for(const[e,n]of this.buildings)n.syncActive(this.activeBuildingIds.get(e)??this.EMPTY_IDS);this.blockerDecals.syncActive(this.activeDecalIds)}syncNpcs(t,e){this.allyFleet.update(e),this.activeNpcIds.clear();const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);for(const[o,a]of this.npcFlash){const c=a-e;c<=0?this.npcFlash.delete(o):this.npcFlash.set(o,c)}for(const o of t.npcs){this.activeNpcIds.add(o.id);const a=Io[o.defId],c=this.prevNpcAttacking.get(o.id)??!1;o.attacking&&!c&&this.allyFleet.attack(o.id),this.prevNpcAttacking.set(o.id,o.attacking);const l=this.prevNpcHealth.get(o.id);l!==void 0&&o.hp<l&&this.npcFlash.set(o.id,.07),this.prevNpcHealth.set(o.id,o.hp),this.prevNpcMeta.set(o.id,{x:o.x,z:o.z,r:a.color[0],g:a.color[1],b:a.color[2]});const h=this.npcFlash.get(o.id)??0,d=this.tmpColor.setRGB(1,1,1);h>0&&d.lerp(this.WHITE,Math.min(1,h/.07)*.8),this.allyFleet.upsert(o.id,o.defId,o.x,o.z,o.facingX,o.facingZ,e,d);const u=Math.max(0,Math.min(1,o.hp/Math.max(1,o.hpMax))),f=this.hpColor(u),g=a.color[0],_=a.color[1],p=a.color[2],m=this.allyFleet.hpBarY(o.defId);this.tmpVec.set(o.x,m,o.z).addScaledVector(r,.015),this.tmpScale.set(.5,.12,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g*.4,_*.4,p*.4)),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.2),this.tmpScale.set(Math.max(1e-4,.4*u),.06,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g,_,p).lerp(f,.25))}this.allyFleet.syncActive(this.activeNpcIds);for(const[o,a]of this.prevNpcMeta)this.activeNpcIds.has(o)||(this.allyFleet.markDead(o),this.particles.enemyDeath(a.x,a.z,a.r*.7,a.g*.7,a.b*.7,.6),this.prevNpcMeta.delete(o),this.prevNpcHealth.delete(o),this.prevNpcAttacking.delete(o),this.npcFlash.delete(o));for(const o of this.activeNpcIds)if(!this.npcSeen.has(o)){const a=t.npcs.find(c=>c.id===o);a&&(this.particles.burst(a.x,.4,a.z,1.6,.5,1.6,1.2,.45,10,.8),this.particles.ring(a.x,.06,a.z,.7,.45,1.4,1.1,.5))}this.npcSeen.clear();for(const o of this.activeNpcIds)this.npcSeen.add(o)}};B(Hi,"IDLE_HOLD",2.5),B(Hi,"TURN_RATE",9);let jc=Hi;class ay{constructor(t){B(this,"scene");B(this,"sim");B(this,"ctx");B(this,"renderer");B(this,"pipeline");B(this,"threeScene");B(this,"camera");B(this,"particles");B(this,"bg",new k(Jd));B(this,"simTime",0);B(this,"lastFrame",0);B(this,"maxLives",20);B(this,"prevLives",20);B(this,"flameOut",!1);B(this,"placement");B(this,"selection");B(this,"entitySync");this.canvas=t,this.camera=new KM(this.canvas)}async start(t,e,n){this.sim=e,this.ctx=n,this.renderer=xv(this.canvas),this.threeScene=new Xd,this.threeScene.background=this.bg,this.threeScene.fog=jM(this.bg);const s=Ju[t]??this.ctx.map;this.threeScene.add(ZM(s.width/2,s.height/2)),Sv(this.renderer,this.threeScene,.35),this.pipeline=yv(this.renderer,this.threeScene,this.camera.camera),this.scene=$M(s),this.threeScene.add(this.scene.root),this.camera.focus(s.width/2,s.height/2),this.maxLives=Math.max(1,this.ctx.lives),this.prevLives=this.maxLives,this.flameOut=!1,this.particles=new ux,this.scene.attachFx(this.particles),this.threeScene.add(...this.particles.meshes),this.entitySync=new jc(this.threeScene,this.camera,this.particles,this.sim,()=>this.ctx),this.placement=new dx(this.threeScene,this.camera,this.sim,()=>this.ctx),this.selection=new fx(this.camera,this.canvas,this.particles,this.sim),this.bindResize()}setContext(t){this.ctx=t}setHover(t,e){this.placement.updateHover(t,e)}clearHover(){this.placement.clearHover()}setPlacement(t){this.placement.setBuildTarget(t)}clearPlacement(){this.placement.clearBuildMode()}setSelectedTile(t,e,n,s=!1){this.selection.setSelected(t,e,n,s)}clearSelected(){this.selection.clearSelected()}spawnLevelPop(t,e){this.selection.spawnLevelPop(t,e)}bindResize(){const t=()=>{var s;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;e<=0||n<=0||(this.camera.resize(e,n),this.renderer.setSize(e,n,!1),(s=this.pipeline)==null||s.setSize(e,n))};t(),new ResizeObserver(t).observe(this.canvas),window.addEventListener("resize",t)}renderFrame(){var h,d,u,f;const t=performance.now();this.lastFrame===0&&(this.lastFrame=t);const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.simTime+=e,this.entitySync.update(e,this.simTime),this.particles.update(e,this.camera.camera),this.placement.update(this.selection.getSelected()),this.selection.updateFloatPanel();const n=this.ctx,s=Math.max(0,Math.min(1,n.lives/this.maxLives)),r=this.scene.shrine,o=(h=this.scene.base.parent)==null?void 0:h.position;n.lives<this.prevLives&&o&&this.particles.burst(o.x,.5,o.z,2.5,.4,.35,.33,.38,8),this.prevLives=n.lives;const a=s>0,c=.85+.15*Math.sin(this.simTime*13)+.06*Math.sin(this.simTime*29);for(const g of r.flames)g.visible=a;if(a){const g=.35+.65*s;r.flames[0].scale.set(g,g*c,g),r.flames[1].scale.set(g,g*(2-c),g)}r.light.intensity=a?(1.6+.5*c)*(.25+.75*s):0;const l=r.crystal.material;if(l.emissiveIntensity=a?.25+1.15*s:0,this.scene.setShrineState(s),a?(this.flameOut=!1,r.crystal.rotation.z=0,r.crystal.position.y=r.crystalHomeY):this.flameOut||(this.flameOut=!0,r.crystal.rotation.z=.5,r.crystal.position.y=r.crystalBrokenY,o&&this.particles.burst(o.x,r.topY,o.z,4,.8,.6,.62,.7,24)),this.scene.base.rotation.y=this.simTime*1.4,a&&(this.scene.base.position.y=r.crystalHomeY+Math.sin(this.simTime*3)*.04),a&&Math.random()<e*4){const g=(d=this.scene.base.parent)==null?void 0:d.position;if(g){const _=Math.random()*Math.PI*2,p=.06+Math.random()*.14;this.particles.spawn(g.x+Math.cos(_)*p,r.topY-.3,g.z+Math.sin(_)*p,0,.65,0,.7,1,.85,.3)}}this.scene.setTelegraphActive(this.ctx.betweenWaves),(f=(u=this.scene).update)==null||f.call(u,this.simTime,void 0,e),this.selection.updateTierBadges(),this.pipeline.render()}}const Lu=i=>{let t;const e=new Set,n=(l,h)=>{const d=typeof l=="function"?l(t):l;if(!Object.is(d,t)){const u=t;t=h??(typeof d!="object"||d===null)?d:Object.assign({},t,d),e.forEach(f=>f(t,u))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>c,subscribe:l=>(e.add(l),()=>e.delete(l))},c=t=i(n,s,a);return a},cy=i=>i?Lu(i):Lu;let lo=null;const ly={onStartWave:()=>{},onSelectBuildTower:()=>{},onSelectBuildBuilding:()=>{},onConfirmBuild:()=>{},onCloseFloat:()=>{},onSpeed:()=>{},onUpgrade:()=>{},onSell:()=>{},onUpgradeBuilding:()=>{},onSellBuilding:()=>{},onCycleTarget:()=>{},onUpgradeHover:()=>{},onRestart:()=>{}},ie=cy((i,t)=>({gold:200,lives:20,waveIndex:0,betweenWaves:!0,gameOver:!1,speed:1,buildMenu:null,selected:null,selectedBuilding:null,message:"",handlers:ly,bindHandlers:e=>i({handlers:e}),setStats:(e,n,s,r,o)=>i({gold:e,lives:n,waveIndex:s,betweenWaves:r,gameOver:o}),setSpeed:e=>{i({speed:e}),t().handlers.onSpeed(e)},setBuildMenu:e=>i({buildMenu:e}),setSelected:e=>i({selected:e}),setSelectedBuilding:e=>i({selectedBuilding:e}),setMessage:e=>{lo&&clearTimeout(lo),i({message:e}),e&&(lo=setTimeout(()=>{lo=null,i({message:""})},1600))},startWave:()=>t().handlers.onStartWave(),selectBuildTower:e=>t().handlers.onSelectBuildTower(e),selectBuildBuilding:e=>t().handlers.onSelectBuildBuilding(e),confirmBuild:()=>t().handlers.onConfirmBuild(),closeFloat:()=>t().handlers.onCloseFloat(),upgrade:()=>t().handlers.onUpgrade(),sell:()=>t().handlers.onSell(),cycleTarget:()=>t().handlers.onCycleTarget(),upgradeBuilding:()=>t().handlers.onUpgradeBuilding(),sellBuilding:()=>t().handlers.onSellBuilding(),restart:()=>t().handlers.onRestart()}));var Vo,ze,ja,Du,Kc=Object.is,Jc=0,hf=[],Qc=[],Be=ye,Uu=Be.__b,Nu=Be.__r,Fu=Be.diffed,Bu=Be.__c,Ou=Be.unmount,zu=Be.__;function uf(i,t){Be.__h&&Be.__h(ze,i,Jc||t),Jc=0;var e=ze.__H||(ze.__H={__:[],__h:[]});return i>=e.__.length&&e.__.push({}),e.__[i]}function df(i){return Jc=1,hy(ff,i)}function hy(i,t,e){var n=uf(Vo++,2);if(n.t=i,!n.__c&&(n.__=[ff(void 0,t),function(r){var o=(n.__N||n.__)[0],a=n.t(o,r);Kc(o,a)||(n.__N=[a,n.__[1]],n.__c.setState({}))}],n.__c=ze,!ze.__f)){ze.__f=!0;var s=ze.shouldComponentUpdate;ze.shouldComponentUpdate=function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,h=this.props!=r;if(c.__.some(function(u){u.__N&&(l=!0,Kc(u.__[0],u.__N[0])||(h=!0))}),s){var d=s.call(this,r,o,a);return l?d||h:d}return!l||h}}return n.__}function tl(i,t){var e=uf(Vo++,3);!Be.__s&&fy(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,ze.__H.__h.push(e))}function uy(){var i;do{for(;i=Qc.shift();)try{vr(i)}catch(e){Be.__e(e,{__:(i=i.__P)&&i.__v})}for(;i=hf.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some(vr),t.__h.some(el),t.__h=[]}catch(e){t.__h=[],Be.__e(e,i.__v)}}}while(Qc.length)}Be.__b=function(i){ze=null,Uu&&Uu(i)},Be.__=function(i,t){i&&t.__k&&t.__k.__m&&(i.__m=t.__k.__m),zu&&zu(i,t)},Be.__r=function(i){Nu&&Nu(i),Vo=0;var t=(ze=i.__c).__H;t&&(ja==ze?ze.__h=[]:(t.__h.some(vr),t.__h.some(el),Vo=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),ja=ze},Be.diffed=function(i){Fu&&Fu(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&Hu(hf.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),ja=ze=null},Be.__c=function(i,t){t.some(function(e){try{e.__h.some(vr),e.__h=e.__h.filter(function(n){return!n.__||el(n)})}catch(n){e.__h=[function(){throw n}]}}),Bu&&Bu(i,t)},Be.unmount=function(i){Ou&&Ou(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,Hu(Qc.push(s))}else vr(s)}catch(r){t=r}}),n.__H=void 0,t&&Be.__e(t,n.__v))};var ku=typeof requestAnimationFrame=="function";function dy(i){var t,e=function(){clearTimeout(n),ku&&cancelAnimationFrame(t),setTimeout(i)},n=setTimeout(e,35);ku&&(t=requestAnimationFrame(e))}function Hu(i){i!=1&&Du==Be.requestAnimationFrame||((Du=Be.requestAnimationFrame)||dy)(uy)}function vr(i){var t=ze,e=i.__c;typeof e=="function"&&(i.__c=void 0,e()),ze=t}function el(i){var t=ze;i.__c=i.__(),ze=t}function fy(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!Kc(e,i[n])})}function ff(i,t){return typeof t=="function"?t(i):t}function py(i,t){if(Object.is(i,t))return!0;if(typeof i!="object"||i===null||typeof t!="object"||t===null)return!1;const e=Object.keys(i),n=Object.keys(t);if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++){const r=e[s];if(!Object.is(i[r],t[r]))return!1}return!0}function ln(i){const[t,e]=df(()=>i(ie.getState()));return tl(()=>ie.subscribe(()=>{const s=i(ie.getState());e(r=>py(r,s)?r:s)}),[]),t}function ho(i){return`rgb(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)})`}function my(){var w,C;const[i,t]=df(!1),e=ln(P=>({gold:P.gold,lives:P.lives,waveIndex:P.waveIndex,betweenWaves:P.betweenWaves,gameOver:P.gameOver})),n=ln(P=>({speed:P.speed,buildMenu:P.buildMenu,selected:P.selected,selectedBuilding:P.selectedBuilding,message:P.message})),s=ln(P=>P.startWave),r=ln(P=>P.selectBuildTower),o=ln(P=>P.selectBuildBuilding),a=ln(P=>P.confirmBuild),c=ln(P=>P.closeFloat),l=ln(P=>P.setSpeed),h=ln(P=>P.upgrade),d=ln(P=>P.sell),u=ln(P=>P.upgradeBuilding),f=ln(P=>P.sellBuilding),g=ln(P=>P.cycleTarget),_=ln(P=>P.handlers.onUpgradeHover),p=ln(P=>P.restart),m=n.selected,M=n.selectedBuilding,x=n.buildMenu,v=!!(m||M||x),b=e.betweenWaves&&!e.gameOver,S=Object.values(Ze),E=Rf,T=x?x.target.kind==="tower"?Ze[x.target.defId]:qe[x.target.defId]:null,y=T?e.gold>=T.cost:!1;return tl(()=>{const P=L=>{if(L.target instanceof HTMLInputElement||L.target instanceof HTMLTextAreaElement)return;const F=ie.getState();if(L.key>="1"&&L.key<="9"&&F.buildMenu){const X=Number(L.key)-1;X<S.length?(L.preventDefault(),r(S[X].id)):X>=S.length&&X<S.length+E.length&&(L.preventDefault(),o(E[X-S.length].id))}else L.key==="Enter"&&F.buildMenu?(L.preventDefault(),a()):L.key===" "||L.code==="Space"?F.betweenWaves&&!F.gameOver&&(L.preventDefault(),s()):(L.key==="t"||L.key==="T")&&F.selected?(L.preventDefault(),g()):L.key==="Escape"&&(F.buildMenu||F.selected||F.selectedBuilding)&&(L.preventDefault(),c())};return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[]),tl(()=>{if(!i)return;const P=L=>{L.key==="Escape"&&(L.preventDefault(),t(!1))};return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[i]),nt(wi,{children:[nt("div",{className:"hud-shell",children:[nt("div",{className:"hud-top",children:[nt("div",{id:"stats",className:"glass-pill",children:[nt("div",{className:"stat-item stat-gold",title:"Gold",children:[nt("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:[nt("circle",{cx:"12",cy:"12",r:"9",opacity:"0.25"}),nt("circle",{cx:"12",cy:"12",r:"7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),nt("path",{d:"M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),nt("span",{children:e.gold})]}),nt("div",{className:"stat-divider"}),nt("div",{className:`stat-item stat-lives ${e.lives<=5?"low":""}`,title:"Lives",children:[nt("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:nt("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})}),nt("span",{children:e.lives})]}),nt("div",{className:"stat-divider"}),nt("div",{className:"stat-item stat-wave",title:"Wave",children:[nt("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:nt("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),nt("span",{children:["Wave ",e.waveIndex]})]})]}),nt("div",{id:"speedcontrols",className:"glass-pill","aria-label":"Simulation speed",children:[1,2,3].map(P=>nt("button",{type:"button",className:`speed-btn ${P===n.speed?"selected":""}`,onClick:()=>l(P),children:[P,"x"]},P))})]}),nt("div",{id:"status",children:n.message}),nt("div",{className:"hud-bottom",children:nt("button",{id:"nextwave",type:"button",className:b?"":"hidden",onClick:()=>s(),children:[nt("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:nt("path",{d:"M8 5v14l11-7z"})}),nt("span",{children:e.waveIndex===0?"Start Wave 1":`Next Wave (${e.waveIndex+1})`})]})})]}),nt("div",{id:"floatpanel",className:v?"":"hidden",children:[m&&nt(wi,{children:[nt("div",{className:"fp-card",children:[nt("div",{className:"fp-header",children:[nt("span",{className:"fp-title",children:((w=Ze[m.defId])==null?void 0:w.displayName)??m.defId}),nt("div",{className:"fp-header-right",children:[nt("span",{className:"fp-tier",children:m.nextCost!=null?`LV ${m.tier+1}`:"MAX"}),nt("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),m.nextCost!=null?nt("div",{className:"fp-stats-grid",children:[nt("span",{className:"fp-stat-label",children:"Range"}),nt("span",{className:"fp-stat-cur",children:m.range.toFixed(1)}),nt("span",{className:"fp-stat-arrow",children:"→"}),nt("span",{className:"fp-stat-next",children:m.nextRange.toFixed(1)}),nt("span",{className:"fp-stat-label",children:"Damage"}),nt("span",{className:"fp-stat-cur",children:Math.round(m.damage)}),nt("span",{className:"fp-stat-arrow",children:"→"}),nt("span",{className:"fp-stat-next",children:Math.round(m.nextDamage)})]}):nt("div",{className:"fp-stats-grid is-max",children:[nt("span",{className:"fp-stat-label",children:"Range"}),nt("span",{className:"fp-stat-cur",children:m.range.toFixed(1)}),nt("span",{className:"fp-stat-label",children:"Damage"}),nt("span",{className:"fp-stat-cur",children:Math.round(m.damage)})]}),nt("button",{type:"button",className:"fp-target",onClick:()=>g(),children:["Target: ",nt("strong",{children:m.targeting})]}),nt("div",{className:"fp-buttons",children:[m.nextCost!=null?nt("button",{type:"button",className:`upgrade ${e.gold>=m.nextCost?"can":"cant"}`,onMouseEnter:()=>_(!0),onMouseLeave:()=>_(!1),onClick:()=>h(),children:["Upgrade (",m.nextCost,"g)"]}):nt("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),nt("button",{type:"button",className:"sell",onClick:()=>d(),children:["Sell (+",m.refund,"g)"]})]})]}),nt("div",{className:"fp-arrow"})]}),!m&&!M&&x&&T&&nt(wi,{children:[nt("div",{className:"fp-card",children:[nt("div",{className:"fp-header",children:[nt("span",{className:"fp-title",children:"Build Tower"}),nt("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]}),nt("div",{className:"fp-build-grid",children:S.map((P,L)=>{const F=e.gold>=P.cost,X=x.target.kind==="tower"&&x.target.defId===P.id;return nt("button",{type:"button",className:`fp-tower-opt ${X?"selected":""} ${F?"":"unaffordable"}`,onClick:()=>r(P.id),children:[nt("span",{className:"hotkey-badge",children:L+1}),nt("span",{className:"fp-opt-top",children:[nt("span",{className:"tower-swatch",style:{color:ho(P.color),backgroundColor:ho(P.color)}}),nt("span",{children:P.displayName})]}),nt("span",{className:"fp-opt-cost",children:[P.cost,"g"]})]},P.id)})}),nt("div",{className:"fp-section-label",children:"Buildings"}),nt("div",{className:"fp-build-grid",children:E.map((P,L)=>{const F=e.gold>=P.cost,X=x.target.kind==="building"&&x.target.defId===P.id;return nt("button",{type:"button",className:`fp-tower-opt ${X?"selected":""} ${F?"":"unaffordable"}`,onClick:()=>o(P.id),children:[nt("span",{className:"hotkey-badge",children:S.length+L+1}),nt("span",{className:"fp-opt-top",children:[nt("span",{className:"tower-swatch",style:{color:ho(P.color),backgroundColor:ho(P.color)}}),nt("span",{children:P.displayName})]}),nt("span",{className:"fp-opt-cost",children:[P.cost,"g"]})]},P.id)})}),nt("div",{className:"fp-buttons",children:nt("button",{type:"button",className:`confirm-build ${y?"can":"cant"}`,disabled:!y,onClick:()=>a(),children:y?`Build ${T.displayName} (${T.cost}g)`:`Need ${T.cost}g`})})]}),nt("div",{className:"fp-arrow"})]}),M&&!m&&!x&&nt(wi,{children:[nt("div",{className:"fp-card",children:[nt("div",{className:"fp-header",children:[nt("span",{className:"fp-title",children:((C=qe[M.defId])==null?void 0:C.displayName)??M.defId}),nt("div",{className:"fp-header-right",children:[nt("span",{className:"fp-tier",children:M.nextCost!=null?`LV ${M.tier+1}`:"MAX"}),nt("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),nt("div",{className:"fp-stats-grid",children:[nt("span",{className:"fp-stat-label",children:"Garrison"}),nt("span",{className:"fp-stat-cur",children:[M.npcAlive," / ",M.npcMax]})]}),nt("div",{className:"fp-buttons",children:[M.nextCost!=null?nt("button",{type:"button",className:`upgrade ${e.gold>=M.nextCost?"can":"cant"}`,onClick:()=>u(),children:["Upgrade (",M.nextCost,"g)"]}):nt("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),nt("button",{type:"button",className:"sell",onClick:()=>f(),children:["Sell (+",M.refund,"g)"]})]})]}),nt("div",{className:"fp-arrow"})]})]}),nt("button",{id:"privacylink",type:"button",onClick:()=>t(!0),children:"Privacy"}),i&&nt("div",{id:"privacy-overlay",onClick:()=>t(!1),children:nt("div",{className:"privacy-card",role:"dialog","aria-modal":"true","aria-label":"Privacy Policy",onClick:P=>P.stopPropagation(),children:[nt("div",{className:"privacy-header",children:[nt("span",{className:"privacy-title",children:"Privacy Policy"}),nt("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>t(!1),children:"✕"})]}),nt("div",{className:"privacy-body",children:[nt("h3",{children:"1. General Information & Controller"}),nt("p",{children:"Protecting your personal data is a top priority for us. This browser game is a purely private hobby project with no commercial intent. The operator does not actively collect any personal data such as names or email addresses."}),nt("p",{children:["Responsible for this website: Chrizz",nt("br",{}),"Email: ",nt("a",{href:"mailto:trsatoshi@gmail.com",children:"trsatoshi@gmail.com"})]}),nt("h3",{children:"2. Hosting (Vercel)"}),nt("p",{children:"This website is hosted via the service provider Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA)."}),nt("p",{children:"When you access this game, Vercel's web server automatically collects technically necessary connection data (server log files), including your IP address, the time of access, and information about your browser and operating system. This processing is technically required to deliver the game to you safely and reliably (legal basis: Art. 6(1)(f) GDPR – legitimate interest in the secure provision of the website)."}),nt("p",{children:["Vercel also processes data in the USA and is certified under the EU-US Data Privacy Framework, ensuring an adequate level of data protection. Further information can be found in the"," ",nt("a",{href:"https://vercel.com/legal/privacy-policy",target:"_blank",rel:"noopener noreferrer",children:"Vercel Privacy Policy"}),"."]}),nt("h3",{children:"3. Web Analytics (Vercel Web Analytics)"}),nt("p",{children:"To understand how often the game is accessed and on which devices it is played, this website uses Vercel Web Analytics (provided by Vercel Inc.)."}),nt("p",{children:["Vercel Web Analytics does not use cookies and does not store persistent identifiers on your device. Instead, an anonymous hash is generated from the technical data of your request (such as IP address and browser information), which is automatically discarded after 24 hours. As a result, visitors cannot be recognized or tracked across multiple days or across different websites. Only aggregated, anonymous statistics are collected (e.g., page views, approximate location at the country level, device type, and browser). This processing is based on our legitimate interest in the statistical analysis and improvement of this hobby project (Art. 6(1)(f) GDPR). More details can be found in the"," ",nt("a",{href:"https://vercel.com/legal/privacy-policy#web-analytics",target:"_blank",rel:"noopener noreferrer",children:"Vercel Analytics Privacy Documentation"}),"."]}),nt("h3",{children:"4. Local Storage"}),nt("p",{children:"If game progress or settings are saved, this happens exclusively locally in your own browser (Local Storage). This data never leaves your device and cannot be viewed by us."}),nt("h3",{children:"5. Your Rights"}),nt("p",{children:["In principle, you have the right to access, rectification, erasure, restriction of processing, data portability, withdrawal of consent, and objection. If you believe that the processing of your data violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna,"," ",nt("a",{href:"mailto:dsb@dsb.gv.at",children:"dsb@dsb.gv.at"}),")."]})]})]})}),e.gameOver&&nt("div",{id:"gameover",children:nt("div",{className:"gameover-card",children:[nt("div",{className:"gameover-title",children:"Defeat"}),nt("div",{className:"gameover-sub",children:["Your shrine fell on Wave ",e.waveIndex]}),nt("button",{id:"restart",type:"button",onClick:()=>p(),children:"Play Again"})]})})]})}const Ka="plain-01";function gy(){let i=new URLSearchParams(window.location.search).get("seed");if((i==null||i==="")&&(i=window.location.hash.replace(/^#\/?/,"")),!i)return{};if(/^\d+$/.test(i))return{seed:Number(i)>>>0,label:i};let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return{seed:t>>>0,label:i}}async function _y(){const i=document.createElement("canvas");document.getElementById("app").appendChild(i);const t=ip(),e=t.comps.Tower,n=gy();let s=Vl(Ka,{gold:200,lives:20,seed:n.seed});const r=new ay(i);await r.start(Ka,t,s);let o=null,a=null,c=null,l=null,h=null,d="cannon";function u(){const v=Ze[d];if(v&&s.gold>=v.cost)return v.id;const b=Object.values(Ze).find(S=>s.gold>=S.cost);return b?b.id:"cannon"}function f(){o=null,a=null,c=null,l=null,h=null,r.clearPlacement(),r.clearSelected(),r.clearHover(),ie.getState().setSelected(null),ie.getState().setSelectedBuilding(null),ie.getState().setBuildMenu(null)}const g={onStartWave:()=>{s.betweenWaves&&(Wl(s),_(),p())},onSelectBuildTower:v=>{!h||!Ze[v]||(d=v,h={...h,target:{kind:"tower",defId:v}},ie.getState().setBuildMenu(h),r.setPlacement(h.target),r.setSelectedTile(h.col,h.row,Ze[v].range))},onSelectBuildBuilding:v=>{if(!h||!qe[v])return;h={...h,target:{kind:"building",defId:v}},ie.getState().setBuildMenu(h),r.setPlacement(h.target);const b=Fs(v,0).leashRange;r.setSelectedTile(h.col,h.row,b,b<=0)},onConfirmBuild:()=>{if(!h)return;const{col:v,row:b,target:S}=h,E=S.kind==="tower"?Hf(t,s,v,b,S.defId):Wf(t,s,v,b,S.defId);if(!E.ok){ie.getState().setMessage(Ja(E.reason));return}S.kind==="tower"&&(d=S.defId);const T=S.kind==="tower"?Ze[S.defId].displayName:qe[S.defId].displayName;f(),ie.getState().setMessage(`${T} built.`)},onCloseFloat:()=>{f(),ie.getState().setMessage("")},onSpeed:v=>sp(v),onRestart:M,onUpgrade:()=>{if(o){const v=Gf(t,s,o);if(!v.ok)ie.getState().setMessage(Ja(v.reason));else{_();const b=o.get(e);a&&r.spawnLevelPop(a.col,a.row),ie.getState().setMessage(`Upgraded to Lv ${b.tier+1}!`)}}},onSell:()=>{o&&(Vf(t,s,o),f(),ie.getState().setMessage("Tower sold."))},onUpgradeBuilding:()=>{if(c){const v=Xf(t,s,c);if(!v.ok)ie.getState().setMessage(Ja(v.reason));else{p();const b=c.get(t.comps.Building);l&&r.spawnLevelPop(l.col,l.row),ie.getState().setMessage(`Upgraded to Lv ${b.tier+1}!`)}}},onSellBuilding:()=>{c&&(Yf(t,s,c),f(),ie.getState().setMessage("Building sold."))},onCycleTarget:()=>{o&&(kf(t,o),_())},onUpgradeHover:v=>{var b;if(a&&o){const S=o.get(e),E=(b=ie.getState().selected)==null?void 0:b.nextRange;r.setSelectedTile(a.col,a.row,v&&E!=null?E:S.range)}}};function _(){var P,L,F;if(!o||!o.has(e))return;const v=o.get(e),b=Ze[v.defId],S=(P=b.upgradeTiers)==null?void 0:P[v.tier],E=S?S.cost:null,T=S?v.range*S.rangeMultiplier:null,y=S?v.damage*S.damageMultiplier:null;let w=b.cost;for(let X=0;X<v.tier;X++)w+=((F=(L=b.upgradeTiers)==null?void 0:L[X])==null?void 0:F.cost)??0;const C=Math.floor(w*(s.betweenWaves?1:.7));ie.getState().setSelected({defId:v.defId,tier:v.tier,targeting:v.targeting??"first",range:v.range,damage:v.damage,nextCost:E,nextRange:T,nextDamage:y,refund:C}),a&&r.setSelectedTile(a.col,a.row,v.range)}function p(){if(!c||!c.has(t.comps.Building))return;const v=c.get(t.comps.Building),b=qe[v.defId];if(!b)return;let S=0;for(const y of v.npcIds){const w=t.world.getEntity(y);w&&!w.has(t.comps.Dead)&&S++}const E=b.upgradeTiers[v.tier],T=Math.floor(v.totalInvested*(s.betweenWaves?1:.7));if(ie.getState().setSelectedBuilding({defId:v.defId,tier:v.tier,npcAlive:S,npcMax:Ci(v.defId,v.tier).garrisonSize,nextCost:E?E.cost:null,refund:T}),l){const y=Fs(v.defId,v.tier).leashRange;r.setSelectedTile(l.col,l.row,y,y<=0)}}ie.getState().bindHandlers(g),Tf(nt(my,{}),document.getElementById("hud")),n.label!=null&&ie.getState().setMessage(`Seed: ${n.label}`),r.camera.onHover=v=>{h||r.setHover(v.clientX,v.clientY)};function m(v){v.onWaveCleared=()=>{const b=Lf(v);v.gold+=b,v.onGoldChange(v.gold),_(),ie.getState().setMessage(`Wave ${v.waveIndex} cleared! +${b}g bonus.`)}}m(s),r.camera.onTap=v=>{var C;const b=r.camera.pickGrid(v.clientX,v.clientY);if(!b){f();return}const S=Math.floor(b.x),E=Math.floor(b.y),T=Xo(t,S,E);if(T){h=null,ie.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),c=null,l=null,ie.getState().setSelectedBuilding(null),o=T,a={col:S,row:E};const P=T.get(e);_(),ie.getState().setMessage(`${((C=Ze[P.defId])==null?void 0:C.displayName)??P.defId} (Lv ${P.tier+1}) selected.`);return}const y=id(t,S,E);if(y){h=null,ie.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),o=null,a=null,ie.getState().setSelected(null),c=y,l={col:S,row:E},p();const P=y.get(t.comps.Building),L=qe[P.defId];ie.getState().setMessage(`${(L==null?void 0:L.displayName)??P.defId} (Lv ${P.tier+1}) selected.`);return}if(cl(t,s,S,E)){if(h&&h.col===S&&h.row===E){f(),ie.getState().setMessage("");return}o=null,a=null,c=null,l=null,ie.getState().setSelected(null),ie.getState().setSelectedBuilding(null);const P=u();h={col:S,row:E,target:{kind:"tower",defId:P}},ie.getState().setBuildMenu(h),r.setPlacement(h.target),r.setHover(v.clientX,v.clientY),r.setSelectedTile(S,E,Ze[P].range),ie.getState().setMessage("");return}const w=!!(o||h);f(),ie.getState().setMessage(w?"":"Cannot build there."),r.setHover(v.clientX,v.clientY)};function M(){ad(),t.world.clear(),s=Vl(Ka,{gold:200,lives:20,seed:n.seed}),r.setContext(s),m(s),d="cannon",f(),ie.getState().setMessage(""),ie.getState().setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,!1),ql(t,s,()=>r.renderFrame())}ql(t,s,()=>r.renderFrame());const x=()=>{const v=ie.getState(),b=s.lives<=0;(v.gold!==s.gold||v.lives!==s.lives||v.waveIndex!==s.waveIndex||v.betweenWaves!==s.betweenWaves||v.gameOver!==b)&&v.setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,b),requestAnimationFrame(x)};x(),window.tdg={ctx:s,sim:t,game:r,startWave:Wl,getCtx:()=>s,useUI:ie}}_y();function Ja(i){switch(i){case"not-enough-gold":return"Not enough gold.";case"invalid-tile":return"Cannot build there.";case"occupied":return"Tile occupied.";case"max-tier":return"Already at max tier.";case"unknown-building":return"Unknown building.";case"no-adjacent-path":return"Guard posts need a free path tile next to them.";default:return""}}
