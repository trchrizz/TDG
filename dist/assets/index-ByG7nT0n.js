var Ud=Object.defineProperty;var Nd=(i,t,e)=>t in i?Ud(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Y=(i,t,e)=>Nd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();var ve,gu,_i,Da,xo,_u,ro,vu,Fc,Ua,Do=Symbol.for("pv"),Mo={},yo=[],Fd=/^m(i|n|o|s|text|space)$/,Oc=Array.isArray,xu=yo.slice,Wi=Object.assign;function zi(i){i&&i.parentNode&&i.remove()}function oo(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Do,__v:s||++gu,__i:-1,__u:0};return!s&&ve.vnode&&ve.vnode(r),r}function Xi(i){return i.children}function ao(i,t){this.props=i,this.context=t,this.__g=0}function yi(i,t){if(t==null)return i.__&&yi(i.__,i.__i+1);for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;return typeof i.type!="function"||i.props.__P?null:yi(i)}function Od(i){var t,e=i.__v,n=e.__e,s=[],r=[],o=i.__P;o&&((t=Wi({constructor:Do},e)).__v=e.__v+1,ve.vnode&&ve.vnode(t),Bc(o,t,e,i.__n,o.namespaceURI,32&e.__u?[n]:null,s,n||yi(e),32&e.__u,r),t.__v=e.__v,t.__.__k[t.__i]=t,Eu(s,t,r),e.__=e.__e=null,t.__e!=n&&Mu(t))}function Mu(i){if((i=i.__)&&i.__c&&!i.props.__P)return i.__e=null,i.__k.some(function(t){return t&&(i.__e=t.__e)}),Mu(i)}function xl(i){(8&i.__g||(i.__g|=8,_i.push(i),xo++))&&Da==ve.debounceRendering||((Da=ve.debounceRendering)||queueMicrotask)(yu)}function yu(){try{for(var i,t=1;_i.length;)_i.length>t&&_i.sort(_u),i=_i.shift(),t=_i.length,8&i.__g&&Od(i)}finally{(xo=_i.length)&&(Da||queueMicrotask)(yu)}}function wu(i,t,e,n,s,r,o,a,c,l,h){var p,d,f,g,_,m,u=n.__k||yo,x=t.length;for(c=Bd(e,t,u,c,x),p=0;p<x;p++)(f=e.__k[p])!=null&&(d=~f.__i&&u[f.__i]||Mo,f.__i=p,m=Bc(i,f,d,s,r,o,a,c,l,h),g=f.__e,(d.ref!=f.ref||8&d.__u)&&(d.ref&&zc(d.ref,null,f,d),f.ref&&h.push(f.ref,f.__c||g,f)),_=_||g,4&f.__u?(c=Su(f,c,i,!d.__v),d.__e&&(d.__e=null)):typeof f.type=="function"&&m!==void 0?c=m:g&&(c=g.nextSibling),f.__u&=-21);return e.__e=_,c}function Bd(i,t,e,n,s){var r,o,a,c,l,h,p,d,f,g=e.length,_=g,m=0,u=0,x=i.__k=Array(s);for(r=0;r<s;r++)(o=t[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=x[r]=oo(null,o):Oc(o)?o=x[r]=oo(Xi,{children:o}):o.constructor===Do&&o.__b?o=x[r]=oo(o.type,o.props,o.key,o.ref,o.__v):x[r]=o,c=r+m,o.__=i,o.__b=i.__b+1,a=null,~(l=o.__i=zd(o,e,c,_))&&(_--,(a=e[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?m--:l==c+1?m++:l!=c&&(l>c?m--:m++,u=1)):(~l||(s>g?m--:s<g&&m++),typeof o.type!="function"&&(o.__u|=4))):x[r]=null;if(u){for(h=[],p=[],r=0;r<s;r++)if((o=x[r])&&16&o.__u){for(m=0,d=h.length;m<d;)h[f=m+d>>1]<o.__i?m=f+1:d=f;h[m]=o.__i,p[r]=m+1}for(m=h.length;r--;)p[r]&&(p[r]==m?m--:x[r].__u|=4)}if(_)for(r=0;r<g;r++)!(a=e[r])||2&a.__u||(a.__e==n&&(n=yi(a)),kc(a,a));return n}function Su(i,t,e,n){var s,r,o,a;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)s[r]&&(s[r].__=i,t=Su(s[r],t,e,!1));return t}for(t&&!t.parentNode&&(t=yi(i))&&!t.parentNode&&(t=null),o=i.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(o!=a&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function zd(i,t,e,n){var s,r=i.key,o=i.type,a=t[e],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return e;if(n>(c?1:0)){for(s=e-1;s>=0;s--)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=e+1;s<t.length;s++)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function Ml(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function wr(i,t,e,n,s){var r,o;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||Ml(i.style,t);if(e)for(t in e)n&&e[t]==n[t]||Ml(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),typeof n!="function"&&(n=null),(i.__e||(i.__e={}))[t]=e,e&&n||(o=Ua[t]||(Ua[t]=kd(t)),(i.__a||(i.__a={}))[t]=Fc,r=t!=(t=t.replace(vu,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,o,r):i.removeEventListener(t,o,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function kd(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[ro]==null)t[ro]=Fc++;else if(t[ro]<this.__a[i])return;return e(ve.event?ve.event(t):t)}}}function Bc(i,t,e,n,s,r,o,a,c,l){var h,p,d,f,g,_,m,u,x,M,v,T,S,b,R,y,w,C,U=t.type;if(t.constructor!==Do)return null;128&e.__u&&(c=32&e.__u,h=e.__c.__z)&&(t.__u|=c,p=r=[],h.nodeType==8?a=co(h,r):r.push(h),a=r[0]||a),(h=ve.__b)&&h(t);t:if(typeof U=="function"){d=o.length;try{if(u=t.props,x=(h=U.prototype)&&h.render,M=(h=U.contextType)&&n[h.__c],v=h?M?M.props.value:h.__:n,(f=e.__c)?(t.__c=f,2&f.__g&&(f.__g|=1)):(x?t.__c=f=new U(u,v):(t.__c=f=new ao(u,v),f.constructor=U,f.render=Gd),M&&M.sub(f),f.state||(f.state={}),f.__n=n,f.__g|=8,f.__h=[],f.__k=[]),x&&(f.__s||(f.__s=f.state),U.getDerivedStateFromProps&&(f.__s==f.state&&(f.__s=Wi({},f.__s)),Wi(f.__s,U.getDerivedStateFromProps(u,f.__s)))),g=f.props,_=f.state,f.__v=t,e.__c){if(u!==g&&x&&!U.getDerivedStateFromProps&&f.componentWillReceiveProps&&f.componentWillReceiveProps(u,v),t.__v==e.__v&&!(8&f.__g)||!(4&f.__g)&&f.shouldComponentUpdate&&f.shouldComponentUpdate(u,f.__s,v)===!1){t.__v!=e.__v&&(f.props=u,f.state=f.__s,f.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(F){F&&(F.__=t)}),yo.push.apply(f.__h,f.__k),f.__k=[],f.__h.length&&o.push(f),a=yi(e);break t}f.componentWillUpdate&&f.componentWillUpdate(u,f.__s,v),x&&f.componentDidUpdate&&f.__h.push(function(){f.componentDidUpdate(g,_,m)})}else x&&!U.getDerivedStateFromProps&&f.componentWillMount&&f.componentWillMount(),x&&f.componentDidMount&&f.__h.push(f.componentDidMount);f.context=v,f.props=u,f.__P=i,f.__g&=-5,T=ve.__r,S=x?25:0;do f.__g&=-9,T&&T(t),h=f.render(f.props,f.state=f.__s,f.context);while(8&f.__g&&++S<25);x&&(yo.push.apply(f.__h,f.__k),f.__k=[]),f.state=f.__s,f.getChildContext&&(n=Wi({},n,f.getChildContext())),x&&e.__c&&f.getSnapshotBeforeUpdate&&(m=f.getSnapshotBeforeUpdate(g,_)),b=h&&h.type===Xi&&h.key==null?h.props.children:h,u.__P&&(h=a,s=(i=u.__P).namespaceURI,c=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(F){F&&kc(F,F)}),e.__k=null),a=e.__k?yi(e,0):null),a=wu(i,Oc(b)?b:[b],t,e,n,s,r,o,a,c,l),u.__P&&(t.__e=null,a=h),t.__u&=-161,p&&p.some(zi),f.__h.length&&o.push(f),1&f.__g&&(f.__g&=-4)}catch(F){if(o.length=d,t.__v=null,c||r)if(F&&F.then){if(t.__u|=128|c,r){for(~(w=r.indexOf(a||void 0))||(w=r.length);(C=r[w-1])&&C.nodeType==8;)w--;for(;w<r.length;w++)if(C=r[w])if(r[w]=null,R){if(C==y)break}else{if(C.nodeType!=8)break;C.data.startsWith("$s")&&(y=co(R=C))}}if(!R){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;R=a}(h=co(R=t.__c.__z||(t.__c.__z=R)))?(t.__e=R,a=h):t.__e=a,a=a&&a.nextSibling}else r&&r.some(zi);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),F&&F.then||bu(t),ve.__e(F,t,e)}}else a=t.__e=Hd(e.__e,t,e,n,s,r,o,c,l,i);return(h=ve.diffed)&&h(t),a}function co(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function bu(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(bu))}function Eu(i,t,e){for(var n=0;n<e.length;)zc(e[n++],e[n++],e[n++]);ve.__c&&ve.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){ve.__e(r,s.__v)}})}function Hd(i,t,e,n,s,r,o,a,c,l){var h,p,d,f,g,_,m,u,x=e.props||Mo,M=t.props,v=t.type;if(v=="svg"?s="http://www.w3.org/2000/svg":v=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((g=r[h])&&(v?g.localName==v:g.nodeType==3)){i=g,r[h]=null;break}}if(!i){if(u=l.ownerDocument||document,!v)return u.createTextNode(M);i=u.createElementNS(s,v,M.is?M:l),a&&(ve.__m&&ve.__m(t,r),a=!1),r=null}if(v){if(l=v=="template"&&i.content||i,r=v=="textarea"&&M.defaultValue!=null?null:r&&xu.call(l.childNodes),!a&&r)for(x={},h=0;h<i.attributes.length;h++)x[(g=i.attributes[h]).name]=g.value;for(h in x)g=x[h],h=="dangerouslySetInnerHTML"?d=g:h=="children"||h in M||h=="value"&&"defaultValue"in M||h=="checked"&&"defaultChecked"in M||wr(i,h,null,g,s);for(h in M)g=M[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?p=g:h=="value"?_=g:h=="checked"?m=g:a&&typeof g!="function"||x[h]===g||wr(i,h,g,x[h],s);p?(a||d&&(p.__html==d.__html||p.__html==i.innerHTML)||(i.innerHTML=p.__html),t.__k=[]):(d&&(i.textContent=""),(v=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Fd.test(v))&&(s="http://www.w3.org/1999/xhtml"),wu(l,Oc(f)?f:[f],t,e,n,s,r,o,r?r[0]:e.__k&&yi(e,0),a,c),r&&r.some(zi)),a&&v!="textarea"||(h="value",v=="progress"&&_==null?i.removeAttribute(h):_==null||_===i[h]&&(v!="progress"||_)||wr(i,h,_,x[h],s),h="checked",m!=null&&m!=i[h]&&wr(i,h,m,x[h],s))}else x===M||a&&i.data==M||(i.data=M);return i}function zc(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){ve.__e(s,e)}}function kc(i,t,e){var n,s,r,o;if(ve.unmount&&ve.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||zc(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){ve.__e(a,t)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&kc(n[o],t,typeof i.type!="function"||e&&!i.props.__P);!e&&(n=i.__c)&&(n=n.__z)&&(s=co(n,r=[]))&&(n==i.__e&&r.some(zi),zi(s),zi(n)),e||zi(i.__e),i.__e=i.__c=i.__=null}function Gd(i,t,e){return this.constructor(i,e)}function Vd(i,t){var e,n,s,r;ve.__&&ve.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=oo(Xi,{children:[i]}),s=[],r=[],Bc(t,t.__k,n||Mo,Mo,t.namespaceURI,n?null:t.firstChild?xu.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),Eu(s,t.__k,r),t.__k.props.children=null}ve={__e:function(i,t,e,n){for(var s,r,o;t=t.__;)if((s=t.__c)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw xo=0,i}},gu=0,ao.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=Wi({},this.state)),typeof i=="function"&&(i=i(Wi({},e),this.props)),i&&(Wi(e,i),this.__v&&(t&&this.__k.push(t),xl(this)))},ao.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),xl(this))},ao.prototype.render=Xi,_i=[],xo=0,_u=function(i,t){return i.__v.__b-t.__v.__b},ro=Symbol(),vu=/(PointerCapture)$|Capture$/i,Fc=0,Ua={};var Wd=Symbol.for("pv"),Xd=0;function at(i,t,e,n,s,r){t||(t={});var o,a,c=t;if("ref"in c&&typeof i!="function")for(a in c={},t)a=="ref"?o=t[a]:c[a]=t[a];var l={type:i,props:c,key:e,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Wd,__v:--Xd,__i:-1,__u:0};return ve.vnode&&ve.vnode(l),l}class Yd{constructor(t,e){Y(this,"world");Y(this,"id");this.world=t,this.id=e}add(t,e){return this.world.addComponent(t,this.id,e),this}get(t){return this.world.getComponent(t,this.id)}has(t){return this.world.hasComponent(t,this.id)}delete(t){return t===void 0?this.world.removeEntity(this.id):this.world.deleteComponent(t,this.id),this}}class qd{constructor(){Y(this,"nextCompId",0);Y(this,"nextEntityId",1);Y(this,"entities",new Map);Y(this,"componentMap",new Map);Y(this,"systems",[])}defineComponent(t,e){const n=e??(()=>null),s={id:this.nextCompId++,factory:n,store:new Map};return Object.defineProperty(s,"name",{value:t,enumerable:!1}),this.componentMap.set(s.id,s),s}createEntity(){const t=this.nextEntityId++,e=new Yd(this,t);return this.entities.set(t,e),e}getEntity(t){return this.entities.get(t)}removeEntity(t){if(this.entities.delete(t))for(const e of this.componentMap.values())e.store.delete(t)}query(...t){return this.match(t)}defineSystem(t,e={}){this.systems.push({fn:t,with:e.with?[...e.with]:[],without:e.without?[...e.without]:[]})}step(t){for(const e of this.systems){const n=this.match(e.with);if(n.length>0&&e.without.length>0){let s=0;for(let r=0;r<n.length;r++){const o=n[r];this.hasAny(o.id,e.without)||(n[s++]=o)}n.length=s}e.fn(n,{dt:t})}}clear(){this.entities.clear(),this.nextEntityId=1;for(const t of this.componentMap.values())t.store.clear()}addComponent(t,e,n){if(!this.entities.has(e))return;const s=this.componentMap.get(t.id);s.store.set(e,n===void 0?s.factory():n)}getComponent(t,e){return this.componentMap.get(t.id).store.get(e)}hasComponent(t,e){return this.componentMap.get(t.id).store.has(e)}deleteComponent(t,e){this.componentMap.get(t.id).store.delete(e)}hasAny(t,e){for(let n=0;n<e.length;n++)if(e[n].store.has(t))return!0;return!1}match(t){const e=t.length;if(e===0)return[];let n=t[0];for(let o=1;o<e;o++)t[o].store.size<n.store.size&&(n=t[o]);const s=n.store;if(s.size===0)return[];const r=[];for(const o of s.keys()){let a=!0;for(let c=0;c<e;c++){const l=t[c];if(l!==n&&!l.store.has(o)){a=!1;break}}if(a){const c=this.entities.get(o);c&&r.push(c)}}return r}}function $d(){return new qd}const He={cannon:{id:"cannon",displayName:"Cannon",cost:50,range:2.5,cooldown:1.2,targeting:"first",payload:{type:"projectile",damage:12,speed:24,radius:.8},meshRecipe:"cannon",color:[.35,.55,.8],upgradeTiers:[{cost:75,rangeMultiplier:1.15,cooldownMultiplier:.9,damageMultiplier:1.4},{cost:150,rangeMultiplier:1.2,cooldownMultiplier:.85,damageMultiplier:1.6}]},sniper:{id:"sniper",displayName:"Sniper",cost:90,range:4.5,cooldown:2.2,targeting:"strongest",payload:{type:"projectile",damage:40,radius:0,speed:40},meshRecipe:"sniper",color:[.75,.3,.4],upgradeTiers:[{cost:120,rangeMultiplier:1.2,cooldownMultiplier:.92,damageMultiplier:1.5},{cost:260,rangeMultiplier:1.25,cooldownMultiplier:.9,damageMultiplier:1.8}]},splash:{id:"splash",displayName:"Bomber",cost:80,range:2.8,cooldown:1.8,targeting:"closest",payload:{type:"aoe",damage:8,radius:1.6,speed:18},meshRecipe:"bomber",color:[.8,.7,.3],upgradeTiers:[{cost:100,rangeMultiplier:1.1,cooldownMultiplier:.9,damageMultiplier:1.3},{cost:200,rangeMultiplier:1.15,cooldownMultiplier:.88,damageMultiplier:1.6}]},frost:{id:"frost",displayName:"Frost",cost:70,range:2.2,cooldown:1,targeting:"closest",payload:{type:"projectile",damage:3,speed:28,status:{type:"slow",factor:.5,duration:1.5}},meshRecipe:"frost",color:[.4,.75,.85],upgradeTiers:[{cost:90,rangeMultiplier:1.1,cooldownMultiplier:.85,damageMultiplier:1.2},{cost:180,rangeMultiplier:1.15,cooldownMultiplier:.8,damageMultiplier:1.4}]}},Na={grunt:{id:"grunt",displayName:"Grunt",reward:5,health:20,speed:2.2,damage:1,meshRecipe:"grunt",color:[.75,.35,.35]},runner:{id:"runner",displayName:"Runner",reward:7,health:12,speed:4.2,damage:1,meshRecipe:"runner",color:[.85,.6,.25]},tank:{id:"tank",displayName:"Tank",reward:18,health:90,speed:1.4,damage:3,statusResistance:.5,meshRecipe:"tank",color:[.45,.6,.4]},boss:{id:"boss",displayName:"Boss",reward:60,health:600,speed:1.2,damage:10,meshRecipe:"boss",color:[.6,.25,.7]}},Tu={"plain-01":{id:"plain-01",displayName:"Open Fields",width:16,height:12,tiles:new Array(16*12).fill(0).map((i,t)=>{const e=t%16,n=Math.floor(t/16);return e===2&&n<=3||e===13&&n>=3&&n<=8||n===3&&e>=2&&e<=13||n===8&&e>=0&&e<=13?1:0}),waypoints:[2,50,61,141,128],startWave:{groups:[{defId:"grunt",count:8,spacing:.8},{defId:"runner",count:4,spacing:.5}]}}},Qt=$d();function Au(i,t){var a;const e=He[i];if(!e)throw new Error(`Unknown tower def: ${i}`);let n=e.range,s=e.cooldown,r=e.payload.damage;for(let c=0;c<t;c++){const l=(a=e.upgradeTiers)==null?void 0:a[c];if(!l)break;n*=l.rangeMultiplier,s*=l.cooldownMultiplier,r*=l.damageMultiplier}const o=e.payload;return{range:n,cooldown:s,damage:r,kind:o.type,projectileSpeed:o.speed??0,splashRadius:o.radius??0,status:o.status?o.status.type==="burn"?{kind:"burn",factor:0,damagePerSecond:o.status.damagePerSecond,duration:o.status.duration}:{kind:"slow",factor:o.status.factor,damagePerSecond:0,duration:o.status.duration}:void 0}}const oe=Qt.defineComponent("Position"),ai=Qt.defineComponent("Velocity"),an=Qt.defineComponent("Health"),Ue=Qt.defineComponent("Enemy"),Qe=Qt.defineComponent("Status"),Ee=Qt.defineComponent("Tower"),hr=Qt.defineComponent("Projectile"),Un=Qt.defineComponent("Movable"),We=Qt.defineComponent("Dead");Qt.defineComponent("SpawnPoint");Qt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(oe),s=e.get(ai);n.x+=s.dx*t,n.y+=s.dy*t}},{with:[oe,ai]});Qt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(Ee);n.cooldownTimer>0&&(n.cooldownTimer=Math.max(0,n.cooldownTimer-t)),n.recoil>0&&(n.recoil=Math.max(0,n.recoil-t*6))}},{with:[Ee]});Qt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(Qe);n.remaining-=t,n.kind==="burn"&&n.damagePerSecond>0&&(e.get(an).current-=n.damagePerSecond*t),n.remaining<=0&&e.delete(Qe)}},{with:[Qe,an],without:[We]});function Zd(){Qt.clear()}let Fa=null;function Oa(i){Fa=i}function pn(){if(!Fa)throw new Error("Sim context not set. Call setContext before stepping.");return Fa}Qt.defineSystem((i,{dt:t})=>{const e=pn(),n=e.map.waypoints,s=n.length-1;for(const r of i){const o=r.get(oe),a=r.get(ai),c=r.get(Ue);let l=c.speed;if(r.has(Qe)){const p=r.get(Qe);p.kind==="slow"&&p.remaining>0&&(l*=Math.max(.1,1-p.factor))}let h=l*t;for(;h>0&&c.waypointIndex<=s;){const p=n[c.waypointIndex],d=e.tileCenterX[p],f=e.tileCenterY[p],g=d-o.x,_=f-o.y,m=Math.hypot(g,_);if(m<=Math.max(.06,h)){if(o.x=d,o.y=f,h-=m,c.waypointIndex++,c.waypointIndex>s){a.dx=0,a.dy=0,e.lives=Math.max(0,e.lives-c.damage),e.onLivesChange(e.lives),e.onEnemyReachesEnd(),r.add(We,null);break}}else{a.dx=g/m*l,a.dy=_/m*l;break}}}},{with:[oe,ai,Ue,Un],without:[We]});class jd{constructor(t=4){Y(this,"cellSize");Y(this,"cellW");Y(this,"cellH");Y(this,"map",new Map);Y(this,"_px",new Float32Array(0));Y(this,"_py",new Float32Array(0));this.cellSize=t,this.cellW=0,this.cellH=0}resize(t,e){const n=Math.max(1,Math.ceil(t/this.cellSize)),s=Math.max(1,Math.ceil(e/this.cellSize));n!==this.cellW||s!==this.cellH?(this.cellW=n,this.cellH=s,this.map.clear()):this.clear()}key(t,e){return e*this.cellW+t}clampCell(t,e){return t=Math.max(0,Math.min(this.cellW-1,t)),e=Math.max(0,Math.min(this.cellH-1,e)),{cx:t,cy:e}}insert(t,e,n){const{cx:s,cy:r}=this.clampCell(Math.floor(e/this.cellSize),Math.floor(n/this.cellSize));let o=this.map.get(this.key(s,r));o||(o=new Set,this.map.set(this.key(s,r),o)),o.add(t)}clear(){for(const t of this.map.values())t.clear()}query(t,e,n,s){s.length=0;const r=Math.max(0,Math.floor((t-n)/this.cellSize)),o=Math.min(this.cellW-1,Math.floor((t+n)/this.cellSize)),a=Math.max(0,Math.floor((e-n)/this.cellSize)),c=Math.min(this.cellH-1,Math.floor((e+n)/this.cellSize)),l=n*n;for(let p=a;p<=c;p++)for(let d=r;d<=o;d++){const f=this.map.get(this.key(d,p));if(f)for(const g of f)s.push(g)}let h=s.length;for(let p=0;p<h;p++){const d=this._px[s[p]]-t,f=this._py[s[p]]-e;d*d+f*f>l&&(s[p]=s[--h],p--)}s.length=h}setPositions(t,e){this._px=t,this._py=e}}const or=new jd(4);let ki=new Float32Array(4096),ur=new Float32Array(4096);const Sr=[];function Kd(i){if(i<ki.length)return;let t=ki.length*2;for(;t<=i;)t*=2;const e=new Float32Array(t),n=new Float32Array(t);e.set(ki),n.set(ur),ki=e,ur=n}Qt.defineSystem(()=>{const i=pn();or.resize(i.width,i.height);for(const t of Qt.query(oe,Ue)){if(t.has(We))continue;const e=t.get(oe);Kd(t.id),ki[t.id]=e.x,ur[t.id]=e.y,or.insert(t.id,e.x,e.y)}or.setPositions(ki,ur)},{});Qt.defineSystem(i=>{const t=pn(),e=t.map.waypoints;or.setPositions(ki,ur);for(const n of i){const s=n.get(Ee),r=n.get(oe),o=s.range*s.range;if(s.targetId!=null){const l=Qt.getEntity(s.targetId);if(l&&l.has(Ue)&&l.has(oe)&&!l.has(We)){const h=l.get(oe),p=h.x-r.x,d=h.y-r.y;if(p*p+d*d<=o)continue}}Sr.length=0,or.query(r.x,r.y,s.range,Sr);let a=null,c=1/0;for(let l=0;l<Sr.length;l++){const h=Qt.getEntity(Sr[l]);if(!h||!h.has(Ue)||h.has(We))continue;const p=h.get(Ue),d=h.get(oe),f=d.x-r.x,g=d.y-r.y,_=f*f+g*g;if(_>o)continue;let m;switch(s.targeting){case"closest":m=_;break;case"strongest":m=-h.get(an).current;break;case"last":{const u=e[Math.min(p.waypointIndex,e.length-1)],x=Math.hypot(t.tileCenterX[u]-d.x,t.tileCenterY[u]-d.y);m=p.waypointIndex-x*.01;break}case"first":default:{const u=e[Math.min(p.waypointIndex,e.length-1)],x=Math.hypot(t.tileCenterX[u]-d.x,t.tileCenterY[u]-d.y);m=-p.waypointIndex+x*.01;break}}m<c&&(c=m,a=h.id)}s.targetId=a}},{with:[oe,Ee]});Qt.defineSystem(i=>{for(const t of i){const e=t.get(Ee);if(e.cooldownTimer>0||e.targetId==null)continue;const n=Qt.getEntity(e.targetId);if(!n||!n.has(Ue)||n.has(We)){e.targetId=null;continue}const s=t.get(oe),r=n.get(oe);let o=r.x-s.x,a=r.y-s.y;const c=Math.hypot(o,a)||1;if(o/=c,a/=c,e.recoil=1,e.kind==="beam"){Jd(n,e.damage,e.status),e.cooldownTimer=e.cooldown;continue}const l=Qt.createEntity();l.add(oe,{x:s.x,y:s.y}),l.add(ai,{dx:o*e.projectileSpeed,dy:a*e.projectileSpeed}),l.add(hr,{targetId:e.targetId,targetX:r.x,targetY:r.y,speed:e.projectileSpeed,damage:e.damage,radius:e.splashRadius,kind:e.kind,visual:e.defId==="cannon"?"shell":e.defId==="splash"?"bomb":e.defId==="sniper"?"bullet":e.defId==="frost"?"frost":e.kind==="aoe"?"bomb":"shell",tracer:e.defId==="sniper"||e.defId==="frost",status:e.status}),l.add(Un,null),e.cooldownTimer=e.cooldown}},{with:[Ee,Un]});function Jd(i,t,e){if(!i||!i.has(an)||i.has(We)||(i.get(an).current-=t,!e))return;const n=i.has(Ue)?i.get(Ue).statusResistance:0,s=Math.max(0,e.factor*(1-n)),r=e.kind==="burn"?e.damagePerSecond:0;if(i.has(Qe)){const o=i.get(Qe);if(o.remaining>0&&o.kind===e.kind){o.factor=Math.max(o.factor,s),o.damagePerSecond=Math.max(o.damagePerSecond,r),o.remaining=Math.max(o.remaining,e.duration);return}}i.add(Qe,{kind:e.kind,factor:s,damagePerSecond:r,remaining:e.duration})}Qt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(hr),s=e.get(oe),r=n.targetId!=null?Qt.getEntity(n.targetId):null;if(r&&r.has(Ue)&&r.has(oe)&&!r.has(We)){const p=r.get(oe);n.targetX=p.x,n.targetY=p.y}if(n.targetX==null||n.targetY==null){e.delete();continue}const o=n.targetX-s.x,a=n.targetY-s.y,c=Math.hypot(o,a),l=Math.max(.4,n.speed*t);if(c<=l){Qd(n,{x:n.targetX,y:n.targetY}),e.delete();continue}const h=e.get(ai);h.dx=o/c*n.speed,h.dy=a/c*n.speed}},{with:[oe,ai,hr,Un]});function Qd(i,t){if(i.kind==="aoe"&&i.radius>0){const e=i.radius*i.radius;for(const n of Qt.query(Ue,an,Un)){if(n.has(We))continue;const s=n.get(oe),r=s.x-t.x,o=s.y-t.y;r*r+o*o<=e&&(n.get(an).current-=i.damage,yl(n,i.status))}}else{const e=i.targetId!=null?Qt.getEntity(i.targetId):null;e&&e.has(an)&&!e.has(We)&&(e.get(an).current-=i.damage,yl(e,i.status))}}function yl(i,t){if(!t)return;const e=i.has(Ue)?i.get(Ue).statusResistance:0,n=Math.max(0,t.factor*(1-e)),s=t.kind==="burn"?t.damagePerSecond:0;if(i.has(Qe)){const r=i.get(Qe);if(r.remaining>0&&r.kind===t.kind){r.factor=Math.max(r.factor,n),r.damagePerSecond=Math.max(r.damagePerSecond,s),r.remaining=Math.max(r.remaining,t.duration);return}}i.add(Qe,{kind:t.kind,factor:n,damagePerSecond:s,remaining:t.duration})}Qt.defineSystem((i,{dt:t})=>{const e=pn();if(e.waveActive){let n=!0;for(const s of e.waveGroups)if(s.spawned<s.count){for(s.timer+=t;s.timer>=s.spacing&&s.spawned<s.count;)s.timer-=s.spacing,ef(e,s.defId),s.spawned++;s.spawned<s.count&&(n=!1)}n&&tf()===0&&nf(e)}},{});function tf(){let i=0;for(const t of Qt.query(Ue,Un))t.has(We)||i++;return i}function ef(i,t){const e=Na[t];if(!e)return;const n=Math.max(1,i.waveIndex),s=1+(n-1)*.16+Math.pow(Math.max(0,n-6),1.6)*.12,r=1+Math.min(.45,(n-1)*.018),o=Math.max(1,Math.round(e.reward*(1+(n-1)*.04)/(1+(n-1)*.02))),a=i.map.waypoints[0],c=Qt.createEntity();c.add(oe,{x:i.tileCenterX[a],y:i.tileCenterY[a]}),c.add(ai,{dx:0,dy:0}),c.add(an,{current:Math.round(e.health*s),max:Math.round(e.health*s)}),c.add(Ue,{defId:e.id,waypointIndex:0,reward:o,damage:e.damage,statusResistance:Math.min(.85,(e.statusResistance??0)+Math.max(0,n-8)*.015),speed:e.speed*r*.5}),c.add(Un,null)}function nf(i){i.waveActive=!1,i.betweenWaves=!0,i.waveGroups=[],i.onWaveCleared()}Qt.defineSystem(i=>{const t=pn();let e=!1;for(const n of i)n.get(an).current<=0&&(n.has(Ue)&&(t.gold+=n.get(Ue).reward,e=!0),n.add(We,null));e&&t.onGoldChange(t.gold)},{with:[an],without:[We]});Qt.defineSystem(i=>{for(const t of i)t.delete()},{with:[We]});function wl(i,t){const e=Tu[i];if(!e)throw new Error(`Unknown map: ${i}`);const n=new Float32Array(e.width*e.height),s=new Float32Array(e.width*e.height);for(let r=0;r<e.height;r++)for(let o=0;o<e.width;o++){const a=r*e.width+o;n[a]=o+.5,s[a]=r+.5}return{map:e,width:e.width+1,height:e.height+1,tileCenterX:n,tileCenterY:s,gold:t.gold??200,lives:t.lives??20,waveIndex:0,waveGroups:[],waveActive:!1,betweenWaves:!0,nextId:1,onEnemyReachesEnd:()=>{},onGoldChange:()=>{},onLivesChange:()=>{},onWaveCleared:()=>{}}}function Sl(i){if(i.waveActive)return;i.waveIndex++;const t=i.waveIndex,e=i.map.startWave,n=1+(t-1)*.18,s=1+(t-1)*.04,r=e.groups.map(o=>({defId:o.defId,count:Math.round(o.count*n),spacing:Math.max(.25,o.spacing/s),spawned:0,timer:0}));if(t>=4&&t%4===0&&r.push({defId:"runner",count:Math.round(5+t*.8),spacing:Math.max(.25,.5/s),spawned:0,timer:-.8}),t>=2){const o=t>=5&&t%5===0;r.push({defId:"tank",count:Math.floor(t*(o?.8:.5)),spacing:Math.max(.9,2.2/s),spawned:0,timer:-1.5})}if(t>=6){const o=1+Math.floor((t-6)/4);r.push({defId:"boss",count:o,spacing:Math.max(2,5/s),spawned:0,timer:-3.5})}i.waveGroups=r,i.waveActive=!0,i.betweenWaves=!1}function sf(i){return 25+i.waveIndex*8}const ko=1/60,bl=8;let ws=0,lo=0,Cu=1,Hc=!1,ar=0,Ba=()=>{};function El(i,t){Pu(),Oa(i),Ba=t,ws=0,Hc=!0,lo=performance.now(),ar=requestAnimationFrame(Ru)}function Ru(i){if(!Hc)return;if(ar=requestAnimationFrame(Ru),pn().lives<=0){lo=i,ws=0,Ba();return}const t=Math.min(.25,Math.max(0,(i-lo)/1e3));ws+=t*Cu,lo=i;let e=0;for(;ws>=ko&&e<bl;)Qt.step(ko),ws-=ko,e++;e===bl&&(ws=0),Ba()}function rf(i){Cu=i}function Pu(){Hc=!1,ar&&(cancelAnimationFrame(ar),ar=0)}const Ho=["first","strongest","closest","last"];function of(i){const t=i.get(Ee),e=Ho.indexOf(t.targeting??"first");return t.targeting=Ho[(e+1)%Ho.length],t.targetId=null,t.targeting}function Gc(i,t,e){if(t<0||e<0||t>=i.map.width||e>=i.map.height)return!1;const n=e*i.map.width+t;return i.map.tiles[n]!==0?!1:Vc(t,e)==null}function Vc(i,t){for(const e of Qt.query(Ee,Un)){const n=e.get(oe);if(Math.floor(n.x)===i&&Math.floor(n.y)===t)return e}return null}function af(i,t,e,n){const s=He[n];if(!s)return{ok:!1,reason:"unknown-tower"};if(i.gold<s.cost)return{ok:!1,reason:"not-enough-gold"};if(!Gc(i,t,e))return{ok:!1,reason:"invalid-tile"};if(Vc(t,e))return{ok:!1,reason:"occupied"};const r=Au(n,0),o=Qt.createEntity();return o.add(oe,{x:t+.5,y:e+.5}),o.add(Ee,{defId:s.id,tier:0,targeting:n==="sniper"?"strongest":"first",cooldownTimer:0,targetId:null,recoil:0,range:r.range,cooldown:r.cooldown,damage:r.damage,kind:r.kind,projectileSpeed:r.projectileSpeed,splashRadius:r.splashRadius,status:r.status}),o.add(Un,null),i.gold-=s.cost,i.onGoldChange(i.gold),{ok:!0,entity:o}}function cf(i,t){var a;const e=t.get(Ee),n=He[e.defId],s=e.tier,r=(a=n.upgradeTiers)==null?void 0:a[s];if(!r)return{ok:!1,reason:"max-tier"};if(i.gold<r.cost)return{ok:!1,reason:"not-enough-gold"};e.tier=s+1;const o=Au(e.defId,e.tier);return e.range=o.range,e.cooldown=o.cooldown,e.damage=o.damage,e.kind=o.kind,e.projectileSpeed=o.projectileSpeed,e.splashRadius=o.splashRadius,e.status=o.status,i.gold-=r.cost,i.onGoldChange(i.gold),{ok:!0}}function lf(i,t){var o,a;if(!t||!t.has(Ee))return{ok:!1,reason:"unknown-tower"};const e=t.get(Ee),n=He[e.defId];let s=n.cost;for(let c=0;c<e.tier;c++)s+=((a=(o=n.upgradeTiers)==null?void 0:o[c])==null?void 0:a.cost)??0;const r=i.betweenWaves?1:.7;return s=Math.floor(s*r),i.gold+=s,i.onGoldChange(i.gold),t.delete(),{ok:!0}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wc="170",hf=0,Tl=1,uf=2,Iu=1,Lu=2,Kn=3,wi=0,Ze=1,on=2,ei=0,Es=1,cn=2,wo=3,Al=4,df=5,Fi=100,ff=101,pf=102,mf=103,gf=104,_f=200,vf=201,xf=202,Mf=203,za=204,ka=205,yf=206,wf=207,Sf=208,bf=209,Ef=210,Tf=211,Af=212,Cf=213,Rf=214,Ha=0,Ga=1,Va=2,Rs=3,Wa=4,Xa=5,Ya=6,qa=7,Du=0,Pf=1,If=2,xi=0,Uu=1,Nu=2,Fu=3,Xc=4,Lf=5,Ou=6,Bu=7,zu=300,Ps=301,Is=302,$a=303,Za=304,Uo=306,dr=1e3,Hi=1001,ja=1002,mn=1003,Df=1004,br=1005,zn=1006,Go=1007,Gi=1008,ci=1009,ku=1010,Hu=1011,fr=1012,Yc=1013,$i=1014,kn=1015,ni=1016,qc=1017,$c=1018,Ls=1020,Gu=35902,Vu=1021,Wu=1022,In=1023,Xu=1024,Yu=1025,Ts=1026,Ds=1027,Zc=1028,jc=1029,qu=1030,Kc=1031,Jc=1033,ho=33776,uo=33777,fo=33778,po=33779,Ka=35840,Ja=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,_c=37821,mo=36492,vc=36494,xc=36495,$u=36283,Mc=36284,yc=36285,wc=36286,Uf=3200,Nf=3201,Zu=0,Ff=1,Jn="",rn="srgb",Os="srgb-linear",No="linear",ue="srgb",es=7680,Cl=519,Of=512,Bf=513,zf=514,ju=515,kf=516,Hf=517,Gf=518,Vf=519,Rl=35044,Bn=35048,Pl="300 es",Qn=2e3,So=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vo=Math.PI/180,Sc=180/Math.PI;function _r(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function Wf(i,t){return(i%t+t)%t}function Wo(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,o,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],u=s[6],x=s[1],M=s[4],v=s[7],T=s[2],S=s[5],b=s[8];return r[0]=o*_+a*x+c*T,r[3]=o*m+a*M+c*S,r[6]=o*u+a*v+c*b,r[1]=l*_+h*x+p*T,r[4]=l*m+h*M+p*S,r[7]=l*u+h*v+p*b,r[2]=d*_+f*x+g*T,r[5]=d*m+f*M+g*S,r[8]=d*u+f*v+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*p+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=p*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new Zt;function Ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){const i=bo("canvas");return i.style.display="block",i}const Il={};function ir(i){i in Il||(Il[i]=!0,console.warn(i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $f(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?No:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ll=[.64,.33,.3,.6,.15,.06],Dl=[.2126,.7152,.0722],Ul=[.3127,.329],Nl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Os]:{primaries:Ll,whitePoint:Ul,transfer:No,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:Dl,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:Ll,whitePoint:Ul,transfer:ue,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:Dl,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let ns;class Zf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=bo("canvas")),ns.width=t.width,ns.height=t.height;const n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jf=0;class Ju{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yo(s[o].image)):r.push(Yo(s[o]))}else r=Yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kf=0;class je extends Bs{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Hi,s=Hi,r=zn,o=Gi,a=In,c=ci,l=je.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=_r(),this.name="",this.source=new Ju(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=zu;je.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],p=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(p-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(f+1)/2,T=(u+1)/2,S=(h+d)/4,b=(p+_)/4,R=(g+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=b/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=b/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(p-_)*(p-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(p-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jf extends Bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ju(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qu extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(p!==_||c!==d||l!==f||h!==g){let m=1-a;const u=c*d+l*f+h*g+p*_,x=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const T=Math.sqrt(M),S=Math.atan2(T,u*x);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}const v=a*x;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,p=p*m+_*v,m===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=T,l*=T,h*=T,p*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*p+c*f-l*d,t[e+1]=c*g+h*d+l*p-a*f,t[e+2]=l*g+h*f+a*d-c*p,t[e+3]=h*g-a*p-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),p=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*p+l*f*g,this._y=l*f*p-d*h*g,this._z=l*h*g+d*f*p,this._w=l*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+l*f*g,this._y=l*f*p-d*h*g,this._z=l*h*g-d*f*p,this._w=l*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-l*f*g,this._y=l*f*p+d*h*g,this._z=l*h*g+d*f*p,this._w=l*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-l*f*g,this._y=l*f*p+d*h*g,this._z=l*h*g-d*f*p,this._w=l*h*p+d*f*g;break;case"YZX":this._x=d*h*p+l*f*g,this._y=l*f*p+d*h*g,this._z=l*h*g-d*f*p,this._w=l*h*p-d*f*g;break;case"XZY":this._x=d*h*p-l*f*g,this._y=l*f*p-d*h*g,this._z=l*h*g+d*f*p,this._w=l*h*p+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>p){const f=2*Math.sqrt(1+n-a-p);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>p){const f=2*Math.sqrt(1+a-n-p);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),p=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*p+this._w*d,this._x=n*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=s+c*p+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new L,Ol=new Dn;class Qi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Tr.subVectors(this.max,qs),is.subVectors(t.a,qs),ss.subVectors(t.b,qs),rs.subVectors(t.c,qs),ui.subVectors(ss,is),di.subVectors(rs,ss),Ei.subVectors(is,rs);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ei.z,Ei.y,ui.z,0,-ui.x,di.z,0,-di.x,Ei.z,0,-Ei.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ei.y,Ei.x,0];return!$o(e,is,ss,rs,Tr)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,is,ss,rs,Tr))?!1:(Ar.crossVectors(ui,di),e=[Ar.x,Ar.y,Ar.z],$o(e,is,ss,rs,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],An=new L,Er=new Qi,is=new L,ss=new L,rs=new L,ui=new L,di=new L,Ei=new L,qs=new L,Tr=new L,Ar=new L,Ti=new L;function $o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const tp=new Qi,$s=new L,Zo=new L;class zs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Zo)),this.expandByPoint($s.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new L,jo=new L,Cr=new L,fi=new L,Ko=new L,Rr=new L,Jo=new L;class td{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jo.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(jo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=fi.dot(this.direction),c=-fi.dot(Cr),l=fi.lengthSq(),h=Math.abs(1-o*o);let p,d,f,g;if(h>0)if(p=o*c-a,d=o*a-c,g=r*h,p>=0)if(d>=-g)if(d<=g){const _=1/h;p*=_,d*=_,f=p*(p+o*d+2*a)+d*(o*p+d+2*c)+l}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*c)+l;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*c)+l;else d<=-g?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+d*(d+2*c)+l):d<=g?(p=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+d*(d+2*c)+l);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(jo).addScaledVector(Cr,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,c=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,c=(t.min.z-d.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Ko.subVectors(e,t),Rr.subVectors(n,t),Jo.crossVectors(Ko,Rr);let o=this.direction.dot(Jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const c=a*this.direction.dot(Rr.crossVectors(fi,Rr));if(c<0)return null;const l=a*this.direction.dot(Ko.cross(fi));if(l<0||c+l>o)return null;const h=-a*fi.dot(Jo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,o,a,c,l,h,p,d,f,g,_,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,p,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,p,d,f,g,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=p,u[14]=d,u[3]=f,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*p,g=a*h,_=a*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*p,g=l*h,_=l*p;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*p,g=l*h,_=l*p;e[0]=d-_*a,e[4]=-o*p,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*p,g=a*h,_=a*p;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*p,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*p,e[8]=g*p+f,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*p+g,e[10]=d-_*p}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=d*p+_,e[5]=o*h,e[9]=f*p-g,e[2]=g*p-f,e[6]=a*h,e[10]=_*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),pi.crossVectors(n,un),pi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),pi.crossVectors(n,un)),pi.normalize(),Pr.crossVectors(un,pi),s[0]=pi.x,s[4]=Pr.x,s[8]=un.x,s[1]=pi.y,s[5]=Pr.y,s[9]=un.y,s[2]=pi.z,s[6]=Pr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],u=n[14],x=n[3],M=n[7],v=n[11],T=n[15],S=s[0],b=s[4],R=s[8],y=s[12],w=s[1],C=s[5],U=s[9],F=s[13],B=s[2],$=s[6],D=s[10],O=s[14],N=s[3],q=s[7],tt=s[11],ct=s[15];return r[0]=o*S+a*w+c*B+l*N,r[4]=o*b+a*C+c*$+l*q,r[8]=o*R+a*U+c*D+l*tt,r[12]=o*y+a*F+c*O+l*ct,r[1]=h*S+p*w+d*B+f*N,r[5]=h*b+p*C+d*$+f*q,r[9]=h*R+p*U+d*D+f*tt,r[13]=h*y+p*F+d*O+f*ct,r[2]=g*S+_*w+m*B+u*N,r[6]=g*b+_*C+m*$+u*q,r[10]=g*R+_*U+m*D+u*tt,r[14]=g*y+_*F+m*O+u*ct,r[3]=x*S+M*w+v*B+T*N,r[7]=x*b+M*C+v*$+T*q,r[11]=x*R+M*U+v*D+T*tt,r[15]=x*y+M*F+v*O+T*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],p=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*c*p-s*l*p-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*p-e*a*f-r*o*p+n*o*f+r*a*h-n*l*h)+u*(-s*a*h-e*c*p+e*a*d+s*o*p-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],p=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],u=t[15],x=p*m*l-_*d*l+_*c*f-a*m*f-p*c*u+a*d*u,M=g*d*l-h*m*l-g*c*f+o*m*f+h*c*u-o*d*u,v=h*_*l-g*p*l+g*a*f-o*_*f-h*a*u+o*p*u,T=g*p*c-h*_*c-g*a*d+o*_*d+h*a*m-o*p*m,S=e*x+n*M+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/S;return t[0]=x*b,t[1]=(_*d*r-p*m*r-_*s*f+n*m*f+p*s*u-n*d*u)*b,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*u+n*c*u)*b,t[3]=(p*c*r-a*d*r-p*s*l+n*d*l+a*s*f-n*c*f)*b,t[4]=M*b,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*u+e*d*u)*b,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*u-e*c*u)*b,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*b,t[8]=v*b,t[9]=(g*p*r-h*_*r-g*n*f+e*_*f+h*n*u-e*p*u)*b,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*u+e*a*u)*b,t[11]=(h*a*r-o*p*r-h*n*l+e*p*l+o*n*f-e*a*f)*b,t[12]=T*b,t[13]=(h*_*s-g*p*s+g*n*d-e*_*d-h*n*m+e*p*m)*b,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*b,t[15]=(o*p*s-h*a*s+h*n*c-e*p*c-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,p=a+a,d=r*l,f=r*h,g=r*p,_=o*h,m=o*p,u=a*p,x=c*l,M=c*h,v=c*p,T=n.x,S=n.y,b=n.z;return s[0]=(1-(_+u))*T,s[1]=(f+v)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+u))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+M)*b,s[9]=(m-x)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const l=1/r,h=1/o,p=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=p,Cn.elements[9]*=p,Cn.elements[10]*=p,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Qn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===So)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn){const c=this.elements,l=1/(e-t),h=1/(n-s),p=1/(o-r),d=(e+t)*l,f=(n+s)*h;let g,_;if(a===Qn)g=(o+r)*p,_=-2*p;else if(a===So)g=r*p,_=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new L,Cn=new ee,ep=new L(0,0,0),np=new L(1,1,1),pi=new L,Pr=new L,un=new L,Bl=new ee,zl=new Dn;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zl.setFromEuler(this),this.setFromQuaternion(zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class ed{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ip=0;const kl=new L,as=new Dn,qn=new ee,Ir=new L,Zs=new L,sp=new L,rp=new Dn,Hl=new L(1,0,0),Gl=new L(0,1,0),Vl=new L(0,0,1),Wl={type:"added"},op={type:"removed"},cs={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Ne extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new L,e=new bn,n=new Dn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Zt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Zs,Ir,this.up):qn.lookAt(Ir,Zs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(qn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wl),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wl),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new L,$n=new L,ta=new L,Zn=new L,ls=new L,hs=new L,Xl=new L,ea=new L,na=new L,ia=new L,sa=new de,ra=new de,oa=new de;class Pn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),$n.subVectors(n,e),ta.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot($n),c=Rn.dot(ta),l=$n.dot($n),h=$n.dot(ta),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;const d=1/p,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),$n.subVectors(t,e),Rn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ls.subVectors(s,n),hs.subVectors(r,n),ea.subVectors(t,n);const c=ls.dot(ea),l=hs.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);const h=ls.dot(na),p=hs.dot(na);if(h>=0&&p<=h)return e.copy(s);const d=c*p-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ls,o);ia.subVectors(t,r);const f=ls.dot(ia),g=hs.dot(ia);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hs,a);const m=h*g-f*p;if(m<=0&&p-h>=0&&f-g>=0)return Xl.subVectors(r,s),a=(p-h)/(p-h+(f-g)),e.copy(s).addScaledVector(Xl,a);const u=1/(m+_+d);return o=_*u,a=d*u,e.copy(n).addScaledVector(ls,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class H{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Wf(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ie.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ge(qe.r*255,0,255))*65536+Math.round(Ge(qe.g*255,0,255))*256+Math.round(Ge(qe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(qe.copy(this),e);const n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=rn){ie.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,s=qe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Lr);const n=Wo(mi.h,Lr.h,e),s=Wo(mi.s,Lr.s,e),r=Wo(mi.l,Lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new H;H.NAMES=nd;let ap=0;class ks extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=_r(),this.name="",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ie extends ks{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,Dr=new Gt;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}}class id extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sd extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cp=0;const vn=new ee,ca=new Ne,us=new L,dn=new Qi,js=new Qi,Be=new L;class Ce extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?sd:id)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(dn.min,js.min),dn.expandByPoint(Be),Be.addVectors(dn.max,js.max),dn.expandByPoint(Be)):(dn.expandByPoint(js.min),dn.expandByPoint(js.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),Be.add(us)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const l=new L,h=new L,p=new L,d=new Gt,f=new Gt,g=new Gt,_=new L,m=new L;function u(R,y,w){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),p.fromBufferAttribute(n,w),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,w),h.sub(l),p.sub(l),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(p,-f.y).multiplyScalar(C),m.copy(p).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(_),a[y].add(_),a[w].add(_),c[R].add(m),c[y].add(m),c[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,y=x.length;R<y;++R){const w=x[R],C=w.start,U=w.count;for(let F=C,B=C+U;F<B;F+=3)u(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new L,v=new L,T=new L,S=new L;function b(R){T.fromBufferAttribute(s,R),S.copy(T);const y=a[R];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(S,y);const C=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,y=x.length;R<y;++R){const w=x[R],C=w.start,U=w.count;for(let F=C,B=C+U;F<B;F+=3)b(t.getX(F+0)),b(t.getX(F+1)),b(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,p=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,p=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let u=0;u<h;u++)d[g++]=l[f++]}return new Te(d,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let p=0,d=l.length;p<d;p++){const f=l[p];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],p=r[l];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yl=new ee,Ai=new td,Ur=new zs,ql=new L,Nr=new L,Fr=new L,Or=new L,la=new L,Br=new L,$l=new L,zr=new L;class Dt extends Ne{constructor(t=new Ce,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],p=r[c];h!==0&&(la.fromBufferAttribute(p,t),o?Br.addScaledVector(la,h):Br.addScaledVector(la.sub(e),h))}e.add(Br)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Ur.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ur,ql)===null||Ai.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Yl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],u=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,T=M;v<T;v+=3){const S=a.getX(v),b=a.getX(v+1),R=a.getX(v+2);s=kr(this,u,t,n,l,h,p,S,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=kr(this,o,t,n,l,h,p,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],u=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,T=M;v<T;v+=3){const S=v,b=v+1,R=v+2;s=kr(this,u,t,n,l,h,p,S,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const x=m,M=m+1,v=m+2;s=kr(this,o,t,n,l,h,p,x,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function lp(i,t,e,n,s,r,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===wi,a),c===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(zr);return l<e.near||l>e.far?null:{distance:l,point:zr.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Nr),i.getVertexPosition(c,Fr),i.getVertexPosition(l,Or);const h=lp(i,t,e,n,Nr,Fr,Or,$l);if(h){const p=new L;Pn.getBarycoord($l,Nr,Fr,Or,p),s&&(h.uv=Pn.getInterpolatedAttribute(s,a,c,l,p,new Gt)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,a,c,l,p,new Gt)),o&&(h.normal=Pn.getInterpolatedAttribute(o,a,c,l,p,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};Pn.getNormal(Nr,Fr,Or,d.normal),h.face=d,h.barycoord=p}return h}class Ht extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],p=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(p,2));function g(_,m,u,x,M,v,T,S,b,R,y){const w=v/b,C=T/R,U=v/2,F=T/2,B=S/2,$=b+1,D=R+1;let O=0,N=0;const q=new L;for(let tt=0;tt<D;tt++){const ct=tt*C-F;for(let ut=0;ut<$;ut++){const lt=ut*w-U;q[_]=lt*x,q[m]=ct*M,q[u]=B,l.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[u]=S>0?1:-1,h.push(q.x,q.y,q.z),p.push(ut/b),p.push(1-tt/R),O+=1}}for(let tt=0;tt<R;tt++)for(let ct=0;ct<b;ct++){const ut=d+ct+$*tt,lt=d+ct+$*(tt+1),z=d+(ct+1)+$*(tt+1),K=d+(ct+1)+$*tt;c.push(ut,lt,K),c.push(lt,z,K),N+=6}a.addGroup(f,N,y),f+=N,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function hp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const pr={clone:Us,merge:Je};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends ks{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class od extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new L,Zl=new Gt,jl=new Gt;class fn extends od{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Zl,jl),e.subVectors(jl,Zl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,fs=1;class fp extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(ds,fs,t,e);s.layers=this.layers,this.add(s);const r=new fn(ds,fs,t,e);r.layers=this.layers,this.add(r);const o=new fn(ds,fs,t,e);o.layers=this.layers,this.add(o);const a=new fn(ds,fs,t,e);a.layers=this.layers,this.add(a);const c=new fn(ds,fs,t,e);c.layers=this.layers,this.add(c);const l=new fn(ds,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ad extends je{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pp extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ad(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ei});r.uniforms.tEquirect.value=e;const o=new Dt(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=zn),new fp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ha=new L,mp=new L,gp=new Zt;class Ui{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ha.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new zs,Hr=new L;class Qc{constructor(t=new Ui,e=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],p=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],u=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-f,v-u).normalize(),n[1].setComponents(c+r,d+l,m+f,v+u).normalize(),n[2].setComponents(c+o,d+h,m+g,v+x).normalize(),n[3].setComponents(c-o,d-h,m-g,v-x).normalize(),n[4].setComponents(c-a,d-p,m-_,v-M).normalize(),e===Qn)n[5].setComponents(c+a,d+p,m+_,v+M).normalize();else if(e===So)n[5].setComponents(a,p,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _p(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,p=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){const h=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,h);else{p.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<p.length;f++){const g=p[d],_=p[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,p[d]=_)}p.length=d+1;for(let f=0,g=p.length;f<g;f++){const _=p[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class gn extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,p=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let u=0;u<h;u++){const x=u*d-o;for(let M=0;M<l;M++){const v=M*p-r;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let x=0;x<a;x++){const M=x+l*u,v=x+l*(u+1),T=x+1+l*(u+1),S=x+1+l*u;f.push(M,v,S),f.push(v,T,S)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,_0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:vp,alphahash_pars_fragment:xp,alphamap_fragment:Mp,alphamap_pars_fragment:yp,alphatest_fragment:wp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Cp,beginnormal_vertex:Rp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:kp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:Yp,emissivemap_pars_fragment:qp,colorspace_fragment:$p,colorspace_pars_fragment:Zp,envmap_fragment:jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:c0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:v0,lights_fragment_end:x0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:E0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:R0,morphinstance_vertex:P0,morphcolor_vertex:I0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:U0,normal_fragment_begin:N0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:Y0,premultiplied_alpha_fragment:q0,project_vertex:$0,dithering_fragment:Z0,dithering_pars_fragment:j0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:cm,tonemapping_fragment:lm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:vm,backgroundCube_vert:xm,backgroundCube_frag:Mm,cube_vert:ym,cube_frag:wm,depth_vert:Sm,depth_frag:bm,distanceRGBA_vert:Em,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Hm,meshphysical_frag:Gm,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Xm,points_frag:Ym,shadow_vert:qm,shadow_frag:$m,sprite_vert:Zm,sprite_frag:jm},wt={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},On={basic:{uniforms:Je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new H(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Je([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Je([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new H(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Je([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Je([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Je([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Je([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Je([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Je([wt.lights,wt.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};On.physical={uniforms:Je([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Gr={r:0,b:0,g:0},Ri=new bn,Km=new ee;function Jm(i,t,e,n,s,r,o){const a=new H(0);let c=r===!0?0:1,l,h,p=null,d=0,f=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=g(x);v===null?u(a,c):v&&v.isColor&&(u(v,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===Uo)?(h===void 0&&(h=new Dt(new Ht(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Us(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(M.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Ri)),h.material.toneMapped=ie.getTransfer(v.colorSpace)!==ue,(p!==v||d!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,p=v,d=v.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new gn(2,2),new tn({name:"BackgroundMaterial",uniforms:Us(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,p=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,M){x.getRGB(Gr,rd(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,u(a,c)},render:_,addToRenderList:m}}function Qm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(w,C,U,F,B){let $=!1;const D=p(F,U,C);r!==D&&(r=D,l(r.object)),$=f(w,F,U,B),$&&g(w,F,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(w,C,U,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function p(w,C,U){const F=U.wireframe===!0;let B=n[w.id];B===void 0&&(B={},n[w.id]=B);let $=B[C.id];$===void 0&&($={},B[C.id]=$);let D=$[F];return D===void 0&&(D=d(c()),$[F]=D),D}function d(w){const C=[],U=[],F=[];for(let B=0;B<e;B++)C[B]=0,U[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:F,object:w,attributes:{},index:null}}function f(w,C,U,F){const B=r.attributes,$=C.attributes;let D=0;const O=U.getAttributes();for(const N in O)if(O[N].location>=0){const tt=B[N];let ct=$[N];if(ct===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(ct=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(ct=w.instanceColor)),tt===void 0||tt.attribute!==ct||ct&&tt.data!==ct.data)return!0;D++}return r.attributesNum!==D||r.index!==F}function g(w,C,U,F){const B={},$=C.attributes;let D=0;const O=U.getAttributes();for(const N in O)if(O[N].location>=0){let tt=$[N];tt===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor));const ct={};ct.attribute=tt,tt&&tt.data&&(ct.data=tt.data),B[N]=ct,D++}r.attributes=B,r.attributesNum=D,r.index=F}function _(){const w=r.newAttributes;for(let C=0,U=w.length;C<U;C++)w[C]=0}function m(w){u(w,0)}function u(w,C){const U=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;U[w]=1,F[w]===0&&(i.enableVertexAttribArray(w),F[w]=1),B[w]!==C&&(i.vertexAttribDivisor(w,C),B[w]=C)}function x(){const w=r.newAttributes,C=r.enabledAttributes;for(let U=0,F=C.length;U<F;U++)C[U]!==w[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function M(w,C,U,F,B,$,D){D===!0?i.vertexAttribIPointer(w,C,U,B,$):i.vertexAttribPointer(w,C,U,F,B,$)}function v(w,C,U,F){_();const B=F.attributes,$=U.getAttributes(),D=C.defaultAttributeValues;for(const O in $){const N=$[O];if(N.location>=0){let q=B[O];if(q===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){const tt=q.normalized,ct=q.itemSize,ut=t.get(q);if(ut===void 0)continue;const lt=ut.buffer,z=ut.type,K=ut.bytesPerElement,ht=z===i.INT||z===i.UNSIGNED_INT||q.gpuType===Yc;if(q.isInterleavedBufferAttribute){const st=q.data,dt=st.stride,_t=q.offset;if(st.isInstancedInterleavedBuffer){for(let X=0;X<N.locationSize;X++)u(N.location+X,st.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let X=0;X<N.locationSize;X++)m(N.location+X);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let X=0;X<N.locationSize;X++)M(N.location+X,ct/N.locationSize,z,tt,dt*K,(_t+ct/N.locationSize*X)*K,ht)}else{if(q.isInstancedBufferAttribute){for(let st=0;st<N.locationSize;st++)u(N.location+st,q.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let st=0;st<N.locationSize;st++)m(N.location+st);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let st=0;st<N.locationSize;st++)M(N.location+st,ct/N.locationSize,z,tt,ct*K,ct/N.locationSize*st*K,ht)}}else if(D!==void 0){const tt=D[O];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(N.location,tt);break;case 3:i.vertexAttrib3fv(N.location,tt);break;case 4:i.vertexAttrib4fv(N.location,tt);break;default:i.vertexAttrib1fv(N.location,tt)}}}}x()}function T(){R();for(const w in n){const C=n[w];for(const U in C){const F=C[U];for(const B in F)h(F[B].object),delete F[B];delete C[U]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const C=n[w.id];for(const U in C){const F=C[U];for(const B in F)h(F[B].object),delete F[B];delete C[U]}delete n[w.id]}function b(w){for(const C in n){const U=n[C];if(U[w.id]===void 0)continue;const F=U[w.id];for(const B in F)h(F[B].object),delete F[B];delete U[w.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function tg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,p){p!==0&&(i.drawArraysInstanced(n,l,h,p),e.update(h,n,p))}function a(l,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,p);let f=0;for(let g=0;g<p;g++)f+=h[g];e.update(f,n,1)}function c(l,h,p,d){if(p===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,p);let g=0;for(let _=0;_<p;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==In&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const R=b===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==kn&&!R)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const p=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function ng(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ui,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){const g=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,u=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,M=x*4;let v=u.clippingState||null;c.value=v,v=h(g,d,M,f);for(let T=0;T!==M;++T)v[T]=e[T];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,f,g){const _=p!==null?p.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const u=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(p[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ig(i){let t=new WeakMap;function e(o,a){return a===$a?o.mapping=Ps:a===Za&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$a||a===Za)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new pp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class tl extends od{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ss=4,Kl=[.125,.215,.35,.446,.526,.582],Oi=20,ua=new tl,Jl=new H;let da=null,fa=0,pa=0,ma=!1;const Ni=(1+Math.sqrt(5))/2,ps=1/Ni,Ql=[new L(-Ni,ps,0),new L(Ni,ps,0),new L(-ps,0,Ni),new L(ps,0,Ni),new L(0,Ni,-ps),new L(0,Ni,ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,fa,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:ni,format:In,colorSpace:Os,depthBuffer:!1},s=th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return s}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,s){const a=new fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(Jl),h.toneMapping=xi,h.autoClear=!1;const f=new Ie({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new Dt(new Ht,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Jl),_=!0);for(let u=0;u<6;u++){const x=u%3;x===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):x===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));const M=this._cubeSize;Vr(s,x*M,u>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=p,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ql[(s-r-1)%Ql.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new Dt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Oi;m>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const u=[];let x=0;for(let b=0;b<Oi;++b){const R=b/_,y=Math.exp(-R*R/2);u.push(y),b===0?x+=y:b<m&&(x+=2*y)}for(let b=0;b<u.length;b++)u[b]=u[b]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[s],T=3*v*(s>M-Ss?s-M+Ss:0),S=4*(this._cubeSize-v);Vr(e,T,S,3*v,2*v),c.setRenderTarget(e),c.render(p,ua)}}function sg(i){const t=[],e=[],n=[];let s=i;const r=i-Ss+1+Kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ss?c=Kl[o-i+Ss-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,p=1+l,d=[h,h,p,h,p,p,h,h,p,p,h,p],f=6,g=6,_=3,m=2,u=1,x=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(u*g*f);for(let S=0;S<f;S++){const b=S%3*2/3-1,R=S>2?0:-1,y=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];x.set(y,_*g*S),M.set(d,m*g*S);const w=[S,S,S,S,S,S];v.set(w,u*g*S)}const T=new Ce;T.setAttribute("position",new Te(x,_)),T.setAttribute("uv",new Te(M,m)),T.setAttribute("faceIndex",new Te(v,u)),t.push(T),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function th(i,t,e){const n=new Ln(i,t,e);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rg(i,t,e){const n=new Float32Array(Oi),s=new L(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function eh(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function nh(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function og(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===$a||c===Za,h=c===Ps||c===Is;if(l||h){let p=t.get(a);const d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new bc(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new bc(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ag(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){const s={},r=new WeakMap;function o(p){const d=p.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,u=_.length;m<u;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(p){const d=p.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=p.morphAttributes;for(const g in f){const _=f[g];for(let m=0,u=_.length;m<u;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(p){const d=[],f=p.index,g=p.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const T=x[M+0],S=x[M+1],b=x[M+2];d.push(T,S,S,b,b,T)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const T=M+0,S=M+1,b=M+2;d.push(T,S,S,b,b,T)}}else return;const m=new(Ku(d)?sd:id)(d,1);m.version=_;const u=r.get(p);u&&t.remove(u),r.set(p,m)}function h(p){const d=r.get(p);if(d){const f=p.index;f!==null&&d.version<f.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:h}}function lg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let u=0;u<g;u++)m+=f[u];e.update(m,n,1)}function p(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)l(d[u]/o,f[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let u=0;for(let x=0;x<g;x++)u+=f[x]*_[x];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function hg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ug(i,t,e){const n=new WeakMap,s=new de;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==p){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const b=new Float32Array(T*S*4*p),R=new Qu(b,T,S,p);R.type=kn,R.needsUpdate=!0;const y=v*4;for(let C=0;C<p;C++){const U=u[C],F=x[C],B=M[C],$=T*S*4*C;for(let D=0;D<U.count;D++){const O=D*y;g===!0&&(s.fromBufferAttribute(U,D),b[$+O+0]=s.x,b[$+O+1]=s.y,b[$+O+2]=s.z,b[$+O+3]=0),_===!0&&(s.fromBufferAttribute(F,D),b[$+O+4]=s.x,b[$+O+5]=s.y,b[$+O+6]=s.z,b[$+O+7]=0),m===!0&&(s.fromBufferAttribute(B,D),b[$+O+8]=s.x,b[$+O+9]=s.y,b[$+O+10]=s.z,b[$+O+11]=B.itemSize===4?s.w:1)}}d={count:p,texture:R,size:new Gt(T,S)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,p=t.get(c,h);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return p}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ld extends je{constructor(t,e,n,s,r,o,a,c,l,h=Ts){if(h!==Ts&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=$i),n===void 0&&h===Ds&&(n=Ls),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hd=new je,ih=new ld(1,1),ud=new Qu,dd=new Qf,fd=new ad,sh=[],rh=[],oh=new Float32Array(16),ah=new Float32Array(9),ch=new Float32Array(4);function Hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fo(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),Oe(e,n)}}function vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),Oe(e,n)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),Oe(e,n)}}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ih.compareFunction=ju,r=ih):r=hd,e.setTexture2D(t||r,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function Pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fd,s)}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function Lg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return Mg;case 35667:case 35671:return yg;case 35668:case 35672:return wg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(i,t){i.uniform1fv(this.addr,t)}function Ug(i,t){const e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ng(i,t){const e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Fg(i,t){const e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){const e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bg(i,t){const e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zg(i,t){const e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kg(i,t){i.uniform1iv(this.addr,t)}function Hg(i,t){i.uniform2iv(this.addr,t)}function Gg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Wg(i,t){i.uniform1uiv(this.addr,t)}function Xg(i,t){i.uniform2uiv(this.addr,t)}function Yg(i,t){i.uniform3uiv(this.addr,t)}function qg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hd,r[o])}function Zg(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dd,r[o])}function jg(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fd,r[o])}function Kg(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ud,r[o])}function Jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return Yg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Kg}}class Qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}}class t_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}}class e_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function lh(i,t){i.seq.push(t),i.map[t.id]=t}function n_(i,t,e){const n=i.name,s=n.length;for(ga.lastIndex=0;;){const r=ga.exec(n),o=ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lh(e,l===void 0?new Qg(a,i,t):new t_(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new e_(a),lh(e,p)),e=p}}}class go{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);n_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function hh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const i_=37297;let s_=0;function r_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const uh=new Zt;function o_(i){ie._getMatrix(uh,ie.workingColorSpace,i);const t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case No:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+r_(i.getShaderSource(t),o)}else return s}function a_(i,t){const e=o_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c_(i,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Xc:e="ACESFilmic";break;case Ou:e="AgX";break;case Bu:e="Neutral";break;case Lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new L;function l_(){ie.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function u_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sr(i){return i!==""}function fh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(f_,m_)}const p_=new Map;function m_(i,t){let e=Kt[t];if(e===void 0){const n=p_.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}const g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(g_,__)}function __(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function v_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function x_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function y_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Du:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function w_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function S_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=v_(e),l=x_(e),h=M_(e),p=y_(e),d=w_(e),f=h_(e),g=u_(r),_=s.createProgram();let m,u,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),u.length>0&&(u+=`
`)):(m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),u=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==xi?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Ec(o),o=fh(o,e),o=ph(o,e),a=Ec(a),a=fh(a,e),a=ph(a,e),o=mh(o),a=mh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=x+m+o,v=x+u+a,T=hh(s,s.VERTEX_SHADER,M),S=hh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(T).trim(),B=s.getShaderInfoLog(S).trim();let $=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,S);else{const O=dh(s,T,"vertex"),N=dh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+O+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||B==="")&&(D=!1);D&&(C.diagnostics={runnable:$,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:u}})}s.deleteShader(T),s.deleteShader(S),R=new go(s,_),y=d_(s,_)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,i_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=S,this}let b_=0;class E_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new T_(t),e.set(t,n)),n}}class T_{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}}function A_(i,t,e,n,s,r,o){const a=new ed,c=new E_,l=new Set,h=[],p=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,C,U,F){const B=U.fog,$=F.geometry,D=y.isMeshStandardMaterial?U.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),N=O&&O.mapping===Uo?O.image.height:null,q=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ct=tt!==void 0?tt.length:0;let ut=0;$.morphAttributes.position!==void 0&&(ut=1),$.morphAttributes.normal!==void 0&&(ut=2),$.morphAttributes.color!==void 0&&(ut=3);let lt,z,K,ht;if(q){const le=On[q];lt=le.vertexShader,z=le.fragmentShader}else lt=y.vertexShader,z=y.fragmentShader,c.update(y),K=c.getVertexShaderID(y),ht=c.getFragmentShaderID(y);const st=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),_t=F.isInstancedMesh===!0,X=F.isBatchedMesh===!0,J=!!y.map,et=!!y.matcap,vt=!!O,I=!!y.aoMap,Rt=!!y.lightMap,yt=!!y.bumpMap,St=!!y.normalMap,Mt=!!y.displacementMap,zt=!!y.emissiveMap,xt=!!y.metalnessMap,P=!!y.roughnessMap,E=y.anisotropy>0,W=y.clearcoat>0,it=y.dispersion>0,rt=y.iridescence>0,nt=y.sheen>0,Ut=y.transmission>0,Et=E&&!!y.anisotropyMap,Pt=W&&!!y.clearcoatMap,se=W&&!!y.clearcoatNormalMap,pt=W&&!!y.clearcoatRoughnessMap,It=rt&&!!y.iridescenceMap,Vt=rt&&!!y.iridescenceThicknessMap,Xt=nt&&!!y.sheenColorMap,Lt=nt&&!!y.sheenRoughnessMap,ne=!!y.specularMap,jt=!!y.specularColorMap,xe=!!y.specularIntensityMap,k=Ut&&!!y.transmissionMap,bt=Ut&&!!y.thicknessMap,Q=!!y.gradientMap,ot=!!y.alphaMap,Ct=y.alphaTest>0,Tt=!!y.alphaHash,qt=!!y.extensions;let Se=xi;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Xe={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:z,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:X,batchingColor:X&&F._colorsTexture!==null,instancing:_t,instancingColor:_t&&F.instanceColor!==null,instancingMorph:_t&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Os,alphaToCoverage:!!y.alphaToCoverage,map:J,matcap:et,envMap:vt,envMapMode:vt&&O.mapping,envMapCubeUVHeight:N,aoMap:I,lightMap:Rt,bumpMap:yt,normalMap:St,displacementMap:d&&Mt,emissiveMap:zt,normalMapObjectSpace:St&&y.normalMapType===Ff,normalMapTangentSpace:St&&y.normalMapType===Zu,metalnessMap:xt,roughnessMap:P,anisotropy:E,anisotropyMap:Et,clearcoat:W,clearcoatMap:Pt,clearcoatNormalMap:se,clearcoatRoughnessMap:pt,dispersion:it,iridescence:rt,iridescenceMap:It,iridescenceThicknessMap:Vt,sheen:nt,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:ne,specularColorMap:jt,specularIntensityMap:xe,transmission:Ut,transmissionMap:k,thicknessMap:bt,gradientMap:Q,opaque:y.transparent===!1&&y.blending===Es&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:Ct,alphaHash:Tt,combine:y.combine,mapUv:J&&_(y.map.channel),aoMapUv:I&&_(y.aoMap.channel),lightMapUv:Rt&&_(y.lightMap.channel),bumpMapUv:yt&&_(y.bumpMap.channel),normalMapUv:St&&_(y.normalMap.channel),displacementMapUv:Mt&&_(y.displacementMap.channel),emissiveMapUv:zt&&_(y.emissiveMap.channel),metalnessMapUv:xt&&_(y.metalnessMap.channel),roughnessMapUv:P&&_(y.roughnessMap.channel),anisotropyMapUv:Et&&_(y.anisotropyMap.channel),clearcoatMapUv:Pt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(y.sheenRoughnessMap.channel),specularMapUv:ne&&_(y.specularMap.channel),specularColorMapUv:jt&&_(y.specularColorMap.channel),specularIntensityMapUv:xe&&_(y.specularIntensityMap.channel),transmissionMapUv:k&&_(y.transmissionMap.channel),thicknessMapUv:bt&&_(y.thicknessMap.channel),alphaMapUv:ot&&_(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(St||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!$.attributes.uv&&(J||ot),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:dt,skinning:F.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:J&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&y.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function u(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)w.push(C),w.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(x(w,y),M(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const w=g[y.type];let C;if(w){const U=On[w];C=pr.clone(U.uniforms)}else C=y.uniforms;return C}function T(y,w){let C;for(let U=0,F=h.length;U<F;U++){const B=h[U];if(B.cacheKey===w){C=B,++C.usedTimes;break}}return C===void 0&&(C=new S_(i,w,y,r),h.push(C)),C}function S(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function b(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:R}}function C_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,d,f,g,_,m){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:d,material:f,groupOrder:g,renderOrder:p.renderOrder,z:_,group:m},i[t]=u):(u.id=p.id,u.object=p,u.geometry=d,u.material=f,u.groupOrder=g,u.renderOrder=p.renderOrder,u.z=_,u.group=m),t++,u}function a(p,d,f,g,_,m){const u=o(p,d,f,g,_,m);f.transmission>0?n.push(u):f.transparent===!0?s.push(u):e.push(u)}function c(p,d,f,g,_,m){const u=o(p,d,f,g,_,m);f.transmission>0?n.unshift(u):f.transparent===!0?s.unshift(u):e.unshift(u)}function l(p,d){e.length>1&&e.sort(p||R_),n.length>1&&n.sort(d||_h),s.length>1&&s.sort(d||_h)}function h(){for(let p=t,d=i.length;p<d;p++){const f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function P_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new vh,i.set(n,[o])):s>=r.length?(o=new vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new H};break;case"SpotLight":e={position:new L,direction:new L,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new H,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new H,groundColor:new H};break;case"RectAreaLight":e={color:new H,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function L_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N_(i){const t=new I_,e=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new ee,o=new ee;function a(l){let h=0,p=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,_=0,m=0,u=0,x=0,M=0,v=0,T=0,S=0,b=0;l.sort(U_);for(let y=0,w=l.length;y<w;y++){const C=l[y],U=C.color,F=C.intensity,B=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*F,p+=U.g*F,d+=U.b*F;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],F);b++}else if(C.isDirectionalLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,N=e.get(C);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=D,f++}else if(C.isSpotLight){const D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(U).multiplyScalar(F),D.distance=B,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;const O=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,O.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=O.matrix,C.castShadow){const N=e.get(C);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=$,v++}_++}else if(C.isRectAreaLight){const D=t.get(C);D.color.copy(U).multiplyScalar(F),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=D,m++}else if(C.isPointLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const O=C.shadow,N=e.get(C);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=D,g++}else if(C.isHemisphereLight){const D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(F),D.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[u]=D,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=b,n.version=D_++)}function c(l,h){let p=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let u=0,x=l.length;u<x;u++){const M=l[u];if(M.isDirectionalLight){const v=n.directional[p];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function xh(i){const t=new N_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function F_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new xh(i),t.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class O_ extends ks{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class B_ extends ks{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`;function H_(i,t,e){let n=new Qc;const s=new Gt,r=new Gt,o=new de,a=new O_({depthPacking:Nf}),c=new B_,l={},h=e.maxTextureSize,p={[wi]:Ze,[Ze]:wi,[on]:on},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:z_,fragmentShader:k_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let u=this.type;this.render=function(S,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const y=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ei),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=u!==Kn&&this.type===Kn,B=u===Kn&&this.type!==Kn;for(let $=0,D=S.length;$<D;$++){const O=S[$],N=O.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const q=N.getFrameExtents();if(s.multiply(q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,N.mapSize.y=r.y)),N.map===null||F===!0||B===!0){const ct=this.type!==Kn?{minFilter:mn,magFilter:mn}:{};N.map!==null&&N.map.dispose(),N.map=new Ln(s.x,s.y,ct),N.map.texture.name=O.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const tt=N.getViewportCount();for(let ct=0;ct<tt;ct++){const ut=N.getViewport(ct);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),U.viewport(o),N.updateMatrices(O,ct),n=N.getFrustum(),v(b,R,N.camera,O,this.type)}N.isPointLightShadow!==!0&&this.type===Kn&&x(N,R),N.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(y,w,C)};function x(S,b){const R=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ln(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,R,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,R,f,_,null)}function M(S,b,R,y){let w=null;const C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=R.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=w.uuid,F=b.uuid;let B=l[U];B===void 0&&(B={},l[U]=B);let $=B[F];$===void 0&&($=w.clone(),B[F]=$,b.addEventListener("dispose",T)),w=$}if(w.visible=b.visible,w.wireframe=b.wireframe,y===Kn?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:p[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=i.properties.get(w);U.light=R}return w}function v(S,b,R,y,w){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Kn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const F=t.update(S),B=S.material;if(Array.isArray(B)){const $=F.groups;for(let D=0,O=$.length;D<O;D++){const N=$[D],q=B[N.materialIndex];if(q&&q.visible){const tt=M(S,q,y,w);S.onBeforeShadow(i,S,b,R,F,tt,N),i.renderBufferDirect(R,null,F,tt,S,N),S.onAfterShadow(i,S,b,R,F,tt,N)}}}else if(B.visible){const $=M(S,B,y,w);S.onBeforeShadow(i,S,b,R,F,$,null),i.renderBufferDirect(R,null,F,$,S,null),S.onAfterShadow(i,S,b,R,F,$,null)}}const U=S.children;for(let F=0,B=U.length;F<B;F++)v(U[F],b,R,y,w)}function T(S){S.target.removeEventListener("dispose",T);for(const R in l){const y=l[R],w=S.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const G_={[Ha]:Ga,[Va]:Ya,[Wa]:qa,[Rs]:Xa,[Ga]:Ha,[Ya]:Va,[qa]:Wa,[Xa]:Rs};function V_(i,t){function e(){let k=!1;const bt=new de;let Q=null;const ot=new de(0,0,0,0);return{setMask:function(Ct){Q!==Ct&&!k&&(i.colorMask(Ct,Ct,Ct,Ct),Q=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,Tt,qt,Se,Xe){Xe===!0&&(Ct*=Se,Tt*=Se,qt*=Se),bt.set(Ct,Tt,qt,Se),ot.equals(bt)===!1&&(i.clearColor(Ct,Tt,qt,Se),ot.copy(bt))},reset:function(){k=!1,Q=null,ot.set(-1,0,0,0)}}}function n(){let k=!1,bt=!1,Q=null,ot=null,Ct=null;return{setReversed:function(Tt){if(bt!==Tt){const qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Se=Ct;Ct=null,this.setClear(Se)}bt=Tt},getReversed:function(){return bt},setTest:function(Tt){Tt?st(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Tt){Q!==Tt&&!k&&(i.depthMask(Tt),Q=Tt)},setFunc:function(Tt){if(bt&&(Tt=G_[Tt]),ot!==Tt){switch(Tt){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Tt}},setLocked:function(Tt){k=Tt},setClear:function(Tt){Ct!==Tt&&(bt&&(Tt=1-Tt),i.clearDepth(Tt),Ct=Tt)},reset:function(){k=!1,Q=null,ot=null,Ct=null,bt=!1}}}function s(){let k=!1,bt=null,Q=null,ot=null,Ct=null,Tt=null,qt=null,Se=null,Xe=null;return{setTest:function(le){k||(le?st(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(le){bt!==le&&!k&&(i.stencilMask(le),bt=le)},setFunc:function(le,En,Vn){(Q!==le||ot!==En||Ct!==Vn)&&(i.stencilFunc(le,En,Vn),Q=le,ot=En,Ct=Vn)},setOp:function(le,En,Vn){(Tt!==le||qt!==En||Se!==Vn)&&(i.stencilOp(le,En,Vn),Tt=le,qt=En,Se=Vn)},setLocked:function(le){k=le},setClear:function(le){Xe!==le&&(i.clearStencil(le),Xe=le)},reset:function(){k=!1,bt=null,Q=null,ot=null,Ct=null,Tt=null,qt=null,Se=null,Xe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},p={},d=new WeakMap,f=[],g=null,_=!1,m=null,u=null,x=null,M=null,v=null,T=null,S=null,b=new H(0,0,0),R=0,y=!1,w=null,C=null,U=null,F=null,B=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,O=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=O>=2);let q=null,tt={};const ct=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),lt=new de().fromArray(ct),z=new de().fromArray(ut);function K(k,bt,Q,ot){const Ct=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(k,Tt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Q;qt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(bt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Tt}const ht={};ht[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Rs),yt(!1),St(Tl),st(i.CULL_FACE),I(ei);function st(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function dt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function _t(k,bt){return p[k]!==bt?(i.bindFramebuffer(k,bt),p[k]=bt,k===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=bt),k===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function X(k,bt){let Q=f,ot=!1;if(k){Q=d.get(bt),Q===void 0&&(Q=[],d.set(bt,Q));const Ct=k.textures;if(Q.length!==Ct.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,qt=Ct.length;Tt<qt;Tt++)Q[Tt]=i.COLOR_ATTACHMENT0+Tt;Q.length=Ct.length,ot=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ot=!0);ot&&i.drawBuffers(Q)}function J(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const et={[Fi]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};et[mf]=i.MIN,et[gf]=i.MAX;const vt={[_f]:i.ZERO,[vf]:i.ONE,[xf]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[yf]:i.DST_ALPHA,[Mf]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(k,bt,Q,ot,Ct,Tt,qt,Se,Xe,le){if(k===ei){_===!0&&(dt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),k!==df){if(k!==m||le!==y){if((u!==Fi||v!==Fi)&&(i.blendEquation(i.FUNC_ADD),u=Fi,v=Fi),le)switch(k){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.ONE,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,M=null,T=null,S=null,b.set(0,0,0),R=0,m=k,y=le}return}Ct=Ct||bt,Tt=Tt||Q,qt=qt||ot,(bt!==u||Ct!==v)&&(i.blendEquationSeparate(et[bt],et[Ct]),u=bt,v=Ct),(Q!==x||ot!==M||Tt!==T||qt!==S)&&(i.blendFuncSeparate(vt[Q],vt[ot],vt[Tt],vt[qt]),x=Q,M=ot,T=Tt,S=qt),(Se.equals(b)===!1||Xe!==R)&&(i.blendColor(Se.r,Se.g,Se.b,Xe),b.copy(Se),R=Xe),m=k,y=!1}function Rt(k,bt){k.side===on?dt(i.CULL_FACE):st(i.CULL_FACE);let Q=k.side===Ze;bt&&(Q=!Q),yt(Q),k.blending===Es&&k.transparent===!1?I(ei):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ot=k.stencilWrite;a.setTest(ot),ot&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function St(k){k!==hf?(st(i.CULL_FACE),k!==C&&(k===Tl?i.cullFace(i.BACK):k===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),C=k}function Mt(k){k!==U&&(D&&i.lineWidth(k),U=k)}function zt(k,bt,Q){k?(st(i.POLYGON_OFFSET_FILL),(F!==bt||B!==Q)&&(i.polygonOffset(bt,Q),F=bt,B=Q)):dt(i.POLYGON_OFFSET_FILL)}function xt(k){k?st(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function P(k){k===void 0&&(k=i.TEXTURE0+$-1),q!==k&&(i.activeTexture(k),q=k)}function E(k,bt,Q){Q===void 0&&(q===null?Q=i.TEXTURE0+$-1:Q=q);let ot=tt[Q];ot===void 0&&(ot={type:void 0,texture:void 0},tt[Q]=ot),(ot.type!==k||ot.texture!==bt)&&(q!==Q&&(i.activeTexture(Q),q=Q),i.bindTexture(k,bt||ht[k]),ot.type=k,ot.texture=bt)}function W(){const k=tt[q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(k){lt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),lt.copy(k))}function Lt(k){z.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),z.copy(k))}function ne(k,bt){let Q=l.get(bt);Q===void 0&&(Q=new WeakMap,l.set(bt,Q));let ot=Q.get(k);ot===void 0&&(ot=i.getUniformBlockIndex(bt,k.name),Q.set(k,ot))}function jt(k,bt){const ot=l.get(bt).get(k);c.get(bt)!==ot&&(i.uniformBlockBinding(bt,ot,k.__bindingPointIndex),c.set(bt,ot))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,tt={},p={},d=new WeakMap,f=[],g=null,_=!1,m=null,u=null,x=null,M=null,v=null,T=null,S=null,b=new H(0,0,0),R=0,y=!1,w=null,C=null,U=null,F=null,B=null,lt.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:dt,bindFramebuffer:_t,drawBuffers:X,useProgram:J,setBlending:I,setMaterial:Rt,setFlipSided:yt,setCullFace:St,setLineWidth:Mt,setPolygonOffset:zt,setScissorTest:xt,activeTexture:P,bindTexture:E,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:rt,texImage2D:It,texImage3D:Vt,updateUBOMapping:ne,uniformBlockBinding:jt,texStorage2D:se,texStorage3D:pt,texSubImage2D:nt,texSubImage3D:Ut,compressedTexSubImage2D:Et,compressedTexSubImage3D:Pt,scissor:Xt,viewport:Lt,reset:xe}}function Mh(i,t,e,n){const s=W_(n);switch(e){case Vu:return i*t;case Xu:return i*t;case Yu:return i*t*2;case Zc:return i*t/s.components*s.byteLength;case jc:return i*t/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case Wu:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Jc:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case vc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $u:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W_(i){switch(i){case ci:case ku:return{byteLength:1,components:1};case fr:case Hu:case ni:return{byteLength:2,components:1};case qc:case $c:return{byteLength:2,components:4};case $i:case Yc:case kn:return{byteLength:4,components:1};case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function X_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap;let p;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):bo("canvas")}function _(P,E,W){let it=1;const rt=xt(P);if((rt.width>W||rt.height>W)&&(it=W/Math.max(rt.width,rt.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const nt=Math.floor(it*rt.width),Ut=Math.floor(it*rt.height);p===void 0&&(p=g(nt,Ut));const Et=E?g(nt,Ut):p;return Et.width=nt,Et.height=Ut,Et.getContext("2d").drawImage(P,0,0,nt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+nt+"x"+Ut+")."),Et}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function m(P){return P.generateMipmaps}function u(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,W,it,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=E;if(E===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),E===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),E===i.RGBA){const Ut=rt?No:ie.getTransfer(it);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=Ut===ue?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(P,E){let W;return P?E===null||E===$i||E===Ls?W=i.DEPTH24_STENCIL8:E===kn?W=i.DEPTH32F_STENCIL8:E===fr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===Ls?W=i.DEPTH_COMPONENT24:E===kn?W=i.DEPTH_COMPONENT32F:E===fr&&(W=i.DEPTH_COMPONENT16),W}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==zn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){const E=P.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&h.delete(E)}function b(P){const E=P.target;E.removeEventListener("dispose",b),w(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const W=P.source,it=d.get(W);if(it){const rt=it[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&y(P),Object.keys(it).length===0&&d.delete(W)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const W=P.source,it=d.get(W);delete it[E.__cacheKey],o.memory.textures--}function w(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let rt=0;rt<E.__webglFramebuffer[it].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[it][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=P.textures;for(let it=0,rt=W.length;it<rt;it++){const nt=n.get(W[it]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(W[it])}n.remove(P)}let C=0;function U(){C=0}function F(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function B(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function $(P,E){const W=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(W,P,E);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function D(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){z(W,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function O(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){z(W,P,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function N(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){K(W,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const q={[dr]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},tt={[mn]:i.NEAREST,[Df]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},ct={[Of]:i.NEVER,[Vf]:i.ALWAYS,[Bf]:i.LESS,[ju]:i.LEQUAL,[zf]:i.EQUAL,[Gf]:i.GEQUAL,[kf]:i.GREATER,[Hf]:i.NOTEQUAL};function ut(P,E){if(E.type===kn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===zn||E.magFilter===Go||E.magFilter===br||E.magFilter===Gi||E.minFilter===zn||E.minFilter===Go||E.minFilter===br||E.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,q[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,q[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,q[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,tt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,tt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mn||E.minFilter!==br&&E.minFilter!==Gi||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function lt(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));const it=E.source;let rt=d.get(it);rt===void 0&&(rt={},d.set(it,rt));const nt=B(E);if(nt!==P.__cacheKey){rt[nt]===void 0&&(rt[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[nt].usedTimes++;const Ut=rt[P.__cacheKey];Ut!==void 0&&(rt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&y(E)),P.__cacheKey=nt,P.__webglTexture=rt[nt].texture}return W}function z(P,E,W){let it=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=i.TEXTURE_3D);const rt=lt(P,E),nt=E.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+W);const Ut=n.get(nt);if(nt.version!==Ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);const Et=ie.getPrimaries(ie.workingColorSpace),Pt=E.colorSpace===Jn?null:ie.getPrimaries(E.colorSpace),se=E.colorSpace===Jn||Et===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let pt=_(E.image,!1,s.maxTextureSize);pt=zt(E,pt);const It=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type);let Xt=M(E.internalFormat,It,Vt,E.colorSpace,E.isVideoTexture);ut(it,E);let Lt;const ne=E.mipmaps,jt=E.isVideoTexture!==!0,xe=Ut.__version===void 0||rt===!0,k=nt.dataReady,bt=T(E,pt);if(E.isDepthTexture)Xt=v(E.format===Ds,E.type),xe&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Xt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,pt.width,pt.height,0,It,Vt,null));else if(E.isDataTexture)if(ne.length>0){jt&&xe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,ne[0].width,ne[0].height);for(let Q=0,ot=ne.length;Q<ot;Q++)Lt=ne[Q],jt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Lt.width,Lt.height,It,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,Lt.width,Lt.height,0,It,Vt,Lt.data);E.generateMipmaps=!1}else jt?(xe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,pt.width,pt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,It,Vt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,pt.width,pt.height,0,It,Vt,pt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){jt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,ne[0].width,ne[0].height,pt.depth);for(let Q=0,ot=ne.length;Q<ot;Q++)if(Lt=ne[Q],E.format!==In)if(It!==null)if(jt){if(k)if(E.layerUpdates.size>0){const Ct=Mh(Lt.width,Lt.height,E.format,E.type);for(const Tt of E.layerUpdates){const qt=Lt.data.subarray(Tt*Ct/Lt.data.BYTES_PER_ELEMENT,(Tt+1)*Ct/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Tt,Lt.width,Lt.height,1,It,qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Lt.width,Lt.height,pt.depth,It,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,Lt.width,Lt.height,pt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Lt.width,Lt.height,pt.depth,It,Vt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,Lt.width,Lt.height,pt.depth,0,It,Vt,Lt.data)}else{jt&&xe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,ne[0].width,ne[0].height);for(let Q=0,ot=ne.length;Q<ot;Q++)Lt=ne[Q],E.format!==In?It!==null?jt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Lt.width,Lt.height,It,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Xt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Lt.width,Lt.height,It,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,Lt.width,Lt.height,0,It,Vt,Lt.data)}else if(E.isDataArrayTexture)if(jt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,pt.width,pt.height,pt.depth),k)if(E.layerUpdates.size>0){const Q=Mh(pt.width,pt.height,E.format,E.type);for(const ot of E.layerUpdates){const Ct=pt.data.subarray(ot*Q/pt.data.BYTES_PER_ELEMENT,(ot+1)*Q/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,pt.width,pt.height,1,It,Vt,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,It,Vt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,pt.width,pt.height,pt.depth,0,It,Vt,pt.data);else if(E.isData3DTexture)jt?(xe&&e.texStorage3D(i.TEXTURE_3D,bt,Xt,pt.width,pt.height,pt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,It,Vt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,pt.width,pt.height,pt.depth,0,It,Vt,pt.data);else if(E.isFramebufferTexture){if(xe)if(jt)e.texStorage2D(i.TEXTURE_2D,bt,Xt,pt.width,pt.height);else{let Q=pt.width,ot=pt.height;for(let Ct=0;Ct<bt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Xt,Q,ot,0,It,Vt,null),Q>>=1,ot>>=1}}else if(ne.length>0){if(jt&&xe){const Q=xt(ne[0]);e.texStorage2D(i.TEXTURE_2D,bt,Xt,Q.width,Q.height)}for(let Q=0,ot=ne.length;Q<ot;Q++)Lt=ne[Q],jt?k&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It,Vt,Lt):e.texImage2D(i.TEXTURE_2D,Q,Xt,It,Vt,Lt);E.generateMipmaps=!1}else if(jt){if(xe){const Q=xt(pt);e.texStorage2D(i.TEXTURE_2D,bt,Xt,Q.width,Q.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Vt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,It,Vt,pt);m(E)&&u(it),Ut.__version=nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function K(P,E,W){if(E.image.length!==6)return;const it=lt(P,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const nt=n.get(rt);if(rt.version!==nt.__version||it===!0){e.activeTexture(i.TEXTURE0+W);const Ut=ie.getPrimaries(ie.workingColorSpace),Et=E.colorSpace===Jn?null:ie.getPrimaries(E.colorSpace),Pt=E.colorSpace===Jn||Ut===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const se=E.isCompressedTexture||E.image[0].isCompressedTexture,pt=E.image[0]&&E.image[0].isDataTexture,It=[];for(let ot=0;ot<6;ot++)!se&&!pt?It[ot]=_(E.image[ot],!0,s.maxCubemapSize):It[ot]=pt?E.image[ot].image:E.image[ot],It[ot]=zt(E,It[ot]);const Vt=It[0],Xt=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),ne=M(E.internalFormat,Xt,Lt,E.colorSpace),jt=E.isVideoTexture!==!0,xe=nt.__version===void 0||it===!0,k=rt.dataReady;let bt=T(E,Vt);ut(i.TEXTURE_CUBE_MAP,E);let Q;if(se){jt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ne,Vt.width,Vt.height);for(let ot=0;ot<6;ot++){Q=It[ot].mipmaps;for(let Ct=0;Ct<Q.length;Ct++){const Tt=Q[Ct];E.format!==In?Xt!==null?jt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,Tt.width,Tt.height,Xt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,ne,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,Tt.width,Tt.height,Xt,Lt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,ne,Tt.width,Tt.height,0,Xt,Lt,Tt.data)}}}else{if(Q=E.mipmaps,jt&&xe){Q.length>0&&bt++;const ot=xt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(pt){jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,It[ot].width,It[ot].height,Xt,Lt,It[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,It[ot].width,It[ot].height,0,Xt,Lt,It[ot].data);for(let Ct=0;Ct<Q.length;Ct++){const qt=Q[Ct].image[ot].image;jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,qt.width,qt.height,Xt,Lt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,ne,qt.width,qt.height,0,Xt,Lt,qt.data)}}else{jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Xt,Lt,It[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Xt,Lt,It[ot]);for(let Ct=0;Ct<Q.length;Ct++){const Tt=Q[Ct];jt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,Xt,Lt,Tt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,ne,Xt,Lt,Tt.image[ot])}}}m(E)&&u(i.TEXTURE_CUBE_MAP),nt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ht(P,E,W,it,rt,nt){const Ut=r.convert(W.format,W.colorSpace),Et=r.convert(W.type),Pt=M(W.internalFormat,Ut,Et,W.colorSpace),se=n.get(E),pt=n.get(W);if(pt.__renderTarget=E,!se.__hasExternalTextures){const It=Math.max(1,E.width>>nt),Vt=Math.max(1,E.height>>nt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,nt,Pt,It,Vt,E.depth,0,Ut,Et,null):e.texImage2D(rt,nt,Pt,It,Vt,0,Ut,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,rt,pt.__webglTexture,0,yt(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,rt,pt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const it=E.depthTexture,rt=it&&it.isDepthTexture?it.type:null,nt=v(E.stencilBuffer,rt),Ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=yt(E);St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,nt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{const it=E.textures;for(let rt=0;rt<it.length;rt++){const nt=it[rt],Ut=r.convert(nt.format,nt.colorSpace),Et=r.convert(nt.type),Pt=M(nt.internalFormat,Ut,Et,nt.colorSpace),se=yt(E);W&&St(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Pt,E.width,E.height):St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Pt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),$(E.depthTexture,0);const rt=it.__webglTexture,nt=yt(E);if(E.depthTexture.format===Ts)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===Ds)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function _t(P){const E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const it=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",rt)};it.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=it}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");dt(E.__webglFramebuffer,P)}else if(W){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=i.createRenderbuffer(),st(E.__webglDepthbuffer[it],P,!1);else{const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(P,E,W){const it=n.get(P);E!==void 0&&ht(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&_t(P)}function J(P){const E=P.texture,W=n.get(P),it=n.get(E);P.addEventListener("dispose",b);const rt=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Ut=rt.length>1;if(Ut||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=E.version,o.memory.textures++),nt){W.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[Et]=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)W.__webglFramebuffer[Et][Pt]=i.createFramebuffer()}else W.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Et=0;Et<E.mipmaps.length;Et++)W.__webglFramebuffer[Et]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Et=0,Pt=rt.length;Et<Pt;Et++){const se=n.get(rt[Et]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Et=0;Et<rt.length;Et++){const Pt=rt[Et];W.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Et]);const se=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),It=M(Pt.internalFormat,se,pt,Pt.colorSpace,P.isXRRenderTarget===!0),Vt=yt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,It,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,W.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),st(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ut(i.TEXTURE_CUBE_MAP,E);for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)ht(W.__webglFramebuffer[Et][Pt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pt);else ht(W.__webglFramebuffer[Et],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(E)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Et=0,Pt=rt.length;Et<Pt;Et++){const se=rt[Et],pt=n.get(se);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),ut(i.TEXTURE_2D,se),ht(W.__webglFramebuffer,P,se,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),m(se)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,it.__webglTexture),ut(Et,E),E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)ht(W.__webglFramebuffer[Pt],P,E,i.COLOR_ATTACHMENT0,Et,Pt);else ht(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Et,0);m(E)&&u(Et),e.unbindTexture()}P.depthBuffer&&_t(P)}function et(P){const E=P.textures;for(let W=0,it=E.length;W<it;W++){const rt=E[W];if(m(rt)){const nt=x(P),Ut=n.get(rt).__webglTexture;e.bindTexture(nt,Ut),u(nt),e.unbindTexture()}}}const vt=[],I=[];function Rt(P){if(P.samples>0){if(St(P)===!1){const E=P.textures,W=P.width,it=P.height;let rt=i.COLOR_BUFFER_BIT;const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),Et=E.length>1;if(Et)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const se=n.get(E[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,rt,i.NEAREST),c===!0&&(vt.length=0,I.length=0,vt.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(nt),I.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const se=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function St(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function zt(P,E){const W=P.colorSpace,it=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Os&&W!==Jn&&(ie.getTransfer(W)===ue?(it!==In||rt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=N,this.rebindTextures=X,this.setupRenderTarget=J,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=St}function Y_(i,t){function e(n,s=Jn){let r;const o=ie.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.BYTE;if(n===Hu)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Yc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===In)return i.RGBA;if(n===Xu)return i.LUMINANCE;if(n===Yu)return i.LUMINANCE_ALPHA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===qu)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Ja||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===vc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$u||n===Mc||n===yc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class q_ extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ke extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $_={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`;class K_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:Z_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J_ extends Bs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,d=null,f=null,g=null;const _=new K_,m=e.getContextAttributes();let u=null,x=null;const M=[],v=[],T=new Gt;let S=null;const b=new fn;b.viewport=new de;const R=new fn;R.viewport=new de;const y=[b,R],w=new q_;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=M[z];return K===void 0&&(K=new _a,M[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=M[z];return K===void 0&&(K=new _a,M[z]=K),K.getGripSpace()},this.getHand=function(z){let K=M[z];return K===void 0&&(K=new _a,M[z]=K),K.getHandSpace()};function F(z){const K=v.indexOf(z.inputSource);if(K===-1)return;const ht=M[K];ht!==void 0&&(ht.update(z.inputSource,z.frame,l||o),ht.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let z=0;z<M.length;z++){const K=v[z];K!==null&&(v[z]=null,M[z].disconnect(K))}C=null,U=null,_.reset(),t.setRenderTarget(u),f=null,d=null,p=null,s=null,x=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ln(f.framebufferWidth,f.framebufferHeight,{format:In,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,ht=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?Ds:Ts,ht=m.stencil?Ls:$i);const dt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};p=new XRWebGLBinding(s,e),d=p.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ln(d.textureWidth,d.textureHeight,{format:In,type:ci,depthTexture:new ld(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(z){for(let K=0;K<z.removed.length;K++){const ht=z.removed[K],st=v.indexOf(ht);st>=0&&(v[st]=null,M[st].disconnect(ht))}for(let K=0;K<z.added.length;K++){const ht=z.added[K];let st=v.indexOf(ht);if(st===-1){for(let _t=0;_t<M.length;_t++)if(_t>=v.length){v.push(ht),st=_t;break}else if(v[_t]===null){v[_t]=ht,st=_t;break}if(st===-1)break}const dt=M[st];dt&&dt.connect(ht)}}const D=new L,O=new L;function N(z,K,ht){D.setFromMatrixPosition(K.matrixWorld),O.setFromMatrixPosition(ht.matrixWorld);const st=D.distanceTo(O),dt=K.projectionMatrix.elements,_t=ht.projectionMatrix.elements,X=dt[14]/(dt[10]-1),J=dt[14]/(dt[10]+1),et=(dt[9]+1)/dt[5],vt=(dt[9]-1)/dt[5],I=(dt[8]-1)/dt[0],Rt=(_t[8]+1)/_t[0],yt=X*I,St=X*Rt,Mt=st/(-I+Rt),zt=Mt*-I;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(zt),z.translateZ(Mt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),dt[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const xt=X+Mt,P=J+Mt,E=yt-zt,W=St+(st-zt),it=et*J/P*xt,rt=vt*J/P*xt;z.projectionMatrix.makePerspective(E,W,it,rt,xt,P),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function q(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let K=z.near,ht=z.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),w.near=R.near=b.near=K,w.far=R.far=b.far=ht,(C!==w.near||U!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,U=w.far),b.layers.mask=z.layers.mask|2,R.layers.mask=z.layers.mask|4,w.layers.mask=b.layers.mask|R.layers.mask;const st=z.parent,dt=w.cameras;q(w,st);for(let _t=0;_t<dt.length;_t++)q(dt[_t],st);dt.length===2?N(w,b,R):w.projectionMatrix.copy(b.projectionMatrix),tt(z,w,st)};function tt(z,K,ht){ht===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(ht.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Sc*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let ct=null;function ut(z,K){if(h=K.getViewerPose(l||o),g=K,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let st=!1;ht.length!==w.cameras.length&&(w.cameras.length=0,st=!0);for(let _t=0;_t<ht.length;_t++){const X=ht[_t];let J=null;if(f!==null)J=f.getViewport(X);else{const vt=p.getViewSubImage(d,X);J=vt.viewport,_t===0&&(t.setRenderTargetTextures(x,vt.colorTexture,d.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(x))}let et=y[_t];et===void 0&&(et=new fn,et.layers.enable(_t),et.viewport=new de,y[_t]=et),et.matrix.fromArray(X.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(X.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(J.x,J.y,J.width,J.height),_t===0&&(w.matrix.copy(et.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),st===!0&&w.cameras.push(et)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const _t=p.getDepthInformation(ht[0]);_t&&_t.isValid&&_t.texture&&_.init(t,_t,s.renderState)}}for(let ht=0;ht<M.length;ht++){const st=v[ht],dt=M[ht];st!==null&&dt!==void 0&&dt.update(st,K,l||o)}ct&&ct(z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const lt=new cd;lt.setAnimationLoop(ut),this.setAnimationLoop=function(z){ct=z},this.dispose=function(){}}}const Pi=new bn,Q_=new ee;function tv(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,rd(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,x,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),p(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),d(m,u),u.isMeshPhysicalMaterial&&f(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,x,M):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ze&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ze&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const x=t.get(u),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Pi.copy(v),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(Pi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,x,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*x,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,x){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ze&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const x=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(x,T);const S=t.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function h(x){const M=p();x.__bindingPointIndex=M;const v=i.createBuffer(),T=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function p(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,b=v.length;S<b;S++){const R=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,w=R.length;y<w;y++){const C=R[y];if(f(C,S,y,T)===!0){const U=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let $=0;$<F.length;$++){const D=F[$],O=_(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,U+B,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,B),B+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,T){const S=x.value,b=M+"_"+v;if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:T[b]=S.clone(),!0;{const R=T[b];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[b]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){const M=x.uniforms;let v=0;const T=16;for(let b=0,R=M.length;b<R;b++){const y=Array.isArray(M[b])?M[b]:[M[b]];for(let w=0,C=y.length;w<C;w++){const U=y[w],F=Array.isArray(U.value)?U.value:[U.value];for(let B=0,$=F.length;B<$;B++){const D=F[B],O=_(D),N=v%T,q=N%O.boundary,tt=N+q;v+=q,tt!==0&&T-tt<O.storage&&(v+=T-tt),U.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=O.storage}}}const S=v%T;return S>0&&(v+=T-S),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}class nv{constructor(t={}){const{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=xi,this.toneMappingExposure=1;const v=this;let T=!1,S=0,b=0,R=null,y=-1,w=null;const C=new de,U=new de;let F=null;const B=new H(0);let $=0,D=e.width,O=e.height,N=1,q=null,tt=null;const ct=new de(0,0,D,O),ut=new de(0,0,D,O);let lt=!1;const z=new Qc;let K=!1,ht=!1;const st=new ee,dt=new ee,_t=new L,X=new de,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function vt(){return R===null?N:1}let I=n;function Rt(A,G){return e.getContext(A,G)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),I===null){const G="webgl2";if(I=Rt(G,A),I===null)throw Rt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let yt,St,Mt,zt,xt,P,E,W,it,rt,nt,Ut,Et,Pt,se,pt,It,Vt,Xt,Lt,ne,jt,xe,k;function bt(){yt=new ag(I),yt.init(),jt=new Y_(I,yt),St=new eg(I,yt,t,jt),Mt=new V_(I,yt),St.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),zt=new hg(I),xt=new C_,P=new X_(I,yt,Mt,xt,St,jt,zt),E=new ig(v),W=new og(v),it=new _p(I),xe=new Qm(I,it),rt=new cg(I,it,zt,xe),nt=new dg(I,rt,it,zt),Xt=new ug(I,St,P),pt=new ng(xt),Ut=new A_(v,E,W,yt,St,xe,pt),Et=new tv(v,xt),Pt=new P_,se=new F_(yt),Vt=new Jm(v,E,W,Mt,nt,f,c),It=new H_(v,nt,St),k=new ev(I,zt,St,Mt),Lt=new tg(I,yt,zt),ne=new lg(I,yt,zt),zt.programs=Ut.programs,v.capabilities=St,v.extensions=yt,v.properties=xt,v.renderLists=Pt,v.shadowMap=It,v.state=Mt,v.info=zt}bt();const Q=new J_(v,I);this.xr=Q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(D,O,!1))},this.getSize=function(A){return A.set(D,O)},this.setSize=function(A,G,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=A,O=G,e.width=Math.floor(A*N),e.height=Math.floor(G*N),Z===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(D*N,O*N).floor()},this.setDrawingBufferSize=function(A,G,Z){D=A,O=G,N=Z,e.width=Math.floor(A*Z),e.height=Math.floor(G*Z),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ct)},this.setViewport=function(A,G,Z,j){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,G,Z,j),Mt.viewport(C.copy(ct).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,G,Z,j){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,G,Z,j),Mt.scissor(U.copy(ut).multiplyScalar(N).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){Mt.setScissorTest(lt=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){tt=A},this.getClearColor=function(A){return A.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(A=!0,G=!0,Z=!0){let j=0;if(A){let V=!1;if(R!==null){const mt=R.texture.format;V=mt===Jc||mt===Kc||mt===jc}if(V){const mt=R.texture.type,At=mt===ci||mt===$i||mt===fr||mt===Ls||mt===qc||mt===$c,Nt=Vt.getClearColor(),Ft=Vt.getClearAlpha(),Yt=Nt.r,$t=Nt.g,Ot=Nt.b;At?(g[0]=Yt,g[1]=$t,g[2]=Ot,g[3]=Ft,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Yt,_[1]=$t,_[2]=Ot,_[3]=Ft,I.clearBufferiv(I.COLOR,0,_))}else j|=I.COLOR_BUFFER_BIT}G&&(j|=I.DEPTH_BUFFER_BIT),Z&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Pt.dispose(),se.dispose(),xt.dispose(),E.dispose(),W.dispose(),nt.dispose(),xe.dispose(),k.dispose(),Ut.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ul),Q.removeEventListener("sessionend",dl),bi.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=zt.autoReset,G=It.enabled,Z=It.autoUpdate,j=It.needsUpdate,V=It.type;bt(),zt.autoReset=A,It.enabled=G,It.autoUpdate=Z,It.needsUpdate=j,It.type=V}function Tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){const G=A.target;G.removeEventListener("dispose",qt),Se(G)}function Se(A){Xe(A),xt.remove(A)}function Xe(A){const G=xt.get(A).programs;G!==void 0&&(G.forEach(function(Z){Ut.releaseProgram(Z)}),A.isShaderMaterial&&Ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Z,j,V,mt){G===null&&(G=J);const At=V.isMesh&&V.matrixWorld.determinant()<0,Nt=Id(A,G,Z,j,V);Mt.setMaterial(j,At);let Ft=Z.index,Yt=1;if(j.wireframe===!0){if(Ft=rt.getWireframeAttribute(Z),Ft===void 0)return;Yt=2}const $t=Z.drawRange,Ot=Z.attributes.position;let re=$t.start*Yt,Me=($t.start+$t.count)*Yt;mt!==null&&(re=Math.max(re,mt.start*Yt),Me=Math.min(Me,(mt.start+mt.count)*Yt)),Ft!==null?(re=Math.max(re,0),Me=Math.min(Me,Ft.count)):Ot!=null&&(re=Math.max(re,0),Me=Math.min(Me,Ot.count));const ye=Me-re;if(ye<0||ye===1/0)return;xe.setup(V,j,Nt,Z,Ft);let nn,ae=Lt;if(Ft!==null&&(nn=it.get(Ft),ae=ne,ae.setIndex(nn)),V.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*vt()),ae.setMode(I.LINES)):ae.setMode(I.TRIANGLES);else if(V.isLine){let Bt=j.linewidth;Bt===void 0&&(Bt=1),Mt.setLineWidth(Bt*vt()),V.isLineSegments?ae.setMode(I.LINES):V.isLineLoop?ae.setMode(I.LINE_LOOP):ae.setMode(I.LINE_STRIP)}else V.isPoints?ae.setMode(I.POINTS):V.isSprite&&ae.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ae.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Bt=V._multiDrawStarts,Wn=V._multiDrawCounts,ce=V._multiDrawCount,Tn=Ft?it.get(Ft).bytesPerElement:1,ts=xt.get(j).currentProgram.getUniforms();for(let hn=0;hn<ce;hn++)ts.setValue(I,"_gl_DrawID",hn),ae.render(Bt[hn]/Tn,Wn[hn])}else if(V.isInstancedMesh)ae.renderInstances(re,ye,V.count);else if(Z.isInstancedBufferGeometry){const Bt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Wn=Math.min(Z.instanceCount,Bt);ae.renderInstances(re,ye,Wn)}else ae.render(re,ye)};function le(A,G,Z){A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,yr(A,G,Z),A.side=wi,A.needsUpdate=!0,yr(A,G,Z),A.side=on):yr(A,G,Z)}this.compile=function(A,G,Z=null){Z===null&&(Z=A),u=se.get(Z),u.init(G),M.push(u),Z.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),A!==Z&&A.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const j=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const mt=V.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){const Nt=mt[At];le(Nt,Z,V),j.add(Nt)}else le(mt,Z,V),j.add(mt)}),M.pop(),u=null,j},this.compileAsync=function(A,G,Z=null){const j=this.compile(A,G,Z);return new Promise(V=>{function mt(){if(j.forEach(function(At){xt.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){V(A);return}setTimeout(mt,10)}yt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let En=null;function Vn(A){En&&En(A)}function ul(){bi.stop()}function dl(){bi.start()}const bi=new cd;bi.setAnimationLoop(Vn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(A){En=A,Q.setAnimationLoop(A),A===null?bi.stop():bi.start()},Q.addEventListener("sessionstart",ul),Q.addEventListener("sessionend",dl),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,G,R),u=se.get(A,M.length),u.init(G),M.push(u),dt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(dt),ht=this.localClippingEnabled,K=pt.init(this.clippingPlanes,ht),m=Pt.get(A,x.length),m.init(),x.push(m),Q.enabled===!0&&Q.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&zo(mt,G,-1/0,v.sortObjects)}zo(A,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(q,tt),et=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,et&&Vt.addToRenderList(m,A),this.info.render.frame++,K===!0&&pt.beginShadows();const Z=u.state.shadowsArray;It.render(Z,A,G),K===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,V=m.transmissive;if(u.setupLights(),G.isArrayCamera){const mt=G.cameras;if(V.length>0)for(let At=0,Nt=mt.length;At<Nt;At++){const Ft=mt[At];pl(j,V,A,Ft)}et&&Vt.render(A);for(let At=0,Nt=mt.length;At<Nt;At++){const Ft=mt[At];fl(m,A,Ft,Ft.viewport)}}else V.length>0&&pl(j,V,A,G),et&&Vt.render(A),fl(m,A,G);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,G),xe.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(u=M[M.length-1],K===!0&&pt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function zo(A,G,Z,j){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||z.intersectsSprite(A)){j&&X.setFromMatrixPosition(A.matrixWorld).applyMatrix4(dt);const At=nt.update(A),Nt=A.material;Nt.visible&&m.push(A,At,Nt,Z,X.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||z.intersectsObject(A))){const At=nt.update(A),Nt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),X.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),X.copy(At.boundingSphere.center)),X.applyMatrix4(A.matrixWorld).applyMatrix4(dt)),Array.isArray(Nt)){const Ft=At.groups;for(let Yt=0,$t=Ft.length;Yt<$t;Yt++){const Ot=Ft[Yt],re=Nt[Ot.materialIndex];re&&re.visible&&m.push(A,At,re,Z,X.z,Ot)}}else Nt.visible&&m.push(A,At,Nt,Z,X.z,null)}}const mt=A.children;for(let At=0,Nt=mt.length;At<Nt;At++)zo(mt[At],G,Z,j)}function fl(A,G,Z,j){const V=A.opaque,mt=A.transmissive,At=A.transparent;u.setupLightsView(Z),K===!0&&pt.setGlobalState(v.clippingPlanes,Z),j&&Mt.viewport(C.copy(j)),V.length>0&&Mr(V,G,Z),mt.length>0&&Mr(mt,G,Z),At.length>0&&Mr(At,G,Z),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function pl(A,G,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new Ln(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?ni:ci,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const mt=u.state.transmissionRenderTarget[j.id],At=j.viewport||C;mt.setSize(At.z,At.w);const Nt=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(B),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),et&&Vt.render(Z);const Ft=v.toneMapping;v.toneMapping=xi;const Yt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),K===!0&&pt.setGlobalState(v.clippingPlanes,j),Mr(A,Z,j),P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ot=0,re=G.length;Ot<re;Ot++){const Me=G[Ot],ye=Me.object,nn=Me.geometry,ae=Me.material,Bt=Me.group;if(ae.side===on&&ye.layers.test(j.layers)){const Wn=ae.side;ae.side=Ze,ae.needsUpdate=!0,ml(ye,Z,j,nn,ae,Bt),ae.side=Wn,ae.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt))}v.setRenderTarget(Nt),v.setClearColor(B,$),Yt!==void 0&&(j.viewport=Yt),v.toneMapping=Ft}function Mr(A,G,Z){const j=G.isScene===!0?G.overrideMaterial:null;for(let V=0,mt=A.length;V<mt;V++){const At=A[V],Nt=At.object,Ft=At.geometry,Yt=j===null?At.material:j,$t=At.group;Nt.layers.test(Z.layers)&&ml(Nt,G,Z,Ft,Yt,$t)}}function ml(A,G,Z,j,V,mt){A.onBeforeRender(v,G,Z,j,V,mt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(v,G,Z,j,A,mt),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=Ze,V.needsUpdate=!0,v.renderBufferDirect(Z,G,j,V,A,mt),V.side=wi,V.needsUpdate=!0,v.renderBufferDirect(Z,G,j,V,A,mt),V.side=on):v.renderBufferDirect(Z,G,j,V,A,mt),A.onAfterRender(v,G,Z,j,V,mt)}function yr(A,G,Z){G.isScene!==!0&&(G=J);const j=xt.get(A),V=u.state.lights,mt=u.state.shadowsArray,At=V.state.version,Nt=Ut.getParameters(A,V.state,mt,G,Z),Ft=Ut.getProgramCacheKey(Nt);let Yt=j.programs;j.environment=A.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(A.isMeshStandardMaterial?W:E).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Yt===void 0&&(A.addEventListener("dispose",qt),Yt=new Map,j.programs=Yt);let $t=Yt.get(Ft);if($t!==void 0){if(j.currentProgram===$t&&j.lightsStateVersion===At)return _l(A,Nt),$t}else Nt.uniforms=Ut.getUniforms(A),A.onBeforeCompile(Nt,v),$t=Ut.acquireProgram(Nt,Ft),Yt.set(Ft,$t),j.uniforms=Nt.uniforms;const Ot=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=pt.uniform),_l(A,Nt),j.needsLights=Dd(A),j.lightsStateVersion=At,j.needsLights&&(Ot.ambientLightColor.value=V.state.ambient,Ot.lightProbe.value=V.state.probe,Ot.directionalLights.value=V.state.directional,Ot.directionalLightShadows.value=V.state.directionalShadow,Ot.spotLights.value=V.state.spot,Ot.spotLightShadows.value=V.state.spotShadow,Ot.rectAreaLights.value=V.state.rectArea,Ot.ltc_1.value=V.state.rectAreaLTC1,Ot.ltc_2.value=V.state.rectAreaLTC2,Ot.pointLights.value=V.state.point,Ot.pointLightShadows.value=V.state.pointShadow,Ot.hemisphereLights.value=V.state.hemi,Ot.directionalShadowMap.value=V.state.directionalShadowMap,Ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ot.spotShadowMap.value=V.state.spotShadowMap,Ot.spotLightMatrix.value=V.state.spotLightMatrix,Ot.spotLightMap.value=V.state.spotLightMap,Ot.pointShadowMap.value=V.state.pointShadowMap,Ot.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=$t,j.uniformsList=null,$t}function gl(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=go.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function _l(A,G){const Z=xt.get(A);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function Id(A,G,Z,j,V){G.isScene!==!0&&(G=J),P.resetTextureUnits();const mt=G.fog,At=j.isMeshStandardMaterial?G.environment:null,Nt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Os,Ft=(j.isMeshStandardMaterial?W:E).get(j.envMap||At),Yt=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ot=!!Z.morphAttributes.position,re=!!Z.morphAttributes.normal,Me=!!Z.morphAttributes.color;let ye=xi;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=v.toneMapping);const nn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ae=nn!==void 0?nn.length:0,Bt=xt.get(j),Wn=u.state.lights;if(K===!0&&(ht===!0||A!==w)){const _n=A===w&&j.id===y;pt.setState(j,A,_n)}let ce=!1;j.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Wn.state.version||Bt.outputColorSpace!==Nt||V.isBatchedMesh&&Bt.batching===!1||!V.isBatchedMesh&&Bt.batching===!0||V.isBatchedMesh&&Bt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Bt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Bt.instancing===!1||!V.isInstancedMesh&&Bt.instancing===!0||V.isSkinnedMesh&&Bt.skinning===!1||!V.isSkinnedMesh&&Bt.skinning===!0||V.isInstancedMesh&&Bt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Bt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Bt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Bt.instancingMorph===!1&&V.morphTexture!==null||Bt.envMap!==Ft||j.fog===!0&&Bt.fog!==mt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==pt.numPlanes||Bt.numIntersection!==pt.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==$t||Bt.morphTargets!==Ot||Bt.morphNormals!==re||Bt.morphColors!==Me||Bt.toneMapping!==ye||Bt.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,Bt.__version=j.version);let Tn=Bt.currentProgram;ce===!0&&(Tn=yr(j,G,V));let ts=!1,hn=!1,Ws=!1;const we=Tn.getUniforms(),Nn=Bt.uniforms;if(Mt.useProgram(Tn.program)&&(ts=!0,hn=!0,Ws=!0),j.id!==y&&(y=j.id,hn=!0),ts||w!==A){Mt.buffers.depth.getReversed()?(st.copy(A.projectionMatrix),qf(st),$f(st),we.setValue(I,"projectionMatrix",st)):we.setValue(I,"projectionMatrix",A.projectionMatrix),we.setValue(I,"viewMatrix",A.matrixWorldInverse);const li=we.map.cameraPosition;li!==void 0&&li.setValue(I,_t.setFromMatrixPosition(A.matrixWorld)),St.logarithmicDepthBuffer&&we.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&we.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,hn=!0,Ws=!0)}if(V.isSkinnedMesh){we.setOptional(I,V,"bindMatrix"),we.setOptional(I,V,"bindMatrixInverse");const _n=V.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),we.setValue(I,"boneTexture",_n.boneTexture,P))}V.isBatchedMesh&&(we.setOptional(I,V,"batchingTexture"),we.setValue(I,"batchingTexture",V._matricesTexture,P),we.setOptional(I,V,"batchingIdTexture"),we.setValue(I,"batchingIdTexture",V._indirectTexture,P),we.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&we.setValue(I,"batchingColorTexture",V._colorsTexture,P));const Xs=Z.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Xt.update(V,Z,Tn),(hn||Bt.receiveShadow!==V.receiveShadow)&&(Bt.receiveShadow=V.receiveShadow,we.setValue(I,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Nn.envMap.value=Ft,Nn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Nn.envMapIntensity.value=G.environmentIntensity),hn&&(we.setValue(I,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Ld(Nn,Ws),mt&&j.fog===!0&&Et.refreshFogUniforms(Nn,mt),Et.refreshMaterialUniforms(Nn,j,N,O,u.state.transmissionRenderTarget[A.id]),go.upload(I,gl(Bt),Nn,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(go.upload(I,gl(Bt),Nn,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&we.setValue(I,"center",V.center),we.setValue(I,"modelViewMatrix",V.modelViewMatrix),we.setValue(I,"normalMatrix",V.normalMatrix),we.setValue(I,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const _n=j.uniformsGroups;for(let li=0,hi=_n.length;li<hi;li++){const vl=_n[li];k.update(vl,Tn),k.bind(vl,Tn)}}return Tn}function Ld(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Dd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,G,Z){xt.get(A.texture).__webglTexture=G,xt.get(A.depthTexture).__webglTexture=Z;const j=xt.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){const Z=xt.get(A);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,Z=0){R=A,S=G,b=Z;let j=!0,V=null,mt=!1,At=!1;if(A){const Ft=xt.get(A);if(Ft.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Ft.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ft.__hasExternalTextures)P.rebindTextures(A,xt.get(A.texture).__webglTexture,xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ot=A.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&xt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Yt=A.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(At=!0);const $t=xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[G])?V=$t[G][Z]:V=$t[G],mt=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?V=xt.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?V=$t[Z]:V=$t,C.copy(A.viewport),U.copy(A.scissor),F=A.scissorTest}else C.copy(ct).multiplyScalar(N).floor(),U.copy(ut).multiplyScalar(N).floor(),F=lt;if(Mt.bindFramebuffer(I.FRAMEBUFFER,V)&&j&&Mt.drawBuffers(A,V),Mt.viewport(C),Mt.scissor(U),Mt.setScissorTest(F),mt){const Ft=xt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ft.__webglTexture,Z)}else if(At){const Ft=xt.get(A.texture),Yt=G||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,Z||0,Yt)}y=-1},this.readRenderTargetPixels=function(A,G,Z,j,V,mt,At){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){Mt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{const Ft=A.texture,Yt=Ft.format,$t=Ft.type;if(!St.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-j&&Z>=0&&Z<=A.height-V&&I.readPixels(G,Z,j,V,jt.convert(Yt),jt.convert($t),mt)}finally{const Ft=R!==null?xt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,G,Z,j,V,mt,At){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){const Ft=A.texture,Yt=Ft.format,$t=Ft.type;if(!St.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-j&&Z>=0&&Z<=A.height-V){Mt.bindFramebuffer(I.FRAMEBUFFER,Nt);const Ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.bufferData(I.PIXEL_PACK_BUFFER,mt.byteLength,I.STREAM_READ),I.readPixels(G,Z,j,V,jt.convert(Yt),jt.convert($t),0);const re=R!==null?xt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,re);const Me=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Yf(I,Me,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,mt),I.deleteBuffer(Ot),I.deleteSync(Me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,Z=0){A.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);const j=Math.pow(2,-Z),V=Math.floor(A.image.width*j),mt=Math.floor(A.image.height*j),At=G!==null?G.x:0,Nt=G!==null?G.y:0;P.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,At,Nt,V,mt),Mt.unbindTexture()},this.copyTextureToTexture=function(A,G,Z=null,j=null,V=0){A.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],G=arguments[2],V=arguments[3]||0,Z=null);let mt,At,Nt,Ft,Yt,$t,Ot,re,Me;const ye=A.isCompressedTexture?A.mipmaps[V]:A.image;Z!==null?(mt=Z.max.x-Z.min.x,At=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,Ft=Z.min.x,Yt=Z.min.y,$t=Z.isBox3?Z.min.z:0):(mt=ye.width,At=ye.height,Nt=ye.depth||1,Ft=0,Yt=0,$t=0),j!==null?(Ot=j.x,re=j.y,Me=j.z):(Ot=0,re=0,Me=0);const nn=jt.convert(G.format),ae=jt.convert(G.type);let Bt;G.isData3DTexture?(P.setTexture3D(G,0),Bt=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Bt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Bt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);const Wn=I.getParameter(I.UNPACK_ROW_LENGTH),ce=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Tn=I.getParameter(I.UNPACK_SKIP_PIXELS),ts=I.getParameter(I.UNPACK_SKIP_ROWS),hn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$t);const Ws=A.isDataArrayTexture||A.isData3DTexture,we=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Nn=xt.get(A),Xs=xt.get(G),_n=xt.get(Nn.__renderTarget),li=xt.get(Xs.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,_n.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<Nt;hi++)Ws&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(A).__webglTexture,V,$t+hi),A.isDepthTexture?(we&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(G).__webglTexture,V,Me+hi),I.blitFramebuffer(Ft,Yt,mt,At,Ot,re,mt,At,I.DEPTH_BUFFER_BIT,I.NEAREST)):we?I.copyTexSubImage3D(Bt,V,Ot,re,Me+hi,Ft,Yt,mt,At):I.copyTexSubImage2D(Bt,V,Ot,re,Me+hi,Ft,Yt,mt,At);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else we?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Bt,V,Ot,re,Me,mt,At,Nt,nn,ae,ye.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Bt,V,Ot,re,Me,mt,At,Nt,nn,ye.data):I.texSubImage3D(Bt,V,Ot,re,Me,mt,At,Nt,nn,ae,ye):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,V,Ot,re,mt,At,nn,ae,ye.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,V,Ot,re,ye.width,ye.height,nn,ye.data):I.texSubImage2D(I.TEXTURE_2D,V,Ot,re,mt,At,nn,ae,ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,Wn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Tn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ts),I.pixelStorei(I.UNPACK_SKIP_IMAGES,hn),V===0&&G.generateMipmaps&&I.generateMipmap(Bt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(A,G,Z=null,j=null,V=0){return A.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,A=arguments[2],G=arguments[3],V=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,Z,j,V)},this.initRenderTarget=function(A){xt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Mt.unbindTexture()},this.resetState=function(){S=0,b=0,R=null,Mt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class nl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new H(t),this.density=e}clone(){return new nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pd extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class iv extends je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,h=mn,p,d){super(null,o,a,c,l,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new ee,yh=new ee,Xr=[],wh=new Qi,sv=new ee,Ks=new Dt,Js=new zs;class si extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),wh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(wh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Js.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),yh.multiplyMatrices(n,ms),Ks.matrixWorld=yh,Ks.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){const c=Xr[o];c.instanceId=r,c.object=this,e.push(c)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new iv(new Float32Array(s*this.count),s,this.count,Zc,kn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class md extends ks{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Eo=new L,To=new L,Sh=new ee,Qs=new td,Yr=new zs,va=new L,bh=new L;class rv extends Ne{constructor(t=new Ce,e=new md){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Eo.fromBufferAttribute(e,s-1),To.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Eo.distanceTo(To);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;Sh.copy(s).invert(),Qs.copy(t.ray).applyMatrix4(Sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const u=h.getX(_),x=h.getX(_+1),M=qr(this,t,Qs,c,u,x);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),u=qr(this,t,Qs,c,_,m);u&&e.push(u)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const u=qr(this,t,Qs,c,_,_+1);u&&e.push(u)}if(this.isLineLoop){const _=qr(this,t,Qs,c,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Eo.fromBufferAttribute(o,s),To.fromBufferAttribute(o,r),e.distanceSqToSegment(Eo,To,va,bh)>n)return;va.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(va);if(!(c<t.near||c>t.far))return{distance:c,point:bh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Eh=new L,Th=new L;class ov extends rv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Eh.fromBufferAttribute(e,s),Th.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eh.distanceTo(Th);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class il extends je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class av{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,c=new ee;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,p){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+p)+(c-a)/p;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const $r=new L,xa=new sl,Ma=new sl,ya=new sl;class cv extends av{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),l=$r);const p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xa.initNonuniformCatmullRom(l.x,p.x,d.x,h.x,g,_,m),Ma.initNonuniformCatmullRom(l.y,p.y,d.y,h.y,g,_,m),ya.initNonuniformCatmullRom(l.z,p.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(l.x,p.x,d.x,h.x,this.tension),Ma.initCatmullRom(l.y,p.y,d.y,h.y,this.tension),ya.initCatmullRom(l.z,p.z,d.z,h.z,this.tension));return n.set(xa.calc(c),Ma.calc(c),ya.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Zi extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){const f=n+p/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],p=[],d=[],f=[];let g=0;const _=[],m=n/2;let u=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function x(){const v=new L,T=new L;let S=0;const b=(e-t)/n;for(let R=0;R<=r;R++){const y=[],w=R/r,C=w*(e-t)+t;for(let U=0;U<=s;U++){const F=U/s,B=F*c+a,$=Math.sin(B),D=Math.cos(B);T.x=C*$,T.y=-w*n+m,T.z=C*D,p.push(T.x,T.y,T.z),v.set($,b,D).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-w),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const w=_[y][R],C=_[y+1][R],U=_[y+1][R+1],F=_[y][R+1];(t>0||y!==0)&&(h.push(w,C,F),S+=3),(e>0||y!==r-1)&&(h.push(C,U,F),S+=3)}l.addGroup(u,S,0),u+=S}function M(v){const T=g,S=new Gt,b=new L;let R=0;const y=v===!0?t:e,w=v===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const B=U/s*c+a,$=Math.cos(B),D=Math.sin(B);b.x=y*D,b.y=m*w,b.z=y*$,p.push(b.x,b.y,b.z),d.push(0,w,0),S.x=$*.5+.5,S.y=D*.5*w+.5,f.push(S.x,S.y),g++}for(let U=0;U<s;U++){const F=T+U,B=C+U;v===!0?h.push(B,B+1,F):h.push(B+1,B,F),R+=3}l.addGroup(u,R,v===!0?1:2),u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ae extends ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ae(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vr extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new L,v=new L,T=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],v),f(e[S+2],T),c(M,v,T,x)}function c(x,M,v,T){const S=T+1,b=[];for(let R=0;R<=S;R++){b[R]=[];const y=x.clone().lerp(v,R/S),w=M.clone().lerp(v,R/S),C=S-R;for(let U=0;U<=C;U++)U===0&&R===S?b[R][U]=y:b[R][U]=y.clone().lerp(w,U/C)}for(let R=0;R<S;R++)for(let y=0;y<2*(S-R)-1;y++){const w=Math.floor(y/2);y%2===0?(d(b[R][w+1]),d(b[R+1][w]),d(b[R][w])):(d(b[R][w+1]),d(b[R+1][w+1]),d(b[R+1][w]))}}function l(x){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const x=new L;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=m(x)/2/Math.PI+.5,T=u(x)/Math.PI+.5;o.push(v,1-T)}g(),p()}function p(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],T=o[x+4],S=Math.max(M,v,T),b=Math.min(M,v,T);S>.9&&b<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new L,M=new L,v=new L,T=new L,S=new Gt,b=new Gt,R=new Gt;for(let y=0,w=0;y<r.length;y+=9,w+=6){x.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),S.set(o[w+0],o[w+1]),b.set(o[w+2],o[w+3]),R.set(o[w+4],o[w+5]),T.copy(x).add(M).add(v).divideScalar(3);const C=m(T);_(S,w+0,x,C),_(b,w+2,M,C),_(R,w+4,v,C)}}function _(x,M,v,T){T<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.vertices,t.indices,t.radius,t.details)}}class qi extends vr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qi(t.radius,t.detail)}}class Ke extends vr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ke(t.radius,t.detail)}}class Ve extends vr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ve(t.radius,t.detail)}}class Gn extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],p=new L,d=new L,f=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){const x=[],M=u/n;let v=0;u===0&&o===0?v=.5/e:u===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const S=T/e;p.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),p.y=t*Math.cos(o+M*a),p.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),m.push(S+v,1-M),x.push(l++)}h.push(x)}for(let u=0;u<n;u++)for(let x=0;x<e;x++){const M=h[u][x+1],v=h[u][x],T=h[u+1][x],S=h[u+1][x+1];(u!==0||o>0)&&f.push(M,v,S),(u!==n-1||c<Math.PI)&&f.push(v,T,S)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wn extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,p=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),a.push(p.x,p.y,p.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(p,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,u=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(_,m,x),o.push(m,u,x)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lv extends tn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Jt extends ks{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new H(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gd extends Jt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class rl extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new H(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hv extends rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new ee,Ah=new L,Ch=new L;class _d{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qc,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rh=new ee,tr=new L,Sa=new L;class uv extends _d{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),Sa.copy(n.position),Sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sa),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),Rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}}class ji extends rl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dv extends _d{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fv extends rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new dv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ph(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ph();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ph(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);const vd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mv=new tl(-1,1,1,-1,0,1);class gv extends Ce{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const _v=new gv;class ol{constructor(t){this._mesh=new Dt(_v,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vv extends Gs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof tn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pr.clone(t.uniforms),this.material=new tn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ol(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ih extends Gs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xv extends Gs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Mv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Gt);this._width=n.width,this._height=n.height,e=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vv(vd),this.copyPass.material.blending=ei,this.clock=new pv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof xv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yv extends Gs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new H}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const wv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ns extends Gs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Gt(t.x,t.y):new Gt(256,256),this.clearColor=new H(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const d=new Ln(r,o,{type:ni});d.texture.name="UnrealBloomPass.h"+p,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Ln(r,o,{type:ni});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=wv;this.highPassUniforms=pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Gt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=vd;this.copyUniforms=pr.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new H,this.oldClearAlpha=1,this.basic=new Ie,this.fsQuad=new ol(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new tn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Gt(.5,.5)},direction:{value:new Gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new tn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ns.BlurDirectionX=new Gt(1,0);Ns.BlurDirectionY=new Gt(0,1);const Sv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bv extends Gs{constructor(){super();const t=Sv;this.uniforms=pr.clone(t.uniforms),this.material=new lv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ol(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ev(i){const t=new nv({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Lu,t.outputColorSpace=rn,t.toneMapping=Xc,t.toneMappingExposure=1.08,t}function Tv(i,t,e){const n=i.getSize(new Gt),s=Math.max(1,n.x),r=Math.max(1,n.y),o=new Mv(i);o.setPixelRatio(i.getPixelRatio()),o.setSize(s,r);const a=new yv(t,e);o.addPass(a);const c=new Ns(new Gt(Math.max(1,Math.floor(s*.5)),Math.max(1,Math.floor(r*.5))),.23,.28,.84);o.addPass(c);const l=new bv;return o.addPass(l),{render:()=>o.render(),setSize:(h,p)=>{o.setPixelRatio(i.getPixelRatio()),o.setSize(h,p),c.resolution.set(Math.max(1,Math.floor(h*.5)),Math.max(1,Math.floor(p*.5)))},dispose:()=>o.dispose()}}class Av extends pd{constructor(){super();const t=new Ht;t.deleteAttribute("uv");const e=new Jt({side:Ze}),n=new Jt,s=new ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Dt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Dt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Dt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Dt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Dt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Dt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const p=new Dt(t,n);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);const d=new Dt(t,gs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new Dt(t,gs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Dt(t,gs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Dt(t,gs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new Dt(t,gs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const u=new Dt(t,gs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function gs(i){const t=new Ie;return t.color.setScalar(i),t}function Cv(i,t,e=.35){const n=new bc(i),s=n.fromScene(new Av,.04).texture;return t.environment=s,t.environmentIntensity=e,n.dispose(),{texture:s}}function Rv(){let i=1337;return()=>((i=i*16807%2147483647)-1)/2147483646}function Ao(i=256,t=40,e=4){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d"),r=Rv(),o=s.createImageData(i,i);for(let c=0;c<o.data.length;c+=4){const l=128+(r()-.5)*t;o.data[c]=l,o.data[c+1]=l,o.data[c+2]=l,o.data[c+3]=255}s.putImageData(o,0,0);const a=new il(n);return a.wrapS=dr,a.wrapT=dr,a.repeat.set(e,e),a.colorSpace=rn,a}function Pv(i){return new gd({color:i,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.08,iridescence:.85,iridescenceIOR:1.3,envMapIntensity:1.2})}function _e(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ce;let l=0;for(let h=0;h<i.length;++h){const p=i[h];let d=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in p.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(p.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(p.morphAttributes[f])}if(t){let f;if(e)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const p=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)p.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(p)}for(const h in r){const p=Lh(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,p)}for(const h in o){const p=o[h][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<p;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=Lh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Lh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Te(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const p=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+p,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ki=Math.PI*2,ba=i=>Math.min(1,Math.max(0,i));function Vs(i){const t=i.width,e=i.height;return[{x:t+3.8,z:e*.3,r:2.6,kind:"gate"},{x:3.4,z:e+3.9,r:2.6,kind:"camp"},{x:t+4.8,z:-2.8,r:2.4,kind:"stones"}]}function Iv(i,t,e,n=0){for(const s of i)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}const Lv=new H(8093834),Dv=new H(11186103),Uv=new H(5800012),Nv=new H(4160060),Fv=new H(3107381),Ea=new H(5913378),Dh=new H(7753774),Ov=new H(11569754),Bv=new H(9071170),Zr=new H;function ri(i,t,e,n,s=1){Zr.lerpColors(Lv,Dv,ba(t/n)),Zr.multiplyScalar(.9+ln(i*4,t*4,e*4)*.2);const r=(ba(1-t/.55)*.6+(ln(i*3,t*4,e*3)>.8?.4:0))*s;return Zr.lerp(Uv,ba(r)*.8),Zr}function cr(i,t,e,n,s,r){const o=new ge(s*.86,s,n,8,3),a=o.attributes.position;if(r)for(let l=0;l<a.count;l++){const h=a.getY(l);if(h>n*.1){const p=ln(a.getX(l),h,a.getZ(l));a.setY(l,h-p*.3*n),a.setX(l,a.getX(l)*(.9+p*.2)),a.setZ(l,a.getZ(l)*(.9+p*.2))}}o.translate(t,n/2,e),i.parts.push(gt(o,(l,h,p)=>ri(l,h,p,n),.09));const c=new Ht(s*2.5,.1,s*2.5);if(c.translate(t,.05,e),i.parts.push(gt(c,(l,h,p)=>ri(l,h,p,n),.08)),!r){const l=new Ht(s*2.4,.1,s*2.4);l.translate(t,n+.05,e),i.parts.push(gt(l,(h,p,d)=>ri(h,p,d,n+.2,.4),.08))}}function Hn(i,t,e,n,s,r,o,a,c=2.2,l=1){const h=new Ht(s,r,o);h.rotateY(a),h.translate(t,e,n),i.parts.push(gt(h,(p,d,f)=>ri(p,d,f,c,l),.09))}function Tc(i,t,e,n,s,r,o){for(let a=0;a<s;a++){const c=new Ke(.06+o()*.07,0);c.scale(1.2,1,1),c.translate(t+(o()-.5)*r,e+(o()-.5)*r*1.6,n+(o()-.5)*r),i.parts.push(gt(c,()=>o()<.5?Nv:Fv,.1))}}function al(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Ki,o=Math.sqrt(t())*n,a=.18+t()*.14,c=new ge(a,a,.04,6);c.rotateY(t()*Ki),c.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(gt(c,(l,h,p)=>ri(l,h+.1,p,.6,1.4),.1))}}function cl(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Ki,o=Math.sqrt(t())*n,a=Fs(.3+t()*.45,t);a.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(a)}}function zv(i,t,e,n,s){const r=(s()-.5)*.25,o=new Ht(.4,.5,.1);o.translate(0,.25,0);const a=new ge(.2,.2,.1,10,1,!1,0,Math.PI);a.rotateX(Math.PI/2),a.translate(0,.5,0);for(const h of[o,a])h.rotateZ(r),h.rotateY(n),h.translate(t,0,e),i.parts.push(gt(h,(p,d,f)=>ri(p,d,f,.7),.1));const c=new H(2895928);for(let h=0;h<3;h++){const p=new Ht(.2-h*.04,.02,.012);p.translate(0,.42-h*.07,.055),p.rotateZ(r),p.rotateY(n),p.translate(t,0,e),i.parts.push(gt(p,()=>c))}const l=new Ht(.02,.2,.012);l.translate(0,.32,.055),l.rotateZ(r),l.rotateY(n),l.translate(t,0,e),i.parts.push(gt(l,()=>c))}function kv(i,t,e,n,s){let r=0;for(let o=0;o<3;o++){const a=.45+s()*.4,c=new ge(.2,.2,a,8);c.rotateZ(Math.PI/2),c.translate(r+a/2,.2,(s()-.5)*.12),c.rotateY(n),c.translate(t,0,e),i.parts.push(gt(c,(l,h,p)=>ri(l,h,p,.5,1.3),.09)),r+=a+.05+s()*.15}}function Hv(i){const t={parts:[],extra:[]},e=5,n=3;for(const s of[-1,1]){const r=s<0?e:n;for(let o=0;o<r;o++)Hn(t,s*.95+(i()-.5)*.04,.19+o*.38,(i()-.5)*.04,.52,.38,.52,(i()-.5)*.1,2.4)}for(let s=0;s<6;s++){const r=Math.PI-s*.17*Math.PI,o=new Ht(.34,.3,.52);o.rotateZ(r-Math.PI/2),o.translate(Math.cos(r)*.95,1.9+Math.sin(r)*.95,0),t.parts.push(gt(o,(a,c,l)=>ri(a,c,l,3,.5),.09))}Hn(t,.3,.15,.9,.34,.3,.5,.7,1),Hn(t,-.4,.15,1.1,.34,.3,.5,-.4,1),Hn(t,1.3,.2,.6,.52,.38,.52,.9,1),Tc(t,-.95,1.1,.2,9,.3,i),Tc(t,-.7,2.4,.1,5,.5,i),cr(t,-2.2,-.2,1.7,.22,!1),cr(t,2.1,.1,1.1,.22,!0),cr(t,-1.9,1.7,.6,.22,!0),kv(t,.8,-1.1,.4,i);for(let s=0;s<4;s++)zv(t,-1.6+s*.75+(i()-.5)*.2,2.2+(i()-.5)*.3,(i()-.5)*.4,i);return al(t,i,16,2.1),cl(t,i,7,2.3),t}function Gv(i){const t={parts:[],extra:[]};for(let h=0;h<9;h++){const p=h/9*Ki,d=Fs(.3,i);d.translate(Math.cos(p)*.34,.02,Math.sin(p)*.34),t.parts.push(d)}for(let h=0;h<3;h++){const p=new ge(.045,.05,.5,6);p.rotateZ(Math.PI/2-.25),p.rotateY(h/3*Ki+.4),p.translate(0,.07,0),t.parts.push(gt(p,()=>h%2?Ea:Dh,.1))}const e=new Zi(.3,10);e.rotateX(-Math.PI/2),e.translate(0,.012,0),t.parts.push(gt(e,()=>new H(1907482)));const n=new Ae(.62,.8,4);n.rotateY(Math.PI/4),n.scale(1,1,1.35),n.translate(-1.5,.4,-.5),t.parts.push(gt(n,(h,p)=>p>.7?Bv:Ov,.1));const s=new Ht(.28,.5,.02);s.translate(-1.5,.27,.12),t.parts.push(gt(s,()=>new H(1907224)));for(const h of[-1,1]){const p=new ge(.012,.012,.22,4);p.translate(-1.5+h*.65,.11,.55),t.parts.push(gt(p,()=>Ea))}for(const[h,p,d]of[[.8,.5,.5],[-.3,.9,-.3]]){const f=new ge(.1,.1,.55,7);f.rotateZ(Math.PI/2),f.rotateY(d),f.translate(h,.1,p),t.parts.push(gt(f,()=>Dh,.1))}Hn(t,1.5,.15,-.6,.34,.3,.34,.3,1,0),Hn(t,1.85,.12,-.35,.26,.24,.26,-.2,1,0);const r=new ge(.13,.13,.34,9);r.translate(1.45,.17,-1),t.parts.push(gt(r,(h,p)=>Math.abs(p-.17)>.12?new H(3816e3):Ea,.08));for(let h=0;h<3;h++)Hn(t,.2+h*.5,.18+(h===1?.36:0),-2,.5,.36,.5,(i()-.5)*.15,1.2);cr(t,-2.5,1.4,1.2,.2,!0),cr(t,2.4,1,.6,.2,!0),al(t,i,12,2),cl(t,i,6,2.3);const o=(h,p)=>new Ie({color:h,transparent:!0,opacity:p,blending:cn,depthWrite:!1}),a=new Dt(new Ae(.1,.34,6),o(16743199,.85));a.position.y=.22;const c=new Dt(new Ae(.055,.22,5),o(16766814,.95));c.position.y=.17;const l=new ji(16747066,1.4,3.4,1.6);return l.position.set(0,.45,0),t.extra.push(a,c,l),t.camp={x:0,z:0,flames:[a,c],light:l},t}function Vv(i){const t={parts:[],extra:[]};for(let s=0;s<6;s++){const r=s/6*Ki+.3,o=1.05+i()*.65,a=new ge(.13,.22,o,4);a.rotateY(i()*Ki),a.rotateZ((i()-.5)*.12),a.translate(Math.cos(r)*1.35,o/2,Math.sin(r)*1.35),t.parts.push(gt(a,(c,l,h)=>ri(c,l,h,1.7),.1)),Tc(t,Math.cos(r)*1.35,.35,Math.sin(r)*1.35,2,.2,i)}Hn(t,0,.13,0,.8,.26,.8,.2,1,.6),Hn(t,0,.32,0,.55,.12,.55,-.1,1,.3),Hn(t,2,.25,.9,.9,.2,.34,.7,1),al(t,i,10,1.9),cl(t,i,5,2.2);const e=new Dt(new Ve(.1,0),new Jt({color:10217471,emissive:3718648,emissiveIntensity:2.2,roughness:.2}));e.scale.set(.8,1.4,.8),e.position.set(0,.62,0);const n=new ji(6015231,.9,3.2,1.6);return n.position.set(0,.7,0),t.extra.push(e,n),t}function Wv(i,t){const e=new ke,n=[],s=[],r=i.width,o=i.height,a=(()=>{let c=1357;return()=>((c=c*16807%2147483647)-1)/2147483646})();for(const c of Vs(i)){const l=c.kind==="gate"?Hv(a):c.kind==="camp"?Gv(a):Vv(a),h=t(c.x,c.z),p=Math.atan2(r/2-c.x,o/2-c.z),d=new ee().makeRotationY(p).setPosition(c.x,h,c.z);for(const g of l.parts)g.applyMatrix4(d);const f=new Dt(_e(l.parts,!1),new Jt({vertexColors:!0,roughness:.92}));f.castShadow=!0,f.receiveShadow=!0,e.add(f);for(const g of l.extra)g.position.applyMatrix4(d),g.isMesh&&(g.rotation.y+=p,g.material instanceof Jt&&s.push(g)),e.add(g);l.camp&&n.push({x:c.x,y:h,z:c.z,flames:l.camp.flames,light:l.camp.light})}return{group:e,campfires:n,runes:s}}const Le=Math.PI*2;function Xv(i=701){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function ln(i,t,e){let n=Math.imul(Math.round(i*128)|0,374761393)^Math.imul(Math.round(t*128)|0,668265263)^Math.imul(Math.round(e*128)|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}const yn=i=>Math.min(1,Math.max(0,i));function gt(i,t,e=0){const n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){const a=t(s.getX(o),s.getY(o),s.getZ(o));r[o*3+0]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b}if(e>0)for(let o=0;o+2<s.count;o+=3){const a=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3,l=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3,h=1+(ln(a,c,l)-.5)*2*e;for(let p=0;p<3;p++)r[(o+p)*3+0]*=h,r[(o+p)*3+1]*=h,r[(o+p)*3+2]*=h}return n.setAttribute("color",new Te(r,3)),n}function Uh(i,t,e){const n=i.attributes.position.array;let s=-1/0;for(let r=0;r+8<n.length;r+=9){const o=n[r],a=n[r+1],c=n[r+2],l=n[r+3],h=n[r+4],p=n[r+5],d=n[r+6],f=n[r+7],g=n[r+8],_=(p-g)*(o-d)+(d-l)*(c-g);if(Math.abs(_)<1e-9)continue;const m=((p-g)*(t-d)+(d-l)*(e-g))/_,u=((g-c)*(t-d)+(o-d)*(e-g))/_,x=1-m-u;m<0||u<0||x<0||(s=Math.max(s,m*a+u*h+x*f))}return s}const Yv=new H(3818584),Ac=new H(6714508),qv=new H(8226972),xd=new H(5075014),$v=new H(5999687),Zv=new H(13623541),jv=new H(16317180);function Ta(i,t,e,n,s=5){const r=new Ae(i,t,e,s),o=r.attributes.position,a=n()*Le,c=n()*Le,l=.1+n()*.08,h=.06+n()*.05,p=n()*50;for(let f=0;f<o.count;f++){const g=o.getX(f),_=o.getY(f),m=o.getZ(f),u=yn((_+t*.5)/t),x=Math.atan2(m,g),M=Math.sin(u*(Math.PI*.5))*t,v=1+Math.sin(u*Math.PI)*.22,T=1+l*Math.sin(x*2+a)+h*Math.sin(x*4+c),S=.95+ln(g+p,_,m)*.1,b=v*T*S;o.setX(f,g*b),o.setZ(f,m*b),o.setY(f,M+(u>.05?(ln(g,_+p,m)-.5)*t*.05:0))}const d=new H;return gt(r,(f,g,_)=>{const m=yn(g/Math.max(.1,t)),u=ln(f*.6,g*.8,_*.6);return d.lerpColors($v,xd,yn(m*1.15)),m>.42&&u>.62&&d.lerp(Ac,yn((u-.62)*2.2)*.55),d},.07)}function _o(i,t,e,n,s=2.05,r=6){const o=new Ae(i,t,e,r),a=o.attributes.position,c=n()*Le,l=n()*Le,h=n()*Le,p=.14+n()*.1,d=.08+n()*.08,f=n()*Le,g=n()*50;for(let m=0;m<a.count;m++){const u=a.getX(m),x=a.getY(m),M=a.getZ(m),v=(x+t*.5)/t;if(v<.96){const T=Math.atan2(M,u),S=1+p*Math.sin(T*3+c)+d*Math.sin(T*5+l)+.05*Math.sin(T*8+h),b=v*5,R=1+(b-Math.floor(b)-.5)*.09,y=.93+ln(u+g,x,M)*.14,w=S*R*y;a.setX(m,u*w),a.setZ(m,M*w),v>.04&&a.setY(m,x+(ln(u,x+g,M)-.5)*t*.035)}}o.translate(0,t*.5,0);const _=new H;return gt(o,(m,u,x)=>{const M=Math.atan2(x,m),v=s+Math.sin(M*3+f)*.25*(t/4.5),T=Math.min(v,t*.68),S=u/t;if(u<T)_.lerpColors(Yv,Ac,Math.max(0,u/Math.max(.1,T)));else if(u<v)_.lerpColors(Ac,qv,yn((u-T)/Math.max(.2,t-T)));else{const b=Math.min(1,(u-v)/(.65*(t/4.5)));return _.lerpColors(Zv,jv,b),_}return S<.3&&_.lerp(xd,(1-S/.3)*.85),_.multiplyScalar(.95+.05*Math.sin(u*11+f)),_},.09)}function Kv(i,t,e,n){const s=new Ae(i,t,e,1),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getY(o);if(a<0){const c=1+(ln(r.getX(o),a,r.getZ(o))-.5)*2*n;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c),r.setY(o,a+(ln(r.getZ(o),a,r.getX(o))-.5)*t*.08)}}return s}function Oo(i,t,e,n=1){const s=new Ke(i,t),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=1+(ln(a,c,l)-.5)*2*e;r.setXYZ(o,a*h,c*h*n,l*h)}return s}function Co(i,t){const e=[],n=.88+t()*.25,s=new H(6044968),r=new H(4074012),o=new H,a=new ge(.04*i,.075*i,.36*i,5);a.translate(0,.18*i,0),e.push(gt(a,(d,f)=>o.copy(s).lerp(r,1-yn(f/(.36*i)))));const c=new Ae(.11*i,.09*i,5);c.translate(0,.045*i,0),e.push(gt(c,()=>r));const l=new H(1919537).multiplyScalar(n),h=new H(3963978).multiplyScalar(n),p=[{r:.36,h:.44,y:.4},{r:.29,h:.4,y:.62},{r:.22,h:.36,y:.83},{r:.14,h:.32,y:1.03}];for(const d of p){const f=Kv(d.r*i,d.h*i,7,.16);f.rotateY(t()*Math.PI),f.translate((t()-.5)*.03*i,d.y*i,(t()-.5)*.03*i);const g=(d.y-d.h/2)*i;e.push(gt(f,(_,m)=>o.copy(l).lerp(h,yn((m-g)/(d.h*i))),.07))}return e}function ll(i,t,e=1){const n=[],s=new H(5914410),r=new H(4402718),o=new H,a=.68*i,c=new ge(.05*i,.105*i,a,6);c.translate(0,a*.5,0),n.push(gt(c,(g,_)=>o.copy(r).lerp(s,yn(_/(.25*i)))));const l=new Ae(.135*i,.1*i,6);l.translate(0,.05*i,0),n.push(gt(l,()=>r));const h=new H().setHSL(.27+t()*.06,.45,.28+t()*.06),p=h.clone().multiplyScalar(.62),d=h.clone().multiplyScalar(1.3),f=5+Math.floor(t()*2);for(let g=0;g<f;g++){const _=g===0,m=(g-1)/Math.max(1,f-1)*Le+t()*.45,u=(_?.31:.25+t()*.06)*i,x=Oo(u,e,.14,.84),M=_?.03*i:(.16+t()*.04)*i,v=Math.cos(m)*M,T=Math.sin(m)*M,S=(_?.84:.63+t()*.12)*i;x.translate(v,S,T),n.push(gt(x,(b,R)=>o.copy(p).lerp(d,yn((R-.42*i)/(.65*i))),.06))}return n}function Bo(i,t,e=1){const n=[],s=new H(15328728),r=new H(2828840),o=new H,a=.86*i,c=new ge(.03*i,.058*i,a,6);c.translate(0,a/2,0),n.push(gt(c,(d,f,g)=>{const _=f*11+g*40;return _-Math.floor(_)<.14?r:s}));const l=new H().setHSL(.19+t()*.06,.55,.42+t()*.06),h=l.clone().multiplyScalar(.7),p=l.clone().multiplyScalar(1.25);for(let d=0;d<4;d++){const f=d/4*Le+t()*.6,g=(d===3?.18:.21+t()*.05)*i,_=Oo(g,e,.16,1.08),m=d===0||d===3?.03*i:.1*i;_.translate(Math.cos(f)*m,(.65+d*.15)*i,Math.sin(f)*m),n.push(gt(_,(u,x)=>o.copy(h).lerp(p,yn((x-.5*i)/(.65*i))),.06))}return n}function Md(i,t){const e=[],n=new H().setHSL(.28+t()*.05,.5,.26+t()*.05),s=n.clone().multiplyScalar(.65),r=n.clone().multiplyScalar(1.3),o=new H,a=3;for(let c=0;c<a;c++){const l=c/a*Le+t(),h=Oo((.13+t()*.05)*i,1,.16,.8);h.translate(Math.cos(l)*.1*i,.1*i,Math.sin(l)*.1*i),e.push(gt(h,(p,d)=>o.copy(s).lerp(r,yn(d/(.25*i))),.06))}if(t()<.5){const c=new H(t()<.5?12597547:8141549);for(let l=0;l<5;l++){const h=new Ke(.018*i,0),p=t()*Le;h.translate(Math.cos(p)*.17*i,(.1+t()*.12)*i,Math.sin(p)*.17*i),e.push(gt(h,()=>c))}}return e}function Fs(i,t){const e=Oo(.22*i,1,.22,.72);e.rotateY(t()*Math.PI*2);const n=.85+t()*.3,s=new H(8027784).multiplyScalar(n),r=new H(5666890),o=new H;return gt(e,(a,c)=>o.copy(s).lerp(r,yn((c/(.22*i)-.1)*.9)*.6),.1)}function Jv(i,t){const e=new ke,n=i.width,s=i.height,r=Xv(4242),o=Vs(i),a=i.waypoints[0],c=i.waypoints[1]??a,l=a%n+.5,h=Math.floor(a/n)+.5,p=c%n+.5,d=Math.floor(c/n)+.5,f=p-l,g=d-h,_=i.waypoints[i.waypoints.length-1],m=_%n+.5,u=Math.floor(_/n)+.5;let x=l,M=h,v=0;Math.abs(f)>=Math.abs(g)?(v=f>=0?Math.PI/2:-Math.PI/2,x=l-Math.sign(f||1)*.25):(v=g>=0?0:Math.PI,M=h-Math.sign(g||1)*.25);const T=[],S=[],b=[],R=(X,J)=>{const et=X<0?-X:X>n?X-n:0,vt=J<0?-J:J>s?J-s:0;return Math.hypot(et,vt)},y=.35,w=(X,J,et,vt=1.32)=>R(X,J)>=et*vt-y,C=(X,J,et,vt=.85)=>{for(const I of o)if(Math.hypot(X-I.x,J-I.z)<I.r+et+vt)return!0;return!1},U=(X,J,et=0)=>{if(Math.hypot(X-l,J-h)<1.7+et||Math.hypot(X-m,J-u)<1.5+et)return!0;if(t){for(const vt of t)if(Math.hypot(X-(vt+.5),J-0)<1.5+et)return!0}return!1},F=(X,J,et,vt)=>{if(!w(X,J,et,1.24)||U(X,J)||C(X,J,et*1.15,.95))return;const I=Ta(et,vt,9,r,5);I.rotateY(r()*Le),I.translate(X,-.06,J),T.push(I),S.push({x:X,z:J,r:et});const Rt=r()*Le,yt=X+Math.cos(Rt)*et*.45,St=J+Math.sin(Rt)*et*.45,Mt=et*.72;if(w(yt,St,Mt,1.24)&&!U(yt,St)&&!C(yt,St,Mt*1.15,.95)){const zt=Ta(Mt,vt*.68,7,r,4);zt.rotateY(r()*Le),zt.translate(yt,-.06,St),T.push(zt)}},B=(X,J,et,vt,I,Rt=!0)=>{if(!w(X,J,et,1.32)||C(X,J,et*1.1,.7))return;const yt=-.18,St=I!==null?vt*I:vt+10,Mt=_o(et,vt,9,r,St,7);Mt.rotateY(r()*Le),Mt.translate(X,yt,J),T.push(Mt),b.push({x:X,z:J,r:et*1.35,height:vt,snowLineY:yt+St}),Rt&&S.push({x:X,z:J,r:et});for(let zt=0;zt<2;zt++){const xt=r()*Le,P=et*(.42+r()*.24),E=X+Math.cos(xt)*P,W=J+Math.sin(xt)*P,it=et*(.62+r()*.16);if(!w(E,W,it,1.32)||C(E,W,it*1.1,.7))continue;const rt=vt*(.56+r()*.22),nt=I!==null?rt*(I+.06):rt+10,Ut=_o(it,rt,8,r,nt,6);Ut.rotateY(r()*Le),Ut.translate(E,yt,W),T.push(Ut),b.push({x:E,z:W,r:it*1.35,height:rt,snowLineY:yt+nt})}};for(let X=-3.8;X<=n-.6;X+=1.5){const J=1.35+r()*.32,et=1.35+r()*.7,vt=-(J*1.18-.25)-r()*.35;F(X+(r()-.5)*.32,vt,J,et)}for(let X=-2.2;X<=s+1.2;X+=1.5){const J=1.35+r()*.32,et=1.35+r()*.7,vt=-(J*1.18-.25)-r()*.35;F(vt,X+(r()-.5)*.32,J,et)}{const X=n+1.15,J=-1.55,et=1.05,vt=1;if(w(X,J,et,1.2)&&!C(X,J,.35,.15)){const I=Ta(et,vt,8,r,4);I.rotateY(r()*Le),I.translate(X,-.06,J),T.push(I),S.push({x:X,z:J,r:et})}}for(let X=-7.5;X<=n+1.5;X+=2.2){const J=2.1+r()*.45,et=3.7+r()*1.5,vt=-3.5-r()*1,I=r()<.28&&et>4.4;B(X+(r()-.5)*.45,vt,J,et,I?.78+r()*.08:null)}for(let X=-4.8;X<=s+1.5;X+=2.2){const J=2.1+r()*.45,et=3.7+r()*1.5,vt=-3.5-r()*1,I=r()<.28&&et>4.4;B(vt,X+(r()-.5)*.45,J,et,I?.78+r()*.08:null)}for(let X=-12.5;X<=n+3.5;X+=3.1){const J=3.2+r()*.8,et=6.8+r()*2.5,vt=-7.4-r()*2.3;B(X+(r()-.5)*.65,vt,J,et,.52,!1)}for(let X=-9;X<=s+3;X+=3.1){const J=3.2+r()*.8,et=6.8+r()*2.5,vt=-7.4-r()*2.3;B(vt,X+(r()-.5)*.65,J,et,.52,!1)}B(-7.8,-7.8,4.4,9.8,.48,!1),B(-11.2,-5.2,3.8,8.6,.5,!1),B(-5.2,-11.2,3.8,8.6,.5,!1);for(let J=0;J<7;J++){const et=J/6,vt=-3.4-et*10.5-Math.sin(et*Math.PI)*2.2,I=s-.8+et*10.2+Math.sin(et*Math.PI*.8)*1.5,Rt=1-et*.62,yt=2.6*Rt+r()*.35,St=5.6*Rt+r()*.8,Mt=et<.45&&r()<.55?.68+et*.2:null;B(vt+(r()-.5)*.4,I+(r()-.5)*.4,yt,St,Mt),J%2===0&&F(vt+yt*.72,I-yt*.35,1.25*Rt+.4,1.3*Rt+.4)}for(let J=0;J<8;J++){const et=J/7,vt=n-.5+et*14.5,I=-4.8+Math.sin(et*Math.PI*.85)*1.4+et*1.5,Rt=1-et*.58,yt=2.75*Rt+r()*.4,St=6*Rt+r()*.9,Mt=et<.5&&r()<.6?.64+et*.22:null;if(B(vt+(r()-.5)*.4,I+(r()-.5)*.4,yt,St,Mt),J<7){const zt=3.1*Rt+r()*.45,xt=7.2*Rt+r()*1.1;B(vt+.8,I-3.2-r()*1.1,zt,xt,.56,!1)}J%2===1&&I+yt*.68<=-2.2&&F(vt,I+yt*.68,1.2*Rt+.45,1.25*Rt+.4)}for(const X of[-1,1]){const J=_o(1.3,2.7,7,r,10,5),et=new L(X*1.4,-.08,-1.35).applyAxisAngle(new L(0,1,0),v),vt=x+et.x,I=M+et.z;w(vt,I,1.3,1.25)&&!C(vt,I,1.3,.7)&&(J.translate(vt,et.y,I),T.push(J),S.push({x:vt,z:I,r:1.3}))}if(T.length>0){const X=_e(T,!1),J=[],et=(I,Rt,yt)=>{for(const St of b)if(Math.hypot(I-St.x,Rt-St.z)<St.r*1.15){const zt=St.snowLineY-.28*(St.height/4.5)-.2;if(yt>=zt)return!1}return!0};for(const I of S){let Rt=0;for(let yt=0;yt<26&&Rt<4;yt++){const St=r()*Le,Mt=I.r*(.35+r()*.72),zt=I.x+Math.cos(St)*Mt,xt=I.z+Math.sin(St)*Mt;if(R(zt,xt)<.3||U(zt,xt,.1)||C(zt,xt,.45,.5)||J.some(([it,rt])=>Math.hypot(zt-it,xt-rt)<.56))continue;const P=Uh(X,zt,xt);if(!Number.isFinite(P)||P<-.04||P>.72)continue;const E=.52+r()*.36;if(!et(zt,xt,P+1.05*E))continue;const W=r()<.62?ll(E,r,1):Bo(E*1.05,r,1);for(const it of W)it.translate(zt,P-.03,xt),T.push(it);J.push([zt,xt]),Rt++}}for(const I of b){let Rt=0;const yt=I.height>5?4:3;for(let St=0;St<30&&Rt<yt;St++){const Mt=r()*Le,zt=I.r*(.32+r()*.55),xt=I.x+Math.cos(Mt)*zt,P=I.z+Math.sin(Mt)*zt;if(R(xt,P)<.45||U(xt,P,.25)||C(xt,P,.5,.6)||J.some(([nt,Ut])=>Math.hypot(xt-nt,P-Ut)<.62))continue;const E=Uh(X,xt,P);if(!Number.isFinite(E)||E<.32||E>3.6||E<1.15&&r()<.35)continue;const W=.5+r()*.42,it=E+1.18*W;if(!et(xt,P,it))continue;const rt=Co(W,r);for(const nt of rt)nt.translate(xt,E-.04,P),T.push(nt);J.push([xt,P]),Rt++}}const vt=new Dt(_e(T,!1),new Jt({vertexColors:!0,roughness:.88,metalness:.04}));vt.castShadow=!0,vt.receiveShadow=!0,e.add(vt)}const $=new ke;$.position.set(x,0,M),$.rotation.y=v;const D=new H(3621201),O=new H(6583435),N=new H(4862495),q=[],tt=11,ct=.58;for(let X=0;X<tt;X++){const J=X/(tt-1)*Math.PI,et=new qi(.22,0);et.scale(1.15,.95,1.5),et.rotateZ(J-Math.PI/2),et.translate(Math.cos(J)*ct,Math.sin(J)*ct+.06,-.05),q.push(gt(et,(vt,I)=>I>.45?O:D,.08))}const ut=new qi(.88,1);ut.scale(1.25,.65,.85),ut.translate(0,.98,-.35),q.push(gt(ut,()=>O,.08));const lt=new Ht(1.6,1.2,.5);lt.translate(0,.55,-1.05),q.push(gt(lt,()=>D));for(const X of[-1,1]){const J=new Ht(.11,.62,.14);J.translate(X*.44,.31,-.08),q.push(gt(J,()=>N))}const z=new Ht(1.02,.11,.16);z.translate(0,.63,-.08),q.push(gt(z,()=>N));const K=new Dt(_e(q,!1),new Jt({vertexColors:!0,roughness:.9}));K.castShadow=!0,K.receiveShadow=!0,$.add(K);const ht=new Dt(new Ht(.84,.62,.82),new Ie({color:197896}));ht.position.set(0,.31,-.44),$.add(ht);const st=new Ve(.09,0),dt=new Jt({color:16757575,emissive:16739072,emissiveIntensity:2,roughness:.25});for(const X of[-1,1]){const J=new Dt(st,dt);J.position.set(X*.56,.48,.12),$.add(J)}const _t=new ji(16746547,2.2,4,1.5);return _t.position.set(0,.55,.35),$.add(_t),e.add($),e}const Cc=-.11,Qv=-.4,t1=70;function e1(i=808){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}const Rc=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function n1(i){const t=i.width,e=i.height,n=i.waypoints[0],s=i.waypoints[i.waypoints.length-1],r=n%t,o=Math.floor(n/t),a=s%t,c=Math.floor(s/t),l=m=>{if(m<=1||m>=t-2)return!1;for(let u=0;u<e;u++){if(u===o&&m===r||u===c&&m===a)return!1;const x=u*t+m;if(i.tiles[x]===1){const M=u>0&&i.tiles[(u-1)*t+m]===1,v=u<e-1&&i.tiles[(u+1)*t+m]===1;if(M||v)return!1}}return!0};let h=Math.floor(t*.45);if(!l(h))for(let m=1;m<t;m++){if(l(h+m)){h+=m;break}if(l(h-m)){h-=m;break}}const p=[];let d=h;const f=Math.floor(e*.45),g=d+1,_=l(g)&&i.tiles[f*t+d]===0&&i.tiles[f*t+g]===0;for(let m=0;m<e;m++)p.push([d,m]),_&&m===f&&(d=g,p.push([d,m]));return p}function i1(i){const t=[],e=new H(6583435),n=new H(9132587),s=new H(7620384),r=new H(6043158);for(const a of[-.46,.46]){const c=new Ht(.14,.08,.88);c.translate(a,.03,0),t.push(gt(c,()=>e,.06))}const o=7;for(let a=0;a<o;a++){const c=a/(o-1)-.5,l=.052+(.25-c*c)*.05,h=new Ht(.115,.026,.84);h.translate(c*.86,l,0),t.push(gt(h,()=>a%2===0?n:s,.05))}for(const a of[-.39,.39]){for(const l of[-.36,0,.36]){const h=new Ht(.055,.16,.055);h.translate(l,.12,a),t.push(gt(h,()=>r))}const c=new Ht(.86,.035,.045);c.translate(0,.19,a),t.push(gt(c,()=>r))}if(!i)for(const a of t)a.rotateY(Math.PI/2);return t}function s1(i){const t=new gd({vertexColors:!0,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        `)},t}function r1(i,t,e,n,s){const o=Math.ceil(t1/.5),a=[],c=[],l=[],h=new H;for(let d=0;d<=o;d++){const f=i+d*.5,g=t(f),_=.5+.8*Rc(i,i+8,f),m=Rc(i,i+2.2,f),u=.017+(Cc-.017)*m,x=Math.max(0,1-Math.abs(f-(i+1.5))/1.1);for(const M of[-1,0,1])a.push(g+M*_,u,f),h.copy(M===0?n:e).lerp(s,x*.8),c.push(h.r,h.g,h.b)}for(let d=0;d<o;d++)for(let f=0;f<2;f++){const g=d*3+f,_=g+1,m=(d+1)*3+f,u=m+1;l.push(g,m,_,_,m,u)}const p=new Ce;return p.setAttribute("position",new te(a,3)),p.setAttribute("color",new te(c,3)),p.setIndex(l),p.computeVertexNormals(),p.toNonIndexed()}function o1(i){const t=new ke,e=i.width,n=i.height,s=e1(909),r=n1(i),o=new Set(r.map(([C,U])=>U*e+C)),a=new Set,c=new Set,l=[],h=[],p=[],d=new H(957144),f=new H(5030896),g=new H(14742270),_=new H(7042696),m=new H(5078087),u=new H(8034876),x=new H(9676362),M=new H(5978658),v=new H(4099918),T=new H(16033480),b=r[r.length-1][0]+.5,R=C=>{const U=Rc(n+1,n+12,C);return b+Math.sin((C-n)*.17+.6)*1.6*U};for(const[C,U]of r){const F=U*e+C;U===0&&c.add(C);const B=i.tiles[F]===1;B?a.add(F):i.tiles[F]=2;const $=new gn(1.02,1.02,2,2);if($.rotateX(-Math.PI/2),$.translate(C+.5,.017,U+.5),l.push(gt($,O=>Math.abs(O-(C+.5))>.36?f:d)),U===0){for(const N of[-.45,.45]){const q=new qi(.24,0);q.scale(.9,1.3,1.2),q.translate(C+.5+N,.2,.05),h.push(gt(q,()=>_,.08))}const O=new qi(.32,0);O.scale(1.8,.65,1),O.translate(C+.5,.44,.02),h.push(gt(O,()=>_,.08))}if(!B&&s()<.3){const O=C+.5+(s()-.5)*.4,N=U+.5+(s()-.5)*.4,q=new Zi(.06+s()*.04,8);if(q.rotateX(-Math.PI/2),q.translate(O,.024,N),l.push(gt(q,()=>v)),s()<.5){const tt=new Ae(.025,.04,5);tt.translate(O,.045,N),l.push(gt(tt,()=>T))}}const D=[[C-1,U,C+.03,U+.5],[C+1,U,C+.97,U+.5],[C,U-1,C+.5,U+.03],[C,U+1,C+.5,U+.97]];for(const[O,N,q,tt]of D){if(O<0||N<0||O>=e||N>=n||o.has(N*e+O)||B&&i.tiles[N*e+O]===1)continue;const ct=O===C;for(let ut=-1;ut<=1;ut++){const lt=new qi(.085+s()*.04,0);lt.scale(1.2,.65,1.2);const z=q+(ct?ut*.3+(s()-.5)*.08:(s()-.5)*.04),K=tt+(ct?(s()-.5)*.04:ut*.3+(s()-.5)*.08);lt.rotateY(s()*Math.PI),lt.translate(z,.028,K),h.push(gt(lt,()=>s()>.35?_:m,.1))}if(!B&&s()<.45){const ut=q+(ct?(s()-.5)*.5:(s()-.5)*.05),lt=tt+(ct?(s()-.5)*.05:(s()-.5)*.5);for(let z=0;z<4;z++){const K=.28+s()*.22,ht=new Ae(.012,K,4);if(ht.rotateZ((s()-.5)*.3),ht.rotateX((s()-.5)*.3),ht.translate(ut+(s()-.5)*.08,K/2,lt+(s()-.5)*.08),h.push(gt(ht,()=>s()<.5?u:x)),z===0){const st=new ge(.014,.014,.07,5);st.translate(ut,K*.85,lt),h.push(gt(st,()=>M))}}}}if(B){const O=C>0&&i.tiles[U*e+(C-1)]===1||C<e-1&&i.tiles[U*e+(C+1)]===1,N=i1(O);for(const q of N)q.translate(C+.5,0,U+.5),p.push(q)}}l.push(r1(n,R,f,d,g));const y={uTime:{value:0}},w=s1(y.uTime);if(l.length>0){const C=new Dt(_e(l,!1),w);C.receiveShadow=!0,t.add(C)}if(h.length>0){const C=new Dt(_e(h,!1),new Jt({vertexColors:!0,roughness:.9,side:on}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}if(p.length>0){const C=new Dt(_e(p,!1),new Jt({vertexColors:!0,roughness:.82}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}return{group:t,bridgeTiles:a,riverColsAtNorth:c,riverCells:o,exitX:b,extX:R,update:C=>{y.uTime.value=C}}}const Cs=Math.PI*2,Wt=(i,t)=>i+Math.random()*(t-i);class a1{constructor(){Y(this,"dirX",.8);Y(this,"dirZ",.6);Y(this,"time",0)}update(t){this.time=t;const e=.55+.4*Math.sin(t*.05)+.15*Math.sin(t*.13);this.dirX=Math.cos(e),this.dirZ=Math.sin(e)}strengthAt(t,e){const n=this.time,s=t*this.dirX+e*this.dirZ,r=Math.max(0,Math.sin(s*.22-n*1.25));return .5+.25*Math.sin(n*.37+s*.05)+.65*r*r}}const ze=new a1;class bs{constructor(t,e,n,s,r=1){Y(this,"mesh");Y(this,"d");Y(this,"n",0);Y(this,"frame",0);this.cap=n,this.amp=s,this.slices=r,this.mesh=new si(t,e,Math.max(1,n)),this.mesh.instanceMatrix.setUsage(Bn),this.mesh.instanceColor=new Yi(new Float32Array(Math.max(1,n)*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.d=new Float32Array(Math.max(1,n)*6)}get count(){return this.n}add(t,e,n,s,r,o){if(this.n>=this.cap)return;const a=this.n*6;this.d[a]=t,this.d[a+1]=e,this.d[a+2]=n,this.d[a+3]=s,this.d[a+4]=r,this.d[a+5]=Math.random()*Cs;const c=this.mesh.instanceColor.array;c[this.n*3]=o.r,c[this.n*3+1]=o.g,c[this.n*3+2]=o.b,this.n++}finalize(){this.mesh.count=this.n;for(let t=0;t<this.n;t++)this.write(t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}update(){if(this.n===0)return;const t=this.slices,e=this.frame++%t;for(let n=e;n<this.n;n+=t)this.write(n);this.mesh.instanceMatrix.needsUpdate=!0}write(t){const e=t*6,n=this.d,s=n[e],r=n[e+1],o=n[e+2],a=n[e+3],c=n[e+4],l=n[e+5],h=ze.strengthAt(s,o)*this.amp*(.85+.3*Math.sin(ze.time*2.3+l)),p=ze.dirX*h*c,d=ze.dirZ*h*c,f=Math.cos(a)*c,g=Math.sin(a)*c,_=this.mesh.instanceMatrix.array,m=t*16;_[m]=f,_[m+1]=0,_[m+2]=-g,_[m+3]=0,_[m+4]=p,_[m+5]=c,_[m+6]=d,_[m+7]=0,_[m+8]=g,_[m+9]=0,_[m+10]=f,_[m+11]=0,_[m+12]=s,_[m+13]=r,_[m+14]=o,_[m+15]=1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function c1(){const i=new Ae(.04,.24,5);i.rotateX(Math.PI/2);const t=new H(16053751),e=new H(10133933),n=gt(i,(r,o)=>o>.01?e:t),s=new Ce;return s.setAttribute("position",new te([0,0,-.1,-.05,0,-.23,.05,0,-.23],3)),s.setAttribute("normal",new te([0,1,0,0,1,0,0,1,0],3)),s.setAttribute("color",new te([.9,.9,.92,.35,.37,.42,.35,.37,.42],3)),_e([n,s],!1)}function Nh(i){const t=[0,0,.07],e=[i*.17,0,.05],n=[i*.31,0,-.13],s=[0,0,-.09],r=[...t,...e,...n,...t,...n,...s],o=[.95,.96,.97,.7,.72,.76,.2,.22,.27,.95,.96,.97,.2,.22,.27,.92,.93,.95],a=new Ce;return a.setAttribute("position",new te(r,3)),a.setAttribute("normal",new te(new Array(18).fill(0).map((c,l)=>l%3===1?1:0),3)),a.setAttribute("color",new te(o,3)),a}class l1{constructor(t){Y(this,"meshes");Y(this,"bodies");Y(this,"wings");Y(this,"wingsL");Y(this,"flocks",[]);Y(this,"center");Y(this,"body",new ee);Y(this,"tmp",new ee);Y(this,"wingM",new ee);Y(this,"q",new Dn);Y(this,"e",new bn);Y(this,"p",new L);Y(this,"sc",new L);Y(this,"zero",new ee().makeScale(0,0,0));this.center=t.clone();const e=[{far:!1,n:5},{far:!1,n:6},{far:!0,n:9}];let n=0;for(const o of e)this.flocks.push({active:!1,delay:Wt(1,6),far:o.far,slot:n,n:o.n,size:1,alt:6,speed:5,dirX:1,dirZ:0,x:0,z:0,travelled:0,total:1,seed:Math.random()*100,offs:new Float32Array(o.n*3),phase:new Float32Array(o.n),hz:new Float32Array(o.n)}),n+=o.n;const s=n,r=new Jt({vertexColors:!0,side:on,roughness:.85});this.bodies=new si(c1(),r,s),this.wings=new si(Nh(1),r,s),this.wingsL=new si(Nh(-1),r,s);for(const o of[this.bodies,this.wings,this.wingsL]){o.instanceMatrix.setUsage(Bn),o.count=s,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1;for(let a=0;a<s;a++){o.setMatrixAt(a,this.zero);const c=.78+Math.random()*.22;o.setColorAt(a,new H(c,c,c))}}this.meshes=[this.bodies,this.wings,this.wingsL]}spawn(t){const e=t.far?120:62,n=Wt(0,Cs);t.dirX=Math.cos(n),t.dirZ=Math.sin(n);const s=Wt(-(t.far?25:9),t.far?25:9);t.x=this.center.x-t.dirX*e-t.dirZ*s,t.z=this.center.z-t.dirZ*e+t.dirX*s,t.travelled=0,t.total=e*2,t.speed=t.far?Wt(7,10):Wt(4.5,6.5),t.alt=t.far?Wt(14,22):Wt(5,8.5),t.size=t.far?2.3:1,t.active=!0;for(let r=0;r<t.n;r++){const o=Math.ceil(r/2),a=r===0?0:r%2?1:-1;t.offs[r*3]=o*.9*t.size+Wt(-.2,.2),t.offs[r*3+1]=a*o*.7*t.size+Wt(-.15,.15),t.offs[r*3+2]=Wt(-.25,.25)*t.size,t.phase[r]=Wt(0,Cs),t.hz[r]=t.far?Wt(5,7):Wt(7,10)}}update(t,e){for(const n of this.flocks){if(!n.active)if(n.delay-=e,n.delay<=0)this.spawn(n);else continue;if(n.x+=n.dirX*n.speed*e,n.z+=n.dirZ*n.speed*e,n.travelled+=n.speed*e,n.travelled>n.total){n.active=!1,n.delay=n.far?Wt(8,22):Wt(5,16);for(let c=0;c<n.n;c++)this.hide(n.slot+c);continue}const s=-n.dirZ,r=n.dirX,o=Math.atan2(n.dirX,n.dirZ),a=Math.sin(t*.35+n.seed)>.72?.12:1;for(let c=0;c<n.n;c++){const l=n.offs[c*3],h=n.offs[c*3+1],p=n.offs[c*3+2];n.phase[c]+=e*Cs*n.hz[c]*(.4+.6*a);const d=Math.sin(t*1.1+n.seed+c)*.18*n.size;this.p.set(n.x-n.dirX*l+s*h,n.alt+p+d+Math.sin(n.phase[c])*.03*n.size,n.z-n.dirZ*l+r*h);const f=Math.sin(t*.7+n.seed+c*1.3)*.14,g=Math.cos(t*.9+n.seed+c)*.05-Math.sin(n.phase[c])*.03;this.e.set(g,o+Math.sin(t*.4+c)*.04,f,"YXZ"),this.q.setFromEuler(this.e),this.sc.setScalar(n.size),this.body.compose(this.p,this.q,this.sc);const _=n.slot+c;this.bodies.setMatrixAt(_,this.body);const m=Math.sin(n.phase[c])*.75*(.35+.65*a);this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(m)),this.wings.setMatrixAt(_,this.wingM),this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(-m)),this.wingsL.setMatrixAt(_,this.wingM)}}for(const n of this.meshes)n.instanceMatrix.needsUpdate=!0}hide(t){for(const e of this.meshes)e.setMatrixAt(t,this.zero)}dispose(){for(const t of this.meshes)t.geometry.dispose(),t.dispose();this.bodies.material.dispose()}}const Fh=[1,.7,.2],Oh=[.6,.08,0];class h1{constructor(t){Y(this,"group",new ke);Y(this,"birds");Y(this,"fx",null);Y(this,"camps",[]);Y(this,"tower",null);Y(this,"ratio",1);Y(this,"lastTime",-1);this.birds=new l1(t);for(const e of this.birds.meshes)this.group.add(e)}attachFx(t){this.fx=t}addCampfire(t){this.camps.push({...t,acc:0,eacc:0})}setTower(t,e,n){this.tower={x:t,y:e,z:n,acc:0,eacc:0}}setShrineRatio(t){this.ratio=t}update(t){var s;const e=this.lastTime<0?0:Math.min(.1,Math.max(0,t-this.lastTime));this.lastTime=t,ze.update(t),this.birds.update(t,e);for(const r of this.camps){const o=.85+.15*Math.sin(t*11+r.x)+.08*Math.sin(t*23+r.z);if((s=r.flames[0])==null||s.scale.set(1,o,1),r.flames[1]&&r.flames[1].scale.set(1,2-o,1),r.light.intensity=1.3+.5*o,!this.fx||e<=0)continue;const a=ze.strengthAt(r.x,r.z);for(r.acc+=e*6;r.acc>=1;)r.acc-=1,this.fx.emitSmoke({x:r.x+Wt(-.04,.04),y:r.y+.35,z:r.z+Wt(-.04,.04),vx:ze.dirX*a*Wt(.5,.9),vy:Wt(.55,.85),vz:ze.dirZ*a*Wt(.5,.9),life:Wt(2.2,3.4),size:.22,size1:Wt(.8,1.2),c0:[.5,.5,.52],c1:[.3,.3,.33],drag:.35,gain:.55,fadeIn:.25,fadePow:1.1,rot:Wt(0,Cs),spin:Wt(-.4,.4)});for(r.eacc+=e*3;r.eacc>=1;)r.eacc-=1,this.fx.emitGlow({x:r.x+Wt(-.06,.06),y:r.y+.3,z:r.z+Wt(-.06,.06),vx:ze.dirX*a*.8+Wt(-.2,.2),vy:Wt(.9,1.5),vz:ze.dirZ*a*.8+Wt(-.2,.2),life:Wt(.8,1.5),size:.05,size1:.01,c0:Fh,c1:Oh,drag:.3,gravity:.2,fadePow:1})}const n=this.tower;if(n&&this.fx&&e>0){const r=this.ratio,o=ze.strengthAt(n.x,n.z),a=r>0;if(a)for(n.eacc+=e*(3+5*r);n.eacc>=1;)n.eacc-=1,this.fx.emitGlow({x:n.x+Wt(-.08,.08),y:n.y,z:n.z+Wt(-.08,.08),vx:ze.dirX*o*Wt(.6,1.1),vy:Wt(.7,1.4),vz:ze.dirZ*o*Wt(.6,1.1),life:Wt(1.5,2.6),size:.055,size1:.01,c0:Fh,c1:Oh,drag:.25,gravity:.15,fadePow:1});const c=a?2+(1-r)*9:9;for(n.acc+=e*c;n.acc>=1;){n.acc-=1;const l=a?.25+(1-r)*.6:.9,h=.55-l*.25;this.fx.emitSmoke({x:n.x+Wt(-.07,.07),y:n.y+.05,z:n.z+Wt(-.07,.07),vx:ze.dirX*o*Wt(.7,1.2),vy:Wt(.6,1),vz:ze.dirZ*o*Wt(.7,1.2),life:a?Wt(2.2,3.2):Wt(3,4.5),size:a?.14:.2,size1:a?Wt(.5,.8):Wt(1.1,1.7),c0:[h,h,h+.02],c1:[h*.55,h*.55,h*.6],drag:.3,gain:.3+l*.55,fadeIn:.3,fadePow:1.1,rot:Wt(0,Cs),spin:Wt(-.4,.4)})}}}dispose(){this.birds.dispose()}}const Aa=Math.PI*2,u1=Math.cos(Math.PI/8),_s=i=>Math.min(1,Math.max(0,i)),Bh=(i,t,e)=>i+(t-i)*e,vs=2.03,zh=2.5,d1=2.27,f1=2.64;function p1(i){return i<=1?Bh(.52,.44,(i-.2)/.8):Bh(.44,.34,(i-1)/.85)}const jr=i=>p1(i)*u1,m1=new H(8224906),kh=new H(11975362),g1=new H(5666890),Ii=new H(12896205),Hh=new H(8007463),_1=new H(10897722),v1=new H(5913378),Kr=new H(2829619),x1=new H(460811);function M1(){const i=new ke,t=new H,e=(()=>{let lt=4242;return()=>((lt=lt*16807%2147483647)-1)/2147483646})(),n=(lt,z,K,ht)=>{t.lerpColors(m1,kh,_s(z/ht)),t.multiplyScalar(.92+ln(lt*4,z*4,K*4)*.16);const st=_s(1-z/.6)*.75+(ln(lt*2,z*3,K*2)>.88?.3:0);return t.lerp(g1,_s(st)*.75),t},s=[],r=(lt,z,K,ht,st=1,dt)=>{const _t=new ge(lt,z,K,8,st);_t.rotateY(Math.PI/8),_t.translate(0,ht,0),s.push(gt(_t,dt?()=>dt:(X,J,et)=>n(X,J,et,2.1),.07))};r(.7,.72,.1,.05),r(.62,.64,.1,.15),r(.44,.52,.8,.6,8),r(.5,.5,.06,1,1,Ii),r(.34,.44,.85,1.425,8),r(.52,.36,.13,1.915,2,Ii),r(.55,.55,.05,2.005,1,Ii);for(let lt=0;lt<16;lt++){const z=lt/16*Aa,K=new Ht(.15,.17,.09);K.rotateY(z),K.translate(Math.sin(z)*.5,vs+.085,Math.cos(z)*.5),s.push(gt(K,(ht,st,dt)=>n(ht,st,dt,2.6),.08))}r(.24,.26,.1,vs+.05);const o=new ge(.21,.12,.1,10);o.translate(0,vs+.15,0),s.push(gt(o,()=>Kr));const a=new wn(.21,.02,5,10);a.rotateX(Math.PI/2),a.translate(0,vs+.2,0),s.push(gt(a,()=>Kr));for(let lt=0;lt<8;lt++){const z=lt/8*Aa+Math.PI/8,K=Math.sin(z)*.37,ht=Math.cos(z)*.37,st=new ge(.03,.036,.8,6);st.translate(K,2.43,ht),s.push(gt(st,(_t,X,J)=>n(_t,X,J,3),.06));const dt=new Ht(.09,.05,.09);dt.rotateY(z),dt.translate(K,vs+.025,ht),s.push(gt(dt,()=>Ii))}r(.42,.42,.06,2.84,1,Ii);const c=new Ae(.6,.5,8,2);c.rotateY(Math.PI/8),c.translate(0,3.12,0),s.push(gt(c,(lt,z)=>t.lerpColors(Hh,_1,_s((z-2.87)/.5)),.13)),r(.6,.62,.05,2.89,1,Hh);const l=new Ke(.05,0);l.translate(0,3.4,0),s.push(gt(l,()=>Kr));const h=new ge(.012,.014,.4,5);h.translate(0,3.58,0),s.push(gt(h,()=>Kr));{const lt=jr(.4),z=new Ht(.22,.36,.05);z.translate(0,.38,lt),s.push(gt(z,()=>x1));const K=new Ht(.19,.33,.02);K.translate(0,.37,lt-.012),s.push(gt(K,()=>v1,.1));for(const _t of[-1,1]){const X=new Ht(.05,.4,.075);X.translate(_t*.15,.4,lt+.01),s.push(gt(X,()=>Ii,.06))}const ht=new Ht(.36,.07,.08);ht.translate(0,.6,lt+.01),s.push(gt(ht,()=>Ii,.06));const st=new Ht(.07,.09,.09);st.translate(0,.65,lt+.012),s.push(gt(st,()=>kh));const dt=new Ht(.42,.05,.17);dt.translate(0,.225,.6),s.push(gt(dt,(_t,X,J)=>n(_t,X,J,2),.08))}const p=new H(4160060),d=new H(3107381);for(let lt=0;lt<7;lt++){const z=.28+e()*.75,K=-Math.PI/2+(e()-.5)*1.1,ht=jr(z)+.02,st=new Ke(.05+e()*.05,0);st.scale(1.2,1,.7),st.translate(Math.sin(K)*ht,z,Math.cos(K)*ht),s.push(gt(st,()=>e()<.5?p:d,.1))}for(let lt=0;lt<4;lt++){const z=e()*Aa,K=Fs(.35+e()*.3,e);K.translate(Math.sin(z)*(.82+e()*.12),.02,Math.cos(z)*(.82+e()*.12)),s.push(K)}const f=new Dt(_e(s,!1),new Jt({vertexColors:!0,roughness:.9,metalness:.02}));f.castShadow=!0,f.receiveShadow=!0,i.add(f);const g=new H(1,.6,.2),_=new Ie({color:g.clone()});{const lt=[],z=[[90,.85],[-90,.85],[45,1.3],[-45,1.3],[135,1.3],[-135,1.3],[180,.95]];for(const[K,ht]of z){const st=K*Math.PI/180,dt=new Ht(.06,.15,.03);dt.rotateY(st);const _t=jr(ht)+.012;dt.translate(Math.sin(st)*_t,ht,Math.cos(st)*_t),lt.push(dt);const X=new Ht(.075,.025,.035);X.rotateY(st),X.translate(Math.sin(st)*(_t+.001),ht+.085,Math.cos(st)*(_t+.001)),lt.push(X)}i.add(new Dt(_e(lt,!1),_))}const m=(lt,z)=>new Ie({color:lt,transparent:!0,opacity:z,blending:cn,depthWrite:!1}),u=vs+.2,x=new Dt(new Ae(.1,.38,7),m(16743199,.85));x.position.y=u+.19;const M=new Dt(new Ae(.055,.25,6),m(16766814,.95));M.position.y=u+.125;const v=new Dt(new Zi(.16,12),m(16742943,.9));v.rotation.x=-Math.PI/2,v.position.y=u+.012,i.add(x,M,v);const T=new Dt(new Ve(.13,0),new Jt({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.25,metalness:.1}));T.scale.set(.85,1.4,.85),T.position.y=zh,T.castShadow=!1,i.add(T);const S=new ji(16754240,1.8,5.5,1.5);S.position.set(0,2.45,0),i.add(S);const b=new ke;b.position.set(0,3.7,0);const R=.4,y=new gn(R,.16,8,1);y.translate(R/2,0,0);const w=new Dt(y,new Jt({color:12131356,side:on,roughness:.8}));b.add(w),i.add(b);const C=y.attributes.position,U=Float32Array.from({length:C.count},(lt,z)=>C.getX(z)),F=14,B=[[45,.35,0,.22,.012],[-45,.45,-.05,.26,.012],[0,.75,.12,.3,.013],[90,.55,0,.3,.013],[-90,.9,.06,.34,.013],[135,.5,-.05,.34,.013],[-135,.7,.05,.38,.014],[45,.95,.08,.4,.014],[0,1.15,-.1,.42,.014],[-45,1.2,0,.5,.017],[90,1.1,-.08,.55,.017],[45,1.4,.05,.6,.018],[-90,.3,0,.9,.021],[0,1,.1,.8,.022]],$=new Ie({vertexColors:!0}),D=new Ie({vertexColors:!0}),O=9,N=(lt,z,K)=>{const ht=new H(.035,.04,.055),st=K?new H(1.7,.55,.12):new H(.09,.1,.13),dt=[],_t=(Rt,yt,St,Mt,zt,xt)=>{const P=Math.hypot(St-Rt,Mt-yt),E=Math.atan2(Mt-yt,St-Rt),W=new Ht(zt,P*1.06,xt?.016:.012);W.rotateZ(E-Math.PI/2),W.translate((Rt+St)/2,(yt+Mt)/2,xt?.003:0),dt.push(gt(W,()=>xt?st:ht))},X=[[0,0]];let J=0,et=0,vt=Math.PI/2+(e()-.5)*.5;const I=6;for(let Rt=0;Rt<I;Rt++)vt=Math.min(Math.PI/2+.9,Math.max(Math.PI/2-.9,vt+(e()-.5)*1.1)),J+=Math.cos(vt)*(lt/I),et+=Math.sin(vt)*(lt/I),X.push([J,et]);for(let Rt=0;Rt<I;Rt++)_t(X[Rt][0],X[Rt][1],X[Rt+1][0],X[Rt+1][1],z,!1),_t(X[Rt][0],X[Rt][1],X[Rt+1][0],X[Rt+1][1],z*.42,!0);for(const Rt of[2,4]){const[yt,St]=X[Rt],Mt=e()<.5?-1:1,zt=Math.PI/2+Mt*(.7+e()*.5),xt=lt*.28;_t(yt,St,yt+Math.cos(zt)*xt,St+Math.sin(zt)*xt,z*.7,!1),_t(yt,St,yt+Math.cos(zt)*xt,St+Math.sin(zt)*xt,z*.3,!0)}for(let Rt=0;Rt<2;Rt++){const[yt,St]=X[1+Math.floor(e()*I)],Mt=new Ht(z*1.6,z*1.3,.014);Mt.rotateZ(e()*3),Mt.translate(yt+(e()-.5)*z*3,St,.001),dt.push(gt(Mt,()=>ht))}return _e(dt,!1)},q=[],tt=new ee,ct=.11;return B.forEach(([lt,z,K,ht,st],dt)=>{const _t=lt*Math.PI/180,X=dt>=O,J=new Dt(N(ht,st,X),X?D:$),et=new L(Math.sin(_t),0,Math.cos(_t)),vt=new L(Math.cos(_t),0,-Math.sin(_t)),I=new L(0,1,0),Rt=et.clone().multiplyScalar(Math.cos(ct)).addScaledVector(I,Math.sin(ct)),yt=I.clone().multiplyScalar(Math.cos(ct)).addScaledVector(et,-Math.sin(ct));tt.makeBasis(vt,yt,Rt),J.quaternion.setFromRotationMatrix(tt),J.position.copy(et).multiplyScalar(jr(z)+.008).addScaledVector(I,z).addScaledVector(vt,K),J.visible=!1,i.add(J),q.push(J)}),{group:i,crystal:T,light:S,flames:[x,M,v],cracks:q,crystalHomeY:zh,crystalBrokenY:d1,topY:f1,setState:(lt,z)=>{const K=1-_s(lt);for(let X=0;X<F;X++){const J=_s((K*F-X)/1.4);q[X].visible=K*F>X,q[X].scale.setScalar(Math.max(.06,J))}const ht=lt>0,st=.9+.1*Math.sin(z*9)+.05*Math.sin(z*21);_.color.copy(g).multiplyScalar(ht?(.35+.9*lt)*st:.02),D.color.setScalar(ht?(.35+.9*K)*st:.05),b.rotation.y=Math.atan2(-ze.dirZ,ze.dirX);const dt=ze.strengthAt(i.position.x,i.position.z),_t=.02+.04*dt;for(let X=0;X<C.count;X++){const J=U[X];C.setZ(X,Math.sin(J*12-z*(7+3*dt))*_t*(J/R))}C.needsUpdate=!0}}}const yd=12178406,y1=6002128,vo=new L(8,18,8),Vi=Math.PI*2;function Jr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function w1(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Jr(n,s,e),h=Jr(n+1,s,e),p=Jr(n,s+1,e),d=Jr(n+1,s+1,e);return l+(h-l)*a+(p-l)*c+(l-h-p+d)*a*c}function ti(i,t,e=0,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=w1(i*r,t*r,e+c*17)*s,a+=s,s*=.5,r*=2.03;return o/a}const be=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},S1=new H(4027456),b1=new H(5937736),E1=new H(8830812),T1=new H(10729570),A1=new H(4951893);function hl(i,t,e){const n=ti(i*.35,t*.35,1,3),s=ti(i*1.3+9,t*1.3,2,2),r=ti(i*.12,t*.12,3,2),o=ti(i*.7-5,t*.7+3,4,2);return e.copy(b1),e.lerp(S1,be(.38,.7,n)*.85),e.lerp(E1,be(.52,.8,s)*.55),e.lerp(T1,be(.6,.8,r)*.5),e.lerp(A1,be(.62,.82,o)*.4),e}function Gh(i,t){return ti(i*.04,t*.04,11,3)}function C1(i,t){const e=i.width,n=i.height,s=e/2,r=n/2;return(o,a)=>{const c=o<0?-o:o>e?o-e:0,l=a<0?-a:a>n?a-n:0,h=Math.hypot(c,l);let p=-.02+Math.min(h,.6)/.6*.02;const d=be(3,42,h),f=(ti(o*.045,a*.045,5,4)-.35)*2,g=Math.abs(ti(o*.03+50,a*.03,6,3)*2-1),_=1-be(68,92,Math.hypot(o-s,a-r));if(p+=d*d*(Math.max(0,f)*8+g*5)*_,p+=(ti(o*.5,a*.5,7,2)-.5)*.08*be(.5,3,h),a>n-.3){const m=Math.abs(o-t.extX(a)),u=be(n-.3,n+1.2,a),x=1-be(1.4,3+Math.max(p,0)*1.2,m);p+=(Qv-p)*x*u}return p}}function R1(i){const t=new ke;t.position.copy(i);const e=300,n=new Gn(e,32,20),s=n.attributes.position,r=new Float32Array(s.count*3),o=new H(yd),a=new H(y1),c=vo.clone().normalize(),l=new H,h=new L;for(let _=0;_<s.count;_++){h.set(s.getX(_),s.getY(_),s.getZ(_)).normalize();const m=Math.pow(Math.max(0,h.y),.55);l.copy(o).lerp(a,m);const u=Math.max(0,h.dot(c)),x=Math.pow(u,28)*.9+Math.pow(u,6)*.22;l.r+=x*1,l.g+=x*.88,l.b+=x*.62,r[_*3]=l.r,r[_*3+1]=l.g,r[_*3+2]=l.b}n.setAttribute("color",new Te(r,3));const p=new Dt(n,new Ie({vertexColors:!0,side:Ze,fog:!1,depthWrite:!1}));p.renderOrder=-10,p.frustumCulled=!1,t.add(p);const d=c.clone().multiplyScalar(e*.88),f=new Dt(new Zi(11,28),new Ie({color:16774870,fog:!1,depthWrite:!1}));f.position.copy(d),f.lookAt(0,0,0),f.renderOrder=-9,t.add(f);const g=new Dt(new Zi(34,28),new Ie({color:16770728,transparent:!0,opacity:.16,blending:cn,fog:!1,depthWrite:!1}));return g.position.copy(d).multiplyScalar(.999),g.lookAt(0,0,0),g.renderOrder=-9,t.add(g),t}function P1(i){const t=(()=>{let c=31337;return()=>((c=c*16807%2147483647)-1)/2147483646})(),e=[],n=new H,s=new H(16777215),r=new H(11846876);for(let c=0;c<10;c++){const l=t()*Vi,h=(58+t()*50)*.67*.67,p=Math.cos(l)*h,d=Math.sin(l)*h,f=12+t()*11,g=5+Math.floor(t()*4),_=3+t()*3;for(let m=0;m<g;m++){const u=2.2+t()*2.6,x=new Ke(u,1);x.scale(1.5,.6,1),x.translate(p+(m-g/2)*_*.5+(t()-.5)*2,f+t()*1.2,d+(t()-.5)*_),e.push(gt(x,(M,v)=>n.copy(r).lerp(s,Math.min(1,Math.max(0,(v-(f-1))/3))),.04))}}const o=new Dt(_e(e,!1),new Jt({vertexColors:!0,roughness:1,flatShading:!0,emissive:8623277,emissiveIntensity:.45}));o.castShadow=!1,o.receiveShadow=!1;const a=new ke;return a.position.copy(i),a.add(o),a}const I1=new H(3104310),Vh=new H(7041664),L1=new H(15857145),D1=new H(8022602),U1=new H(11049072),N1=new H(9144954);function F1(i,t){const e=new ke,n=i.width,s=i.height,r=new L(n/2,0,s/2),o=C1(i,t),a=Vs(i),c=(g,_)=>{const m=g<0?-g:g>n?g-n:0,u=_<0?-_:_>s?_-s:0;return Math.hypot(m,u)},l=(()=>{let g=20260;return()=>((g=g*16807%2147483647)-1)/2147483646})();{const u=new Float32Array(43923),x=y=>Math.sign(y)*Math.pow(Math.abs(y),1.8)*(190/2);for(let y=0;y<=120;y++)for(let w=0;w<=120;w++){const C=r.x+x(w/120*2-1),U=r.z+x(y/120*2-1),F=(y*121+w)*3;u[F]=C,u[F+1]=o(C,U),u[F+2]=U}const M=[];for(let y=0;y<120;y++)for(let w=0;w<120;w++){const C=y*121+w,U=C+1,F=C+121,B=F+1;M.push(C,F,U,U,F,B)}const v=new Ce;v.setAttribute("position",new Te(u,3)),v.setIndex(M),v.computeVertexNormals();const T=v.attributes.normal,S=new Float32Array(121*121*3),b=new H;for(let y=0;y<121*121;y++){const w=u[y*3],C=u[y*3+1],U=u[y*3+2],F=c(w,U),B=be(6,40,F);hl(w,U,b),b.lerp(I1,be(.45,.62,Gh(w,U))*B*.8);const $=1-T.getY(y);b.lerp(Vh,be(.16,.36,$)*Math.max(B,.35)),b.lerp(Vh,be(7,12,C)),b.lerp(L1,be(15,20,C));for(const D of a){const O=Math.hypot(w-D.x,U-D.z);O<D.r&&b.lerp(N1,(1-be(D.r*.45,D.r,O))*.55)}C<-.04?b.lerp(D1,be(-.04,-.2,C)):U>s-.5&&C<.05&&b.lerp(U1,.35),S[y*3]=b.r,S[y*3+1]=b.g,S[y*3+2]=b.b}v.setAttribute("color",new Te(S,3));const R=new Dt(v,new Jt({vertexColors:!0,roughness:.95,metalness:0}));R.receiveShadow=!0,e.add(R)}const h=[];{const g=[];for(let u=0;u<38;u++){const x=u/38*Vi+(l()-.5)*.12,M=56+l()*34,v=r.x+Math.cos(x)*M,T=r.z+Math.sin(x)*M,S=Math.min(1,Math.max(0,.5-(Math.cos(x)+Math.sin(x))*.35)),b=8+l()*8,R=(14+l()*18)*(.5+.5*S),y=_o(b,R,9,l,R*.6,7);y.rotateY(l()*Vi),y.translate(v,o(v,T)-1.5,T),g.push(y),h.push({x:v,z:T,r:b})}const m=new Dt(_e(g,!1),new Jt({vertexColors:!0,roughness:.9}));e.add(m)}const p=[];{const g=b=>_e(b,!1),_=[g(Co(1,l)),g(Co(1.25,l)),g(ll(1,l,0)),g(Bo(1,l,0))],m=new Jt({vertexColors:!0,roughness:.88}),u=_.map(b=>new bs(b,m,400,.03,1)),x=new Set,M=1.5,v=500,T=new H;let S=0;for(let b=0;b<6e3&&S<v;b++){const R=-70+l()*(n+140),y=-70+l()*(s+140),w=c(R,y),C=R<0||y<0;if(w<(C?15:3.4)||Iv(a,R,y,1)||y>s-1&&Math.abs(R-t.extX(y))<4.2||h.some(ut=>Math.hypot(R-ut.x,y-ut.z)<ut.r*1.15))continue;const U=Gh(R,y),F=1-be(2.4,30,w)*.55;if(l()>be(.4,.62,U)*F)continue;const B=o(R,y);if(B<-.02||B>4.2||Math.max(Math.abs(o(R+1,y)-B),Math.abs(o(R-1,y)-B),Math.abs(o(R,y+1)-B),Math.abs(o(R,y-1)-B))>.45)continue;const D=Math.floor(R/M)*100003+Math.floor(y/M);if(x.has(D))continue;x.add(D);const O=be(1.5,4.2,B),N=l(),q=O>.55?N<.8?1:0:N<.38?0:N<.5?1:N<.82?2:3,tt=.85+l()*.7+be(10,60,w)*.4,ct=.88+l()*.22;T.setRGB(ct,ct*(.97+l()*.06),ct),u[q].add(R,B-.04,y,l()*Vi,tt,T),S++}for(const b of u)b.finalize(),b.mesh.castShadow=!1,b.mesh.receiveShadow=!1,e.add(b.mesh),p.push(b)}{const g=[],_=new H(7371402),m=new H(5666890),u=new H(8034876);for(let x=s+1.2;x<s+26;x+=.9+l()*.6)for(const M of[-1,1]){const v=.5+.8*be(s,s+8,x),T=t.extX(x)+M*(v+.15+l()*.7),S=o(T,x);if(l()<.6){const b=new Ke(.1+l()*.14,0);b.scale(1.2,.7,1.1),b.rotateY(l()*Vi),b.translate(T,Math.max(S,Cc-.03)+.03,x),g.push(gt(b,()=>l()>.4?_:m,.1))}else for(let b=0;b<4;b++){const R=.3+l()*.25,y=new Ae(.014,R,4);y.translate(T+(l()-.5)*.1,Math.max(S,Cc)+R/2-.02,x+(l()-.5)*.1),g.push(gt(y,()=>u))}}if(g.length){const x=new Dt(_e(g,!1),new Jt({vertexColors:!0,roughness:.9,side:on}));x.castShadow=!1,e.add(x)}}const d=R1(r),f=P1(r);return e.add(d,f),{group:e,heightAt:o,update:(g,_)=>{f.rotation.y=g*.006;for(const m of p)m.update()}}}function O1(){const i=[],t=[],e=[],s=(o,a,c,l)=>{i.push(o,a,c),t.push(0,1,0),e.push(l,l,l)};for(let o=0;o<5;o++){const a=o/5*Vi+o*.7,c=Math.cos(a),l=Math.sin(a),h=.015+o%2*.012,p=Math.cos(a*2.1)*h,d=Math.sin(a*2.1)*h,f=.1+o%3*.04,g=.02,_=.035,m=(S,b,R)=>{const y=b*b*_*6;s(p+S*c+y*l,b,d-S*l+y*c,R)},u=[-g,0,.5],x=[g,0,.5],M=[-g*.6,f*.55,.8],v=[g*.6,f*.55,.8],T=[0,f,1];for(const S of[[u,x,M],[x,v,M],[M,v,T]])for(const b of S)m(b[0],b[1],b[2])}const r=new Ce;return r.setAttribute("position",new te(i,3)),r.setAttribute("normal",new te(t,3)),r.setAttribute("color",new te(e,3)),r}function B1(i,t,e){const n=new ke,s=Vs(i),r=i.width,o=i.height,a=(()=>{let v=7777;return()=>((v=v*16807%2147483647)-1)/2147483646})(),c=(v,T)=>T>o-1.2&&Math.abs(v-e.extX(T))<2.2,l=[];for(let v=0;v<o;v++)for(let T=0;T<r;T++){const S=i.tiles[v*r+T];if(S===0){const b=6+Math.floor(a()*4);for(let R=0;R<b;R++)l.push([T+.08+a()*.84,v+.08+a()*.84])}else if(S===1){const b=[[-1,0,.02,.5],[1,0,.98,.5],[0,-1,.5,.02],[0,1,.5,.98]];for(const[R,y,w,C]of b){const U=T+R,F=v+y;if(!(U<0||F<0||U>=r||F>=o)&&i.tiles[F*r+U]===0)for(let B=0;B<2;B++)l.push([T+w+(R===0?(a()-.5)*.8:0),v+C+(y===0?(a()-.5)*.8:0)])}}}for(let v=0;v<2600;v++){const T=-9+a()*(r+18),S=-9+a()*(o+18);if(T>=0&&T<=r&&S>=0&&S<=o)continue;const b=T<0?-T:T>r?T-r:0,R=S<0?-S:S>o?S-o:0,y=Math.hypot(b,R);(T<0||S<0)&&y<6.5||c(T,S)||s.some(w=>Math.hypot(T-w.x,S-w.z)<w.r*.6)||a()>1-y/12&&l.push([T,S])}const p=Math.min(4200,l.length),d=new bs(O1(),new Jt({vertexColors:!0,roughness:1,side:on}),Math.max(1,p),.3,3),f=new H;for(let v=0;v<p;v++){const[T,S]=l[v];hl(T,S,f).multiplyScalar(1.1+a()*.35),d.add(T,t(T,S)-.005,S,a()*Vi,.8+a()*.7,f)}d.finalize(),d.mesh.castShadow=!1,d.mesh.receiveShadow=!0,n.add(d.mesh);const g=[16315626,16767050,15757466,10976230,16751164].map(v=>new H(v)),_=new H(5212732),m=[],u=(v,T)=>{const S=g[Math.floor(a()*g.length)],b=3+Math.floor(a()*4);for(let R=0;R<b;R++){const y=v+(a()-.5)*.5,w=T+(a()-.5)*.5,C=t(y,w),U=.06+a()*.05,F=new Ht(.008,U,.008);F.translate(y,C+U/2,w),m.push(gt(F,()=>_));const B=new Ke(.026+a()*.01,0);B.scale(1,.55,1),B.translate(y,C+U+.008,w),m.push(gt(B,()=>S,.08))}};let x=0;for(let v=0;v<400&&x<42;v++){const T=Math.floor(a()*r),S=Math.floor(a()*o);i.tiles[S*r+T]===0&&(u(T+.15+a()*.7,S+.15+a()*.7),x++)}let M=0;for(let v=0;v<400&&M<30;v++){const T=a()<.5,S=T?r+.8+a()*8:a()*r,b=T?a()*(o+8):o+.8+a()*8;c(S,b)||(u(S,b),M++)}if(m.length){const v=new Dt(_e(m,!1),new Jt({vertexColors:!0,roughness:.8}));v.castShadow=!1,n.add(v)}return{group:n,update:()=>d.update()}}function Wh(i,t,e=42){const n=Math.sin(i*12.9898+t*78.233+e)*43758.5453;return n-Math.floor(n)}const Xh=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},z1=new H(10126424),k1=new H(4155963);function H1(i,t,e){const n=i.width,s=i.height,r=4,o=new gn(n,s,n*r,s*r),a=o.attributes.position,c=new Float32Array(a.count*3),l=new H,h=(_,m)=>{if(_<0||m<0||_>=n||m>=s)return!1;const u=m*n+_;return i.tiles[u]===1&&!e.has(u)},p=(_,m)=>_>=0&&m>=0&&_<n&&m<s&&t.riverCells.has(m*n+_),d=(_,m,u,x)=>{const M=Math.max(u-_,0,_-(u+1)),v=Math.max(x-m,0,m-(x+1));return Math.hypot(M,v)};for(let _=0;_<a.count;_++){const m=a.getX(_)+n/2,u=s/2-a.getY(_),x=Math.min(n-1,Math.max(0,Math.floor(m))),M=Math.min(s-1,Math.max(0,Math.floor(u)));hl(m,u,l),l.multiplyScalar(x+M&1?.97:1.03);let v=9,T=9;for(let b=-1;b<=1;b++)for(let R=-1;R<=1;R++){const y=x+R,w=M+b;h(y,w)&&(v=Math.min(v,d(m,u,y,w))),p(y,w)&&(T=Math.min(T,d(m,u,y,w)))}const S=ti(m*3,u*3,21,2);l.lerp(z1,(1-Xh(0,.5,v-(S-.5)*.3))*.5),l.lerp(k1,(1-Xh(0,.55,T))*.45),c[_*3]=l.r,c[_*3+1]=l.g,c[_*3+2]=l.b}o.setAttribute("color",new Te(c,3));const f=new Jt({color:16777215,vertexColors:!0,roughness:.88,metalness:.02,roughnessMap:Ao(256,35,6),bumpMap:Ao(256,35,6),bumpScale:.015}),g=new Dt(o,f);return g.rotation.x=-Math.PI/2,g.position.set(n/2,.005,s/2),g.receiveShadow=!0,g}function G1(i,t,e){const n=i.width,s=i.height,r=(()=>{let p=4711;return()=>((p=p*16807%2147483647)-1)/2147483646})(),o=[9078137,10196100,7828588,11050890,7303288].map(p=>new H(p)),a=new H(5929546),c=[],l=(p,d,f,g,_)=>{const m=new Ke(g,0);m.scale(1.25,.6,1.1),m.rotateY(r()*Math.PI*2),m.translate(p,d,f);const u=_?a:o[Math.floor(r()*o.length)];c.push(gt(m,()=>u,.1))};for(let p=0;p<s;p++)for(let d=0;d<n;d++){const f=p*n+d;if(i.tiles[f]!==1||t.has(f))continue;for(let _=0;_<5;_++)l(d+.1+r()*.8,.048,p+.1+r()*.8,.025+r()*.03,!1);const g=[[-1,0],[1,0],[0,-1],[0,1]];for(const[_,m]of g){const u=d+_,x=p+m;if(u<0||x<0||u>=n||x>=s)continue;const M=x*n+u;if(!(i.tiles[M]===1||e.has(M)))for(let v=0;v<3;v++){const T=-.38+r()*.76,S=.5+(r()-.5)*.05,b=d+.5+(_!==0?_*S:T),R=p+.5+(m!==0?m*S:T);l(b,.04,R,.05+r()*.05,r()<.2)}}}if(!c.length)return null;const h=new Dt(_e(c,!1),new Jt({vertexColors:!0,roughness:.92}));return h.castShadow=!0,h.receiveShadow=!0,h}function V1(i,t){const e=i.width,n=i.height,s=[],r=new H(8017462),o=new H(6965806),a=new Set,c=(()=>{let g=91;return()=>((g=g*16807%2147483647)-1)/2147483646})(),l=(g,_)=>{const m=_*e+g;return i.tiles[m]===1||t.riverCells.has(m)},h=(g,_)=>{const m=`${g.toFixed(2)},${_.toFixed(2)}`;if(a.has(m))return;a.add(m);const u=new Ht(.06,.3+c()*.04,.06);u.rotateY(c()*.6),u.translate(g,.15,_),s.push(gt(u,()=>c()<.5?r:o,.08))},p=(g,_,m,u)=>{const x=Math.hypot(m-g,u-_),M=Math.abs(m-g)>Math.abs(u-_);for(const v of[.12,.24]){const T=M?new Ht(x,.028,.03):new Ht(.03,.028,x);T.translate((g+m)/2,v,(_+u)/2),s.push(gt(T,()=>o,.08))}},d=.07;for(let g=0;g<e*2;g++){const _=g*.5,m=_+.5;l(Math.min(e-1,Math.floor(_+.25)),n-1)||(h(_,n+d),h(m,n+d),p(_,n+d,m,n+d))}for(let g=0;g<n*2;g++){const _=g*.5,m=_+.5;l(e-1,Math.min(n-1,Math.floor(_+.25)))||(h(e+d,_),h(e+d,m),p(e+d,_,e+d,m))}if(!s.length)return null;const f=new Dt(_e(s,!1),new Jt({vertexColors:!0,roughness:.9}));return f.castShadow=!0,f.receiveShadow=!0,f}function W1(i,t,e=Math.PI*.72){const s=Vs(t).filter(d=>d.x>t.width);if(s.length===0)return;const r=s.reduce((d,f)=>f.z>d.z?f:d),o=Math.cos(e),a=Math.sin(e),c=r.r+2.2,l=(d,f)=>{const g=d-r.x,_=f-r.z;return[r.x+g*o+_*a,r.z-g*a+_*o]},h=new Set(i.runes);for(const d of i.campfires){for(const f of d.flames)h.add(f);h.add(d.light)}i.group.updateMatrixWorld(!0);const p=new L;i.group.traverse(d=>{if(h.has(d)||!(d instanceof Dt)||!d.geometry)return;if(d.getWorldPosition(p),p.lengthSq()>.5){if(Math.hypot(p.x-r.x,p.z-r.z)<=c){const[u,x]=l(d.position.x,d.position.z);d.position.set(u,d.position.y,x),d.rotation.y+=e}return}const f=d.geometry.clone(),g=f.attributes.position,_=f.attributes.normal;if(!g)return;let m=!1;for(let u=0;u+2<g.count;u+=3){const x=(g.getX(u)+g.getX(u+1)+g.getX(u+2))/3,M=(g.getZ(u)+g.getZ(u+1)+g.getZ(u+2))/3;if(!(Math.hypot(x-r.x,M-r.z)>c)){m=!0;for(let v=0;v<3;v++){const T=u+v,[S,b]=l(g.getX(T),g.getZ(T));if(g.setX(T,S),g.setZ(T,b),_){const R=_.getX(T),y=_.getZ(T);_.setX(T,R*o+y*a),_.setZ(T,-R*a+y*o)}}}}m&&(g.needsUpdate=!0,_&&(_.needsUpdate=!0),f.computeBoundingSphere(),d.geometry=f)})}function X1(i,t,e){const n=new ke,s=i.width,r=i.height,o=(()=>{let D=5150;return()=>((D=D*16807%2147483647)-1)/2147483646})(),c=Vs(i).filter(D=>D.x>s).reduce((D,O)=>!D||O.z>D.z?O:D,null),l=e.extX(r+2.2),h=new L(l+1.5,0,r+2.1),p=new L((l+s)*.52,0,r+3.35),d=new L(s+1.55,0,r+1.55),f=c?new L(c.x-1.35,0,c.z+1.35):new L(s+2.2,0,r*.62),g=new cv([h,p,d,f]),_=[],m=[9143931,10196359,7763310,10722443].map(D=>new H(D)),u=new H(5667400),x=new H(6045222),M=new H(5791339),v=26;for(let D=0;D<=v;D++){const O=D/v,N=g.getPoint(O),q=g.getTangent(O),tt=-q.z,ct=q.x,ut=(o()-.5)*.42,lt=N.x+tt*ut,z=N.z+ct*ut,K=t(lt,z),ht=new Ke(.24+o()*.09,0);ht.scale(1.35,.24,1.05),ht.rotateY(Math.atan2(q.x,q.z)+(o()-.5)*.45),ht.translate(lt,K+.025,z);const st=m[Math.floor(o()*m.length)];if(_.push(gt(ht,(dt,_t)=>_t<K+.028&&o()<.35?u:st,.09)),o()<.65){const dt=o()<.5?-1:1,_t=N.x+tt*dt*(.42+o()*.25),X=N.z+ct*dt*(.42+o()*.25),J=t(_t,X),et=new Ke(.06+o()*.05,0);et.scale(1.2,.6,1.1),et.translate(_t,J+.03,X),_.push(gt(et,()=>o()<.3?u:m[2],.1))}}{const D=h.x-.35,O=h.z-.45,N=t(D,O),q=new Ht(.08,.72,.08);q.translate(D,N+.36,O),_.push(gt(q,()=>x,.08));const tt=new Ht(.28,.06,.06);tt.translate(D+.11,N+.68,O),_.push(gt(tt,()=>x,.08));const ct=new Ae(.11,.1,4);ct.translate(D+.21,N+.61,O),_.push(gt(ct,()=>M,.08));const ut=new Dt(new Ve(.065,0),new Jt({color:16765565,emissive:16747556,emissiveIntensity:1.9,roughness:.2}));ut.position.set(D+.21,N+.51,O),n.add(ut);const lt=new ji(16750899,1.3,4.5,1.6);lt.position.set(D+.21,N+.55,O),n.add(lt)}const T=p.x+.35,S=p.z-.45,b=t(T,S),R=new ge(.72,.84,.11,8);R.translate(T,b+.055,S),_.push(gt(R,(D,O)=>O<b+.07?u:m[0],.12));const y=new ge(.42,.52,.14,8);y.translate(T,b+.17,S),_.push(gt(y,()=>m[1],.1));const w=new Jt({color:8246268,emissive:959977,emissiveIntensity:2.1,roughness:.2});for(let D=0;D<4;D++){const O=D/4*Math.PI*2+.45,N=1.05+D%2*.12,q=T+Math.cos(O)*N,tt=S+Math.sin(O)*N,ct=t(q,tt),ut=.52+D%2*.18,lt=new ge(.08,.13,ut,5);lt.rotateZ((o()-.5)*.18),lt.rotateX((o()-.5)*.18),lt.rotateY(O),lt.translate(q,ct+ut*.48,tt),_.push(gt(lt,(K,ht)=>ht<ct+.14?u:M,.12));const z=new Dt(new Ve(.055,0),w);z.scale.set(.8,1.6,.8),z.position.set(q-Math.cos(O)*.09,ct+ut*.58,tt-Math.sin(O)*.09),n.add(z)}const C=new Dt(new Ve(.17,0),new Jt({color:12248829,emissive:3718648,emissiveIntensity:2.2,roughness:.15,metalness:.1}));C.scale.set(.85,1.55,.85),C.position.set(T,b+.62,S),n.add(C);const U=new ji(3718648,1.6,5.2,1.5);U.position.set(T,b+.68,S),n.add(U);const F=new Jt({vertexColors:!0,roughness:.88}),B=[[-1.45,.55,"rock"],[1.35,-.65,"bush"],[-.95,-1.25,"bush"],[1.65,.85,"birch"]];for(const[D,O,N]of B){const q=T+D,tt=S+O,ct=t(q,tt);if(N==="rock"){const ut=Fs(.75,o);ut.translate(q,ct+.06,tt),_.push(ut)}else if(N==="bush")for(const ut of Md(1.05,o))ut.translate(q,ct,tt),_.push(ut);else for(const ut of Bo(.95,o,1))ut.translate(q,ct,tt),_.push(ut)}const $=new Dt(_e(_,!1),F);return $.castShadow=!0,$.receiveShadow=!0,n.add($),{group:n,crystal:C}}function Y1(i,t=new H(4947271),e=new H(14073492)){const n=new ke,s=i.width,r=i.height,o=o1(i),a=F1(i,o);n.add(a.group);const c=H1(i,o,o.bridgeTiles);n.add(c);const l=[];for(let D=0;D<=s;D++)l.push(D,.012,0,D,.012,r);for(let D=0;D<=r;D++)l.push(0,.012,D,s,.012,D);const h=new Ce;h.setAttribute("position",new te(l,3)),n.add(new ov(h,new md({color:14482663,transparent:!0,opacity:.1}))),n.add(o.group);const p=[];for(let D=0;D<r;D++)for(let O=0;O<s;O++){const N=D*s+O;i.tiles[N]===1&&!o.bridgeTiles.has(N)&&p.push([O+.5,D+.5])}const d=new Ht(.97,.05,.97),f=new Jt({color:16777215,roughness:.92,bumpMap:Ao(128,28,3),bumpScale:.02}),g=new si(d,f,Math.max(1,p.length));g.receiveShadow=!0;const _=new Ne,m=new H;p.forEach(([D,O],N)=>{_.position.set(D,.022,O),_.rotation.set(0,(Wh(D,O,5)-.5)*.04,0),_.updateMatrix(),g.setMatrixAt(N,_.matrix);const q=.88+Wh(D,O,11)*.22;m.copy(e).multiplyScalar(q),g.setColorAt(N,m)}),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),n.add(g);const u=G1(i,o.bridgeTiles,o.riverCells);u&&n.add(u);const x=i.waypoints[0],M=i.waypoints[1]??x;n.add(Jv(i,o.riverColsAtNorth));const v=i.waypoints[i.waypoints.length-1],T=v%s+.5,S=Math.floor(v/s)+.5,b=M1();b.group.position.set(T,0,S);{const D=v%s,O=Math.floor(v/s);let N=Math.PI/2;for(const[q,tt]of[[1,0],[0,1],[0,-1],[-1,0]]){const ct=D+q,ut=O+tt;if(!(ct<0||ut<0||ct>=s||ut>=r)&&i.tiles[ut*s+ct]===1){N=Math.atan2(q,tt);break}}b.group.rotation.y=N}n.add(b.group);const R=[];{const D=[],O=(()=>{let dt=99;return()=>((dt=dt*16807%2147483647)-1)/2147483646})(),N=dt=>_e(dt,!1),q=new Jt({vertexColors:!0,roughness:.85}),tt=new bs(N(Co(1,O)),q,24,.03,1),ct=new bs(N(ll(1,O,1)),q,24,.03,1),ut=new bs(N(Bo(1,O,1)),q,24,.035,1),lt=new bs(N(Md(1,O)),q,24,.06,1),z=new H(1,1,1);let K=0,ht=0,st=0;for(let dt=1;dt<r-1;dt++)for(let _t=1;_t<s-1;_t++){const X=dt*s+_t;if(i.tiles[X]!==0||X===x||X===M||X===v)continue;const J=O(),et=_t+.5+(O()-.5)*.2,vt=dt+.5+(O()-.5)*.2;if(J<.09&&K<10){i.tiles[X]=2;const I=.65+O()*.65,Rt=Fs(I,O);Rt.translate(et,.1*I,vt),D.push(Rt);for(let yt=0;yt<2;yt++){const St=Fs(.25+O()*.2,O);St.translate(et+(O()-.5)*.5,.02,vt+(O()-.5)*.5),D.push(St)}K++}else if(J>=.09&&J<.22&&ht<16){i.tiles[X]=2;const I=O(),Rt=.8+O()*.4;(I<.5?tt:I<.8?ct:ut).add(et,0,vt,O()*Math.PI*2,Rt,z),ht++}else J>=.22&&J<.31&&st<10&&(i.tiles[X]=2,lt.add(et,0,vt,O()*Math.PI*2,.9+O()*.5,z),st++)}if(D.length>0){const dt=new Dt(_e(D,!1),new Jt({vertexColors:!0,roughness:.92}));dt.castShadow=!0,dt.receiveShadow=!0,n.add(dt)}for(const dt of[tt,ct,ut,lt])dt.finalize(),dt.mesh.castShadow=!0,dt.mesh.receiveShadow=!0,n.add(dt.mesh),R.push(dt)}const y=Wv(i,a.heightAt);W1(y,i,Math.PI*.72),n.add(y.group);const w=X1(i,a.heightAt,o);n.add(w.group);const C=w.crystal.position.y,U=V1(i,o);U&&n.add(U);const F=B1(i,a.heightAt,o);n.add(F.group);const B=new h1(new L(s/2,0,r/2));n.add(B.group);for(const D of y.campfires)B.addCampfire(D);B.setTower(T,b.topY,S);let $=1;return{root:n,floor:c,path:g,base:b.crystal,shrine:{group:b.group,crystal:b.crystal,light:b.light,flames:b.flames,cracks:b.cracks,crystalHomeY:b.crystalHomeY,crystalBrokenY:b.crystalBrokenY,topY:b.topY},setShrineState:D=>{$=D,B.setShrineRatio(D)},attachFx:D=>B.attachFx(D),update:(D,O=24)=>{B.update(D),o.update(D),a.update(D),F.update();for(const N of R)N.update();for(const N of y.runes)N.rotation.y=D*1.2;w.crystal.rotation.y=D*1.35,w.crystal.position.y=C+Math.sin(D*2.4)*.05,b.setState($,D)}}}function q1(i=8,t=6){const e=new ke;e.add(new hv(13625087,6126154,.85));const n=new fv(16773590,1.8);n.position.set(i+vo.x,vo.y,t+vo.z),n.target.position.set(i,0,t),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=15;return n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n),e.add(n.target),e}function $1(i){return new nl(i,.016)}class Z1{constructor(t){Y(this,"camera",new fn(40,1,.1,600));Y(this,"target",new L(8,0,6));Y(this,"distance",24);Y(this,"pitch",.7);Y(this,"yaw",Math.PI/4);Y(this,"last",{x:0,y:0});Y(this,"pointers",new Map);Y(this,"lastPinch",0);Y(this,"onTap");Y(this,"onHover");Y(this,"onPointerDown",t=>{this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.last={x:t.clientX,y:t.clientY}});Y(this,"onPointerMove",t=>{var s;if((s=this.onHover)==null||s.call(this,t),!this.pointers.has(t.pointerId)||this.pointers.size!==1)return;const e=t.clientX-this.last.x,n=t.clientY-this.last.y;this.pan(e,n),this.last={x:t.clientX,y:t.clientY}});Y(this,"onPointerUp",t=>{var n;const e=this.pointers.get(t.pointerId);if(this.pointers.delete(t.pointerId),e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<8&&this.pointers.size===0&&((n=this.onTap)==null||n.call(this,t)),this.pointers.size===1){const s=this.pointers.values().next().value;this.last={x:s.x,y:s.y}}});Y(this,"onWheel",t=>{t.preventDefault(),this.distance=Math.max(8,Math.min(55,this.distance*(1+t.deltaY*.001))),this.update()});Y(this,"onTouchStart",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]];this.lastPinch=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),this.last={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2}}});Y(this,"onTouchMove",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),r={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2};this.lastPinch>0&&s>0&&(this.distance=Math.max(8,Math.min(55,this.distance*(this.lastPinch/s))),this.update()),this.lastPinch=s,this.pan(r.x-this.last.x,r.y-this.last.y),this.last=r}});Y(this,"onTouchEnd",t=>{t.touches.length<2&&(this.lastPinch=0)});this.domElement=t,this.update(),this.bind()}focus(t,e){this.target.set(t,0,e),this.update()}bind(){this.domElement.addEventListener("pointerdown",this.onPointerDown),this.domElement.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.domElement.addEventListener("wheel",this.onWheel,{passive:!1}),this.domElement.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd)}pan(t,e){const n=this.distance*.0016,s=new L(Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),r=new L(-s.z,0,s.x);this.target.addScaledVector(r,-t*n),this.target.addScaledVector(s,e*n),this.update()}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}update(){const t=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.cos(this.yaw)*t*this.distance,Math.sin(this.pitch)*this.distance,this.target.z+Math.sin(this.yaw)*t*this.distance),this.camera.lookAt(this.target)}pickGrid(t,e){const n=this.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((e-n.top)/n.height)*2+1,o=new L(s,r,.5).unproject(this.camera).sub(this.camera.position).normalize();if(Math.abs(o.y)<1e-4)return null;const a=-this.camera.position.y/o.y;return a<0?null:{x:this.camera.position.x+o.x*a,y:this.camera.position.z+o.z*a}}}class jn{constructor(t,e,n){Y(this,"mesh");Y(this,"indexById",new Map);Y(this,"freeList",[]);this.geometry=t,this.maxInstances=n,this.mesh=new si(t,e,n),this.mesh.instanceMatrix.setUsage(Bn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}get instanceCount(){return this.mesh.count}upsert(t,e,n,s=1){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16;return o[a+0]=s,o[a+1]=0,o[a+2]=0,o[a+3]=0,o[a+4]=0,o[a+5]=s,o[a+6]=0,o[a+7]=0,o[a+8]=0,o[a+9]=0,o[a+10]=s,o[a+11]=0,o[a+12]=e.x,o[a+13]=e.y,o[a+14]=e.z??0,o[a+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,n),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}place(t,e,n,s){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16,c=n.elements;for(let l=0;l<16;l++)o[a+l]=c[l];return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,s),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;n[s+0]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}syncActive(t){for(const e of this.indexById.keys())t.has(e)||this.remove(e)}clear(){this.indexById.clear(),this.freeList=[],this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function j1(i=.35){return new Ke(i,0)}function K1(i=.5){return new ge(.012,.03,i,5)}function Qr(i,t){const e=i.toNonIndexed(),n=e.attributes.position.count,s=new Float32Array(n*3),r=new H(t);for(let o=0;o<n;o++)s[o*3+0]=r.r,s[o*3+1]=r.g,s[o*3+2]=r.b;return e.setAttribute("color",new Te(s,3)),e}function J1(){const i=new Gn(.13,10,8),t=new wn(.128,.018,5,12);t.rotateX(Math.PI/2);const e=new ge(.018,.026,.09,5);e.translate(0,.16,0);const n=new Gn(.032,6,4);return n.translate(0,.215,0),_e([Qr(i,2829877),Qr(t,4867128),Qr(e,9080728),Qr(n,16754240)],!1)}function Q1(i=.6,t=5){let e=777;const n=()=>((e=e*16807%2147483647)-1)/2147483646,s=[];for(let d=0;d<=t;d++){const f=d/t,g=d===0||d===t?0:(n()-.5)*.14,_=d===0||d===t?0:(n()-.5)*.14;s.push(new L(g,-i/2+f*i,_))}const r=new L(0,1,0),o=[],a=new L,c=new L,l=new Dn,h=new L(1,1,1),p=new ee;for(let d=0;d<t;d++){c.subVectors(s[d+1],s[d]);const f=c.length();c.normalize();const g=d===t-1?.012:.02,_=new ge(g,g*1.2,f,4);l.setFromUnitVectors(r,c),a.addVectors(s[d],s[d+1]).multiplyScalar(.5),p.compose(a,l,h),_.applyMatrix4(p),o.push(_)}return _e(o,!1)}const $e=Math.PI;function tx(i){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function kt(i,t,e=0,n=1234){const s=i.toNonIndexed(),r=s.attributes.position.count,o=new Float32Array(r*3),a=new H(t),c=tx(n);for(let l=0;l<r;l+=3){const h=e>0?1+(c()-.5)*e:1;for(let p=0;p<3;p++)o[(l+p)*3+0]=a.r*h,o[(l+p)*3+1]=a.g*h,o[(l+p)*3+2]=a.b*h}return s.setAttribute("color",new Te(o,3)),s}function Fn(i,t,e,n=8){return new ge(i,t,e,n)}function Mn(i,t,e,n=0,s=8){const r=Fn(t,i,e,s);return r.rotateX($e/2-n),r}function Yh(i=.03){return new Gn(i,6,4)}function vi(i){return _e(i,!1)}function to(i,t,e,n,s){const r=Fn(i+.08,e,.09,n);r.translate(0,.045,0);const o=Fn(i,i+.06,.11,n);return o.translate(0,.145,0),[kt(r,9278366,.16,s),kt(o,12830928,.12,s+7)]}function ex(i){switch(i){case"cannon":{const t=to(.4,.48,.54,8,11),e=Fn(.335,.335,.05,8);e.translate(0,.245,0),t.push(kt(e,3949134,.1,21));const n=Fn(.26,.32,.26,8);n.translate(0,.39,0),t.push(kt(n,16777215));const s=Fn(.19,.27,.09,8);s.translate(0,.555,0),t.push(kt(s,15001838,.08,31));const r=Mn(.135,.09,.62,.06);r.translate(0,.42,.42),t.push(kt(r,15922424,.06,41));const o=Mn(.115,.115,.09);o.translate(0,.439,.7),t.push(kt(o,3949134,.08,51));const a=new Gn(.13,8,6);a.translate(0,.42,.1),t.push(kt(a,14146788,.08,61));for(let c=0;c<6;c++){const l=c/6*$e*2+.26,h=Yh(.028);h.translate(Math.cos(l)*.3,.36,Math.sin(l)*.3),t.push(kt(h,15659510,0,71))}return vi(t)}case"sniper":{const t=to(.26,.32,.4,6,13),e=Fn(.12,.2,.4,6);e.translate(0,.4,0),t.push(kt(e,16777215));const n=Fn(.165,.165,.045,6);n.translate(0,.615,0),t.push(kt(n,3949134,.1,23));const s=new Ht(.2,.15,.32);s.translate(0,.71,.02),t.push(kt(s,15659510,.06,33));const r=Mn(.045,.032,.85);r.translate(0,.71,.55),t.push(kt(r,14672873,.05,43));const o=Mn(.062,.062,.09);o.translate(0,.71,.93),t.push(kt(o,3949134,.08,53));const a=new Ht(.05,.055,.17);a.translate(0,.815,.06),t.push(kt(a,3949134,.05,63));const c=Mn(.022,.022,.02);c.translate(0,.815,.15),t.push(kt(c,10475775,0,73));const l=new Ae(.016,.24,4);l.rotateX(-.35),l.translate(0,.9,-.11),t.push(kt(l,4870496,0,83));for(let h=0;h<3;h++){const p=h/3*$e*2+$e/6,d=new Ht(.035,.16,.1);d.rotateY(-p),d.rotateX(.35),d.translate(Math.cos(p)*.17,.27,Math.sin(p)*.17),t.push(kt(d,12173257,.08,93))}return vi(t)}case"bomber":{const t=to(.44,.47,.52,12,17),e=Fn(.45,.47,.14,12);e.translate(0,.24,0),t.push(kt(e,12036490,.14,27));const n=new Gn(.29,12,8,0,$e*2,0,$e/2);n.translate(0,.3,0),t.push(kt(n,16777215));const s=new wn(.255,.026,6,14);s.rotateX($e/2),s.translate(0,.38,0),t.push(kt(s,4867128,.08,37));const r=new wn(.155,.022,6,12);r.rotateX($e/2),r.translate(0,.52,0),t.push(kt(r,4867128,.08,47));const o=Mn(.185,.135,.44,.5,10);o.translate(0,.44,.3),t.push(kt(o,15330287,.06,57));const a=Mn(.155,.155,.08,.5,10);a.translate(0,.545,.51),t.push(kt(a,4867128,.08,67));for(let c=0;c<8;c++){const l=c/8*$e*2,h=Yh(.026);h.translate(Math.cos(l)*.3,.335,Math.sin(l)*.3),t.push(kt(h,15789798,0,77))}return vi(t)}case"frost":{const t=to(.26,.32,.4,6,19);for(let o=0;o<6;o++){const a=o/6*$e*2,c=Fn(.028,.048,.17,4);c.translate(Math.cos(a)*.33,.28,Math.sin(a)*.33),t.push(kt(c,14282232,.08,87+o));const l=new Ve(.045);l.scale(1,1.6,1),l.translate(Math.cos(a)*.33,.4,Math.sin(a)*.33),t.push(kt(l,15398911,0,101+o))}const e=new Ve(.23);e.scale(.9,1.85,.9),e.translate(0,.62,0),t.push(kt(e,16777215));const n=new Ve(.1);n.scale(1,1.7,1),n.rotateZ(.45),n.translate(-.185,.42,.06),t.push(kt(n,14086143,0,121));const s=new Ve(.085);s.scale(1,1.6,1),s.rotateZ(-.5),s.translate(.17,.38,-.08),t.push(kt(s,14086143,0,131));const r=new wn(.21,.016,6,20);return r.rotateX($e/2-.35),r.translate(0,.66,0),t.push(kt(r,12577279,0,141)),vi(t)}default:{const t=new Ht(.65,.65,.65);return t.translate(0,.325,0),kt(t,16777215)}}}const Li=16764766,eo=13210158,Di=15330805,nx=11186880;function er(i,t,e=18){const n=new wn(i,t,6,e);return n.rotateX($e/2),n}function rr(i,t,e=4){return new Ae(i,t,e)}function qh(i,t,e,n,s,r,o){for(let a=0;a<t;a++){const c=a/t*$e*2+.3,l=rr(s,r);l.translate(Math.cos(c)*e,n,Math.sin(c)*e),i.push(kt(l,o,.06,300+a*13))}}function ix(i,t){if(t<=0)return null;switch(i){case"cannon":{const e=[];if(t===1){const n=er(.335,.036);n.translate(0,.44,0),e.push(kt(n,Li,.08,211));for(const r of[-1,1]){const o=new Ht(.09,.14,.18);o.rotateZ(-r*.28),o.translate(r*.31,.53,-.02),e.push(kt(o,eo,.1,221+r))}const s=Mn(.125,.125,.05);s.translate(0,.436,.6),e.push(kt(s,Li,0,231))}else{for(const s of[-1,1]){const r=Mn(.055,.042,.44,.06,6);r.translate(s*.17,.47,.4),e.push(kt(r,Di,.05,241+s))}qh(e,3,.15,.65,.032,.16,Di);const n=rr(.04,.22);n.translate(0,.7,0),e.push(kt(n,16771504,0,251))}return vi(e)}case"sniper":{const e=[];if(t===1){const n=er(.185,.03,12);n.translate(0,.475,0),e.push(kt(n,Li,.08,261));for(const r of[-1,1]){const o=rr(.013,.32);o.rotateZ(-r*.16),o.translate(r*.08,.92,-.1),e.push(kt(o,eo,0,271+r))}const s=Mn(.058,.058,.05);s.translate(0,.71,.84),e.push(kt(s,Li,0,281))}else{for(const r of[-1,1]){const o=Mn(.028,.022,.52);o.translate(r*.085,.755,.52),e.push(kt(o,Di,.04,291+r))}const n=new wn(.15,.018,6,20);n.rotateX($e/2-.35),n.translate(0,.96,0),e.push(kt(n,Di,0,301));const s=rr(.035,.18);s.translate(0,.9,0),e.push(kt(s,16771504,0,311))}return vi(e)}case"bomber":{const e=[];if(t===1){const n=er(.465,.036,22);n.translate(0,.29,0),e.push(kt(n,Li,.08,321));for(const s of[-1,1]){const r=new Ht(.13,.11,.18);r.rotateY(s*.3),r.translate(s*.36,.295,-.06),e.push(kt(r,eo,.1,331+s));const o=new Ht(.145,.03,.195);o.rotateY(s*.3),o.translate(s*.36,.365,-.06),e.push(kt(o,Li,0,341+s))}}else{for(const s of[-1,1]){const r=Mn(.095,.075,.34,.55,8);r.translate(s*.16,.42,.16),e.push(kt(r,Di,.05,351+s))}qh(e,4,.1,.63,.028,.15,Di);const n=rr(.036,.2);n.translate(0,.68,0),e.push(kt(n,16771504,0,361))}return vi(e)}case"frost":{const e=[];if(t===1){for(let s=0;s<3;s++){const r=s/3*$e*2+.5,o=new Ve(.055);o.scale(1,1.7,1),o.translate(Math.cos(r)*.3,.8,Math.sin(r)*.3),e.push(kt(o,Li,0,371+s))}const n=er(.29,.026,14);n.translate(0,.235,0),e.push(kt(n,eo,.08,381))}else{const n=new Ve(.09);n.scale(1,1.9,1),n.translate(0,1.18,0),e.push(kt(n,16771504,0,391));const s=new wn(.13,.016,6,18);s.rotateX($e/2+.4),s.translate(0,1.1,0),e.push(kt(s,Di,0,401));const r=er(.29,.028,14);r.translate(0,.235,0),e.push(kt(r,nx,.08,411))}return vi(e)}default:return null}}const $h={cannon:[0,.44,.78],sniper:[0,.71,1.02],bomber:[0,.58,.58],frost:[0,1.1,0]},he=Math.PI*2,ft=(i,t)=>i+Math.random()*(t-i),no=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],sx=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Zh=[1,1,1],io=[1,.95,.75],rx=[1,.78,.32],ox=[.75,.14,.02],jh=[1,.7,.2],Kh=[.6,.08,0],Ca=[1,.9,.55],Jh=[.9,.3,.05],nr=[.8,.97,1],xs=[.15,.45,.95],ax=[.35,.65,.85],Qh=[.8,.68,.5],cx=[.55,.55,.6],lx=[.3,.3,.34],hx=[.75,.75,.78];function wd(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Ro=i=>{const t=Math.round(Math.min(1,Math.max(0,i))*255);return`rgb(${t},${t},${t})`};function xr(i,t,e){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i,i),e(s,i);const r=new il(n);return r.colorSpace=Jn,r.anisotropy=t,r.needsUpdate=!0,r}function Mi(i,t,e,n,s){const r=i.createRadialGradient(t,e,0,t,e,n);for(const[o,a]of s)r.addColorStop(o,Ro(a));i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)}const en={};function Sd(){return en.glow??(en.glow=xr(128,1,(i,t)=>Mi(i,t/2,t/2,t/2,[[0,1],[.12,.8],[.3,.38],[.55,.12],[.8,.03],[1,0]])))}function ux(){return en.ring??(en.ring=xr(256,4,(i,t)=>Mi(i,t/2,t/2,t/2,[[0,.12],[.45,.04],[.68,.3],[.84,.92],[.89,1],[.94,.4],[1,0]])))}function dx(){return en.frost??(en.frost=xr(256,4,(i,t)=>{Mi(i,t/2,t/2,t/2,[[0,.5],[.4,.15],[1,0]]),i.save(),i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=t*.03;const e=t*.44;for(let n=0;n<6;n++){i.save(),i.rotate(n*Math.PI/3),i.strokeStyle=Ro(.95),i.lineWidth=t*.014,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e),i.stroke();for(const[s,r]of[[.38,.26],[.62,.18],[.8,.1]]){const o=-e*s;i.lineWidth=t*.009,i.beginPath(),i.moveTo(0,o),i.lineTo(r*e*.75,o-r*e*.55),i.moveTo(0,o),i.lineTo(-r*e*.75,o-r*e*.55),i.stroke()}i.restore()}i.strokeStyle=Ro(.4),i.lineWidth=t*.008,i.beginPath(),i.arc(0,0,e*.96,0,he),i.stroke(),i.restore()}))}function fx(){return en.puff??(en.puff=xr(128,1,(i,t)=>{const e=wd(7);i.globalCompositeOperation="lighter";for(let n=0;n<16;n++){const s=e()*he,r=e()*.2*t,o=(.14+e()*.12)*t;Mi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.28],[.5,.14],[1,0]])}i.globalCompositeOperation="multiply",Mi(i,t/2,t/2,t/2,[[0,1],[.7,.85],[1,0]])}))}function px(){return en.decal??(en.decal=xr(256,4,(i,t)=>{const e=wd(11);i.globalCompositeOperation="lighter";for(let n=0;n<12;n++){const s=e()*he,r=e()*.22*t,o=(.08+e()*.1)*t;Mi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.5],[.6,.25],[1,0]])}Mi(i,t/2,t/2,t*.3,[[0,.9],[.5,.4],[1,0]]),i.strokeStyle=Ro(.7),i.lineCap="round";for(let n=0;n<10;n++){let s=n/10*he+(e()-.5)*.4,r=t/2,o=t/2;i.lineWidth=1.2+e()*1.2,i.beginPath(),i.moveTo(r,o);const a=4,c=(.28+e()*.18)*t;for(let l=0;l<a;l++)s+=(e()-.5)*.7,r+=Math.cos(s)*c/a,o+=Math.sin(s)*c/a,i.lineTo(r,o);i.stroke()}i.globalCompositeOperation="multiply",Mi(i,t/2,t/2,t/2,[[0,1],[.8,1],[1,0]])}))}function bd(i,t,e,n,s){let r=1;return i>s&&n!==0&&(r=Math.pow(Math.max(0,(1-i)/(1-s)),n)),e>0&&t<e&&(r*=t/e),r}function Ed(i,t,e,n,s,r){const o=new Ie({map:t,transparent:!0,depthWrite:!1,blending:e,fog:!1});r&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2);const a=new si(i,o,n);return a.instanceMatrix.setUsage(Bn),a.instanceColor=new Yi(new Float32Array(n*3),3),a.instanceColor.setUsage(Bn),a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=s,a}const Ms=25;class tu{constructor(t,e,n,s){Y(this,"mesh");Y(this,"d");Y(this,"n",0);this.cap=t,this.mesh=Ed(new gn(1,1),e,n,t,s,!1),this.d=new Float32Array(t*Ms)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Ms,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y,e[n+2]=t.z,e[n+3]=t.vx??0,e[n+4]=t.vy??0,e[n+5]=t.vz??0,e[n+6]=0,e[n+7]=Math.max(.001,t.life),e[n+8]=t.size,e[n+9]=t.size1??t.size,e[n+10]=t.c0[0],e[n+11]=t.c0[1],e[n+12]=t.c0[2],e[n+13]=s[0],e[n+14]=s[1],e[n+15]=s[2],e[n+16]=t.drag??0,e[n+17]=t.gravity??0,e[n+18]=t.stretch??0,e[n+19]=t.rot??0,e[n+20]=t.spin??0,e[n+21]=t.gain??1,e[n+22]=t.fadeIn??0,e[n+23]=t.fadePow??2,e[n+24]=Math.min(.99,t.hold??0)}update(t,e){const n=e[0],s=e[1],r=e[2],o=e[4],a=e[5],c=e[6],l=e[8],h=e[9],p=e[10],d=this.d,f=this.mesh.instanceMatrix.array,g=this.mesh.instanceColor.array;let _=0;for(;_<this.n;){const m=_*Ms,u=d[m+6]+t,x=d[m+7];if(u>=x){const ut=--this.n;_!==ut&&d.copyWithin(m,ut*Ms,ut*Ms+Ms);continue}d[m+6]=u;let M=d[m+3],v=d[m+4],T=d[m+5];const S=d[m+16];if(S>0){const ut=Math.exp(-S*t);M*=ut,v*=ut,T*=ut}const b=d[m+17];v+=b*t;let R=d[m+0]+M*t,y=d[m+1]+v*t,w=d[m+2]+T*t;b<0&&y<.03&&(y=.03,v=-v*.3,M*=.6,T*=.6),d[m+0]=R,d[m+1]=y,d[m+2]=w,d[m+3]=M,d[m+4]=v,d[m+5]=T;const C=u/x,U=1-(1-C)*(1-C),F=d[m+8]+(d[m+9]-d[m+8])*U;let B,$,D=F,O=F;const N=d[m+18];let q=!1;if(N>0){const ut=M*n+v*s+T*r,lt=M*o+v*a+T*c,z=Math.hypot(ut,lt);z>.05&&(B=ut/z,$=lt/z,D=F*(1+N*z),O=F*.5,q=!0)}if(!q){const ut=d[m+19]+d[m+20]*u;B=Math.cos(ut),$=Math.sin(ut)}const tt=_*16;f[tt]=(n*B+o*$)*D,f[tt+1]=(s*B+a*$)*D,f[tt+2]=(r*B+c*$)*D,f[tt+3]=0,f[tt+4]=(-n*$+o*B)*O,f[tt+5]=(-s*$+a*B)*O,f[tt+6]=(-r*$+c*B)*O,f[tt+7]=0,f[tt+8]=l,f[tt+9]=h,f[tt+10]=p,f[tt+11]=0,f[tt+12]=R,f[tt+13]=y,f[tt+14]=w,f[tt+15]=1;const ct=bd(C,u,d[m+22],d[m+23],d[m+24])*d[m+21];g[_*3]=(d[m+10]+(d[m+13]-d[m+10])*C)*ct,g[_*3+1]=(d[m+11]+(d[m+14]-d[m+11])*C)*ct,g[_*3+2]=(d[m+12]+(d[m+15]-d[m+12])*C)*ct,_++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const ys=20;class Ra{constructor(t,e,n,s){Y(this,"mesh");Y(this,"d");Y(this,"n",0);this.cap=t;const r=new gn(2,2);r.rotateX(-Math.PI/2),this.mesh=Ed(r,e,n,t,s,!0),this.d=new Float32Array(t*ys)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*ys,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y??.08,e[n+2]=t.z,e[n+3]=0,e[n+4]=Math.max(.001,t.life),e[n+5]=t.size,e[n+6]=t.size1??t.size,e[n+7]=t.c0[0],e[n+8]=t.c0[1],e[n+9]=t.c0[2],e[n+10]=s[0],e[n+11]=s[1],e[n+12]=s[2],e[n+13]=t.rot??0,e[n+14]=t.spin??0,e[n+15]=t.gain??1,e[n+16]=t.fadeIn??0,e[n+17]=t.fadePow??1.5,e[n+18]=Math.min(.99,t.hold??0)}update(t){const e=this.d,n=this.mesh.instanceMatrix.array,s=this.mesh.instanceColor.array;let r=0;for(;r<this.n;){const o=r*ys,a=e[o+3]+t,c=e[o+4];if(a>=c){const u=--this.n;r!==u&&e.copyWithin(o,u*ys,u*ys+ys);continue}e[o+3]=a;const l=a/c,h=1-(1-l)*(1-l),p=e[o+5]+(e[o+6]-e[o+5])*h,d=e[o+13]+e[o+14]*a,f=Math.cos(d)*p,g=Math.sin(d)*p,_=r*16;n[_]=f,n[_+1]=0,n[_+2]=-g,n[_+3]=0,n[_+4]=0,n[_+5]=1,n[_+6]=0,n[_+7]=0,n[_+8]=g,n[_+9]=0,n[_+10]=f,n[_+11]=0,n[_+12]=e[o+0],n[_+13]=e[o+1],n[_+14]=e[o+2],n[_+15]=1;const m=bd(l,a,e[o+16],e[o+17],e[o+18])*e[o+15];s[r*3]=(e[o+7]+(e[o+10]-e[o+7])*l)*m,s[r*3+1]=(e[o+8]+(e[o+11]-e[o+8])*l)*m,s[r*3+2]=(e[o+9]+(e[o+12]-e[o+9])*l)*m,r++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const mx={bomb:.5,bullet:.45,frost:.55},gx={bomb:.1,bullet:.08,frost:.1};class _x{constructor(){Y(this,"meshes");Y(this,"glow");Y(this,"smoke");Y(this,"rings");Y(this,"frost");Y(this,"decals");Y(this,"trails",new Map);Y(this,"lastDt",1/60);this.decals=new Ra(48,px(),wo,1),this.smoke=new tu(512,fx(),wo,2),this.rings=new Ra(64,ux(),cn,3),this.frost=new Ra(32,dx(),cn,3),this.glow=new tu(2048,Sd(),cn,4),this.meshes=[this.decals.mesh,this.smoke.mesh,this.rings.mesh,this.frost.mesh,this.glow.mesh]}emitGlow(t){this.glow.emit(t)}emitSmoke(t){this.smoke.emit(t)}update(t,e){this.lastDt=Math.max(.001,t),e.updateMatrixWorld();const n=e.matrixWorld.elements;this.glow.update(t,n),this.smoke.update(t,n),this.rings.update(t),this.frost.update(t),this.decals.update(t)}burst(t,e,n,s,r,o,a,c,l=10,h=1){for(let p=0;p<l;p++){const d=ft(0,he),f=ft(.4,1),g=s*ft(.5,1);this.glow.emit({x:t,y:e,z:n,vx:Math.cos(d)*g,vy:f*g,vz:Math.sin(d)*g,life:r*ft(.6,1),size:.16*h*ft(.75,1.25),size1:.03*h,c0:[o,a,c],c1:[o*.3,a*.3,c*.3],drag:1.2,gravity:-6,stretch:.5,fadePow:1.5})}}spawn(t,e,n,s,r,o,a,c,l,h,p=1){this.glow.emit({x:t,y:e,z:n,vx:s,vy:r,vz:o,life:a,size:.16*p,size1:.03*p,c0:[c,l,h],c1:[c*.6,l*.5,h*.4],fadePow:1})}ring(t,e,n,s,r,o,a,c){this.rings.emit({x:t,y:e,z:n,life:r,size:s*.15,size1:s,c0:[o,a,c],fadePow:1.5,fadeIn:.02})}projectile(t,e,n,s){const r=mx[t]??.45,o=this.glow,a=this.lastDt*1.6;switch(t){case"bomb":o.emit({x:n,y:r+.1,z:s,life:a,size:.34,c0:[1,.55,.15],gain:.8,fadePow:0});break;case"frost":o.emit({x:n,y:r,z:s,life:a,size:.5,c0:[.5,.85,1],gain:.7,fadePow:0});break;case"bullet":o.emit({x:n,y:r,z:s,life:a,size:.42,c0:[1,.35,.12],gain:1,fadePow:0}),o.emit({x:n,y:r,z:s,life:a,size:.22,c0:io,gain:1.1,fadePow:0});break}let c=this.trails.get(e);if(!c){c={x:n,y:r,z:s,acc:0},this.trails.set(e,c);return}const l=n-c.x,h=s-c.z,p=Math.hypot(l,h),d=gx[t]??.16;if(p>1e-4){let f=d-c.acc,g=0;for(;f<=p&&g<8;){const _=f/p;this.trailPuff(t,c.x+l*_,r,c.z+h*_),f+=d,g++}c.acc=(c.acc+p)%d}c.x=n,c.z=s}trailPuff(t,e,n,s){switch(t){case"bomb":this.glow.emit({x:e,y:n+ft(-.02,.06),z:s,vx:ft(-.3,.3),vy:ft(.2,.7),vz:ft(-.3,.3),life:ft(.25,.45),size:.12,size1:.02,c0:jh,c1:Kh,gravity:-2,drag:1}),Math.random()<.5&&this.smoke.emit({x:e,y:n,z:s,vy:.4,life:.5,size:.12,size1:.36,c0:[.3,.3,.33],gain:.6,fadePow:1,rot:ft(0,he),spin:ft(-1,1)});break;case"frost":this.glow.emit({x:e,y:n,z:s,vx:ft(-.25,.25),vy:ft(0,.3),vz:ft(-.25,.25),life:ft(.35,.55),size:.08,size1:.01,c0:[.9,1,1],c1:xs,drag:1});break;case"bullet":this.glow.emit({x:e,y:n,z:s,life:.16,size:.24,size1:.04,c0:[1,.28,.08],c1:[.85,.08,.02],gain:.95,fadePow:1.2}),this.glow.emit({x:e,y:n,z:s,life:.12,size:.11,size1:.02,c0:io,c1:Ca,gain:1,fadePow:1.3});break;default:this.smoke.emit({x:e,y:n,z:s,life:.35,size:.1,size1:.28,c0:[.3,.3,.32],gain:.5,fadePow:1,rot:ft(0,he)})}}syncProjectiles(t){for(const e of this.trails.keys())t.has(e)||this.trails.delete(e)}impact(t,e,n,s=0){switch(t){case"bomb":return this.explosion(e,n,Math.max(1,s));case"frost":return this.frostNova(e,n);case"bullet":return this.bulletHit(e,n);default:return this.cannonHit(e,n,s>0?s:.8)}}explosion(t,e,n){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.4,size1:n*2.3,c0:io,c1:[1,.55,.15],fadePow:1.6}),s.emit({x:t,y:.4,z:e,life:.1,size:n*.8,size1:n*1.2,c0:Zh,fadePow:1});for(let r=0;r<9;r++){const o=ft(0,he),a=ft(0,n*.3),c=ft(.4,1.6);s.emit({x:t+Math.cos(o)*a,y:ft(.2,.45),z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:ft(.8,2.2),vz:Math.sin(o)*c,life:ft(.45,.8),size:ft(.35,.5),size1:ft(.8,1.2)*n*.6,c0:rx,c1:ox,drag:2.6,gravity:1.4,rot:ft(0,he),spin:ft(-2,2),gain:.85,fadePow:1.5})}for(let r=0;r<16;r++){const o=ft(0,he),a=ft(3,6.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:ft(1.5,4.5),vz:Math.sin(o)*a,life:ft(.5,.95),size:.12,size1:.04,c0:jh,c1:Kh,drag:1,gravity:-7,stretch:.7,fadePow:1.3})}for(let r=0;r<6;r++){const o=ft(0,he),a=ft(0,n*.4),c=ft(.2,.7);this.smoke.emit({x:t+Math.cos(o)*a,y:.3,z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:ft(.5,1.1),vz:Math.sin(o)*c,life:ft(1,1.6),size:.5,size1:ft(1.1,1.7)*n*.8,c0:cx,c1:lx,drag:1.4,gain:.75,fadeIn:.15,fadePow:1.2,rot:ft(0,he),spin:ft(-.8,.8)})}this.ring(t,.09,e,n*.95,.42,1,.62,.25),this.ring(t,.1,e,n*.55,.26,1,.9,.6),this.decals.emit({x:t,y:.04,z:e,life:4.5,size:n*.85,size1:n*.95,c0:hx,rot:ft(0,he),fadeIn:.04,fadePow:1,hold:.45})}frostNova(t,e,n=1.2){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.1,size1:n*1.5,c0:nr,c1:[.3,.7,1],fadePow:1.6});for(let r=0;r<14;r++){const o=ft(0,he),a=ft(2.5,4.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:ft(.6,2.5),vz:Math.sin(o)*a,life:ft(.45,.8),size:.12,size1:.04,c0:nr,c1:xs,drag:1.3,gravity:-4,stretch:.7,fadePow:1.3})}for(let r=0;r<10;r++){const o=ft(0,he),a=ft(0,n*.9);s.emit({x:t+Math.cos(o)*a,y:ft(.1,.4),z:e+Math.sin(o)*a,vx:ft(-.1,.1),vy:ft(.2,.6),vz:ft(-.1,.1),life:ft(.7,1.2),size:.1,size1:.02,c0:[.9,1,1],c1:xs,drag:.5,fadeIn:.05,fadePow:1})}for(let r=0;r<5;r++){const o=ft(0,he),a=ft(0,n*.5);s.emit({x:t+Math.cos(o)*a,y:.25,z:e+Math.sin(o)*a,vy:.3,life:.8,size:.5,size1:1.1,c0:ax,gain:.35,drag:1.5,rot:ft(0,he),spin:ft(-.5,.5),fadeIn:.05})}this.frost.emit({x:t,y:.07,z:e,life:1.3,size:.35,size1:n*1.7,c0:nr,c1:xs,rot:ft(0,he),spin:.5,fadeIn:.03,fadePow:1.4,hold:.15}),this.ring(t,.09,e,n,.38,.5,.9,1),this.ring(t,.1,e,n*.45,.2,.8,.97,1)}frostAura(t,e,n){if(Math.random()<n*7){const s=ft(0,he),r=ft(.08,.36);this.glow.emit({x:t+Math.cos(s)*r,y:ft(.12,.55),z:e+Math.sin(s)*r,vx:ft(-.08,.08),vy:ft(.25,.55),vz:ft(-.08,.08),life:ft(.45,.75),size:.11,size1:.02,c0:nr,c1:xs,gain:.85,fadeIn:.06,fadePow:1.2})}Math.random()<n*2.2&&this.frost.emit({x:t,y:.06,z:e,life:.55,size:.42,size1:.56,c0:nr,c1:xs,rot:ft(0,he),spin:.4,gain:.55,fadeIn:.05,fadePow:1.3})}bulletHit(t,e){const n=this.glow;n.emit({x:t,y:.45,z:e,life:.09,size:.5,size1:.85,c0:[1,.97,.8],c1:[1,.7,.3],fadePow:1.5});for(let s=0;s<7;s++){const r=ft(0,he),o=ft(3,6.5);n.emit({x:t,y:.45,z:e,vx:Math.cos(r)*o,vy:ft(.5,3),vz:Math.sin(r)*o,life:ft(.14,.28),size:.1,size1:.03,c0:Ca,c1:Jh,drag:1,gravity:-7,stretch:.8,fadePow:1})}this.ring(t,.09,e,.38,.16,1,.85,.5),this.smoke.emit({x:t,y:.4,z:e,vy:.5,life:.45,size:.15,size1:.38,c0:[.35,.35,.38],gain:.6,fadePow:1,rot:ft(0,he)})}cannonHit(t,e,n){const s=this.glow;s.emit({x:t,y:.35,z:e,life:.12,size:n*1.1,size1:n*1.5,c0:[1,.85,.55],c1:[1,.55,.2],fadePow:1.5});for(let r=0;r<6;r++){const o=ft(0,he),a=ft(.8,1.8);s.emit({x:t,y:.2,z:e,vx:Math.cos(o)*a,vy:ft(.2,.6),vz:Math.sin(o)*a,life:ft(.45,.7),size:.3,size1:.7,c0:Qh,c1:no(Qh,.5),drag:2.5,gain:.35,fadePow:1.2,rot:ft(0,he),spin:ft(-1,1)})}for(let r=0;r<8;r++){const o=ft(0,he),a=ft(2.5,5);s.emit({x:t,y:.3,z:e,vx:Math.cos(o)*a,vy:ft(1,3.5),vz:Math.sin(o)*a,life:ft(.22,.4),size:.1,size1:.03,c0:Ca,c1:Jh,drag:1,gravity:-9,stretch:.7,fadePow:1})}this.ring(t,.08,e,n*1.05,.28,.95,.8,.55),this.decals.emit({x:t,y:.04,z:e,life:3,size:n*.7,size1:n*.75,c0:[.6,.6,.62],rot:ft(0,he),fadeIn:.03,fadePow:1,hold:.4})}enemyDeath(t,e,n,s,r,o=1){const a=[Math.min(1,n*1.4+.15),Math.min(1,s*1.4+.15),Math.min(1,r*1.4+.15)],c=this.glow;c.emit({x:t,y:.35*o,z:e,life:.12,size:.8*o,size1:1.3*o,c0:sx(Zh,a,.4),c1:a,fadePow:1.5});const l=Math.round(10+6*(o-1));for(let h=0;h<l;h++){const p=ft(0,he),d=ft(1.6,3.4)*Math.sqrt(o);c.emit({x:t,y:.3*o,z:e,vx:Math.cos(p)*d,vy:ft(.8,3)*Math.sqrt(o),vz:Math.sin(p)*d,life:ft(.35,.6),size:ft(.14,.2)*o,size1:.02,c0:a,c1:no(a,.25),drag:1.4,gravity:-7,stretch:.5,fadePow:1.3})}for(let h=0;h<6;h++){const p=ft(0,he),d=ft(3,5.5);c.emit({x:t,y:.35*o,z:e,vx:Math.cos(p)*d,vy:ft(1,3),vz:Math.sin(p)*d,life:ft(.2,.35),size:.1,size1:.03,c0:io,c1:a,drag:1,gravity:-7,stretch:.8})}c.emit({x:t,y:.4*o,z:e,vy:1,life:.5,size:.4*o,size1:.9*o,c0:no(a,.8),c1:no(a,.2),gain:.5,drag:2,fadePow:1.5}),this.ring(t,.08,e,.55*o,.3,a[0]*.9,a[1]*.9,a[2]*.9);for(let h=0;h<2;h++)this.smoke.emit({x:t,y:.3,z:e,vy:ft(.4,.8),life:.7,size:.3*o,size1:.7*o,c0:[.35,.35,.4],gain:.5,drag:1,fadeIn:.05,fadePow:1,rot:ft(0,he)})}clear(){this.glow.clear(),this.smoke.clear(),this.rings.clear(),this.frost.clear(),this.decals.clear(),this.trails.clear()}dispose(){this.glow.dispose(),this.smoke.dispose(),this.rings.dispose(),this.frost.dispose(),this.decals.dispose()}}const vx=new ee,eu=new Dn,nu=new bn,iu=new L,Pa=new L;function pe(i,t=[0,0,0],e=1,n=[0,0,0]){return nu.set(n[0],n[1],n[2]),eu.setFromEuler(nu),typeof e=="number"?Pa.set(e,e,e):Pa.set(e[0],e[1],e[2]),iu.set(t[0],t[1],t[2]),i.applyMatrix4(vx.compose(iu,eu,Pa)),i}function me(i,t){const e=i.index?i.toNonIndexed():i;e.getAttribute("uv")&&e.deleteAttribute("uv");const n=e.getAttribute("position"),s=n.count,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let a=0;a<s;a++){r[a*3]=t.color.r,r[a*3+1]=t.color.g,r[a*3+2]=t.color.b;let c=0;if(typeof t.sway=="number")c=t.sway;else if(t.sway){const l=(n.getY(a)-t.sway[0])/(t.sway[1]-t.sway[0]);c=Math.min(1,Math.max(0,l))}o[a*4]=t.swing??0,o[a*4+1]=c,o[a*4+2]=t.glow??0,o[a*4+3]=t.orbit??0}return e.setAttribute("color",new Te(r,3)),e.setAttribute("aRig",new Te(o,4)),e}const Sn=(i,t=10,e=8)=>new Gn(i,t,e),Ji=(i,t,e=5)=>new Ae(i,t,e),xx=(i,t,e,n=6)=>new ge(i,t,e,n),Si=i=>new H(i),oi=(i,t)=>i.clone().multiplyScalar(t),mr=(i,t,e)=>i.clone().lerp(t,e),Po=Si(15260864),gr=Si(16777215),Mx=Si(1315354),yx=Si(7041144);function wx(i,t,e,n,s,r,o,a=0,c=0){for(const l of[-1,1])i.push(me(pe(Sn(s,8,6),[l*t,e,n],[1,1,.8]),{color:r,sway:c,glow:a*.3})),i.push(me(pe(Sn(s*.55,6,5),[l*t*1.05,e,n+s*.62]),{color:o,sway:c,glow:a}))}function Sx(i){const t=[],e=[.1,.65];t.push(me(pe(Sn(.3,10,8),[0,.32,0],[1,.95,1]),{color:i,sway:e})),t.push(me(pe(Sn(.2,8,6),[0,.25,.15],[1,1,.55]),{color:mr(i,gr,.4),sway:e}));for(const n of[-1,1])t.push(me(pe(Sn(.09,6,5),[n*.14,.06,.05],[1,.6,1.4]),{color:oi(i,.55),swing:n})),t.push(me(pe(Ji(.05,.17),[n*.16,.64,-.02],1,[0,0,-n*.4]),{color:Po,sway:e}));return wx(t,.1,.43,.23,.075,gr,Mx,.2,e),t.push(me(pe(new Ht(.3,.035,.05),[0,.52,.25],1,[.35,0,0]),{color:oi(i,.5),sway:e})),_e(t,!1)}function bx(i){const t=[],e=[.1,.5];t.push(me(pe(Sn(.2,10,8),[0,.27,0],[.85,.8,1.5]),{color:i,sway:e})),t.push(me(pe(new wn(.19,.022,5,12),[0,.27,.04],[.88,.84,1]),{color:oi(i,.5),sway:e})),t.push(me(pe(Ji(.07,.34),[0,.27,-.4],1,[-Math.PI/2,0,0]),{color:oi(i,.75),sway:3}));for(const s of[-.08,.08])t.push(me(pe(Ji(.045,.16,4),[0,.45,s],1,[-.5,0,0]),{color:mr(i,gr,.35),sway:e}));for(const s of[-1,1])t.push(me(pe(Sn(.06,6,5),[s*.08,.34,.33],[1,.55,.8]),{color:Si(16726830),glow:1,sway:e}));const n=[[-1,.15,1],[1,.15,-1],[-1,-.14,-1],[1,-.14,1]];for(const[s,r,o]of n)t.push(me(pe(Sn(.055,6,5),[s*.12,.07,r],[1,1.5,1]),{color:oi(i,.55),swing:o}));return _e(t,!1)}function Ex(i){const t=[],e=[.2,.8];t.push(me(pe(Sn(.36,10,7),[0,.3,0],[1.1,.65,1.15]),{color:oi(i,.9),sway:e}));const n=new Gn(.4,10,6,0,Math.PI*2,0,Math.PI/2);t.push(me(pe(n,[0,.33,-.02],[1.05,.9,1.1]),{color:oi(i,.55),sway:e})),t.push(me(pe(new wn(.4,.04,5,16),[0,.33,-.02],[1.05,1.1,1],[Math.PI/2,0,0]),{color:yx,sway:e}));const s=[[0,.7,.02],[-.19,.6,-.1],[.19,.6,-.1],[-.2,.56,.16],[.2,.56,.16]];for(const o of s)t.push(me(pe(Ji(.06,.2,5),o),{color:Po,sway:e}));t.push(me(pe(Sn(.17,8,6),[0,.28,.4],[1,.9,1]),{color:mr(i,gr,.2),sway:e}));for(const o of[-1,1])t.push(me(pe(Sn(.04,5,4),[o*.08,.34,.54]),{color:Si(16762938),glow:1,sway:e})),t.push(me(pe(Ji(.03,.14,4),[o*.07,.2,.55],1,[Math.PI/2,0,o*.3]),{color:Po,sway:e}));return[-.22,0,.22].forEach((o,a)=>{for(const c of[-1,1]){const l=(a%2===0?1:-1)*c;t.push(me(pe(xx(.055,.07,.16),[c*.31,.09,o]),{color:oi(i,.4),swing:l}))}}),_e(t,!1)}const Td=[{n:3,radius:.8,y:.75,orbit:1,off:0},{n:3,radius:.65,y:1.3,orbit:-1.4,off:.6}];function Tx(i){const t=[],e=mr(i,Si(16743423),.6),n=[.3,1.6];t.push(me(pe(new Ve(.46,0),[0,.95,0],[1,1.45,1]),{color:i,sway:n,glow:.12})),t.push(me(pe(new Ke(.2,0),[0,1.62,.02]),{color:mr(i,gr,.15),sway:n})),t.push(me(pe(new Ve(.1,0),[0,1.02,.28],[1,1.3,.8]),{color:e,glow:1.2,sway:n}));for(const s of[-1,1])t.push(me(pe(Sn(.045,6,5),[s*.08,1.64,.2]),{color:Si(16769354),glow:1.3,sway:n}));for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.3,o=Math.cos(r)*.16,a=Math.sin(r)*.16;t.push(me(pe(Ji(.045,.22,4),[o,1.8,a],1,[a*2.2,0,-o*2.2]),{color:Po,glow:.25,sway:n}))}for(const s of[-1,1])t.push(me(pe(Ji(.1,.46,5),[s*.55,1.2,0],1,[0,0,-s*(Math.PI/2-.55)]),{color:oi(i,.7),sway:n}));for(const s of Td)for(let r=0;r<s.n;r++){const o=r/s.n*Math.PI*2+s.off;t.push(me(pe(new Ve(.1,0),[Math.cos(o)*s.radius,s.y,Math.sin(o)*s.radius],[.6,1.5,.6]),{color:e,glow:.8,orbit:s.orbit}))}return _e(t,!1)}const Io={grunt:{build:Sx,height:.72,anim:[.04,.08,.05,0],stride:6,idle:1.5,glow:1,y:0},runner:{build:bx,height:.52,anim:[.03,.1,.04,0],stride:4.5,idle:1.5,glow:1,y:0},tank:{build:Ex,height:.8,anim:[.025,.06,.02,0],stride:6,idle:1,glow:1,y:0},boss:{build:Tx,height:2.05,anim:[.12,0,.03,1],stride:0,idle:2,glow:1.2,y:.12,cap:24,shards:Td}};Io.blob=Io.grunt;const Ax=`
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
`,Cx=`
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`,Rx=`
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
`,Px=`
varying float vGlow;
varying float vPh;
uniform float uGlow;
`,Ix=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;function Lx(i){const t=new Jt({vertexColors:!0,roughness:.55,metalness:.05}),e={value:new de(...i.anim)},n={value:i.glow};return t.onBeforeCompile=s=>{s.uniforms.uAnim=e,s.uniforms.uGlow=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Ax).replace("#include <beginnormal_vertex>",Cx).replace("#include <begin_vertex>",Rx),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Px).replace("#include <emissivemap_fragment>",Ix)},t.customProgramCacheKey=()=>"enemyfleet-v1",t}class Dx{constructor(t,e,n,s){Y(this,"mesh");Y(this,"recipe");Y(this,"indexById",new Map);Y(this,"freeList",[]);Y(this,"phaseAttr");Y(this,"lastX");Y(this,"lastZ");Y(this,"yaw");Y(this,"speed");Y(this,"hasYaw");Y(this,"capacity");Y(this,"glowMesh");Y(this,"glowPer",0);Y(this,"glowColor",new H);this.defId=t;const r=n.cap??s;this.capacity=r,this.recipe=n;const o=n.build(new H(e.color[0],e.color[1],e.color[2]));this.phaseAttr=new Yi(new Float32Array(r),1),this.phaseAttr.setUsage(Bn),o.setAttribute("aPhase",this.phaseAttr);const a=Lx(n);this.mesh=new si(o,a,r),this.mesh.instanceMatrix.setUsage(Bn);const c=new Float32Array(r*3).fill(1);if(this.mesh.instanceColor=new Yi(c,3),this.mesh.instanceColor.setUsage(Bn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.lastX=new Float32Array(r),this.lastZ=new Float32Array(r),this.yaw=new Float32Array(r),this.speed=new Float32Array(r),this.hasYaw=new Uint8Array(r),n.shards){let l=0;for(const g of n.shards)l+=g.n;this.glowPer=l+1,this.glowColor.setRGB(e.color[0],e.color[1],e.color[2]).lerp(new H(16743423),.6);const h=new gn(2,2);h.rotateX(-Math.PI/2);const p=new Ie({map:Sd(),transparent:!0,depthWrite:!1,blending:cn,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=r*this.glowPer,f=new si(h,p,d);f.instanceMatrix.setUsage(Bn),f.instanceColor=new Yi(new Float32Array(d*3),3),f.instanceColor.setUsage(Bn),f.count=0,f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1,f.renderOrder=3,this.glowMesh=f}}writeGlow(t,e,n,s,r){const o=this.glowMesh,a=this.recipe.shards;if(!o||!a)return;const c=this.glowPer,l=o.instanceMatrix.array,h=o.instanceColor.array,p=Math.cos(s),d=Math.sin(s),f=this.glowColor;let g=0;const _=(u,x,M,v)=>{const T=t*c+g++,S=T*16;l[S]=M,l[S+1]=0,l[S+2]=0,l[S+3]=0,l[S+4]=0,l[S+5]=1,l[S+6]=0,l[S+7]=0,l[S+8]=0,l[S+9]=0,l[S+10]=M,l[S+11]=0,l[S+12]=u,l[S+13]=.05,l[S+14]=x,l[S+15]=1,h[T*3]=f.r*v,h[T*3+1]=f.g*v,h[T*3+2]=f.b*v},m=.85+.15*Math.sin(r*1.3);_(e,n,1.15*m,.55);for(const u of a){const x=u.orbit*r*.45,M=Math.cos(x),v=Math.sin(x),T=1-Math.min(1,Math.max(0,(u.y-.75)/.8))*.45;for(let S=0;S<u.n;S++){const b=S/u.n*Math.PI*2+u.off,R=Math.cos(b)*u.radius,y=Math.sin(b)*u.radius,w=M*R+v*y,C=-v*R+M*y,U=e+p*w+d*C,F=n-d*w+p*C,B=.85+.15*Math.sin(r*2.1+g*1.7);_(U,F,.42*T*B,.95*T)}}o.count=Math.max(o.count,(t+1)*c),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}get ids(){return this.indexById.keys()}has(t){return this.indexById.has(t)}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return!1;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.lastX[c]=e,this.lastZ[c]=n,this.yaw[c]=0,this.hasYaw[c]=0,this.speed[c]=1,this.phaseAttr.array[c]=t*.6180339887%1*Math.PI*2}const l=e-this.lastX[c],h=n-this.lastZ[c];this.lastX[c]=e,this.lastZ[c]=n;const p=Math.sqrt(l*l+h*h);if(p>1e-5&&s>1e-4){const S=Math.atan2(l,h);if(!this.hasYaw[c])this.yaw[c]=S,this.hasYaw[c]=1;else{let b=S-this.yaw[c];b=Math.atan2(Math.sin(b),Math.cos(b)),this.yaw[c]+=b*Math.min(1,s*12)}}if(s>1e-4){const S=Math.min(1.5,p/s/Math.max(.01,r));this.speed[c]+=(S-this.speed[c])*Math.min(1,s*8)}const d=this.recipe,f=this.speed[c];this.phaseAttr.array[c]+=p*d.stride+s*d.idle*(.4+.6*Math.min(1,f)),this.phaseAttr.needsUpdate=!0;const g=this.yaw[c],_=Math.cos(g),m=Math.sin(g),u=1+.12*a,x=1-.18*a,M=this.mesh.instanceMatrix.array,v=c*16;M[v]=_*u,M[v+1]=0,M[v+2]=-m*u,M[v+3]=0,M[v+4]=0,M[v+5]=x,M[v+6]=0,M[v+7]=0,M[v+8]=m*u,M[v+9]=0,M[v+10]=_*u,M[v+11]=0,M[v+12]=e,M[v+13]=d.y,M[v+14]=n,M[v+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&this.writeGlow(c,e,n,g,this.phaseAttr.array[c]);const T=this.mesh.instanceColor.array;return T[c*3]=o.r,T[c*3+1]=o.g,T[c*3+2]=o.b,this.mesh.instanceColor.needsUpdate=!0,!0}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;if(n[s]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh){const r=this.glowMesh,o=r.instanceMatrix.array;for(let a=0;a<this.glowPer;a++){const c=(e*this.glowPer+a)*16;o[c]=0,o[c+5]=0,o[c+10]=0}r.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&(this.glowMesh.count=0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.glowMesh&&(this.glowMesh.geometry.dispose(),this.glowMesh.material.dispose(),this.glowMesh.dispose())}}class Ux{constructor(t,e=1024){Y(this,"meshes",[]);Y(this,"batches",new Map);Y(this,"idToBatch",new Map);Y(this,"dt",0);for(const n of Object.values(t)){const s=Io[n.meshRecipe]??Io.grunt,r=new Dx(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh),r.glowMesh&&this.meshes.push(r.glowMesh)}}update(t){this.dt=t}setShadows(t){for(const e of this.batches.values())e.mesh.castShadow=t}hpBarY(t){const e=this.batches.get(t);return(e?e.recipe.height+e.recipe.y:.7)+.12}upsert(t,e,n,s,r,o=0){const a=this.batches.get(e.id);a&&a.upsert(t,n,s,this.dt,e.speed,r,o)&&this.idToBatch.set(t,a)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||(n.remove(e),this.idToBatch.delete(e))}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear(),this.idToBatch.clear(),this.meshes.length=0}}class Nx{constructor(t,e,n){Y(this,"tileMesh");Y(this,"rangeRing");Y(this,"hoverCol",-1);Y(this,"hoverRow",-1);Y(this,"hoverValid",!0);Y(this,"previewDefId",null);Y(this,"selectedCol",-1);Y(this,"selectedRow",-1);Y(this,"selectedRange",0);Y(this,"tmpVec",new L);this.scene=t,this.camera=e,this.canvas=n,this.tileMesh=new Dt(new Ht(.95,.06,.95),new Jt({color:16777215,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.35})),this.tileMesh.position.y=.03,this.scene.add(this.tileMesh),this.rangeRing=new Dt(new gn(2,2),new Ie({map:this.makeRangeRingTexture(),color:8246268,transparent:!0,opacity:.85,blending:cn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.rangeRing.rotation.x=-Math.PI/2,this.scene.add(this.rangeRing)}makeRangeRingTexture(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,255,255,0.03)"),s.addColorStop(.78,"rgba(255,255,255,0.08)"),s.addColorStop(.92,"rgba(255,255,255,0.35)"),s.addColorStop(.965,"rgba(255,255,255,0.95)"),s.addColorStop(.99,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new il(e);return r.needsUpdate=!0,r}updateHover(t,e){const n=this.camera.pickGrid(t,e);if(!n){this.hoverCol=this.hoverRow=-1,this.hoverValid=!0;return}const s=Math.floor(n.x),r=Math.floor(n.y);this.hoverCol=s,this.hoverRow=r,this.hoverValid=Gc(pn(),s,r)}clearHover(){this.hoverCol=this.hoverRow=-1}setBuildMode(t){this.previewDefId=t}clearBuildMode(){this.previewDefId=null}setSelectedTile(t,e,n){this.selectedCol=t,this.selectedRow=e,this.selectedRange=n}clearSelected(){this.selectedCol=-1,this.selectedRow=-1,this.selectedRange=0}update(){if(this.hoverCol>=0){this.tileMesh.visible=!0,this.tileMesh.position.set(this.hoverCol+.5,.03,this.hoverRow+.5);const o=this.hoverValid?new H(4513126):new H(14500915),a=this.tileMesh.material;a.color.copy(o),a.emissive.copy(o)}else this.tileMesh.visible=!1;let t=!1,e=0,n=0,s=0;if(this.selectedCol>=0?(t=!0,e=this.selectedCol+.5,n=this.selectedRow+.5,s=this.selectedRange):this.previewDefId&&this.hoverCol>=0&&(t=!0,e=this.hoverCol+.5,n=this.hoverRow+.5,s=He[this.previewDefId].range),this.rangeRing.visible=t,t){this.rangeRing.position.set(e,.05,n);const o=Math.max(.5,s);this.rangeRing.scale.set(o,o,o)}const r=document.getElementById("floatpanel");if(r&&this.selectedCol>=0){this.tmpVec.set(this.selectedCol+.5,1.15,this.selectedRow+.5).project(this.camera.camera);const o=this.canvas.clientWidth||window.innerWidth,a=this.canvas.clientHeight||window.innerHeight,c=(this.tmpVec.x*.5+.5)*o,l=(-this.tmpVec.y*.5+.5)*a,h=(r.offsetWidth||230)*.5+10,p=Math.max(h,Math.min(o-h,c)),d=l<(r.offsetHeight||190)+56;r.classList.toggle("flipped",d);const f=d?"18px":"-100%";r.style.transform=`translate(${p.toFixed(1)}px, ${l.toFixed(1)}px) translate(-50%, ${f})`}}}const Bi=class Bi{constructor(t){Y(this,"scene");Y(this,"renderer");Y(this,"pipeline");Y(this,"tierBadges",new Map);Y(this,"threeScene");Y(this,"camera");Y(this,"fleet");Y(this,"hpBg");Y(this,"hpFg");Y(this,"projectiles");Y(this,"bombs");Y(this,"tracers");Y(this,"frostBolts");Y(this,"particles");Y(this,"towers",new Map);Y(this,"sharedTowerMaterial");Y(this,"frostMaterial");Y(this,"tierGoldMaterial");Y(this,"tierRadiantMaterial");Y(this,"glowMaterial");Y(this,"bg",new H(yd));Y(this,"tmpColor",new H);Y(this,"tmpMat4",new ee);Y(this,"tmpQuat",new Dn);Y(this,"tmpScale",new L);Y(this,"tmpVec",new L);Y(this,"tmpVec2",new L);Y(this,"tmpVec3",new L);Y(this,"UP_Y",new L(0,1,0));Y(this,"hpStops",[[1,new H(3858015)],[.6,new H(16436245)],[.3,new H(16486972)],[0,new H(15680580)]]);Y(this,"WHITE",new H(1,1,1));Y(this,"EMPTY_IDS",new Set);Y(this,"towerYaw",new Map);Y(this,"towerHoldYaw",new Map);Y(this,"towerIdleT",new Map);Y(this,"activeTowerEnts",new Set);Y(this,"activeEnemyIds",new Set);Y(this,"activeProjIds",new Set);Y(this,"activeTowerIds",new Map);Y(this,"prevEnemyMeta",new Map);Y(this,"prevEnemyHealth",new Map);Y(this,"prevProjMeta",new Map);Y(this,"enemyFlash",new Map);Y(this,"simTime",0);Y(this,"lastFrame",0);Y(this,"maxLives",20);Y(this,"prevLives",20);Y(this,"flameOut",!1);Y(this,"placement");this.canvas=t,this.camera=new Z1(this.canvas)}hpColor(t){const e=this.hpStops;for(let n=0;n<e.length-1;n++){const s=e[n][0],r=e[n+1][0];if(t<=s&&t>=r){const o=s===r?0:(s-t)/(s-r);return this.tmpColor.copy(e[n][1]).lerp(e[n+1][1],o)}}return this.tmpColor.set(15680580)}async start(t="plain-01"){this.renderer=Ev(this.canvas),this.threeScene=new pd,this.threeScene.background=this.bg,this.threeScene.fog=$1(this.bg);const e=Tu[t]??pn().map;this.threeScene.add(q1(e.width/2,e.height/2)),Cv(this.renderer,this.threeScene,.35),this.pipeline=Tv(this.renderer,this.threeScene,this.camera.camera),this.scene=Y1(e),this.threeScene.add(this.scene.root),this.camera.focus(e.width/2,e.height/2),this.maxLives=Math.max(1,pn().lives),this.prevLives=this.maxLives,this.flameOut=!1,this.fleet=new Ux(Na,1024);const n=new gn(1,1);n.translate(.5,0,0),this.hpFg=new jn(n,new Ie({color:16777215}),2048),this.hpBg=new jn(new gn(1,1),new Ie({color:725024,transparent:!0,opacity:.85}),2048);for(const r of[this.hpFg,this.hpBg])r.mesh.castShadow=!1,r.mesh.receiveShadow=!1;this.projectiles=new jn(j1(.09),new Jt({color:4869719,metalness:.85,roughness:.35}),1024),this.bombs=new jn(J1(),new Jt({vertexColors:!0,roughness:.5,metalness:.4}),1024),this.tracers=new jn(K1(.65),new Jt({emissive:16731418,emissiveIntensity:2.2,color:16769202,blending:cn,transparent:!0,depthWrite:!1}),512),this.tracers.mesh.frustumCulled=!1,this.tracers.mesh.castShadow=!1,this.frostBolts=new jn(Q1(.6),new Ie({color:16777215,transparent:!0,opacity:.95,blending:cn,depthWrite:!1}),512),this.frostBolts.mesh.frustumCulled=!1,this.frostBolts.mesh.castShadow=!1,this.particles=new _x,this.scene.attachFx(this.particles),this.sharedTowerMaterial=new Jt({vertexColors:!0,roughness:.6,metalness:.18,flatShading:!0,envMapIntensity:1.1,bumpMap:Ao(128,22,2),bumpScale:.008}),this.frostMaterial=Pv(10147071),this.frostMaterial.vertexColors=!0,this.frostMaterial.flatShading=!0,this.tierGoldMaterial=new Jt({vertexColors:!0,metalness:.85,roughness:.32,flatShading:!0,envMapIntensity:1.4}),this.tierRadiantMaterial=new Jt({vertexColors:!0,metalness:.65,roughness:.28,flatShading:!0,envMapIntensity:1.2,emissive:16734751,emissiveIntensity:.45});for(const r of["cannon","sniper","bomber","frost"]){this.towers.set(r,new jn(ex(r),r==="frost"?this.frostMaterial:this.sharedTowerMaterial,256));for(let o=1;o<=2;o++){const a=ix(r,o);a&&this.towers.set(`${r}|${o}`,new jn(a,o===1?this.tierGoldMaterial:this.tierRadiantMaterial,256))}}this.glowMaterial=new Ie({color:16777215,transparent:!0,opacity:.85,blending:cn,depthWrite:!1}),this.towers.set("glow",new jn(new Ke(.085,1),this.glowMaterial,256));const s=this.towers.get("glow");s.mesh.castShadow=!1,s.mesh.receiveShadow=!1,this.threeScene.add(...this.fleet.meshes,this.hpBg.mesh,this.hpFg.mesh,this.projectiles.mesh,this.bombs.mesh,this.tracers.mesh,this.frostBolts.mesh,...this.particles.meshes,...[...this.towers.values()].map(r=>r.mesh)),this.placement=new Nx(this.threeScene,this.camera,this.canvas),this.bindResize()}setHover(t,e){this.placement.updateHover(t,e)}clearHover(){this.placement.clearHover()}setPlacement(t){this.placement.setBuildMode(t)}clearPlacement(){this.placement.clearBuildMode()}setSelectedTile(t,e,n){this.placement.setSelectedTile(t,e,n)}clearSelected(){this.placement.clearSelected()}turnToward(t,e,n){let s=e-t;return s=Math.atan2(Math.sin(s),Math.cos(s)),t+Math.max(-n,Math.min(n,s))}spawnLevelPop(t,e){this.particles.burst(t+.5,.7,e+.5,2.8,.7,1,.85,.35);const n=document.getElementById("hud");if(!n)return;const s=document.createElement("div");s.className="tierpop",s.textContent="+1",this.tmpVec.set(t+.5,1.1,e+.5).project(this.camera.camera);const r=this.canvas.clientWidth||window.innerWidth,o=this.canvas.clientHeight||window.innerHeight;s.style.setProperty("--tx",`${((this.tmpVec.x*.5+.5)*r).toFixed(1)}px`),s.style.setProperty("--ty",`${((-this.tmpVec.y*.5+.5)*o).toFixed(1)}px`),n.appendChild(s),setTimeout(()=>s.remove(),1050)}bindResize(){const t=()=>{var s;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;e<=0||n<=0||(this.camera.resize(e,n),this.renderer.setSize(e,n,!1),(s=this.pipeline)==null||s.setSize(e,n))};t(),new ResizeObserver(t).observe(this.canvas),window.addEventListener("resize",t)}enemyColor(t,e){const n=new H(1,1,1);if(t.has(Qe)){const r=t.get(Qe);if(r.kind==="slow")n.lerp(new H(.45,.85,1),Math.min(1,r.factor*.8));else if(r.kind==="burn"){const o=.5+.5*Math.sin(this.simTime*12+t.id);n.lerp(new H(1,.45,.15),.55*o)}}const s=this.enemyFlash.get(t.id)??0;return s>0&&n.lerp(new H(2,2,2),Math.min(1,s/.07)),n}renderBolt(t,e,n,s,r,o,a,c,l=!1){const h=this.tmpVec.set(s.dx,0,s.dy),p=h.length(),d=new L(n.x,r,n.z);let f=this.tmpQuat.identity(),g=.35;if(p>1e-4){h.normalize();const u=new L().crossVectors(this.UP_Y,h);u.lengthSq()>1e-6&&(u.normalize(),f=new Dn().setFromAxisAngle(u,Math.acos(Math.max(-1,Math.min(1,this.UP_Y.dot(h)))))),g=Math.min(1,Math.max(.3,p*.06))}let _=1,m=1;if(l){const u=Math.sin(this.simTime*41+e*3.7)*.5+.5;_=.75+u*.5,m=.7+u*.6}this.tmpScale.set(_,g,_),this.tmpMat4.compose(d,f,this.tmpScale),t.place(e,d,this.tmpMat4,this.tmpColor.setRGB(o*m,a*m,c*m))}renderFrame(){var f,g,_,m;const t=performance.now();this.lastFrame===0&&(this.lastFrame=t);const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.simTime+=e;for(const[u,x]of this.enemyFlash){const M=x-e;M<=0?this.enemyFlash.delete(u):this.enemyFlash.set(u,M)}const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);this.fleet.update(e),this.activeEnemyIds.clear();for(const u of Qt.query(Ue,Un,oe)){if(u.has(We))continue;this.activeEnemyIds.add(u.id);const x=u.get(oe),M=x.z??x.y,v=Na[u.get(Ue).defId],T=u.get(an).current,S=this.prevEnemyHealth.get(u.id);S!==void 0&&T<S&&this.enemyFlash.set(u.id,.07),this.prevEnemyMeta.set(u.id,{x:x.x,z:M,r:v.color[0],g:v.color[1],b:v.color[2]}),this.prevEnemyHealth.set(u.id,T),this.fleet.upsert(u.id,v,x.x,M,this.enemyColor(u,v),(this.enemyFlash.get(u.id)??0)/.07);const b=u.get(an),R=Math.max(0,Math.min(1,b.current/Math.max(1,b.max)));this.tmpVec.set(x.x,this.fleet.hpBarY(v.id),M).addScaledVector(r,.015),this.tmpScale.set(.64,.15,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(u.id,this.tmpVec,this.tmpMat4,this.WHITE),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.25),this.tmpScale.set(Math.max(1e-4,.5*R),.07,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(u.id,this.tmpVec,this.tmpMat4,this.hpColor(R)),u.has(Qe)&&u.get(Qe).kind==="slow"&&this.particles.frostAura(x.x,M,e)}this.fleet.syncActive(this.activeEnemyIds);for(const[u,x]of this.prevEnemyMeta)this.activeEnemyIds.has(u)||(this.particles.enemyDeath(x.x,x.z,x.r,x.g,x.b),this.prevEnemyMeta.delete(u),this.prevEnemyHealth.delete(u),this.enemyFlash.delete(u));this.activeProjIds.clear();for(const u of Qt.query(hr,Un,oe)){this.activeProjIds.add(u.id);const x=u.get(oe),M=x.z??x.y,v=u.get(ai),T=u.get(hr);switch(this.prevProjMeta.set(u.id,{x:x.x,z:M,visual:T.visual,radius:T.radius}),T.visual){case"bomb":{const S=this.simTime*6+u.id;this.tmpQuat.setFromAxisAngle(this.UP_Y,S);const b=new Dn().setFromAxisAngle(new L(0,0,1),Math.sin(S*.7)*.9);this.tmpQuat.premultiply(b),this.tmpScale.set(1,1,1),this.tmpVec.set(x.x,.5,M),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.bombs.place(u.id,this.tmpVec,this.tmpMat4,this.WHITE);break}case"bullet":this.renderBolt(this.tracers,u.id,{x:x.x,z:M},v,.55,1.8,.38,.14);break;case"frost":this.renderBolt(this.frostBolts,u.id,{x:x.x,z:M},v,.55,.55,.85,1,!0);break;default:this.projectiles.upsert(u.id,{x:x.x,y:.45,z:M},this.WHITE);break}this.particles.projectile(T.visual,u.id,x.x,M)}this.projectiles.syncActive(this.activeProjIds),this.bombs.syncActive(this.activeProjIds),this.tracers.syncActive(this.activeProjIds),this.frostBolts.syncActive(this.activeProjIds),this.particles.syncProjectiles(this.activeProjIds);for(const[u,x]of this.prevProjMeta)this.activeProjIds.has(u)||(this.particles.impact(x.visual,x.x,x.z,x.radius),this.prevProjMeta.delete(u));this.particles.update(e,this.camera.camera);for(const u of this.activeTowerIds.values())u.clear();this.activeTowerEnts.clear();for(const u of Qt.query(Ee,oe)){const x=u.get(Ee),M=u.get(oe),v=He[x.defId],T=v.meshRecipe,S=this.towers.get(T);if(!S)continue;const b=N=>{let q=this.activeTowerIds.get(N);q||(q=new Set,this.activeTowerIds.set(N,q)),q.add(u.id)};b(T);const R=M.x,y=M.z??M.y,C=1+x.tier*.06+x.recoil*.15;if(T==="frost"){this.tmpQuat.identity(),this.tmpVec.set(R,.02,y),this.tmpScale.set(C,C,C),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.activeTowerEnts.add(u.id);const N=1+x.tier*.14;if(this.tmpColor.setRGB(Math.min(1.5,v.color[0]*N),Math.min(1.5,v.color[1]*N),Math.min(1.5,v.color[2]*N)),S.place(u.id,{x:R,y:.02,z:y},this.tmpMat4,this.tmpColor),x.tier>0){const ct=`${T}|${x.tier}`,ut=this.towers.get(ct);ut&&(ut.place(u.id,{x:R,y:.02,z:y},this.tmpMat4,this.WHITE),b(ct))}const q=$h[T],tt=this.towers.get("glow");if(q&&tt){const ct=.75+.25*Math.sin(this.simTime*3.1+u.id%7);this.tmpVec.set(q[0],q[1]*C+.02,q[2]);const ut=ct*(1+x.recoil*1.2);this.tmpScale.set(ut,ut,ut),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,v.color[0]*1.6),Math.min(2,v.color[1]*1.6),Math.min(2,v.color[2]*1.6)),tt.place(u.id,{x:R,y:.02,z:y},this.tmpMat4,this.tmpColor),b("glow")}continue}const U=x.targetId!=null?Qt.getEntity(x.targetId):null,F=!!(U&&U.has(oe)&&!U.has(We));let B=this.towerYaw.get(u.id);if(F){const N=U.get(oe),q=Math.atan2(N.x-R,(N.z??N.y)-y);B===void 0&&(B=q),B=this.turnToward(B,q,Bi.TURN_RATE*e),this.towerHoldYaw.set(u.id,B),this.towerIdleT.set(u.id,0)}else{const N=(this.towerIdleT.get(u.id)??0)+e;this.towerIdleT.set(u.id,N);const q=this.towerHoldYaw.get(u.id)??0,tt=Math.min(1,Math.max(0,(N-Bi.IDLE_HOLD)/.8)),ct=q+Math.sin(this.simTime*1.25+u.id%10*.73)*.13*tt;B=B===void 0?ct:this.turnToward(B,ct,Bi.TURN_RATE*e),this.towerHoldYaw.set(u.id,q)}this.towerYaw.set(u.id,B),this.tmpQuat.setFromAxisAngle(this.UP_Y,B),this.tmpVec.set(R,.02,y),this.tmpScale.set(C,C,C),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.activeTowerEnts.add(u.id);const $=1+x.tier*.14;if(this.tmpColor.setRGB(Math.min(1.5,v.color[0]*$),Math.min(1.5,v.color[1]*$),Math.min(1.5,v.color[2]*$)),S.place(u.id,{x:R,y:.02,z:y},this.tmpMat4,this.tmpColor),x.tier>0){const N=`${T}|${x.tier}`,q=this.towers.get(N);q&&(q.place(u.id,{x:R,y:.02,z:y},this.tmpMat4,this.WHITE),b(N))}const D=$h[T],O=this.towers.get("glow");if(D&&O){const N=.75+.25*Math.sin(this.simTime*3.1+u.id%7),q=1+x.recoil*1.6;this.tmpVec.set(D[0],D[1],D[2]).applyQuaternion(this.tmpQuat).multiplyScalar(C),this.tmpVec.x+=R,this.tmpVec.y+=.02,this.tmpVec.z+=y;const tt=N*(1+x.recoil*1.2);this.tmpScale.set(tt,tt,tt),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,v.color[0]*1.6*q),Math.min(2,v.color[1]*1.6*q),Math.min(2,v.color[2]*1.6*q)),O.place(u.id,{x:R,y:.02,z:y},this.tmpMat4,this.tmpColor),b("glow")}}for(const[u,x]of this.towers)x.syncActive(this.activeTowerIds.get(u)??this.EMPTY_IDS);for(const u of[...this.towerYaw.keys()])this.activeTowerEnts.has(u)||(this.towerYaw.delete(u),this.towerHoldYaw.delete(u),this.towerIdleT.delete(u));this.hpBg.syncActive(this.activeEnemyIds),this.hpFg.syncActive(this.activeEnemyIds),this.placement.update();const o=pn(),a=Math.max(0,Math.min(1,o.lives/this.maxLives)),c=this.scene.shrine,l=(f=this.scene.base.parent)==null?void 0:f.position;o.lives<this.prevLives&&l&&this.particles.burst(l.x,.5,l.z,2.5,.4,.35,.33,.38,8),this.prevLives=o.lives;const h=a>0,p=.85+.15*Math.sin(this.simTime*13)+.06*Math.sin(this.simTime*29);for(const u of c.flames)u.visible=h;if(h){const u=.35+.65*a;c.flames[0].scale.set(u,u*p,u),c.flames[1].scale.set(u,u*(2-p),u)}c.light.intensity=h?(1.6+.5*p)*(.25+.75*a):0;const d=c.crystal.material;if(d.emissiveIntensity=h?.25+1.15*a:0,this.scene.setShrineState(a),h?(this.flameOut=!1,c.crystal.rotation.z=0,c.crystal.position.y=c.crystalHomeY):this.flameOut||(this.flameOut=!0,c.crystal.rotation.z=.5,c.crystal.position.y=c.crystalBrokenY,l&&this.particles.burst(l.x,c.topY,l.z,4,.8,.6,.62,.7,24)),this.scene.base.rotation.y=this.simTime*1.4,h&&(this.scene.base.position.y=c.crystalHomeY+Math.sin(this.simTime*3)*.04),h&&Math.random()<e*4){const u=(g=this.scene.base.parent)==null?void 0:g.position;if(u){const x=Math.random()*Math.PI*2,M=.06+Math.random()*.14;this.particles.spawn(u.x+Math.cos(x)*M,c.topY-.3,u.z+Math.sin(x)*M,0,.65,0,.7,1,.85,.3)}}(m=(_=this.scene).update)==null||m.call(_,this.simTime),this.updateTierBadges(),this.pipeline.render()}updateTierBadges(){const t=document.getElementById("hud");if(!t)return;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,s=new Set;for(const r of Qt.query(Ee,oe)){const o=r.get(Ee);if(o.tier<=0)continue;s.add(r.id);let a=this.tierBadges.get(r.id);a||(a=document.createElement("div"),a.className="tower-lvl-badge",t.appendChild(a),this.tierBadges.set(r.id,a));const c=`Lv ${o.tier+1}`;a.textContent!==c&&(a.textContent=c);const l=r.get(oe);this.tmpVec.set(l.x,1.48,l.z??l.y).project(this.camera.camera);const h=(this.tmpVec.x*.5+.5)*e,p=(-this.tmpVec.y*.5+.5)*n;a.style.transform=`translate3d(${h.toFixed(1)}px, ${p.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[r,o]of this.tierBadges)s.has(r)||(o.remove(),this.tierBadges.delete(r))}};Y(Bi,"IDLE_HOLD",2.5),Y(Bi,"TURN_RATE",9);let Pc=Bi;const su=i=>{let t;const e=new Set,n=(l,h)=>{const p=typeof l=="function"?l(t):l;if(!Object.is(p,t)){const d=t;t=h??(typeof p!="object"||p===null)?p:Object.assign({},t,p),e.forEach(f=>f(t,d))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>c,subscribe:l=>(e.add(l),()=>e.delete(l))},c=t=i(n,s,a);return a},Fx=i=>i?su(i):su;let so=null;const Ox={onStartWave:()=>{},onSelectBuildTower:()=>{},onConfirmBuild:()=>{},onCloseFloat:()=>{},onSpeed:()=>{},onUpgrade:()=>{},onSell:()=>{},onCycleTarget:()=>{},onUpgradeHover:()=>{},onRestart:()=>{}},fe=Fx((i,t)=>({gold:200,lives:20,waveIndex:0,betweenWaves:!0,gameOver:!1,speed:1,buildMenu:null,selected:null,message:"",handlers:Ox,bindHandlers:e=>i({handlers:e}),setStats:(e,n,s,r,o)=>i({gold:e,lives:n,waveIndex:s,betweenWaves:r,gameOver:o}),setSpeed:e=>{i({speed:e}),t().handlers.onSpeed(e)},setBuildMenu:e=>i({buildMenu:e}),setSelected:e=>i({selected:e}),setMessage:e=>{so&&clearTimeout(so),i({message:e}),e&&(so=setTimeout(()=>{so=null,i({message:""})},1600))},startWave:()=>t().handlers.onStartWave(),selectBuildTower:e=>t().handlers.onSelectBuildTower(e),confirmBuild:()=>t().handlers.onConfirmBuild(),closeFloat:()=>t().handlers.onCloseFloat(),upgrade:()=>t().handlers.onUpgrade(),sell:()=>t().handlers.onSell(),cycleTarget:()=>t().handlers.onCycleTarget(),restart:()=>t().handlers.onRestart()}));var Lo,De,Ia,ru,Ic=Object.is,Lc=0,Ad=[],Dc=[],Pe=ve,ou=Pe.__b,au=Pe.__r,cu=Pe.diffed,lu=Pe.__c,hu=Pe.unmount,uu=Pe.__;function Cd(i,t){Pe.__h&&Pe.__h(De,i,Lc||t),Lc=0;var e=De.__H||(De.__H={__:[],__h:[]});return i>=e.__.length&&e.__.push({}),e.__[i]}function Rd(i){return Lc=1,Bx(Pd,i)}function Bx(i,t,e){var n=Cd(Lo++,2);if(n.t=i,!n.__c&&(n.__=[Pd(void 0,t),function(r){var o=(n.__N||n.__)[0],a=n.t(o,r);Ic(o,a)||(n.__N=[a,n.__[1]],n.__c.setState({}))}],n.__c=De,!De.__f)){De.__f=!0;var s=De.shouldComponentUpdate;De.shouldComponentUpdate=function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,h=this.props!=r;if(c.__.some(function(d){d.__N&&(l=!0,Ic(d.__[0],d.__N[0])||(h=!0))}),s){var p=s.call(this,r,o,a);return l?p||h:p}return!l||h}}return n.__}function Uc(i,t){var e=Cd(Lo++,3);!Pe.__s&&Hx(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,De.__H.__h.push(e))}function zx(){var i;do{for(;i=Dc.shift();)try{lr(i)}catch(e){Pe.__e(e,{__:(i=i.__P)&&i.__v})}for(;i=Ad.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some(lr),t.__h.some(Nc),t.__h=[]}catch(e){t.__h=[],Pe.__e(e,i.__v)}}}while(Dc.length)}Pe.__b=function(i){De=null,ou&&ou(i)},Pe.__=function(i,t){i&&t.__k&&t.__k.__m&&(i.__m=t.__k.__m),uu&&uu(i,t)},Pe.__r=function(i){au&&au(i),Lo=0;var t=(De=i.__c).__H;t&&(Ia==De?De.__h=[]:(t.__h.some(lr),t.__h.some(Nc),Lo=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),Ia=De},Pe.diffed=function(i){cu&&cu(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&fu(Ad.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),Ia=De=null},Pe.__c=function(i,t){t.some(function(e){try{e.__h.some(lr),e.__h=e.__h.filter(function(n){return!n.__||Nc(n)})}catch(n){e.__h=[function(){throw n}]}}),lu&&lu(i,t)},Pe.unmount=function(i){hu&&hu(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,fu(Dc.push(s))}else lr(s)}catch(r){t=r}}),n.__H=void 0,t&&Pe.__e(t,n.__v))};var du=typeof requestAnimationFrame=="function";function kx(i){var t,e=function(){clearTimeout(n),du&&cancelAnimationFrame(t),setTimeout(i)},n=setTimeout(e,35);du&&(t=requestAnimationFrame(e))}function fu(i){i!=1&&ru==Pe.requestAnimationFrame||((ru=Pe.requestAnimationFrame)||kx)(zx)}function lr(i){var t=De,e=i.__c;typeof e=="function"&&(i.__c=void 0,e()),De=t}function Nc(i){var t=De;i.__c=i.__(),De=t}function Hx(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!Ic(e,i[n])})}function Pd(i,t){return typeof t=="function"?t(i):t}function Gx(i,t){if(Object.is(i,t))return!0;if(typeof i!="object"||i===null||typeof t!="object"||t===null)return!1;const e=Object.keys(i),n=Object.keys(t);if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++){const r=e[s];if(!Object.is(i[r],t[r]))return!1}return!0}function xn(i){const[t,e]=Rd(()=>i(fe.getState()));return Uc(()=>fe.subscribe(()=>{const s=i(fe.getState());e(r=>Gx(r,s)?r:s)}),[]),t}function pu(i){return`rgb(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)})`}function Vx(){var T;const[i,t]=Rd(!1),e=xn(S=>({gold:S.gold,lives:S.lives,waveIndex:S.waveIndex,betweenWaves:S.betweenWaves,gameOver:S.gameOver})),n=xn(S=>({speed:S.speed,buildMenu:S.buildMenu,selected:S.selected,message:S.message})),s=xn(S=>S.startWave),r=xn(S=>S.selectBuildTower),o=xn(S=>S.confirmBuild),a=xn(S=>S.closeFloat),c=xn(S=>S.setSpeed),l=xn(S=>S.upgrade),h=xn(S=>S.sell),p=xn(S=>S.cycleTarget),d=xn(S=>S.handlers.onUpgradeHover),f=xn(S=>S.restart),g=n.selected,_=n.buildMenu,m=!!(g||_),u=e.betweenWaves&&!e.gameOver,x=Object.values(He),M=_?He[_.previewDefId]:null,v=M?e.gold>=M.cost:!1;return Uc(()=>{const S=b=>{if(b.target instanceof HTMLInputElement||b.target instanceof HTMLTextAreaElement)return;const R=fe.getState();if(b.key>="1"&&b.key<="9"&&R.buildMenu){const y=Number(b.key)-1;y<x.length&&(b.preventDefault(),r(x[y].id))}else b.key==="Enter"&&R.buildMenu?(b.preventDefault(),o()):b.key===" "||b.code==="Space"?R.betweenWaves&&!R.gameOver&&(b.preventDefault(),s()):(b.key==="t"||b.key==="T")&&R.selected?(b.preventDefault(),p()):b.key==="Escape"&&(R.buildMenu||R.selected)&&(b.preventDefault(),a())};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[]),Uc(()=>{if(!i)return;const S=b=>{b.key==="Escape"&&(b.preventDefault(),t(!1))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[i]),at(Xi,{children:[at("div",{className:"hud-shell",children:[at("div",{className:"hud-top",children:[at("div",{id:"stats",className:"glass-pill",children:[at("div",{className:"stat-item stat-gold",title:"Gold",children:[at("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:[at("circle",{cx:"12",cy:"12",r:"9",opacity:"0.25"}),at("circle",{cx:"12",cy:"12",r:"7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),at("path",{d:"M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),at("span",{children:e.gold})]}),at("div",{className:"stat-divider"}),at("div",{className:`stat-item stat-lives ${e.lives<=5?"low":""}`,title:"Lives",children:[at("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:at("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})}),at("span",{children:e.lives})]}),at("div",{className:"stat-divider"}),at("div",{className:"stat-item stat-wave",title:"Wave",children:[at("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:at("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),at("span",{children:["Wave ",e.waveIndex]})]})]}),at("div",{id:"speedcontrols",className:"glass-pill","aria-label":"Simulation speed",children:[1,2,3].map(S=>at("button",{type:"button",className:`speed-btn ${S===n.speed?"selected":""}`,onClick:()=>c(S),children:[S,"x"]},S))})]}),at("div",{id:"status",children:n.message}),at("div",{className:"hud-bottom",children:at("button",{id:"nextwave",type:"button",className:u?"":"hidden",onClick:()=>s(),children:[at("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:at("path",{d:"M8 5v14l11-7z"})}),at("span",{children:e.waveIndex===0?"Start Wave 1":`Next Wave (${e.waveIndex+1})`})]})})]}),at("div",{id:"floatpanel",className:m?"":"hidden",children:[g&&at(Xi,{children:[at("div",{className:"fp-card",children:[at("div",{className:"fp-header",children:[at("span",{className:"fp-title",children:((T=He[g.defId])==null?void 0:T.displayName)??g.defId}),at("div",{className:"fp-header-right",children:[at("span",{className:"fp-tier",children:g.nextCost!=null?`LV ${g.tier+1}`:"MAX"}),at("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>a(),children:"✕"})]})]}),g.nextCost!=null?at("div",{className:"fp-stats-grid",children:[at("span",{className:"fp-stat-label",children:"Range"}),at("span",{className:"fp-stat-cur",children:g.range.toFixed(1)}),at("span",{className:"fp-stat-arrow",children:"→"}),at("span",{className:"fp-stat-next",children:g.nextRange.toFixed(1)}),at("span",{className:"fp-stat-label",children:"Damage"}),at("span",{className:"fp-stat-cur",children:Math.round(g.damage)}),at("span",{className:"fp-stat-arrow",children:"→"}),at("span",{className:"fp-stat-next",children:Math.round(g.nextDamage)})]}):at("div",{className:"fp-stats-grid is-max",children:[at("span",{className:"fp-stat-label",children:"Range"}),at("span",{className:"fp-stat-cur",children:g.range.toFixed(1)}),at("span",{className:"fp-stat-label",children:"Damage"}),at("span",{className:"fp-stat-cur",children:Math.round(g.damage)})]}),at("button",{type:"button",className:"fp-target",onClick:()=>p(),children:["Target: ",at("strong",{children:g.targeting})]}),at("div",{className:"fp-buttons",children:[g.nextCost!=null?at("button",{type:"button",className:`upgrade ${e.gold>=g.nextCost?"can":"cant"}`,onMouseEnter:()=>d(!0),onMouseLeave:()=>d(!1),onClick:()=>l(),children:["Upgrade (",g.nextCost,"g)"]}):at("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),at("button",{type:"button",className:"sell",onClick:()=>h(),children:["Sell (+",g.refund,"g)"]})]})]}),at("div",{className:"fp-arrow"})]}),!g&&_&&M&&at(Xi,{children:[at("div",{className:"fp-card",children:[at("div",{className:"fp-header",children:[at("span",{className:"fp-title",children:"Build Tower"}),at("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>a(),children:"✕"})]}),at("div",{className:"fp-build-grid",children:x.map((S,b)=>{const R=e.gold>=S.cost,y=S.id===_.previewDefId;return at("button",{type:"button",className:`fp-tower-opt ${y?"selected":""} ${R?"":"unaffordable"}`,onClick:()=>r(S.id),children:[at("span",{className:"hotkey-badge",children:b+1}),at("span",{className:"fp-opt-top",children:[at("span",{className:"tower-swatch",style:{color:pu(S.color),backgroundColor:pu(S.color)}}),at("span",{children:S.displayName})]}),at("span",{className:"fp-opt-cost",children:[S.cost,"g"]})]},S.id)})}),at("div",{className:"fp-buttons",children:at("button",{type:"button",className:`confirm-build ${v?"can":"cant"}`,disabled:!v,onClick:()=>o(),children:v?`Build ${M.displayName} (${M.cost}g)`:`Need ${M.cost}g`})})]}),at("div",{className:"fp-arrow"})]})]}),at("button",{id:"privacylink",type:"button",onClick:()=>t(!0),children:"Privacy"}),i&&at("div",{id:"privacy-overlay",onClick:()=>t(!1),children:at("div",{className:"privacy-card",role:"dialog","aria-modal":"true","aria-label":"Privacy Policy",onClick:S=>S.stopPropagation(),children:[at("div",{className:"privacy-header",children:[at("span",{className:"privacy-title",children:"Privacy Policy"}),at("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>t(!1),children:"✕"})]}),at("div",{className:"privacy-body",children:[at("h3",{children:"1. General Information & Controller"}),at("p",{children:"Protecting your personal data is a top priority for us. This browser game is a purely private hobby project with no commercial intent. The operator does not actively collect any personal data such as names or email addresses."}),at("p",{children:["Responsible for this website: Chrizz",at("br",{}),"Email: ",at("a",{href:"mailto:trsatoshi@gmail.com",children:"trsatoshi@gmail.com"})]}),at("h3",{children:"2. Hosting (Vercel)"}),at("p",{children:"This website is hosted via the service provider Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA)."}),at("p",{children:"When you access this game, Vercel's web server automatically collects technically necessary connection data (server log files), including your IP address, the time of access, and information about your browser and operating system. This processing is technically required to deliver the game to you safely and reliably (legal basis: Art. 6(1)(f) GDPR – legitimate interest in the secure provision of the website)."}),at("p",{children:["Vercel also processes data in the USA and is certified under the EU-US Data Privacy Framework, ensuring an adequate level of data protection. Further information can be found in the"," ",at("a",{href:"https://vercel.com/legal/privacy-policy",target:"_blank",rel:"noopener noreferrer",children:"Vercel Privacy Policy"}),"."]}),at("h3",{children:"3. Web Analytics (Vercel Web Analytics)"}),at("p",{children:"To understand how often the game is accessed and on which devices it is played, this website uses Vercel Web Analytics (provided by Vercel Inc.)."}),at("p",{children:["Vercel Web Analytics does not use cookies and does not store persistent identifiers on your device. Instead, an anonymous hash is generated from the technical data of your request (such as IP address and browser information), which is automatically discarded after 24 hours. As a result, visitors cannot be recognized or tracked across multiple days or across different websites. Only aggregated, anonymous statistics are collected (e.g., page views, approximate location at the country level, device type, and browser). This processing is based on our legitimate interest in the statistical analysis and improvement of this hobby project (Art. 6(1)(f) GDPR). More details can be found in the"," ",at("a",{href:"https://vercel.com/legal/privacy-policy#web-analytics",target:"_blank",rel:"noopener noreferrer",children:"Vercel Analytics Privacy Documentation"}),"."]}),at("h3",{children:"4. Local Storage"}),at("p",{children:"If game progress or settings are saved, this happens exclusively locally in your own browser (Local Storage). This data never leaves your device and cannot be viewed by us."}),at("h3",{children:"5. Your Rights"}),at("p",{children:["In principle, you have the right to access, rectification, erasure, restriction of processing, data portability, withdrawal of consent, and objection. If you believe that the processing of your data violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna,"," ",at("a",{href:"mailto:dsb@dsb.gv.at",children:"dsb@dsb.gv.at"}),")."]})]})]})}),e.gameOver&&at("div",{id:"gameover",children:at("div",{className:"gameover-card",children:[at("div",{className:"gameover-title",children:"Defeat"}),at("div",{className:"gameover-sub",children:["Your shrine fell on Wave ",e.waveIndex]}),at("button",{id:"restart",type:"button",onClick:()=>f(),children:"Play Again"})]})})]})}const La="plain-01";async function Wx(){const i=document.createElement("canvas");document.getElementById("app").appendChild(i);let t=wl(La,{gold:200,lives:20});Oa(t);const e=new Pc(i);await e.start(La);let n=null,s=null,r=null,o="cannon";function a(){const g=He[o];if(g&&t.gold>=g.cost)return g.id;const _=Object.values(He).find(m=>t.gold>=m.cost);return _?_.id:"cannon"}function c(){n=null,s=null,r=null,e.clearPlacement(),e.clearSelected(),e.clearHover(),fe.getState().setSelected(null),fe.getState().setBuildMenu(null)}const l={onStartWave:()=>{t.betweenWaves&&(Sl(t),h())},onSelectBuildTower:g=>{!r||!He[g]||(o=g,r={...r,previewDefId:g},fe.getState().setBuildMenu(r),e.setSelectedTile(r.col,r.row,He[g].range))},onConfirmBuild:()=>{if(!r)return;const{col:g,row:_,previewDefId:m}=r,u=af(pn(),g,_,m);if(!u.ok){fe.getState().setMessage(mu(u.reason));return}o=m,c(),fe.getState().setMessage(`${He[m].displayName} built.`)},onCloseFloat:()=>{c(),fe.getState().setMessage("")},onSpeed:g=>rf(g),onRestart:d,onUpgrade:()=>{if(n){const g=cf(t,n);if(!g.ok)fe.getState().setMessage(mu(g.reason));else{h();const _=n.get(Ee);s&&e.spawnLevelPop(s.col,s.row),fe.getState().setMessage(`Upgraded to Lv ${_.tier+1}!`)}}},onSell:()=>{n&&(lf(t,n),c(),fe.getState().setMessage("Tower sold."))},onCycleTarget:()=>{n&&(of(n),h())},onUpgradeHover:g=>{var _;if(s&&n){const m=n.get(Ee),u=(_=fe.getState().selected)==null?void 0:_.nextRange;e.setSelectedTile(s.col,s.row,g&&u!=null?u:m.range)}}};function h(){var S,b,R;if(!n||!n.has(Ee))return;const g=n.get(Ee),_=He[g.defId],m=(S=_.upgradeTiers)==null?void 0:S[g.tier],u=m?m.cost:null,x=m?g.range*m.rangeMultiplier:null,M=m?g.damage*m.damageMultiplier:null;let v=_.cost;for(let y=0;y<g.tier;y++)v+=((R=(b=_.upgradeTiers)==null?void 0:b[y])==null?void 0:R.cost)??0;const T=Math.floor(v*(t.betweenWaves?1:.7));fe.getState().setSelected({defId:g.defId,tier:g.tier,targeting:g.targeting??"first",range:g.range,damage:g.damage,nextCost:u,nextRange:x,nextDamage:M,refund:T}),s&&e.setSelectedTile(s.col,s.row,g.range)}fe.getState().bindHandlers(l),Vd(at(Vx,{}),document.getElementById("hud")),e.camera.onHover=g=>{r||e.setHover(g.clientX,g.clientY)};function p(g){g.onWaveCleared=()=>{const _=sf(g);g.gold+=_,g.onGoldChange(g.gold),h(),fe.getState().setMessage(`Wave ${g.waveIndex} cleared! +${_}g bonus.`)}}p(t),e.camera.onTap=g=>{var v;const _=e.camera.pickGrid(g.clientX,g.clientY);if(!_){c();return}const m=Math.floor(_.x),u=Math.floor(_.y),x=Vc(m,u);if(x){r=null,fe.getState().setBuildMenu(null),e.clearPlacement(),e.clearHover(),n=x,s={col:m,row:u};const T=x.get(Ee);h(),fe.getState().setMessage(`${((v=He[T.defId])==null?void 0:v.displayName)??T.defId} (Lv ${T.tier+1}) selected.`);return}if(Gc(pn(),m,u)){if(r&&r.col===m&&r.row===u){c(),fe.getState().setMessage("");return}n=null,s=null,fe.getState().setSelected(null);const T=a();r={col:m,row:u,previewDefId:T},fe.getState().setBuildMenu(r),e.setHover(g.clientX,g.clientY),e.setSelectedTile(m,u,He[T].range),fe.getState().setMessage("");return}const M=!!(n||r);c(),fe.getState().setMessage(M?"":"Cannot build there."),e.setHover(g.clientX,g.clientY)};function d(){Pu(),Zd(),t=wl(La,{gold:200,lives:20}),Oa(t),p(t),o="cannon",c(),fe.getState().setMessage(""),fe.getState().setStats(t.gold,t.lives,t.waveIndex,t.betweenWaves,!1),El(t,()=>e.renderFrame())}El(t,()=>e.renderFrame());const f=()=>{const g=fe.getState(),_=t.lives<=0;(g.gold!==t.gold||g.lives!==t.lives||g.waveIndex!==t.waveIndex||g.betweenWaves!==t.betweenWaves||g.gameOver!==_)&&g.setStats(t.gold,t.lives,t.waveIndex,t.betweenWaves,_),requestAnimationFrame(f)};f(),window.tdg={ctx:t,game:e,startWave:Sl,getContext:pn,useUI:fe}}Wx();function mu(i){switch(i){case"not-enough-gold":return"Not enough gold.";case"invalid-tile":return"Cannot build there.";case"occupied":return"Tile occupied.";case"max-tier":return"Already at max tier.";default:return""}}
